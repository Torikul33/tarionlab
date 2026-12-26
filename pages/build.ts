import {
  mkdirSync,
  mkdtempSync,
  writeFileSync,
  copyFileSync,
  appendFileSync,
  cpSync,
} from "node:fs";
import { resolve, dirname, relative } from "node:path";
import { once } from "node:events";
import assert from "node:assert/strict";

// Set these before any imports that open storage or spawn the catalog renderer.
delete process.env.CORE_DATABASE_URL;
process.env.CORE_FILE = ":memory:";
const prefix = "/tarionlab";
const host = "https://torikul33.github.io";
delete process.env.TARION_SITE_URL;
const root = resolve(".pages-build");
mkdirSync(root, { recursive: true });
const job = mkdtempSync(resolve(root, "build-"));
const stage = resolve(job, "rendered");
const site = resolve(job, "site");
process.env.TARION_BUILD_DIR = stage;
await import("../build.ts");
const { pages } = await import("../src/site.ts");
const { modulePages } = await import("../src/module-pages.ts");
const { coreDescriptions } = await import("../src/seo.ts");
const { staticPreview } = await import("./preview.ts");
const { app } = await import("../core/server.ts");
const { catalog } = await import("../core/db.ts");
const data = await catalog();
const paths = new Set(Object.keys(pages).map((p) => (p ? "/" + p + "/" : "/")));
for (const { path } of modulePages()) paths.add("/" + path + "/");
for (const path of Object.keys(coreDescriptions))
  paths.add("/products/core" + path + "/");
for (const a of data.applications) {
  const route = "/products/core/software/" + a.slug;
  paths.add(route + "/");
  paths.add(route + "/features/");
}
for (const a of data.industries)
  paths.add("/products/core/solutions/" + a.slug + "/");

function dest(name: string) {
  const file = resolve(site, name);
  assert(!relative(site, file).startsWith(".."));
  mkdirSync(dirname(file), { recursive: true });
  return file;
}
function transform(html: string, path: string) {
  // Directory URLs must include the final slash before hashes and query strings.
  html = html
    .replace(/(href|src|srcset|action)="\/(?!\/)([^"?#]*)/g, (_, attr, p) => {
      const url = "/" + p;
      return attr + '="' + prefix + url + (paths.has(url + "/") ? "/" : "");
    })
    .replaceAll('"/products/core/', '"' + prefix + "/products/core/")
    .replaceAll("url(/products/core/", "url(" + prefix + "/products/core/")
    .replaceAll(host + "/", host + prefix + "/")
    .replace(
      /https:\/\/tarionlab\.com(\/[^"#?\s<]*)/g,
      (_, p) => host + prefix + p + (paths.has(p + "/") ? "/" : ""),
    )
    .replaceAll("/products/core/compare?", "/products/core/compare/?")
    .replaceAll('/products/core/" + path;', '/products/core/" + path + "/";')
    .replace(
      /<link rel="stylesheet" href="https:\/\/fonts.googleapis.com[^>]+>/g,
      `<style>@font-face{font-family:"Plus Jakarta Sans";src:url(${prefix}/products/core/font.woff2);font-weight:200 800;font-display:swap}</style>`,
    );
  if (path === "/privacy/") {
    html = html.replace(
      /<h2>Core demo requests[\s\S]*?<\/p><h2>External requests<\/h2><p>.*?<\/p>/,
      "<h2>Core enquiry drafts</h2><p>On this static preview, requests are prepared in your browser. Nothing is submitted or saved to a sales inbox.</p>",
    );
  }
  return staticPreview(
    html,
    path.startsWith("/products/core/") ? path.slice("/products/core".length).replace(/\/$/, "") : path,
    data,
    prefix + "/products/core",
  );
}
const server = app.listen(0, "127.0.0.1");
await once(server, "listening");
const addr = server.address();
assert(addr && typeof addr !== "string");
const get = async (path: string) => {
  const res = await fetch("http://127.0.0.1:" + addr.port + path, {
    redirect: "error",
  });
  assert.equal(res.status, 200, path);
  return res.text();
};
try {
  for (const path of paths) {
    const html = await get(
      path.match(/^\/products\/core\/(?!modules\/).+/)
        ? path.slice(0, -1)
        : path,
    );
    writeFileSync(dest(path.slice(1) + "index.html"), transform(html, path));
  }
  for (const name of ["module-index.json", "discovery.json"]) {
    const path = "products/core/" + name;
    writeFileSync(dest(path), await get("/" + path));
  }
  const xml = await get("/sitemap.xml");
  writeFileSync(
    dest("sitemap.xml"),
    xml.replace(
      /<loc>https:\/\/tarionlab\.com([^<]*)<\/loc>/g,
      (_, p) =>
        "<loc>" +
        host +
        prefix +
        p +
        (paths.has(p + "/") ? "/" : "") +
        "</loc>",
    ),
  );
  writeFileSync(
    dest("robots.txt"),
    "User-agent: *\nAllow: /tarionlab/\nSitemap: " +
      host +
      prefix +
      "/sitemap.xml\n",
  );
  for (const file of [
    "TariON_Lab_full_light.svg",
    "TariON_Lab_wordmark_light.svg",
    "TO_Symbol_universal.svg",
    "Core_Symbol_Light.svg",
    "Life_Symbol_Light.svg",
    "Life_Symbol_Light_1024.png",
    "Life_Logo_Dark.svg",
    "Life_Logo_Dark_4K_Transparent.png",
    "Nexus_V2_Symbol_Light.svg",
    "Nexus_V2_Symbol_Light_1024.png",
    "Nexus_V2_Symbol_Dark.svg",
    "Nexus_V2_Symbol_Dark_1024.png",
    "Nexus_V2_Logo_Dark.svg",
    "Nexus_V2_Logo_Dark_4K_Transparent.png",
    "Pulse_Symbol_Light.svg",
    "Pulse_Symbol_Light_1024.png",
    "Pulse_Symbol_Dark.svg",
    "Pulse_Symbol_Dark_1024.png",
    "Pulse_Logo_Dark.svg",
    "Pulse_Logo_Dark_4K_Transparent.png",
    "Flow_Logo_Light.svg",
    "Flow_Logo_Light_4K_Transparent.png",
    "Flow_Logo_Dark.svg",
    "Flow_Logo_Dark_4K_Transparent.png",
    "Flow_Symbol_Light.svg",
    "Flow_Symbol_Light_1024.png",
    "Flow_Symbol_Dark.svg",
    "Flow_Symbol_Dark_1024.png",
    "Flow_Favicon_32.png",
    "Flow_favicon.ico",
    "Aura_Logo_Light.svg",
    "Aura_Logo_Light_Transparent.png",
    "Aura_Symbol_Light.svg",
    "Aura_Symbol_Light_1024.png",
    "Aura_Favicon_32.png",
    "Aura_favicon.ico",
    "Synapse_Logo_Dark.svg",
    "Synapse_Logo_Dark_4K_Transparent.png",
    "Synapse_Symbol_Light.svg",
    "Synapse_Symbol_Light_1024.png",
    "apple-touch-icon.png",
    "favicon-32x32.png",
    "favicon.ico",
  ])
    copyFileSync("public/brand/" + file, dest("brand/" + file));
  cpSync("public/products/core/ecosystem", dest("products/core/ecosystem"), {
    recursive: true,
  });
  const fonts = "core/node_modules/@fontsource-variable/plus-jakarta-sans/";
  copyFileSync(
    fonts + "files/plus-jakarta-sans-latin-wght-normal.woff2",
    dest("products/core/font.woff2"),
  );
  copyFileSync(fonts + "LICENSE", dest("brand/font-license.txt"));
  writeFileSync(resolve(root, "latest"), job);
  console.log("Generated", paths.size, "pages at", site);
  if (process.env.GITHUB_OUTPUT)
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      "site=" + relative(process.cwd(), site) + "\n",
    );
} finally {
  server.close();
}
