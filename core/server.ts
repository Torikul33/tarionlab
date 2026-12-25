import { createHash } from "node:crypto";
import { globSync } from "node:fs";
import { coreRoot, coreDescriptions, sitemap, robots } from "../src/seo.ts";
import express from "express";
import helmet from "helmet";
import { resolve } from "node:path";
import { admin } from "./admin.ts";
import { catalog, migrate } from "./db.ts";
import { shell, page, SoftwareGrid, type Catalog, type Row } from "./view.ts";
import { businessModules } from "./modules.ts";
import { featurePage, sections } from "./feature-page.ts";
import {
  segments,
  segmentPage,
  primaryCore,
  publishedIndustries,
  segmentLink,
} from "./architecture.ts";
import { compare } from "./browse.ts";
import { detail } from "./detail.ts";
import { solutions, pricing } from "./packages.ts";
import { sales } from "./sales.ts";
await migrate();
export const app = express();
const core = express.Router();
const siteDir = process.env.TARION_BUILD_DIR || "../dist";
const corporatePaths = globSync("**/index.html", { cwd: siteDir })
  .map((file) => "/" + file.replaceAll("\\", "/"))
  .filter(
    (file) =>
      !file.startsWith(coreRoot + "/") || file === coreRoot + "/index.html",
  );
app.get("/robots.txt", (_, res) => res.type("text/plain").send(robots));
app.get("/sitemap.xml", async (_, res) => {
  const data = await catalog();
  res
    .type("application/xml")
    .send(
      sitemap([
        ...corporatePaths,
        ...Object.keys(coreDescriptions).map((p) => coreRoot + p),
        ...segments(data).map((s) => coreRoot + segmentLink(s)),
        ...data.applications.map(
          (a) => coreRoot + "/modules/" + encodeURIComponent(a.slug) + "/",
        ),
      ]),
    );
});
core.use((req, res, next) => {
  if (
    (req.method !== "GET" && req.method !== "HEAD") ||
    req.path.startsWith("/admin") ||
    req.path.endsWith(".json")
  )
    res.set("X-Robots-Tag", "noindex, nofollow");
  next();
});
app.use("/products/core", core);
app.use(express.static(siteDir));
const scripts = Array.from(
  shell().matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),
  (m) =>
    "'sha256-" +
    createHash("sha256")
      .update(m[1].replaceAll("\r\n", "\n"))
      .digest("base64") +
    "'",
);
core.use(
  helmet({
    referrerPolicy: { policy: "same-origin" },
    contentSecurityPolicy: {
      directives: {
        upgradeInsecureRequests: null,
        scriptSrc: ["'self'", ...scripts],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      },
    },
  }),
);
core.use("/admin", admin);
core.use(express.static("public"));
core.get("/font.woff2", (_, res) =>
  res.sendFile(
    resolve(
      "node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
    ),
  ),
);
core.use(sales);
core.get("/module-index.json", async (_, res) => {
  const data = await catalog();
  res.set("Cache-Control", "no-store").json(
    data.applications.map((a) => ({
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
    })),
  );
});
core.get("/discovery.json", async (_, res) => {
  const data = await catalog();
  res.set("Cache-Control", "no-store").json(
    segments(data).map((s) => ({
      name: s.name,
      slug: s.slug,
      type: s.layer,
      description: s.description,
    })),
  );
});
core.get(
  ["/modules/:slug", "/modules/:slug/index.html"],
  async (req, res, next) => {
    const data = await catalog();
    const segment = segments(data).find((x) => x.slug === req.params.slug);
    if (segment) return res.send(segmentPage(segment, data));
    const a = data.applications.find((x) => x.slug === req.params.slug);
    if (!a) return next();
    res.send(featurePage(a, data));
  },
);
core.get("/media/:asset", async (req, res) => {
  const c = await catalog();
  if (
    [...c.media, ...c.applications].some((a) => a.asset === req.params.asset) &&
    /^[a-f0-9-]+\.webp$/.test(req.params.asset)
  )
    res.sendFile(resolve("uploads", req.params.asset));
  else res.sendStatus(404);
});
core.get(["/", "/index.html", "/software"], async (req, res) => {
  if (req.path === "/software")
    return res.redirect("/products/core/index.html#business-modules");
  const data = await catalog();
  res.send(
    shell().replace(/<!--core:start-->[\s\S]*?<!--core:end-->/, () =>
      businessModules(data),
    ),
  );
});
core.get(
  ["/software/:slug", "/software/:slug/features"],
  async (req, res, next) => {
    const c = await catalog(),
      a = c.applications.find((x) => x.slug === req.params.slug);
    if (!a) return next();
    res.send(detail(a, c, req.path.split("/").filter(Boolean).length === 3));
  },
);
core.get(
  ["/solutions", "/solutions/:slug", "/pricing", "/about", "/compare"],
  async (req, res, next) => {
    const c = await catalog(),
      a = c.industries.find((x) => x.slug === req.params.slug);
    if (req.params.slug && !a) return next();
    const path = req.path.split("/")[1];
    const body =
      path === "solutions"
        ? solutions(c, a)
        : path === "pricing"
          ? pricing(c)
          : path === "compare"
            ? compare(c, req.query as Record<string, string>)
            : '<h1>About TariON Core</h1><p>TariON Core is a modular ERP product. Start with a single workflow, such as managing invoices, or explore how teams could connect sales, operations and finance through its business modules.</p><a class="btn" href="/software">Explore modules</a>';
    res.send(
      page(
        a
          ? a.name + " solution overview"
          : path[0].toUpperCase() + path.slice(1),
        `<section class="wrap content">${body}</section>`,
        a
          ? segmentLink(publishedIndustries(c)[c.industries.indexOf(a)])
          : "/" + path,
        a?.description,
      ),
    );
  },
);
core.use((_, res) => {
  res
    .set("X-Robots-Tag", "noindex")
    .status(404)
    .send(
      page(
        "Page missing",
        '<section class="wrap content"><h1>Page unavailable</h1><a href="/software">Browse modules</a></section>',
      ),
    );
});
const errors: express.ErrorRequestHandler = (err, req, res, next) => {
  res
    .status(err.status === 413 ? 413 : 500)
    .send(
      "Unable to process request. Please check the input or try again later.",
    );
};
core.use(errors);
if (import.meta.main)
  app.listen(Number(process.env.PORT || 8137), "127.0.0.1", () =>
    console.log("TariON Lab and Core running on loopback"),
  );
