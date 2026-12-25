import { sections, moduleLink } from "./feature-page.ts";
import {
  industries,
  publishedIndustries,
  editions,
  segmentLink,
  cores,
  primaryCore,
} from "./architecture.ts";
import { coreDirectory } from "./business.ts";
import {
  esc,
  icon,
  filter,
  statuses,
  tile,
  badge,
  embed,
  type Catalog,
} from "./view.ts";
function offerings(c: Catalog) {
  const sectors = [
    "Cable",
    "HardHat",
    "FileSignature",
    "Users",
    "ArrowLeftRight",
    "Store",
    "Factory",
    "Radio",
    "Building2",
    "Truck",
    "BriefcaseBusiness",
    "House",
    "Hotel",
    "ShoppingBag",
    "DraftingCompass",
  ];
  const packages = ["Box", "Boxes", "Factory", "Building2"];
  return `<section aria-labelledby="industry-solutions">
 <h2 class="offering" id="industry-solutions" tabindex="-1">Industry solutions</h2>
 <p>Choose your industry to see which modules could support your team’s daily work.</p>
 <div class="sector-list">${publishedIndustries(c)
   .map(
     (s) =>
       `<a href="${segmentLink(s)}">${icon(sectors[industries.findIndex((item) => item.slug === s.slug)] ?? "Building2")}${esc(s.name)}${icon("ArrowUpRight")}</a>`,
   )
   .join("")}</div>
 </section>
 <section aria-labelledby="product-editions">
 <h2 class="offering" id="product-editions" tabindex="-1">Product editions</h2>
 <p>Compare planned options for a single workflow, a team or an entire organization.</p>
 <div class="edition-list">${editions.map((s, i) => `<a href="${segmentLink(s)}"><span class="core-icon">${icon(packages[i])}</span><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p><span class="link">Explore edition ${icon("ArrowRight")}</span></a>`).join("")}</div>
 </section>
 <section class="demo-band"><div><h3>Request a demo</h3><p>Tell us which workflow you’d like to see. Demo availability is not yet confirmed.</p></div><a class="btn" href="/request-demo">Request a demo ${icon("ArrowRight")}</a></section>`;
}
export function businessModules(c: Catalog) {
  const cards = c.applications
    .map((a) => {
      const category =
        primaryCore(a) ?? c.categories.find((k) => k.id === a.category_id);
      const name = esc(a.name);
      const keywords = sections(a, c).flatMap((m) => [
        m.name,
        m.description,
        ...m.groups.flatMap((g) => [
          g.name,
          g.description,
          ...g.items.flatMap((f) => [f.name, f.description]),
        ]),
      ]);
      return `<article data-featured="${a.featured}" data-search="${esc([a.benefits, ...keywords].join(" ").toLowerCase())}"><div class="row">${tile(a)}${badge(a)}</div>
 <h3>${name}</h3><span class="category">${esc(category?.name)}</span><p>${esc(a.description)}</p>
 <a class="link" href="${moduleLink(a)}" aria-label="Explore ${name} features">Explore features ${icon("ArrowRight")}</a></article>`;
    })
    .join("");
  return embed(`<section id="catalog" class="wrap">${coreDirectory(c)}
 <h2 id="module-directory" tabindex="-1">Module directory</h2>
 <div class="bar"><label class="search">${icon("Search")}<input type="search" name="q" aria-label="Search modules and features" placeholder="Search modules or features…"></label>
 <div class="filters"><button name="featured" aria-pressed="false">${icon("Star")} Featured</button>${filter(
   "category",
   "All business cores",
   [
     ...new Set([
       ...cores.map((x) => x.name),
       ...c.applications
         .filter((a) => !primaryCore(a))
         .map(
           (a) => c.categories.find((k) => k.id === a.category_id)?.name || "",
         ),
     ]),
   ],
   "",
 )}${filter("status", "All statuses", statuses, "")}</div></div>
 <div class="row tools"><strong aria-live="polite"><b id="count">${c.applications.length}</b> Modules</strong></div>
 <div class="grid">${cards}</div><p id="empty" hidden>No matching modules. <button>Clear filters</button></p>
 <button id="more" hidden></button>
 ${offerings(c)}</section>`);
}
