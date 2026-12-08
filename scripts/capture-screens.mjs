// Takes a real screenshot of the home page of every live project and saves it
// to public/assets/screens/<slug>-1440.webp and <slug>-720.webp.
// Runs in GitHub Actions (see .github/workflows/capture-screens.yml).
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "public/assets/screens");
const sites = [
  { slug: "r-racer", url: "https://rracerltd.com" },
  { slug: "pearl-lemon-properties", url: "https://pearllemonproperties.com/" },
  { slug: "solds", url: "https://solds.co.uk/" },
  { slug: "rahat-medical", url: "https://rahatabdulghaffarmc.com/" },
  { slug: "gujjar-brother-transport", url: "https://gujar-transport-jshq.onrender.com/", wake: true },
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
let failures = 0;
for (const site of sites) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: "en-GB" });
  const page = await context.newPage();
  try {
    // Free Render apps sleep; the first visit wakes them up.
    if (site.wake) { await page.goto(site.url, { timeout: 120000 }).catch(() => {}); await page.waitForTimeout(20000); }
    await page.goto(site.url, { waitUntil: "networkidle", timeout: 120000 }).catch(() => page.waitForLoadState("load"));
    await page.waitForTimeout(5000);
    // Close common cookie and popup banners so the real page shows.
    for (const label of ["Accept all", "Accept All", "Accept", "I agree", "Got it", "OK", "Close"]) {
      const button = page.getByRole("button", { name: label, exact: true }).first();
      if (await button.isVisible().catch(() => false)) { await button.click().catch(() => {}); await page.waitForTimeout(800); }
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1500);
    const png = await page.screenshot({ type: "png" });
    await sharp(png).webp({ quality: 82 }).toFile(path.join(out, `${site.slug}-1440.webp`));
    await sharp(png).resize(720).webp({ quality: 80 }).toFile(path.join(out, `${site.slug}-720.webp`));
    console.log(`ok ${site.slug}`);
  } catch (error) {
    failures++;
    console.error(`failed ${site.slug}: ${error.message}`);
  }
  await context.close();
}
await browser.close();
if (failures === sites.length) process.exit(1);
