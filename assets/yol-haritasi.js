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
  /** Sıradaki cumartesi güncellemesi: henüz çıkmamış ilk hafta. */
  const nextWeek = () => D.WEEKS.find(w => !w.done) || D.WEEKS[D.WEEKS.length - 1];
  const weekStatus = w => w.done ? "done" : (w === nextWeek() ? "dev" : "planned");
  const chapter = id => D.ROADMAP.find(c => c.id === id);
  const weeksOf = c => D.WEEKS.filter(w => w.c === c.id);
  const chNo = c => D.ROADMAP.indexOf(c) + 1;
  /** Bölüm durumu haftalardan: hepsi çıktıysa tamamlandı, sıradaki hafta içindeyse geliştiriliyor. */
  function chStatus(c) {
    const ws = weeksOf(c);
    return ws.every(w => w.done) ? "done" : ws.some(w => weekStatus(w) === "dev") ? "dev" : "planned";
  }
  /** Haftanın maddeleri; ilk hafta dışında testçi dönüşlerinden gelen düzeltmeler de eklenir. */
  const weekItems = (w, l) => D.WEEKS.indexOf(w) > 0 ? w[l].i.concat(D.FIX[l]) : w[l].i.slice();
  const next = () => chapter(nextWeek().c);
  window.RM = { D, L, esc, fmt, tag, next, nextWeek, weekStatus, chapter, weeksOf, chNo, chStatus, weekItems };
})();
