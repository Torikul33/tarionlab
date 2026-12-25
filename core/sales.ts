import express from "express";
import { randomUUID } from "node:crypto";
import { rateLimit } from "express-rate-limit";
import { catalog, query } from "./db.ts";
import { esc, page } from "./view.ts";
export const sales = express.Router();
const paths = ["/contact", "/request-demo"];
sales.get(paths, async (req, res) => {
  const title = req.path === "/contact" ? "Contact sales" : "Request a demo";
  res.send(
    page(
      title,
      `<section class="wrap content"><h1>${title}</h1><form class="panel" method="post"><p>Your request will be saved for sales review. Demo availability is not yet confirmed. Please leave out sensitive information.</p>
 <label>Your name<input name="name" autocomplete="name" maxlength="100" required></label>
 <label>Email<input type="email" name="email" autocomplete="email" maxlength="254" required></label>
 <label>Business module<select name="product"><option value="">General inquiry</option>${(await catalog()).applications.map((x) => `<option value="${x.slug}" ${req.query.app === x.slug ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
 <label>What would you like to discuss?<textarea name="message" rows="5" maxlength="2000" required></textarea></label>
 <button class="btn">Submit request</button></form></section>`,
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
