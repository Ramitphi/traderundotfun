# trade.run — Runs

**A fantasy league for long-tail Solana tokens, scored minute by minute on CoinGecko API data.**

Pick five small Solana tokens, name a Captain and a Short, and try to outscore the room over the next 30 minutes. No money changes hands: Runs are played for points.

Built for [Long Tail](https://superteam.fun/earn/hackathon/long-tail/), the CoinGecko API x Superteam hackathon (Consumer Apps track).

<!-- TODO(submission): live link and video link are added once the app is deployed -->
- **Live app:** TODO
- **Demo video:** TODO

| Runs home: Lobbies on rotating board themes | Draft: 5 tokens under a 100-heat budget |
|---|---|
| ![Runs home page with open Lobbies and the theme rotation](docs/screenshots/home.png) | ![Draft screen with the board, heat costs and a full squad](docs/screenshots/draft.png) |
| **Live: leaderboard, squad and match centre** | **Result: the replayed hour is revealed** |
| ![Live Run with leaderboard, squad scores and match-centre feed](docs/screenshots/live.png) | ![Final result of a Time Machine replay](docs/screenshots/result.png) |

Screenshots are of the real app on live CoinGecko data (a Time Machine game against house bots).

## How to play

1. **Open a Run.** Each Run has a *board* of up to 25 small Solana tokens. Every token has a *heat* price from 5 to 40: the riskier the token (jumpy price, thin liquidity, young pool), the more heat it costs.
2. **Draft a squad.** Choose 5 tokens that fit inside a budget of 100 heat. Make one your **Captain** (its score counts double) and one your **Short** (its score is reversed, so you win when it falls).
3. **The bell rings.** Squads lock and scoring starts. Every tick (one minute in most formats) each token is compared with the **average of the whole board**. You get 10 points for every 1% your token beats the average by, and lose 10 for every 1% it trails. Because you are scored against the board, you win by picking better, not because the market went up.
4. **Two moves per Run.** **Take Profit** once to lock in one token's points, and **Swap** once to replace a token with another from the board.
5. **Highest score at the final bell wins.**

Two guard rails keep one freak candle from deciding a Run: a token's gain counts up to +100%, and a token that falls 50% below its bell price is "rugged": it stops scoring and costs a flat 50 points (or pays 50 if it was your Short).

### Formats

| Format | Length | Scores every | Wallet needed | Notes |
|---|---|---|---|---|
| **Time Machine** | A past hour, replayed in 60 seconds | 1 minute | No | The fastest way to try the game. Replays a hidden hour from the last two days. |
| **Lobby** | 30 minutes | 1 minute | Yes | The main game. A new Lobby starts every half hour, each on a different board theme. |
| **Daily** | 24 hours | 5 minutes | Yes | One board for everyone. Bell at 14:30 UTC. |
| **Duel** | 15 minutes | 1 minute | Yes | 1v1. Create one and send the link to a friend. |

### Board themes

Lobbies rotate through seven themes, one every 30 minutes: **Classic** (a mix of trending, new and moving tokens), **Micro Caps** (valued under $1M), **Hot Hands** (top 24h gainers), **Pump Grads** (pump.fun graduates), **Comeback** (top 24h losers), **Survivors** (pools at least 90 days old) and **Fresh Launches** (under 72 hours old).

## How Coingecko API is used

CoinGecko data is the game. Without it there is no board and no score. All calls are made on the server, in [`apps/web/src/server/market/coingecko.ts`](apps/web/src/server/market/coingecko.ts).

| Endpoint | What it does in the product |
|---|---|
| `GET /onchain/pools/megafilter` (network `solana`) | **Builds every board.** Each theme is its own filter query, run on CoinGecko's side: liquidity, 24h volume and FDV limits, pool age, DEX (`pumpswap` for Pump Grads), and sort order (`h6_trending`, 24h price change up or down, 24h volume, transaction count). The response also supplies each token's price, FDV, liquidity, 1h/6h/24h change, 1h transactions and unique traders, which the board builder uses for its safety checks and for the heat price. |
| `GET /coins/markets` | **Keeps the board long-tail.** The top 100 coins by market cap are fetched once an hour. They are excluded from every board, and so is any token that copies one of their ticker symbols. |
| `GET /onchain/networks/solana/pools/{pool}/ohlcv/minute` | **The only input to scoring.** 1-minute candles (5-minute for the Daily) for each token's deepest pool drive the live leaderboard, the match-centre feed (pumps, dumps, lead changes, rugs), final results, and the Time Machine, which replays a real past hour from the same candles. |

How the data is used after it arrives, in [`packages/runs/board.ts`](packages/runs/board.ts):

- **Safety checks.** A pool is dropped if it is not quoted in SOL, USDC or USDT, has too little liquidity or volume, is valued at more than 60 times its liquidity, has fewer than 40 unique traders in the last hour, or shows more than 10 transactions per trader (a sign of bots trading back and forth). Wrapped, staked and stable assets are dropped because they do not move. Tokens that share a symbol with another token on the board, or that borrow the ticker of a top-100 coin without being that coin (a "BTC" that is not Bitcoin), are treated as impersonation, and offensive names are blocked.
- **One pool per token**: the deepest one, where the price is hardest to move.
- **Heat.** Volatility, thin liquidity and pool age are combined into a risk rank, which becomes the token's draft price.

Responses are cached on the server (board inputs for 5 minutes, candles per pool per tick), so a live Run asks CoinGecko once per pool per minute however many people are watching.

**Attribution:** "Data by CoinGecko API", linking to CoinGecko, is in the footer of every page.

## How Solana is used

- **Solana on-chain data.** Every token in the game is a Solana token, and every price is taken from that token's Solana DEX pool (Raydium, Meteora, Orca, PumpSwap and others) through CoinGecko's on-chain endpoints. Boards, heat prices and scores are all derived from Solana pool activity.
- **Solana wallet login.** Players connect a Solana wallet (Phantom, Solflare, any detected Solana wallet, or an embedded wallet created at sign-in) through [Privy](https://www.privy.io/). The wallet address is the player's identity: it is required to join a Lobby, the Daily or a Duel and to make Take Profit and Swap moves. The Time Machine needs no wallet.

What Solana is **not** used for: Runs are points-only. There are no entry fees, prizes or payouts, Runs do not ask the wallet to sign a transaction, and there is no on-chain program.

## Honest notes

- **House bots.** Empty seats are filled with house squads so a Run always has opponents (a Lobby is topped up to 6 squads, a Time Machine replay has 9). They pick five random tokens that fit the budget, with a random Captain and Short, and are labelled **BOT** on the leaderboard. They are not real players.
- **Simulated mode.** Setting `MARKET_DATA_SOURCE=simulated` plays Runs on made-up prices so the app can be developed without an API key. Those Runs show a "Simulated prices" banner. The deployed app and the demo video use `MARKET_DATA_SOURCE=coingecko`, which is also the default.
- **Not built:** prizes or payouts of any kind, an on-chain program, a mobile app, and a season-long leaderboard.
- **Older pages.** The repository still contains pages from an earlier version of the product (`/markets`, `/contests`, `/teams`, `/create-team`), which are no longer linked from the navigation, including a devnet-only SOL fee for creating a team. They are not part of this entry. The `SOLANA_*`, `TREASURY_WALLET_ADDRESS` and `PAYMENT_QUOTE_SECRET` settings exist only for them.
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

All of them live in `apps/web/.env` and are checked at startup by [`apps/web/src/env.js`](apps/web/src/env.js). Every variable except `MARKET_DATA_SOURCE` must be set to something, or the app will refuse to start.

| Variable | What it is for | Value for local use |
|---|---|---|
| `DATABASE_URL` | Postgres connection string. | `postgresql://harsh:coinclash@127.0.0.1:5432/coinclash` (matches `docker-compose.yml`) |
| `COINGECKO_API_URL` | Base URL of the CoinGecko API. | `https://pro-api.coingecko.com/api/v3` |
| `COINGECKO_API_KEY` | Your CoinGecko Pro API key, sent as the `x-cg-pro-api-key` header from the server only. | Your own key. Never commit it. |
| `MARKET_DATA_SOURCE` | `coingecko` (default) for real data, or `simulated` for made-up prices with a warning banner. | `coingecko` |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Your Privy app ID (public). Used for wallet login. | From the Privy dashboard. **It must be a real-looking ID of exactly 25 characters**, or every page returns a 500 error. |
| `PRIVY_APP_SECRET` | Your Privy app secret. Verifies logins on the server. | From the Privy dashboard. |
| `SOLANA_RPC_URL` | Solana RPC, used only by the older team pages. | `https://api.devnet.solana.com` |
| `SOLANA_WSS_RPC_URL` | Solana websocket RPC, used only by the older team pages. | `wss://api.devnet.solana.com` |
| `TREASURY_WALLET_ADDRESS` | Receiving address for the older pages' devnet fee. Not used by Runs. | Any Solana address |
| `PAYMENT_QUOTE_SECRET` | Signs fee quotes on the older pages. Not used by Runs. | Any random string |

**Just want to look around without wallet login?** Put any 25-character string in `NEXT_PUBLIC_PRIVY_APP_ID` and any text in `PRIVY_APP_SECRET`. The site loads and the Time Machine works in full on real CoinGecko data; only wallet login (and so Lobbies, the Daily and Duels) is unavailable.

**No CoinGecko key?** Set `MARKET_DATA_SOURCE=simulated`, keep the URL above in `COINGECKO_API_URL` and put any text in `COINGECKO_API_KEY`. Prices are then made up and every Run says so.

### Deploying to Vercel

Import the repository in Vercel with the root directory set to `apps/web`, attach a Postgres database (for example Neon from Vercel's Storage tab), and enter the environment variables from the table above in the project settings, with `MARKET_DATA_SOURCE=coingecko`. [`apps/web/vercel.json`](apps/web/vercel.json) runs the database migrations before each build, so a new database gets its tables on the first deploy. Add the deployed domain to the allowed origins of your Privy app, or wallet login will not work there.

### Tests and checks

```bash
cd packages && bun test                                   # game rules: board, heat, scoring, squads, themes
cd apps/web && SKIP_ENV_VALIDATION=1 bunx tsc --noEmit    # types
cd apps/web && bunx biome check .                         # lint and format
```

## Project layout

| Path | What is there |
|---|---|
| `packages/runs/` | The game rules, with no framework code: board builder, heat pricing, scoring, squad validation, house bots, match-centre events. |
| `packages/constants/` | Formats, rules and board themes. |
| `apps/web/src/server/market/` | CoinGecko client, cache, and the simulated source. |
| `apps/web/src/server/api/services/run.service.ts` | Creates Runs, takes entries and moves, scores live and final results. |
| `apps/web/src/app/runs/` and `apps/web/src/app/_components/Runs/` | The screens. |
| `apps/web/prisma/` | Database schema and migrations. |
| `docs/submission.md` | Hackathon submission pack. |

Stack: Next.js 15, tRPC, Prisma and Postgres, Tailwind, Privy, Bun.

---

Data by [CoinGecko API](https://www.coingecko.com/en/api).
