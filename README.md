# traderun.fun — Runs

**A fantasy league for long-tail Solana tokens, scored minute by minute on CoinGecko API data.**

**Live app: <https://traderun.fun>**

**Demo video: <https://youtu.be/EJU_vqk9POA>**

Pick five small Solana tokens, name a Captain and a Short, and try to outscore the room: in a 10-minute **Sprint** you can start any time, or a 30-minute **Lobby** that opens every half hour. The Time Machine and the free Lobbies are played for points. Sprints and paid Runs take an entry fee in **Solana devnet SOL (test money with no real value)**, held and paid out by a Solana program.

Built for [Long Tail](https://superteam.fun/earn/hackathon/long-tail/), the CoinGecko API x Superteam hackathon (Consumer Apps track).

## Quick start: play a Sprint on demand

**A Sprint is a live game you can start any time.** It starts **2 minutes** after you click and lasts **10 minutes**, so a full game takes about 12 minutes. Anyone who clicks Sprint in those 2 minutes joins the same room, and house squads (marked **Bot**) fill the empty seats.

1. Open <https://traderun.fun> and press **▶ Start or join a Sprint** (the first card on the home page).
2. **Sign in** through Privy. If you have no Solana wallet, one is made for you.
3. **Draft:** press **Quick pick** for a ready squad (5 tokens under the 100-heat budget, with a Captain and a Short), or pick your own.
4. **Pay 0.01 devnet SOL & lock in.** Devnet SOL is test money with no real value. If your wallet is empty, press **Get free devnet SOL** on the same page, or use the **💧 Devnet faucet** button in the top bar. If you use your own wallet app (for example Phantom), switch it to devnet.
5. **At the bell,** every token starts at 0%. Scores update every minute on CoinGecko's 1-minute candles; the page shows a **Next scores in** countdown. You get one **Take Profit** and one **Swap** during the game.
6. **When it ends,** press **Claim** to get your prize. Playing alone, you get 80% of your fee back. With two paying players the winner gets 80% of the pool; with three or more, the top three split it 50/30/20. Prizes are also sent automatically if you don't press Claim. The payment links to Solana Explorer.

**No wallet, or only a minute?** Press **▶ Start the Time Machine** instead: **Quick pick**, then **Start the Time Machine**. It replays a hidden real hour of CoinGecko prices in 60 seconds, then shows your rank and which hour it was.

The full rules are on the in-app [How it works](https://traderun.fun/how-it-works) page.

| Runs home: Lobbies on rotating board themes | Draft: 5 tokens under a 100-heat budget |
|---|---|
| ![Runs home page with open Lobbies and the theme rotation](docs/screenshots/home.png) | ![Draft screen with the board, heat costs and a full squad](docs/screenshots/draft.png) |
| **Live: leaderboard, squad and match centre** | **Result: the replayed hour is revealed** |
| ![Live Run with leaderboard, squad scores and match-centre feed](docs/screenshots/live.png) | ![Final result of a Time Machine replay](docs/screenshots/result.png) |

Screenshots are of the real app on live CoinGecko data, taken on 15 December: a Time Machine game against house bots. They were taken without the on-chain settings, so the Runs page shows only the free Lobbies; on the live site a paid Lobby appears next to each free one, and the home page now leads with the Sprint.

## How to play

1. **Open a Run.** Each Run has a *board* of up to 25 small Solana tokens. Every token has a *heat* price from 5 to 40: the riskier the token (jumpy price, thin liquidity, young pool), the more heat it costs.
2. **Draft a squad.** Choose 5 tokens that fit inside a budget of 100 heat. Make one your **Captain** (its score counts double) and one your **Short** (its score is reversed, so you win when it falls).
3. **The bell rings.** Squads lock and scoring starts. Every tick (one minute in most formats) each token is compared with the **average of the whole board**. You get 10 points for every 1% your token beats the average by, and lose 10 for every 1% it trails. Because you are scored against the board, you win by picking better, not because the market went up.
4. **Two moves per Run.** **Take Profit** once to lock in one token's points, and **Swap** once to replace a token with another from the board.
5. **Highest score at the final bell wins.** In a paid Run, the winners are paid out of the pool automatically (see [How Solana is used](#how-solana-is-used)).

The **Leaderboard** page (`/leaderboard`) ranks players across all their finished Runs, for the last day, the last week or all time, by total points, with wins and best finish. House bots are not on it.

Two guard rails keep one freak candle from deciding a Run: a token's gain counts up to +100%, and a token that falls 50% below its bell price is "rugged": it stops scoring and costs a flat 50 points (or pays 50 if it was your Short).

### Formats

| Format | Length | Scores every | Wallet needed | Notes |
|---|---|---|---|---|
| **Time Machine** | A past hour, replayed in 60 seconds | 1 minute | No, and free | The fastest way to try the game. Replays a hidden hour from the last two days. |
| **Lobby** | 30 minutes | 1 minute | Yes | The main game. Every half hour two Lobbies open on the same themed board: a **free** one (points only, house bots fill the room) and a **paid** one (about $5 in devnet SOL, no bots). |
| **Daily** | 24 hours | 5 minutes | Yes | One board for everyone. Bell at 14:30 UTC. Paid: about $5 in devnet SOL. |
| **Sprint** | 10 minutes, bell about 2 minutes after you start it | 1 minute | Yes | For when you don't want to wait for the next Lobby bell. Anyone can start one; while one is still open for drafting, everyone who clicks joins the same room. Entry is **0.01 devnet SOL**. House bots fill the room and rank, but are never paid: the 80% goes only to paying players (a lone payer gets 80% of their own fee back). Sprints are never cancelled. If Solana can't be reached, a Sprint opens free. |
| **Duel** | 15 minutes | 1 minute | Yes | 1v1. Create one and send the link to a friend. The creator chooses free, 0.05 or 0.1 devnet SOL. |

### Board themes

Lobbies rotate through seven themes, one every 30 minutes: **Classic** (a mix of trending, new and moving tokens), **Micro Caps** (valued under $1M), **Hot Hands** (top 24h gainers), **Pump Grads** (pump.fun graduates), **Comeback** (top 24h losers), **Survivors** (pools at least 90 days old) and **Fresh Launches** (under 72 hours old).

## How Coingecko API is used

CoinGecko data is the game. Without it there is no board and no score. All calls are made on the server, in [`apps/web/src/server/market/coingecko.ts`](apps/web/src/server/market/coingecko.ts).

| Endpoint | What it does in the product |
|---|---|
| `GET /onchain/pools/megafilter` (network `solana`) | **Builds every board.** Each theme is its own filter query, run on CoinGecko's side: liquidity, 24h volume and FDV limits, pool age, DEX (`pumpswap` for Pump Grads), and sort order (`h6_trending`, 24h price change up or down, 24h volume, transaction count). The response also supplies each token's price, FDV, liquidity, 1h/6h/24h change, 1h transactions and unique traders, which the board builder uses for its safety checks and for the heat price. |
| `GET /coins/markets` | **Keeps the board long-tail.** The top 100 coins by market cap are fetched once an hour. They are excluded from every board, and so is any token that copies one of their ticker symbols. |
| `GET /simple/price` (`solana` in USD) | **Prices the entry fee.** A paid Run's fee is set in dollars and converted to devnet SOL at the current SOL price when the Run is created. |
| `GET /onchain/networks/solana/pools/{pool}/ohlcv/minute` | **The only input to scoring.** 1-minute candles (5-minute for the Daily) for each token's deepest pool drive the live leaderboard, the match-centre feed (pumps, dumps, lead changes, rugs), final results, and the Time Machine, which replays a real past hour from the same candles. |

How the data is used after it arrives, in [`packages/runs/board.ts`](packages/runs/board.ts):

- **Safety checks.** A pool is dropped if it is not quoted in SOL, USDC or USDT, has too little liquidity or volume, is valued at more than 60 times its liquidity, has fewer than 40 unique traders in the last hour, or shows more than 10 transactions per trader (a sign of bots trading back and forth). Wrapped, staked and stable assets are dropped because they do not move. Tokens that share a symbol with another token on the board, or that borrow the ticker of a top-100 coin without being that coin (a "BTC" that is not Bitcoin), are treated as impersonation, and offensive names are blocked.
- **One pool per token**: the deepest one, where the price is hardest to move.
- **Heat.** Volatility, thin liquidity and pool age are combined into a risk rank, which becomes the token's draft price.

Responses are cached on the server (board inputs for 5 minutes, candles per pool per tick), so a live Run asks CoinGecko once per pool per minute however many people are watching.

**Attribution:** "Powered by CoinGecko API", linking to CoinGecko, is in the footer of every page and next to the draft board and the live Board performance panel, worded as CoinGecko's attribution guide asks. Full rules are on the in-app [How it works](https://traderun.fun/how-it-works) page.

## How Solana is used

- **Solana on-chain data.** Every token in the game is a Solana token, and every price is taken from that token's Solana DEX pool (Raydium, Meteora, Orca, PumpSwap and others) through CoinGecko's on-chain endpoints. Boards, heat prices and scores are all derived from Solana pool activity.
- **Solana wallet login.** Players connect a Solana wallet (Phantom, Solflare, any detected Solana wallet, or an embedded wallet created at sign-in) through [Privy](https://www.privy.io/). The Time Machine needs no wallet.
- **A Solana program, `trade_run`** (Anchor, source in [`onchain/`](onchain/README.md)), deployed on **devnet** at [`7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix`](https://explorer.solana.com/address/7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix?cluster=devnet):
  - **Boards are fixed when a Run opens.** The house records a hash of the board on-chain when each Lobby, Daily and Duel is created.
  - **Squads are sealed before the bell.** On a paid Run, locking in a squad is a transaction from the player's wallet that pays the entry fee and stores a hash of their picks, roles and a secret salt. On a free Run the same seal is an optional extra step. After the bell the picks are revealed, and the Run's "Verify on Solana" panel re-checks the hash in the browser.
  - **Entry fees are held by the program**, in the Run's own account.
  - **The payout is enforced on-chain.** Winners get at most 80% of the pool (all of it with two players, otherwise 50/30/20 to the top three) and the rest goes to the treasury; the program refuses any other split. Prizes and refunds can only go to the wallet that joined, and the house sends them automatically, so a winner signs nothing.
  - **Nobody has to wait on the page.** A background job on the server settles each paid Run after it ends and sends prizes and refunds. A **Claim** button on the result also lets a player trigger their own payout straight away; the house signs and pays the network fee, so the player signs nothing and needs no SOL, and the program refuses a second payment.
  - **Refunds.** A paid Run with fewer than two players at the bell is cancelled and every fee returned. If the house never settles a Run, anyone can cancel it a day after it ends and every player gets their fee back.
  - **Results are tamper-evident.** The house records a hash of the final result on-chain.
- **Free devnet SOL.** A player whose wallet is low can get 0.25 devnet SOL from the house wallet with one click, so nobody needs to find a faucet first. The Run page offers it before asking to pay.
- **If Solana can't be reached**, nobody is blocked: no paid Lobby is offered that half hour, the Daily opens free with house bots, and free play carries on.

**What is not on-chain, and why.** Scores are calculated off-chain from CoinGecko prices, which a Solana program cannot read, so the house key reports who won. This is **not trustless**. What the chain guarantees is custody of the fees, the 80/20 split, that squads were fixed before the bell, that boards were fixed when the Run opened, refunds, and a result that cannot be quietly changed afterwards. It runs on devnet only; devnet SOL has no value.

## Honest notes

- **House bots.** Empty seats are filled with house squads so a Run always has opponents (a Lobby is topped up to 6 squads, a Time Machine replay has 9). They pick five random tokens that fit the budget, with a random Captain and Short, and are labelled **BOT** on the leaderboard. They are not real players. They never join a paid Lobby, the Daily or a Duel; in a paid Sprint they fill the room and rank, but they hold no on-chain entry and are never paid.
- **Simulated mode.** Setting `MARKET_DATA_SOURCE=simulated` plays Runs on made-up prices so the app can be developed without an API key. Those Runs show a "Simulated prices" banner. The deployed app and the demo video use `MARKET_DATA_SOURCE=coingecko`, which is also the default.
- **Not built:** a mainnet deployment or any real-money play, trustless scoring (see above), and a mobile app.
- **What was tested where.** The full paid flow (three players pay and seal a paid Lobby, the Run is settled on-chain with 20% to the treasury and 50/30/20 of the rest to the winners, and a one-player paid Lobby is cancelled and refunded) was run on devnet with real transactions through the game server; see [`onchain/README.md`](onchain/README.md). The wallet pop-ups themselves are exercised by hand in a browser.
- **Older pages.** The repository still contains pages from an earlier version of the product (`/markets`, `/contests`, `/teams`, `/create-team`), which are no longer linked from the navigation, including a devnet-only SOL fee for creating a team. They are not part of this entry. The `TREASURY_WALLET_ADDRESS` and `PAYMENT_QUOTE_SECRET` settings exist only for them.
- **Timeline.** The first commit in this repository is dated 10 December 2026; everything was built during the hackathon.

## Run it locally

You need [Bun](https://bun.sh) 1.4 or newer, Docker (for Postgres), a CoinGecko **Pro API** key on a plan that includes the on-chain pools megafilter endpoint (the hackathon's Analyst access does), and a free [Privy](https://dashboard.privy.io) app.

```bash
# 1. Install
git clone https://github.com/Ramitphi/traderundotfun.git
cd traderundotfun
bun install

# 2. Start Postgres (user harsh, password coinclash, database coinclash, port 5432)
docker compose up -d

# 3. Configure
cp apps/web/.env.example apps/web/.env
#    then fill in apps/web/.env (see the table below)

# 4. Create the tables
cd apps/web
bun run db:migrate

# 5. Start
bun run dev
```

Open <http://localhost:3000> (it redirects to `/runs`). The first load takes a few seconds while the boards are built. Click **Time Machine** to play a full game in 60 seconds without a wallet.

Scheduled Runs (Lobbies and the Daily) are created when someone opens the Runs page, so there is no background job to set up.

### Environment variables

All of them live in `apps/web/.env` and are checked at startup by [`apps/web/src/env.js`](apps/web/src/env.js). Every variable except `MARKET_DATA_SOURCE` and the two `ONCHAIN_` ones must be set to something, or the app will refuse to start. Without the `ONCHAIN_` settings the app runs points-only, with free Runs and no transactions.

| Variable | What it is for | Value for local use |
|---|---|---|
| `DATABASE_URL` | Postgres connection string. | `postgresql://harsh:coinclash@127.0.0.1:5432/coinclash` (matches `docker-compose.yml`) |
| `COINGECKO_API_URL` | Base URL of the CoinGecko API. | `https://pro-api.coingecko.com/api/v3` |
| `COINGECKO_API_KEY` | Your CoinGecko Pro API key, sent as the `x-cg-pro-api-key` header from the server only. | Your own key. Never commit it. |
| `MARKET_DATA_SOURCE` | `coingecko` (default) for real data, or `simulated` for made-up prices with a warning banner. | `coingecko` |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Your Privy app ID (public). Used for wallet login. | From the Privy dashboard. **It must be a real-looking ID of exactly 25 characters**, or every page returns a 500 error. |
| `PRIVY_APP_SECRET` | Your Privy app secret. Verifies logins on the server. | From the Privy dashboard. |
| `TREASURY_WALLET_ADDRESS` | Receiving address for the older pages' devnet fee. Not used by Runs. | Any Solana address |
| `PAYMENT_QUOTE_SECRET` | Signs fee quotes on the older pages. Not used by Runs. | Any random string |
| `ONCHAIN_PROGRAM_ID` | Optional. Address of the `trade_run` program on devnet. With this and the next one set, paid Runs and on-chain sealing are switched on. | `7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix` |
| `ONCHAIN_HOUSE_SECRET` | Optional, **secret**. The house wallet's keypair, which records boards and results and sends prizes and refunds. See [`onchain/README.md`](onchain/README.md). | Leave empty to run points-only. Never commit it. |

**Just want to look around without wallet login?** Put any 25-character string in `NEXT_PUBLIC_PRIVY_APP_ID` and any text in `PRIVY_APP_SECRET`. The site loads and the Time Machine works in full on real CoinGecko data; only wallet login (and so Lobbies, the Daily and Duels) is unavailable.

**No CoinGecko key?** Set `MARKET_DATA_SOURCE=simulated`, keep the URL above in `COINGECKO_API_URL` and put any text in `COINGECKO_API_KEY`. Prices are then made up and every Run says so.

### Deploying to Vercel

Import the repository in Vercel with the root directory set to `apps/web`, attach a Postgres database (for example Neon from Vercel's Storage tab), and enter the environment variables from the table above in the project settings, with `MARKET_DATA_SOURCE=coingecko`. For paid Runs, also set `ONCHAIN_PROGRAM_ID` and `ONCHAIN_HOUSE_SECRET`; the house key must be the program's admin, and the house wallet needs devnet SOL (see [`onchain/README.md`](onchain/README.md)). [`apps/web/vercel.json`](apps/web/vercel.json) runs the database migrations before each build, so a new database gets its tables on the first deploy. Add the deployed domain to the allowed origins of your Privy app, or wallet login will not work there.

### Tests and checks

```bash
cd packages && bun test                                   # game rules: board, heat, scoring, squads, themes
cd apps/web && SKIP_ENV_VALIDATION=1 bunx tsc --noEmit    # types
cd apps/web && bunx biome check .                         # lint and format
```

The Solana program has its own build, its 41 program tests and end-to-end scripts; see [`onchain/README.md`](onchain/README.md).

## Project layout

| Path | What is there |
|---|---|
| `packages/runs/` | The game rules, with no framework code: board builder, heat pricing, scoring, squad validation, house bots, match-centre events. |
| `packages/constants/` | Formats, rules, board themes and entry fees. |
| `onchain/` | The `trade_run` Solana program (Anchor), its tests, and deploy and test scripts. |
| `apps/web/src/server/onchain/` | The game server's side of the program: opening, settling and cancelling Runs, payouts and refunds. |
| `apps/web/src/server/market/` | CoinGecko client, cache, and the simulated source. |
| `apps/web/src/server/api/services/run.service.ts` | Creates Runs, takes entries and moves, scores live and final results. |
| `apps/web/src/app/runs/` and `apps/web/src/app/_components/Runs/` | The screens. |
| `apps/web/prisma/` | Database schema and migrations. |
| `docs/submission.md` | Hackathon submission pack. |

Stack: Next.js 15, tRPC, Prisma and Postgres, Tailwind, Privy, Bun.

---

Powered by [CoinGecko API](https://www.coingecko.com/en/api?utm_source=traderun.fun&utm_medium=referral).
