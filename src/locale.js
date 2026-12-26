(() => {
  const catalog = __ARABIC_DRAFT__;
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const observers = new Map();
  const fields = ["aria-label", "placeholder", "title", "alt"];
  const selects = [...document.querySelectorAll("[data-language-switch]")];
  const notice = document.getElementById("language-notice");
  if (!selects.length) {
    window.tarionLocale = { originalText: (node) => node.textContent, arabic: (text) => text };
    return;
  }
  let language = "en";
  let storageWarning = false;

  function record(map, key, current) {
    let item = map.get(key);
    if (!item || current !== item.last) item = { source: current, last: current };
    map.set(key, item);
    return item;
  }
  function translate(source) {
    const match = source.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return source;
    const key = match[2].replace(/\s+/g, " ");
    const value = Object.hasOwn(catalog, key) ? catalog[key] : null;
    return value ? match[1] + value + match[3] : source;
  }
  function text(node) {
    if (node.nodeType === Node.TEXT_NODE)
      return record(originals, node, node.nodeValue).source;
    return [...node.childNodes].map(text).join("");
  }
  window.tarionLocale = { originalText: text, arabic: translate };

  function scan(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
        if (element && element.closest("script,style,noscript,textarea,[contenteditable],[data-no-translate]"))
          return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.TEXT_NODE) {
        const item = record(originals, node, node.nodeValue);
        const value = language === "ar-SA" ? translate(item.source) : item.source;
        const option = node.parentElement;
        if (value !== item.source && option?.tagName === "OPTION" && !option.hasAttribute("value"))
          option.value = option.value;
        item.last = value;
        if (node.nodeValue !== value) node.nodeValue = value;
      } else {
        let saved = attributes.get(node);
        if (!saved) attributes.set(node, (saved = new Map()));
        for (const name of fields) {
          if (!node.hasAttribute(name)) continue;
          const item = record(saved, name, node.getAttribute(name));
          const value = language === "ar-SA" ? translate(item.source) : item.source;
          item.last = value;
          if (node.getAttribute(name) !== value) node.setAttribute(name, value);
        }
        if (node.shadowRoot && !observers.has(node.shadowRoot)) observe(node.shadowRoot);
      }
    }
  }
  function observe(root) {
    const observer = new MutationObserver(refresh);
    observers.set(root, observer);
    observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: fields });
  }
  function refresh() {
    for (const observer of observers.values()) observer.disconnect();
    for (const root of observers.keys()) scan(root);
    for (const [root, observer] of observers)
      observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: fields });
  }
  function apply(value) {
    language = value === "ar-SA" ? "ar-SA" : "en";
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar-SA" ? "rtl" : "ltr";
    selects.forEach((select) => (select.value = language));
    notice.hidden = language !== "ar-SA" && !storageWarning;
    notice.textContent = language === "ar-SA"
      ? "الترجمة العربية مسودة بانتظار المراجعة البشرية؛ قد تظهر بعض المحتويات باللغة الإنجليزية."
      : "Language preference could not be saved in this browser.";
    if (storageWarning && language === "ar-SA")
      notice.textContent += " تعذّر حفظ تفضيل اللغة في هذا المتصفح.";
    refresh();
  }
  try {
    language = localStorage.getItem("tarion-language") || "en";
  } catch {
    storageWarning = true;
  }
  observe(document);
  selects.forEach((select) => select.addEventListener("change", () => {
    try {
      localStorage.setItem("tarion-language", select.value);
      storageWarning = false;
    } catch {
      storageWarning = true;
    }
    apply(select.value);
  }));
  apply(language);
})();
