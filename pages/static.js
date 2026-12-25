const root = document.getElementById("core-panel").shadowRoot;
const params = new URLSearchParams(location.search);
const options = document.querySelector("#options");
if (options) {
  const choices = JSON.parse(options.textContent);
  const cards = root.querySelectorAll("form article");
  for (const [i, key] of ["a", "b", "c"].entries()) {
    const slug = params.get(key);
    if (slug === null || (!slug && i !== 2) || !Object.hasOwn(choices, slug))
      continue;
    const template = document.createElement("template");
    template.innerHTML = choices[slug];
    const select = template.content.querySelector("select");
    select.name = key;
    select.setAttribute("aria-label", "Choice " + (i + 1));
    if (i === 2 && slug)
      select.prepend(new Option("Choose a module or suite", ""));
    cards[i].replaceWith(template.content);
  }
}
const draft = root.querySelector("#draft");
if (draft) {
  draft.onsubmit = (e) => e.preventDefault();
  const select = draft.querySelector("select");
  if (select && params.has("app")) select.value = params.get("app");
  draft.querySelector("button").onclick = async () => {
    if (!draft.reportValidity()) return;
    const text = Array.from(
      draft.querySelectorAll("[data-field]"),
      (el) =>
        el.dataset.field +
        ": " +
        (el.selectedOptions?.[0]?.textContent || el.value),
    ).join("\n");
    const status = draft.querySelector("[role=status]");
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Draft copied. No request was sent.";
    } catch {
      status.textContent = "Copy the selected draft. No request was sent.";
      const box = document.createElement("textarea");
      box.readOnly = true;
      box.value = text;
      status.append(box);
      box.select();
    }
  };
}
