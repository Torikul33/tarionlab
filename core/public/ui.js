const root = document.querySelector("#core-panel").shadowRoot;
const panel = root.querySelector("#catalog");
const saved = history.state?.coreView;
let catalogState = () => ({});
const back = root.querySelector(".back");
if (back) {
  const nav = window.navigation;
  const entry = nav?.entries()[nav.currentEntry.index - 1];
  const previous =
    entry?.url ??
    entry?.getState()?.coreView?.source ??
    (!nav && history.length > 1 ? document.referrer : "");
  const from = previous && new URL(previous);
  if (
    from &&
    from.origin === location.origin &&
    from.pathname.startsWith("/products/core/")
  ) {
    back.href = from.href;
    back.lastChild.textContent = " Back";
    back.onclick = (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      history.back();
    };
  } else {
    back.lastChild.textContent = " Back to business cores";
  }
}
// Save only this history entry so two tabs can browse different module lists.
root.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (
    !link ||
    event.defaultPrevented ||
    link.origin !== location.origin ||
    !link.pathname.startsWith("/products/core/")
  )
    return;
  const coreView = {
    source: location.href,
    ...catalogState(),
    y: scrollY,
    open: [...root.querySelectorAll("details[open]")].map(
      (d) => d.dataset.feature,
    ),
  };
  history.replaceState({ ...history.state, coreView }, "");
});
window.addEventListener("pageshow", (event) => {
  if (
    !event.persisted &&
    saved &&
    performance.getEntriesByType("navigation")[0]?.type === "back_forward"
  ) {
    requestAnimationFrame(() =>
      window.scrollTo({ top: saved.y, behavior: "instant" }),
    );
  }
});
if (panel) {
  const input = panel.querySelector("input"),
    category = panel.querySelector("[name=category]"),
    status = panel.querySelector("[name=status]"),
    featured = panel.querySelector("[name=featured]"),
    more = panel.querySelector("#more");
  const cards = Array.from(panel.querySelectorAll("article"));
  let expanded = saved?.expanded ?? false;
  if (saved) {
    input.value = saved.q;
    category.value = saved.category;
    status.value = saved.status === "Planned" ? "Coming Soon" : saved.status;
    featured.ariaPressed = saved.featured;
  }
  catalogState = () => ({
    expanded,
    q: input.value,
    category: category.value,
    status: status.value,
    featured: featured.ariaPressed,
    family: panel.querySelector('[data-family][aria-pressed="true"]')?.dataset
      .family,
  });
  function update() {
    const term = input.value.trim().toLowerCase();
    const star = featured.ariaPressed === "true";
    const all = expanded || term || category.value || status.value || star;
    let count = 0;
    for (const card of cards) {
      const match =
        (!star || card.dataset.featured === "1") &&
        (!category.value ||
          category.value === window.tarionLocale.originalText(card.querySelector(".category"))) &&
        (!status.value ||
          status.value === window.tarionLocale.originalText(card.querySelector("small"))) &&
        (!term ||
          card.dataset.search.includes(term) ||
          card.textContent.toLowerCase().includes(term) ||
          (
            "tarion " + card.querySelector("h3").textContent.toLowerCase()
          ).includes(term));
      if (match) count++;
      card.hidden = !match || (!all && count > 8);
    }
    panel.querySelector("#count").textContent = count;
    panel.querySelector("#empty").hidden = count !== 0;
    more.hidden =
      count <= 8 || !!(term || category.value || status.value || star);
    more.textContent = expanded
      ? "Show fewer modules"
      : "Show all " + count + " modules";
  }
  panel.oninput = update;
  featured.onclick = () => {
    featured.ariaPressed = String(featured.ariaPressed !== "true");
    update();
  };
  more.onclick = () => {
    expanded = !expanded;
    update();
    if (!expanded) panel.scrollIntoView();
  };
  panel.querySelector("#empty button").onclick = () => {
    input.value = category.value = status.value = "";
    featured.ariaPressed = "false";
    update();
    input.focus();
  };
  update();
}

const upload = root.querySelector("#upload");
if (upload)
  upload.onchange = () => {
    const reader = new FileReader(),
      save = upload.form.querySelector("button");
    upload.form.elements.uploadData.value = "";
    if (!upload.files.length) return;
    save.disabled = true;
    reader.onload = () => {
      upload.form.elements.uploadData.value = reader.result.split(",")[1];
      save.disabled = false;
    };
    reader.onerror = () => {
      save.disabled = false;
      alert("Unable to read image");
    };
    reader.readAsDataURL(upload.files[0]);
  };

const toggle = root.querySelector("#toggle");
if (toggle) {
  const rows = [...root.querySelectorAll(".feature-list details")];
  const update = () =>
    (toggle.textContent = rows.every((d) => d.open)
      ? "Collapse all"
      : "Expand all");
  toggle.onclick = () => {
    const open = !rows.every((d) => d.open);
    rows.forEach((d) => (d.open = open));
    update();
  };
  rows.forEach((d) => (d.ontoggle = update));
  const feature = new URLSearchParams(location.search).get("feature");
  const selected = rows.find((row) => row.dataset.feature === feature);
  if (saved?.open) {
    rows.forEach(
      (row) => (row.open = saved.open.includes(row.dataset.feature)),
    );
  } else if (selected) {
    rows.forEach((row) => (row.open = row === selected));
    selected.querySelector("summary").focus({ preventScroll: true });
    selected.scrollIntoView({ block: "center", behavior: "instant" });
  }
  toggle.hidden = rows.length === 0;
  update();
}
if (panel) {
  for (const link of panel.querySelectorAll(".jump"))
    link.onclick = (e) => {
      e.preventDefault();
      const target = panel.querySelector(link.hash);
      history.replaceState(history.state, "", link.hash);
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    };
  const filters = panel.querySelectorAll("[data-family]");
  for (const button of filters)
    button.onclick = () => {
      for (const option of filters)
        option.setAttribute("aria-pressed", String(option === button));
      for (const card of panel.querySelectorAll(".core-card"))
        card.hidden =
          button.dataset.family !== "all" &&
          !card.classList.contains(button.dataset.family);
    };
  if (saved?.family)
    [...filters]
      .find((button) => button.dataset.family === saved.family)
      ?.click();
}
if (panel) {
  function followSection() {
    if (
      [
        "#industry-solutions",
        "#product-editions",
        "#module-directory",
      ].includes(location.hash)
    ) {
      panel.querySelector(location.hash).scrollIntoView({ behavior: "instant" });
    }
  }
  window.addEventListener("hashchange", followSection);
  if (!saved) requestAnimationFrame(followSection);
}
