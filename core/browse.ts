import {
  esc,
  filter,
  publicStatus,
  url,
  SoftwareGrid,
  type Catalog,
  type Row,
} from "./view.ts";
export function search(c: Catalog, q: Record<string, string>) {
  const term = String(q.q || "")
    .trim()
    .toLowerCase();
  const match = (a: Row) =>
    [a.name, a.description].join(" ").toLowerCase().includes(term);
  const groups = new Set(c.features.filter(match).map((f) => f.group_id));
  const modules = new Set(
    c.feature_groups
      .filter((g) => groups.has(g.id) || match(g))
      .map((g) => g.module_id),
  );
  const apps = new Set(
    c.modules
      .filter((m) => modules.has(m.id) || match(m))
      .map((m) => m.application_id),
  );
  return c.applications.filter(
    (a) =>
      (!term || match(a) || apps.has(a.id)) &&
      (!q.featured || a.featured) &&
      (!q.status || a.status === q.status || (q.status === "Coming Soon" && publicStatus(a.status) === q.status)) &&
      (!q.category ||
        c.categories.some(
          (k) => k.id === a.category_id && k.name === q.category,
        )),
  );
}
export function compare(c: Catalog, q: Record<string, string>) {
  const options = [...c.applications, ...c.suites];
  const cols = ["a", "b", "c"].map((key, i) => {
    if (key === "c" && q.c === "") {
      return `<article><label>Optional third choice<select name="c"><option value="">Choose a module or suite</option>${options.map((x) => `<option value="${esc(x.slug)}">${esc(x.name)}</option>`).join("")}</select></label></article>`;
    }
    const a = options.find((x) => x.slug === q[key]) ?? options[i];
    if (!a) return "";
    const items = c.suites.includes(a)
      ? c.applications.filter((x) =>
          c.suite_applications.some(
            (l) => l.suite_id === a.id && l.application_id === x.id,
          ),
        )
      : c.modules.filter((m) => m.application_id === a.id);
    return `<article><select name="${key}" aria-label="Choice ${i + 1}">${options.map((x) => `<option value="${x.slug}" ${x === a ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select><h3>${esc(a.name)}</h3><p>${esc(publicStatus(a.status))} · ${items.length} ${c.suites.includes(a) ? "modules" : "capabilities"}</p>${items.map((m) => `<div>${esc(m.name)}</div>`).join("")}<a class="link" href="${c.suites.includes(a) ? "/pricing" : url(a)}">View details</a></article>`;
  });
  return `<h1>Compare modules and suites</h1><form><div class="trio">${cols.join("")}</div><button class="btn">Compare selections</button></form>`;
}
