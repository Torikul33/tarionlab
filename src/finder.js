(() => {
  const byId = (id) => document.getElementById(id);
  const box = document.querySelector("header dialog"),
    input = box.querySelector("input");
  const coreRoot = new URL(
    ".",
    [...document.querySelectorAll("#mainnav a")].find((link) =>
      /\/products\/core\/index\.html$/.test(link.pathname),
    ).href,
  ).pathname;
  const results = byId("results"),
    empty = results.querySelector("p"),
    guide = byId("guided"),
    status = byId("finder-status");
  const hero = byId("task-finder");
  const goals = {
    "Run a business": [
      "Track stock",
      "Run payroll",
      "Follow up on invoices",
      "Manage sales leads",
      "Approve expenses",
      "Compare suppliers",
    ],
    "Support customers": [
      "Route tickets",
      "Schedule technicians",
      "Check service uptime",
      "Manage a shared inbox",
    ],
    "Manage IT": [
      "Network outage",
      "Review switch configuration",
      "Incident checklist",
      "Track equipment",
    ],
    "Work smarter": [
      "Summarize meeting notes",
      "Draft a client email",
      "Automate approvals",
      "Analyze business records",
    ],
    "Plan daily life": [
      "Plan a trip",
      "Track family renewals",
      "Book a spa visit",
    ],
  };
  const shortcuts = {
    inventory: [
      "stock",
      "warehouse",
      "warehouses",
      "stocktaking",
      "reorder",
      "sku",
    ],
    payroll: [
      "payroll",
      "wages",
      "salaries",
      "payslip",
      "pay staff",
      "pay my staff",
      "pay employees",
    ],
    people: ["employees", "hr", "onboarding", "leave"],
    invoice: ["invoice", "invoices", "invoicing", "billing"],
    books: ["accounting", "bookkeeping", "ledger", "trial balance"],
    crm: ["leads", "customers", "pipeline"],
    procurement: ["suppliers", "purchase orders", "purchasing", "rfq"],
    expense: ["expenses", "receipts", "reimbursement"],
    desk: ["tickets", "helpdesk", "support requests"],
    field: ["technicians", "site visits"],
    monitor: ["service uptime", "service availability"],
    mail: ["shared inbox", "team mailbox"],
    flow: ["automate approvals", "approval workflow", "automation"],
    ai: ["business records", "classify requests", "draft responses"],
    projects: ["projects", "milestones", "tasks"],
    assets: ["equipment", "asset register"],
    attendance: ["shifts", "timekeeping"],
    analytics: ["dashboard", "business metrics"],
    recruit: ["hiring", "candidates"],
    connect: ["telecom", "circuits"],
    "product-core": ["erp", "partial delivery", "order tracking"],
    "product-life": ["family", "renewals", "trip", "passport"],
    "product-pulse": [
      "outage",
      "network down",
      "wifi down",
      "network monitoring",
    ],
    "product-nexus": [
      "switch configuration",
      "device settings",
      "network configuration",
    ],
    "product-synapse": [
      "voice intelligence", "dictation", "workflow automation", "speech to text",
      "meeting notes",
      "meeting summary",
      "summarize meeting",
    ],
    "product-flow": [
      "client email",
      "business email",
      "write email",
      "email reply",
    ],
    "product-aura": ["spa", "therapist"],
  };
  const stop = new Set(
    "a an the to in of for with on i our we my is can need want would like how do you help me us and or find what which should could at are by run manage track please".split(
      " ",
    ),
  );
  const normalize = (s) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const words = (s) => normalize(s).split(" ").filter(Boolean);
  const stem = (w) =>
    w.length > 4 && !w.endsWith("ss") ? w.replace(/s$/, "") : w;
  const tokenize = (s) => new Set(words(s).map(stem));
  function entry(link, name, type, summary, id, features = []) {
    const aliases = Object.hasOwn(shortcuts, id) ? shortcuts[id] : [];
    return {
      link,
      name,
      type,
      summary,
      aliases,
      title: tokenize(name + " " + window.tarionLocale.arabic(name)),
      tags: tokenize(type + " " + summary + " " + aliases.join(" ") + " " + window.tarionLocale.arabic(type) + " " + window.tarionLocale.arabic(summary)),
      features: features.map((f) => ({
        ...f,
        title: tokenize(f.name),
        terms: tokenize(f.terms),
        copy: tokenize(f.description),
      })),
    };
  }
  const base = [...results.querySelectorAll("a")].map((link) => {
    const [name, type] = window.tarionLocale.originalText(link).split(" · ");
    const slug = link.pathname.split("/").at(-2);
    return entry(
      link,
      name,
      type || "TariON Lab",
      link.dataset.key || "",
      link.pathname.includes("/products/") ? "product-" + slug : "",
    );
  });
  let records = base,
    loading = false,
    ready = false,
    selected = "";
  async function load() {
    if (loading || ready) return;
    loading = true;
    try {
      const lists = await Promise.all(
        ["module-index", "discovery"].map(async (endpoint) => {
          const response = await fetch(coreRoot + endpoint + ".json");
          if (!response.ok) throw Error("Catalog unavailable");
          return response.json();
        }),
      );
      const extra = lists.flat().map((item) => {
        const link = document.createElement("a");
        link.href =
          coreRoot + "modules/" +
          encodeURIComponent(item.slug) +
          "/index.html";
        const type = item.type || "TariON Core module";
        link.textContent = item.name + " · " + type;
        link.dataset.path = link.pathname;
        if (item.features) link.dataset.module = item.slug;
        return entry(
          link,
          item.name,
          type,
          item.description,
          item.features ? item.slug : "",
          item.features,
        );
      });
      for (const [path, name, summary] of [
        [
          "request-demo",
          "Request a demo",
          "Discuss a workflow and ask about demo availability.",
        ],
        [
          "pricing",
          "Pricing and packages",
          "Explore subscription options and business suites coming soon.",
        ],
        [
          "compare",
          "Compare modules",
          "Compare features and packages side by side.",
        ],
        [
          "contact",
          "Contact sales",
          "Send a business enquiry to the TariON Core team.",
        ],
      ]) {
        const link = document.createElement("a");
        link.href = coreRoot + path;
        link.textContent = name + " · TariON Core";
        extra.push(entry(link, name, "TariON Core", summary, ""));
      }
      records = base.concat(extra);
      ready = true;
    } catch {
      ready = false;
    } finally {
      loading = false;
      render();
    }
  }
  function similar(a, b) {
    if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length === b.length)
      return (
        a.slice(i + 1) === b.slice(i + 1) ||
        (a[i] === b[i + 1] &&
          a[i + 1] === b[i] &&
          a.slice(i + 2) === b.slice(i + 2))
      );
    return a.length > b.length
      ? a.slice(i + 1) === b.slice(i)
      : a.slice(i) === b.slice(i + 1);
  }
  function weight(set, t) {
    if (set.has(t)) return 1;
    if (t.length >= 3 && [...set].some((w) => w.startsWith(t))) return 0.75;
    return 0;
  }
  function rank(r, phrase, tokens) {
    if (!phrase) return { r, score: 1 };
    const name = normalize(r.name);
    const exact = name === phrase || name === "tarion " + phrase;
    let score = exact ? 100 : 0,
      matched = 0,
      feature = null,
      top = 0;
    for (const f of r.features) {
      const value = tokens.reduce(
        (n, t) =>
          n +
          Math.max(
            weight(f.title, t) * 5,
            weight(f.terms, t) * 4,
            weight(f.copy, t),
          ),
        0,
      );
      if (value > top) {
        feature = f;
        top = value;
      }
    }
    for (const t of tokens) {
      const value = Math.max(
        weight(r.title, t) * 9,
        weight(r.tags, t) * 3,
        feature ? weight(feature.title, t) * 4 : 0,
        feature ? weight(feature.terms, t) * 3 : 0,
        feature ? weight(feature.copy, t) : 0,
      );
      if (value) {
        score += value;
        matched++;
      } else if ([...r.title].some((w) => similar(t, w))) {
        score += 5;
        matched++;
      }
    }
    const intent = r.aliases.some((alias) =>
      (" " + phrase + " ").includes(" " + alias + " "),
    );
    if (intent) score += 18;
    if (
      !exact &&
      !intent &&
      (!matched || matched < Math.ceil(tokens.length * 0.65))
    )
      return null;
    if (
      !feature ||
      exact ||
      (intent && tokens.length === 1) ||
      top < 4 ||
      top < tokens.length * 2 ||
      tokens.every((t) => r.title.has(t))
    )
      feature = null;
    const task = {
      "compare suppliers": ["procurement", "Quotation Comparison"],
      "approve expenses": ["expense", "Review"],
      "follow up on invoices": ["invoice", "Collections"],
      "schedule technicians": ["field", "Dispatch"],
      "check service uptime": ["monitor", "Device Availability"],
      "automate approvals": ["flow", "Approvals"],
    }[phrase];
    if (task && r.link.dataset.module && r.link.dataset.module === task[0]) {
      feature = r.features.find((f) => f.name === task[1]) || null;
      score += 30;
    }
    return {
      r,
      exact,
      score: score + matched * 2 + Math.min(top, 10),
      feature,
    };
  }
  function choices(group = "") {
    selected = group;
    guide.replaceChildren();
    function add(label, action) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.onclick = action;
      guide.append(button);
    }
    if (group)
      add("← All goals", () => {
        choices();
        input.focus();
      });
    for (const item of group ? goals[group] : Object.keys(goals))
      add(item, () => {
        if (group) {
          input.value = item;
          render();
          input.focus();
        } else {
          choices(item);
          guide.querySelectorAll("button")[1].focus();
        }
      });
  }
  function render() {
    const phrase = normalize(input.value);
    const tokens = [
      ...new Set(
        words(phrase)
          .filter((t) => !stop.has(t))
          .map(stem),
      ),
    ].slice(0, 16);
    let matches = records
      .map((r) => rank(r, phrase, tokens))
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
    if (matches[0]?.exact) matches = matches.filter((m) => m.exact);
    if (/\b(compare|vs|versus)\b/.test(phrase)) {
      const parts = phrase
        .replace(/^compare /, "")
        .split(/\b(?:vs|versus|and|with|to)\b/)
        .map((s) => s.trim())
        .filter(Boolean);
      const picks = [
        ...new Set(
          parts
            .map((part) =>
              records.find(
                (r) => r.link.dataset.module && normalize(r.name) === part,
              ),
            )
            .filter(Boolean),
        ),
      ];
      if (picks.length >= 2 && picks.length <= 3) {
        const link = document.createElement("a");
        const params = new URLSearchParams({
          a: picks[0].link.dataset.module,
          b: picks[1].link.dataset.module,
          c: picks[2]?.link.dataset.module || "",
        });
        link.href = coreRoot + "compare?" + params;
        link.textContent = "Compare " + picks.map((p) => p.name).join(" vs ");
        matches = [
          {
            r: {
              link,
              summary:
                "See the selected modules and their capabilities side by side.",
            },
          },
          ...picks.map((r) => ({ r })),
        ];
      }
    }
    guide.hidden = !!phrase && matches.length > 0;
    results.replaceChildren();
    for (const { r, feature } of matches) {
      const link = r.link;
      if (link.dataset.path)
        link.href =
          link.dataset.path +
          (feature ? "?feature=" + encodeURIComponent(feature.slug) : "");
      const hint = feature
        ? feature.name + " · " + feature.description
        : r.summary;
      if (phrase && hint) link.dataset.hint = hint.split("|")[0];
      else delete link.dataset.hint;
      results.append(link);
    }
    empty.hidden = !!matches.length || loading;
    results.append(empty);
    results.scrollTop = 0;
    status.textContent = loading
      ? "Loading catalog…"
      : (phrase
          ? matches.length + " " + (matches.length === 1 ? "match" : "matches")
          : "Browse by goal or search the catalog") +
        (ready ? "" : " · Core catalog unavailable");
  }
  function open(value = "") {
    input.value = value;
    input.maxLength = 180;
    choices();
    box.showModal();
    input.focus();
    load();
    render();
  }
  byId("find").onclick = () => open();
  box.querySelector("button").onclick = () => box.close();
  input.oninput = () => {
    if (!input.value && selected) choices();
    render();
  };
  box.addEventListener("keydown", (event) => {
    const links = [...results.querySelectorAll("a")];
    if (event.isComposing) return;
    if (
      event.key === "Enter" &&
      event.target === input &&
      input.value.trim() &&
      links.length &&
      !loading
    ) {
      event.preventDefault();
      links[0].click();
    }
    if (["ArrowDown", "ArrowUp"].includes(event.key) && links.length) {
      const i = links.indexOf(event.target);
      if (i < 0 && event.target !== input) return;
      event.preventDefault();
      if (event.key === "ArrowUp" && i === 0) input.focus();
      else
        links[
          (i + (event.key === "ArrowDown" ? 1 : links.length - 1)) %
            links.length
        ].focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k" &&
      !event.altKey
    ) {
      event.preventDefault();
      if (box.open) input.focus();
      else byId("find").click();
    }
  });
  if (hero) {
    hero.onsubmit = (e) => {
      e.preventDefault();
      open(hero.querySelector("input").value);
    };
    for (const btn of document.querySelectorAll(".task-examples button"))
      btn.onclick = () => open(window.tarionLocale.originalText(btn));
  }
})();
