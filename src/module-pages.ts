import { execFileSync } from "node:child_process";
import { featurePage } from "../core/feature-page.ts";
import type { Catalog } from "../core/view.ts";
import { render } from "./site.ts";
import { segments, segmentPage } from "../core/architecture.ts";
export function modulePages() {
  const template = render("products/core");
  const data: Catalog = JSON.parse(
    execFileSync(process.execPath, ["snapshot.ts", "--data"], {
      cwd: "core",
      encoding: "utf8",
      maxBuffer: 16000000,
    }),
  );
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
