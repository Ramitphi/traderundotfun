// Direction C, "Match day": a sports broadcast. Big scoreboard, team crests, commentary.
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
	CLASSIC: "#a6e22e",
	MICRO_CAPS: "#3db8ff",
	HOT_HANDS: "#ff7a2f",
	PUMP_GRADS: "#ee5cf0",
	COMEBACK: "#8f7bff",
	SURVIVORS: "#1fcfae",
	FRESH: "#ffcf2e",
};

const fonts =
	"family=Barlow+Condensed:wght@500;600;700;800&family=Barlow:wght@400;500;600;700";

const css = `
:root{--bg:#070b1a;--pan:#0f1630;--pan2:#172044;--line:#243061;--tx:#f2f5ff;--dim:#9aa6d1;--mute:#6673a3;--gold:#ffd23f;--red:#ff3d55;--up:#3fe08a;--dn:#ff6b7d}
body{background:var(--bg);color:var(--tx);font:15px/1.45 "Barlow",sans-serif;width:1440px;background-image:radial-gradient(1200px 500px at 50% -120px,#1c2a6b 0%,transparent 70%);background-repeat:no-repeat}
.k{font-family:"Barlow Condensed",sans-serif;text-transform:uppercase;font-weight:700;letter-spacing:.02em;line-height:1}
.wrap{padding:0 36px 36px}
.top{display:flex;align-items:center;gap:30px;padding:0 36px;height:60px;background:rgba(7,11,26,.7);border-bottom:1px solid var(--line)}
.logo{font:800 26px "Barlow Condensed";letter-spacing:.01em;text-transform:uppercase;font-style:italic}.logo b{color:var(--gold)}
.nav{display:flex;gap:26px;flex:1}.nav a{font:700 17px "Barlow Condensed";text-transform:uppercase;letter-spacing:.06em;color:var(--dim);padding:19px 0;border-bottom:3px solid transparent}.nav a.on{color:#fff;border-color:var(--gold)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:700 18px "Barlow Condensed";text-transform:uppercase;letter-spacing:.06em;padding:11px 22px;background:var(--gold);color:#12100a;border:0;border-radius:4px}
.btn.gh{background:transparent;color:#fff;box-shadow:inset 0 0 0 2px var(--line)}
.pan{background:var(--pan);border:1px solid var(--line);border-radius:8px;overflow:hidden}
.hd{display:flex;align-items:center;justify-content:space-between;padding:0 18px;height:44px;background:var(--pan2);border-bottom:1px solid var(--line)}
.hd .k{font-size:19px;letter-spacing:.06em}
.slab{display:inline-block;background:var(--gold);color:#12100a;font:800 14px "Barlow Condensed";text-transform:uppercase;letter-spacing:.1em;padding:4px 14px 4px 10px;clip-path:polygon(0 0,100% 0,calc(100% - 9px) 100%,0 100%)}
.onair{display:inline-flex;align-items:center;gap:7px;background:var(--red);color:#fff;font:800 14px "Barlow Condensed";letter-spacing:.12em;text-transform:uppercase;padding:4px 10px;border-radius:3px}.onair:before{content:"";width:8px;height:8px;border-radius:50%;background:#fff}
.up{color:var(--up)}.dn{color:var(--dn)}.dim{color:var(--dim)}.mute{color:var(--mute)}
.foot{padding:16px 36px;border-top:1px solid var(--line);display:flex;justify-content:space-between;font-size:13px;color:var(--mute)}.foot b{color:#fff}
.av{width:34px;height:34px;border-radius:50%;background:var(--pan2);box-shadow:inset 0 0 0 2px var(--line);display:inline-flex;align-items:center;justify-content:center;font:700 12px "Barlow Condensed";color:var(--dim);flex:none}
.rate{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:46px;height:42px;border-radius:5px;font:800 22px "Barlow Condensed";line-height:.9;color:#0b0d14}
.rate small{font:700 9px "Barlow";letter-spacing:.08em;text-transform:uppercase}
.Calm{background:#3fe08a}.Hot{background:#ffb238}.Wild{background:#ff5c5c}
`;

const top = `<header class="top"><div class="logo">Trade<b>.Run</b></div>
<nav class="nav"><a class="on">Runs</a><a>Time Machine</a><a>How it works</a></nav>
<span class="btn gh" style="font-size:15px;padding:8px 16px">Connect wallet</span></header>`;
const foot = `<footer class="foot"><span>Data by <b>CoinGecko API</b></span><span>Scores update every minute. Every token is scored against the board average.</span></footer>`;

// A theme "crest": a shield in the theme colour with the theme icon.
const crest = (k, size = 72) =>
	`<span style="position:relative;width:${size}px;height:${size * 1.12}px;flex:none;display:inline-flex;align-items:center;justify-content:center;filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))"><svg viewBox="0 0 100 112" width="${size}" height="${size * 1.12}" style="position:absolute;inset:0"><path d="M50 3 L95 16 V58 C95 84 76 101 50 109 C24 101 5 84 5 58 V16 Z" fill="${C[k]}" stroke="#fff" stroke-width="4"/><path d="M50 3 L95 16 V58 C95 84 76 101 50 109 Z" fill="rgba(0,0,0,.14)"/></svg><span style="position:relative;color:#0b0d14;margin-top:-${size * 0.06}px">${icon(THEMES[k].icon, `width="${size * 0.4}" height="${size * 0.4}"`)}</span></span>`;
const rate = (h) => `<span class="rate ${band(h)}">${h}<small>${band(h)}</small></span>`;
const av = (s) => `<span class="av">${s.slice(0, 3)}</span>`;

/* ---------- HOME ---------- */
const home = `${top}<div class="wrap">
<section style="display:grid;grid-template-columns:1.45fr 1fr;gap:20px;margin-top:22px">
<div class="pan" style="border-color:${C.HOT_HANDS};background:linear-gradient(110deg,rgba(255,122,47,.28) 0%,var(--pan) 55%)">
<div style="display:flex;align-items:center;gap:12px;padding:14px 22px 0"><span class="onair">Live</span><span class="k" style="font-size:17px;letter-spacing:.1em;color:var(--dim)">Now playing · Lobby</span></div>
<div style="display:flex;align-items:center;gap:22px;padding:14px 22px 20px">${crest("HOT_HANDS", 104)}
<div style="flex:1"><h1 class="k" style="font-size:72px;font-weight:800">Hot Hands</h1><p style="font-size:17px;color:#dfe5ff;margin-top:6px">${THEMES.HOT_HANDS.tagline}</p>
<span style="display:inline-block;margin-top:10px;font-weight:600;font-size:13px;border:1.5px solid ${C.HOT_HANDS};color:${C.HOT_HANDS};border-radius:3px;padding:2px 9px">${THEMES.HOT_HANDS.fact}</span></div>
<div style="text-align:center"><div class="k num" style="font-size:66px;font-weight:800">14'</div><div class="k dim" style="font-size:16px;letter-spacing:.1em">of 30 minutes</div></div></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr auto;border-top:1px solid var(--line);background:rgba(7,11,26,.5)">
${[["Leader", "Chart Wizard <span class='up'>+38.4</span>"], ["Players", "20 / 20"], ["Board average", "<span class='up'>+2.4%</span>"]].map(([l, v]) => `<div style="padding:12px 22px;border-right:1px solid var(--line)"><div class="k mute" style="font-size:13px;letter-spacing:.1em">${l}</div><div class="k num" style="font-size:24px;margin-top:3px">${v}</div></div>`).join("")}
<div style="padding:12px 22px;display:flex;align-items:center"><span class="btn gh">Watch live</span></div></div></div>

<div class="pan" style="border-color:${C.PUMP_GRADS};background:linear-gradient(110deg,rgba(238,92,240,.24) 0%,var(--pan) 60%);display:flex;flex-direction:column">
<div style="padding:14px 22px 0"><span class="slab">Up next · Drafting now</span></div>
<div style="display:flex;align-items:center;gap:18px;padding:14px 22px;flex:1">${crest("PUMP_GRADS", 84)}
<div style="flex:1"><h2 class="k" style="font-size:48px;font-weight:800">Pump Grads</h2><p style="color:#dfe5ff;margin-top:4px">${THEMES.PUMP_GRADS.tagline}</p></div></div>
<div style="display:flex;align-items:center;gap:20px;padding:12px 22px;border-top:1px solid var(--line);background:rgba(7,11,26,.5)">
<div><div class="k mute" style="font-size:13px;letter-spacing:.1em">Bell in</div><div class="k num" style="font-size:38px;font-weight:800;color:var(--gold)">15:48</div></div>
<div><div class="k mute" style="font-size:13px;letter-spacing:.1em">Players</div><div class="k num" style="font-size:24px;margin-top:6px">7 / 20</div></div>
<div><div class="k mute" style="font-size:13px;letter-spacing:.1em">Board</div><div class="k num" style="font-size:24px;margin-top:6px">12 tokens</div></div>
<span class="btn" style="margin-left:auto">Draft your squad</span></div></div>
</section>

<section class="pan" style="margin-top:20px"><div class="hd"><span class="k">Today's Lobbies</span><span class="dim" style="font-size:13px">A different kind of board every 30 minutes · your local time</span></div>
<ol style="display:grid;grid-template-columns:repeat(7,1fr)">${SCHEDULE.map(
	({ time, theme, state }, i) => `<li style="position:relative;padding:14px 10px 16px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;${i ? "border-left:1px solid var(--line);" : ""}${state !== "soon" ? `background:linear-gradient(180deg,${C[theme]}33,transparent 70%);` : ""}border-top:4px solid ${C[theme]}">
<div class="k num" style="font-size:26px;font-weight:800">${time}</div>${crest(theme, 58)}
<div class="k" style="font-size:21px;color:${C[theme]}">${THEMES[theme].label}</div><div class="dim" style="font-size:12px;margin-top:-4px">${THEMES[theme].fact}</div>
${state === "live" ? '<span class="onair" style="font-size:12px">Live</span>' : state === "drafting" ? '<span class="slab" style="font-size:12px">Drafting</span>' : ""}</li>`,
).join("")}</ol></section>

<section style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:20px;margin-top:20px">
<div class="pan" style="border-color:var(--gold);padding:18px 22px;background:linear-gradient(120deg,rgba(255,210,63,.18),var(--pan) 60%)">
<span class="slab">Instant replay · no wallet needed</span>
<h2 class="k" style="font-size:44px;font-weight:800;margin-top:10px;display:flex;align-items:center;gap:12px"><span style="color:var(--gold)">${icon("FaClockRotateLeft", 'width="34" height="34"')}</span>Time Machine</h2>
<p style="color:#dfe5ff;margin:6px 0 14px">Replay a hidden past hour in 60 seconds. Draft, watch it play out, see where you finish.</p>
<span class="btn">▶ Try it now</span></div>
<div class="pan" style="padding:18px 22px;display:flex;flex-direction:column"><span class="k dim" style="font-size:15px;letter-spacing:.1em">Daily · 24 hours</span>
<h2 class="k" style="font-size:36px;margin-top:8px">Daily Run</h2><p class="dim" style="margin-top:4px">One squad, a full day. 34 players in.</p>
<div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:12px"><span><span class="k mute" style="font-size:13px;letter-spacing:.1em">Ends in</span><br><span class="k num" style="font-size:24px">09:45:12</span></span><span class="btn gh">Watch live</span></div></div>
<div class="pan" style="padding:18px 22px;display:flex;flex-direction:column"><span class="k dim" style="font-size:15px;letter-spacing:.1em">Duel · 1 v 1</span>
<h2 class="k" style="font-size:36px;margin-top:8px">Challenge a friend</h2><p class="dim" style="margin-top:4px">Same board, two squads. Send them the link.</p>
<div style="margin-top:auto;padding-top:12px;text-align:right"><span class="btn gh">Connect wallet to Duel</span></div></div>
</section></div>${foot}`;

/* ---------- SCOREBUG ---------- */
const bug = (k, cells) => `<div class="pan" style="margin-top:22px;display:flex;align-items:stretch;border-color:${C[k]};background:linear-gradient(100deg,${C[k]}40 0%,var(--pan) 42%)">
<div style="display:flex;align-items:center;gap:16px;padding:12px 22px;flex:1">${crest(k, 62)}<div><div class="k dim" style="font-size:14px;letter-spacing:.12em">Lobby · 30 minutes · ${THEMES[k].fact}</div><h1 class="k" style="font-size:44px;font-weight:800">${THEMES[k].label}</h1></div></div>${cells}</div>`;
const cell = (l, v, style = "") =>
	`<div style="padding:10px 24px;border-left:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;text-align:center;min-width:130px;${style}"><div class="k mute" style="font-size:13px;letter-spacing:.12em">${l}</div><div class="k num" style="font-size:34px;font-weight:800;margin-top:4px">${v}</div></div>`;

/* ---------- DRAFT ---------- */
const picked = new Set(SQUAD.map(({ s }) => s));
const draft = `${top}<div class="wrap">
${bug("PUMP_GRADS", cell("Bell in", '<span style="color:var(--gold)">15:48</span>') + cell("Players", "7 / 20") + cell("Board", "12"))}
<div style="display:grid;grid-template-columns:1fr 470px;gap:20px;margin-top:20px;align-items:start">
<section class="pan"><div class="hd"><span class="k">The board</span><span class="dim" style="font-size:13px">Hotter tokens move more and cost more of your budget</span></div>
<div style="display:grid;grid-template-columns:62px 1fr 80px 80px 96px 64px 122px;align-items:center;padding:8px 18px;border-bottom:1px solid var(--line)" class="k mute">${["Heat", "Token", "1h", "24h", "Liquidity", "Age", ""].map((h, i) => `<span style="font-size:13px;letter-spacing:.1em;${i > 1 ? "text-align:right" : ""}">${h}</span>`).join("")}</div>
${TOKENS.map((t) => {
	const on = picked.has(t.s);
	return `<div style="display:grid;grid-template-columns:62px 1fr 80px 80px 96px 64px 122px;align-items:center;padding:8px 18px;border-bottom:1px solid var(--line);${on ? "background:rgba(255,210,63,.09);box-shadow:inset 4px 0 var(--gold)" : ""}">
${rate(t.heat)}<span style="display:flex;align-items:center;gap:11px">${av(t.s)}<span><span class="k" style="font-size:22px">${t.s}</span><br><span class="mute" style="font-size:12px">${t.src} · ${t.n}</span></span></span>
<span class="k num ${t.h1 < 0 ? "dn" : "up"}" style="font-size:19px;text-align:right">${sg(t.h1)}%</span><span class="k num ${t.h24 < 0 ? "dn" : "up"}" style="font-size:19px;text-align:right">${sg(t.h24)}%</span>
<span class="k num" style="font-size:19px;text-align:right">${t.liq}</span><span class="k num dim" style="font-size:19px;text-align:right">${t.age}</span>
<span style="text-align:right"><span class="btn ${on ? "" : "gh"}" style="font-size:14px;padding:7px 0;width:104px;${on ? "" : "opacity:.45"}">${on ? "✓ Picked" : "Squad full"}</span></span></div>`;
}).join("")}</section>

<aside class="pan" style="position:sticky;top:20px"><div class="hd"><span class="k">Your line-up</span><span style="font-size:13px;text-decoration:underline">Quick pick</span></div>
<div style="padding:16px 18px;border-bottom:1px solid var(--line)"><div style="display:flex;justify-content:space-between;align-items:flex-end"><span class="k dim" style="font-size:15px;letter-spacing:.1em">Heat budget</span><span class="k num" style="font-size:40px;font-weight:800">${USED_HEAT}<span class="mute" style="font-size:22px"> / 100</span></span></div>
<div style="display:flex;gap:3px;margin-top:8px">${Array.from({ length: 20 }, (_, i) => `<i style="flex:1;height:14px;transform:skewX(-14deg);background:${i < USED_HEAT / 5 ? (i < 11 ? "#3fe08a" : i < 16 ? "#ffb238" : "#ff5c5c") : "var(--line)"}"></i>`).join("")}</div>
<p class="dim" style="font-size:13px;margin-top:6px">5 heat left.</p></div>
<div style="padding:18px 14px 8px;background:repeating-linear-gradient(180deg,#123a2c 0 62px,#0f3326 62px 124px);position:relative">
<div style="position:absolute;left:14px;right:14px;top:50%;height:2px;background:rgba(255,255,255,.14)"></div>
<div style="position:absolute;left:50%;top:50%;width:90px;height:90px;margin:-45px;border:2px solid rgba(255,255,255,.14);border-radius:50%"></div>
${[SQUAD.slice(0, 2), SQUAD.slice(2)].map(
	(row) => `<div style="display:flex;justify-content:space-around;margin-bottom:14px;position:relative">${row
		.map(
			(p) => `<div style="width:128px;text-align:center"><div style="position:relative;width:62px;height:62px;margin:0 auto;border-radius:50%;background:#0b1026;box-shadow:0 0 0 3px ${p.role === "Captain" ? "var(--gold)" : p.role === "Short" ? "#ee5cf0" : "#fff"};display:flex;align-items:center;justify-content:center" class="k"><span style="font-size:19px">${p.s.slice(0, 3)}</span>
${p.role ? `<span style="position:absolute;right:-8px;top:-6px;width:26px;height:26px;border-radius:50%;background:${p.role === "Captain" ? "var(--gold)" : "#ee5cf0"};color:#12100a;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #0b1026">${p.role[0]}</span>` : ""}</div>
<div class="k" style="font-size:19px;margin-top:7px;background:#0b1026;display:inline-block;padding:3px 9px;border-radius:3px">${p.s} <span class="mute">${p.heat}</span></div>
<div style="display:flex;gap:4px;justify-content:center;margin-top:5px"><span class="k" style="font-size:12px;letter-spacing:.06em;padding:3px 7px;border-radius:3px;${p.role === "Captain" ? "background:var(--gold);color:#12100a" : "background:rgba(11,16,38,.75);color:var(--dim)"}">Captain</span><span class="k" style="font-size:12px;letter-spacing:.06em;padding:3px 7px;border-radius:3px;${p.role === "Short" ? "background:#ee5cf0;color:#12100a" : "background:rgba(11,16,38,.75);color:var(--dim)"}">Short</span></div></div>`,
		)
		.join("")}</div>`,
).join("")}</div>
<p class="dim" style="padding:12px 18px;font-size:13px;border-top:1px solid var(--line)"><b style="color:var(--gold)">Captain</b> scores double. <b style="color:#ee5cf0">Short</b> scores in reverse: you gain when it falls behind the board.</p>
<div style="padding:0 18px 18px"><span class="btn" style="width:100%;font-size:22px;padding:14px">Lock in squad</span>
<p class="mute" style="font-size:12px;text-align:center;margin-top:9px">You can change it until the bell. House bots fill empty seats.</p></div></aside>
</div></div>${foot}`;

/* ---------- LIVE ---------- */
const EV = {
	Pump: ["var(--up)", "FaArrowTrendUp"],
	Dump: ["var(--dn)", "FaArrowTrendDown"],
	Rugged: ["#ff3d55", "FaSkull"],
	"New leader": ["var(--gold)", "FaCrown"],
	Climb: ["#3db8ff", "FaArrowUp"],
	"Take profit": ["#ffb238", "FaLock"],
	Swap: ["#ee5cf0", "FaRightLeft"],
};
const live = `${top}<div class="wrap">
${bug("HOT_HANDS", `<div style="padding:10px 26px;border-left:1px solid var(--line);display:flex;align-items:center;gap:16px;background:#050816"><span class="onair">Live</span><div class="k num" style="font-size:58px;font-weight:800;color:var(--gold)">14'</div><div class="k dim" style="font-size:15px;letter-spacing:.1em;line-height:1.3">of 30<br>ends in 15:48</div></div>` + cell("Board average", '<span class="up">+2.4%</span>') + cell("Your place", "#2<span class='mute' style='font-size:20px'> / 20</span>") + cell("Your points", '<span class="up">+31.7</span>', "background:rgba(63,224,138,.1)"))}
<div style="height:6px;background:var(--line);border-radius:0 0 6px 6px;margin:0 2px"><div style="width:46.6%;height:6px;background:var(--gold)"></div></div>

<div style="display:grid;grid-template-columns:410px 1fr 370px;gap:20px;margin-top:20px;align-items:start">
<section class="pan"><div class="hd"><span class="k">Leaderboard</span><span class="k dim" style="font-size:14px;letter-spacing:.1em">Pts</span></div>
<ol>${LEADERBOARD.map(
	(e) => `<li style="display:flex;align-items:center;gap:12px;padding:0 16px 0 0;height:46px;border-bottom:1px solid var(--line);${e.me ? "background:rgba(255,210,63,.13)" : ""}">
<span class="k num" style="width:44px;height:100%;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;${e.r === 1 ? "background:var(--gold);color:#12100a" : e.me ? "background:#fff;color:#12100a" : "background:var(--pan2)"}">${e.r}</span>
<span class="k num" style="width:26px;font-size:14px;color:${e.mv > 0 ? "var(--up)" : e.mv < 0 ? "var(--dn)" : "var(--mute)"}">${e.mv > 0 ? `▲${e.mv}` : e.mv < 0 ? `▼${-e.mv}` : "–"}</span>
<span class="k" style="flex:1;font-size:21px;letter-spacing:.03em">${e.name}${e.bot ? ' <span class="mute" style="font-size:11px;letter-spacing:.1em;box-shadow:inset 0 0 0 1px var(--line);padding:1px 5px;border-radius:2px;vertical-align:3px">Bot</span>' : ""}${e.me ? ' <span style="font-size:11px;letter-spacing:.1em;background:var(--gold);color:#12100a;padding:1px 6px;border-radius:2px;vertical-align:3px">You</span>' : ""}</span>
<span class="k num ${e.pts < 0 ? "dn" : "up"}" style="font-size:24px;font-weight:800">${sg(e.pts)}</span></li>`,
).join("")}</ol><p class="mute" style="padding:10px 16px;font-size:12px">Tap a player to see their squad.</p></section>

<section class="pan"><div class="hd"><span class="k">Your squad</span><span class="dim" style="font-size:13px">One Take Profit and one Swap per run</span></div>
${SQUAD.map(
	(p) => `<div style="display:grid;grid-template-columns:54px 1fr 110px 110px auto;align-items:center;gap:12px;padding:11px 18px;border-bottom:1px solid var(--line)">
<span style="position:relative;width:48px;height:48px;border-radius:50%;background:#0b1026;box-shadow:0 0 0 3px ${p.role === "Captain" ? "var(--gold)" : p.role === "Short" ? "#ee5cf0" : "var(--line)"};display:flex;align-items:center;justify-content:center" class="k"><span style="font-size:15px">${p.s.slice(0, 3)}</span>${p.role ? `<span style="position:absolute;right:-7px;top:-5px;width:22px;height:22px;border-radius:50%;background:${p.role === "Captain" ? "var(--gold)" : "#ee5cf0"};color:#12100a;font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center">${p.role[0]}</span>` : ""}</span>
<span><span class="k" style="font-size:26px">${p.s}</span><br><span style="font-size:12px;font-weight:600;color:${p.role === "Captain" ? "var(--gold)" : p.role === "Short" ? "#ee5cf0" : "var(--mute)"}">${p.role === "Captain" ? "Captain · scores double" : p.role === "Short" ? "Short · scores in reverse" : `${p.heat} heat`}</span></span>
<span style="text-align:right"><span class="k mute" style="font-size:12px;letter-spacing:.1em">Vs board</span><br><span class="k num ${p.pct < 0 ? "dn" : "up"}" style="font-size:22px">${sg(p.pct)}%</span></span>
<span style="text-align:right"><span class="k mute" style="font-size:12px;letter-spacing:.1em">Points</span><br><span class="k num ${p.pts < 0 ? "dn" : "up"}" style="font-size:34px;font-weight:800">${sg(p.pts)}</span></span>
<span style="display:flex;flex-direction:column;gap:5px"><span class="btn gh" style="font-size:13px;padding:5px 12px;color:#ffb238;box-shadow:inset 0 0 0 1.5px #ffb23888">Take profit</span><span class="btn gh" style="font-size:13px;padding:5px 12px;color:#ee5cf0;box-shadow:inset 0 0 0 1.5px #ee5cf088">Swap</span></span></div>`,
).join("")}
<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 18px;background:var(--pan2)"><span class="dim" style="font-size:13px">Take Profit freezes a token's points. Swap brings in another token from the board.</span><span class="k num up" style="font-size:36px;font-weight:800">+31.7</span></div></section>

<section class="pan"><div class="hd"><span class="k">Match centre</span><span class="onair" style="font-size:12px">Live</span></div>
<ol style="padding:6px 0">${FEED.map(
	(f) => `<li style="display:grid;grid-template-columns:50px 30px 1fr;align-items:start;padding:9px 16px 9px 0"><span class="k num" style="font-size:24px;font-weight:800;text-align:right;padding-right:10px;color:var(--dim)">${f.min}'</span>
<span style="width:30px;height:30px;border-radius:50%;background:${EV[f.type][0]};color:#0b0d14;display:flex;align-items:center;justify-content:center">${icon(EV[f.type][1], 'width="14" height="14"')}</span>
<span style="padding-left:11px"><span class="k" style="font-size:16px;letter-spacing:.08em;color:${EV[f.type][0]}">${f.type}</span><br><span style="font-size:14px;color:#dfe5ff">${f.text}</span></span></li>`,
).join("")}</ol></section>
</div></div>
<div style="display:flex;align-items:center;height:40px;background:var(--gold);color:#12100a;overflow:hidden;white-space:nowrap" class="k"><span style="background:#12100a;color:var(--gold);height:100%;display:flex;align-items:center;padding:0 18px;font-size:16px;letter-spacing:.12em">Board now</span>
${[["TWO", 13.5], ["GRUMP", 8.8], ["YOLK", 6.1], ["QUACK", 4.0], ["MOCHI", 3.6], ["TOFU", 2.9], ["CHONK", 1.2], ["FROGE", -1.0], ["SLERP", -2.2], ["BLOB", -5.5], ["ZAZA", -7.4]].map(([s, v]) => `<span style="padding:0 16px;font-size:18px">${s} <span style="font-weight:800;color:${v < 0 ? "#a3081c" : "#0a5a2c"}">${sg(v)}%</span></span>`).join("")}</div>
${foot}`;

export default {
	slug: "c-broadcast",
	pages: Object.fromEntries(
		Object.entries({ home, draft, live }).map(([k, body]) => [
			k,
			page({ title: `C · Match day · ${k}`, fonts, css, body }),
		]),
	),
};
