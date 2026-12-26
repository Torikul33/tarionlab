import { readFileSync } from "node:fs";
import { compare } from "../core/browse.ts";
import type { Catalog } from "../core/view.ts";

const browserScript = readFileSync("pages/static.js", "utf8");

export function staticPreview(
  html: string,
  path: string,
  data: Catalog,
  coreRoot: string,
) {
  if (path === "/compare") {
    const choices = Object.fromEntries(
      [...data.applications, ...data.suites].map((item) => [
        item.slug,
        compare(data, { a: item.slug }).match(/<article>.*?<\/article>/s)![0],
      ]),
    );
    for (const key in choices)
      choices[key] = choices[key].replace(
        /href="(\/[^"]+)"/g,
        (_, href) => 'href="' + coreRoot + href + '/"',
      );
    choices[""] = compare(data, { c: "" }).match(
      /<article><label>.*?<\/article>/s,
    )![0];
    const json = JSON.stringify(choices).replaceAll("<", "\\u003c");
    html = html.replace(
      "</body>",
      () => `<script type="application/json" id="options">${json}</script></body>`,
    );
  }
  if (path === "/request-demo" || path === "/contact") {
    html = html
      .replace(
        /<form class="panel" method="post"><p>.*?<\/p>/,
        '<form class="panel" id="draft"><p>Static preview. Copy this draft for your records. No request will be sent.</p>',
      )
      .replace(
        '<button class="btn">Submit request</button>',
        '<button type="button" class="btn">Copy draft</button><p role="status"></p>',
      )
      .replace(/name="(name|email|message|product)"/g, 'data-field="$1"');
  }
  if (html.includes('id="draft"') || html.includes('id="options"'))
    html = html.replace(
      "</body>",
      () => '<script type="module">' + browserScript + "</script></body>",
    );
  return html;
}
