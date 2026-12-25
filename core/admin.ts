import express from "express";
import { rateLimit } from "express-rate-limit";
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { catalog, query, save, tables, refs, fields } from "./db.ts";
import { esc, page, statuses } from "./view.ts";
export const admin = express.Router();
admin.use(
  rateLimit({ windowMs: 60000, limit: 15, skipSuccessfulRequests: true }),
);
admin.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  const [user, ...parts] = Buffer.from(
    req.headers.authorization?.match(/^Basic (.+)$/)?.[1] || "",
    "base64",
  )
    .toString()
    .split(":");
  const role = user === "admin" ? "ADMIN" : user === "editor" ? "EDITOR" : "";
  const [salt, hash] = (process.env["CORE_" + role + "_HASH"] || "").split(".");
  if (
    !role ||
    !salt ||
    !hash ||
    hash.length !== 128 ||
    !timingSafeEqual(
      scryptSync(parts.join(":"), salt, 64),
      Buffer.from(hash, "hex"),
    )
  ) {
    res.set("WWW-Authenticate", 'Basic realm="Core catalog"').sendStatus(401);
    return;
  }
  res.locals.owner = role === "ADMIN";
  if (
    req.method === "POST" &&
    req.headers.origin !==
      (process.env.CORE_ORIGIN || req.protocol + "://" + req.get("host"))
  ) {
    res.sendStatus(403);
    return;
  }
  next();
});
admin.get("/", async (req, res) => {
  const c = await catalog(true);
  const t = String(req.query.table || "applications");
  if (!tables.includes(t)) {
    res.sendStatus(404);
    return;
  }
  const current = c[t].find((x) => x.id === req.query.id);
  const value = (k: string) =>
    current?.[k as keyof typeof current] ?? (k === "sort_order" ? 0 : "");
  const controls = [
    ...fields,
    ...(t === "applications" ? ["benefits"] : []),
    ...Object.keys(refs[t]),
  ]
    .map((k) => {
      const v = value(k),
        parent = refs[t][k];
      if (k === "asset")
        return ["applications", "media"].includes(t)
          ? '<label>Icon or screenshot<input type="file" accept="image/png,image/jpeg,image/webp" id="upload"><input type="hidden" name="uploadData"></label>'
          : "";
      const opts = parent
        ? c[parent]
        : k === "status"
          ? statuses.map((name) => ({ id: name, name }))
          : [];
      const control = opts.length
        ? `<select name="${k}">${opts.map((o) => `<option value="${o.id}" ${v === o.id ? "selected" : ""}>${esc(o.name)}</option>`).join("")}</select>`
        : ["visible", "featured"].includes(k)
          ? `<input type="checkbox" name="${k}" ${v ? "checked" : ""}>`
          : k === "description"
            ? `<textarea name="description">${esc(v)}</textarea>`
            : `<input name="${k}" value="${esc(v)}" ${["name", "slug"].includes(k) ? "required" : ""}>`;
      return `<label>${k} ${control}</label>`;
    })
    .join("");
  const inbox = res.locals.owner
    ? `<details><summary>Sales inquiries</summary>${(await query("SELECT * FROM core_inquiries ORDER BY created_at DESC")).map((r) => `<p>${Object.values(r).map(esc).join(" · ")}</p>`).join("")}</details>`
    : "";
  res.send(
    page(
      "Catalog administration",
      `<section class="wrap content">${inbox}<div class="filters">${tables.map((x) => `<a href="?table=${x}">${x}</a>`).join("")}</div><h2>${t}</h2><div class="pair"><form class="panel" method="post" action="/admin/${t}"><h3>${current ? "Edit" : "Add"} record</h3><input name="id" type="hidden" value="${esc(current?.id)}">${controls}<button class="btn">Save</button></form><div><a class="link" href="?table=${t}">+ Add record</a>${c[t].map((x) => `<div><a href="?table=${t}&id=${x.id}">${esc(x.name)} · ${esc(x.slug)}</a></div>`).join("")}</div></div></section>`,
    ),
  );
});
admin.post(
  "/:table",
  express.urlencoded({ extended: false, limit: "6mb" }),
  async (req, res) => {
    const t = req.params.table;
    if (
      !tables.includes(t) ||
      (!res.locals.owner &&
        !["modules", "features", "feature_groups", "media"].includes(t))
    ) {
      res.sendStatus(403);
      return;
    }
    try {
      const d = req.body;
      if (
        !d.name?.trim() ||
        !/^[-a-z0-9]+$/.test(d.slug) ||
        !statuses.includes(d.status) ||
        !Number.isSafeInteger(Number(d.sort_order))
      )
        throw Error();
      const current = d.id
        ? (await catalog(true))[t].find((x) => x.id === d.id)
        : undefined;
      if (d.id && !current) throw Error();
      d.visible = Number(d.visible === "on");
      d.featured = Number(d.featured === "on");
      d.asset = current?.asset || "";
      if (d.uploadData && ["applications", "media"].includes(t)) {
        const size = t === "media" ? 1600 : 128;
        const buffer = await sharp(Buffer.from(d.uploadData, "base64"), {
          limitInputPixels: 16000000,
        })
          .rotate()
          .resize(size, size, { fit: "inside", withoutEnlargement: true })
          .webp()
          .toBuffer();
        d.asset = randomUUID() + ".webp";
        await mkdir("uploads", { recursive: true });
        await writeFile("uploads/" + d.asset, buffer);
      }
      await save(query, t, d.id || randomUUID(), d, !!current);
      res.redirect(303, "/products/core/admin?table=" + t);
    } catch {
      res
        .status(400)
        .send(
          "Check required fields, unique slug, order, relationships and image format.",
        );
    }
  },
);
