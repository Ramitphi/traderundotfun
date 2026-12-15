//! trade.run on-chain program.
//!
//! What the chain guarantees:
//! - a Run's board hash is recorded when the Run is created and can never change;
//! - a player's squad commitment is recorded before the bell and can never change after it;
//! - entry fees sit in the Run account, and only three things can take them out:
//!   a winner's prize (to that winner), the house share (to the treasury), and
//!   refunds of a cancelled Run (to each player);
//! - the house share can never exceed the fee rate fixed when the Run was created
//!   (at most 20%);
//! - prizes can only go to wallets that joined that Run;
//! - if the house never settles, anyone can cancel the Run a day after its end
//!   and every player gets their fee back.
//!
//! What it does not guarantee: that the result is correct. Scores are calculated
//! off-chain from CoinGecko prices, which a program cannot read, so the admin key
//! names the winners. The result hash makes what was decided tamper-evident.

use anchor_lang::prelude::*;
use anchor_lang::system_program;

declare_id!("7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix");

/// The house share can never be set above this: 20%.
pub const MAX_FEE_BPS: u16 = 2_000;
pub const BPS_DENOMINATOR: u128 = 10_000;
/// After this long past a Run's end without a result, anyone may cancel it.
pub const SETTLE_GRACE_SECONDS: i64 = 24 * 60 * 60;
pub const MAX_WINNERS: usize = 10;
pub const MAX_PLAYERS: u32 = 10_000;

#[program]
pub mod trade_run {
    use super::*;

    /// One-time setup. Only the program's upgrade authority can run it, so
    /// nobody can front-run the deployer and make themselves admin.
    pub fn initialize(
        ctx: Context<Initialize>,
        admin: Pubkey,
        treasury: Pubkey,
        fee_bps: u16,
    ) -> Result<()> {
        require!(fee_bps <= MAX_FEE_BPS, TradeRunError::FeeTooHigh);

        let config = &mut ctx.accounts.config;
        config.admin = admin;
        config.treasury = treasury;
        config.fee_bps = fee_bps;
        config.bump = ctx.bumps.config;

        Ok(())
    }

    /// Changes the admin, treasury or fee. Runs that already exist keep the fee
    /// they were created with.
    pub fn update_config(
        ctx: Context<UpdateConfig>,
        admin: Option<Pubkey>,
        treasury: Option<Pubkey>,
        fee_bps: Option<u16>,
    ) -> Result<()> {
        let config = &mut ctx.accounts.config;

        if let Some(admin) = admin {
            config.admin = admin;
        }
        if let Some(treasury) = treasury {
            config.treasury = treasury;
        }
        if let Some(fee_bps) = fee_bps {
            require!(fee_bps <= MAX_FEE_BPS, TradeRunError::FeeTooHigh);
            config.fee_bps = fee_bps;
        }

        Ok(())
    }

    /// Opens a Run and records its board hash. `entry_fee` of 0 is a free Run.
    pub fn create_run(
        ctx: Context<CreateRun>,
        run_id: [u8; 16],
        board_hash: [u8; 32],
        starts_at: i64,
        ends_at: i64,
        entry_fee: u64,
        max_players: u32,
    ) -> Result<()> {
        let now = Clock::get()?.unix_timestamp;

        require!(starts_at > now, TradeRunError::BadSchedule);
        require!(ends_at > starts_at, TradeRunError::BadSchedule);
        require!(
            max_players >= 1 && max_players <= MAX_PLAYERS,
            TradeRunError::BadMaxPlayers
        );
        // A staked Run needs someone to play against.
        require!(
            entry_fee == 0 || max_players >= 2,
            TradeRunError::BadMaxPlayers
        );
        // The largest possible pool must fit.
        entry_fee
            .checked_mul(max_players as u64)
            .ok_or(TradeRunError::MathOverflow)?;

        let run = &mut ctx.accounts.run;
        run.run_id = run_id;
        run.board_hash = board_hash;
        run.starts_at = starts_at;
        run.ends_at = ends_at;
        run.entry_fee = entry_fee;
        run.max_players = max_players;
        run.player_count = 0;
        run.pool = 0;
        run.paid_out = 0;
        run.prizes_total = 0;
        run.fee_bps = ctx.accounts.config.fee_bps;
        run.status = RunStatus::Open;
        run.result_hash = [0; 32];
        run.settled_at = 0;
        run.bump = ctx.bumps.run;

        emit!(RunCreated {
            run: run.key(),
            run_id,
            board_hash,
            starts_at,
            ends_at,
            entry_fee,
            max_players,
        });

        Ok(())
    }

    /// Enters a Run with a sealed squad, paying the entry fee into the Run
    /// account. Only before the bell.
    pub fn join_run(ctx: Context<JoinRun>, commitment: [u8; 32]) -> Result<()> {
        let now = Clock::get()?.unix_timestamp;
        let run = &mut ctx.accounts.run;

        require!(run.status == RunStatus::Open, TradeRunError::RunNotOpen);
        require!(now < run.starts_at, TradeRunError::BellHasRung);
        require!(run.player_count < run.max_players, TradeRunError::RunFull);

        if run.entry_fee > 0 {
            system_program::transfer(
                CpiContext::new(
                    ctx.accounts.system_program.to_account_info(),
                    system_program::Transfer {
                        from: ctx.accounts.player.to_account_info(),
                        to: run.to_account_info(),
                    },
                ),
                run.entry_fee,
            )?;
        }

        run.pool = run
            .pool
            .checked_add(run.entry_fee)
            .ok_or(TradeRunError::MathOverflow)?;
        run.player_count = run
            .player_count
            .checked_add(1)
            .ok_or(TradeRunError::MathOverflow)?;

        let entry = &mut ctx.accounts.entry;
        entry.run = run.key();
        entry.player = ctx.accounts.player.key();
        entry.commitment = commitment;
        entry.prize = 0;
        entry.claimed = false;
        entry.sealed_at = now;
        entry.bump = ctx.bumps.entry;

        emit!(SquadSealed {
            run: run.key(),
            player: entry.player,
            commitment,
            paid: run.entry_fee,
        });

        Ok(())
    }

    /// Replaces a squad commitment. Only before the bell.
    pub fn update_squad(ctx: Context<UpdateSquad>, commitment: [u8; 32]) -> Result<()> {
        let now = Clock::get()?.unix_timestamp;
        let run = &ctx.accounts.run;

        require!(run.status == RunStatus::Open, TradeRunError::RunNotOpen);
        require!(now < run.starts_at, TradeRunError::BellHasRung);

        let entry = &mut ctx.accounts.entry;
        entry.commitment = commitment;
        entry.sealed_at = now;

        emit!(SquadSealed {
            run: run.key(),
            player: entry.player,
            commitment,
            paid: 0,
        });

        Ok(())
    }

    /// Records the result and each winner's prize, and pays the house share to
    /// the treasury. Only after the end time, once.
    ///
    /// The winners' Entry accounts are passed as remaining accounts, in the same
    /// order as `prizes`.
    pub fn settle_run<'info>(
        ctx: Context<'_, '_, 'info, 'info, SettleRun<'info>>,
        result_hash: [u8; 32],
        prizes: Vec<u64>,
    ) -> Result<()> {
        let now = Clock::get()?.unix_timestamp;
        let run_key = ctx.accounts.run.key();
        let run = &mut ctx.accounts.run;

        require!(run.status == RunStatus::Open, TradeRunError::RunNotOpen);
        require!(now >= run.ends_at, TradeRunError::RunNotOver);
        require!(
            prizes.len() == ctx.remaining_accounts.len(),
            TradeRunError::PrizeAccountsMismatch
        );
        require!(prizes.len() <= MAX_WINNERS, TradeRunError::TooManyWinners);

        let mut prizes_total: u64 = 0;

        for (prize, entry_info) in prizes.iter().zip(ctx.remaining_accounts.iter()) {
            require!(*prize > 0, TradeRunError::ZeroPrize);
            require!(entry_info.is_writable, TradeRunError::EntryNotWritable);

            // Checks the owner and the account type. Each entry is written back
            // before the next is read, so a repeated account is seen with its
            // prize already set and rejected.
            let mut entry: Account<Entry> = Account::try_from(entry_info)?;

            require_keys_eq!(entry.run, run_key, TradeRunError::WrongRun);
            require!(entry.prize == 0, TradeRunError::DuplicateWinner);

            entry.prize = *prize;
            entry.exit(&crate::ID)?;

            prizes_total = prizes_total
                .checked_add(*prize)
                .ok_or(TradeRunError::MathOverflow)?;
        }

        let fee = u64::try_from(
            (run.pool as u128)
                .checked_mul(run.fee_bps as u128)
                .ok_or(TradeRunError::MathOverflow)?
                / BPS_DENOMINATOR,
        )
        .map_err(|_| TradeRunError::MathOverflow)?;

        let max_prizes = run
            .pool
            .checked_sub(fee)
            .ok_or(TradeRunError::MathOverflow)?;

        require!(prizes_total <= max_prizes, TradeRunError::PrizesExceedPool);

        // With fewer than two paying players there is nobody to beat, so a
        // staked Run is either cancelled and refunded, or settled by paying the
        // whole prize share back to its players: the house can never keep more
        // than its fee from a Run nobody else paid into.
        if run.entry_fee > 0 && run.player_count < 2 {
            require!(prizes_total == max_prizes, TradeRunError::NotEnoughPlayers);
        }

        // Whatever is not a prize goes to the treasury: the fee, plus rounding dust.
        let treasury_amount = run
            .pool
            .checked_sub(prizes_total)
            .ok_or(TradeRunError::MathOverflow)?;

        run.status = RunStatus::Settled;
        run.result_hash = result_hash;
        run.prizes_total = prizes_total;
        run.settled_at = now;

        pay_from_run(run, &ctx.accounts.treasury.to_account_info(), treasury_amount)?;

        emit!(RunSettled {
            run: run_key,
            result_hash,
            pool: run.pool,
            prizes_total,
            treasury_amount,
        });

        Ok(())
    }

    /// Pays a winner their prize, once. Anyone can send this transaction (so the
    /// house can deliver prizes without the winner clicking anything), but the
    /// lamports can only go to the wallet that joined.
    pub fn claim_prize(ctx: Context<ClaimPrize>) -> Result<()> {
        let run = &mut ctx.accounts.run;
        let entry = &mut ctx.accounts.entry;

        require!(run.status == RunStatus::Settled, TradeRunError::RunNotSettled);
        require!(entry.prize > 0, TradeRunError::NoPrize);
        require!(!entry.claimed, TradeRunError::AlreadyClaimed);

        entry.claimed = true;

        pay_from_run(run, &ctx.accounts.player.to_account_info(), entry.prize)?;

        emit!(PrizeClaimed {
            run: run.key(),
            player: entry.player,
            amount: entry.prize,
        });

        Ok(())
    }

    /// Cancels a Run so every player can take their fee back. The admin can do
    /// this any time before settlement; anyone can once the Run has gone a day
    /// past its end without a result.
    pub fn cancel_run(ctx: Context<CancelRun>) -> Result<()> {
        let now = Clock::get()?.unix_timestamp;
        let run = &mut ctx.accounts.run;

        require!(run.status == RunStatus::Open, TradeRunError::RunNotOpen);

        let is_admin = ctx.accounts.authority.key() == ctx.accounts.config.admin;
        let abandoned = now
            > run
                .ends_at
                .checked_add(SETTLE_GRACE_SECONDS)
                .ok_or(TradeRunError::MathOverflow)?;

        require!(is_admin || abandoned, TradeRunError::Unauthorized);

        run.status = RunStatus::Cancelled;

        emit!(RunCancelled { run: run.key() });

        Ok(())
    }

    /// Returns a player's entry fee from a cancelled Run and closes their Entry
    /// account, which also returns its rent. Anyone can send this transaction;
    /// the lamports can only go to the wallet that joined.
    pub fn refund(ctx: Context<Refund>) -> Result<()> {
        let run = &mut ctx.accounts.run;

        require!(
            run.status == RunStatus::Cancelled,
            TradeRunError::RunNotCancelled
        );

        let amount = run.entry_fee;

        pay_from_run(run, &ctx.accounts.player.to_account_info(), amount)?;

        emit!(Refunded {
            run: run.key(),
            player: ctx.accounts.player.key(),
            amount,
        });

        Ok(())
    }
}

/// Moves lamports out of a Run account and checks the Run can still cover
/// everything it owes while staying rent-exempt.
fn pay_from_run<'info>(
    run: &mut Account<'info, Run>,
    to: &AccountInfo<'info>,
    amount: u64,
) -> Result<()> {
    run.paid_out = run
        .paid_out
        .checked_add(amount)
        .ok_or(TradeRunError::MathOverflow)?;

    // Nothing more than the pool can ever leave.
    let still_owed = run
        .pool
        .checked_sub(run.paid_out)
        .ok_or(TradeRunError::InsufficientFunds)?;

    if amount == 0 {
        return Ok(());
    }

    let run_info = run.to_account_info();

    let remaining = run_info
        .lamports()
        .checked_sub(amount)
        .ok_or(TradeRunError::InsufficientFunds)?;

    let rent_minimum = Rent::get()?.minimum_balance(run_info.data_len());

    require!(
        remaining
            >= rent_minimum
                .checked_add(still_owed)
                .ok_or(TradeRunError::MathOverflow)?,
        TradeRunError::InsufficientFunds
    );

    let credited = to
        .lamports()
        .checked_add(amount)
        .ok_or(TradeRunError::MathOverflow)?;

    **run_info.try_borrow_mut_lamports()? = remaining;
    **to.try_borrow_mut_lamports()? = credited;

    Ok(())
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + Config::INIT_SPACE,
        seeds = [b"config"],
        bump
    )]
    pub config: Account<'info, Config>,
    #[account(mut)]
    pub authority: Signer<'info>,
    #[account(
        constraint = program.programdata_address()? == Some(program_data.key())
            @ TradeRunError::Unauthorized
    )]
    pub program: Program<'info, crate::program::TradeRun>,
    #[account(
        constraint = program_data.upgrade_authority_address == Some(authority.key())
            @ TradeRunError::Unauthorized
    )]
    pub program_data: Account<'info, ProgramData>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdateConfig<'info> {
    #[account(
        mut,
        seeds = [b"config"],
        bump = config.bump,
        has_one = admin @ TradeRunError::Unauthorized
    )]
    pub config: Account<'info, Config>,
    pub admin: Signer<'info>,
}

#[derive(Accounts)]
#[instruction(run_id: [u8; 16])]
pub struct CreateRun<'info> {
    #[account(
        seeds = [b"config"],
        bump = config.bump,
        has_one = admin @ TradeRunError::Unauthorized
    )]
    pub config: Account<'info, Config>,
    #[account(
        init,
        payer = admin,
        space = 8 + Run::INIT_SPACE,
        seeds = [b"run", run_id.as_ref()],
        bump
    )]
    pub run: Account<'info, Run>,
    #[account(mut)]
    pub admin: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct JoinRun<'info> {
    #[account(mut, seeds = [b"run", run.run_id.as_ref()], bump = run.bump)]
    pub run: Account<'info, Run>,
    #[account(
        init,
        payer = player,
        space = 8 + Entry::INIT_SPACE,
        seeds = [b"entry", run.key().as_ref(), player.key().as_ref()],
        bump
    )]
    pub entry: Account<'info, Entry>,
    #[account(mut)]
    pub player: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdateSquad<'info> {
    #[account(seeds = [b"run", run.run_id.as_ref()], bump = run.bump)]
    pub run: Account<'info, Run>,
    #[account(
        mut,
        seeds = [b"entry", run.key().as_ref(), player.key().as_ref()],
        bump = entry.bump,
        has_one = run @ TradeRunError::WrongRun,
        has_one = player @ TradeRunError::Unauthorized
    )]
    pub entry: Account<'info, Entry>,
    pub player: Signer<'info>,
}

#[derive(Accounts)]
pub struct SettleRun<'info> {
    #[account(
        seeds = [b"config"],
        bump = config.bump,
        has_one = admin @ TradeRunError::Unauthorized,
        has_one = treasury @ TradeRunError::WrongTreasury
    )]
    pub config: Account<'info, Config>,
    #[account(mut, seeds = [b"run", run.run_id.as_ref()], bump = run.bump)]
    pub run: Account<'info, Run>,
    pub admin: Signer<'info>,
    /// CHECK: only receives lamports; must be the treasury named in the config.
    #[account(mut)]
    pub treasury: UncheckedAccount<'info>,
}

#[derive(Accounts)]
pub struct ClaimPrize<'info> {
    #[account(mut, seeds = [b"run", run.run_id.as_ref()], bump = run.bump)]
    pub run: Account<'info, Run>,
    #[account(
        mut,
        seeds = [b"entry", run.key().as_ref(), player.key().as_ref()],
        bump = entry.bump,
        has_one = run @ TradeRunError::WrongRun,
        has_one = player @ TradeRunError::Unauthorized
    )]
    pub entry: Account<'info, Entry>,
    /// CHECK: only receives lamports; must be the wallet that joined.
    #[account(mut)]
    pub player: UncheckedAccount<'info>,
}

#[derive(Accounts)]
pub struct CancelRun<'info> {
    #[account(seeds = [b"config"], bump = config.bump)]
    pub config: Account<'info, Config>,
    #[account(mut, seeds = [b"run", run.run_id.as_ref()], bump = run.bump)]
    pub run: Account<'info, Run>,
    pub authority: Signer<'info>,
}

#[derive(Accounts)]
pub struct Refund<'info> {
    #[account(mut, seeds = [b"run", run.run_id.as_ref()], bump = run.bump)]
    pub run: Account<'info, Run>,
    #[account(
        mut,
        close = player,
        seeds = [b"entry", run.key().as_ref(), player.key().as_ref()],
        bump = entry.bump,
        has_one = run @ TradeRunError::WrongRun,
        has_one = player @ TradeRunError::Unauthorized
    )]
    pub entry: Account<'info, Entry>,
    /// CHECK: only receives lamports; must be the wallet that joined.
    #[account(mut)]
    pub player: UncheckedAccount<'info>,
}

#[account]
#[derive(InitSpace)]
pub struct Config {
    /// The house key: creates, settles and cancels Runs.
    pub admin: Pubkey,
    /// Where the house share is sent.
    pub treasury: Pubkey,
    /// House share of each pool, in basis points.
    pub fee_bps: u16,
    pub bump: u8,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq, InitSpace, Debug)]
pub enum RunStatus {
    Open,
    Settled,
    Cancelled,
}

#[account]
#[derive(InitSpace)]
pub struct Run {
    /// The Run's id in the game database (a UUID).
    pub run_id: [u8; 16],
    pub board_hash: [u8; 32],
    pub starts_at: i64,
    pub ends_at: i64,
    /// Lamports per player. 0 is a free Run.
    pub entry_fee: u64,
    pub max_players: u32,
    pub player_count: u32,
    /// Every entry fee paid in.
    pub pool: u64,
    /// Everything paid out so far: treasury share, prizes and refunds.
    pub paid_out: u64,
    pub prizes_total: u64,
    /// The fee rate when the Run was created. Later config changes do not touch it.
    pub fee_bps: u16,
    pub status: RunStatus,
    pub result_hash: [u8; 32],
    pub settled_at: i64,
    pub bump: u8,
}

#[account]
#[derive(InitSpace)]
pub struct Entry {
    pub run: Pubkey,
    pub player: Pubkey,
    /// Hash of the player's picks, roles and a secret salt.
    pub commitment: [u8; 32],
    pub prize: u64,
    pub claimed: bool,
    pub sealed_at: i64,
    pub bump: u8,
}

#[event]
pub struct RunCreated {
    pub run: Pubkey,
    pub run_id: [u8; 16],
    pub board_hash: [u8; 32],
    pub starts_at: i64,
    pub ends_at: i64,
    pub entry_fee: u64,
    pub max_players: u32,
}

#[event]
pub struct SquadSealed {
    pub run: Pubkey,
    pub player: Pubkey,
    pub commitment: [u8; 32],
    pub paid: u64,
}

#[event]
pub struct RunSettled {
    pub run: Pubkey,
    pub result_hash: [u8; 32],
    pub pool: u64,
    pub prizes_total: u64,
    pub treasury_amount: u64,
}

#[event]
pub struct PrizeClaimed {
    pub run: Pubkey,
    pub player: Pubkey,
    pub amount: u64,
}

#[event]
pub struct RunCancelled {
    pub run: Pubkey,
}

#[event]
pub struct Refunded {
    pub run: Pubkey,
    pub player: Pubkey,
    pub amount: u64,
}

#[error_code]
pub enum TradeRunError {
    #[msg("Not allowed to do this")]
    Unauthorized,
    #[msg("The house share cannot be above 20%")]
    FeeTooHigh,
    #[msg("The Run must start in the future and end after it starts")]
    BadSchedule,
    #[msg("Bad player limit")]
    BadMaxPlayers,
    #[msg("Arithmetic overflow")]
    MathOverflow,
    #[msg("This Run is not open")]
    RunNotOpen,
    #[msg("The bell has rung: squads are locked")]
    BellHasRung,
    #[msg("This Run is full")]
    RunFull,
    #[msg("This Run has not ended yet")]
    RunNotOver,
    #[msg("With fewer than two players, a staked Run must pay its whole prize share or be cancelled")]
    NotEnoughPlayers,
    #[msg("One Entry account is needed per prize")]
    PrizeAccountsMismatch,
    #[msg("Too many winners")]
    TooManyWinners,
    #[msg("A prize cannot be zero")]
    ZeroPrize,
    #[msg("Entry account must be writable")]
    EntryNotWritable,
    #[msg("This entry belongs to a different Run")]
    WrongRun,
    #[msg("The same entry was given two prizes")]
    DuplicateWinner,
    #[msg("Prizes are more than the pool minus the house share")]
    PrizesExceedPool,
    #[msg("Wrong treasury account")]
    WrongTreasury,
    #[msg("This Run has not been settled")]
    RunNotSettled,
    #[msg("No prize for this entry")]
    NoPrize,
    #[msg("Prize already claimed")]
    AlreadyClaimed,
    #[msg("This Run has not been cancelled")]
    RunNotCancelled,
    #[msg("The Run account cannot cover this payment")]
    InsufficientFunds,
}
