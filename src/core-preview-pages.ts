import { compare } from "../core/browse.ts";
import { detail } from "../core/detail.ts";
import { coreAbout, pricing, solutions } from "../core/packages.ts";
import { salesForm } from "../core/sales-view.ts";
import { page } from "../core/view.ts";
import { staticPreview } from "../pages/preview.ts";
import { searchCatalog } from "./search-catalog.ts";
import { render } from "./site.ts";

export function corePreviewPages(base: string, arabicDraft: boolean) {
  const data = searchCatalog();
  const template = render("products/core", arabicDraft);
  const root = base.replace(/\/$/, "") + "/products/core";
  const entries = [
    { path: "/compare", title: "Compare", body: compare(data, {}) },
    { path: "/pricing", title: "Pricing", body: pricing(data) },
    { path: "/about", title: "About", body: coreAbout },
    { path: "/solutions", title: "Solutions", body: solutions(data) },
    ...data.industries.map((industry) => ({
      path: "/solutions/" + industry.slug,
      title: industry.name + " solution overview",
      body: solutions(data, industry),
    })),
  ].map(({ path, title, body }) => ({
    path: "products/core" + path,
    html: staticPreview(
      page(title, `<section class="wrap content">${body}</section>`, path, undefined, template),
      path,
      data,
      root,
    ),
  }));
  for (const [path, title] of [
    ["/contact", "Contact sales"],
    ["/request-demo", "Request a demo"],
  ]) {
    entries.push({
      path: "products/core" + path,
      html: staticPreview(page(title, salesForm(title, data), path, undefined, template), path, data, root),
    });
  }
  for (const app of data.applications) {
    for (const features of [false, true]) {
      entries.push({
        path: "products/core/software/" + app.slug + (features ? "/features" : ""),
        html: detail(app, data, features, template),
      });
    }
  }
  return entries;
}
