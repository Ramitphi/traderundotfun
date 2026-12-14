# UI directions

Three visual directions for the trade.run web app, as static mockups (made-up content, nothing here is wired to the app).

| | Direction | Open |
|---|---|---|
| A | Trading desk: dense and calm, everything on one screen | `a-terminal/` |
| B | Game night: bright, chunky cards, friendly | `b-arcade/` |
| C | Match day: sports broadcast scoreboard | `c-broadcast/` |

Each folder has `home.html`, `draft.html` and `live.html` at 1440px wide. Screenshots are in `shots/`.

To rebuild after editing a `*.mjs` file, from the repo root: `bun design/ui-directions/build.mjs`
(screenshots need Playwright; without it only the HTML is written).
