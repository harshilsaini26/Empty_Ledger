// Checks the learning map at phone width: no sideways scroll, big enough targets,
// keyboard selection and the list view. Run against a built app:
//   npm run build && (npx next start -p 3000 &) && node scripts/check-map.mjs
// Set BASE_URL to point elsewhere and COLOR_SCHEME=dark for the dark theme.
import { createRequire } from "node:module";

// require() also finds a globally installed Playwright, which a bare ESM import does not.
const { chromium } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SCHEME = process.env.COLOR_SCHEME === "dark" ? "dark" : "light";
const OUT = process.env.SHOT ?? `/tmp/map-360${SCHEME === "dark" ? "-dark" : ""}.png`;

const fail = (msg) => {
  console.error(`map check failed: ${msg}`);
  process.exitCode = 1;
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, colorScheme: SCHEME });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

await page.goto(`${BASE}/learn`, { waitUntil: "networkidle" });
await page.waitForSelector("svg [role=button]");

const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
if (scrollWidth > 360) fail(`page is ${scrollWidth}px wide at a 360px viewport`);

const regions = page.locator("svg [role=button]");
const count = await regions.count();
if (count !== 11) fail(`expected 11 regions, found ${count}`);
for (let i = 0; i < count; i++) {
  const box = await regions.nth(i).boundingBox();
  const name = await regions.nth(i).getAttribute("aria-label");
  if (!box || box.width < 44 || box.height < 44) fail(`region "${name}" target is ${box?.width}x${box?.height}`);
}

// Keyboard: Tab to the first region, Enter, and the panel names it.
let focused = null;
for (let i = 0; i < 60 && !focused; i++) {
  await page.keyboard.press("Tab");
  focused = await page.evaluate(() => {
    const el = document.activeElement;
    return el && el.getAttribute("role") === "button" && el.closest("svg") ? el.getAttribute("data-region") : null;
  });
}
if (!focused) fail("could not reach a region with Tab");
else {
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  const heading = await page.locator("section[aria-live] h2").first().textContent();
  const label = await page.locator(`svg [data-region="${focused}"]`).getAttribute("aria-label");
  if (!heading || !label?.startsWith(heading)) fail(`panel heading "${heading}" doesn't match region "${label}"`);
  const links = page.locator("section[aria-live] a");
  for (let i = 0; i < (await links.count()); i++) {
    const box = await links.nth(i).boundingBox();
    if (!box || box.height < 44 || box.width < 44) fail(`panel link ${i} is ${box?.width}x${box?.height}`);
  }
}

await page.screenshot({ path: OUT, fullPage: true });

await page.getByRole("button", { name: "List view" }).click();
const h3 = await page.locator("[data-view=list] h3").count();
if (h3 !== 11) fail(`list view shows ${h3} region headings, expected 11`);

if (errors.length) fail(`page errors: ${errors.join("; ")}`);
await browser.close();
if (!process.exitCode) console.log(`map checks passed (${SCHEME}); screenshot at ${OUT}`);
