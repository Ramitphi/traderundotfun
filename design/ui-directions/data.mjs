// Shared made-up content for the three mockup directions.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(
	fileURLToPath(new URL("../../apps/web/package.json", import.meta.url)),
);
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const fa = require("react-icons/fa6");

export const icon = (name, attrs = "") =>
	renderToStaticMarkup(React.createElement(fa[name])).replace(
		"<svg ",
		`<svg ${attrs} `,
	);

export const THEMES = {
	CLASSIC: { label: "Classic", code: "CLS", tagline: "A mixed board: trending, new and moving tokens together.", fact: "Mixed board", icon: "FaLayerGroup" },
	MICRO_CAPS: { label: "Micro Caps", code: "MIC", tagline: "Only tiny tokens. Small money moves them a long way.", fact: "Valued under $1M", icon: "FaGem" },
	HOT_HANDS: { label: "Hot Hands", code: "HOT", tagline: "The best performers of the last 24 hours. Do they keep running?", fact: "Top 24h gainers", icon: "FaFire" },
	PUMP_GRADS: { label: "Pump Grads", code: "PMP", tagline: "Tokens that graduated from pump.fun and kept trading.", fact: "pump.fun graduates", icon: "FaGraduationCap" },
	COMEBACK: { label: "Comeback", code: "CMB", tagline: "The worst performers of the last 24 hours. Pick who bounces.", fact: "Top 24h losers", icon: "FaArrowRotateLeft" },
	SURVIVORS: { label: "Survivors", code: "SRV", tagline: "Tokens that are months old and still alive.", fact: "90+ days old", icon: "FaShieldHalved" },
	FRESH: { label: "Fresh Launches", code: "NEW", tagline: "Launched in the last three days. The wildest board.", fact: "Under 72 hours old", icon: "FaSeedling" },
};

// The rotation as it would look at 14:14: Hot Hands is live, Pump Grads is drafting.
export const SCHEDULE = [
	{ time: "14:00", theme: "HOT_HANDS", state: "live" },
	{ time: "14:30", theme: "PUMP_GRADS", state: "drafting" },
	{ time: "15:00", theme: "COMEBACK", state: "soon" },
	{ time: "15:30", theme: "SURVIVORS", state: "soon" },
	{ time: "16:00", theme: "FRESH", state: "soon" },
	{ time: "16:30", theme: "CLASSIC", state: "soon" },
	{ time: "17:00", theme: "MICRO_CAPS", state: "soon" },
];

export const band = (heat) => (heat <= 15 ? "Calm" : heat <= 28 ? "Hot" : "Wild");

export const TOKENS = [
	{ s: "TWO", n: "Two Coin", src: "Mover", heat: 34, h1: 6.2, h24: 48.1, liq: "$182K", age: "2d" },
	{ s: "ZAZA", n: "Zaza Dog", src: "New", heat: 38, h1: -4.8, h24: 71.3, liq: "$96K", age: "19h" },
	{ s: "NUB", n: "Nub Cat", src: "New", heat: 31, h1: 9.4, h24: -22.6, liq: "$74K", age: "31h" },
	{ s: "YOLK", n: "Yolk", src: "Mover", heat: 27, h1: 3.1, h24: 18.9, liq: "$240K", age: "6d" },
	{ s: "GRUMP", n: "Grumpy Frog", src: "Trending", heat: 22, h1: -2.1, h24: 12.7, liq: "$410K", age: "21d" },
	{ s: "CHONK", n: "Chonk", src: "Trending", heat: 21, h1: 1.4, h24: -6.2, liq: "$355K", age: "34d" },
	{ s: "FROGE", n: "Froge", src: "Mover", heat: 18, h1: -0.6, h24: 9.3, liq: "$520K", age: "3mo" },
	{ s: "QUACK", n: "Quack", src: "Trending", heat: 17, h1: 2.2, h24: 4.1, liq: "$610K", age: "47d" },
	{ s: "SLERP", n: "Slerp", src: "Mover", heat: 16, h1: -1.9, h24: -11.4, liq: "$288K", age: "58d" },
	{ s: "TOFU", n: "Tofu Inu", src: "Trending", heat: 14, h1: 0.3, h24: 2.8, liq: "$890K", age: "5mo" },
	{ s: "MOCHI", n: "Mochi Cat", src: "Trending", heat: 12, h1: 0.8, h24: 3.4, liq: "$1.2M", age: "8mo" },
	{ s: "BLOB", n: "Blob", src: "Trending", heat: 9, h1: -0.4, h24: -1.7, liq: "$1.6M", age: "11mo" },
];

export const SQUAD = [
	{ s: "TWO", heat: 34, role: "Captain", pct: 11.1, pts: 19.6 },
	{ s: "GRUMP", heat: 22, role: "", pct: 6.4, pts: 6.4 },
	{ s: "FROGE", heat: 18, role: "", pct: -3.4, pts: -3.4 },
	{ s: "MOCHI", heat: 12, role: "", pct: 1.2, pts: 1.2 },
	{ s: "BLOB", heat: 9, role: "Short", pct: -7.9, pts: 7.9 },
];
export const USED_HEAT = 95;

export const LEADERBOARD = [
	{ r: 1, name: "Chart Wizard", bot: true, pts: 38.4, mv: 2 },
	{ r: 2, name: "You", me: true, pts: 31.7, mv: 1 },
	{ r: 3, name: "Degen Dan", bot: true, pts: 27.9, mv: -2 },
	{ r: 4, name: "kiki.sol", pts: 14.2, mv: 0 },
	{ r: 5, name: "Liquidity Lou", bot: true, pts: 9.6, mv: 1 },
	{ r: 6, name: "Ape Capital", bot: true, pts: 4.1, mv: -1 },
	{ r: 7, name: "noodle.sol", pts: -2.3, mv: 0 },
	{ r: 8, name: "Rug Radar", bot: true, pts: -6.8, mv: 1 },
	{ r: 9, name: "Paper Hands Pete", bot: true, pts: -11.5, mv: -1 },
	{ r: 10, name: "Sir Buys-the-Top", bot: true, pts: -24.0, mv: 0 },
];

export const FEED = [
	{ min: 14, type: "Pump", text: "TWO +11.1% in one tick" },
	{ min: 14, type: "Climb", text: "You jump from #3 to #2" },
	{ min: 13, type: "New leader", text: "Chart Wizard takes the lead on +36.0" },
	{ min: 12, type: "Take profit", text: "Degen Dan locks in ZAZA" },
	{ min: 11, type: "Dump", text: "BLOB -8.4% in one tick" },
	{ min: 9, type: "Swap", text: "kiki.sol brings in YOLK" },
	{ min: 7, type: "Rugged", text: "NUB fell 50% from the bell and stops scoring" },
	{ min: 5, type: "Pump", text: "GRUMP +7.3% in one tick" },
];

// Board performance at minute 14, percent move since the bell.
export const BOARD_NOW = [
	["TWO", 13.5], ["GRUMP", 8.8], ["YOLK", 6.1], ["QUACK", 4.0], ["MOCHI", 3.6], ["TOFU", 2.9],
	["CHONK", 1.2], ["FROGE", -1.0], ["SLERP", -2.2], ["BLOB", -5.5], ["ZAZA", -7.4], ["NUB", -50],
];

export const sg = (v, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}`;

export const page = ({ title, fonts, css, body }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${fonts}&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}ul,ol{list-style:none}a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer}svg{display:block}
.num{font-variant-numeric:tabular-nums}
${css}</style></head><body>${body}</body></html>`;
