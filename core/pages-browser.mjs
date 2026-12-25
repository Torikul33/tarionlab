import express from "express";
import { chromium } from "playwright";
import { once } from "node:events";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const site = process.env.PAGES_TEST_DIR || readFileSync(".pages-build/latest", "utf8") + "/site";
const app = express();
app.use("/tarionlab", express.static(site));
const server = app.listen(0, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port + "/tarionlab/";
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = new Set();
  page.on("pageerror", (e) => errors.add(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.add(r.url());
  });
  page.on("requestfailed", (r) => {
    if (r.failure().errorText !== "net::ERR_ABORTED") errors.add(r.url());
  });
  for (const slug of readdirSync(site + "/products").filter(
    (name) => name !== "index.html",
  )) {
    await page.goto(base + "products/" + slug + "/index.html");
    await page.locator("h1").first().waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => true));
  }
  await page.goto(base);
  await page.click("#find");
  await page.fill("dialog input", "NEXA AI");
  await page.click('dialog a[href$="/modules/ai/index.html"]');
  await page
    .getByRole("heading", { name: "NEXA AI", exact: true })
    .first()
    .waitFor();
  const core = base + "products/core/";
  await page.goto(core + "compare/?a=crm&b=sales&c=");
  assert.equal(await page.inputValue("select[name=a]"), "crm");
  assert.equal(await page.inputValue("select[name=c]"), "");
  await page.selectOption("select[name=c]", "books");
  await page.click("button.btn");
  await page.waitForURL("**/*c=books");
  await page.locator('article a[href$="/software/books/"]').first().click();
  await page.waitForURL(core + "software/books/");
  await page.goto(core + "request-demo/?app=crm");
  assert.equal(await page.inputValue("#draft select"), "crm");
  await page.fill("#draft input[data-field=name]", "Preview Test");
  await page.fill("#draft input[data-field=email]", "preview@example.com");
  await page.fill("#draft textarea", "Test draft");
  await page.click("#draft button");
  await page.getByText(/No request was sent/).waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(core + "modules/ai/");
  await page
    .getByRole("heading", { name: "NEXA AI", exact: true })
    .first()
    .waitFor();
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  assert.deepEqual([...errors], []);
  console.log("Direct product loads, finder, comparison and demo draft passed");
} finally {
  await browser?.close();
  server.close();
}
