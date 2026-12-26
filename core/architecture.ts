import {
  esc,
  icon,
  page,
  publicSuiteDescription,

  badge,
  type Catalog,
  type Row,
} from "./view.ts";

import { corePage, moduleTile } from "./business.ts";
type Segment = {
  name: string;
  description: string;
  ids: string[];
  layer: string;
  slug: string;
};
const layer = (layer: string, prefix: string, rows: string[][]): Segment[] =>
  rows.map(([name, description, ids]) => ({
    name,
    description,
    ids: ids.split(" "),
    layer,
    slug: prefix + "-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  }));

export const foundation = layer("Shared Platform Foundation", "shared", [
  [
    "Identity & Security",
    "Define who can sign in and what each role can access across company boundaries.",
    "people creator",
  ],
  [
    "Workflow Engine",
    "Route approvals, assign tasks and handle delays across teams.",
    "flow creator",
  ],
  [
    "AI & Analytics",
    "Combine reports with assisted analysis and human review.",
    "ai analytics",
  ],
  [
    "Master Data",
    "Keep customer, supplier and item records consistent across departments.",
    "crm procurement inventory",
  ],
  [
    "API Integration",
    "Map fields between systems and track data exchanges.",
    "integrate flow",
  ],
  [
    "Documents & Forms",
    "Capture structured requests and keep supporting documents together.",
    "docs creator contracts",
  ],
  [
    "Notifications",
    "Deliver reminders and alerts when work changes hands.",
    "mail calendar flow",
  ],
  [
    "Audit & Compliance",
    "Trace changes, approvals and exceptions back to their source records.",
    "flow contracts books",
  ],
  [
    "System Configuration",
    "Set up business rules, fields and connections for each organization.",
    "creator integrate",
  ],
]);
export const cores = layer("Business Core", "core", [
  [
    "Finance",
    "Track cash flow, manage billing and reconcile expenses.",
    "books invoice expense",
  ],
  [
    "Sales & CRM",
    "Follow prospects from first contact to a confirmed order.",
    "crm sales campaigns commerce",
  ],
  [
    "Procurement",
    "Compare supplier offers and track purchase orders through receipt.",
    "procurement",
  ],
  [
    "Inventory",
    "Plan replenishment and trace stock movements across warehouses.",
    "inventory",
  ],
  [
    "Human Capital",
    "Coordinate recruiting, employee records, attendance and pay.",
    "people recruit attendance payroll",
  ],
  [
    "Projects",
    "Plan tasks, assign resources and track delivery against budget.",
    "projects",
  ],
  [
    "Contracts",
    "Review agreements, track obligations and prepare for renewals.",
    "contracts",
  ],
  [
    "Services",
    "Coordinate customer requests, field visits and service monitoring.",
    "desk field monitor connect",
  ],
  [
    "Manufacturing",
    "Connect production planning with material usage and output.",
    "manufacturing",
  ],
  [
    "Assets & Facilities",
    "Track equipment, property and maintenance responsibilities.",
    "assets property",
  ],
  [
    "Logistics",
    "Coordinate shipments, routes and proof of delivery.",
    "logistics",
  ],
  [
    "Administration",
    "Organize internal communication, records, approvals and reporting.",
    "mail calendar docs flow analytics ai creator integrate",
  ],
]);
export const industries = layer("Industry solution", "pack", [
  [
    "IT & Integration",
    "Coordinate deployments, infrastructure monitoring and incident response.",
    "projects integrate monitor desk",
  ],
  [
    "Construction",
    "Track site budgets, purchases and subcontractor commitments.",
    "projects procurement contracts inventory",
  ],
  [
    "Contracting",
    "Plan jobs from a signed contract through milestone billing.",
    "contracts projects people invoice",
  ],
  [
    "Manpower",
    "Schedule staff, record attendance and prepare payroll.",
    "people attendance payroll contracts",
  ],
  [
    "Trading",
    "Coordinate supplier orders, stock availability and customer sales.",
    "procurement inventory sales books",
  ],
  [
    "Retail",
    "Match customer orders with store stock and invoicing.",
    "commerce sales inventory invoice",
  ],
  [
    "Manufacturing",
    "Plan production around material availability and supplier lead times.",
    "manufacturing inventory procurement books",
  ],
  [
    "Internet & Telecom",
    "Follow service activation, network performance and customer incidents.",
    "connect monitor desk field",
  ],
  [
    "Facilities",
    "Assign maintenance work across properties and equipment.",
    "assets property field desk",
  ],
  [
    "Logistics",
    "Connect warehouse dispatch to delivery and invoicing.",
    "logistics inventory field invoice",
  ],
  [
    "Professional Services",
    "Turn client commitments into scheduled work and billable time.",
    "crm projects contracts invoice",
  ],
  [
    "Real Estate",
    "Track prospects, lease terms and rental payments.",
    "property crm contracts invoice",
  ],
  [
    "Hospitality",
    "Coordinate guest service, team schedules and facility upkeep.",
    "desk attendance assets procurement",
  ],
  [
    "E-Commerce",
    "Connect storefront orders with stock, delivery and support.",
    "commerce inventory logistics desk",
  ],
  [
    "Engineering",
    "Coordinate technical documents, project resources and equipment.",
    "projects docs assets procurement",
  ],
]);
export const editions = layer("Product edition", "edition", [
  [
    "Standalone Module",
    "Choose a single business module for one workflow.",
    "*",
  ],
  [
    "Business Suite",
    "Group modules for teams that share a business process.",
    "*",
  ],
  [
    "Industry Edition",
    "Select a proposed industry configuration and review its modules.",
    "*",
  ],
  [
    "Enterprise Edition",
    "Plan an approved combination of modules for multiple business units.",
    "*",
  ],
]);
export function publishedIndustries(c: Catalog): Segment[] {
  return c.industries.map((row) => ({
    name: row.name,
    description: row.description,
    layer: "Industry solution",
    slug: "pack-" + (row.id === "property" ? "real-estate" : row.slug),
    ids: c.industry_applications
      .filter((link) => link.industry_id === row.id)
      .map((link) => link.application_id),
  }));
}
export const segments = (c: Catalog) => [
  ...cores,
  ...publishedIndustries(c),
  ...editions,
];
export const primaryCore = (a: Row) => cores.find((s) => s.ids.includes(a.id));
export const segmentLink = (s: Segment) => "/modules/" + s.slug + "/index.html";
function links(items: Segment[]) {
  return `<div class="segments">${items.map((s) => `<a href="${segmentLink(s)}">${esc(s.name)}${icon("ArrowUpRight")}</a>`).join("")}</div>`;
}
export function segmentPage(s: Segment, c: Catalog, template?: string) {
  if (cores.includes(s)) return corePage(s, c, template);
  const apps = c.applications.filter(
    (a) => s.ids.includes("*") || s.ids.includes(a.id),
  );
  const options =
    s === editions[2]
      ? publishedIndustries(c)
      : s === editions[3]
        ? cores
        : null;
  const heading =
    s === editions[2]
      ? "Industry solutions"
      : s === editions[3]
        ? "Choose business cores for each team"
        : s === editions[1]
          ? "Departmental suites"
          : s === editions[0]
            ? "Choose one module"
            : "Proposed modules";
  const suites =
    s === editions[1]
      ? c.suites
          .filter((suite) => suite.id !== "enterprise-suite")
          .map((suite) => {
            const members = c.applications.filter((app) =>
              c.suite_applications.some(
                (l) => l.suite_id === suite.id && l.application_id === app.id,
              ),
            );
            return `<article><h3>${esc(suite.name)}</h3><p>${esc(publicSuiteDescription(suite.description))}</p>${members.map((m) => `<a class="link" href="/modules/${encodeURIComponent(m.slug)}/index.html">${esc(m.name)} →</a>`).join("")}</article>`;
          })
          .join("")
      : null;
  const cards = apps
    .map(
      (a) =>
        `<article><div class="row">${moduleTile(a)}${badge(a)}</div><h3>${esc(a.name)}</h3><p>${esc(a.description)}</p><a class="link" href="/modules/${encodeURIComponent(a.slug)}/index.html">Explore features ${icon("ArrowRight")}</a></article>`,
    )
    .join("");
  return page(
    s.layer === "Industry solution" ? s.name + " industry solution" : s.name,
    `<div class="module"><section class="banner segment-head"><div class="wrap"><div><a class="back" href="/software">${icon("ArrowLeft")} Business cores</a><div class="label">${esc(s.layer)}</div><h1>${esc(s.name)}</h1><p>${esc(s.description)}</p></div></div></section>
 <section class="wrap grouping"><h2>${heading}</h2>${options ? links(options) : `<div class="grid">${(suites ?? cards) || "<p>No published modules yet.</p>"}</div>`}</section></div>`,
    segmentLink(s),
    s.description,
    template,
  );
}
