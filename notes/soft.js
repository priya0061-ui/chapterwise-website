// Soft shading for the drawings of Biology, like the heart in Body Fluids: every part in one flat colour
// becomes lighter at the top left and darker at the bottom right, and thick lines get a light streak.
// Drawings with shades of their own stay as they are. data-flat on a box or a shape leaves it flat. Loaded by modes.js.
(() => {
  const NS = "http://www.w3.org/2000/svg", store = document.createElementNS(NS, "svg"), made = new Map();
  store.setAttribute("style", "position:absolute;width:0;height:0"); store.setAttribute("aria-hidden", "true");
  const rgb = (c) => { const m = c.match(/[\d.]+/g); return m && { c: m.slice(0, 3).map(Number), a: m[3] === undefined ? 1 : +m[3] }; };
  const mix = (a, b, k) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * k)).join(",")})`;
  const bright = (c) => (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255;
  function shade(c, round) {
    const key = c.join("-") + (round ? "r" : "");
    if (!made.has(key)) {
      const id = "soft" + made.size, g = document.createElementNS(NS, round ? "radialGradient" : "linearGradient"), b = bright(c);
      for (const [k, v] of Object.entries(round ? { cx: .36, cy: .3, r: .8 } : { x1: 0, y1: 0, x2: .45, y2: 1 })) g.setAttribute(k, v);
      g.id = id;
      [[0, mix(c, [255, 244, 236], b > .8 ? .5 : .36)], [.5, mix(c, c, 0)], [1, mix(c, [46, 24, 74], b > .8 ? .16 : .3)]].forEach(([o, col]) => { const s = document.createElementNS(NS, "stop"); s.setAttribute("offset", o); s.style.stopColor = col; g.append(s); });
      store.append(g); made.set(key, id);
    }
    return `url(#${made.get(key)})`;
  }
  const tags = "path,circle,ellipse,rect,polygon";
  function soften(svg) {
    if (svg.ownerSVGElement || svg === store || svg.closest("button,a,[data-flat],.say-btn,.q svg,.cc-q svg") && !svg.closest(".stepper,.nf,[id]")) return;
    const all = [...svg.querySelectorAll(tags)].filter((e) => !e.dataset.soft && !e.closest("defs,clipPath,mask,[data-flat],.a-flow,.names"));
    if (!all.length || all.length > 420) return;
    const box = svg.viewBox.baseVal, big = box && box.width ? box.width * box.height : 1e9, todo = [];
    for (const e of all) { // first look, then change: this keeps phones quick
      const s = getComputedStyle(e), b = e.getBBox(), f = s.fill.startsWith("rgb") && rgb(s.fill), w = parseFloat(s.strokeWidth), l = s.stroke.startsWith("rgb") && rgb(s.stroke);
      if (f && f.a > .6 && +s.fillOpacity > .6 && b.width > 9 && b.height > 9 && b.width * b.height < big * .42 && !(e.tagName === "rect" && (b.width > 70 || b.height < 16)) && !(Math.max(...f.c) - Math.min(...f.c) < 14 && bright(f.c) > .93)) todo.push([e, "fill", shade(f.c, e.tagName === "circle" || (e.tagName === "ellipse" && b.width / b.height < 1.6 && b.height / b.width < 1.6))]);
      else if (!f && l && l.a > .8 && w >= 8 && w < 40 && s.strokeDasharray === "none" && bright(l.c) < .86 && e.tagName === "path" && !e.querySelector("*")) todo.push([e, "line", mix(l.c, [255, 246, 240], .5), w]);
    }
    for (const [e, kind, c, w] of todo) {
      e.dataset.soft = kind;
      if (kind === "fill") { e.dataset.was = e.style.fill; e.style.fill = c; }
      else { const t = e.cloneNode(false); t.removeAttribute("id"); t.removeAttribute("data-p"); t.dataset.soft = "streak"; t.style.stroke = c; t.style.strokeWidth = w * .2; t.style.opacity = .6; t.style.pointerEvents = "none"; t.setAttribute("transform", `${e.getAttribute("transform") || ""} translate(${-w * .16} ${-w * .16})`); e.after(t); }
    }
  }
  const undo = () => document.querySelectorAll("[data-soft]").forEach((e) => { if (e.dataset.soft === "streak") return e.remove(); if (e.dataset.soft === "fill") e.style.fill = e.dataset.was || ""; delete e.dataset.soft; });
  const near = new Set(), eye = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { near.add(e.target); soften(e.target); } else near.delete(e.target); }), { rootMargin: "500px" }), known = new WeakSet();
  const look = (root) => (root.matches?.("svg") ? [root] : [...(root.querySelectorAll?.("svg") || [])]).forEach((s) => { if (!known.has(s) && !s.ownerSVGElement && s !== store) { known.add(s); eye.observe(s); } });
  function start() {
    document.body.append(store); look(document.body);
    // A picture with steps is drawn again at every step: shade it again before it is seen
    new MutationObserver((list) => { const again = new Set(); for (const m of list) { if (m.target === store || m.target.closest?.("defs")) continue; const s = m.target.closest?.("svg"); m.addedNodes.forEach((n) => { if (n.nodeType === 1 && n.dataset?.soft !== "streak") { if (s) again.add(s); else look(n); } }); } again.forEach((s) => near.has(s) && soften(s)); }).observe(document.body, { childList: true, subtree: true });
    let lightNow = document.documentElement.classList.contains("lt"); new MutationObserver(() => { const l = document.documentElement.classList.contains("lt"); if (l === lightNow) return; lightNow = l; undo(); near.forEach(soften); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"], attributeOldValue: false });
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
