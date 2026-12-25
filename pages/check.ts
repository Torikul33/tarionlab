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
      /^(?:([a-z0-9-]+\/)*index\.html|brand\/(TariON_Lab_(full|wordmark)_light\.svg|TO_Symbol_universal\.svg|apple-touch-icon\.png|favicon-32x32\.png|favicon\.ico|font-license\.txt)|products\/core\/(font\.woff2|(module-index|discovery)\.json)|robots\.txt|sitemap\.xml)$/.test(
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
  for (const [, link] of markup.matchAll(/\s(?:href|src|action)="([^"]+)"/g))
    check(new URL(link.replaceAll("&amp;", "&"), base + p), p);
  for (const [, link] of markup.matchAll(/url\((\/[^)]+)\)/g))
    check(new URL(link, base), p);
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
