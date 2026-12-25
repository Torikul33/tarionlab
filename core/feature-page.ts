import { badge, esc, icon, page, type Catalog, type Row } from "./view.ts";

export function sections(a: Row, c: Catalog) {
  return c.modules
    .filter((m) => m.application_id === a.id)
    .map((m) => ({
      ...m,
      groups: c.feature_groups
        .filter((g) => g.module_id === m.id)
        .map((g) => ({
          ...g,
          items: c.features.filter((f) => f.group_id === g.id),
        })),
    }));
}
export const moduleLink = (a: Row) =>
  "/modules/" + encodeURIComponent(a.slug) + "/index.html";

function illustration(a: Row) {
  return `<div class="art" aria-hidden="true">
 <svg viewBox="0 0 440 340" fill="none">
 <defs>
 <linearGradient id="glass" x2="1" y2="1"><stop stop-color="#68eaff" stop-opacity=".8"/><stop offset=".45" stop-color="#1686ff" stop-opacity=".38"/><stop offset="1" stop-color="#345fff"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="#4f73ff"/><stop offset=".52" stop-color="#adffff"/><stop offset="1" stop-color="#4188ff"/></linearGradient>
 <rect id="plate" x="-100" y="-100" width="200" height="200" rx="28" fill="url(#glass)" stroke="url(#rim)" stroke-width="2" transform="scale(1 .56) rotate(45)"/>
 </defs>
 ${[1, 2, 3].map((i) => `<ellipse cx="220" cy="191" rx="${140 + 22 * i}" ry="${79 + 14 * i}" stroke="#73daff" opacity=".24"/>`).join("")}
 ${[234, 198, 162, 126].map((y, i) => `<use href="#plate" x="220" y="${y}" opacity="${0.42 + i * 0.19}"/>`).join("")}
 <path d="M90 126H24M350 126H416M220 269v50" stroke="#73daff" stroke-dasharray="4 5"/>
 <g fill="#abffff"><circle cx="24" cy="126" r="4"/><circle cx="416" cy="126" r="4"/><circle cx="220" cy="319" r="4"/></g>
 </svg>${icon(a.icon)}</div>`;
}
export function featurePage(a: Row, c: Catalog, template?: string) {
  const name = a.name;
  const core = primaryCore(a);
  const category = core ?? c.categories.find((k) => k.id === a.category_id);
  const list = sections(a, c);
  const count = list.reduce(
    (n, m) => n + m.groups.reduce((v, g) => v + g.items.length, 0),
    0,
  );
  const rows = list
    .map((m, i) => {
      const description = m.description;
      return `<details data-feature="${esc(m.slug)}" ${i === 0 ? "open" : ""}><summary><span>${String(i + 1).padStart(2, "0")}</span>${esc(m.name)}${icon("Plus")}</summary>
 <div class="scope"><p>${esc(description)}</p>
 ${m.groups.map((g) => `${m.groups.length > 1 || !g.items.length ? `<h3>${esc(g.name)}</h3>` : ""}${g.description ? `<p>${esc(g.description)}</p>` : ""}<ul>${g.items.map((f) => `<li>${icon("Check")}<div>${esc(f.name)}${f.description ? `<p>${esc(f.description)}</p>` : ""}</div></li>`).join("")}</ul>`).join("")}</div></details>`;
    })
    .join("");
  return page(
    name + " features",
    `<div class="module">
 <section class="banner"><div class="wrap">
 <div><a class="back" href="/software">${icon("ArrowLeft")} All business cores</a>
 <div class="label">TariON Core <span> / </span> ${core ? `<a href="${segmentLink(core)}">${esc(core.name)}</a>` : esc(category?.name)}</div>
 <h1>${esc(name)}</h1><p>${esc(a.description)}</p>${badge(a)}</div>${illustration(a)}
 </div></section>
 <section class="wrap feature-list"><div><div class="label">${list.length} groups · ${count} features</div>
 <h2>Module features</h2><p>${esc(a.benefits)}</p><button id="toggle">Expand all</button></div>
 <div>${rows}</div></section></div>`,
    moduleLink(a),
    a.description,
    template,
  );
}
import { primaryCore, segmentLink } from "./architecture.ts";
