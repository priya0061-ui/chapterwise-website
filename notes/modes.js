// Dark and Light mode for every chapter. It must load in the <head>, so the page never flashes the wrong colours.
// Dark is the look in ncert-notes.css and same-format.css, with the purple of evening.css. Light is the magazine look in modes.css.
// The first time it matches the device. A choice is saved as "notes-mode". The button is in the bar of the main website (script.js),
// or at the top of the chapter when the chapter is opened on its own.
(() => {
  // Links to a topic of the same page do not fill the Back button: Back leaves the chapter at once
  document.addEventListener("click", (e) => { const a = e.target.closest?.('a[href^="#"]'); if (a && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && a.getAttribute("href").length > 1) { e.preventDefault(); location.replace(a.getAttribute("href")); } });
  const root = document.documentElement, id = location.pathname.split("/").pop().replace(".html", "");
  const SUBJECTS = {
    chemistry: ["solutions", "d-and-f-block", "coordination-compounds", "haloalkanes-haloarenes", "alcohols-phenols-ethers", "electrochemistry", "chemical-kinetics", "aldehydes-ketones-carboxylic-acids", "amines", "biomolecules-chemistry", "equilibrium", "basic-concepts-chemistry", "structure-of-atom", "periodicity", "chemical-bonding", "thermodynamics", "redox-reactions", "organic-basics", "hydrocarbons", "p-block", "practical-chemistry"],
    physics: ["electric-charges-fields", "electrostatic-potential", "current-electricity", "moving-charges", "magnetism-matter", "electromagnetic-induction", "alternating-current", "electromagnetic-waves", "ray-optics", "wave-optics", "dual-nature", "atoms", "nuclei", "semiconductors", "units-measurements", "motion-straight-line", "motion-plane", "laws-motion", "work-energy-power", "rotational-motion", "gravitation", "solids-mechanical", "fluids-mechanical", "thermal-properties", "thermodynamics-physics", "kinetic-theory", "oscillations", "waves", "experimental-skills"],
    maths: ["limits-continuity-differentiability", "derivatives-practice", "integrals", "application-of-integrals", "matrices", "determinants", "relations-and-functions", "inverse-trigonometric-functions", "differential-equations", "linear-programming", "vector-algebra", "three-dimensional-geometry", "probability", "sets", "relations-and-functions-11", "trigonometric-functions", "complex-numbers", "linear-inequalities", "permutations-and-combinations", "binomial-theorem", "sequences-and-series", "straight-lines", "conic-sections", "three-dimensional-geometry-11", "limits-and-derivatives", "statistics", "probability-11"],
  };
  root.dataset.subject = Object.keys(SUBJECTS).find((s) => SUBJECTS[s].includes(id)) || "biology";

  const here = document.currentScript.src, folder = here.slice(0, here.lastIndexOf("/") + 1), version = here.split("?")[1] || "";
  const add = (tag, about) => document.head.append(Object.assign(document.createElement(tag), about));
  add("link", { rel: "stylesheet", href: `${folder}modes.css?${version}` });
  add("link", { rel: "stylesheet", href: `${folder}light-drawings.css?${version}` });
  add("link", { rel: "stylesheet", href: `${folder}evening.css?${version}` });
  add("script", { src: `${folder}phone.js?${version}` });
  // On a phone, moving dots take small steps, not one at every frame, so the phone has less to draw
  if (matchMedia("(pointer: coarse)").matches) add("style", { textContent: ".a-flow.a-flow{animation-timing-function:steps(150)}" });
  if (root.dataset.subject === "biology") add("script", { src: `${folder}soft.js?${version}` }); // soft shading for the drawings

  // Only drawings on the screen move. Before, all the drawings of a chapter moved at the same time, and phones became slow
  addEventListener("DOMContentLoaded", () => {
    const known = new WeakSet(), awake = new Set(), moves = "animate,animateTransform,animateMotion", touch = matchMedia("(pointer: coarse)").matches;
    const rest = (svg, on) => { svg.classList.toggle("resting", on); try { if (on || touch && svg.querySelector(moves)) svg.pauseAnimations(); else svg.unpauseAnimations(); } catch { /* not drawn yet */ } };
    const eye = new IntersectionObserver((list) => list.forEach(({ target: svg, isIntersecting: seen }) => { if (seen) awake.add(svg); else awake.delete(svg); svg.style.willChange = seen && svg.querySelector(moves) ? "transform" : ""; rest(svg, !seen); }), { rootMargin: "80px" });
    // On a phone they also wait while the page is being scrolled
    let timer = 0, before = 0;
    // On a phone, moving dots take 24 steps a second. Drawing them at every frame keeps a small phone busy all the time
    if (touch) setInterval(() => {
      const now = performance.now(), passed = Math.min(now - before, 100) / 1000; before = now;
      if (!timer && !document.hidden) awake.forEach((svg) => { if (svg.isConnected && svg.querySelector(moves)) svg.setCurrentTime(svg.getCurrentTime() + passed); });
    }, 42);
    if (touch) addEventListener("scroll", () => { if (!timer) awake.forEach((svg) => rest(svg, true)); clearTimeout(timer); timer = setTimeout(() => { timer = 0; awake.forEach((svg) => rest(svg, false)); }, 180); }, { passive: true });
    const look = () => document.querySelectorAll("svg").forEach((svg) => { if (known.has(svg) || svg.ownerSVGElement) return; known.add(svg); eye.observe(svg); });
    let wait = 0;
    new MutationObserver(() => { if (!wait) wait = setTimeout(() => { wait = 0; look(); }, 200); }).observe(document.body, { childList: true, subtree: true });
    look();
  });

  // A chapter is put into its final form after it has loaded (same-format.js, the saved place, the PYQ counts).
  // Until then only the plain background shows. Before, the old layout flashed for a moment
  root.classList.add("opening");
  add("style", { textContent: "html.opening{background:#1a1a3a}html.opening.lt{background:#fff}html.opening body{opacity:0!important}" +
    "html.opening::before{content:'Opening the chapter…';position:fixed;inset:40% 0 auto;text-align:center;font:600 17px/1.5 Nunito,'Segoe UI',sans-serif;color:#d3c4d6;opacity:0;animation:opening .3s .5s forwards}html.opening.lt::before{color:#55625b}@keyframes opening{to{opacity:1}}" });
  const show = () => root.classList.remove("opening");
  addEventListener("DOMContentLoaded", () => setTimeout(show, 2500)); // a slow connection: do not wait for the letters any longer
  setTimeout(show, 6000);

  // Every Listen button speaks through here.
  // The most natural voice of this browser is taken, at nearly normal speed (a slowed-down voice sounds broken),
  // signs are read as words, and long texts go sentence by sentence, because Chrome stops an online voice after about 15 seconds.
  const sy = window.speechSynthesis;
  if (sy && window.SpeechSynthesisUtterance) {
    const plain = sy.speak.bind(sy), halt = sy.cancel.bind(sy);
    let turn = 0;
    const LIKE = [/neerja.*natural/i, /natural.*en[-_ ]?in|india.*natural|natural.*india/i, /natural/i, /google uk english female/i, /google.*english/i, /heera/i, /zira/i];
    const best = () => {
      const all = sy.getVoices().filter((v) => /^en/i.test(v.lang));
      for (const like of LIKE) { const v = all.find((x) => like.test(x.name)); if (v) return v; }
      return all.find((v) => /en[-_]IN/i.test(v.lang)) || all[0] || null;
    };
    const GREEK = { "ω": "omega", "Ω": "ohm", "θ": "theta", "φ": "phi", "λ": "lambda", "µ": "mu", "μ": "mu", "π": "pi", "ε": "epsilon", "ν": "nu", "ρ": "rho", "σ": "sigma", "τ": "tau", "α": "alpha", "β": "beta", "γ": "gamma", "η": "eta", "Δ": "delta ", "Φ": "phi" };
    const words = (t) => t.replace(/[{}_]/g, " ").replace(/√/g, " root of ").replace(/°/g, " degrees").replace(/²/g, " squared").replace(/³/g, " cubed").replace(/₀/g, " nought")
      .replace(/∝/g, " is proportional to ").replace(/×/g, " times ").replace(/=/g, " equals ").replace(/−|–(?=\d)/g, " minus ").replace(/\+/g, " plus ").replace(/(\w)\s*\/\s*(\w|\()/g, "$1 over $2")
      .replace(/[ωΩθφλµμπενρστηαβγΔΦ]/g, (c) => ` ${GREEK[c]} `).replace(/\s*[—–]\s*/g, ", ").replace(/\s+([.,;:?!])/g, "$1").replace(/\s+/g, " ").trim();
    const parts = (t) => (t.match(/[^.!?]+(?:[.!?]+(?!\s|$)[^.!?]*)*[.!?]*\s*/g) || [t]).reduce((list, x) => {
      if (list.length && (list.at(-1) + x).length < 170) list[list.length - 1] += x; else list.push(x);
      return list;
    }, []);
    sy.cancel = () => { turn++; halt(); };
    sy.speak = async (asked) => {
      const mine = ++turn;
      await ready;
      if (mine !== turn) return;
      let voice = best(); const text = words(asked.text), list = voice && !voice.localService ? parts(text) : [text];
      const say = (k) => {
        if (mine !== turn) return;
        const u = new SpeechSynthesisUtterance(list[k]);
        if (voice) u.voice = voice;
        u.lang = voice ? voice.lang : "en-IN";
        u.rate = .96;
        u.onend = () => { if (mine !== turn) return; if (k + 1 < list.length) say(k + 1); else asked.onend?.(new Event("end")); };
        u.onerror = () => { if (mine !== turn) return; const own = voice && !voice.localService && sy.getVoices().find((v) => v.localService && /^en/i.test(v.lang)); if (own) { voice = own; say(k); } else (asked.onerror || asked.onend)?.call(asked, new Event("end")); };
        sy.now = u; // kept, or Chrome may forget it before it ends
        plain(u);
      };
      say(0);
    };
    // Online voices join the list a moment later. Wait for them once (at most 1.5 seconds), so one chapter does not mix two voices.
    const ready = new Promise((go) => {
      const look = () => { if (sy.getVoices().some((v) => !v.localService && /^en/i.test(v.lang))) go(); };
      sy.addEventListener?.("voiceschanged", look); look(); setTimeout(go, 1500);
    });
    addEventListener("pagehide", () => sy.cancel());
  }

  let dressed = false;
  // Things that only Light mode needs: its fonts and the little character
  function dress() {
    if (dressed || !document.body) return;
    dressed = true;
    add("link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400..700;1,400&family=Young+Serif&display=swap" });
    const file = Object.assign(document.createElement("script"), { src: `${folder}buddies.js?${version}` });
    file.onload = () => { if (BUDDIES[id]) document.body.insertAdjacentHTML("beforeend", BUDDIES[id]); };
    document.head.append(file);
  }

  function setMode(mode) {
    const light = mode === "light";
    root.dataset.theme = light ? "light" : "dark";
    root.classList.toggle("lt", light);
    if (light) dress();
    document.querySelectorAll("#modes button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === root.dataset.theme)));
  }

  // Until someone taps Dark or Light, the notes follow their phone or laptop
  const deviceIsLight = matchMedia("(prefers-color-scheme: light)");
  const firstMode = () => {
    let saved = null;
    try { saved = localStorage.getItem("notes-mode"); } catch { /* storage is blocked */ }
    return saved || (deviceIsLight.matches ? "light" : "dark");
  };
  setMode(firstMode());
  deviceIsLight.addEventListener("change", () => setMode(firstMode()));
  // The main website says when its button is tapped
  addEventListener("message", (e) => { if (e.source === parent && e.data?.notesMode) setMode(e.data.notesMode); });

  addEventListener("DOMContentLoaded", () => {
    // Light mode folds the practice questions under a button. PYQs stay open.
    document.querySelectorAll(".cc-practice, .practice").forEach((box) => {
      if (box.parentElement.closest(".cc-practice, .practice")) return;
      const section = box.closest("section");
      if (!section || /pyq|previous year/i.test(section.id + (section.querySelector("h2")?.textContent || ""))) return;
      const count = box.querySelectorAll(".opts").length;
      if (!count) return;
      box.classList.add("folds");
      const button = Object.assign(document.createElement("button"), { type: "button", className: "testgo", textContent: `Test yourself: ${count} questions` });
      button.setAttribute("aria-expanded", "false");
      button.onclick = () => button.setAttribute("aria-expanded", String(box.classList.toggle("open")));
      box.before(button);
    });
    // After the explanation come the short facts
    document.querySelectorAll(".stack").forEach((stack) => {
      const last = [...stack.querySelectorAll(":scope > .read")].at(-1);
      if (last?.nextElementSibling) last.insertAdjacentHTML("afterend", `<div class="again">${/solutions|coordination|haloalkanes|alcohols/.test(location.pathname) ? "Step by step" : "Quick revision"}</div>`);
    });
    if (self === top) {
      document.body.insertAdjacentHTML("afterbegin", `<div id="modes" role="group" aria-label="Page colour"><button type="button" data-mode="dark">Dark</button><button type="button" data-mode="light">Light</button></div>`);
      document.getElementById("modes").onclick = (e) => {
        const mode = e.target.dataset.mode;
        if (!mode) return;
        try { localStorage.setItem("notes-mode", mode); } catch { /* storage is blocked */ }
        setMode(mode);
      };
    }
    setMode(root.dataset.theme);
  });

  // Each PYQ section (CUET PYQs, NEET PYQs) shows at most 30 PYQs, the newest.
  // The others stay in the file and are only hidden, so saved answers keep their place. PYQs inside a topic are left alone.
  const MAX = 30;
  const isPyqSection = (s) => /pyq|previous year/i.test(s.id + " " + (s.querySelector("h2")?.textContent || ""));
  function trimPyqs() {
    try { if (localStorage.getItem("pyq-trim") === "off") return; } catch { /* storage is blocked */ }
    if (window.PYQS_TRIMMED) return; // ncert-notes.js has done it for its chapters
    const YR = /(NEET|AIPMT|CUET|AIIMS|PYQ)[^<>\n]{0,25}?(19|20)\d\d/;
    const tagOf = (c, g) => { const t = [...c.querySelectorAll(".tag,small,.yr,.year")].map((e) => e.textContent).join(" ") || c.textContent.replace(g.textContent, ""); return (t.match(YR) || [""])[0]; };
    const groups = [...document.querySelectorAll("button")].map((b) => b.parentElement).filter((p, i, a) => a.indexOf(p) === i && p.querySelectorAll(":scope>button").length === 4);
    const bySection = new Map();
    groups.forEach((g) => {
      let c = g;
      for (let k = 0; k < 6 && c.parentElement; k++) {
        c = c.parentElement;
        if (c.querySelectorAll("button").length > 7) return;
        const tag = tagOf(c, g);
        if (!tag) continue;
        const s = c.closest("section");
        if (!s || !isPyqSection(s) || /JEE/.test(tag) || c.closest('[data-sec="pyqjee"]')) return;
        if (!bySection.has(s)) bySection.set(s, []);
        bySection.get(s).push({ c, year: +tag.match(/(19|20)\d\d/)[0], at: bySection.get(s).length });
        return;
      }
    });
    let changed = false;
    bySection.forEach((cards, s) => {
      if (cards.length <= MAX) return;
      changed = true;
      const keep = new Set([...cards].sort((a, b) => b.year - a.year || a.at - b.at).slice(0, MAX));
      cards.forEach((x) => { if (!keep.has(x)) { x.c.hidden = true; x.c.style.setProperty("display", "none", "important"); } });
      // A count written in the section itself, like "40 real NEET questions"
      s.querySelectorAll("p, .intro, h3").forEach((p) => {
        for (const t of [...p.childNodes].filter((n) => n.nodeType === 3)) t.textContent = t.textContent.replace(new RegExp("\\b" + cards.length + "\\b"), MAX);
      });
    });
    if (!changed) return;
    // Close the gaps that the put-away PYQs leave in the question numbers
    let before = 0, now = 0;
    groups.forEach((g) => {
      let c = g, node = null;
      for (let k = 0; k < 6 && c.parentElement && !node; k++) {
        c = c.parentElement;
        if (c.querySelectorAll("button").length > 7) break;
        const walk = document.createTreeWalker(c, 4);
        let t; while ((t = walk.nextNode()) && !t.data.trim());
        if (t && !g.contains(t) && /^\s*Q?\d+\s*\.?\s*$/.test(t.data)) node = t;
      }
      if (!node) return;
      const old = +node.data.match(/\d+/)[0], away = !!g.closest("[hidden]");
      now = old === before + 1 ? now + (away ? 0 : 1) : old - (away ? 1 : 0);
      before = old;
      if (!away && now !== old) node.data = node.data.replace(/\d+/, now);
    });
    // Counts that were written before some PYQs were put away
    const shown = (box) => [...box.querySelectorAll(".opts")].filter((o) => !o.closest("[hidden]")).length;
    document.querySelectorAll(".testgo").forEach((b) => { const box = b.nextElementSibling; if (box) b.textContent = `Test yourself: ${shown(box)} questions`; });
    document.querySelectorAll(".cc-ph h3[data-name]").forEach((h) => {
      const box = h.closest(".cc-ph")?.parentElement; if (!box) return;
      const real = [...box.querySelectorAll(".tag.py")].filter((t) => !t.closest("[hidden]")).length, all = shown(box);
      h.textContent = (all === real ? `${h.dataset.name} · ${real} questions` : `Practice: ${h.dataset.name} · ${real ? `${all - real} questions and ${real} ${real > 1 ? "PYQs" : "PYQ"}` : `${all} questions`}`);
    });
    dispatchEvent(new Event("pyqs-trimmed"));
  }
  // PYQ sections are kept aside with a ★ instead of a number, and My score has no number
  function asideNumbers() {
    document.querySelectorAll("section").forEach((s) => {
      const h = s.querySelector("h2");
      if (!h) return;
      const words = s.id + " " + h.textContent;
      const num = s.querySelector(":scope > .sh .n, :scope > header .num, :scope > .cc-sh .cc-n, :scope > .wrap > header .num, :scope > .wrap > .sh .n");
      if (!num) return;
      if (/my score|^results|^score/i.test(s.id + " " + h.textContent.trim()) || /my score/i.test(h.textContent)) num.remove();
      else if (/pyq|previous year|neetjee/i.test(words)) num.textContent = "★";
    });
  }
  // The heading already says Practice, so the same word is not repeated on every question
  function plainTags() {
    document.querySelectorAll(".practice .tag, .cc-practice .tag").forEach((t) => t.classList.toggle("same", /^practice$/i.test(t.textContent.trim())));
  }
  addEventListener("load", () => {
    setTimeout(() => { try { trimPyqs(); asideNumbers(); plainTags(); } catch (e) { show(); throw e; } });
    document.fonts.ready.then(() => setTimeout(show, 120)); // keep.js goes to the saved place for the last time after 80
  });
})();
