// Drawing kit for the plant pictures: veined leaves, petals, roots, soil and gentle movement.
// A chapter that uses "Art." in its script loads this file. All shapes return SVG text.
const Art = (() => {
  const f1 = (n) => +n.toFixed(1);
  // Colours that fade, shared by every picture on the page
  const lin = (id, a, b, more = 'x1="0" y1="0" x2="0" y2="1"', mid = "") => `<linearGradient id="${id}" ${more}><stop offset="0" stop-color="${a}"/>${mid}<stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rad = (id, a, b, more = 'cx=".36" cy=".3" r=".8"', mid = "") => `<radialGradient id="${id}" ${more}><stop offset="0" stop-color="${a}"/>${mid}<stop offset="1" stop-color="${b}"/></radialGradient>`;
  const across = 'x1="0" y1="0" x2="1" y2="0"', stop = (o, c) => `<stop offset="${o}" stop-color="${c}"/>`;
  const box = document.createElement("div");
  box.id = "art-colours"; box.setAttribute("aria-hidden", "true"); box.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  box.innerHTML = `<svg width="0" height="0"><defs>${[
    lin("aLeafA", "#8fdc7f", "#3f9e57"), lin("aLeafB", "#2f8a4c", "#4fae5f"), lin("aLeafOld", "#c9d86a", "#6f9e3f"),
    lin("aStem", "#3d8f4d", "#2f7a42", across, stop(.38, "#9be08a")), lin("aBark", "#6f4a2c", "#5b3a22", across, stop(.36, "#c08a58")),
    lin("aRoot", "#c99a66", "#a87446", across, stop(.4, "#f4dcb4")), lin("aSoil", "#7a5433", "#3d2817"),
    lin("aPetal", "#ffc1ea", "#d9489f"), lin("aPetalDeep", "#f58fce", "#b02f83"), lin("aSepal", "#86d673", "#2f8a4c"),
    lin("aStyle", "#d6e89a", "#7fae4e", across), rad("aOvary", "#cdeb9a", "#5d9a45"), rad("aOvule", "#fffdf0", "#e3c98a"), rad("aGold", "#ffe9a0", "#e09a1f"),
    rad("aPea", "#c9f59a", "#4f9a3a"), rad("aPotato", "#eac38c", "#a06f3d"), rad("aRed", "#ff9d8a", "#c93a35"), lin("aThorn", "#f2d3a2", "#a4552f"),
    lin("aPitcher", "#b9d46b", "#a33b4c", 'x1="0" y1="1" x2="0" y2="0"'), lin("aMango", "#ffcf4a", "#e2602f", 'x1="0" y1="1" x2="1" y2="0"'), rad("aFlesh", "#ffe07a", "#f2a62e"),
    lin("aHusk", "#c79a62", "#7d532c"), rad("aWater", "#e4f6ff", "#93cdee"), rad("aSeed", "#d99b62", "#7d4a26"), rad("aBean", "#fff3cf", "#e6c274"), rad("aMaize", "#ffe48a", "#e3a52b"),
    rad("aCream", "#fffaf0", "#eadbb8"), rad("aBlueSoft", "#cfe0ff", "#6f95e6"), rad("aPurple", "#e0d2ff", "#8b6fd8"),
  ].join("")}</defs></svg>`;
  document.body.append(box);
  const css = document.createElement("style");
  css.textContent = `
@keyframes a-sway{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}
@keyframes a-down{from{clip-path:inset(0 -20% 100% -20%)}to{clip-path:inset(0 -20% -5% -20%)}}
@keyframes a-up{from{clip-path:inset(100% -20% 0 -20%)}to{clip-path:inset(-5% -20% 0 -20%)}}
@keyframes a-pop{from{transform:scale(.2);opacity:0}70%{transform:scale(1.08)}to{transform:none;opacity:1}}
@keyframes a-float{0%{transform:translate(0,0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translate(var(--dx,20px),var(--dy,-40px));opacity:0}}
@keyframes a-flow{from{offset-distance:0%}to{offset-distance:100%}}
.a-flow{offset-rotate:0deg;animation:a-flow var(--t,8s) linear infinite;animation-delay:var(--d,0s)}
.a-sway{transform-origin:var(--o,50% 100%);animation:a-sway 3.6s ease-in-out infinite alternate}
.a-down{animation:a-down 2.6s ease-out both}.a-up{animation:a-up 2.2s ease-out both}
.a-pop{transform-box:fill-box;transform-origin:center;animation:a-pop .7s ease-out both;animation-delay:var(--d,0s)}
.a-float{animation:a-float 4.5s ease-in-out infinite;animation-delay:var(--d,0s)}
.a-wait .a-down,.a-wait .a-up,.a-wait .a-pop,.a-wait .a-sway,.a-wait .a-float,.a-wait .a-flow{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.a-sway,.a-down,.a-up,.a-pop{animation:none}.a-float,.a-flow{display:none}}`;
  document.head.append(css);
  // Pictures move only while they can be seen
  const seen = new IntersectionObserver((all) => all.forEach((e) => e.target.classList.toggle("a-wait", !e.isIntersecting)), { threshold: .15 });
  const watch = () => document.querySelectorAll("section .stepper, section [data-art]").forEach((e) => { e.classList.add("a-wait"); seen.observe(e); });
  addEventListener("DOMContentLoaded", watch); if (document.readyState !== "loading") setTimeout(watch);

  // A smooth line through points
  const through = (p, closed) => { const n = p.length, at = (i) => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) { const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
    return d + (closed ? "Z" : ""); };
  // A strip that gets thinner from w0 to w1 along the points
  const ribbon = (p, w0, w1, fill, more = "") => { const l = [], r = []; p.forEach(([x, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], t = Math.atan2(b[1] - a[1], b[0] - a[0]), w = (w0 + (w1 - w0) * i / (p.length - 1)) / 2; l.push([x + Math.sin(t) * w, y - Math.cos(t) * w]); r.unshift([x - Math.sin(t) * w, y + Math.cos(t) * w]); });
    return `<path d="${through(l)}L${through(r).slice(1)}Z" fill="${fill}" ${more}/>`; };
  const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Leaf: starts at x, y and points along angle a (0 = right). net, par and saw change its veins and edge
  const wide = (u) => Math.sin(Math.PI * u ** .72) ** .9;
  const leaf = (x, y, len, w, a, o = {}) => { const h = (u) => wide(Math.max(0, Math.min(1, u))) * w / 2, N = o.saw ? 34 : 16;
    const half = (s) => through(Array.from({ length: N + 1 }, (_, i) => [len * i / N, s * h(i / N) * (o.saw && i % 2 && i < N ? .86 : 1)])) + "Z";
    const [A, B] = o.fill || ["url(#aLeafA)", "url(#aLeafB)"], light = "#dff7cf";
    let v = "";
    if (o.par) for (const k of [-.8, -.6, -.4, -.2, .2, .4, .6, .8]) v += `<path d="${through(Array.from({ length: 11 }, (_, i) => [len * (.02 + i * .095), k * h(.02 + i * .095)]))}"/>`;
    else { const n = o.veins || Math.max(4, Math.round(len / 20)), q = [];
      for (const s of [-1, 1]) { q.length = 0;
        for (let i = 0; i < n; i++) { const t = .1 + .74 * i / n, u = Math.min(.97, t + .15), P = [[len * t, 0], [len * (t + .09), s * h(u) * .4], [len * u, s * h(u) * .9]]; q.push((k) => [0, 1].map((j) => (1 - k) ** 2 * P[0][j] + 2 * k * (1 - k) * P[1][j] + k * k * P[2][j])); v += `<path d="M${P[0].map(f1)}Q${P[1].map(f1)} ${P[2].map(f1)}"/>`; }
        if (o.net) for (let i = 0; i < n - 1; i++) for (const k of [.22, .42, .6, .78, .93]) { const p1 = q[i](k), p2 = q[i + 1](k * .9), m = [(p1[0] + p2[0]) / 2 + (i % 2 ? 3 : -2), (p1[1] + p2[1]) / 2 + s * 4]; v += `<path d="M${p1.map(f1)}L${m.map(f1)}L${p2.map(f1)}" stroke-width=".9"/>`; } } }
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><g${o.sway ? ` class="a-sway" style="--o:0 0"` : ""}><path d="${half(-1)}" fill="${A}"/><path d="${half(1)}" fill="${B}"/><g fill="none" stroke="${light}" stroke-width="${o.vw || 1.3}" stroke-opacity=".75" stroke-linecap="round">${v}</g><path d="M0 0H${f1(len * .97)}" stroke="${light}" stroke-width="${o.mid || Math.max(1.6, w / 28)}" stroke-linecap="round"/></g></g>`; };

  // Petal: base at x, y; angle 0 points up
  const petal = (x, y, len, w, a, fill = "url(#aPetal)", veins = 5) => { const v = Array.from({ length: veins }, (_, i) => i - (veins - 1) / 2).map((k) => `<path d="M0 ${f1(-len * .06)}Q${f1(k * w * .2)} ${f1(-len * .45)} ${f1(k * w * .19)} ${f1(-len * .84)}"/>`).join("");
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path d="M0 0C${f1(-w * .2)} ${f1(-len * .3)} ${f1(-w * .78)} ${f1(-len * .55)} ${f1(-w * .47)} ${f1(-len * .9)}Q${f1(-w * .2)} ${f1(-len * 1.06)} 0 ${f1(-len * .96)}Q${f1(w * .2)} ${f1(-len * 1.06)} ${f1(w * .47)} ${f1(-len * .9)}C${f1(w * .78)} ${f1(-len * .55)} ${f1(w * .2)} ${f1(-len * .3)} 0 0Z" fill="${fill}"/><g fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.2" stroke-linecap="round">${v}</g></g>`; };
  // A small flower seen from the front, and a bud
  const flower = (x, y, r, more = "") => `<g ${more}>${[0, 72, 144, 216, 288].map((a) => petal(x, y, r, r * .95, a, "url(#aPetal)", 3)).join("")}<circle cx="${x}" cy="${y}" r="${f1(r * .26)}" fill="url(#aGold)"/>${[20, 92, 164, 236, 308].map((a) => `<circle cx="${f1(x + Math.cos(a / 57.3) * r * .4)}" cy="${f1(y + Math.sin(a / 57.3) * r * .4)}" r="${f1(Math.max(1.2, r * .07))}" fill="#fff0b0"/>`).join("")}</g>`;
  const bud = (x, y, r, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 ${r}C${-r} ${r * .6} ${-r * .7} ${-r * .7} 0 ${-r * 1.3}C${r * .7} ${-r * .7} ${r} ${r * .6} 0 ${r}Z" fill="url(#aPetalDeep)"/><path d="M0 ${r}C${-r * 1.05} ${r * .7} ${-r * .8} ${-r * .2} ${-r * .3} ${-r * .5}Q0 0 ${r * .3} ${-r * .5}C${r * .8} ${-r * .2} ${r * 1.05} ${r * .7} 0 ${r}Z" fill="url(#aSepal)"/></g>`;

  // Roots that branch by themselves. seed keeps the shape the same every time
  const root = (x, y, a, len, w, seed, deep = 2, twigs = 6) => { const r = rnd(seed), go = (x, y, a, len, w, deep) => { const p = [[x, y]], n = 7; let out = ""; for (let i = 1; i <= n; i++) { a += (r() - .5) * .28 + (Math.PI / 2 - a) * .05; x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; p.push([x, y]); }
      if (deep) for (let i = 0; i < twigs; i++) { const k = 1 + Math.floor((i + r() * .7) / twigs * (n - 1)), s = i % 2 ? 1 : -1; out += go(p[k][0], p[k][1], Math.PI / 2 - s * (.75 + r() * .45), len * (.42 - .24 * k / n) * (.8 + r() * .5), Math.max(1.6, w * .3), deep - 1); }
      return out + ribbon(p, w, Math.max(.8, w * .16), "url(#aRoot)"); };
    return go(x, y, a, len, w, deep); };
  const soil = (y, bottom = 320, seed = 7) => { const r = rnd(seed); let s = ""; for (let i = 0; i < 46; i++) { const px = 14 + r() * 432, py = y + 14 + r() * (bottom - y - 20), q = 1 + r() * 3.4; s += `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(q * 1.4)}" ry="${f1(q)}" fill="${i % 3 ? "#2a1a0e" : "#b98f63"}" opacity="${i % 3 ? .4 : .5}"/>`; }
    return `<path d="M6 ${y + 4}C60 ${y - 6} 120 ${y + 6} 190 ${y}S330 ${y - 5} 454 ${y + 3}V${bottom - 12}Q454 ${bottom - 2} 442 ${bottom - 2}H18Q6 ${bottom - 2} 6 ${bottom - 12}Z" fill="url(#aSoil)"/>${s}<path d="M6 ${y + 4}C60 ${y - 6} 120 ${y + 6} 190 ${y}S330 ${y - 5} 454 ${y + 3}" fill="none" stroke="#5fae54" stroke-width="5" stroke-linecap="round"/>`; };
  // A curved plate with thin ends, for petals seen in cross-section. tilt pushes one end in and the other out
  const plate = (cx, cy, r, deg, span, thick, fill, tilt = 0, more = "") => { const up = [], dn = [], n = 12; for (let i = 0; i <= n; i++) { const k = i / n, t = (deg - 90 - span + 2 * span * k) * Math.PI / 180, m = r + tilt * (1 - 2 * k), e = thick / 2 * (.35 + .65 * Math.sin(Math.PI * k) ** .7); up.push([cx + Math.cos(t) * (m + e), cy + Math.sin(t) * (m + e)]); dn.unshift([cx + Math.cos(t) * (m - e), cy + Math.sin(t) * (m - e)]); }
    return `<path d="${through([...up, ...dn], true)}" fill="${fill}" ${more}/>`; };
  const anther = (x, y, s = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-2 -17C-13 -21 -15 14 -3 17ZM2 -17C13 -21 15 14 3 17Z" fill="url(#aGold)" stroke="#a86a12" stroke-width="1"/><path d="M-8 -10Q-10 0 -7 9M8 -10Q10 0 7 9" stroke="#a86a12" stroke-width="1.2" fill="none"/></g>`;
  const ovule = (x, y, r, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 ${-r}C${r} ${-r} ${r * 1.05} ${r * .8} ${r * .18} ${r}L0 ${r * .74}L${-r * .18} ${r}C${-r * 1.05} ${r * .8} ${-r} ${-r} 0 ${-r}Z" fill="url(#aOvule)" stroke="#b08a3e" stroke-width="1.2"/><ellipse cy="${-r * .05}" rx="${r * .42}" ry="${r * .55}" fill="#c9e2a0"/></g>`;
  // A flower cut from top to bottom. kind = where the ovary sits: hypo, peri or epi
  const cutFlower = (kind = "hypo") => { const peri = kind === "peri", epi = kind === "epi", y = peri ? 196 : epi ? 196 : 238, rim = peri ? 58 : epi ? 24 : 18, oy = peri ? 226 : epi ? 236 : 206; let s = ribbon([[230, 318], [229, 296], [230, 262]], 12, 13, "url(#aStem)");
  s += petal(230 - rim * .9, y, 150, 92, -46, "url(#aPetalDeep)") + petal(230 + rim * .9, y, 150, 92, 46, "url(#aPetalDeep)") + petal(230 - rim, y, 146, 84, -24) + petal(230 + rim, y, 146, 84, 24);
  for (const d of [-1, 1]) s += leaf(230 + d * rim * .9, y + 4, 92, 30, d < 0 ? 196 : -16, { fill: ["url(#aSepal)", "url(#aSepal)"], par: 1, vw: .8 });
  if (epi) s += `<path d="M200 192C184 232 196 282 230 284S276 232 260 192C246 200 214 200 200 192Z" fill="url(#aSepal)"/>`;
  else if (peri) s += `<path d="M166 190C166 246 190 274 230 274S294 246 294 190L280 190C280 234 262 256 230 256S180 234 180 190Z" fill="url(#aSepal)"/>`;
  else s += `<path d="M204 238C204 258 214 270 230 270S256 258 256 238C246 230 214 230 204 238Z" fill="url(#aSepal)"/>`;
  s += ribbon([[230, oy - 18], [231, oy - 70], [229, epi ? 96 : oy - 104]], 13, 7, "url(#aStyle)") + `<ellipse cx="230" cy="${oy}" rx="25" ry="${epi ? 34 : 31}" fill="url(#aOvary)" stroke="#48803a" stroke-width="1.500"/><ellipse cx="230" cy="${oy + 1}" rx="16" ry="21" fill="#2f5a2c"/>` + [[-7, -9, 90], [7, -9, -90], [-7, 9, 90], [7, 9, -90]].map(([a, b, r]) => ovule(230 + a, oy + 1 + b, 7, r)).join("") + (() => { const t = (epi ? 96 : oy - 104) - 6; return `<path d="M210 ${t}C208 ${t - 14} 222 ${t - 16} 230 ${t - 8}C238 ${t - 16} 252 ${t - 14} 250 ${t}C246 ${t + 10} 214 ${t + 10} 210 ${t}Z" fill="#e6d36a"/>` + [214, 222, 230, 238, 246].map((x) => `<circle cx="${x}" cy="${t - 7}" r="2.500" fill="#fff3b0"/>`).join(""); })();
  for (const d of [-1, 1]) for (const [a, h] of [[34, 96], [58, 78]]) { const x0 = 230 + d * (rim - (peri ? 4 : 2)), x1 = 230 + d * (peri ? (a < 50 ? 24 : 50) : a), y1 = y - h; s += ribbon([[x0, y], [(x0 + x1) / 2 + d * 3, (y + y1) / 2], [x1, y1]], 4, 3, "#f3f7dc") + anther(x1, y1 - 12, .95, d * 10); }
  return s; };
  // Things that travel along a line, one behind the other. d = the line, t = seconds for the whole way
  const flow = (d, n, t, dot) => Array.from({ length: n }, (_, i) => `<g class="a-flow" style="offset-path:path('${d}');--t:${t}s;--d:${f1(-i * t / n)}s">${typeof dot === "function" ? dot(i) : dot}</g>`).join("");
  // Cells of a slice under the microscope. All cells of one tissue are one path, so a tap on any cell picks the tissue.
  const dots = (list) => list.map(([x, y, r]) => `M${f1(x - r)} ${f1(y)}a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0Z`).join("");
  // round cells on circles round a centre: rings = [[distance, cell size], ...]; keep(x, y, r) says where cells may be
  const rounds = (cx, cy, rings, keep = () => true, seed = 5) => { const q = rnd(seed); return rings.flatMap(([R, r], k) => { const n = Math.max(1, Math.floor(2 * Math.PI * R / (2.12 * r))); return Array.from({ length: n }, (_, i) => { const a = (i + (k % 2) / 2) * 2 * Math.PI / n; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R, r * (.86 + q() * .16)]; }).filter(([x, y, z]) => keep(x, y, z)); }); };
  // round cells in rows, like a honeycomb
  const comb = (x0, y0, x1, y1, r, keep = () => true, seed = 5) => { const q = rnd(seed), out = []; let k = 0; for (let y = y0 + r; y <= y1 - r + .1; y += r * 1.84, k++) for (let x = x0 + r + (k % 2) * r; x <= x1 - r + .1; x += r * 2.1) { const z = r * (.86 + q() * .16); if (keep(x, y, z)) out.push([x, y, z]); } return out; };
  // one closed ring of brick-like cells between two distances
  const bricks = (cx, cy, r0, r1, n, gap = .5) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n + gap / r1, b = (i + 1) * 2 * Math.PI / n - gap / r1, P = (r, t) => `${f1(cx + Math.cos(t) * r)} ${f1(cy + Math.sin(t) * r)}`; return `M${P(r0, a)}L${P(r1, a)}L${P(r1, b)}L${P(r0, b)}Z`; }).join("");
  const tissue = (name, d, fill, line, w = 1, more = "") => `<path data-p="${name}" d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round" ${more}/>`;
  // a name outside the picture with a thin line to its part. Names of two lines: "Metaxylem|big, inner"
  const tag = (x, y, words, tx, ty, size = 14.5) => { const w = words.split("|"), left = x < tx; return `<path d="M${tx} ${ty}L${x + (left ? 3 : -3)} ${y}" fill="none" stroke="#8f97b5" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.200" fill="#8f97b5"/>` + w.map((t, i) => `<text x="${x}" y="${y + (i - (w.length - 1) / 2) * size * 1.12}" style="font-size:${size}px;text-anchor:${left ? "end" : "start"}">${t}</text>`).join(""); };
  return { dots, rounds, comb, bricks, tissue, tag, cutFlower, flow, through, ribbon, rnd, leaf, petal, flower, bud, root, soil, plate, anther, ovule, lin, rad };
})();
