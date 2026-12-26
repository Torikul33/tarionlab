import { readFileSync, globSync, lstatSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
const site = process.env.PAGES_TEST_DIR || join(readFileSync(".pages-build/latest", "utf8"), "site");
const base = "https://torikul33.github.io/tarionlab/";
const read = (p: string) => readFileSync(join(site, p), "utf8");
const html = new Map<string, string>();
for (const name of globSync("**/*", { cwd: site })) {
  const stat = lstatSync(join(site, name));
  if (stat.isDirectory()) continue;
  const p = name.replaceAll("\\", "/");
  assert(
    stat.isFile() &&
      /^(?:([a-z0-9-]+\/)*index\.html|brand\/(TariON_Lab_(full|wordmark)_light\.svg|TO_Symbol_universal\.svg|Core_Symbol_Light\.svg|Life_(?:Symbol_Light(?:\.svg|_1024\.png)|Logo_Dark(?:\.svg|_4K_Transparent\.png))|Synapse_(?:Symbol_Light(?:\.svg|_1024\.png)|Logo_Dark(?:\.svg|_4K_Transparent\.png))|(?:Nexus_V2|Pulse)_Symbol_(?:Light|Dark)(?:\.svg|_1024\.png)|(?:Nexus_V2|Pulse)_Logo_Dark(?:\.svg|_4K_Transparent\.png)|Flow_(?:Logo_(?:Light|Dark)(?:\.svg|_4K_Transparent\.png)|Symbol_(?:Light|Dark)(?:\.svg|_1024\.png)|Favicon_32\.png|favicon\.ico)|Aura_(?:Logo_Light(?:\.svg|_Transparent\.png)|Symbol_Light(?:\.svg|_1024\.png)|Favicon_32\.png|favicon\.ico)|apple-touch-icon\.png|favicon-32x32\.png|favicon\.ico|font-license\.txt)|products\/core\/(font\.woff2|(module-index|discovery)\.json|ecosystem\/(?:master|bc\d{2}(?:-[a-z]+)?)-(?:light|dark)\.(?:svg|png))|robots\.txt|sitemap\.xml)$/.test(
        p,
      ),
    p,
  );
  if (p.endsWith(".html")) html.set(p, read(p));
}
const errors = new Set<string>();
function check(url: URL, p: string) {
  if (url.origin !== new URL(base).origin) return;
  const file = url.pathname
    .slice("/tarionlab/".length)
    .replace(/(^|\/)$/, "$1index.html");
  if (
    !url.href.startsWith(base) ||
    !lstatSync(join(site, file), { throwIfNoEntry: false })?.isFile()
  )
    errors.add(url.pathname + " from " + p);
  else if (
    url.hash &&
    html.has(file) &&
    !html.get(file)!.includes('id="' + url.hash.slice(1) + '"')
  )
    errors.add(url.pathname + url.hash);
}
for (const [p, body] of html) {
  const markup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert(!/<form[^>]*method="post"/i.test(markup), p);
  assert(!/brand\/Nexus_Symbol_(?:Light|Dark)/.test(markup), p);
  for (const [, link] of markup.matchAll(/\s(?:href|src|srcset|action)="([^"]+)"/g))
    check(new URL(link.replaceAll("&amp;", "&"), base + p), p);
  for (const [, link] of markup.matchAll(/url\((\/[^)]+)\)/g))
    check(new URL(link, base), p);
}
const nexusPage = read("products/nexus/index.html");
assert(nexusPage.includes("Powerful Engineering. Peaceful Experience."));
assert(nexusPage.includes("Nexus_V2_Logo_Dark.svg"));
assert(nexusPage.includes("Nexus_V2_Logo_Dark_4K_Transparent.png"));
const nexusCards = [...nexusPage.matchAll(/<details><summary>(.*?)<\/summary>\s*<ul>([\s\S]*?)<\/ul>\s*<\/details>/g)];
for (const name of ["Universal Connectivity", "Device Intelligence", "Configuration Management", "AI Engineering Assistant", "Configuration Validation", "Backup &amp; Recovery", "Engineering Toolkit", "Device History", "Engineering Workspace"])
  assert(nexusCards.some(([, title]) => title === name), name);
assert(nexusCards.find(([, title]) => title === "Universal Connectivity")?.[2].includes("Serial console"));
assert(nexusCards.find(([, title]) => title === "Configuration Validation")?.[2].includes("Risk assessment"));
assert(read("index.html").includes("Nexus_V2_Symbol_Light.svg"));
assert(/<a href="\.\/products\/nexus\/index\.html" data-key="[^"]*"><picture class="nexus-symbol"><source type="image\/svg\+xml" srcset="\.\/brand\/Nexus_V2_Symbol_Light\.svg"/.test(read("index.html")));
assert(read("solutions/networks/index.html").includes("Nexus_V2_Symbol_Light.svg"));
const pulsePage = read("products/pulse/index.html");
assert(pulsePage.includes("Know the Network. Restore with Confidence."));
assert(pulsePage.includes("Pulse_Logo_Dark.svg"));
assert(pulsePage.includes("Pulse_Logo_Dark_4K_Transparent.png"));
const pulseCards = [...pulsePage.matchAll(/<details><summary><span class="pulse-title">[\s\S]*?<\/summary>\s*<ul>([\s\S]*?)<\/ul>\s*<\/details>/g)];
assert.equal(pulseCards.length, 11);
for (const [index, features] of [
  [0, ["Authorized network discovery", "Manual device registration", "CSV device import", "Device identification", "Device grouping and categorization", "Model and firmware identification", "Site-level inventory", "Customer-level segregation"]],
  [1, ["ICMP monitoring", "TCP reachability checks", "Device availability status", "Response time monitoring", "Packet loss monitoring", "Device uptime and downtime", "Network health dashboard", "Recovery detection", "Historical availability"]],
  [2, ["SNMPv3 monitoring", "Multi-vendor device profiles", "Router and switch monitoring", "Firewall monitoring"]],
] as const)
  for (const feature of features) assert(pulseCards[index][1].includes("<li>" + feature + "</li>"), feature);
const homePage = read("index.html");
const supportPage = read("support/index.html");
assert(/<nav\b[\s\S]*?<a href="\.\/support\/index\.html">Support<\/a>[\s\S]*?<\/nav>/.test(homePage));
assert(/<footer\b[\s\S]*?<a href="\.\/support\/index\.html">Support<\/a>[\s\S]*?<\/footer>/.test(homePage));
for (const path of ["products", "resources", "contact"])
  assert(supportPage.includes('href="../' + path + '/index.html"'), path);
assert(supportPage.includes("This website does not send it."));
assert(supportPage.includes("Selections reset when you reload."));
assert(supportPage.includes('aria-current="page">Support</a>'));
assert(read("sitemap.xml").includes("<loc>" + base + "support/</loc>"));
assert(homePage.includes("Pulse_Symbol_Light.svg"));
assert(/<nav\b[\s\S]*?<a href="\.\/products\/pulse\/index\.html">TariON Pulse<\/a>[\s\S]*?<\/nav>/.test(homePage));
assert(!/<nav\b[\s\S]*?Pulse_Symbol_Light\.svg[\s\S]*?<\/nav>/.test(homePage));
const flowPage = read("products/flow/index.html");
assert(flowPage.includes("Just ask. Create. Connect."));
for (const asset of ["Flow_Logo_Dark.svg", "Flow_Logo_Dark_4K_Transparent.png", "Flow_Favicon_32.png", "Flow_favicon.ico"])
  assert(flowPage.includes(asset), asset);
assert(!flowPage.includes("Flow_Logo_Light.svg"));
assert(homePage.includes("Flow_Symbol_Light.svg"));
const flowCards = [...flowPage.matchAll(/<details><summary>(.*?)<\/summary>\s*<ul>([\s\S]*?)<\/ul>\s*<\/details>/g)];
for (const [title, features] of [
  ["Smart Account Management", ["AI-assisted account preparation", "Personal and business profiles", "Username intelligence", "Guided email registration", "Account directory", "Account lifecycle management"]],
  ["Email Provider Management", ["Gmail", "Google Workspace", "Outlook and Hotmail", "Microsoft 365", "Additional email provider support", "Authorized business account provisioning"]],
  ["Intelligent Assistant", ["Natural-language commands", "Optional local AI", "Voice commands", "Smart search", "Intelligent recommendations", "Manual fallback"]],
  ["Security and Privacy", ["Secure credential storage", "Password generation", "Multi-factor authentication", "Windows Hello", "Recovery management", "Security health monitoring", "Encrypted backup and recovery", "Privacy control center"]],
  ["Email Productivity", ["Unified inbox", "Multi-account mailbox management", "Intelligent email search", "AI-assisted email drafting", "Email summarization", "Follow-up reminders", "Communication templates"]],
  ["Integrations and Ecosystem", ["Provider API framework", "Optional TariON ID integration", "Optional TariON Vault integration", "Optional TariON Synapse integration", "Future multi-device synchronization"]],
] as const) {
  const card = flowCards.find(([, heading]) => heading === title);
  assert(card, title);
  for (const feature of features) assert(card[2].includes("<li>" + feature + "</li>"), feature);
}
assert(!flowPage.includes("Release roadmap"));
assert(flowPage.includes("All features are coming soon"));
const auraPage = read("products/aura/index.html");
for (const asset of ["Aura_Logo_Light.svg", "Aura_Logo_Light_Transparent.png", "Aura_Favicon_32.png", "Aura_favicon.ico"])
  assert(auraPage.includes(asset), asset);
assert(homePage.includes("Aura_Symbol_Light.svg"));
const auraCards = [...auraPage.matchAll(/<details><summary>(.*?)<\/summary>\s*<ul>([\s\S]*?)<\/ul>\s*<\/details>/g)];
for (const [title, feature] of [
  ["Guest Booking &amp; Portal", "Bilingual treatment catalog"],
  ["Resource Allocation", "Conflicting reservation checks"],
  ["Digital Consultation", "Authorized staff review"],
  ["Inventory (Optional)", "Retail and back-bar stock"],
  ["Checkout &amp; Reconciliation", "Manual billing-system handoff"],
  ["Administration &amp; Security", "Encrypted backup and recovery"],
] as const) {
  const card = auraCards.find(([, heading]) => heading === title);
  assert(card?.[2].includes("<li>" + feature + "</li>"), title);
}
assert.equal(auraCards.length, 12);
assert(auraPage.includes("All capabilities are coming soon. Inventory is optional"));
assert(!/<nav\b[\s\S]*?Aura_Symbol_Light\.svg[\s\S]*?<\/nav>/.test(homePage));
for (const [area, products] of [
  ["operations", [["core", "Plan the order across sales, purchasing and finance."], ["flow", "Draft and review customer email updates."], ["synapse", "Dictate an update or report for review."]]],
  ["networks", [["pulse", "Monitor availability and investigate the interruption."], ["nexus", "Review device configurations and recovery steps."]]],
  ["hospitality", [["aura", "Coordinate guest booking, therapists, rooms and reception."], ["flow", "Manage and draft related email correspondence separately."]]],
  ["personal", [["life", "Organize family dates, renewals and budgets."], ["synapse", "Dictate a note or message about the plan for review."]]],
] as const) {
  for (const section of ["solutions", "resources"]) {
    const body = read(section + "/" + area + "/index.html");
    const related = body.split("<h2>Related product concepts</h2>")[1];
    assert(related?.includes("integrations are not confirmed"), area);
    for (const [slug, role] of products)
      assert(new RegExp('<a href="[^"]*products/' + slug + '/index\\.html">(?:(?!</a>)[\\s\\S])*?' + role.replaceAll(".", "\\.") + '</div></div></a>').test(related), area + ": " + slug);
  }
}
const solutionsPage = read("solutions/index.html");
for (const list of [
  "Product concepts: TariON Core, TariON Flow, TariON Synapse",
  "Product concepts: TariON Pulse, TariON Nexus",
  "Product concepts: TariON Aura, TariON Flow",
  "Product concepts: TariON Life, TariON Synapse",
]) {
  assert(solutionsPage.includes(list), list);
  assert(homePage.includes(list), list);
}
assert(homePage.includes('brand/favicon-32x32.png'));
const corePage = read("products/core/index.html");
for (const name of ["core", "synapse", "life", "nexus", "pulse", "flow", "aura"]) {
  const body = read("products/" + name + "/index.html");
  assert(/coming soon/i.test(body), name);
  assert(!/<small>Planned(?:\s|<)/i.test(body), name);
}
assert(!corePage.includes("<small>Planned</small>"));
assert(read("products/core/pricing/index.html").includes("Business suites are coming soon"));
assert(corePage.includes('<div id="full-catalog">'));
assert(!corePage.includes("Explore planned modules, industries and editions"));
for (const [name, code] of Object.entries({
  Finance: "bc01", "Sales &amp; CRM": "bc02", Procurement: "bc03",
  Inventory: "bc04", "Human Capital": "bc05", Projects: "bc06",
  Contracts: "bc07", Services: "bc08", Manufacturing: "bc09",
  "Assets &amp; Facilities": "bc10", Logistics: "bc11", Administration: "bc12",
})) {
  const card = [...corePage.matchAll(/<a class="core-card [\s\S]*?<\/a>/g)]
    .map((match) => match[0])
    .find((value) => value.includes("<h3>" + name + "</h3>"));
  assert(card?.includes("/ecosystem/" + code + "-light.svg"), name);
}
for (const page of ["books", "crm", "sales", "procurement"]) {
  const body = read("products/core/modules/" + page + "/index.html");
  const headings = [...body.matchAll(/<details data-feature="[^"]+"[^>]*><summary>([\s\S]*?)<\/summary>/g)];
  assert(headings.length > 0, page);
  for (const [, heading] of headings) {
    assert(!/<(?:img|picture)\b/.test(heading), page);
    assert(heading.includes("<svg"), page);
  }
}
for (const code of ["bc01-inv", "bc04-stk", "bc05-pay", "bc05-att", "bc08-hlp"])
  assert(corePage.includes("/ecosystem/" + code + "-light.svg"), code);
const moduleCards = [...corePage.matchAll(/<article data-featured=[\s\S]*?<\/article>/g)];
assert(moduleCards.length >= 31);
for (const [card] of moduleCards) {
  assert(card.includes('class="ecosystem-logo"'), card.match(/<h3>.*?<\/h3>/)?.[0]);
}
const finance = read("products/core/modules/core-finance/index.html");
assert(/\.module-row li svg\s*\{[^}]*color:\s*var\(--blue\)/.test(finance));
const capabilityLists = [...finance.matchAll(/<h4>Capabilities<\/h4><ul>([\s\S]*?)<\/ul>/g)];
assert(capabilityLists.length > 0);
for (const [, list] of capabilityLists) {
  const items = [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)];
  assert(items.length > 0);
  for (const [, item] of items) {
    assert(/<svg\b/.test(item));
    assert(!/<(?:img|picture)\b/.test(item));
    assert(/<a href="[^"]+\?feature=/.test(item));
  }
}
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)];
assert(urls.length >= 91);
for (const [, url] of urls) {
  assert(url.startsWith(base), url);
  check(new URL(url), "sitemap");
  const body = html.get(url.slice(base.length) + "index.html");
  assert(body?.includes('rel="canonical" href="' + url + '"'), url);
}
console.log(
  html.size,
  "pages,",
  urls.length,
  "sitemap URLs,",
  errors.size,
  "errors",
);
assert(!errors.size, [...errors].slice(0, 15).join("\n"));
