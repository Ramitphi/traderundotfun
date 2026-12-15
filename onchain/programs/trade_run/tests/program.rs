#![allow(deprecated)]
//! Tests for every instruction of the trade_run program and its failure paths,
//! run against the compiled program in an in-process Solana VM (LiteSVM).
//!
//! Build the program first: `cargo-build-sbf` writes target/deploy/trade_run.so.

use anchor_lang::{AccountDeserialize, InstructionData, ToAccountMetas};
use litesvm::LiteSVM;
use solana_sdk::{
    account::Account,
    bpf_loader_upgradeable::{self, UpgradeableLoaderState},
    clock::Clock,
    instruction::{AccountMeta, Instruction, InstructionError},
    pubkey::Pubkey,
    rent::Rent,
    signature::{Keypair, Signer},
    system_program,
    transaction::{Transaction, TransactionError},
};
use trade_run::{accounts as acc, instruction as ix, Entry, Run, RunStatus, TradeRunError};

const SOL: u64 = 1_000_000_000;
const NOW: i64 = 1_800_000_000;
const FEE: u64 = SOL / 10;

fn program_id() -> Pubkey {
    trade_run::ID
}

fn config_pda() -> Pubkey {
    Pubkey::find_program_address(&[b"config"], &program_id()).0
}

fn run_pda(run_id: &[u8; 16]) -> Pubkey {
    Pubkey::find_program_address(&[b"run", run_id], &program_id()).0
}

fn entry_pda(run: &Pubkey, player: &Pubkey) -> Pubkey {
    Pubkey::find_program_address(&[b"entry", run.as_ref(), player.as_ref()], &program_id()).0
}

fn program_data_pda() -> Pubkey {
    Pubkey::find_program_address(&[program_id().as_ref()], &bpf_loader_upgradeable::id()).0
}

fn custom(error: TradeRunError) -> u32 {
    anchor_lang::error::ERROR_CODE_OFFSET + error as u32
}

struct Env {
    svm: LiteSVM,
    deployer: Keypair,
    admin: Keypair,
    treasury: Pubkey,
}

impl Env {
    /// A VM with the program deployed as upgradeable (so `initialize` can check
    /// the upgrade authority) and the clock at NOW. Not initialized yet.
    fn bare() -> Self {
        let mut svm = LiteSVM::new();
        let deployer = Keypair::new();
        let admin = Keypair::new();
        let treasury = Pubkey::new_unique();

        // LiteSVM 0.7 cannot load SBPF v3, so the tests run an `--arch v1` build
        // of the same source (see setup-toolchain.sh); devnet gets the v3 build.
        let elf = std::fs::read(concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/../../target/deploy-v1/trade_run.so"
        ))
        .expect("build with: cargo-build-sbf --arch v1 --sbf-out-dir target/deploy-v1");

        let rent = Rent::default();

        let mut programdata = bincode::serialize(&UpgradeableLoaderState::ProgramData {
            slot: 0,
            upgrade_authority_address: Some(deployer.pubkey()),
        })
        .unwrap();
        programdata.resize(UpgradeableLoaderState::size_of_programdata_metadata(), 0);
        programdata.extend_from_slice(&elf);

        svm.set_account(
            program_data_pda(),
            Account {
                lamports: rent.minimum_balance(programdata.len()),
                data: programdata,
                owner: bpf_loader_upgradeable::id(),
                executable: false,
                rent_epoch: 0,
            },
        )
        .unwrap();

        let program = bincode::serialize(&UpgradeableLoaderState::Program {
            programdata_address: program_data_pda(),
        })
        .unwrap();

        svm.set_account(
            program_id(),
            Account {
                lamports: rent.minimum_balance(program.len()),
                data: program,
                owner: bpf_loader_upgradeable::id(),
                executable: true,
                rent_epoch: 0,
            },
        )
        .unwrap();

        svm.airdrop(&deployer.pubkey(), 10 * SOL).unwrap();
        svm.airdrop(&admin.pubkey(), 10 * SOL).unwrap();

        let mut env = Env { svm, deployer, admin, treasury };
        env.set_time(NOW);
        env
    }

    /// Deployed and initialized with a 20% house share.
    fn new() -> Self {
        let mut env = Self::bare();
        let deployer = env.deployer.insecure_clone();
        env.initialize(&deployer, 2_000).unwrap();
        env
    }

    fn set_time(&mut self, unix_timestamp: i64) {
        let mut clock: Clock = self.svm.get_sysvar();
        clock.unix_timestamp = unix_timestamp;
        clock.slot += 1;
        self.svm.set_sysvar(&clock);
    }

    fn send(&mut self, instructions: &[Instruction], signers: &[&Keypair]) -> Result<(), u32> {
        let payer = signers[0].pubkey();
        // A fresh blockhash per transaction, so identical transactions get different signatures.
        self.svm.expire_blockhash();
        let tx = Transaction::new_signed_with_payer(
            instructions,
            Some(&payer),
            signers,
            self.svm.latest_blockhash(),
        );

        match self.svm.send_transaction(tx) {
            Ok(_) => Ok(()),
            Err(failed) => match failed.err {
                TransactionError::InstructionError(_, InstructionError::Custom(code)) => Err(code),
                other => panic!("unexpected failure {other:?}\n{:#?}", failed.meta.logs),
            },
        }
    }

    fn player(&mut self) -> Keypair {
        let player = Keypair::new();
        self.svm.airdrop(&player.pubkey(), 5 * SOL).unwrap();
        player
    }

    fn balance(&self, key: &Pubkey) -> u64 {
        self.svm.get_balance(key).unwrap_or(0)
    }

    fn run(&self, run_id: &[u8; 16]) -> Run {
        let account = self.svm.get_account(&run_pda(run_id)).unwrap();
        Run::try_deserialize(&mut account.data.as_slice()).unwrap()
    }

    fn entry(&self, run_id: &[u8; 16], player: &Pubkey) -> Option<Entry> {
        let account = self.svm.get_account(&entry_pda(&run_pda(run_id), player))?;
        if account.data.is_empty() {
            return None;
        }
        Some(Entry::try_deserialize(&mut account.data.as_slice()).unwrap())
    }

    // Instruction builders.

    fn initialize(&mut self, authority: &Keypair, fee_bps: u16) -> Result<(), u32> {
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::Initialize {
                config: config_pda(),
                authority: authority.pubkey(),
                program: program_id(),
                program_data: program_data_pda(),
                system_program: system_program::id(),
            }
            .to_account_metas(None),
            data: ix::Initialize {
                admin: self.admin.pubkey(),
                treasury: self.treasury,
                fee_bps,
            }
            .data(),
        };
        self.send(&[instruction], &[authority])
    }

    fn create_run_as(
        &mut self,
        signer: &Keypair,
        run_id: [u8; 16],
        starts_at: i64,
        ends_at: i64,
        entry_fee: u64,
        max_players: u32,
    ) -> Result<(), u32> {
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::CreateRun {
                config: config_pda(),
                run: run_pda(&run_id),
                admin: signer.pubkey(),
                system_program: system_program::id(),
            }
            .to_account_metas(None),
            data: ix::CreateRun {
                run_id,
                board_hash: [7; 32],
                starts_at,
                ends_at,
                entry_fee,
                max_players,
            }
            .data(),
        };
        self.send(&[instruction], &[signer])
    }

    /// A Run whose bell is in 5 minutes and that lasts 15.
    fn create_run(&mut self, run_id: [u8; 16], entry_fee: u64, max_players: u32) {
        let admin = self.admin.insecure_clone();
        self.create_run_as(&admin, run_id, NOW + 300, NOW + 1_200, entry_fee, max_players)
            .unwrap();
    }

    fn join(&mut self, run_id: [u8; 16], player: &Keypair, commitment: [u8; 32]) -> Result<(), u32> {
        let run = run_pda(&run_id);
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::JoinRun {
                run,
                entry: entry_pda(&run, &player.pubkey()),
                player: player.pubkey(),
                system_program: system_program::id(),
            }
            .to_account_metas(None),
            data: ix::JoinRun { commitment }.data(),
        };
        self.send(&[instruction], &[player])
    }

    fn update_squad(
        &mut self,
        run_id: [u8; 16],
        signer: &Keypair,
        entry_owner: &Pubkey,
        commitment: [u8; 32],
    ) -> Result<(), u32> {
        let run = run_pda(&run_id);
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::UpdateSquad {
                run,
                entry: entry_pda(&run, entry_owner),
                player: signer.pubkey(),
            }
            .to_account_metas(None),
            data: ix::UpdateSquad { commitment }.data(),
        };
        self.send(&[instruction], &[signer])
    }

    fn settle_with(
        &mut self,
        signer: &Keypair,
        run_id: [u8; 16],
        treasury: Pubkey,
        winners: &[(Pubkey, u64)],
    ) -> Result<(), u32> {
        let run = run_pda(&run_id);
        let mut accounts = acc::SettleRun {
            config: config_pda(),
            run,
            admin: signer.pubkey(),
            treasury,
        }
        .to_account_metas(None);
        accounts.extend(winners.iter().map(|(entry, _)| AccountMeta::new(*entry, false)));

        let instruction = Instruction {
            program_id: program_id(),
            accounts,
            data: ix::SettleRun {
                result_hash: [9; 32],
                prizes: winners.iter().map(|(_, prize)| *prize).collect(),
            }
            .data(),
        };
        self.send(&[instruction], &[signer])
    }

    fn settle(&mut self, run_id: [u8; 16], winners: &[(&Keypair, u64)]) -> Result<(), u32> {
        let admin = self.admin.insecure_clone();
        let treasury = self.treasury;
        let run = run_pda(&run_id);
        let winners: Vec<_> = winners
            .iter()
            .map(|(player, prize)| (entry_pda(&run, &player.pubkey()), *prize))
            .collect();
        self.settle_with(&admin, run_id, treasury, &winners)
    }

    fn claim(&mut self, run_id: [u8; 16], payer: &Keypair, player: &Pubkey) -> Result<(), u32> {
        let run = run_pda(&run_id);
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::ClaimPrize {
                run,
                entry: entry_pda(&run, player),
                player: *player,
            }
            .to_account_metas(None),
            data: ix::ClaimPrize {}.data(),
        };
        self.send(&[instruction], &[payer])
    }

    fn cancel(&mut self, run_id: [u8; 16], signer: &Keypair) -> Result<(), u32> {
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::CancelRun {
                config: config_pda(),
                run: run_pda(&run_id),
                authority: signer.pubkey(),
            }
            .to_account_metas(None),
            data: ix::CancelRun {}.data(),
        };
        self.send(&[instruction], &[signer])
    }

    fn refund(&mut self, run_id: [u8; 16], payer: &Keypair, player: &Pubkey) -> Result<(), u32> {
        let run = run_pda(&run_id);
        let instruction = Instruction {
            program_id: program_id(),
            accounts: acc::Refund {
                run,
                entry: entry_pda(&run, player),
                player: *player,
            }
            .to_account_metas(None),
            data: ix::Refund {}.data(),
        };
        self.send(&[instruction], &[payer])
    }
}

const RUN: [u8; 16] = [1; 16];

// --- initialize / update_config ------------------------------------------------

#[test]
fn initialize_records_admin_treasury_and_fee() {
    let env = Env::new();
    let account = env.svm.get_account(&config_pda()).unwrap();
    let config = trade_run::Config::try_deserialize(&mut account.data.as_slice()).unwrap();

    assert_eq!(config.admin, env.admin.pubkey());
    assert_eq!(config.treasury, env.treasury);
    assert_eq!(config.fee_bps, 2_000);
}

#[test]
fn initialize_requires_the_upgrade_authority() {
    let mut env = Env::bare();
    let stranger = env.player();
    assert_eq!(env.initialize(&stranger, 2_000), Err(custom(TradeRunError::Unauthorized)));
}

#[test]
fn initialize_rejects_a_fee_above_20_percent() {
    let mut env = Env::bare();
    let deployer = env.deployer.insecure_clone();
    assert_eq!(env.initialize(&deployer, 2_001), Err(custom(TradeRunError::FeeTooHigh)));
}

#[test]
fn initialize_cannot_run_twice() {
    let mut env = Env::new();
    let deployer = env.deployer.insecure_clone();
    // The system program refuses to create an account that already exists.
    assert!(env.initialize(&deployer, 2_000).is_err());
}

#[test]
fn update_config_is_admin_only_and_capped() {
    let mut env = Env::new();
    let stranger = env.player();
    let admin = env.admin.insecure_clone();

    let update = |signer: &Keypair, fee: Option<u16>| Instruction {
        program_id: program_id(),
        accounts: acc::UpdateConfig { config: config_pda(), admin: signer.pubkey() }
            .to_account_metas(None),
        data: ix::UpdateConfig { admin: None, treasury: None, fee_bps: fee }.data(),
    };

    assert_eq!(
        env.send(&[update(&stranger, Some(100))], &[&stranger]),
        Err(custom(TradeRunError::Unauthorized))
    );
    assert_eq!(
        env.send(&[update(&admin, Some(5_000))], &[&admin]),
        Err(custom(TradeRunError::FeeTooHigh))
    );
    env.send(&[update(&admin, Some(1_000))], &[&admin]).unwrap();

    // A Run keeps the fee it was created with.
    env.create_run(RUN, FEE, 10);
    assert_eq!(env.run(&RUN).fee_bps, 1_000);
}

// --- create_run -----------------------------------------------------------------

#[test]
fn create_run_records_the_board() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 2);

    let run = env.run(&RUN);
    assert_eq!(run.board_hash, [7; 32]);
    assert_eq!(run.entry_fee, FEE);
    assert_eq!(run.max_players, 2);
    assert_eq!(run.status, RunStatus::Open);
    assert_eq!(run.fee_bps, 2_000);
}

#[test]
fn create_run_is_admin_only() {
    let mut env = Env::new();
    let stranger = env.player();
    assert_eq!(
        env.create_run_as(&stranger, RUN, NOW + 300, NOW + 900, 0, 10),
        Err(custom(TradeRunError::Unauthorized))
    );
}

#[test]
fn create_run_rejects_bad_schedules_and_limits() {
    let mut env = Env::new();
    let admin = env.admin.insecure_clone();

    assert_eq!(
        env.create_run_as(&admin, RUN, NOW - 1, NOW + 900, 0, 10),
        Err(custom(TradeRunError::BadSchedule))
    );
    assert_eq!(
        env.create_run_as(&admin, RUN, NOW + 300, NOW + 300, 0, 10),
        Err(custom(TradeRunError::BadSchedule))
    );
    assert_eq!(
        env.create_run_as(&admin, RUN, NOW + 300, NOW + 900, 0, 0),
        Err(custom(TradeRunError::BadMaxPlayers))
    );
    assert_eq!(
        env.create_run_as(&admin, RUN, NOW + 300, NOW + 900, FEE, 1),
        Err(custom(TradeRunError::BadMaxPlayers))
    );
}

#[test]
fn create_run_rejects_a_pool_that_could_overflow() {
    let mut env = Env::new();
    let admin = env.admin.insecure_clone();
    assert_eq!(
        env.create_run_as(&admin, RUN, NOW + 300, NOW + 900, u64::MAX / 2, 3),
        Err(custom(TradeRunError::MathOverflow))
    );
}

#[test]
fn create_run_twice_with_the_same_id_fails() {
    let mut env = Env::new();
    env.create_run(RUN, 0, 10);
    let admin = env.admin.insecure_clone();
    assert!(env.create_run_as(&admin, RUN, NOW + 300, NOW + 900, 0, 10).is_err());
}

// --- join_run / update_squad ----------------------------------------------------

#[test]
fn join_seals_the_squad_and_pays_the_fee_into_the_run() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    let run_before = env.balance(&run_pda(&RUN));

    env.join(RUN, &player, [3; 32]).unwrap();

    assert_eq!(env.balance(&run_pda(&RUN)) - run_before, FEE);
    let entry = env.entry(&RUN, &player.pubkey()).unwrap();
    assert_eq!(entry.commitment, [3; 32]);
    assert_eq!(entry.player, player.pubkey());

    let run = env.run(&RUN);
    assert_eq!(run.pool, FEE);
    assert_eq!(run.player_count, 1);
}

#[test]
fn join_a_free_run_moves_no_fee() {
    let mut env = Env::new();
    env.create_run(RUN, 0, 10);
    let player = env.player();
    let before = env.balance(&run_pda(&RUN));

    env.join(RUN, &player, [3; 32]).unwrap();

    assert_eq!(env.balance(&run_pda(&RUN)), before);
    assert_eq!(env.run(&RUN).pool, 0);
}

#[test]
fn join_after_the_bell_fails() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    env.set_time(NOW + 300);
    assert_eq!(env.join(RUN, &player, [3; 32]), Err(custom(TradeRunError::BellHasRung)));
}

#[test]
fn join_a_full_run_fails() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 2);
    for _ in 0..2 {
        let player = env.player();
        env.join(RUN, &player, [3; 32]).unwrap();
    }
    let late = env.player();
    assert_eq!(env.join(RUN, &late, [3; 32]), Err(custom(TradeRunError::RunFull)));
}

#[test]
fn join_twice_fails() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    env.join(RUN, &player, [3; 32]).unwrap();
    assert!(env.join(RUN, &player, [4; 32]).is_err());
    assert_eq!(env.run(&RUN).pool, FEE);
}

#[test]
fn join_without_enough_sol_fails() {
    let mut env = Env::new();
    env.create_run(RUN, 3 * SOL, 10);
    let player = Keypair::new();
    env.svm.airdrop(&player.pubkey(), SOL).unwrap();
    assert!(env.join(RUN, &player, [3; 32]).is_err());
}

#[test]
fn update_squad_before_the_bell_only() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    env.join(RUN, &player, [3; 32]).unwrap();

    env.update_squad(RUN, &player, &player.pubkey(), [4; 32]).unwrap();
    assert_eq!(env.entry(&RUN, &player.pubkey()).unwrap().commitment, [4; 32]);

    env.set_time(NOW + 301);
    assert_eq!(
        env.update_squad(RUN, &player, &player.pubkey(), [5; 32]),
        Err(custom(TradeRunError::BellHasRung))
    );
    assert_eq!(env.entry(&RUN, &player.pubkey()).unwrap().commitment, [4; 32]);
}

#[test]
fn update_squad_of_someone_else_fails() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    let thief = env.player();
    env.join(RUN, &player, [3; 32]).unwrap();

    // The entry address is derived from the signer, so someone else's entry does not match.
    assert_eq!(
        env.update_squad(RUN, &thief, &player.pubkey(), [6; 32]),
        Err(anchor_lang::error::ErrorCode::ConstraintSeeds as u32)
    );
}

// --- settle_run / claim_prize ---------------------------------------------------

/// Three players at 0.1 SOL: pool 0.3, house 0.06, prizes up to 0.24.
fn three_player_run(env: &mut Env) -> [Keypair; 3] {
    env.create_run(RUN, FEE, 10);
    let players = [env.player(), env.player(), env.player()];
    for player in &players {
        env.join(RUN, player, [3; 32]).unwrap();
    }
    players
}

#[test]
fn settle_pays_the_treasury_and_winners_claim() {
    let mut env = Env::new();
    let [a, b, c] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);

    let pool = 3 * FEE;
    let prizes = pool * 80 / 100;
    let (first, second) = (prizes * 6 / 10, prizes * 4 / 10);

    env.settle(RUN, &[(&a, first), (&b, second)]).unwrap();

    assert_eq!(env.balance(&env.treasury.clone()), pool - first - second);
    let run = env.run(&RUN);
    assert_eq!(run.status, RunStatus::Settled);
    assert_eq!(run.result_hash, [9; 32]);
    assert_eq!(run.prizes_total, first + second);

    // The house delivers a's prize; a does not need to sign.
    let admin = env.admin.insecure_clone();
    let before = env.balance(&a.pubkey());
    env.claim(RUN, &admin, &a.pubkey()).unwrap();
    assert_eq!(env.balance(&a.pubkey()) - before, first);

    let before = env.balance(&b.pubkey());
    env.claim(RUN, &b, &b.pubkey()).unwrap();
    // b paid the transaction fee.
    assert_eq!(env.balance(&b.pubkey()) + 5_000 - before, second);

    assert_eq!(env.claim(RUN, &c, &c.pubkey()), Err(custom(TradeRunError::NoPrize)));

    // Everything paid out: the Run account is back to just its rent.
    let rent = env.svm.minimum_balance_for_rent_exemption(8 + <Run as anchor_lang::Space>::INIT_SPACE);
    assert_eq!(env.balance(&run_pda(&RUN)), rent);
}

#[test]
fn settle_with_no_winners_sends_the_whole_pool_to_the_treasury() {
    let mut env = Env::new();
    three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    env.settle(RUN, &[]).unwrap();
    assert_eq!(env.balance(&env.treasury.clone()), 3 * FEE);
}

#[test]
fn settle_a_free_run_records_the_result_only() {
    let mut env = Env::new();
    env.create_run(RUN, 0, 10);
    let player = env.player();
    env.join(RUN, &player, [3; 32]).unwrap();
    env.set_time(NOW + 1_200);

    env.settle(RUN, &[]).unwrap();
    let run = env.run(&RUN);
    assert_eq!(run.status, RunStatus::Settled);
    assert_eq!(run.result_hash, [9; 32]);
    assert_eq!(env.balance(&env.treasury.clone()), 0);
}

#[test]
fn settle_before_the_end_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_199);
    assert_eq!(env.settle(RUN, &[(&a, FEE)]), Err(custom(TradeRunError::RunNotOver)));
}

#[test]
fn settle_twice_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    env.settle(RUN, &[(&a, FEE)]).unwrap();
    assert_eq!(env.settle(RUN, &[(&a, FEE)]), Err(custom(TradeRunError::RunNotOpen)));
}

#[test]
fn settle_is_admin_only() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    let treasury = env.treasury;
    let entry = entry_pda(&run_pda(&RUN), &a.pubkey());
    assert_eq!(
        env.settle_with(&a, RUN, treasury, &[(entry, 3 * FEE)]),
        Err(custom(TradeRunError::Unauthorized))
    );
}

#[test]
fn settle_to_the_wrong_treasury_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    let admin = env.admin.insecure_clone();
    assert_eq!(
        env.settle_with(&admin, RUN, a.pubkey(), &[]),
        Err(custom(TradeRunError::WrongTreasury))
    );
}

#[test]
fn settle_rejects_prizes_above_80_percent() {
    let mut env = Env::new();
    let [a, b, _] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    let allowed = 3 * FEE * 80 / 100;
    assert_eq!(
        env.settle(RUN, &[(&a, allowed), (&b, 1)]),
        Err(custom(TradeRunError::PrizesExceedPool))
    );
    // Exactly 80% is fine.
    env.settle(RUN, &[(&a, allowed - 1), (&b, 1)]).unwrap();
}

#[test]
fn settle_rejects_an_overflowing_prize_list() {
    let mut env = Env::new();
    let [a, b, _] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    assert_eq!(
        env.settle(RUN, &[(&a, u64::MAX), (&b, 2)]),
        Err(custom(TradeRunError::MathOverflow))
    );
}

#[test]
fn settle_rejects_the_same_winner_twice() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    assert_eq!(
        env.settle(RUN, &[(&a, FEE), (&a, FEE)]),
        Err(custom(TradeRunError::DuplicateWinner))
    );
}

#[test]
fn settle_rejects_a_zero_prize_and_mismatched_lists() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    assert_eq!(env.settle(RUN, &[(&a, 0)]), Err(custom(TradeRunError::ZeroPrize)));

    let admin = env.admin.insecure_clone();
    let run = run_pda(&RUN);
    let mut accounts = acc::SettleRun {
        config: config_pda(),
        run,
        admin: admin.pubkey(),
        treasury: env.treasury,
    }
    .to_account_metas(None);
    accounts.push(AccountMeta::new(entry_pda(&run, &a.pubkey()), false));
    let instruction = Instruction {
        program_id: program_id(),
        accounts,
        data: ix::SettleRun { result_hash: [9; 32], prizes: vec![] }.data(),
    };
    assert_eq!(
        env.send(&[instruction], &[&admin]),
        Err(custom(TradeRunError::PrizeAccountsMismatch))
    );
}

#[test]
fn settle_rejects_an_entry_from_another_run() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);

    const OTHER: [u8; 16] = [2; 16];
    env.create_run(OTHER, FEE, 10);
    let outsider = env.player();
    env.join(OTHER, &outsider, [3; 32]).unwrap();

    env.set_time(NOW + 1_200);
    let admin = env.admin.insecure_clone();
    let treasury = env.treasury;
    let foreign = entry_pda(&run_pda(&OTHER), &outsider.pubkey());
    let own = entry_pda(&run_pda(&RUN), &a.pubkey());
    assert_eq!(
        env.settle_with(&admin, RUN, treasury, &[(own, FEE), (foreign, FEE)]),
        Err(custom(TradeRunError::WrongRun))
    );
}

#[test]
fn settle_rejects_an_account_that_is_not_an_entry() {
    let mut env = Env::new();
    three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    let admin = env.admin.insecure_clone();
    let treasury = env.treasury;

    // A wallet, and the config account: wrong owner and wrong account type.
    let wallet = env.player().pubkey();
    assert_eq!(
        env.settle_with(&admin, RUN, treasury, &[(wallet, FEE)]),
        Err(anchor_lang::error::ErrorCode::AccountOwnedByWrongProgram as u32)
    );
    assert_eq!(
        env.settle_with(&admin, RUN, treasury, &[(config_pda(), FEE)]),
        Err(anchor_lang::error::ErrorCode::AccountDiscriminatorMismatch as u32)
    );
}

#[test]
fn a_staked_run_with_one_player_must_pay_back_the_whole_prize_share() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    env.join(RUN, &player, [3; 32]).unwrap();
    env.set_time(NOW + 1_200);

    let share = FEE * 80 / 100;

    // Keeping the pool, or paying less than the 80%, is refused.
    assert_eq!(env.settle(RUN, &[]), Err(custom(TradeRunError::NotEnoughPlayers)));
    assert_eq!(
        env.settle(RUN, &[(&player, share - 1)]),
        Err(custom(TradeRunError::NotEnoughPlayers))
    );
    assert_eq!(
        env.settle(RUN, &[(&player, share + 1)]),
        Err(custom(TradeRunError::PrizesExceedPool))
    );

    // Exactly the 80% back to the one player: settles, 20% to the treasury.
    env.settle(RUN, &[(&player, share)]).unwrap();
    assert_eq!(env.balance(&env.treasury.clone()), FEE - share);
    let before = env.balance(&player.pubkey());
    let admin = env.admin.insecure_clone();
    env.claim(RUN, &admin, &player.pubkey()).unwrap();
    assert_eq!(env.balance(&player.pubkey()) - before, share);
}

#[test]
fn a_staked_run_nobody_paid_into_settles_with_no_prizes() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    env.set_time(NOW + 1_200);
    env.settle(RUN, &[]).unwrap();
    assert_eq!(env.run(&RUN).status, RunStatus::Settled);
    assert_eq!(env.balance(&env.treasury.clone()), 0);
}

#[test]
fn a_staked_run_with_one_player_can_still_be_cancelled_and_refunded() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let player = env.player();
    env.join(RUN, &player, [3; 32]).unwrap();
    let admin = env.admin.insecure_clone();
    env.cancel(RUN, &admin).unwrap();
    let before = env.balance(&player.pubkey());
    env.refund(RUN, &admin, &player.pubkey()).unwrap();
    assert!(env.balance(&player.pubkey()) - before > FEE);
}

#[test]
fn claim_twice_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    env.settle(RUN, &[(&a, FEE)]).unwrap();
    env.claim(RUN, &a, &a.pubkey()).unwrap();
    assert_eq!(env.claim(RUN, &a, &a.pubkey()), Err(custom(TradeRunError::AlreadyClaimed)));
}

#[test]
fn claim_before_settlement_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    assert_eq!(env.claim(RUN, &a, &a.pubkey()), Err(custom(TradeRunError::RunNotSettled)));
}

#[test]
fn a_prize_cannot_be_sent_to_another_wallet() {
    let mut env = Env::new();
    let [a, b, _] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    env.settle(RUN, &[(&a, FEE)]).unwrap();

    // b names a's entry but itself as the recipient.
    let run = run_pda(&RUN);
    let instruction = Instruction {
        program_id: program_id(),
        accounts: acc::ClaimPrize {
            run,
            entry: entry_pda(&run, &a.pubkey()),
            player: b.pubkey(),
        }
        .to_account_metas(None),
        data: ix::ClaimPrize {}.data(),
    };
    assert_eq!(
        env.send(&[instruction], &[&b]),
        Err(anchor_lang::error::ErrorCode::ConstraintSeeds as u32)
    );
}

// --- cancel_run / refund --------------------------------------------------------

#[test]
fn cancel_and_refund_return_every_fee() {
    let mut env = Env::new();
    let [a, b, c] = three_player_run(&mut env);
    let admin = env.admin.insecure_clone();
    env.cancel(RUN, &admin).unwrap();
    assert_eq!(env.run(&RUN).status, RunStatus::Cancelled);

    let entry_rent =
        env.svm.minimum_balance_for_rent_exemption(8 + <Entry as anchor_lang::Space>::INIT_SPACE);

    for player in [&a, &b, &c] {
        let before = env.balance(&player.pubkey());
        // The house sends the refund; the player signs nothing.
        env.refund(RUN, &admin, &player.pubkey()).unwrap();
        assert_eq!(env.balance(&player.pubkey()) - before, FEE + entry_rent);
        assert!(env.entry(&RUN, &player.pubkey()).is_none());
    }

    // A second refund finds no entry.
    assert_eq!(
        env.refund(RUN, &admin, &a.pubkey()),
        Err(anchor_lang::error::ErrorCode::AccountNotInitialized as u32)
    );
}

#[test]
fn refund_without_cancel_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    assert_eq!(env.refund(RUN, &a, &a.pubkey()), Err(custom(TradeRunError::RunNotCancelled)));
}

#[test]
fn refund_after_settlement_fails() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);
    env.set_time(NOW + 1_200);
    env.settle(RUN, &[(&a, FEE)]).unwrap();
    assert_eq!(env.refund(RUN, &a, &a.pubkey()), Err(custom(TradeRunError::RunNotCancelled)));
    let admin = env.admin.insecure_clone();
    assert_eq!(env.cancel(RUN, &admin), Err(custom(TradeRunError::RunNotOpen)));
}

#[test]
fn cancel_is_admin_only_until_the_run_is_abandoned() {
    let mut env = Env::new();
    let [a, ..] = three_player_run(&mut env);

    env.set_time(NOW + 1_200 + 24 * 3_600);
    assert_eq!(env.cancel(RUN, &a), Err(custom(TradeRunError::Unauthorized)));

    // A day after the end without a result, any player can cancel and get their fee back.
    env.set_time(NOW + 1_200 + 24 * 3_600 + 1);
    env.cancel(RUN, &a).unwrap();
    env.refund(RUN, &a, &a.pubkey()).unwrap();
}

#[test]
fn a_cancelled_run_cannot_be_joined_or_settled() {
    let mut env = Env::new();
    env.create_run(RUN, FEE, 10);
    let admin = env.admin.insecure_clone();
    env.cancel(RUN, &admin).unwrap();

    let player = env.player();
    assert_eq!(env.join(RUN, &player, [3; 32]), Err(custom(TradeRunError::RunNotOpen)));
    env.set_time(NOW + 1_200);
    assert_eq!(env.settle(RUN, &[]), Err(custom(TradeRunError::RunNotOpen)));
}

#[test]
fn a_player_cannot_refund_into_someone_elses_wallet() {
    let mut env = Env::new();
    let [a, b, _] = three_player_run(&mut env);
    let admin = env.admin.insecure_clone();
    env.cancel(RUN, &admin).unwrap();

    let run = run_pda(&RUN);
    let instruction = Instruction {
        program_id: program_id(),
        accounts: acc::Refund { run, entry: entry_pda(&run, &a.pubkey()), player: b.pubkey() }
            .to_account_metas(None),
        data: ix::Refund {}.data(),
    };
    assert_eq!(
        env.send(&[instruction], &[&b]),
        Err(anchor_lang::error::ErrorCode::ConstraintSeeds as u32)
    );
}
