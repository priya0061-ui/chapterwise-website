// Drawings whose parts have names beside them. Draw.show("box id", picture, labels, words): parts of the picture are groups marked data-p="Name",
// labels = [[name, x, y, tx, ty], ...] (a | starts a new line), words = { name: "what it does" }.
// A tap on a part, or on its name, explains it and makes the others pale. The same tap again brings everything back.
const Draw = (() => {
  const css = document.createElement("style");
  css.textContent = `
.draw svg{width:100%;max-width:600px;display:block;margin:0 auto;height:auto;overflow:visible}
.draw .names text{fill:currentColor;font-weight:650}
.draw .names path{stroke:currentColor;opacity:.5}
.draw [data-p],.draw .names g{cursor:pointer;transition:opacity .2s}
.draw .names g.on text{text-decoration:underline;text-underline-offset:3px}
.draw .steptext{min-height:3.2em;margin:10px auto 0;max-width:600px;text-align:center}
.beats{transform-box:fill-box;transform-origin:50% 60%;animation:beats 1.6s ease-in-out infinite}
@keyframes beats{0%,50%,100%{transform:scale(1)}16%{transform:scale(1.022)}30%{transform:scale(.995)}}
@media (prefers-reduced-motion:reduce){.beats{animation:none}}`;
  document.head.append(css);
  const lines = (words, x, y, size, side, more = "") => words.split("|").map((w, i, all) => `<text x="${x}" y="${y + (i - (all.length - 1) / 2) * size * 1.08}" style="font-size:${size}px;text-anchor:${side};${more}" dominant-baseline="central">${w}</text>`).join("");
  // small dots that travel slowly along a path: blood, hormones
  const go = (d, n, seconds, colour, r = 4.5) => Array.from({ length: n }, (_, i) => `<circle r="${r}" fill="${colour}" pointer-events="none"><animateMotion path="${d}" dur="${seconds}s" begin="${(-i * seconds / n).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join("");
  const show = (id, picture, labels, words, o = {}) => {
    const box = document.getElementById(id), size = o.size || 15; if (!box) return;
    box.classList.add("draw");
    box.innerHTML = `<svg viewBox="${o.view || "0 0 460 360"}" role="img" aria-label="${box.dataset.label}">${picture}<g class="names">${labels.map(([n, x, y, tx, ty]) => { const s = x < tx ? "start" : "end", wide = Math.max(...n.split("|").map((w) => w.length)) * size * .56 + 4;
      return `<g data-n="${n.replace(/\|/g, " ")}"><path d="M${s === "start" ? x + wide : x - wide} ${y}L${tx} ${ty}" fill="none" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.4" fill="currentColor"/>${lines(n, x, y, size, s)}</g>`; }).join("")}</g></svg><p class="steptext" aria-live="polite">Tap a part, or tap its name.</p>`;
    const all = [...box.querySelectorAll("[data-p]")], list = [...box.querySelectorAll("[data-n]")], text = box.querySelector(".steptext");
    let now = "";
    const pick = (n) => { now = now === n ? "" : n;
      all.forEach((p) => p.style.opacity = !now || p.dataset.p === now ? "" : .25);
      list.forEach((g) => { g.classList.toggle("on", g.dataset.n === now); g.style.opacity = !now || g.dataset.n === now ? "" : .35; });
      text.innerHTML = now ? `<b>${now}:</b> ${words[now]}` : "Tap a part, or tap its name."; };
    all.forEach((p) => p.addEventListener("click", () => pick(p.dataset.p)));
    list.forEach((g) => g.addEventListener("click", () => pick(g.dataset.n)));
  };
  return { show, go, lines };
})();
