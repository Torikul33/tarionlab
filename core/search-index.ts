import { primaryCore, segments } from "./architecture.ts";
import { sections } from "./feature-page.ts";
import type { Catalog } from "./view.ts";

export function moduleIndex(data: Catalog) {
  return data.applications.map((a) => ({
    name: a.name,
    slug: a.slug,
    topics: data.modules
      .filter((m) => m.application_id === a.id)
      .map((m) => m.name)
      .join(" "),
    description: a.description,
    status: a.status,
    core: primaryCore(a)?.name,
    features: sections(a, data).map((m) => ({
      name: m.name,
      slug: m.slug,
      description: m.description,
      terms: m.groups
        .flatMap((g) => [g.name, ...g.items.map((f) => f.name)])
        .join(" "),
    })),
  }));
}

export function discoveryIndex(data: Catalog) {
  return segments(data).map((s) => ({
    name: s.name,
    slug: s.slug,
    type: s.layer,
    description: s.description,
  }));
}
