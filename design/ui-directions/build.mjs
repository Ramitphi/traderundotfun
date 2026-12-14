// Writes the mockup HTML files and screenshots them.
// Run from the repo root:  bun design/ui-directions/build.mjs [slug]
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const only = process.argv[2];
const slugs = ["a-terminal", "b-arcade", "c-broadcast"].filter((s) => !only || s === only);

let chromium;
try {
	({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
	console.log("Playwright not found: writing HTML only.");
}
const browser = chromium ? await chromium.launch() : null;
mkdirSync(join(here, "shots"), { recursive: true });

for (const slug of slugs) {
	const { default: direction } = await import(`./${slug}.mjs`);
	mkdirSync(join(here, slug), { recursive: true });
	for (const [name, html] of Object.entries(direction.pages)) {
		const file = join(here, slug, `${name}.html`);
		writeFileSync(file, html);
		if (!browser) continue;
		const pg = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
		await pg.goto(`file://${file}`, { waitUntil: "networkidle" });
		await pg.screenshot({ path: join(here, "shots", `${slug}-${name}.png`), fullPage: true });
		await pg.close();
		console.log("wrote", slug, name);
	}
}
await browser?.close();
