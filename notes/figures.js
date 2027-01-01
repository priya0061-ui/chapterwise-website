// Labelled diagrams with an explanation below. The words stand in the page; the drawing comes from <chapter id>.figures.js.
// Fig("id", picture): parts of the picture are marked data-p="Name", and the list below has the same names.
const F = (() => {
  const css = document.createElement("style");
  css.textContent = `
.nf-pic svg{width:100%;max-width:580px;display:block;margin:4px auto 0;height:auto;overflow:visible}
.nf-pic [data-p]{cursor:pointer;transition:opacity .2s}
.nf-tip{font-size:.86em;opacity:.8;text-align:center;margin:6px 0 4px}
.nf ol.nf-list{padding-left:1.7em;margin:8px 0 0}
.nf ol.nf-list li{margin:0 0 6px;padding:2px 8px;border-radius:9px;cursor:pointer}
.nf ol.nf-list li.on{outline:2px solid currentColor}
.nf p{margin:8px 0 0}`;
  document.head.append(css);
  // Names use the colour of the page, so they are right in Dark and Light
  const T = (x, y, words, size = 14.5, more = "") => `<text x="${x}" y="${y}" style="fill:currentColor;font-weight:600;font-size:${size}px;text-anchor:middle;${more}">${words}</text>`;
  const tag = (...a) => Art.tag(...a).replace(/style="font-size/g, 'style="fill:currentColor;font-weight:600;font-size');
  const S = (name, d, fill, line = "none", w = 1.5, more = "") => `<path data-p="${name}" d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
  const D = (d, line, w = 1.5, more = "") => `<path d="${d}" fill="none" stroke="${line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" pointer-events="none" ${more}/>`;
  const G = (name, inner, more = "") => `<g data-p="${name}" ${more}>${inner}</g>`;
  const mirror = (cx, g) => g + `<g transform="translate(${2 * cx} 0) scale(-1 1)">${g}</g>`;
  const BONE = "#f6e8cb", EDGE = "#a5824e";
  // one long bone with two round ends
  const bone = (x1, y1, x2, y2, w, a = 1.5, b = a) => { const l = Math.hypot(x2 - x1, y2 - y1), t = Math.atan2(y2 - y1, x2 - x1) * 57.296, h = w / 2, r = h * a, q = h * b;
    return `<path transform="translate(${x1} ${y1}) rotate(${t.toFixed(1)})" d="M${r * .9} ${-r * 1.15}C${-r * .5} ${-r * 1.5} ${-r * .9} ${-r * .1} ${-r * .15} 0C${-r * .9} ${r * .1} ${-r * .5} ${r * 1.5} ${r * .9} ${r * 1.15}Q${r * 2} ${h} ${l * .3} ${h * .95}L${l * .7} ${h * .95}Q${l - q * 2} ${h} ${l - q * .9} ${q * 1.15}C${l + q * .5} ${q * 1.5} ${l + q * .9} ${q * .1} ${l + q * .15} 0C${l + q * .9} ${-q * .1} ${l + q * .5} ${-q * 1.5} ${l - q * .9} ${-q * 1.15}Q${l - q * 2} ${-h} ${l * .7} ${-h * .95}L${l * .3} ${-h * .95}Q${r * 2} ${-h} ${r * .9} ${-r * 1.15}Z" fill="${BONE}" stroke="${EDGE}" stroke-width="1.6"/>`; };
  const arrow = (x1, y1, x2, y2, c, w = 3) => { const t = Math.atan2(y2 - y1, x2 - x1), k = 4 + w * 2.2, f = (o) => `${(x2 - k * Math.cos(t + o)).toFixed(1)} ${(y2 - k * Math.sin(t + o)).toFixed(1)}`;
    return `<g pointer-events="none"><path d="M${x1} ${y1}L${(x2 - k * .6 * Math.cos(t)).toFixed(1)} ${(y2 - k * .6 * Math.sin(t)).toFixed(1)}" stroke="${c}" stroke-width="${w}" fill="none"/><path d="M${x2} ${y2}L${f(.45)}L${f(-.45)}Z" fill="${c}"/></g>`; };
  // turns, slides or swings a part for ever
  const move = (type, values, dur, inner, more = "") => `<g>${inner}<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" repeatCount="indefinite" ${more}/></g>`;
  // a right hand seen from its back: the fingers go round to the right and behind, the thumb points up
  const hand = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#9a5b34" stroke-width="2" stroke-linejoin="round"><path d="M-78 -16H-40V46H-78Z" fill="#7da7ff" stroke="#2c4a9a"/><path d="M-42 -14C-30 -30 -16 -34 -10 -48C-6 -66 -10 -84 2 -86C16 -88 18 -66 16 -46L16 -26H34C48 -26 48 -8 40 -8C50 -6 50 11 40 11C49 13 48 29 38 29C46 31 44 46 34 46H-42Z" fill="#f6c9a0"/><path d="M40 -8H18M40 11H18M38 29H18" fill="none"/></g>`;
  return { ...Art, arrow, move, hand, T, tag, S, D, G, mirror, bone, BONE, EDGE };
})();
function Fig(id, picture) {
  const box = document.getElementById(id); if (!box) return;
  const card = box.closest(".nf"), list = [...card.querySelectorAll("li[data-n]")];
  box.innerHTML = `<svg viewBox="0 0 460 ${box.dataset.h || 320}" role="img" aria-label="${box.dataset.label}">${picture}</svg>`;
  const parts = [...box.querySelectorAll("[data-p]")];
  let now = "";
  const pick = (name) => { now = now === name ? "" : name; // the same part again: everything back
    parts.forEach((p) => p.style.opacity = !now || p.dataset.p === now ? "" : .22);
    list.forEach((li) => li.classList.toggle("on", li.dataset.n === now)); };
  parts.forEach((p) => p.addEventListener("click", (e) => { e.stopPropagation(); pick(p.dataset.p); }));
  list.forEach((li) => li.addEventListener("click", () => pick(li.dataset.n)));
}
