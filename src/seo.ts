export const origin = new URL(
  process.env.TARION_SITE_URL || "https://tarionlab.com",
).origin;
export const coreRoot = "/products/core";
export const normalizePath = (path: string) =>
  path.replace(/\/index\.html$/, "/");
const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const coreDescriptions: Record<string, string> = {
  "/about":
    "Discover how TariON Core groups planned ERP modules for sales, finance, operations and service teams.",
  "/solutions":
    "Browse industry solutions for TariON Core and see suggested modules for construction, retail, logistics, professional services and more.",
  "/compare":
    "Compare the planned capabilities of TariON Core modules and see which modules are included in each business suite.",
  "/pricing":
    "Review planned TariON Core business suites and enterprise options. Contact sales for pricing and availability.",
  "/contact":
    "Contact the TariON Core team about business requirements, module selection, pricing or availability.",
  "/request-demo":
    "Request a TariON Core demo and tell the team which modules or business processes you would like to explore.",
};
export function metadata(path: string, title: string, description: string) {
  const start = "<!--page-meta--><title>" + escape(title) + "</title>";
  const end = "<!--end-page-meta-->";
  if (!path)
    return start + '<meta name="robots" content="noindex,nofollow">' + end;
  const canonical = origin + normalizePath(path);
  const image = origin + "/brand/apple-touch-icon.png";
  const pageType =
    path.endsWith("/about") || path === "/about/"
      ? "AboutPage"
      : path.includes("/contact") || path.endsWith("/request-demo")
        ? "ContactPage"
        : "WebPage";
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": origin + "/#organization",
      name: "TariON Lab",
      url: origin + "/",
      logo: image,
    },
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      name: "TariON Lab",
      url: origin + "/",
      publisher: { "@id": origin + "/#organization" },
    },
    {
      "@type": pageType,
      "@id": canonical + "#page",
      url: canonical,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": origin + "/#website" },
    },
  ];
  const social = {
    "og:type": "website",
    "og:site_name": "TariON Lab",
    "og:url": canonical,
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:image:alt": "TariON Lab",
    "twitter:card": "summary",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
  };
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replaceAll("<", "\\u003c");
  return (
    start +
    `<meta name="robots" content="index,follow,max-image-preview:large"><meta name="description" content="${escape(description)}"><link rel="canonical" href="${escape(canonical)}">` +
    Object.entries(social)
      .map(
        ([k, v]) =>
          `<meta ${k.startsWith("og:") ? "property" : "name"}="${k}" content="${escape(v)}">`,
      )
      .join("") +
    `<script type="application/ld+json">${ld}</script>` +
    end
  );
}
export function sitemap(paths: string[]) {
  const urls = [...new Set(paths.map(normalizePath))].sort();
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${escape(origin + path)}</loc></url>`).join("\n")}
</urlset>`;
}
export const robots = `User-agent: *
Allow: /
Disallow: /products/core/admin
Sitemap: ${origin}/sitemap.xml
`;
