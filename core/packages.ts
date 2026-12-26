import { esc, url, SoftwareGrid, publicSuiteDescription, type Row, type Catalog } from "./view.ts";
export const suites = [
  ["Finance", "finance"],
  ["Sales", "sales"],
  ["People", "people"],
  ["Operations", "operations"],
  ["Service", "service"],
  ["Enterprise", "all"],
];
export function SuiteCard(a: Row, c: Catalog) {
  const apps = c.applications.filter((x) =>
    c.suite_applications.some(
      (l) => l.application_id === x.id && l.suite_id === a.id,
    ),
  );
  return `<article><h3>${esc(a.name)}</h3><p>${esc(publicSuiteDescription(a.description))}</p>${apps.map((x) => `<a href="${url(x)}">${esc(x.name)}</a>`).join("")}<a class="link" href="/compare?a=${a.slug}">Compare →</a></article>`;
}
export const IndustrySolutionCard = (a: Row) =>
  `<article><h3>${esc(a.name)}</h3><p>${esc(a.description)}</p><a class="link" href="/solutions/${a.slug}">Explore solution →</a></article>`;
export const solutions = (c: Catalog, a?: Row) =>
  a
    ? `<h1>${esc(a.name)}</h1><p>${esc(a.description)}</p>${SoftwareGrid(
        c.applications.filter((x) =>
          c.industry_applications.some(
            (l) => l.industry_id === a.id && l.application_id === x.id,
          ),
        ),
        c,
      )}`
    : `<h1>Industry solutions</h1><div class="trio">${c.industries.map(IndustrySolutionCard).join("")}</div>`;
export const pricing = (
  c: Catalog,
) => `<h1>Pricing and packages</h1><p>Business suites are coming soon. A module can support more than one team, so suite membership can differ from the business core directory. Contact sales to confirm availability and pricing.</p><a class="link" href="/software">Business modules →</a><a class="link" href="/solutions">Industry solutions →</a>
 <h2>Business suites</h2><div class="trio">${c.suites.map((s) => SuiteCard(s, c)).join("")}</div>
 ${c.pricing_plans.map((p) => `<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>`).join("")}<a class="btn" href="/contact">Contact sales</a>`;
export const coreAbout = '<h1>About TariON Core</h1><p>TariON Core is a modular ERP product. Start with a single workflow, such as managing invoices, or explore how teams could connect sales, operations and finance through its business modules.</p><a class="btn" href="/software">Explore modules</a>';
export interface LauncherContext {
  customerId: string;
  applications: {
    slug: string;
    entitled: boolean;
    permissions: string[];
    favorite: boolean;
    lastAccessed?: string;
    subscriptionStatus: string;
  }[];
}
