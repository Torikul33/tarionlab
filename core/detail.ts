import {
  esc,
  SoftwareGrid,
  url,
  tile,
  badge,
  page,
  type Catalog,
  type Row,
} from "./view.ts";
export function FeatureGroup(g: Row, c: Catalog) {
  const features = c.features.filter((f) => f.group_id === g.id);
  return `<details><summary>${esc(g.name)}</summary>${esc(g.description)}<ul>${features.map((f) => `<li>${esc(f.name)} ${esc(f.description)}</li>`).join("")}</ul></details>`;
}
export function FeatureAccordion(a: Row, c: Catalog) {
  return c.modules
    .filter((m) => m.application_id === a.id)
    .map(
      (m) =>
        `<div><h3>${esc(m.name)}</h3><p>${esc(m.description)}</p>${c.feature_groups
          .filter((g) => g.module_id === m.id)
          .map((g) => FeatureGroup(g, c))
          .join("")}</div>`,
    )
    .join("");
}
export function RelatedApplications(a: Row, c: Catalog) {
  const links = c.integrations.filter((i) => i.application_id === a.id);
  return SoftwareGrid(
    c.applications.filter((x) => links.some((i) => i.target_id === x.id)),
    c,
  );
}
export const SoftwareDetailHero = (a: Row) =>
  `<div class="intro"><div class="row">${tile(a)}${badge(a)}</div><h1>${esc(a.name)}</h1><p>${esc(a.description)}</p><div class="filters"><a class="btn" href="/request-demo?app=${a.slug}">Request a demo</a><a href="/compare?a=${a.slug}">Compare</a></div></div>`;
export function detail(a: Row, c: Catalog, features: boolean, template?: string) {
  const media = c.media.filter((m) => m.application_id === a.id && m.asset);
  const releases = c.releases.filter((m) => m.application_id === a.id);
  return page(
    a.name + (features ? " capability list" : " module overview"),
    `<section class="wrap content"><a class="link" href="/software">← All modules</a>
 ${
   features
     ? `<h1>${esc(a.name)} features</h1><a href="${url(a)}">Module overview</a> ${badge(a)}`
     : `<div class="pair">${SoftwareDetailHero(a)}<div class="preview">${media.length ? media.map((m) => `<img loading="lazy" src="/media/${esc(m.asset)}" alt="${esc(m.name)}">`).join("") : tile(a) + "Module preview pending"}</div></div>
 <h2>Key benefits</h2><p>${esc(a.benefits || a.description)}</p><a class="link" href="${url(a)}/features">Explore features →</a>`
 }
 <h2>Module features</h2><div class="pair">${FeatureAccordion(a, c)}</div>
 ${releases.map((r) => `<p>${esc(r.name)} ${esc(r.version)} ${badge(r)} ${esc(r.description)}</p>`).join("")}
 <h2>Related modules</h2><p>Proposed integrations only. Compatibility has yet to be verified.</p>${RelatedApplications(a, c)}
 <a class="btn" href="/contact?app=${a.slug}">Contact sales</a></section>`,
    "/modules/" + encodeURIComponent(a.slug) + "/index.html",
    a.description,
    template,
  );
}
