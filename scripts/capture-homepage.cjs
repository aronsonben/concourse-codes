const { chromium } = require("playwright");

async function main() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
    const response = await page.goto("http://127.0.0.1:8765/", { waitUntil: "load" });
    if (!response || !response.ok()) {
      throw new Error("The homepage did not load successfully");
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "screenshots/latest.png", fullPage: true });
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
