# Submission pack — Long Tail (CoinGecko API x Superteam)

Track: **Consumer Apps with Coingecko Data**
Form: <https://superteam.fun/earn/listing/long-tail-consumer-apps-with-coingecko-data/>
Deadline: **15 December 2026, 23:59:59 UTC** (16 December, 05:29 IST). Results: 22 December.
The form is human-only: the repo owner submits it.

Everything below is a draft for the owner to check and paste. Nothing here should be claimed that the app does not do: Runs are points-only, with no prizes, payouts or on-chain program, and house bots are house squads, not players.

---

## 1. Form answers

### Public GitHub repository

```
https://github.com/Ramitphi/traderundotfun
```

### Demo video (3 minutes maximum; YouTube, Loom or X; viewable by anyone with the link)

```
TODO: paste the link after uploading. Open it in a private window first to confirm it plays without signing in.
```

### Project name and one-line pitch

```
trade.run — a fantasy league for long-tail Solana tokens: draft five small tokens, name a Captain and a Short, and outscore the room in 30 minutes, scored minute by minute on CoinGecko on-chain data.
```

Live app (add it to the pitch field, since the form has no separate field for it):

```
Live: TODO
```

### What role does Coingecko API play in your project?

```
CoinGecko API is the game engine: it decides which tokens are on the board, what each one costs to draft, and every point scored.

1. Boards. Each Run's board of 25 tokens is built from the on-chain pools megafilter endpoint on the Solana network. Our seven rotating board themes are seven different filter queries run on CoinGecko's side: Micro Caps (FDV under $1M), Hot Hands and Comeback (24h price change, top and bottom), Pump Grads (PumpSwap pools), Survivors (pools 90+ days old), Fresh Launches (under 72 hours) and Classic (h6 trending, new pools and movers mixed).

2. Keeping it long-tail and safe. /coins/markets gives us the top 100 coins, which are excluded. From the pool data (liquidity, FDV, 24h volume, 1h transactions and unique traders, pool age) we drop thin, botted, pegged and look-alike tokens, then turn volatility, liquidity and age into a "heat" price so a beginner can see risk as one number.

3. Scoring. Minute OHLCV candles for each token's deepest Solana pool are the only input to scoring. They drive the live leaderboard, the match-centre feed (pumps, dumps, rugs, lead changes) and final results. Every token is scored against the board average, so you win by picking better, not because the market went up.

4. Time Machine. The same candle endpoint lets a new player replay a real hidden hour from the last two days in 60 seconds, with no wallet, so the first game takes a minute.

All calls are server-side with caching (one request per pool per minute however many people watch), and "Data by CoinGecko API" is shown on every page.
```

### How does your project use Solana?

```
Two ways.

1. Solana on-chain data is the whole playing field. Every token in the game is a Solana token, and every price comes from that token's Solana DEX pool (PumpSwap, Raydium, Meteora, Orca), read through CoinGecko's on-chain endpoints. Boards, heat prices and minute-by-minute scores are all derived from Solana pool activity.

2. Players sign in by connecting a Solana wallet (Phantom, Solflare or an embedded wallet, through Privy). The wallet address is the player's identity for joining Lobbies, the Daily and 1v1 Duels and for making moves.

To be clear about scope: Runs are played for points only. There are no entry fees or payouts, no transaction is signed to play, and there is no on-chain program.
```

### Team members' X handles

```
TODO (owner): @________
TODO (owner): is harry-sketch on the team? If yes, add his handle: @________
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
- Keep the footer "Data by CoinGecko API" in at least one shot.
- Say "house bots" when the leaderboard is on screen. Do not say "players" for them.
- Do not mention prizes, winnings, money or payouts. Runs are for points.

| Time | On screen | Say (roughly) |
|---|---|---|
| 0:00–0:15 | Runs home page. Slow scroll: open Lobby card, theme list. | "This is trade.run. It's fantasy football, but for the long tail of Solana tokens. You draft five small tokens, and you're scored every minute on real CoinGecko data. It's for points, not money." |
| 0:15–0:25 | Click **Time Machine**. Board appears. | "The quickest way to learn it is the Time Machine. No wallet. It takes a real hour from the last two days and replays it in sixty seconds." |
| 0:25–0:50 | Point at the heat column, then add 5 tokens (or Quick pick and change one). Budget bar fills. Set Captain (C) and Short (S). | "Every token here came from CoinGecko's on-chain pool filter, after our safety checks. Heat is the risk price: wilder tokens cost more, and I have a hundred to spend. My Captain scores double. My Short scores in reverse, so I want that one to fall." |
| 0:50–1:25 | Click **Start the Time Machine**. Leaderboard moves, match-centre feed fills. Let it run; click **Skip to the end** at about 1:20 if needed. | "Each tick is one real minute of that hour, straight from CoinGecko's minute candles. I'm scored against the board average, so I win by picking better, not because the market went up. These opponents are house bots, and they're labelled." |
| 1:25–1:40 | Result screen: "You replayed [date and time]" and final rank. | "And that's the reveal: the actual hour I just played, and where I finished. One minute, and I know the rules." |
| 1:40–1:55 | Back to Runs. Point at the Lobby card and the theme rota. | "The main game is the Lobby. A new one every thirty minutes, each on a different board. This one is [theme], which is one CoinGecko filter: [one line, for example 'the biggest 24-hour gainers on Solana']." |
| 1:55–2:15 | Click **Connect wallet**, sign in with a Solana wallet, open the Lobby, draft 5, Captain and Short, confirm. | "To play live I connect a Solana wallet. That's my identity here. Same draft: five tokens, a hundred heat, a Captain and a Short." |
| 2:15–2:40 | Cut to the Lobby after the bell (cut the wait out). Live leaderboard, then use **Take Profit** on one token. Show the Swap control. | "The bell's gone. Scores update every minute from live Solana pool prices. I get two moves: Take Profit locks in one token's points, and Swap replaces one token." |
| 2:40–2:50 | Scroll to footer, then back to the Runs page. | "Every board, every price and every point is CoinGecko API data on Solana tokens. trade.run. Try the Time Machine: it takes a minute." |

If the take runs long, cut the Swap line first, then shorten the draft in the Time Machine by using Quick pick.

**After recording:** check the length is under 3:00, upload as **Public or Unlisted** (not Private), and open the link in a private window.

---

## 3. X posts (tag @coingecko_api and @superteam)

Post at least one before submitting. Attach a screenshot or a short clip; replace the bracketed parts.

**Post 1 — build in public**

```
Building trade.run for the Long Tail hackathon: a fantasy league for small Solana tokens.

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
trade.run is live.

A new Lobby every 30 minutes, each on a different board: Micro Caps, Hot Hands, Pump Grads, Comeback, Survivors, Fresh Launches.

Points only, no money. Every board and every score comes from @coingecko_api data on Solana tokens.

[live link] @superteam

[demo video]
```

---

## 4. Final pre-submit checklist

Go through this on the day, top to bottom. Each line names who checks it.

**Repository**

- [ ] `main` contains the finished UI and this README (owner approves the merges: UI branch first, then `claude/submission`).
- [ ] The repo is public and opens in a private window.
- [ ] README has the live link and the video link, and no line containing `TODO`. (Four screenshots are in; retake them from the live site if token logos and the wallet button look better there.)
- [ ] `apps/web/.env.example` has empty values only.
- [ ] Secrets scan of the full history of `main` is clean (re-run after the last merge).
- [ ] `cd packages && bun test` passes; `apps/web` type check and lint pass.

**Live app** (open in a private window, on a phone too if possible)

- [ ] `/runs` loads and shows an open Lobby and the Daily with real token names.
- [ ] No "Simulated prices" banner anywhere. Vercel has `MARKET_DATA_SOURCE=coingecko`.
- [ ] Time Machine plays start to finish without a wallet and ends on "You replayed [date]".
- [ ] Wallet sign-in works and a signed-in player can join a Lobby.
- [ ] "Data by CoinGecko API" is visible in the footer on `/runs` and on a Run page.
- [ ] House squads show the BOT label.
- [ ] Old pages (`/contests`, `/teams`, `/create-team`) are not in the navigation.

**Video**

- [ ] 3:00 or shorter.
- [ ] Recorded on the live app (or locally) with real CoinGecko data; no simulated banner; attribution visible in at least one shot.
- [ ] Does not mention prizes or payouts; bots are called house bots.
- [ ] Public or unlisted, plays in a private window.

**Owner-only**

- [ ] Read the attribution guide and confirm the footer meets it: <https://brand.coingecko.com/resources/attribution-guide>
- [ ] Check CoinGecko's excluded-countries list: <https://support.coingecko.com/hc/en-us/articles/51759637961881-Excluded-Countries-List>
- [ ] Decide whether harry-sketch is on the team; collect every team member's X handle.
- [ ] At least one X post tagging @coingecko_api and @superteam is live.
- [ ] The CoinGecko key exists only in Vercel's settings and your local `.env`: not in the repo, the video, a screenshot or a post.
- [ ] This project is entered in this one track only.

**Submit**

- [ ] Paste the answers from section 1 into the form and submit. Target: 15 December, 16:00 UTC (21:30 IST), eight hours before the deadline.
- [ ] After submitting, open the submission and click each link once.

Note for after the hackathon: the complimentary CoinGecko key stops working on 31 December 2026. The live app needs a paid plan that includes the megafilter endpoint to keep running after that.
