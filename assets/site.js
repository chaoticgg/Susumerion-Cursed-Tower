// Sayfalar arasında ortak: dil (TR / EN), kaydırınca koyulaşan üst çubuk, yıl.
// Türkçe metin sayfanın kendisinde durur; İngilizcesi her sayfanın kendi EN sözlüğünde.
// data-i18n="anahtar" → innerHTML, data-i18n-alt / data-i18n-ph → alt / placeholder.
(() => {
  const listeners = [];
  let current = "tr";
  let EN = {}, TR = {};

  function snapshot() {
    document.querySelectorAll("[data-i18n]").forEach(el => TR[el.dataset.i18n] = el.innerHTML);
    document.querySelectorAll("[data-i18n-alt]").forEach(el => TR[el.dataset.i18nAlt] = el.alt);
    document.querySelectorAll("[data-i18n-ph]").forEach(el => TR[el.dataset.i18nPh] = el.placeholder);
    const md = document.querySelector('meta[name="description"]');
    if (md) TR.metaDesc = md.content;
    TR.docTitle = document.title;
  }

  function setLang(lang) {
    current = lang === "en" ? "en" : "tr";
    const dict = current === "en" ? EN : TR;
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => { const v = dict[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    const md = document.querySelector('meta[name="description"]');
    if (md && dict.metaDesc) md.content = dict.metaDesc;
    if (dict.docTitle) document.title = dict.docTitle;
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === current)));
    try { localStorage.setItem("lang", current); } catch (e) {}
    listeners.forEach(f => f(current));
  }

  window.Site = {
    /** Sayfanın İngilizce sözlüğüyle dili başlatır. */
    init(en) {
      EN = en || {};
      snapshot();
      document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
      let saved = null;
      try { saved = localStorage.getItem("lang"); } catch (e) {}
      const fromUrl = new URLSearchParams(location.search).get("lang");
      const initial = fromUrl === "en" || fromUrl === "tr" ? fromUrl
        : saved === "en" || saved === "tr" ? saved
        : (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
      if (initial !== "tr") setLang(initial);
    },
    get lang() { return current; },
    /** Bir metnin geçerli dildeki karşılığı (yoksa Türkçesi). */
    t(key, tr) { return current === "en" && EN[key] != null ? EN[key] : (TR[key] != null ? TR[key] : tr); },
    onLang(f) { listeners.push(f); },
  };

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const header = document.getElementById("top");
  if (header) {
    const onScroll = () => header.classList.toggle("solid", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
