import { featurePage } from "../core/feature-page.ts";
import { render } from "./site.ts";
import { segments, segmentPage } from "../core/architecture.ts";
import { searchCatalog } from "./search-catalog.ts";
export function modulePages(arabicDraft = process.env.TARION_ARABIC_DRAFT === "1") {
  const template = render("products/core", arabicDraft);
  const data = searchCatalog();
  return data.applications
    .map((a) => ({
      path: "products/core/modules/" + encodeURIComponent(a.slug),
      html: featurePage(a, data, template),
    }))
    .concat(
      segments(data).map((s) => ({
        path: "products/core/modules/" + s.slug,
        html: segmentPage(s, data, template),
      })),
    );
}
