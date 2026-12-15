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
| A paid Run with fewer than 2 payers | either cancelled and refunded, or settled paying exactly the pool minus the fee back to its player: enforced on-chain |

**This is not trustless.** The house key decides who won, because scoring needs CoinGecko prices. What the chain guarantees is custody, the 80/20 split, that squads were fixed before the bell, that boards were fixed when the Run opened, refunds, and that the reported result cannot be changed later without it showing. If the house never settles a Run, anyone can cancel it one day after it ends and every player gets their fee back.

### Product rules

- **Each 30-minute Lobby slot has two Lobbies on the same theme and board:** a **free** one (points only, house squads fill the room, exactly as before) and a **paid** one (entry fee into the program, no bots). The free one is listed first. **The Daily and Duels are paid.** The Time Machine stays free and wallet-free.
- **Sprints** (started from the Runs page; bell about 2 minutes later, 10 minutes long) are paid with a fixed **0.01 devnet SOL** when on-chain Runs are on. House squads still fill the room and compete for rank, but they hold no on-chain entry and are **never paid**: the pool goes only to paying players, ranked among themselves (winner takes the 80% with two, otherwise 50/30/20; **a lone payer gets the whole 80% back**), and 20% to the treasury. **Sprints are never cancelled.** The Sprint page shows an **On-chain timeline** (Run opened, squad paid and sealed, bell, result recorded, prize paid), each step linking to the explorer. If Solana cannot be reached, a Sprint opens free, as before.
- Paid Lobbies and the Daily cost $5 (`entryFeeUsd` in `packages/constants`, per theme and per format), converted to devnet SOL once, at the SOL price when the Run is created, and fixed on chain for that Run. The fee shows as "0.025 devnet SOL, about $5" (the amount depends on the SOL price). A Duel's creator picks Free, 0.05 or 0.1 devnet SOL.
- Paying is the lock-in: the wallet's `join_run` transaction pays the fee and seals the squad in one step. A paid player can change their squad until the bell with `update_squad`, which needs one wallet approval and costs no extra fee.
- **No house bots in a paid Lobby, Daily or Duel.** With fewer than 2 paying players at the bell, the Run is cancelled on chain and every fee comes back automatically. The Run page says so before anyone pays, with the number who have paid so far.
- **Nobody has to watch a Run for it to pay out.** A background sweep on the server (run after page loads of the Runs list, any Run page and the Leaderboard, at most every 20 seconds per server) cancels and refunds, settles, and delivers prizes and refunds for every paid Run, reading entries straight from the chain. It picks only Runs that still have on-chain work, newest first, a few at a time, and gives each Run a short wait after looking at it so stuck Runs cannot hold up new ones.
- **A save that arrives just after the bell still counts.** If a player's `join_run` or `update_squad` confirmed before the bell but the game hears about it a little later (slow wallet popup or network), the game accepts that sealed squad for 60 seconds after the bell. This is safe: the program refuses both instructions after the bell, and the squad must match the commitment on chain. If a payer on chain is still unknown to the game 2 minutes after the bell, the Run is cancelled and every fee refunded rather than settled against them.
- Of the pool, 80% goes to the winners: everything to the winner with 2 players, otherwise 50/30/20 to the top three. 20% goes to the treasury. The Prize pool box reads the pool from the Run account on Solana.
- The house sends prizes and refunds itself, so a winner does not need to sign anything.
- A new player can get 0.25 free devnet SOL from the house with one click when their wallet is low. This is a transfer from the house wallet, because the devnet RPC faucet is closed.
- **Safety rule:** when the on-chain settings are missing, the SOL price cannot be read, or Solana cannot be reached, no paid Lobby is offered (only the free one, as before; a failed paid Lobby is retried after 5 minutes), and the Daily opens free with house bots. The Runs page is never empty because of Solana. A staked Duel that cannot reach Solana is refused instead, with a message.
- The Time Machine stays off-chain and needs no wallet.
- If a payment lands on chain but the app fails to save the squad, locking in again sees the Entry on chain and sends a free `update_squad`, so the player is never charged twice.

## Settings (Vercel environment variables)

| Name | Value | Secret? |
|---|---|---|
| `ONCHAIN_PROGRAM_ID` | `7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix` (devnet) | no |
| `ONCHAIN_HOUSE_SECRET` | contents of the house keypair file (a JSON array of 64 numbers) | **yes** |

The Solana network is not a setting: the app always uses devnet (`https://api.devnet.solana.com`, fixed in `apps/web/src/onchain/network.ts`). The end-to-end tests point the server at a local validator with `SOLANA_TEST_RPC_URL`; do not set that in Vercel.

The house wallet needs devnet SOL: about 0.002 SOL of rent per Run (about 150 Runs a day with two Lobbies per slot, so about 0.3 SOL a day), network fees, and 0.25 SOL per new-player top-up. Fund it at https://faucet.solana.com. Top-ups stop when the house drops below 0.5 SOL, so Runs can still open.

The public devnet RPC rate-limits busy apps (HTTP 429); the app waits and retries with backoff.

## Make the house wallet (on your own computer)

```sh
cd apps/web
bun scripts/onchain-keygen.ts            # writes house-keypair.json, prints the address
```

Paste the file's contents into Vercel as `ONCHAIN_HOUSE_SECRET`. Never paste it into chat or commit it (`.gitignore` already ignores `*keypair*.json`).

## Build and test

```sh
./setup-toolchain.sh                     # Solana CLI 4.5.0 + platform tools v1.54 from GitHub releases
export PATH=/opt/sol/solana-release/bin:$PATH
# Devnet only accepts SBPF v3 programs (SIMD-0500), so that is the deployed build:
cargo-build-sbf --tools-version v1.54 --arch v3 --manifest-path programs/trade_run/Cargo.toml
# The unit tests run in LiteSVM 0.7, which cannot load v3, so they use a v1 build of the same source.
# Build it with the older platform tools v1.52 (LiteSVM 0.7 cannot run v1.54's v1 output) and its own target dir:
CARGO_TARGET_DIR=target/v1-tools152 cargo-build-sbf --tools-version v1.52 --arch v1 --manifest-path programs/trade_run/Cargo.toml --sbf-out-dir target/deploy-v1
cargo test -p trade_run --test program   # 43 tests: every instruction and failure path
./scripts/e2e.sh                         # TypeScript client against a local Agave 4.5 validator (v3 build)
DATABASE_URL=postgresql://... ./scripts/server-e2e.sh   # the game server against a local validator (throwaway database)
```

## Deploy to devnet

Deployed at **`7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix`** (SBPF v3) on 15 December 2026. The public devnet RPC does not take websocket connections through some proxies, so deploy with `--use-rpc`:

```sh
solana config set -u https://api.devnet.solana.com -k deployer.json
solana program deploy target/deploy/trade_run.so --program-id program-keypair.json --use-rpc
cd ../apps/web
bun scripts/onchain-initialize.ts https://api.devnet.solana.com <program-id> deployer.json <house-address> <treasury-address>
bun scripts/onchain-devnet-smoke.ts https://api.devnet.solana.com <program-id> <payer.json> <house.json>
solana program set-upgrade-authority <program-id> --new-upgrade-authority <owner-wallet> --skip-new-upgrade-authority-signer-check
```

The program id is fixed in `declare_id!` in `lib.rs`; a new program keypair means updating it and rebuilding.

### Live state (15 December 2026)

- Admin (house, signs Run creation and settlement): `9F3YgyPhkGfVd5FY93j9X56mAC3op4qJP5igNSZcSsaK`
- Treasury (receives 20%): `9Bk5xPVeVoKpVtJhCswwZ1BKKbUkFa9UfSXtgSEt1xub`
- Program upgraded on 15 December 2026 (tx `43fXSHVA761ZazpKqQrW5xUPsdvuhwfEn8er9bJPU86HDW423tHFL2eetK2usoWgfA2nYYM8YAPSfBZ3oUyzzWHV`) so a paid Run with one payer can settle by paying back exactly the 80% (for Sprints). Same address, same accounts.
- Upgrade authority: the deployer `G1sFLcLxFAz1NtbmbS6eziwWQDYPwct9XNEvkDeYei17`, held in the build session until the owner asks to move it to their wallet.

Verified on devnet with real transactions before the admin was handed over (`src/onchain/devnet-live.e2e.ts`, real CoinGecko prices, through the game server): three players paid and sealed a paid Lobby with the browser's exact transaction; after the bell the Run was scored, settled on chain, the treasury received exactly 20% and the winners 50/30/20 of the 80% automatically; board, result and every revealed squad matched their hashes; a one-player paid Lobby was cancelled at the bell and the fee refunded.

**If the house key in Vercel does not match the admin**, Solana refuses the house's transactions (Anchor error 6000, `Unauthorized`, shown in the Vercel logs as `[onchain] could not record run … on Solana`). Players then see no paid Lobby, a free Daily, and "Could not open a staked Run on Solana right now" when creating a staked Duel; free play is unaffected.

## Before recording: the wallet test (on your Mac, about 25 minutes)

Use two browsers (or one normal and one private window), logged in as two different accounts, A and B. The fastest paid Run is a Duel: its bell rings 5 minutes after creation and it lasts 15 minutes.

1. **Runs page.** Each slot shows the free Lobby first, then the same board tagged **Paid · devnet SOL** with an Entry of about $5 in devnet SOL. If there is no paid Lobby, the Vercel settings are missing or wrong.
2. **Money for both accounts.** On any paid Run, **Your wallet** sits under the lock-in button. Click **Get free devnet SOL** in both browsers. It should say "Sent 0.25 devnet SOL".
3. **A pays.** As A, on the Duel row pick **0.05 devnet SOL** and click **Challenge a friend to a Duel**. Quick pick, click **Pay 0.05 devnet SOL & lock in**, and approve in the Privy popup. Expect "✓ Sealed on Solana", "Paid · you're in", and a **Prize pool** of 0.04 devnet SOL "on Solana". Copy the invite link.
4. **B pays.** As B, open the link and pay the same way. The prize pool becomes 0.08 devnet SOL.
5. **Bell and result.** At the bell both squads go live. About 16 minutes later the Duel ends. The winner sees a green **"You won 0.08 devnet SOL… Payout"** banner without clicking anything; the Payout link opens the explorer. **Verify on Solana** shows board, squads and result, each **✓ matches**.
6. **Cancelled and refunded.** As A, pay into the next **paid Lobby** (or another staked Duel) and let nobody else join. After the bell, expect **"Fewer than 2 players paid before the bell… Your … devnet SOL is back"** with a Refund link.
7. **Free still works.** The free Lobby and the Time Machine work with no payment and no popups.

## Click-by-click test (full)

Do this after the program is on devnet and the Vercel settings are in (or locally with the same settings in `.env`). Use two browsers, or one normal and one private window, each logged in with a different account.

1. **Runs page.** Each Lobby and the Daily show **Entry: 0.0xx SOL, devnet · ≈$5** instead of the token count. If they say **Free**, the settings are not picked up, or Solana could not be reached when they were created. Under "Also open" → Duel, a **Stake** row shows *Free / 0.05 devnet SOL / 0.1 devnet SOL*.
2. **Top-up.** Open a Lobby. Below the lock-in button, **Your wallet** shows your devnet SOL. If it is low, click **Get free devnet SOL**. It should say "Sent 0.25 devnet SOL" with a View link.
3. **Pay into a Lobby, player A.** The **Entry fee** box shows the fee and "Nobody has paid so far. If fewer than 2 players have paid by the bell…". Quick pick, click **Pay 0.0xx devnet SOL & lock in**, and approve in the Privy popup. Expect "✓ Sealed on Solana" with a Proof link, the Entry fee box saying "Paid · you're in", and the **Prize pool** box showing 80% of one entry, "on Solana".
4. **Change the squad.** Swap one token and click **Update squad (wallet approval)**. Approve. No extra fee is taken; your wallet only pays a tiny network fee.
5. **Player B** pays into the same Lobby. The Prize pool doubles, and the Entry fee box says "2 players have paid".
6. **After the end** (30 minutes, plus about a minute), the winner sees a green "You won … devnet SOL. Payout" banner without clicking anything. **Verify on Solana** shows the board hash, both sealed squads and the result hash, each with **✓ matches**.
7. **Cancelled Run.** Pay into a Lobby nobody else joins and wait for the bell. Expect "Fewer than 2 players paid before the bell… Your 0.0xx devnet SOL is back", with a Refund link.
8. **Staked Duel.** Pick 0.1 devnet SOL and create a Duel. Both players pay and play; after 15 minutes the winner gets 0.16 devnet SOL.
9. **Reject in the wallet.** Start a lock-in and reject it in the popup. Expect "You cancelled in your wallet. Nothing was charged."
10. **Time Machine** still starts with no wallet and no popups.
