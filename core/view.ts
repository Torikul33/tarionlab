import { metadata, coreDescriptions, coreRoot } from "../src/seo.ts";
import { icons } from "lucide";
export type Row = {
  id: string;
  name: string;
  slug: string;
  description: string;
  benefits: string;
  icon: string;
  status: string;
  category_id: string;
  featured: number;
  application_id: string;
  group_id: string;
  module_id: string;
  target_id: string;
  suite_id: string;
  industry_id: string;
  asset: string;
  version: string;
};
export type Catalog = Record<string, Row[]>;
export const esc = (v: unknown) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export function icon(name: string) {
  const paths = Object.hasOwn(icons, name)
    ? icons[name as keyof typeof icons]
    : icons.Box;
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${esc(v)}"`)
          .join(" ")}/>`,
    )
    .join("")}</svg>`;
}
export const tile = (a: Row) =>
  `<span class="tile ${esc(a.category_id)}">${a.asset ? `<img alt="" src="/media/${esc(a.asset)}">` : icon(a.icon)}</span>`;
export const badge = (a: Row) => `<small>${esc(a.status)}</small>`;
export const url = (a: Row) => "/software/" + encodeURIComponent(a.slug);
export function SoftwareCard(a: Row, c: Catalog) {
  const category = c.categories.find((x) => x.id === a.category_id);
  return `<article><div class="row">${tile(a)}${badge(a)}</div><h3><a href="${url(a)}">${esc(a.name)}</a></h3><span class="category">${esc(category?.name)}</span><p>${esc(a.description)}</p><a class="link" href="${url(a)}/features">Explore features ${icon("ArrowRight")}</a></article>`;
}
export const SoftwareGrid = (apps: Row[], c: Catalog) =>
  `<div class="grid">${apps.map((a) => SoftwareCard(a, c)).join("")}</div>`;
export const statuses = [
  "Planned",
  "In Development",
  "Beta",
  "Available",
  "Coming Soon",
];
export function filter(
  name: string,
  label: string,
  values: string[],
  value: string,
) {
  return `<select aria-label="${label}" name="${name}"><option value="">${label}</option>${values.map((x) => `<option ${value === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
}
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

// Astro bundles this module. Resolve from the root build or the Core server's cwd.
const publicDir = existsSync(resolve("core", "package.json"))
  ? resolve("core", "public")
  : resolve("public");
const panelCss = readFileSync(resolve(publicDir, "style.css"), "utf8");
const panelScript = readFileSync(resolve(publicDir, "ui.js"), "utf8");
export const shell = () =>
  readFileSync((process.env.TARION_BUILD_DIR || "../dist")+"/products/core/index.html", "utf8").replace(
    / media="print" onload="[^"]+"/,
    "",
  );
export function embed(body: string) {
  const routed = body
    .replaceAll('href="/software"', 'href="/index.html#business-modules"')
    .replace(/(href|action|src)="\//g, '$1="/products/core/');
  return `<div id="core-panel"><template shadowrootmode="open"><style>${panelCss}</style>${routed}</template></div><script type="module">${panelScript}</script>`;
}
export function page(
  title: string,
  body: string,
  path = "",
  description = "Business modules and features in TariON Core.",
  template = shell(),
) {
  const content = path.startsWith("/modules/")
    ? embed(body)
    : embed(
        `<div class="wrap trail"><a href="/index.html">TariON Core</a> / <a href="/software">Business modules and features</a></div>${body}`,
      );
  // Alternate capability and solution routes share their primary public URL.
  const publicPath = path ? coreRoot + path : "";
  const pageDescription = coreDescriptions[path] || description;
  const tags = metadata(
    publicPath,
    title + " | TariON Core | TariON Lab",
    pageDescription,
  );
  return template
    .replaceAll("../../", "/")
    .replace(/<!--page-meta-->[\s\S]*?<!--end-page-meta-->/, () => tags)
    .replace(/<main>[\s\S]*?<\/main>/, () => "<main>" + content + "</main>");
}
