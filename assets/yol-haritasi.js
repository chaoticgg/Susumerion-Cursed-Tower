// Wiki, yol haritası ve ana sayfa kutusu için ortak çizim yardımcıları (veri: yol-haritasi-data.js).
(() => {
  const D = window.SITE_DATA;
  const L = () => (window.Site && Site.lang === "en") ? "en" : "tr";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function fmt(iso, long) {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString(L() === "en" ? "en-GB" : "tr-TR",
      long ? { day: "numeric", month: "long", year: "numeric", weekday: "short" } : { day: "numeric", month: "short", year: "numeric" });
  }
  const tag = st => `<span class="tag tag-${st}">${esc(D.STATUS[st][L()])}</span>`;
  /** Bugünden sonraki ilk tamamlanmamış kilometre taşı. */
  function next() {
    return D.ROADMAP.find(m => m.status !== "done") || D.ROADMAP[D.ROADMAP.length - 1];
  }
  window.RM = { D, L, esc, fmt, tag, next };
})();
