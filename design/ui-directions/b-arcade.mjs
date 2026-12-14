// Direction B, "Game night": bright, chunky, friendly. Themes are collectible cards.
import {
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
	CLASSIC: "#b9ef4b",
	MICRO_CAPS: "#6fd0ff",
	HOT_HANDS: "#ff9b45",
	PUMP_GRADS: "#ff8ae0",
	COMEBACK: "#b3a0ff",
	SURVIVORS: "#4fe0c2",
	FRESH: "#ffdc45",
};

const fonts =
	"family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700";

const css = `
:root{--bg:#fbf4e4;--ink:#1c1a16;--card:#fffdf7;--dim:#5f594d;--up:#0d8a4a;--dn:#d1342f;--sh:4px 4px 0 var(--ink)}
body{background:var(--bg);color:var(--ink);font:15px/1.45 "DM Sans",sans-serif;width:1440px;background-image:radial-gradient(rgba(28,26,22,.07) 1.5px,transparent 1.5px);background-size:22px 22px}
h1,h2,h3,.d{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.05}
.wrap{padding:0 40px 40px}
.top{display:flex;align-items:center;gap:28px;padding:18px 40px}
.logo{font:800 26px "Bricolage Grotesque";letter-spacing:-.04em}.logo b{background:var(--ink);color:#b9ef4b;padding:0 6px;border-radius:8px;margin-left:1px}
.nav{display:flex;gap:6px;flex:1}.nav a{padding:8px 16px;border-radius:99px;font-weight:600}.nav a.on{background:var(--ink);color:#fff}
.card{background:var(--card);border:3px solid var(--ink);border-radius:20px;box-shadow:var(--sh)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:3px solid var(--ink);border-radius:14px;padding:11px 20px;font:700 15px "DM Sans";background:#fff;color:var(--ink);box-shadow:3px 3px 0 var(--ink)}
.btn.dark{background:var(--ink);color:#fff;box-shadow:none}
.pill{display:inline-flex;align-items:center;gap:6px;border:2px solid var(--ink);border-radius:99px;padding:3px 11px;font-weight:700;font-size:12px;background:#fff}
.stk{display:flex;align-items:center;justify-content:center;border:3px solid var(--ink);border-radius:50%;background:#fff}
.av{width:38px;height:38px;border-radius:50%;border:2.5px solid var(--ink);display:inline-flex;align-items:center;justify-content:center;font:800 10px "Bricolage Grotesque";flex:none}
.up{color:var(--up)}.dn{color:var(--dn)}.dim{color:var(--dim)}
.foot{margin:0 40px;padding:18px 0 28px;border-top:3px solid var(--ink);display:flex;justify-content:space-between;font-weight:600;font-size:14px}
.Calm{background:#c9f2d6}.Hot{background:#ffe3a3}.Wild{background:#ffb9ae}
`;

const top = `<header class="top"><div class="logo">trade<b>.run</b></div>
<nav class="nav"><a class="on">Play</a><a>Time Machine</a><a>How to play</a></nav>
<span class="btn" style="padding:8px 16px">Connect wallet</span></header>`;
const foot = `<footer class="foot"><span>Data by <u>CoinGecko API</u></span><span class="dim">A fantasy game for small Solana tokens. No real money at stake.</span></footer>`;

const AVC = ["#ffdc45", "#6fd0ff", "#ff8ae0", "#b9ef4b", "#ff9b45", "#b3a0ff", "#4fe0c2"];
const av = (s, size = 38) =>
	`<span class="av" style="width:${size}px;height:${size}px;background:${AVC[s.charCodeAt(0) % 7]}">${s.slice(0, 3)}</span>`;
const flames = (h) => {
	const b = band(h);
	const n = b === "Calm" ? 1 : b === "Hot" ? 2 : 3;
	return `<span class="pill ${b}" style="padding:3px 9px">${Array.from({ length: n }, () => icon("FaFire", 'width="11" height="11"')).join("")}<b style="font-size:14px;margin-left:2px">${h}</b> ${b}</span>`;
};
const stk = (k, size = 84) =>
	`<span class="stk" style="width:${size}px;height:${size}px;flex:none">${icon(THEMES[k].icon, `width="${size * 0.46}" height="${size * 0.46}"`)}</span>`;

/* ---------- HOME ---------- */
const lobbyCard = ({ k, status, clockL, clock, players, tokens, cta, tilt }) => `
<div class="card" style="background:${C[k]};padding:22px;display:flex;flex-direction:column;gap:14px;transform:rotate(${tilt}deg)">
<div style="display:flex;justify-content:space-between;align-items:flex-start">${stk(k)}
<span class="pill" style="${status === "Live" ? "background:var(--ink);color:#fff" : ""}">${status === "Live" ? '<i style="width:8px;height:8px;border-radius:50%;background:#ff5a4f;display:inline-block"></i> Live now' : status}</span></div>
<div><div style="font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.08em">Lobby</div>
<h3 style="font-size:40px">${THEMES[k].label}</h3>
<p style="margin-top:6px;font-weight:500;min-height:44px">${THEMES[k].tagline}</p></div>
<div><span class="pill">${THEMES[k].fact}</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;background:#fff;border:3px solid var(--ink);border-radius:14px;padding:10px 4px;text-align:center">
<div><div class="dim" style="font-size:12px;font-weight:600">${clockL}</div><div class="d num" style="font-size:22px">${clock}</div></div>
<div style="border-left:2px solid var(--ink)"><div class="dim" style="font-size:12px;font-weight:600">Players</div><div class="d num" style="font-size:22px">${players}</div></div>
<div style="border-left:2px solid var(--ink)"><div class="dim" style="font-size:12px;font-weight:600">Tokens</div><div class="d num" style="font-size:22px">${tokens}</div></div></div>
<span class="btn dark" style="font-size:17px;padding:14px">${cta} →</span></div>`;

const home = `${top}<div class="wrap">
<section style="display:grid;grid-template-columns:1fr 470px;gap:28px;align-items:stretch;margin-top:6px">
<div style="padding:26px 0"><span class="pill" style="background:#b9ef4b">Fantasy game for small Solana tokens</span>
<h1 style="font-size:76px;margin-top:16px">Pick 5 tokens.<br>Beat the room.</h1>
<p style="font-size:19px;max-width:620px;margin-top:16px;color:var(--dim);font-weight:500">Draft a squad under a 100-heat budget, name a Captain and a Short, then watch a 30-minute match. You win by picking better, not by the market going up.</p></div>
<div class="card" style="background:var(--ink);color:#fff;padding:26px;display:flex;flex-direction:column;gap:12px;box-shadow:6px 6px 0 #ffdc45">
<div style="display:flex;gap:16px;align-items:center"><span class="stk" style="width:74px;height:74px;background:#ffdc45;color:var(--ink);border-color:#ffdc45">${icon("FaClockRotateLeft", 'width="34" height="34"')}</span>
<div><div style="font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#ffdc45">Try it now · no wallet needed</div><h2 style="font-size:36px">Time Machine</h2></div></div>
<p style="font-size:17px;color:#e9e4d8">Replay a hidden past hour in <b>60 seconds</b>. Same tokens, real prices, nine house squads to beat.</p>
<span class="btn" style="background:#ffdc45;font-size:19px;padding:16px;box-shadow:none;margin-top:auto">▶ Play a 60-second match</span></div>
</section>

<div style="display:flex;align-items:baseline;gap:14px;margin:34px 0 18px"><h2 style="font-size:34px">Lobbies</h2><span class="dim" style="font-weight:600;font-size:16px">A new kind of board every 30 minutes</span></div>
<section style="display:grid;grid-template-columns:repeat(3,1fr);gap:26px">
${lobbyCard({ k: "HOT_HANDS", status: "Live", clockL: "Ends in", clock: "15:48", players: "20/20", tokens: 16, cta: "Watch live", tilt: -0.6 })}
${lobbyCard({ k: "PUMP_GRADS", status: "Drafting", clockL: "Bell in", clock: "15:48", players: "7/20", tokens: 12, cta: "Draft your squad", tilt: 0.5 })}
${lobbyCard({ k: "COMEBACK", status: "Up next", clockL: "Bell at", clock: "15:00", players: "0/20", tokens: "–", cta: "Opens at 14:30", tilt: -0.4 })}
</section>

<div style="display:flex;align-items:baseline;gap:14px;margin:40px 0 16px"><h2 style="font-size:28px">Coming up</h2><span class="dim" style="font-weight:600">The seven boards take turns. Times are your local time.</span></div>
<ol class="card" style="display:grid;grid-template-columns:repeat(7,1fr);padding:18px 8px">${SCHEDULE.map(
	({ time, theme, state }, i) => `<li style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:0 8px;${i ? "border-left:2px dashed rgba(28,26,22,.25)" : ""}">
<span class="d num" style="font-size:20px">${time}</span>
<span class="stk" style="width:60px;height:60px;background:${C[theme]}">${icon(THEMES[theme].icon, 'width="26" height="26"')}</span>
<b style="font-size:15px">${THEMES[theme].label}</b><span class="dim" style="font-size:12px;font-weight:500;margin-top:-6px">${THEMES[theme].fact}</span>
${state !== "soon" ? `<span class="pill" style="font-size:11px;${state === "live" ? "background:var(--ink);color:#fff" : "background:#ffdc45"}">${state === "live" ? "Live now" : "Drafting"}</span>` : ""}</li>`,
).join("")}</ol>

<section style="display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:30px">
<div class="card" style="padding:20px;display:flex;gap:16px;align-items:center">${`<span class="stk" style="width:64px;height:64px;background:#b9ef4b;flex:none">${icon("FaCalendarDay", 'width="28" height="28"')}</span>`}
<div style="flex:1"><h3 style="font-size:24px">Daily Run</h3><p class="dim" style="font-weight:500">One squad, a full 24 hours. 34 players in · ends in 9h 45m</p></div><span class="btn">Watch live</span></div>
<div class="card" style="padding:20px;display:flex;gap:16px;align-items:center">${`<span class="stk" style="width:64px;height:64px;background:#ff8ae0;flex:none">${icon("FaUserGroup", 'width="28" height="28"')}</span>`}
<div style="flex:1"><h3 style="font-size:24px">Duel</h3><p class="dim" style="font-weight:500">Challenge a friend 1v1. Send them a link, same board for both.</p></div><span class="btn">Challenge a friend</span></div>
</section></div>${foot}`;

/* ---------- RUN BANNER ---------- */
const banner = (k, right) => `<div class="card" style="background:${C[k]};padding:16px 22px;display:flex;align-items:center;gap:18px">${stk(k, 64)}
<div style="flex:1"><div style="font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.08em">Lobby · 30 minutes</div><h1 style="font-size:36px">${THEMES[k].label}</h1><p style="font-weight:500">${THEMES[k].tagline}</p></div>${right}</div>`;
const bstat = (l, v) =>
	`<div style="background:#fff;border:3px solid var(--ink);border-radius:14px;padding:8px 18px;text-align:center;min-width:110px"><div class="dim" style="font-size:12px;font-weight:600">${l}</div><div class="d num" style="font-size:24px">${v}</div></div>`;

/* ---------- DRAFT ---------- */
const picked = new Map(SQUAD.map((p) => [p.s, p]));
const draft = `${top}<div class="wrap">
${banner("PUMP_GRADS", bstat("Bell in", "15:48") + bstat("Players", "7/20"))}
<div style="display:grid;grid-template-columns:1fr 430px;gap:28px;margin-top:26px;align-items:start">
<section><div style="display:flex;align-items:baseline;gap:12px;margin-bottom:14px"><h2 style="font-size:28px">Pick your 5</h2><span class="dim" style="font-weight:600">More flames = moves more, costs more heat</span></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${TOKENS.map((t) => {
	const on = picked.has(t.s);
	const tooHot = !on;
	return `<div class="card" style="padding:14px;border-radius:16px;${on ? "background:#eafcc4;box-shadow:4px 4px 0 var(--ink)" : "box-shadow:none"}">
<div style="display:flex;align-items:center;gap:10px">${av(t.s)}<div style="flex:1;min-width:0"><div class="d" style="font-size:19px">${t.s}</div><div class="dim" style="font-size:12px;font-weight:500">${t.n}</div></div>${flames(t.heat)}</div>
<div style="display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;margin:12px 0;font-size:13px">
<span><span class="dim">1h</span> <b class="num ${t.h1 < 0 ? "dn" : "up"}">${sg(t.h1)}%</b></span><span><span class="dim">24h</span> <b class="num ${t.h24 < 0 ? "dn" : "up"}">${sg(t.h24)}%</b></span><span><span class="dim">Pool</span> <b class="num">${t.liq}</b></span><span><span class="dim">Age</span> <b class="num">${t.age}</b></span></div>
<span class="btn ${on ? "dark" : ""}" style="width:100%;padding:8px;font-size:14px;border-radius:11px;${on ? "" : tooHot ? "box-shadow:none;opacity:.4" : ""}">${on ? "✓ In your squad" : "Squad full"}</span></div>`;
}).join("")}</div></section>

<aside class="card" style="padding:20px;position:sticky;top:20px">
<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:26px">Your squad</h2><span class="pill">🎲 Quick pick</span></div>
<div style="margin-top:14px;display:flex;justify-content:space-between;align-items:baseline"><b>Heat budget</b><span class="d num" style="font-size:26px">${USED_HEAT}<span class="dim" style="font-size:16px"> / 100</span></span></div>
<div style="height:26px;border:3px solid var(--ink);border-radius:99px;overflow:hidden;background:#fff;margin-top:6px"><div style="height:100%;width:${USED_HEAT}%;background:linear-gradient(90deg,#b9ef4b 0%,#ffdc45 55%,#ff9b45 80%,#ff6a55 100%);border-right:3px solid var(--ink)"></div></div>
<p class="dim" style="font-size:13px;font-weight:500;margin-top:5px">5 heat left. Nearly a full tank.</p>
<ol style="display:flex;flex-direction:column;gap:9px;margin-top:14px">${SQUAD.map(
	(p) => `<li style="display:flex;align-items:center;gap:10px;border:2.5px solid var(--ink);border-radius:14px;padding:8px 10px;background:${p.role === "Captain" ? "#eafcc4" : p.role === "Short" ? "#ffe0f6" : "#fff"}">${av(p.s, 34)}
<div style="flex:1"><div class="d" style="font-size:17px">${p.s}</div><div class="dim" style="font-size:12px;font-weight:600">${p.heat} heat</div></div>
<span class="pill" style="${p.role === "Captain" ? "background:var(--ink);color:#b9ef4b" : "opacity:.45"}">${icon("FaCrown", 'width="12" height="12"')} Captain</span>
<span class="pill" style="${p.role === "Short" ? "background:var(--ink);color:#ff8ae0" : "opacity:.45"}">${icon("FaArrowTrendDown", 'width="12" height="12"')} Short</span>
<b style="font-size:18px;padding:0 2px">×</b></li>`,
).join("")}</ol>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;font-size:13px;font-weight:500">
<div style="background:#eafcc4;border-radius:12px;padding:9px 11px"><b>${"👑"} Captain</b><br>Scores double.</div>
<div style="background:#ffe0f6;border-radius:12px;padding:9px 11px"><b>📉 Short</b><br>Scores in reverse. You gain when it falls behind.</div></div>
<span class="btn" style="width:100%;margin-top:16px;background:#b9ef4b;font-size:19px;padding:15px">Lock in squad</span>
<p class="dim" style="text-align:center;font-size:13px;font-weight:500;margin-top:10px">You can change it until the bell. Bots fill empty seats.</p></aside>
</div></div>${foot}`;

/* ---------- LIVE ---------- */
const EV = {
	Pump: ["#c9f2d6", "FaRocket"],
	Dump: ["#ffcfc7", "FaArrowTrendDown"],
	Rugged: ["#ff6a55", "FaSkull"],
	"New leader": ["#ffdc45", "FaCrown"],
	Climb: ["#bfe7ff", "FaArrowUp"],
	"Take profit": ["#ffe3a3", "FaLock"],
	Swap: ["#ffd0f2", "FaRightLeft"],
};
const medal = ["#ffdc45", "#d9dde3", "#f0b27a"];
const live = `${top}<div class="wrap">
${banner("HOT_HANDS", `<span class="pill" style="background:var(--ink);color:#fff;font-size:14px;padding:6px 14px"><i style="width:9px;height:9px;border-radius:50%;background:#ff5a4f;display:inline-block"></i> Live</span>${bstat("Board average", '<span class="up">+2.4%</span>')}${bstat("Ends in", "15:48")}`)}
<div class="card" style="margin-top:20px;padding:16px 22px;display:flex;align-items:center;gap:22px">
<div><div class="dim" style="font-weight:600;font-size:13px">Minute</div><div class="d num" style="font-size:34px">14<span class="dim" style="font-size:20px"> of 30</span></div></div>
<div style="flex:1;position:relative;height:22px;border:3px solid var(--ink);border-radius:99px;background:#fff"><div style="height:100%;width:46.6%;background:${C.HOT_HANDS};border-radius:99px 0 0 99px;border-right:3px solid var(--ink)"></div><span class="stk" style="position:absolute;left:calc(46.6% - 18px);top:-11px;width:38px;height:38px;background:#fff">${icon("FaPersonRunning", 'width="18" height="18"')}</span></div>
<div style="background:#b9ef4b;border:3px solid var(--ink);border-radius:16px;padding:8px 20px;text-align:center;box-shadow:var(--sh)"><div style="font-weight:700;font-size:13px">You are</div><div class="d num" style="font-size:30px">#2 <span style="font-size:20px">of 20</span></div></div>
<div style="text-align:right"><div class="dim" style="font-weight:600;font-size:13px">Your points</div><div class="d num up" style="font-size:34px">+31.7</div></div></div>

<div style="display:grid;grid-template-columns:400px 1fr 360px;gap:24px;margin-top:24px;align-items:start">
<section class="card" style="padding:18px"><h2 style="font-size:24px;margin-bottom:12px">Leaderboard</h2>
<ol style="display:flex;flex-direction:column;gap:7px">${LEADERBOARD.map(
	(e) => `<li style="display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:12px;border:2.5px solid ${e.me ? "var(--ink)" : "transparent"};background:${e.me ? "#eafcc4" : e.r <= 3 ? "#fff" : "transparent"};${e.me ? "box-shadow:3px 3px 0 var(--ink)" : ""}">
<span class="d num" style="width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;${e.r <= 3 ? `background:${medal[e.r - 1]};border:2.5px solid var(--ink)` : "color:var(--dim)"}">${e.r}</span>
<span style="flex:1;font-weight:${e.me ? 800 : 600}">${e.name}${e.bot ? ' <span class="dim" style="font-size:11px;font-weight:700;border:1.5px solid #b9b2a2;border-radius:6px;padding:0 5px;margin-left:3px">BOT</span>' : ""}</span>
<span class="num" style="font-size:12px;font-weight:700;color:${e.mv > 0 ? "var(--up)" : e.mv < 0 ? "var(--dn)" : "#b9b2a2"}">${e.mv > 0 ? `▲${e.mv}` : e.mv < 0 ? `▼${-e.mv}` : ""}</span>
<span class="d num ${e.pts < 0 ? "dn" : "up"}" style="font-size:18px;width:62px;text-align:right">${sg(e.pts)}</span></li>`,
).join("")}</ol></section>

<section><h2 style="font-size:24px;margin-bottom:12px">Your squad</h2>
<div style="display:flex;flex-direction:column;gap:10px">${SQUAD.map(
	(p) => `<div class="card" style="padding:12px 14px;border-radius:16px;display:flex;align-items:center;gap:12px;box-shadow:3px 3px 0 var(--ink)">${av(p.s, 44)}
<div style="width:150px"><div class="d" style="font-size:21px">${p.s}</div>${p.role === "Captain" ? `<span class="pill" style="background:var(--ink);color:#b9ef4b;font-size:11px">${icon("FaCrown", 'width="10" height="10"')} Captain ×2</span>` : p.role === "Short" ? `<span class="pill" style="background:var(--ink);color:#ff8ae0;font-size:11px">${icon("FaArrowTrendDown", 'width="10" height="10"')} Short</span>` : `<span class="dim" style="font-size:12px;font-weight:600">${p.heat} heat</span>`}</div>
<div style="flex:1"><div class="dim" style="font-size:12px;font-weight:600">vs the board</div><b class="num ${p.pct < 0 ? "dn" : "up"}">${sg(p.pct)}%</b></div>
<div class="d num ${p.pts < 0 ? "dn" : "up"}" style="font-size:30px;width:92px;text-align:right">${sg(p.pts)}</div></div>`,
).join("")}</div>
<div class="card" style="margin-top:16px;padding:16px;background:var(--ink);color:#fff;box-shadow:none"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="font-size:20px">Your two moves</h3><span style="color:#cfc8b8;font-size:13px;font-weight:500">One of each per match</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px">
<div style="background:#ffdc45;color:var(--ink);border-radius:14px;padding:12px 14px"><div style="display:flex;gap:8px;align-items:center" class="d">${icon("FaLock", 'width="16" height="16"')}<span style="font-size:19px">Take Profit</span><span class="pill" style="margin-left:auto;font-size:11px">1 left</span></div><p style="font-size:13px;font-weight:500;margin-top:4px">Freeze one token's points where they are.</p></div>
<div style="background:#ff8ae0;color:var(--ink);border-radius:14px;padding:12px 14px"><div style="display:flex;gap:8px;align-items:center" class="d">${icon("FaRightLeft", 'width="16" height="16"')}<span style="font-size:19px">Swap</span><span class="pill" style="margin-left:auto;font-size:11px">1 left</span></div><p style="font-size:13px;font-weight:500;margin-top:4px">Trade one token for another from the board.</p></div></div></div></section>

<section class="card" style="padding:18px"><h2 style="font-size:24px;margin-bottom:12px">Match centre</h2>
<ol style="display:flex;flex-direction:column;gap:10px">${FEED.map(
	(f) => `<li style="display:flex;gap:10px;align-items:flex-start"><span class="stk" style="width:36px;height:36px;border-width:2.5px;background:${EV[f.type][0]};flex:none">${icon(EV[f.type][1], 'width="15" height="15"')}</span>
<div style="flex:1;background:#fff;border:2.5px solid var(--ink);border-radius:4px 14px 14px 14px;padding:7px 11px"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700"><span>${f.type}</span><span class="dim">min ${f.min}</span></div><div style="font-weight:500;font-size:14px">${f.text}</div></div></li>`,
).join("")}</ol></section>
</div></div>${foot}`;

export default {
	slug: "b-arcade",
	pages: Object.fromEntries(
		Object.entries({ home, draft, live }).map(([k, body]) => [
			k,
			page({ title: `B · Game night · ${k}`, fonts, css, body }),
		]),
	),
};
