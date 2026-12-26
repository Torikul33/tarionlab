import { esc, type Catalog } from "./view.ts";

export function salesForm(title: string, data: Catalog, selected = "") {
  return `<section class="wrap content"><h1>${title}</h1><form class="panel" method="post"><p>Your request will be saved for sales review. Demo availability is not yet confirmed. Please leave out sensitive information.</p>
 <label>Your name<input name="name" autocomplete="name" maxlength="100" required></label>
 <label>Email<input type="email" name="email" autocomplete="email" maxlength="254" required></label>
 <label>Business module<select name="product"><option value="">General inquiry</option>${data.applications.map((x) => `<option value="${x.slug}" ${selected === x.slug ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
 <label>What would you like to discuss?<textarea name="message" rows="5" maxlength="2000" required></textarea></label>
 <button class="btn">Submit request</button></form></section>`;
}
