// On a phone, a drawing whose names would be too small to read becomes wider, and the reader swipes it sideways.
// The page itself never moves sideways, and on a wide screen nothing changes. modes.js loads this file on every page.
(() => {
  const READABLE = 10; // the smallest name in a drawing, in px
  const phone = matchMedia("(max-width:700px)"), timers = new Map();

  document.head.append(Object.assign(document.createElement("style"), { textContent: `
    .swipe{overflow-x:auto!important;overflow-y:hidden!important;display:block!important;min-width:0;max-width:100%;scrollbar-width:thin}
    .swipe>svg{width:var(--wide)!important;min-width:0!important;max-width:none!important;height:auto!important;max-height:none!important;margin-inline:0!important}
    .swipe::after{content:"Swipe the picture →";display:block;position:sticky;left:0;width:max-content;padding:6px 2px;color:var(--muted);font:600 13px/1.3 Nunito,system-ui,sans-serif}
    @media (max-width:500px){html .m3d-grid.small{grid-template-columns:1fr}html .m3d-p.mirror{border-left:0;border-top:2px dashed var(--line-strong);border-radius:0 0 14px 14px}}
    @media print{.swipe>svg{width:100%!important}.swipe::after{display:none}}` }));

  function fit(svg) {
    if (!svg.isConnected || !svg.viewBox.baseVal?.width || svg.closest("button,a")) return;
    let box = svg.parentElement;
    const wide = box.classList.contains("swipe"), now = svg.getBoundingClientRect().width;
    if (!phone.matches) { box.classList.remove("swipe"); return; }
    if (now < 150) return; // an icon, or a drawing that is not on the screen
    const unit = now / svg.viewBox.baseVal.width; // px for one unit of the drawing
    let small = Infinity;
    for (const t of svg.querySelectorAll("text")) {
      const m = t.textContent.trim() && t.getScreenCTM();
      if (m) small = Math.min(small, parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b) / unit || Infinity);
    }
    if (small === Infinity) return;
    const room = wide ? box.clientWidth : now, need = Math.min(svg.viewBox.baseVal.width * READABLE / small, room * 3);
    if (need < room * 1.06) { if (wide && !box.dataset.wide) box.classList.remove("swipe"); return; }
    if (!wide) {
      const alone = box.children.length === 1 && !box.textContent.replace(svg.textContent, "").trim() && !/^(SECTION|BODY|MAIN|FIGURE)$/.test(box.tagName);
      if (!alone) {
        const own = document.createElement("div");
        svg.before(own); own.append(svg); box = own;
      }
      box.classList.add("swipe");
    }
    const px = Math.round(need) + "px";
    if (box.style.getPropertyValue("--wide") !== px) box.style.setProperty("--wide", px);
  }

  // Many drawings are drawn again while they move, so each one is measured at most twice a second
  const later = (svg) => { if (!timers.has(svg)) timers.set(svg, setTimeout(() => { timers.delete(svg); fit(svg); }, 500)); };
  const sizes = new ResizeObserver((all) => all.forEach((x) => fit(x.target)));
  const meet = (el) => { if (el.nodeName === "svg") { sizes.observe(el); if (phone.matches) fit(el); } else el.querySelectorAll?.("svg").forEach(meet); };
  function start() {
    meet(document.body);
    new MutationObserver((all) => {
      for (const m of all) {
        const svg = m.target.closest?.("svg");
        if (svg) { if (phone.matches && m.addedNodes.length) later(svg); }
        else m.addedNodes.forEach(meet);
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
