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
  await page.addInitScript(() => {
    addEventListener("pagereveal", (event) => {
      if (!event.viewTransition) {
        sessionStorage.setItem("products-transition-test", "unsupported");
        return;
      }
      requestAnimationFrame(() => {
        sessionStorage.setItem(
          "products-transition-test",
          document.documentElement.hasAttribute("data-products-transition")
            ? getComputedStyle(document.documentElement, "::view-transition-new(root)").animationName
            : "skipped",
        );
      });
    });
  });
  await page.goto(base);
  await page.evaluate(() => sessionStorage.removeItem("products-transition-test"));
  await page.locator(".showcase .row a").click();
  await page.waitForFunction(() => sessionStorage.getItem("products-transition-test") !== null);
  assert(["products-page-in", "unsupported"].includes(await page.evaluate(() => sessionStorage.getItem("products-transition-test"))));
  await page.locator('.filters button', { hasText: 'Hospitality & wellness' }).click();
  assert.equal(await page.locator(".collection .card:visible").count(), 2);
  await page.evaluate(() => sessionStorage.removeItem("products-transition-test"));
  await page.locator('.collection .card:visible').last().click();
  await page.waitForFunction(() => sessionStorage.getItem("products-transition-test") !== null);
  assert(["products-page-in", "unsupported"].includes(await page.evaluate(() => sessionStorage.getItem("products-transition-test"))));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base);
  await page.evaluate(() => sessionStorage.removeItem("products-transition-test"));
  await page.locator(".showcase .row a").click();
  await page.waitForFunction(() => sessionStorage.getItem("products-transition-test") !== null);
  assert(["skipped", "unsupported"].includes(await page.evaluate(() => sessionStorage.getItem("products-transition-test"))));
  assert.equal(await page.locator(".products-landing h1").evaluate((el) => getComputedStyle(el).animationName), "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(base + "products/core/");
  const statusFilter = page.locator('#catalog select[name="status"]');
  assert.equal(await statusFilter.locator("option", { hasText: "Coming Soon" }).count(), 1);
  assert.equal(await statusFilter.locator("option", { hasText: "Planned" }).count(), 0);
  await statusFilter.selectOption({ label: "Coming Soon" });
  assert((await page.locator("#catalog article:visible").count()) > 0);
  assert.equal(await page.locator("#catalog article:visible small").first().innerText(), "Coming Soon");
  await page.evaluate(() => history.replaceState({ coreView: { q: "", category: "", status: "Planned", featured: "false" } }, ""));
  await page.reload();
  await page.waitForFunction(() => document.querySelector("#core-panel").shadowRoot.querySelector('[name="status"]').value === "Coming Soon");
  assert((await page.locator("#catalog article:visible").count()) > 0);
  await page.goto(base);
  await page.locator("#mainnav").getByRole("link", { name: "Support", exact: true }).click();
  await page.getByRole("heading", { name: "How can we help?" }).waitFor();
  await page.getByText("How do I ask a product question?").click();
  assert(await page.getByText("The page does not send your message.", { exact: false }).isVisible());
  await page.locator("#support-options").getByRole("link", { name: /Prepare an enquiry/ }).click();
  await page.getByText("This page won’t send it.", { exact: false }).waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#mainnav").getByRole("link", { name: "Support", exact: true }).click();
  assert(await page.getByRole("heading", { name: "How can we help?" }).isVisible());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(base);
  await page.click("#find");
  await page.fill("dialog input", "support");
  await page.locator('dialog a[href$="/support/index.html"]').click();
  await page.getByRole("heading", { name: "How can we help?" }).waitFor();
  for (const slug of readdirSync(site + "/products").filter(
    (name) => name !== "index.html",
  )) {
    await page.goto(base + "products/" + slug + "/index.html");
    await page.locator("h1").first().waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    if (slug === "pulse" || slug === "nexus") {
      const logo = page.locator("." + slug + "-master img");
      const filename = slug === "pulse" ? "Pulse_Logo_Dark.svg" : "Nexus_V2_Logo_Dark.svg";
      assert(await logo.evaluate((img) => img.complete && img.naturalWidth > 0));
      assert((await logo.evaluate((img) => img.currentSrc)).endsWith("/" + filename));
    }
  }
  await page.goto(base + "products/synapse/");
  assert(await page.getByText("No audio is recorded.", { exact: false }).isVisible());
  await page.locator('#synapse-meeting a[href="#synapse-note-taker"]').click();
  assert.equal(new URL(page.url()).hash, "#synapse-note-taker");
  assert(await page.getByText("This is a sample, not a recording.", { exact: false }).isVisible());
  await page.getByRole("button", { name: "Summary", exact: true }).click();
  assert(await page.getByRole("button", { name: "Play preview", exact: true }).isVisible());
  assert(await page.locator("#synapse-note-summary").getByText(/review the branch upgrade on Thursday/).isVisible());
  assert(await page.locator("#synapse-note-conversation").isHidden());
  await page.getByRole("button", { name: "Follow-up", exact: true }).click();
  assert(await page.locator("#synapse-note-follow-up").getByText(/Omar: check the switch backup/).isVisible());
  assert.equal(await page.getByRole("button", { name: "Follow-up", exact: true }).getAttribute("aria-pressed"), "true");
  assert(await page.locator(".synapse-example:visible").evaluate((el) => {
    const voice = el.querySelector(".synapse-voice-stream").getBoundingClientRect();
    const output = el.querySelector(".synapse-output").getBoundingClientRect();
    return voice.right <= output.left + 1;
  }));
  assert(await page.locator(".synapse-example:visible .synapse-draft").getByText("The car service is due next month. I need to book an appointment.").isVisible());
  assert.equal(await page.locator(".synapse-example:visible .synapse-wave span").first().evaluate((el) => getComputedStyle(el).animationName), "synapse-listen");
  assert.equal(await page.locator(".synapse-example:visible .synapse-transcript").evaluate((el) => getComputedStyle(el).animationName), "synapse-transcribe");
  assert.equal(await page.locator(".synapse-example:visible .synapse-draft-text").evaluate((el) => getComputedStyle(el).animationName), "synapse-compose");
  const phases = await page.locator(".synapse-example:visible .synapse-draft-text").evaluate((el) => {
    const animation = el.getAnimations()[0];
    animation.pause();
    animation.currentTime = 1000;
    const before = getComputedStyle(el).clipPath;
    animation.currentTime = 7500;
    return [before, getComputedStyle(el).clipPath];
  });
  assert.notEqual(phases[0], phases[1]);
  await page.waitForFunction(() => document.querySelector('.synapse-example-picker button:nth-child(2)').getAttribute('aria-pressed') === 'true', null, { timeout: 11000 });
  assert((await page.locator(".synapse-example:visible .synapse-draft").innerText()).includes("guest VLAN"));
  await page.getByRole("button", { name: "Pause examples" }).click();
  for (const [product, original, corrected] of [
    ["TariON Life", "service are", "service is"],
    ["TariON Nexus", "VLAN need", "VLAN needs"],
    ["TariON Pulse", "switch are", "switch is"],
    ["TariON Flow", "please checks", "Please check"],
    ["TariON Aura", "therapists is", "therapists are"],
  ]) {
    await page.getByRole("button", { name: product, exact: true }).click();
    const example = page.locator(".synapse-example:visible");
    assert((await example.locator(".synapse-transcript").innerText()).includes(original));
    assert.equal(await example.locator(".synapse-correction del").innerText(), original);
    assert.equal(await example.locator(".synapse-correction ins").innerText(), corrected);
    assert((await example.locator(".synapse-draft").innerText()).includes(corrected));
  }
  assert.equal(await page.locator(".synapse-example-picker button").count(), 5);
  assert.equal(await page.locator(".synapse-example:visible .synapse-draft-text").evaluate((el) => getComputedStyle(el).clipPath), "none");
  await page.getByRole("button", { name: "Play examples" }).click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await page.locator(".synapse-example:visible .synapse-wave span").first().evaluate((el) => getComputedStyle(el).animationName), "none");
  assert.equal(await page.locator(".synapse-example:visible .synapse-transcript").evaluate((el) => getComputedStyle(el).clipPath), "none");
  assert.equal(await page.locator(".synapse-example:visible .synapse-draft-text").evaluate((el) => getComputedStyle(el).clipPath), "none");
  await page.reload();
  assert(await page.getByRole("button", { name: "Play examples" }).isVisible());
  assert(await page.getByRole("button", { name: "Play preview", exact: true }).isVisible());
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".synapse-notetaker-card").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Play preview", exact: true }).click();
  await page.locator("#synapse-note-summary").waitFor({ state: "visible", timeout: 5500 });
  assert.equal(await page.locator(".synapse-notetaker-views").getAttribute("aria-live"), "off");
  await page.getByRole("button", { name: "Pause preview", exact: true }).click();
  assert.equal(await page.locator(".synapse-notetaker-views").getAttribute("aria-live"), "polite");
  await page.waitForTimeout(4200);
  assert(await page.locator("#synapse-note-summary").isVisible());
  await page.goto(base + "support/");
  await page.click("#find");
  await page.fill("dialog input", "NEXA AI");
  const aiResult = page.locator('dialog a[href$="/modules/ai/index.html"]');
  await aiResult.waitFor();
  assert.equal(await aiResult.getAttribute("href"), "/tarionlab/products/core/modules/ai/index.html");
  assert(!(await page.locator("#finder-status").textContent()).includes("catalog unavailable"));
  await aiResult.click();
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
  await page.goto(base + "products/synapse/");
  await page.getByRole("button", { name: "Summary", exact: true }).click();
  assert(await page.locator("#synapse-note-summary").isVisible());
  await page.getByRole("button", { name: "TariON Aura", exact: true }).click();
  assert((await page.locator(".synapse-example:visible .synapse-draft").innerText()).includes("both therapists"));
  assert(await page.locator(".synapse-example:visible .synapse-draft").isVisible());
  assert(await page.locator(".synapse-example:visible").evaluate((el) => {
    const voice = el.querySelector(".synapse-voice-stream").getBoundingClientRect();
    const output = el.querySelector(".synapse-output").getBoundingClientRect();
    return voice.bottom <= output.top + 1;
  }));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const slug of ["pulse", "nexus"]) {
    await page.goto(base + "products/" + slug + "/");
    assert(await page.locator("." + slug + "-master img").evaluate((img) => {
      const rect = img.getBoundingClientRect();
      return img.complete && img.naturalWidth > 0 && rect.left >= 0 && rect.right <= innerWidth;
    }));
  }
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
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(base + "support/");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  if (process.env.TARION_ARABIC_DRAFT === "1") {
    assert(await page.locator(".locale-footer").evaluate((el) => el.getBoundingClientRect().width < 240));
    assert.equal(await page.locator("#footer-language").evaluate((el) => el.labels[0].textContent), "Language");
    await page.selectOption("#header-language", "ar-SA");
    assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
    assert(await page.getByRole("heading", { name: "كيف يمكننا مساعدتك؟" }).isVisible());
    assert(await page.locator("#language-notice").isVisible());
    await page.reload();
    assert.equal(await page.locator("#footer-language").inputValue(), "ar-SA");
    await page.click("#find");
    await page.fill("dialog input", "المنتجات");
    await page.locator('dialog a[href$="/products/index.html"]:visible').waitFor();
    await page.locator("dialog .row button").click();
    await page.setViewportSize({ width: 390, height: 844 });
    assert(await page.locator(".locale-footer").evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width < 285 && rect.height <= 40 && rect.left >= 0 && rect.right <= innerWidth;
    }));
    await page.goto(base + "products/core/compare/?a=crm&b=sales&c=");
    assert.equal(await page.locator("html").getAttribute("lang"), "ar-SA");
    assert.equal(await page.inputValue("select[name=a]"), "crm");
    await page.selectOption("select[name=c]", "books");
    await page.locator("form .btn").click();
    await page.waitForURL("**/*c=books");
    await page.goto(base + "products/core/request-demo/?app=crm");
    assert.equal(await page.inputValue("#draft select"), "crm");
    assert(await page.locator("#draft").innerText().then((text) => text.includes("لن يُرسل أي طلب")));
    await page.goto(base + "products/core/");
    await page.locator('#catalog select[name="status"]').selectOption("Coming Soon");
    assert((await page.locator("#catalog article:visible").count()) > 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.selectOption("#header-language", "en");
    assert.equal(await page.locator("html").getAttribute("dir"), "ltr");
    assert(!(await page.locator("#language-notice").isVisible()));
  } else {
    assert.equal(await page.locator("#header-language").count(), 0);
  }
  assert.deepEqual([...errors], []);
  console.log("Direct product loads, finder, comparison and demo draft passed");
} finally {
  await browser?.close();
  server.close();
}
