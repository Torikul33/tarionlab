import assert from "node:assert/strict";
import { chromium } from "playwright";
import { randomBytes, scryptSync } from "node:crypto";
import { products } from "./seed.ts";
delete process.env.CORE_DATABASE_URL;
delete process.env.CORE_ORIGIN;
process.env.CORE_FILE = ":memory:";
const pw = randomBytes(24).toString("hex");
process.env.CORE_ADMIN_HASH = process.env.CORE_EDITOR_HASH =
  "test." + scryptSync(pw, "test", 64).toString("hex");
const { app } = await import("./server.ts");
const { catalog, migrate } = await import("./db.ts");
const { search } = await import("./browse.ts");
const { badge, publicStatuses, publicSuiteDescription } = await import("./view.ts");
await migrate();
const server = app.listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const address = server.address();
assert(address && typeof address === "object");
const originURL = "http://127.0.0.1:" + address.port;
const root = originURL + "/products/core";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const tab = await browser.newPage();
  tab.setDefaultTimeout(12000);
  const errors: string[] = [];
  tab.on("pageerror", (e) => errors.push(e.message));
  const c = await catalog();
  assert.equal(c.applications.length, 31);
  const statusesCatalog = {
    ...c,
    applications: ["Planned", "Coming Soon", "Beta"].map((status, i) => ({
      ...c.applications[0],
      id: "status-test-" + i,
      status,
    })),
  };
  assert.deepEqual(search(statusesCatalog, { status: "Coming Soon" }).map((a) => a.status), ["Planned", "Coming Soon"]);
  assert.deepEqual(search(statusesCatalog, { status: "Planned" }).map((a) => a.status), ["Planned"]);
  assert.deepEqual(search(statusesCatalog, { status: "Beta" }).map((a) => a.status), ["Beta"]);
  assert.equal(publicStatuses.filter((status) => status === "Coming Soon").length, 1);
  assert.equal(badge(statusesCatalog.applications[0]), "<small>Coming Soon</small>");
  assert.equal(publicSuiteDescription("Planned package for finance teams."), "Package for finance teams. Coming soon.");
  assert.equal(publicSuiteDescription("Custom package description."), "Custom package description.");
  assert.equal(c.applications.find((a) => a.slug === "ai")?.name, "NEXA AI");
  assert.equal(c.industries.length, 15);
  assert.equal(new Set(c.modules.map((m) => m.description)).size, 267);
  assert(!c.modules.some((m) => /^Review .* together\.$/.test(m.description)));
  for (const [slug, name] of Object.entries({
    flow: "Workflow Automation",
    monitor: "Service Monitoring",
    mail: "Shared Inbox",
  })) {
    assert.equal(c.applications.find((a) => a.slug === slug)?.name, name);
  }
  assert.equal(c.categories.length, 8);
  assert.equal(c.suites.length, 6);
  const map = await (await fetch(originURL + "/sitemap.xml")).text();
  const urls = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.equal(urls.length, 92);
  assert.equal(new Set(urls).size, urls.length);
  assert(!map.includes("/admin"));
  assert.equal(
    (await fetch(root + "/admin")).headers.get("x-robots-tag"),
    "noindex, nofollow",
  );
  assert.equal(
    (await fetch(root + "/module-index.json")).headers.get("x-robots-tag"),
    "noindex, nofollow",
  );
  for (const url of urls) {
    const r = await fetch(originURL + new URL(url).pathname);
    assert.equal(r.status, 200, url);
    const html = await r.text();
    assert(html.includes('<link rel="canonical" href="' + url + '">'), url);
    assert(html.includes('name="robots" content="index,follow'), url);
    assert(html.includes('property="og:url" content="' + url + '"'), url);
    assert.equal(
      JSON.parse(
        html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1],
      )["@graph"][2].url,
      url,
    );
  }
  console.log(
    "Verified sitemap, canonical URLs, social tags and structured data on",
    urls.length,
    "public pages",
  );
  for (const path of [
    "/",
    "/software",
    "/pricing",
    "/compare",
    "/solutions",
    "/contact",
    "/request-demo",
    "/about",
    ...c.industries.map((a) => "/solutions/" + a.slug),
  ]) {
    assert.equal((await fetch(root + path)).status, 200);
  }
  for (const a of products) {
    for (const suffix of ["", "/features"]) {
      const r = await fetch(root + "/software/" + a.slug + suffix);
      assert.equal(r.status, 200);
      const html = await r.text();
      assert.equal(html.split("<details>").length - 1, a.modules.length);
      for (const link of a.links)
        assert(html.includes('href="/products/core/software/' + link + '"'));
    }
  }
  console.log(
    "62 product routes, relationships, modules and public pages passed",
  );
  await tab.route("https://**", (route) => route.abort());
  await tab.goto(originURL, { waitUntil: "domcontentloaded" });
  assert.equal(await tab.locator("main .quartet").count(), 2);
  await tab.click("#find");
  for (const [term, slug] of [
    ["NEXA AI", "ai"],
    ["Shared Inbox", "mail"],
    ["Workflow Automation", "flow"],
    ["Service Monitoring", "monitor"],
    ["Payroll", "payroll"],
    ["CRM", "crm"],
  ]) {
    await tab.fill("dialog input", term);
    await tab
      .locator('dialog a[href$="/modules/' + slug + '/index.html"]')
      .waitFor();
  }
  await tab.fill("dialog input", "Flow");
  assert.deepEqual(await tab.locator("dialog a:visible").allTextContents(), [
    "TariON Flow · Email Management",
  ]);
  for (const [term, path] of [
    ["How do I track stock in multiple warehouses?", "/modules/inventory/"],
    ["invetory", "/modules/inventory/"],
    ["My wifi is down", "/products/pulse/"],
    ["compare CRM and Sales", "/compare?a=crm&b=sales&c="],
    ["request a demo", "/request-demo"],
  ]) {
    await tab.fill("dialog input", term);
    assert(
      (await tab.locator("#results a").first().getAttribute("href"))?.includes(
        path,
      ),
      term,
    );
  }
  await tab.fill("dialog input", "");
  await tab.getByRole("button", { name: "Manage IT", exact: true }).click();
  await tab
    .getByRole("button", { name: "Network outage", exact: true })
    .click();
  assert.match(await tab.locator("#results a").first().innerText(), /Pulse/);
  await tab.click("dialog .row button");
  await tab.fill("#task-finder input", "trial balance");
  await tab.press("#task-finder input", "Enter");
  await tab.press("dialog input", "Enter");
  await tab.waitForURL("**/modules/books/index.html?feature=books-0", {
    waitUntil: "domcontentloaded",
  });
  assert.match(
    await tab.innerText(".feature-list details[open]"),
    /Trial balance/,
  );
  await tab.goto(root + "/solutions", { waitUntil: "domcontentloaded" });
  assert.equal(await tab.locator("#core-panel .trio article").count(), 15);
  await tab.goto(root + "/index.html#business-modules", {
    waitUntil: "domcontentloaded",
  });
  assert.equal(await tab.locator("#business-modules").count(), 1);

  assert.equal(await tab.locator(".architecture").count(), 0);
  assert.equal(await tab.locator(".sector-list a").count(), 15);
  assert.equal(await tab.locator(".edition-list a").count(), 4);
  assert.equal(
    (await fetch(root + "/modules/shared-workflow-engine/index.html")).status,
    404,
  );
  for (const href of await tab
    .locator(".sector-list a,.edition-list a,.demo-band a")
    .evaluateAll((nodes) => nodes.map((a) => (a as HTMLAnchorElement).href))) {
    assert.equal((await fetch(href)).status, 200);
  }
  await tab.locator(".jump").last().click();
  await tab.locator(".edition-list a").first().click();
  await tab.waitForURL("**/modules/edition-standalone-module/index.html", {
    waitUntil: "domcontentloaded",
  });
  await tab.click(".back");
  await tab.waitForURL("**/index.html#product-editions", {
    waitUntil: "domcontentloaded",
  });
  await tab.goto(root + "/index.html#business-modules", {
    waitUntil: "domcontentloaded",
  });
  assert.equal(await tab.locator(".core-card").count(), 12);
  for (const family of ["blue", "teal", "violet", "amber"]) {
    await tab.click('[data-family="' + family + '"]');
    assert.equal(await tab.locator(".core-card:visible").count(), 3);
  }
  await tab.click('[data-family="all"]');
  await tab.click('.core-card[href*="core-procurement"]');
  await tab.getByRole("link", { name: "Purchase Orders", exact: true }).click();
  await tab.waitForURL("**/modules/procurement/index.html?feature=*", {
    waitUntil: "domcontentloaded",
  });
  assert.match(
    await tab.innerText(".feature-list details[open] summary"),
    /Purchase Orders/,
  );
  await tab.click(".back");
  await tab.waitForURL("**/modules/core-procurement/index.html", {
    waitUntil: "domcontentloaded",
  });
  await tab.click(".back");
  await tab.waitForURL("**/index.html#business-modules", {
    waitUntil: "domcontentloaded",
  });
  await tab.locator(".jump").first().click();
  await tab.fill("[name=q]", "NEXA AI");
  await tab.click("#catalog article:visible .link");
  await tab.waitForURL("**/modules/ai/index.html", {
    waitUntil: "domcontentloaded",
  });
  await tab.click(".back");
  await tab.waitForURL("**/index.html#module-directory", {
    waitUntil: "domcontentloaded",
  });
  assert.equal(await tab.inputValue("[name=q]"), "NEXA AI");
  await tab.fill("[name=q]", "");
  await tab.click("#more");
  assert.equal(
    await tab.getAttribute("[name=q]", "placeholder"),
    "Search modules or features…",
  );
  assert.equal(await tab.locator("#workflow").count(), 1);
  for (const [width, cols] of [
    [1440, 4],
    [768, 2],
    [390, 1],
    [320, 1],
  ]) {
    await tab.setViewportSize({ width, height: 940 });
    await tab.evaluate(() => document.fonts.ready.then(() => true));
    assert.equal(await tab.locator("#catalog article:visible").count(), 31);
    assert.equal(
      await tab
        .locator("#catalog .grid")
        .evaluate(
          (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
        ),
      cols,
    );
    assert(
      await tab.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow " + width,
    );
    if (width === 1440) {
      await tab
        .locator("#business-modules")
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await tab.screenshot({ path: "preview.png" });
    }
  }
  await tab.setViewportSize({ width: 390, height: 840 });
  await tab.fill("[name=q]", "Trial balance");
  assert.equal(await tab.locator("#catalog article:visible").count(), 1);
  assert.match(await tab.innerText("#catalog article:visible"), /Books/);
  await tab.fill("[name=q]", "");
  await tab.selectOption("[name=category]", "Finance");
  assert.equal(await tab.locator("#catalog article:visible").count(), 3);
  await tab.selectOption("[name=status]", "Beta");
  await tab.locator("#empty").waitFor();
  await tab.selectOption("[name=status]", "Coming Soon");
  await tab.click("[name=featured]");
  assert.equal(await tab.locator("#catalog article:visible").count(), 1);
  await tab.click("#catalog article:visible .link");
  await tab.waitForURL("**/modules/books/index.html", {
    waitUntil: "domcontentloaded",
  });
  await tab.click("#toggle");
  assert.equal(await tab.locator(".feature-list details[open]").count(), 10);
  await tab.click("#toggle");
  await tab.locator(".feature-list summary").first().click();
  assert(
    await tab.locator(".feature-list details[open] li").first().isVisible(),
  );
  await tab.goto(root + "/compare");
  await tab.selectOption("[name=a]", "finance-suite");
  await tab.click("#core-panel form button");
  await tab.waitForURL("**/compare?**", { waitUntil: "domcontentloaded" });
  assert.match(await tab.innerText("article:first-child"), /4 modules/);
  console.log(
    "Responsive grids, search, filters, comparison and accordion passed",
  );
  const post = (role: string, origin = originURL) =>
    fetch(root + "/admin/applications", {
      method: "POST",
      headers: {
        origin,
        authorization:
          "Basic " + Buffer.from(role + ":" + pw).toString("base64"),
      },
      body: new URLSearchParams({
        id: "books",
        name: "TariON Books",
        slug: "books",
        category_id: "finance",
        sort_order: "1",
        status: "Planned",
      }),
      redirect: "manual",
    });
  assert.equal((await fetch(root + "/admin")).status, 401);
  assert.equal((await post("unknown")).status, 401);
  assert.equal((await post("editor")).status, 403);
  assert.equal((await post("admin", "https://example.com")).status, 403);
  assert.equal((await post("admin")).status, 303);
  assert.equal((await fetch(root + "/software/books")).status, 404);
  assert(
    !(await (await fetch(originURL + "/sitemap.xml")).text()).includes(
      "/modules/books/",
    ),
  );
  assert.equal((await catalog(true)).applications.length, 31);
  assert(!(await catalog()).modules.some((x) => x.application_id === "books"));
  for (const path of ["/contact", "/request-demo"]) {
    for (const email of ["invalid", "user@example.org"]) {
      const r = await fetch(root + path, {
        method: "POST",
        body: new URLSearchParams({ email, name: "Test", message: "Hello" }),
      });
      assert.equal(r.status, email === "invalid" ? 400 : 200);
    }
  }
  assert.deepEqual(errors, []);
  console.log("Permissions, publication and inquiry tests passed");
} finally {
  await browser.close();
  server.close();
}
