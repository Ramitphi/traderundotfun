// Direction A, "Trading desk": dense, calm, everything on one screen.
import {
	BOARD_NOW,
	band,
	FEED,
	icon,
	LEADERBOARD,
	page,
	SCHEDULE,
	SQUAD,
	sg,
	THEMES,
	TOKENS,
	USED_HEAT,
} from "./data.mjs";

const C = {
	CLASSIC: "#b6f23c",
	MICRO_CAPS: "#4cc3ff",
	HOT_HANDS: "#ff8a3c",
	PUMP_GRADS: "#f06bf2",
	COMEBACK: "#9d8cff",
	SURVIVORS: "#2fd8b6",
	FRESH: "#ffd43b",
};

const fonts =
	"family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700";

const css = `
:root{--bg:#090b0e;--pan:#0e1216;--pan2:#131920;--line:#1d252e;--line2:#2a3541;--tx:#d5dde6;--dim:#8794a3;--mute:#5d6977;--acc:#b6f23c;--up:#4ade80;--dn:#ff6b6b;--warn:#ffb84d}
body{background:var(--bg);color:var(--tx);font:13px/1.45 "IBM Plex Sans",sans-serif;width:1440px}
.m{font-family:"IBM Plex Mono",monospace;font-variant-numeric:tabular-nums}
.up{color:var(--up)}.dn{color:var(--dn)}.dim{color:var(--dim)}.mute{color:var(--mute)}
.top{display:flex;align-items:center;height:44px;border-bottom:1px solid var(--line);padding:0 16px;gap:24px;background:var(--pan)}
.logo{font:700 16px "IBM Plex Mono",monospace;letter-spacing:-.02em}.logo b{color:var(--acc)}
.tabs{display:flex;height:100%}.tabs a{display:flex;align-items:center;padding:0 14px;font:500 12px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.06em;color:var(--dim);border-bottom:2px solid transparent}
.tabs a.on{color:var(--acc);border-color:var(--acc)}
.tape{flex:1;display:flex;gap:22px;overflow:hidden;white-space:nowrap;font:500 11px "IBM Plex Mono",monospace;color:var(--dim);border-left:1px solid var(--line);padding-left:20px}
.tape b{color:var(--tx);font-weight:600}
.wal{border:1px solid var(--line2);padding:6px 12px;font:600 11px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.06em;color:var(--tx);background:none}
.foot{border-top:1px solid var(--line);padding:10px 16px;font:500 11px "IBM Plex Mono",monospace;color:var(--mute);display:flex;justify-content:space-between}
.foot b{color:var(--tx)}
.pan{background:var(--pan);border:1px solid var(--line)}
.ph{display:flex;align-items:center;justify-content:space-between;height:34px;padding:0 12px;border-bottom:1px solid var(--line);font:600 11px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--dim)}
.ph b{color:var(--tx)}
.tag{display:inline-flex;align-items:center;gap:5px;font:600 10px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.06em;padding:2px 6px;border:1px solid currentColor}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:32px;padding:0 14px;font:700 11px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.06em;border:1px solid var(--line2);background:none;color:var(--tx)}
.btn.pri{background:var(--acc);border-color:var(--acc);color:#0a0d05}
.live{color:var(--acc)}.live:before,.dot:before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor;margin-right:6px;vertical-align:1px}
table{width:100%;border-collapse:collapse}th{font:500 10px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);text-align:left;padding:8px 12px;border-bottom:1px solid var(--line)}
td{padding:7px 12px;border-bottom:1px solid var(--line)}tr:last-child td{border-bottom:0}.r{text-align:right}
.av{width:22px;height:22px;border-radius:50%;background:var(--pan2);border:1px solid var(--line2);display:inline-flex;align-items:center;justify-content:center;font:700 8px "IBM Plex Mono",monospace;color:var(--dim);flex:none}
.heat{display:inline-flex;align-items:center;gap:8px}.hb{display:flex;gap:1px}.hb i{width:4px;height:12px;background:var(--line2)}
.Calm{color:#4ade80}.Hot{color:#ffb84d}.Wild{color:#ff6b6b}
.Calm .hb i.f{background:#4ade80}.Hot .hb i.f{background:#ffb84d}.Wild .hb i.f{background:#ff6b6b}
`;

const top = (active) => `<header class="top">
<div class="logo">trade<b>.run</b></div>
<nav class="tabs"><a class="${active === "runs" ? "on" : ""}">Runs</a><a>Time Machine</a><a>How it works</a></nav>
<div class="tape"><span>LIVE <b style="color:${C.HOT_HANDS}">HOT HANDS</b> MIN 14/30</span><span>BOARD AVG <b class="up">+2.4%</b></span><span>LEADER <b>Chart Wizard +38.4</b></span><span>NEXT BELL <b style="color:${C.PUMP_GRADS}">PUMP GRADS</b> <b>15:48</b></span><span>PUMP <b>TWO</b> <b class="up">+11.1%</b></span></div>
<button class="wal">Connect wallet</button></header>`;

const foot = `<footer class="foot"><span>Data by <b>CoinGecko API</b></span><span>Scores update every minute · every token is scored against the board average</span></footer>`;

const heat = (h) => {
	const b = band(h);
	const filled = Math.round(h / 5);
	return `<span class="heat ${b}"><span class="m" style="font-weight:600;width:18px;text-align:right">${h}</span><span class="hb">${Array.from({ length: 8 }, (_, i) => `<i class="${i < filled ? "f" : ""}"></i>`).join("")}</span><span class="m" style="font-size:10px;text-transform:uppercase;letter-spacing:.06em">${b}</span></span>`;
};
const tok = (s, n = "") =>
	`<span style="display:inline-flex;align-items:center;gap:9px"><span class="av">${s.slice(0, 3)}</span><b class="m" style="font-weight:600">${s}</b>${n ? `<span class="mute" style="font-size:12px">${n}</span>` : ""}</span>`;
const pc = (v) => `<span class="m ${v > 0 ? "up" : v < 0 ? "dn" : "dim"}">${sg(v)}%</span>`;
const themeBlock = (k, w = 56) =>
	`<span style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:${w}px;align-self:stretch;background:${C[k]};color:#0a0c0f;font:700 10px 'IBM Plex Mono',monospace;letter-spacing:.08em">${icon(THEMES[k].icon, 'width="20" height="20"')}${THEMES[k].code}</span>`;

/* ---------- HOME ---------- */
const runRow = ({ k, kind, title, sub, status, clockL, clock, players, tokens, cta, pri }) => `
<div style="display:flex;align-items:stretch;border-bottom:1px solid var(--line);min-height:74px">
${themeBlock(k)}
<div style="flex:1;padding:10px 16px;display:flex;flex-direction:column;justify-content:center;gap:3px;border-left:0">
<div style="display:flex;align-items:center;gap:10px"><span class="m" style="font-size:10px;letter-spacing:.1em;color:${C[k]};text-transform:uppercase;font-weight:600">${kind}</span><span class="tag" style="color:${C[k]}">${THEMES[k].fact}</span></div>
<div style="font:600 17px 'IBM Plex Sans';letter-spacing:-.01em">${title}</div>
<div class="dim" style="font-size:12px">${sub}</div></div>
<div style="width:110px;padding:12px;display:flex;flex-direction:column;justify-content:center;border-left:1px solid var(--line)"><span class="m mute" style="font-size:10px;text-transform:uppercase;letter-spacing:.08em">Status</span><span class="m ${status === "Live" ? "live" : ""}" style="font-weight:600;color:${status === "Live" ? "" : "var(--warn)"}">${status}</span></div>
<div style="width:120px;padding:12px;display:flex;flex-direction:column;justify-content:center;border-left:1px solid var(--line)"><span class="m mute" style="font-size:10px;text-transform:uppercase;letter-spacing:.08em">${clockL}</span><span class="m" style="font-weight:600;font-size:17px">${clock}</span></div>
<div style="width:130px;padding:12px;display:flex;flex-direction:column;justify-content:center;gap:5px;border-left:1px solid var(--line)"><span class="m mute" style="font-size:10px;text-transform:uppercase;letter-spacing:.08em">Players</span><span class="m" style="font-weight:600">${players[0]}<span class="mute">/${players[1]}</span></span><span style="height:3px;background:var(--line2)"><span style="display:block;height:3px;width:${(players[0] / players[1]) * 100}%;background:${C[k]}"></span></span></div>
<div style="width:90px;padding:12px;display:flex;flex-direction:column;justify-content:center;border-left:1px solid var(--line)"><span class="m mute" style="font-size:10px;text-transform:uppercase;letter-spacing:.08em">Board</span><span class="m" style="font-weight:600">${tokens} tokens</span></div>
<div style="width:190px;padding:12px;display:flex;align-items:center;border-left:1px solid var(--line)"><span class="btn ${pri ? "pri" : ""}" style="width:100%">${cta} →</span></div>
</div>`;

const home = `${top("runs")}
<div style="display:grid;grid-template-columns:292px 1fr;gap:12px;padding:12px">
<aside style="display:flex;flex-direction:column;gap:12px">
<div class="pan"><div class="ph"><b>Theme rotation</b><span>every 30 min</span></div>
<ol>${SCHEDULE.map(
	({ time, theme, state }) => `<li style="display:flex;align-items:stretch;border-bottom:1px solid var(--line);${state === "soon" ? "" : "background:var(--pan2)"}">
<span style="width:4px;background:${C[theme]}"></span>
<span class="m" style="width:54px;padding:10px 0 10px 10px;font-weight:600;color:${state === "soon" ? "var(--dim)" : "var(--tx)"}">${time}</span>
<span style="display:flex;align-items:center;color:${C[theme]};padding-right:9px">${icon(THEMES[theme].icon, 'width="14" height="14"')}</span>
<span style="flex:1;padding:8px 0"><b style="font-weight:600;color:${C[theme]}">${THEMES[theme].label}</b><br><span class="mute" style="font-size:11px">${THEMES[theme].fact}</span></span>
<span class="m" style="padding:10px;font-size:10px;text-transform:uppercase;letter-spacing:.06em;font-weight:600;color:${state === "live" ? "var(--acc)" : state === "drafting" ? "var(--warn)" : "var(--mute)"}">${state === "live" ? "● Live" : state === "drafting" ? "Drafting" : ""}</span></li>`,
).join("")}</ol>
<p class="mute" style="padding:10px 12px;font-size:11px">Every Lobby plays on a different kind of board. Times are your local time.</p></div>
<div class="pan"><div class="ph"><b>How a run works</b></div>
<ol style="padding:6px 12px 10px">${[
	["01", "Draft 5 tokens", "Stay under 100 heat. Hotter tokens move more and cost more."],
	["02", "Name a Captain and a Short", "Captain scores double. Short scores in reverse."],
	["03", "Watch 30 minutes live", "Scores update every minute against the board average."],
	["04", "Make your two moves", "One Take Profit and one Swap per run."],
]
	.map(([n, t, d]) => `<li style="display:flex;gap:10px;padding:7px 0"><span class="m" style="color:var(--acc);font-weight:600">${n}</span><span><b style="font-weight:600">${t}</b><br><span class="dim" style="font-size:12px">${d}</span></span></li>`)
	.join("")}</ol></div>
</aside>
<main style="display:flex;flex-direction:column;gap:12px">
<div class="pan" style="display:flex;align-items:center;gap:24px;padding:16px 18px">
<div style="flex:1"><div class="m" style="font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);font-weight:600">Fantasy league for the long tail</div>
<h1 style="font:600 24px 'IBM Plex Sans';letter-spacing:-.02em;margin:4px 0">Draft 5 small Solana tokens. Outscore the room.</h1>
<p class="dim" style="max-width:640px">Every token is scored against the rest of the board, so you win by picking better, not by the market going up.</p></div>
<div style="border:1px solid var(--acc);padding:12px 14px;width:330px;background:rgba(182,242,60,.05)"><div class="m" style="font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--acc);font-weight:600">Try it now · no wallet needed</div>
<div style="font:600 15px 'IBM Plex Sans';margin:3px 0 10px">Time Machine: replay a hidden past hour in 60 seconds</div>
<span class="btn pri" style="width:100%">▶ Start the Time Machine</span></div></div>

<div class="pan"><div class="ph"><b>Lobbies</b><span>a new themed board every 30 minutes</span></div>
${runRow({ k: "HOT_HANDS", kind: "Lobby · 30 min", title: "Hot Hands", sub: THEMES.HOT_HANDS.tagline, status: "Live", clockL: "Ends in", clock: "15:48", players: [20, 20], tokens: 16, cta: "Watch live" })}
${runRow({ k: "PUMP_GRADS", kind: "Lobby · 30 min", title: "Pump Grads", sub: THEMES.PUMP_GRADS.tagline, status: "Drafting", clockL: "Bell in", clock: "15:48", players: [7, 20], tokens: 12, cta: "Draft your squad", pri: true })}
</div>
<div class="pan"><div class="ph"><b>Also open</b><span>other formats</span></div>
${runRow({ k: "CLASSIC", kind: "Daily · 24 hours", title: "Daily Run", sub: "One squad, a full day. The long game.", status: "Live", clockL: "Ends in", clock: "09:45:12", players: [34, 50], tokens: 25, cta: "Watch live" })}
<div style="display:flex;align-items:center;gap:16px;padding:12px 16px"><span class="tag dim">Duel · 1v1</span><span style="flex:1">Challenge a friend by link. Same board, two squads.</span><span class="btn">Connect wallet to Duel</span></div>
</div>
<div class="pan"><div class="ph"><b>Just finished</b></div>
<table><tr><th>Run</th><th>Ended</th><th>Winner</th><th class="r">Points</th><th class="r">Players</th><th></th></tr>
${[
	["MICRO_CAPS", "13:30", "Diamond Dee", 44.2, 20],
	["CLASSIC", "13:00", "kiki.sol", 29.8, 20],
	["FRESH", "12:30", "Alpha Annie", 61.5, 20],
]
	.map(([k, t, w, p, n]) => `<tr><td><span style="display:inline-flex;align-items:center;gap:8px;color:${C[k]};font-weight:600">${icon(THEMES[k].icon, 'width="13" height="13"')}${THEMES[k].label}</span> <span class="mute">Lobby</span></td><td class="m dim">${t}</td><td>${w}</td><td class="r m up">${sg(p)}</td><td class="r m dim">${n}</td><td class="r m" style="color:var(--dim);font-size:11px;text-transform:uppercase;letter-spacing:.06em">See the result →</td></tr>`)
	.join("")}</table></div>
</main></div>${foot}`;

/* ---------- RUN HEADER ---------- */
const runHead = (k, right) => `<div class="pan" style="display:flex;align-items:stretch;margin:12px 12px 0">
${themeBlock(k, 64)}
<div style="flex:1;padding:10px 16px"><div style="display:flex;gap:10px;align-items:center"><span class="m" style="font-size:10px;letter-spacing:.1em;color:${C[k]};text-transform:uppercase;font-weight:600">Lobby · 30 min</span><span class="tag" style="color:${C[k]}">${THEMES[k].fact}</span></div>
<div style="font:600 20px 'IBM Plex Sans';letter-spacing:-.01em">${THEMES[k].label}</div><div class="dim" style="font-size:12px">${THEMES[k].tagline}</div></div>${right}</div>`;
const stat = (l, v, cls = "") =>
	`<div style="padding:10px 18px;border-left:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;min-width:120px"><span class="m mute" style="font-size:10px;text-transform:uppercase;letter-spacing:.08em">${l}</span><span class="m ${cls}" style="font-weight:600;font-size:18px">${v}</span></div>`;

/* ---------- DRAFT ---------- */
const picked = new Set(SQUAD.map(({ s }) => s));
const segColors = ["#b6f23c", "#8fd0ff", "#ffd43b", "#c5b8ff", "#f8a5f9"];
const draft = `${top("runs")}
${runHead("PUMP_GRADS", stat("Bell in", "15:48", "") + stat("Players", "7<span class='mute'>/20</span>") + stat("Board", "12 tokens"))}
<div style="display:grid;grid-template-columns:1fr 400px;gap:12px;padding:12px">
<div class="pan"><div class="ph"><b>The board</b><span>hotter tokens move more and cost more of your budget</span></div>
<table><tr><th style="width:28px">#</th><th>Token</th><th>Heat cost</th><th class="r">1h</th><th class="r">24h</th><th class="r">Liquidity</th><th class="r">Age</th><th>From</th><th class="r" style="width:120px">Squad</th></tr>
${TOKENS.map((t, i) => {
	const on = picked.has(t.s);
	const tooHot = !on && t.heat > 100 - USED_HEAT;
	return `<tr style="${on ? "background:rgba(182,242,60,.06);box-shadow:inset 3px 0 var(--acc)" : ""}"><td class="m mute">${String(i + 1).padStart(2, "0")}</td><td>${tok(t.s, t.n)}</td><td>${heat(t.heat)}</td><td class="r">${pc(t.h1)}</td><td class="r">${pc(t.h24)}</td><td class="r m">${t.liq}</td><td class="r m dim">${t.age}</td><td class="mute" style="font-size:12px">${t.src}</td><td class="r"><span class="btn" style="height:26px;width:96px;padding:0;${on ? "border-color:var(--acc);color:var(--acc)" : "opacity:.45"}">${on ? "✓ In squad" : tooHot ? "Squad full" : "+ Add"}</span></td></tr>`;
}).join("")}</table></div>
<aside class="pan" style="align-self:start"><div class="ph"><b>Your squad</b><span style="color:var(--tx);text-decoration:underline">Quick pick</span></div>
<div style="padding:14px 12px;border-bottom:1px solid var(--line)">
<div style="display:flex;justify-content:space-between;align-items:baseline"><span class="m mute" style="font-size:10px;text-transform:uppercase;letter-spacing:.08em">Heat budget</span><span class="m" style="font-size:22px;font-weight:600">${USED_HEAT}<span class="mute" style="font-size:14px"> / 100</span></span></div>
<div style="display:flex;height:14px;margin-top:8px;background:var(--line);gap:1px">${SQUAD.map((p, i) => `<span style="width:${p.heat}%;background:${segColors[i]}"></span>`).join("")}</div>
<div style="display:flex;margin-top:4px;gap:1px">${SQUAD.map((p, i) => `<span class="m" style="width:${p.heat}%;font-size:9px;color:${segColors[i]};overflow:hidden">${p.s}</span>`).join("")}<span class="m mute" style="font-size:9px;flex:1;text-align:right">5 left</span></div></div>
<table>${SQUAD.map(
	(p, i) => `<tr><td style="width:6px;padding:0;background:${segColors[i]}"></td><td>${tok(p.s)}</td><td class="m dim r">${p.heat} heat</td><td class="r" style="white-space:nowrap">
<span class="btn" style="height:26px;padding:0 8px;${p.role === "Captain" ? "background:var(--acc);border-color:var(--acc);color:#0a0d05" : "color:var(--mute)"}">Captain ×2</span>
<span class="btn" style="height:26px;padding:0 8px;${p.role === "Short" ? "background:#f06bf2;border-color:#f06bf2;color:#1a071a" : "color:var(--mute)"}">Short</span>
<span class="mute" style="padding-left:6px;font-size:15px">×</span></td></tr>`,
).join("")}</table>
<p class="dim" style="padding:10px 12px;font-size:12px;border-top:1px solid var(--line)"><b style="color:var(--acc)">Captain</b> scores double. <b style="color:#f06bf2">Short</b> scores in reverse: you gain when it falls behind the board.</p>
<div style="padding:12px;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><span class="dim">Squads lock in</span><span class="m" style="color:var(--warn);font-weight:600">15:48</span></div>
<span class="btn pri" style="width:100%;height:40px;font-size:12px">Lock in squad</span>
<p class="mute" style="font-size:11px;text-align:center;margin-top:8px">7 players in so far. House bots fill empty seats at the bell.</p></div></aside>
</div>${foot}`;

/* ---------- LIVE ---------- */
const EV = { Pump: "var(--up)", Dump: "var(--dn)", Rugged: "#ff3b3b", "New leader": "var(--acc)", Climb: "#4cc3ff", "Take profit": "var(--warn)", Swap: "#f06bf2" };
const maxPts = 40;
const live = `${top("runs")}
${runHead("HOT_HANDS", stat("Status", "Live", "live") + stat("Minute", "14<span class='mute'> / 30</span>") + stat("Board average", "+2.4%", "up") + stat("Ends in", "15:48") + stat("You", "#2 <span class='up'>+31.7</span>"))}
<div style="margin:0 12px;height:4px;background:var(--line)"><div style="width:46.6%;height:4px;background:var(--acc)"></div></div>
<div style="display:grid;grid-template-columns:400px 1fr 360px;gap:12px;padding:12px">
<div class="pan"><div class="ph"><b>Leaderboard</b><span>20 players</span></div>
<table>${LEADERBOARD.map(
	(e) => `<tr style="${e.me ? "background:rgba(182,242,60,.07);box-shadow:inset 3px 0 var(--acc)" : ""}"><td class="m" style="width:30px;font-weight:600;color:var(--dim)">${String(e.r).padStart(2, "0")}</td><td class="m" style="width:34px;padding:0;font-size:11px;color:${e.mv > 0 ? "var(--up)" : e.mv < 0 ? "var(--dn)" : "var(--mute)"}">${e.mv > 0 ? `▲${e.mv}` : e.mv < 0 ? `▼${-e.mv}` : "–"}</td><td style="font-weight:${e.me ? 700 : 500}">${e.name}${e.bot ? ' <span class="m mute" style="font-size:9px;border:1px solid var(--line2);padding:0 4px;margin-left:4px">BOT</span>' : ""}</td>
<td style="width:90px;padding:0"><span style="display:flex;height:8px;${e.pts < 0 ? "justify-content:flex-end;width:50%" : "margin-left:50%"}"><span style="width:${(Math.abs(e.pts) / maxPts) * 100}%;background:${e.pts < 0 ? "var(--dn)" : "var(--up)"};opacity:.7"></span></span></td>
<td class="r m ${e.pts < 0 ? "dn" : "up"}" style="font-weight:600;width:70px">${sg(e.pts)}</td></tr>`,
).join("")}</table></div>

<div style="display:flex;flex-direction:column;gap:12px">
<div class="pan"><div class="ph"><b>Your squad</b><span>one Take Profit and one Swap per run</span></div>
<table><tr><th>Token</th><th>Role</th><th class="r">Vs board</th><th class="r">Points</th><th class="r">Your moves</th></tr>
${SQUAD.map(
	(p) => `<tr><td>${tok(p.s)} <span class="m mute" style="font-size:11px;margin-left:6px">${p.heat} heat</span></td><td>${p.role === "Captain" ? '<span class="tag" style="background:var(--acc);color:#0a0d05;border-color:var(--acc)">Captain ×2</span>' : p.role === "Short" ? '<span class="tag" style="color:#f06bf2">Short</span>' : '<span class="mute">–</span>'}</td><td class="r">${pc(p.pct)}</td><td class="r m ${p.pts < 0 ? "dn" : "up"}" style="font-size:16px;font-weight:600">${sg(p.pts)}</td>
<td class="r" style="white-space:nowrap"><span class="btn" style="height:26px;padding:0 9px;color:var(--warn);border-color:rgba(255,184,77,.5)">Take profit</span> <span class="btn" style="height:26px;padding:0 9px;color:#f06bf2;border-color:rgba(240,107,242,.5)">Swap</span></td></tr>`,
).join("")}
<tr><td colspan="3" class="dim">Squad total</td><td class="r m up" style="font-size:18px;font-weight:700">+31.7</td><td class="r mute" style="font-size:11px">Take profit freezes a token's points.</td></tr></table></div>
<div class="pan"><div class="ph"><b>Board performance</b><span>move since the bell · the white line is the board average</span></div>
<div style="padding:10px 12px;display:grid;grid-template-columns:1fr 1fr;column-gap:24px">${BOARD_NOW.map(([s, v]) => {
	const mine = picked.has(s);
	const w = Math.min(50, (Math.abs(v) / 15) * 50);
	return `<div style="display:flex;align-items:center;gap:8px;height:22px"><span class="m" style="width:52px;font-weight:600;color:${mine ? "var(--acc)" : "var(--tx)"}">${s}</span><span style="flex:1;height:10px;position:relative;background:var(--pan2)"><span style="position:absolute;top:0;height:10px;${v < 0 ? `right:50%;` : "left:50%;"}width:${w}%;background:${v < 0 ? "var(--dn)" : "var(--up)"};opacity:.75"></span><span style="position:absolute;left:58%;top:-3px;width:1px;height:16px;background:#fff"></span></span><span class="m ${v < 0 ? "dn" : "up"}" style="width:62px;text-align:right">${s === "NUB" ? "RUGGED" : `${sg(v)}%`}</span></div>`;
}).join("")}</div></div>
</div>

<div class="pan" style="align-self:start"><div class="ph"><b>Match centre</b><span class="live">Live</span></div>
<ol>${FEED.map(
	(f) => `<li style="display:flex;gap:10px;padding:9px 12px;border-bottom:1px solid var(--line)"><span class="m mute" style="width:34px">${String(f.min).padStart(2, "0")}:00</span><span><span class="m" style="font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${EV[f.type]}">${f.type}</span><br>${f.text}</span></li>`,
).join("")}
<li style="display:flex;gap:10px;padding:9px 12px"><span class="m mute" style="width:34px">00:00</span><span class="dim">The bell rings. 20 squads locked in.</span></li></ol></div>
</div>${foot}`;

export default {
	slug: "a-terminal",
	pages: Object.fromEntries(
		Object.entries({ home, draft, live }).map(([k, body]) => [
			k,
			page({ title: `A · Trading desk · ${k}`, fonts, css, body }),
		]),
	),
};
