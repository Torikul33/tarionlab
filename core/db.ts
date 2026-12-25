import { benefits } from "./benefits.ts";
import { DatabaseSync } from "node:sqlite";
import pg from "pg";
import { categories, products } from "./seed.ts";
import { capabilityCopy } from "./capability-copy.ts";
import { suites } from "./packages.ts";
import { industries } from "./architecture.ts";
import type { Catalog, Row } from "./view.ts";

export const refs: Record<string, Record<string, string>> = {
  categories: {},
  applications: { category_id: "categories" },
  modules: { application_id: "applications" },
  feature_groups: { module_id: "modules" },
  features: { group_id: "feature_groups" },
  integrations: { application_id: "applications", target_id: "applications" },
  suites: {},
  suite_applications: { suite_id: "suites", application_id: "applications" },
  industries: {},
  industry_applications: {
    industry_id: "industries",
    application_id: "applications",
  },
  pricing_plans: {},
  media: { application_id: "applications" },
  releases: { application_id: "applications" },
};
export const tables = Object.keys(refs);
const postgres = process.env.CORE_DATABASE_URL;
const pool = postgres ? new pg.Pool({ connectionString: postgres }) : null;
const sqlite = pool
  ? null
  : new DatabaseSync(process.env.CORE_FILE || "catalog.sqlite");
type Value = string | number;
type Query = (sql: string, args?: Value[]) => Promise<Row[]>;
export const query: Query = async (sql, args = []) => {
  if (pool) return (await pool.query(sql, args)).rows;
  const stmt = sqlite!.prepare(sql.replace(/\$\d+/g, "?"));
  return stmt.all(...args) as unknown as Row[];
};
export const fields = [
  "name",
  "slug",
  "description",
  "icon",
  "status",
  "sort_order",
  "visible",
  "version",
  "featured",
  "asset",
];
export async function save(
  run: Query,
  t: string,
  id: string,
  data: Record<string, Value>,
  edit = false,
) {
  if (!tables.includes(t)) throw Error("Table");
  const keys = [
    ...fields,
    ...(t === "applications" ? ["benefits"] : []),
    ...Object.keys(refs[t]),
  ];
  const values = keys.map(
    (k) =>
      data[k] ??
      (
        { visible: 1, featured: 0, sort_order: 0, status: "Planned" } as Record<
          string,
          Value
        >
      )[k] ??
      "",
  );
  const placeholders = keys.map((_, i) => "$" + (i + 1));
  if (edit)
    await run(
      `UPDATE software_${t} SET ${keys.map((k, i) => k + "=" + placeholders[i])},updated_at=CURRENT_TIMESTAMP WHERE id=$${keys.length + 1}`,
      [...values, id],
    );
  else
    await run(
      `INSERT INTO software_${t} (${keys},id) VALUES (${placeholders},$${keys.length + 1})`,
      [...values, id],
    );
}
async function seed(run: Query) {
  let order = 0;
  const add = (
    t: string,
    id: string,
    name: string,
    attrs: Record<string, Value> = {},
  ) => save(run, t, id, { slug: id, name, sort_order: ++order, ...attrs });
  for (const [id, name] of Object.entries(categories))
    await add("categories", id, name);
  for (const [i, p] of products.entries())
    await add("applications", p.slug, moduleName(p.slug, p.name), {
      category_id: p.category,
      icon: p.icon,
      description: p.description,
      benefits: benefits[p.slug],
      featured: Number(i < 4),
    });
  for (const p of products) {
    const application_id = p.slug;
    for (const [i, m] of p.modules.entries()) {
      const module_id = p.slug + "-" + i,
        group_id = module_id + "-group";
      const [first, last] = m.features;
      await add("modules", module_id, m.name, {
        application_id,
        description: capabilityCopy(p.slug, i),
      });
      await add("feature_groups", group_id, first + " & " + last, {
        module_id,
      });
      for (const [j, name] of m.features.entries())
        await add("features", module_id + "-" + j, name, { group_id });
    }
    for (const target_id of p.links)
      await add(
        "integrations",
        p.slug + "-" + target_id,
        p.name + " → " + target_id,
        { application_id, target_id },
      );
    if (p.category === "industry") {
      await add("industries", p.slug, p.name, { description: p.description });
      for (const id of [p.slug, ...p.links])
        await add(
          "industry_applications",
          p.slug + "-" + id,
          p.name + " / " + id,
          { industry_id: p.slug, application_id: id },
        );
    }
  }
  for (const [name, key] of suites) {
    const suite_id = name.toLowerCase() + "-suite";
    await add("suites", suite_id, name + " Suite", {
      description:
        key === "all"
          ? "Select an approved combination from these candidates."
          : "Planned package for " + name.toLowerCase() + " teams.",
    });
    for (const p of products.filter((p) => key === "all" || p.category === key))
      await add(
        "suite_applications",
        suite_id + "-" + p.slug,
        name + " / " + p.name,
        { suite_id, application_id: p.slug },
      );
  }
}
const revisedModules = [
  ["flow", "Flow", "Automate recurring tasks and approval handoffs."],
  ["mail", "Mail", "Organize business correspondence and shared inboxes."],
  [
    "monitor",
    "Monitor",
    "Track infrastructure health and coordinate incident response.",
  ],
  ["ai", "NEXA AI", "Plan assisted drafting and analysis with human review."],
];
function moduleName(id: string, name: string) {
  return revisedModules.some(([key]) => id === key) ? name : "TariON " + name;
}
async function alignCatalog(run: Query) {
  // Match only the original labels and copy. Preserve administrator overrides.
  for (const [id, old, description] of revisedModules) {
    const product = products.find((p) => p.slug === id)!;
    await run(
      "UPDATE software_applications SET name=$1,updated_at=CURRENT_TIMESTAMP WHERE id=$2 AND name=$3",
      [product.name, id, id === "ai" ? old : "TariON " + old],
    );
    await run(
      "UPDATE software_applications SET description=$1,updated_at=CURRENT_TIMESTAMP WHERE id=$2 AND description=$3",
      [product.description, id, description],
    );
    await run(
      "UPDATE software_integrations SET name=$1 || ' → ' || target_id WHERE application_id=$2 AND name=($3 || ' → ' || target_id)",
      [product.name, id, old],
    );
    await run(
      "UPDATE software_suite_applications SET name=$1 WHERE application_id=$2 AND name=$3",
      ["Enterprise / " + product.name, id, "Enterprise / " + old],
    );
  }
  const existing = await run("SELECT id,slug FROM software_industries");
  for (const [i, item] of industries.entries()) {
    const slug = item.slug.slice(5);
    const id = slug === "real-estate" ? "property" : slug;
    if (existing.some((x) => x.id === id || x.slug === id)) {
      const legacy = products.find(
        (p) => p.category === "industry" && p.slug === id,
      );
      if (legacy)
        await run(
          "UPDATE software_industries SET name=$1,description=$2,sort_order=$3 WHERE id=$4 AND name=$5 AND description=$6",
          [item.name, item.description, i, id, legacy.name, legacy.description],
        );
      continue;
    }
    await save(run, "industries", id, {
      name: item.name,
      description: item.description,
      slug: id,
      sort_order: i,
    });
    for (const application_id of item.ids) {
      const link = id + "-" + application_id;
      await save(run, "industry_applications", link, {
        slug: link,
        name: item.name + " / " + application_id,
        industry_id: id,
        application_id,
      });
    }
  }
}
export async function migrate() {
  const client = await pool?.connect();
  const run: Query = client
    ? async (s, a) => (await client.query(s, a)).rows
    : query;
  try {
    await run("BEGIN");
    if (client) await run("SELECT pg_advisory_xact_lock(3489932)");
    await run(
      "CREATE TABLE IF NOT EXISTS core_migrations(version INTEGER PRIMARY KEY)",
    );
    if (!(await run("SELECT * FROM core_migrations WHERE version=1")).length) {
      for (const t of tables) {
        const fk = Object.entries(refs[t])
          .map(
            ([k, parent]) =>
              `, ${k} TEXT NOT NULL REFERENCES software_${parent}(id)`,
          )
          .join("");
        await run(
          `CREATE TABLE software_${t}(id TEXT PRIMARY KEY,name TEXT NOT NULL,slug TEXT NOT NULL UNIQUE,description TEXT,icon TEXT,status TEXT,sort_order INTEGER,visible INTEGER,featured INTEGER,version TEXT,asset TEXT,benefits TEXT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP${fk})`,
        );
        await run(
          `CREATE INDEX ${t}_published ON software_${t}(visible,sort_order)`,
        );
        for (const k of Object.keys(refs[t]))
          await run(`CREATE INDEX ${t}_${k} ON software_${t}(${k})`);
      }
      await run(
        "CREATE TABLE core_inquiries(id TEXT PRIMARY KEY,kind TEXT,name TEXT,email TEXT,product TEXT,message TEXT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)",
      );
      await seed(run);
      await run("INSERT INTO core_migrations VALUES(1)");
    }
    if (!(await run("SELECT * FROM core_migrations WHERE version=2")).length) {
      await run(
        "UPDATE software_applications SET name='NEXA AI', updated_at=CURRENT_TIMESTAMP WHERE id='ai' AND name='TariON AI'",
      );
      await run(
        "UPDATE software_integrations SET name='NEXA AI → ' || target_id WHERE application_id='ai' AND name=('AI → ' || target_id)",
      );
      await run(
        "UPDATE software_suite_applications SET name='Enterprise / NEXA AI' WHERE application_id='ai' AND name='Enterprise / AI'",
      );
      await run("INSERT INTO core_migrations VALUES(2)");
    }
    if (!(await run("SELECT * FROM core_migrations WHERE version=3")).length) {
      await alignCatalog(run);
      await run("INSERT INTO core_migrations VALUES(3)");
    }
    if (!(await run("SELECT * FROM core_migrations WHERE version=4")).length) {
      for (const p of products)
        for (const [i, m] of p.modules.entries()) {
          const [first, last] = m.features;
          await run(
            "UPDATE software_modules SET description=$1,updated_at=CURRENT_TIMESTAMP WHERE id=$2 AND name=$3 AND description=$4",
            [
              capabilityCopy(p.slug, i),
              p.slug + "-" + i,
              m.name,
              `Review ${first.toLowerCase()} and ${last.toLowerCase()} together.`,
            ],
          );
        }
      await run("INSERT INTO core_migrations VALUES(4)");
    }
    await run("COMMIT");
  } catch (e) {
    await run("ROLLBACK");
    throw e;
  } finally {
    client?.release();
  }
}
export async function catalog(admin = false) {
  const c: Catalog = {};
  for (const t of tables) {
    const rows = await query(
      `SELECT * FROM software_${t} ${admin ? "" : "WHERE visible=1"} ORDER BY sort_order,name`,
    );
    c[t] = admin
      ? rows
      : rows.filter((row) =>
          Object.entries(refs[t]).every(([k, parent]) =>
            c[parent].some((p) => p.id === row[k as keyof Row]),
          ),
        );
  }
  // The Core shell already supplies the brand. Keep full names in the admin editor.
  if (!admin)
    for (const app of c.applications)
      app.name = app.name.replace(/^TariON /, "");
  return c;
}
