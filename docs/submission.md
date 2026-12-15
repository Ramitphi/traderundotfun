# Submission pack — Long Tail (CoinGecko API x Superteam)

Track: **Consumer Apps with Coingecko Data**
Form: <https://superteam.fun/earn/listing/long-tail-consumer-apps-with-coingecko-data/>
Deadline: **15 December 2026, 23:59:59 UTC** (16 December, 05:29 IST). Results: 22 December.
The form is human-only: the repo owner submits it.

Everything below is a draft for the owner to check and paste. Nothing here should be claimed that the app does not do. Everything below matches `main` as of 15 December, 19:00 UTC: free Runs for points, and paid Runs whose entry fees are held and paid out by a Solana program **on devnet** (devnet SOL is test money with no value). Scoring is off-chain, so the house reports the winners: never call it trustless. House bots are house squads, not players. They never join paid Lobbies, the Daily or Duels; in paid Sprints they rank but are never paid.

---

## 1. Form answers

In the order the form asks for them. Fields with a `https://` box already show `https://`, so paste the links **without** it.

### Link to Your Submission (required: your most useful link)

```
traderun.fun
```

### Tweet Link (optional)

The link to your X post from section 3, without `https://` (for example `x.com/...`).

### Public GitHub repository

```
github.com/Ramitphi/traderundotfun
```

### Demo video (3 minutes maximum; YouTube, Loom or X; viewable by anyone with the link)

```
TODO: paste the link after uploading. Open it in a private window first to confirm it plays without signing in.
```

### Project name and one-line pitch

```
traderun.fun — a fantasy league for long-tail Solana tokens: draft five small tokens, name a Captain and a Short, and outscore the room, scored minute by minute on CoinGecko on-chain data, with paid Runs sealed and paid out by a Solana program on devnet.
```

Add the live app on a second line of the pitch field, since the form has no separate field for it:

```
Live: https://traderun.fun
```

### What role does Coingecko API play in your project?

```
CoinGecko API is the game engine: it decides which tokens are on the board, what each one costs to draft, and every point scored.

1. Boards. Each Run's board of 25 tokens is built from the on-chain pools megafilter endpoint on the Solana network. Our seven rotating board themes are seven different filter queries run on CoinGecko's side: Micro Caps (FDV under $1M), Hot Hands and Comeback (24h price change, top and bottom), Pump Grads (PumpSwap pools), Survivors (pools 90+ days old), Fresh Launches (under 72 hours) and Classic (h6 trending, new pools and movers mixed).

2. Keeping it long-tail and safe. /coins/markets gives us the top 100 coins, which are excluded. From the pool data (liquidity, FDV, 24h volume, 1h transactions and unique traders, pool age) we drop thin, botted, pegged and look-alike tokens, then turn volatility, liquidity and age into a "heat" price so a beginner can see risk as one number.

3. Scoring. Minute OHLCV candles for each token's deepest Solana pool are the only input to scoring. They drive the live leaderboard, the match-centre feed (pumps, dumps, rugs, lead changes) and final results. Every token is scored against the board average, so you win by picking better, not because the market went up.

4. Time Machine. The same candle endpoint lets a new player replay a real hidden hour from the last two days in 60 seconds, with no wallet, so the first game takes a minute.

5. Entry fees. A paid Run's fee is set in dollars and converted to devnet SOL with /simple/price when the Run opens.

All calls are server-side with caching (one request per pool per minute however many people watch), and "Powered by CoinGecko API" is shown on every page and next to the boards.
```

### How does your project use Solana?

```
Three ways. Everything on-chain runs on Solana devnet.

1. Solana on-chain data is the whole playing field. Every token in the game is a Solana token, and every price comes from that token's Solana DEX pool (PumpSwap, Raydium, Meteora, Orca), read through CoinGecko's on-chain endpoints.

2. Players sign in with a Solana wallet (Phantom, Solflare or an embedded wallet, through Privy). The Time Machine needs no wallet.

3. A Solana program we wrote (Anchor, "trade_run", 7zfnrxrxjBmXk2jTTprdmVdtMjuewbqgUMar8KQzPix on devnet) runs the paid games. Every half hour there is a free Lobby for points and a paid Lobby; the Daily and 10-minute Sprints are paid, and Duels can be free or staked.
- When a Run opens, the house records a hash of its board on-chain, so the board cannot be changed later.
- Locking in a squad on a paid Run is one wallet transaction: it pays the entry fee into the Run's own account and seals a hash of the squad before the bell. After the bell the picks are revealed, and a "Verify on Solana" panel re-checks every hash.
- The program enforces the payout: at most 80% of the pool to the winners and the rest to the treasury. Prizes and refunds can only go to the wallet that joined. They are sent automatically in the background, or straight away with a Claim button; the house signs and pays the fee, so the player signs nothing.
- With fewer than two paying players at the bell the Run is cancelled and every fee refunded; if a Run is never settled, anyone can cancel it a day later and everyone gets their fee back.
- A hash of the final result is recorded on-chain.
- New players can get free devnet SOL with one click, so nobody has to find a faucet.

Limits, stated plainly: it is devnet, so the SOL has no value; and it is not trustless. Scores come from CoinGecko prices off-chain, so the house reports the winners. The chain guarantees custody of the fees, the 80/20 split, squads fixed before the bell, boards fixed at the start, refunds, and a result that cannot be quietly changed.
```

### Team members' X handles

```
TODO (owner): @________
TODO (owner): harry-sketch is on the team; add his handle: @________
```

### Any feedback on building with Coingecko API? (optional)

Draft, to edit or drop. Only keep the lines you agree with:

```
The on-chain megafilter endpoint made themed boards possible: each theme is one server-side query instead of us crawling pools. Two things we worked around: the honeypot check returned no data for Solana pools, and the trust-score check removed about two thirds of otherwise healthy long-tail tokens, so we built our own safety rules from liquidity, FDV, trader counts and pool age. A per-pool "unique traders" field in more time windows, and batch OHLCV for several pools in one call, would have saved the most requests.
```

---

## 2. Demo video script (target 2:45, hard limit 3:00)

**Before recording**

- Record on the **live app** if it is up. If it is not, recording the app running on your own computer is acceptable, as long as it uses real CoinGecko data (`MARKET_DATA_SOURCE=coingecko`). Never record with `MARKET_DATA_SOURCE=simulated`: if a "Simulated prices" banner is visible anywhere, stop, because that recording cannot be submitted.
- Browser at 1440 px wide or more, zoom 110 to 125%, bookmarks bar hidden, one tab, no other accounts or wallets with real names visible.
- Have a wallet ready that is already signed in once, so the sign-in pop-up is quick.
- Start recording about 3 to 5 minutes before a half hour (:25 or :55), so a Lobby bell rings during the take. Check the theme list on the Runs page and pick a slot with a theme that is easy to explain (Hot Hands, Comeback or Pump Grads).
- Keep the footer "Powered by CoinGecko API" in at least one shot.
- Say "house bots" when the leaderboard is on screen. Do not say "players" for them.
- Say "devnet SOL" or "test SOL" every time money is on screen or mentioned. Never say "win money", "earn" or "real rewards", and never mention mainnet.
- Say once that scoring is off-chain (it needs CoinGecko prices), so the house reports the winners.
- To show a paid Run finishing you need **two browsers signed in with two different wallets**, both topped up with devnet SOL: a paid Run with one player is cancelled and refunded. If that is not possible, show the free Lobby live and the paid lock-in only, and say the payout happens at the end.
- Do your own wallet click-test first (the list is in `onchain/README.md`). Do not record a paid flow you have not seen work.

| Time | On screen | Say (roughly) |
|---|---|---|
| 0:00–0:12 | Runs home page. | "This is traderun.fun: a fantasy league for small Solana tokens, scored every minute on real CoinGecko data." |
| 0:12–0:55 | **Time Machine**: point at the heat column, Quick pick, set Captain (C) and Short (S), start, then **Skip to the end** and the result. | "The Time Machine teaches it in a minute, with no wallet. Every token came from CoinGecko's on-chain pool filter. Heat is the risk price, and I have a hundred to spend. My Captain scores double, my Short scores in reverse. I'm scored against the board average on real minute candles from a hidden past hour. The opponents here are house bots." |
| 0:55–1:10 | Back to Runs: the free and the paid Lobby cards side by side, the theme list. | "The live game is the Lobby: a new themed board every thirty minutes, each one a different CoinGecko filter. There's a free one for points, and a paid one on Solana devnet." |
| 1:10–1:40 | Connect wallet, open the paid Lobby, draft, click the pay-and-lock button, approve in the wallet, "Sealed on Solana" appears. | "To play for stakes I connect a Solana wallet. Locking in pays a small entry fee in devnet SOL, which is test money, into a Solana program, and seals a hash of my squad on-chain before the bell." |
| 1:40–1:55 | Second browser locks into the same Run (cut fast). | "A second player does the same." |
| 1:55–2:20 | After the bell (cut the wait): live leaderboard, one **Take Profit**. | "The bell's gone. Scores update every minute from live Solana pool prices through CoinGecko. I get two moves: Take Profit and one Swap." |
| 2:20–2:40 | Ended Run: payout banner, the **Verify on Solana** panel with its "matches" ticks, one explorer link. | "At the end the program pays out eighty percent of the pool to the winners, automatically. And anyone can check it: the board, my sealed squad and the result all match what's on Solana." |
| 2:40–2:50 | Footer "Powered by CoinGecko API", then the Runs page. | "It runs on devnet, and scoring is off-chain because it needs CoinGecko prices. Every board, price and point is CoinGecko API data on Solana tokens. traderun.fun." |

If the take runs long, cut the Swap line first. A paid Lobby takes 30 minutes; for a shorter paid game, use a staked Duel between the two browsers instead (5 minutes to the bell, 15 minutes long), started before you record the rest.

**After recording:** check the length is under 3:00, upload as **Public or Unlisted** (not Private), and open the link in a private window.

---

## 3. X posts (tag @coingecko_api and @superteam)

Post at least one before submitting, and put its link in the form's Tweet Link field. Attach the demo video or a screenshot; replace the bracketed parts. Without X Premium a post is limited to 280 characters, and a link counts as 23.

**Post 0 — submission post (272 characters as X counts them)**

```
What if picking coins worked like a fantasy team?

Draft 5 small Solana tokens, pick a Captain and a Short, and get scored every minute against the board on @coingecko_api data.

Try it in 60 seconds, no wallet: traderun.fun

Built for Long Tail with @superteam
```

**Post 1 — build in public**

```
Building traderun.fun for the Long Tail hackathon: a fantasy league for small Solana tokens.

Draft 5 tokens, pick a Captain and a Short, get scored every minute against the rest of the board.

Boards and scores run on @coingecko_api on-chain data. Thanks @superteam for hosting.

[screenshot of a live Lobby]
```

**Post 2 — the Time Machine**

```
New to crypto and want to see how it plays? The Time Machine replays a real, hidden hour of Solana token prices in 60 seconds. No wallet needed.

Minute candles from @coingecko_api. Built for Long Tail with @superteam.

[live link]
[clip of a replay]
```

**Post 3 — launch**

```
traderun.fun is live: https://traderun.fun

A new Lobby every 30 minutes, each on a different board: Micro Caps, Hot Hands, Pump Grads, Comeback, Survivors, Fresh Launches.

Play free for points, or join a paid Lobby with devnet SOL, held and paid out by our Solana program. Every board and every score comes from @coingecko_api data on Solana tokens.

[live link] @superteam

[demo video]
```

---

## 4. Final pre-submit checklist

Go through this on the day, top to bottom. Each line names who checks it.

**Repository**

- [ ] `main` contains the finished UI and this README (owner approves the merges: UI branch first, then `claude/submission`).
- [ ] The repo is public and opens in a private window.
- [ ] README has the live link (done) and the video link (add it once uploaded), and no line containing `TODO`. Four screenshots are in.
- [ ] `apps/web/.env.example` has empty values only, apart from the public program address.
- [ ] Secrets scan of the full history of `main` is clean (re-run after the last merge).
- [ ] `cd packages && bun test` passes; `apps/web` type check and lint pass.

**Live app** (open in a private window, on a phone too if possible)

- [ ] `/runs` loads and shows an open Lobby and the Daily with real token names.
- [ ] No "Simulated prices" banner anywhere. Vercel has `MARKET_DATA_SOURCE=coingecko`.
- [ ] Time Machine plays start to finish without a wallet and ends on "You replayed [date]".
- [ ] Wallet sign-in works and a signed-in player can join a free Lobby.
- [ ] Vercel has `ONCHAIN_PROGRAM_ID` and `ONCHAIN_HOUSE_SECRET`, and a paid Lobby appears next to the free one.
- [ ] Your wallet click-test passes (list in `onchain/README.md`): pay and lock in, Verify on Solana shows matches, a one-player paid Run is refunded.
- [ ] "Powered by CoinGecko API" is visible in the footer on `/runs` and on a Run page.
- [ ] House squads show the BOT label.
- [ ] Old pages (`/contests`, `/teams`, `/create-team`) are not in the navigation.

**Video**

- [ ] 3:00 or shorter.
- [ ] Recorded on the live app (or locally) with real CoinGecko data; no simulated banner; attribution visible in at least one shot.
- [ ] Money is always called devnet SOL; says scoring is off-chain; bots are called house bots.
- [ ] Public or unlisted, plays in a private window.

**Owner-only**

- [ ] Read the attribution guide and confirm the footer meets it: <https://brand.coingecko.com/resources/attribution-guide>
- [ ] Check CoinGecko's excluded-countries list: <https://support.coingecko.com/hc/en-us/articles/51759637961881-Excluded-Countries-List>
- [ ] Collect every team member's X handle, including harry-sketch's.
- [ ] At least one X post tagging @coingecko_api and @superteam is live.
- [ ] The CoinGecko key exists only in Vercel's settings and your local `.env`: not in the repo, the video, a screenshot or a post.
- [ ] This project is entered in this one track only.

**Submit**

- [ ] Paste the answers from section 1 into the form, tick the confirmation box ("I confirm that I have reviewed the scope of this track…"), and submit. Target: 15 December, 22:00 UTC (16 December, 03:30 IST), two hours before the deadline.
- [ ] After submitting, open the submission and click each link once.

Note for after the hackathon: the complimentary CoinGecko key stops working on 31 December 2026. The live app needs a paid plan that includes the megafilter endpoint to keep running after that.
