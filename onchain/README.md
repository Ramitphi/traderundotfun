# trade.run on Solana

Everything here runs on **Solana devnet**. Devnet SOL is test money with no real value.

## What is on-chain, and what is not

The `trade_run` program (`programs/trade_run/src/lib.rs`, Anchor 0.32) holds:

- **Config**: the house (admin) key, the treasury, the house share (20%, and the program refuses anything higher).
- **Run** (one per Lobby, Daily or Duel): the board hash, bell and end times, entry fee, player count, the pool of entry fees (held in the account itself), status, and the result hash.
- **Entry** (one per wallet per Run): the squad commitment, the prize, and whether it was paid.

| | Where it happens |
|---|---|
| Board hash recorded when a Run opens | on-chain (`create_run`, house key) |
| Squad sealed before the bell (sha256 of picks, roles and a secret salt) | on-chain (`join_run` / `update_squad`, player's wallet) |
| Salt and picks revealed after the bell | trade.run's Verify area (anyone can re-hash them) |
| Entry fees held | on-chain, in the Run account |
| Scores and ranking | **off-chain**: from CoinGecko prices, which a program cannot read |
| Result hash and each winner's prize | on-chain (`settle_run`, house key) |
| 80/20 split: prizes at most 80% of the pool, the rest to the treasury | enforced on-chain |
| Prize and refund payouts | on-chain (`claim_prize`, `refund`); only to the wallet that joined |
| Cancelled Run refunds | on-chain (`cancel_run` + `refund`) |

**This is not trustless.** The house key decides who won, because scoring needs CoinGecko prices. What the chain guarantees is custody, the 80/20 split, that squads were fixed before the bell, that boards were fixed when the Run opened, refunds, and that the reported result cannot be changed later without it showing. If the house never settles a Run, anyone can cancel it one day after it ends and every player gets their fee back.

### Product rules

- Free Runs (every Lobby and Daily) join without any transaction. Sealing on Solana is an optional extra step.
- Staked Runs are Duels with a 0.05 or 0.1 devnet SOL entry fee. Locking in a squad requires the wallet transaction, which pays the fee. House bots never join staked Runs.
- A staked Run with fewer than 2 players at the bell is cancelled, and the fee comes back automatically.
- Of the pool, 80% goes to the winners: everything to the winner with 2 players, otherwise 50/30/20 to the top three. 20% goes to the treasury.
- The house sends prizes and refunds itself, so a winner does not need to sign anything.
- A new player can get 0.25 free devnet SOL from the house with one click when their wallet is low.
- The Time Machine stays off-chain and needs no wallet.
- Without `ONCHAIN_PROGRAM_ID` and `ONCHAIN_HOUSE_SECRET`, the app behaves exactly as before. If Solana is slow, a free Run gives up on recording itself after 8 seconds and plays on.

## Settings (Vercel environment variables)

| Name | Value | Secret? |
|---|---|---|
| `ONCHAIN_PROGRAM_ID` | the deployed program's address | no |
| `ONCHAIN_HOUSE_SECRET` | contents of the house keypair file (a JSON array of 64 numbers) | **yes** |
| `ONCHAIN_RPC_URL` | optional; defaults to `SOLANA_RPC_URL`. Must be a devnet RPC. | no |

`SOLANA_RPC_URL` must also be devnet (`https://api.devnet.solana.com` works).

The house wallet needs devnet SOL: about 0.002 SOL of rent per Run (Lobbies open every 30 minutes, so about 0.1 SOL a day), network fees, and 0.25 SOL per new-player top-up. Fund it at https://faucet.solana.com. Top-ups stop when the house drops below 2 SOL.

## Make the house wallet (on your own computer)

```sh
cd apps/web
bun scripts/onchain-keygen.ts            # writes house-keypair.json, prints the address
```

Paste the file's contents into Vercel as `ONCHAIN_HOUSE_SECRET`. Never paste it into chat or commit it (`.gitignore` already ignores `*keypair*.json`).

## Build and test

```sh
./setup-toolchain.sh                     # Solana CLI 2.3.13 + platform tools v1.52 from GitHub releases
export PATH=/opt/sol/solana-release/bin:$PATH
cargo-build-sbf --tools-version v1.52 --manifest-path programs/trade_run/Cargo.toml
cargo test -p trade_run --test program   # 41 tests: every instruction and failure path
./scripts/e2e.sh                         # TypeScript client against a local validator
DATABASE_URL=postgresql://... ./scripts/server-e2e.sh   # the game server against a local validator (throwaway database)
```

## Deploy to devnet

```sh
solana config set -u https://api.devnet.solana.com -k deployer.json
solana program deploy target/deploy/trade_run.so --program-id program-keypair.json --max-len 400000
cd ../apps/web
bun scripts/onchain-initialize.ts https://api.devnet.solana.com <program-id> deployer.json <house-address> <treasury-address>
solana program set-upgrade-authority <program-id> --new-upgrade-authority <owner-wallet> --skip-new-upgrade-authority-signer-check
```

The program id is fixed in `declare_id!` in `lib.rs`; a new program keypair means updating it and rebuilding.

## Click-by-click test (wallet flows, on your Mac)

Do this after the program is on devnet and the three Vercel settings are in (or locally with the same settings in `.env`). Use two browsers, or one normal and one private window, each logged in with a different account.

1. **Runs page.** Under "Also open" → Duel, a **Stake** row shows *Free / 0.05 devnet SOL / 0.1 devnet SOL*. If it is missing, the settings are not picked up.
2. **Free Lobby, optional seal.** Open a Lobby, Quick pick, **Lock in squad**. No wallet popup should appear. Then:
   - Below the button, **Your wallet** shows your devnet SOL. If it is low, click **Get free devnet SOL**. It should say "Sent 0.25 devnet SOL", with a View link to the explorer.
   - Click **Seal my squad on Solana (optional)** and approve in the Privy popup. Expect "✓ Sealed on Solana", with a Proof link that opens the explorer on devnet.
   - Scroll to **Verify on Solana**. Board hash and "Your sealed squad" both show **✓ matches**.
   - Change one pick and click **Update squad**. The sealed line disappears and the seal button comes back.
3. **Staked Duel, player A.** On the Runs page, pick **0.1 devnet SOL**, click **Challenge a friend to a Duel**. On the Duel page, a yellow "Staked · devnet SOL" box explains the fee. Quick pick, click **Pay 0.1 devnet SOL & lock in**, and approve. Expect "✓ Sealed on Solana". Copy the invite link.
4. **Player B** opens the link, gets free devnet SOL if needed, and pays to lock in the same way.
5. **Wait for the bell (5 minutes) and the end (15 minutes, plus about a minute).** On the ended Duel the winner sees a green "You won 0.16 devnet SOL… Payout" banner without clicking anything. **Verify on Solana** shows the result hash with **✓ matches**, plus both squads revealed under "Everyone's sealed squads".
6. **Cancelled Duel.** Create another staked Duel, lock in as A only, and wait for the bell. Expect "Nobody else joined… your entry fee was returned", with a Refund link.
7. **Cancel in the wallet.** Start a staked lock-in and reject it in the popup. Expect "You cancelled in your wallet. Nothing was charged."
8. **Time Machine** still starts with no wallet and no popups.
