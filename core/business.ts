import { esc, icon, page, tile, badge, type Catalog } from "./view.ts";
import { cores, segmentLink } from "./architecture.ts";

type Core = (typeof cores)[number];
const families = [
  {
    name: "Finance & purchasing",
    tone: "blue",
    items: {
      finance: "Landmark",
      procurement: "ShoppingCart",
      contracts: "FileSignature",
    },
  },
  {
    name: "Customers & delivery",
    tone: "violet",
    items: {
      "sales-crm": "Handshake",
      services: "Headset",
      projects: "PanelsTopLeft",
    },
  },
  {
    name: "Supply chain",
    tone: "teal",
    items: { inventory: "Boxes", manufacturing: "Factory", logistics: "Truck" },
  },
  {
    name: "People & workplace",
    tone: "amber",
    items: {
      "human-capital": "Users",
      "assets-facilities": "Building2",
      administration: "Settings2",
    },
  },
];
const directory = () =>
  families.flatMap((family) =>
    Object.entries(family.items).map(([key, glyph]) => {
      const core = cores.find((s) => s.slug === "core-" + key);
      if (!core) throw Error("Missing business core " + key);
      return { core, family, glyph };
    }),
  );
function modules(s: Core, c: Catalog) {
  return c.applications.filter((a) => s.ids.includes(a.id));
}
export function coreDirectory(c: Catalog) {
  const filters = [
    ["all", "All cores"],
    ...families.map((f) => [f.tone, f.name]),
  ];
  return `<div class="core-heading"><div><span class="eyebrow">TariON Core</span>
 <h2>Business cores</h2><p>Explore ${cores.length} business functions and the modules planned for each team.</p></div>
 <div class="shortcuts"><a class="jump" href="#module-directory">All modules ${icon("ArrowDown")}</a><a class="jump" href="#industry-solutions">Industry solutions ${icon("ArrowDown")}</a><a class="jump" href="#product-editions">Product editions ${icon("ArrowDown")}</a></div></div>
 <div class="core-filters" role="group" aria-label="Filter business cores">${filters.map(([key, name]) => `<button data-family="${key}" aria-pressed="${key === "all"}">${esc(name)}</button>`).join("")}</div>
 <div class="core-cards">${directory()
   .map(({ core, family, glyph }) => {
     const count = modules(core, c).length;
     return `<a class="core-card ${family.tone}" href="${segmentLink(core)}">
 <div class="row"><span class="core-icon">${icon(glyph)}</span><span class="core-count">${count} ${count === 1 ? "module" : "modules"}</span></div>
 <h3>${esc(core.name)}</h3><p>${esc(core.description)}</p>
 <span class="core-go">Explore ${esc(core.name)} ${icon("ArrowRight")}</span></a>`;
   })
   .join("")}</div>`;
}

export function corePage(s: Core, c: Catalog, template?: string) {
  const { family, glyph } = directory().find((x) => x.core === s)!;
  const apps = modules(s, c);
  const rows = apps
    .map((a) => {
      const groups = c.modules.filter((m) => m.application_id === a.id);
      const url = "/modules/" + encodeURIComponent(a.slug) + "/index.html";
      return `<section class="module-row"><div><div class="row">${tile(a)}${badge(a)}</div>
 <h3>${esc(a.name)}</h3><p>${esc(a.description)}</p>
 <a class="link" href="${url}">Explore features ${icon("ArrowRight")}</a></div>
 <div><h4>Capabilities</h4><ul>${groups.map((m) => `<li>${icon("Check")}<a href="${url}?feature=${encodeURIComponent(m.slug)}">${esc(m.name)}</a></li>`).join("")}</ul></div></section>`;
    })
    .join("");
  const related = directory().filter(
    (x) => x.family === family && x.core !== s,
  );
  return page(
    s.name,
    `<div class="module"><section class="banner core-hero"><div class="wrap">
 <div><a class="back" href="/software">${icon("ArrowLeft")} All business cores</a>
 <div class="label">TariON Core <span>/</span> ${esc(family.name)}</div><h1>${esc(s.name)}</h1><p>${esc(s.description)}</p></div>
 <div class="core-emblem" aria-hidden="true">${icon(glyph)}</div></div></section>
 <div class="wrap core-body"><h2>${apps.length === 1 ? "Module overview" : "Modules and capabilities"}</h2>${rows || "<p>No published modules yet.</p>"}
 <aside><h2>Related business cores</h2><div>${related.map((x) => `<a href="${segmentLink(x.core)}">${icon(x.glyph)}${esc(x.core.name)}${icon("ArrowRight")}</a>`).join("")}</div></aside>
 </div></div>`,
    segmentLink(s),
    s.description,
    template,
  );
}
