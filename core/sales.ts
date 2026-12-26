import express from "express";
import { randomUUID } from "node:crypto";
import { rateLimit } from "express-rate-limit";
import { catalog, query } from "./db.ts";
import { page } from "./view.ts";
import { salesForm } from "./sales-view.ts";
export const sales = express.Router();
const paths = ["/contact", "/request-demo"];
sales.get(paths, async (req, res) => {
  const title = req.path === "/contact" ? "Contact sales" : "Request a demo";
  res.send(
    page(
      title,
      salesForm(title, await catalog(), typeof req.query.app === "string" ? req.query.app : ""),
      req.path,
    ),
  );
});
sales.post(
  paths,
  rateLimit({ limit: 8, windowMs: 900000 }),
  express.urlencoded({ extended: false, limit: "16kb" }),
  async (req, res) => {
    const [name, email, product, message] = [
      "name",
      "email",
      "product",
      "message",
    ].map((k) =>
      typeof req.body?.[k] === "string" ? String(req.body[k]).trim() : "",
    );
    if (
      !name ||
      name.length > 100 ||
      email.length > 254 ||
      !/^\S+@[^\s@]+\.\S+$/.test(email) ||
      !message ||
      message.length > 2000 ||
      (product &&
        !(await catalog()).applications.some((a) => a.slug === product))
    ) {
      res.status(400).send("Check your name, email, module and message.");
      return;
    }
    await query(
      "INSERT INTO core_inquiries (id,kind,name,email,product,message) VALUES ($1,$2,$3,$4,$5,$6)",
      [randomUUID(), req.path, name, email, product, message],
    );
    res.send(
      page(
        "Request received",
        '<section class="wrap content"><h1>Request received</h1><p>Your inquiry has been saved for sales review.</p><a class="link" href="/software">Browse modules</a></section>',
      ),
    );
  },
);
