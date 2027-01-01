// Keeps two things in this browser (and, at the end, helps taps on pictures), so a reload or closing the page loses nothing:
// 1. the answers you tapped, on the chapters that do not save them in their own code
// 2. the place where you stopped reading, on every chapter
// It must be the last script on the page.
(() => {
  const id = location.pathname.split("/").pop().replace(".html", "");
  const load = (name) => { try { return JSON.parse(localStorage.getItem(name)) || {}; } catch { return {}; } };
  const save = (name, what) => { try { localStorage.setItem(name, JSON.stringify(what)); } catch { /* storage is blocked */ } };

  // ---------- Answers ----------

  const RIGHT = ".right, .ok, .r", WRONG = ".wrong, .no, .w";
  const groups = () => [...document.querySelectorAll(".opts")];

  // Each question is saved under its own words, so new questions in the chapter never mix up old answers
  function nameOf(opts) {
    const card = opts.closest(".cc-q").cloneNode(true);
    card.querySelectorAll(".opts, button, .h, .ex, .xp, .why, .sol").forEach((el) => el.remove()); // numbers and explanations are not part of the name
    const words = card.textContent.replace(/^\s*\d+\.\s*/, "") + "|" + [...opts.querySelectorAll("button")].map((b) => (b.querySelector("span") || b).textContent).join("|");
    let number = 7;
    for (const c of words.replace(/[\s✓✗✔✘]+/g, "")) number = (number * 31 + c.codePointAt(0)) | 0;
    return (number >>> 0).toString(36);
  }
  // The names in order. The same question twice gets "-2" the second time
  function named() {
    const seen = {};
    return groups().map((opts) => {
      const name = nameOf(opts);
      seen[name] = (seen[name] || 0) + 1;
      return [seen[name] > 1 ? `${name}-${seen[name]}` : name, opts];
    });
  }
  const tapped = (opts) => [...opts.querySelectorAll("button")].findIndex((b, i, all) =>
    b.matches(WRONG) || (b.matches(RIGHT) && !all.some((x) => x.matches(WRONG))));

  const again = new Map(); // questions that were reset, on the pages that take only one answer
  const place = "answers-" + id;
  if (document.documentElement.classList.contains("cc-built") && id !== "d-and-f-block") {
    const saved = load(place);
    if (Object.keys(saved).length) {
      const missing = named().filter(([name, opts]) => name in saved && tapped(opts) < 0);
      missing.forEach(([name, opts]) => {
        const button = opts.querySelectorAll("button")[saved[name]];
        if (button) button.click();
      });
    }
    let waiting;
    const saveAll = () => {
      const now = {};
      named().forEach(([name, opts]) => { const i = tapped(opts); if (i >= 0) now[name] = i; });
      save(place, now);
    };
    document.addEventListener("click", (event) => {
      if (!event.target.closest("button")) return;
      clearTimeout(waiting);
      waiting = setTimeout(saveAll, 60);
    });
    addResets((box) => {
      box.querySelectorAll(".opts").forEach(clear);
      saveAll();
    });
  }

  // "Reset" in every practice box, to answer its questions again. The page stays exactly where it is
  function addResets(forget) {
    document.querySelectorAll(".cc-ph").forEach((head) => {
      if (head.querySelector(".cc-reset")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cc-reset";
      button.textContent = "Reset";
      button.onclick = () => forget(head.parentElement);
      head.append(button);
    });
  }

  // Takes the colours and the explanation off one question
  function clear(opts) {
    if (tapped(opts) < 0) return;
    const card = opts.closest(".cc-q"), buttons = [...opts.querySelectorAll("button")], words = card.querySelector(".ex, .xp, .why, .sol");
    if (buttons[0].matches("[data-o]")) { // these pages never take a second answer themselves, so keep what is needed to give it (see below)
      again.set(opts, { right: buttons.findIndex((b) => b.matches(RIGHT)), why: words.innerHTML.replace(/^\s*<b[^>]*>(Correct|Not quite)\.<\/b>( The answer is [A-D]\.)?\s*/, "") });
      words.remove();
    } else if (words) words.classList.remove("show", "s");
    buttons.forEach((b) => { b.classList.remove("right", "ok", "r", "wrong", "no", "w"); b.disabled = false; });
    card.classList.remove("done");
    delete card.dataset.done;
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".opts [data-o]"), opts = button && button.closest(".opts"), known = opts && again.get(opts);
    if (!known) return;
    again.delete(opts);
    const buttons = [...opts.querySelectorAll("button")], good = buttons[known.right] === button, words = document.createElement("div");
    buttons[known.right].classList.add("ok");
    if (!good) button.classList.add("no");
    words.className = "ex";
    words.innerHTML = `${good ? "<b>Correct.</b>" : `<b class="n">Not quite.</b> The answer is ${"ABCD"[known.right]}.`} ${known.why}`;
    opts.after(words);
  }, true);

  // The d- and f-Block page keeps its answers itself
  if (id === "d-and-f-block") {
    const forget = (box) => window.forgetAnswers([...box.querySelectorAll("li.q[id]")].map((q) => +q.id.slice(1)));
    addResets(forget);
  }

  // ---------- Calm pictures ----------

  // The words of a picture go under its buttons, so a longer text never pushes the buttons away from your finger
  if (id !== "electrostatic-potential") document.querySelectorAll(".steptext").forEach((words) => {
    const buttons = (row) => row && row.querySelector("button") && !row.querySelector("svg,p,h3,h4");
    while (buttons(words.nextElementSibling)) words.nextElementSibling.after(words);
  });

  // Tap the same part again (or tap twice, or tap an empty place) and the whole picture is back to normal
  const normal = new Map(); // how each picture looked in the beginning
  document.querySelectorAll("svg [data-p]").forEach((part) => {
    const box = part.closest("svg").parentElement;
    if (normal.has(box) || !box.querySelector(".steptext") || !box.querySelector(".chip[data-n]")) return;
    const looks = [...box.querySelectorAll("[data-p],[data-b]")].map((p) => [p, p.style.opacity]);
    normal.set(box, { looks, words: box.querySelector(".steptext").innerHTML });
  });
  let checking = false;
  document.addEventListener("click", (event) => {
    const box = [...normal.keys()].find((b) => b.contains(event.target));
    if (!box || checking || !event.target.closest("svg,.chip")) return;
    checking = true;
    const chosen = () => box.querySelector(".chip.solid"), before = chosen(), words = box.querySelector(".steptext");
    setTimeout(() => {
      checking = false;
      const now = chosen();
      if (!now) return;
      if (now !== before && event.detail < 2) {
        words.insertAdjacentHTML("beforeend", ` <small style="opacity:.75">Tap it again to see the whole picture.</small>`);
        return;
      }
      const start = normal.get(box);
      start.looks.forEach(([part, opacity]) => { part.style.opacity = opacity; });
      now.classList.remove("solid");
      words.innerHTML = start.words;
    });
  }, true);

  // ---------- Your place ----------

  const spot = "place-" + id;
  let touched = false; // once you scroll yourself, the page never moves on its own
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((name) => addEventListener(name, () => { touched = true; }, { passive: true, capture: true }));

  const topics = () => [...document.querySelectorAll("section[id]")].filter((s) => s.getClientRects().length);
  function go() {
    if (touched) return;
    const { topic, down } = load(spot);
    // From the search the address can say "topic/small heading"
    const [first, ...heading] = decodeURIComponent(location.hash.slice(1)).split("/");
    const wanted = first || topic;
    let el = wanted && document.getElementById(wanted);
    if (el && heading.length) el = [...el.querySelectorAll("h3, h4")].find((h) => h.textContent.replace(/\s+/g, " ").includes(heading.join("/"))) || el;
    if (!el) return;
    if (location.hash) { // below the row of topics, which stays at the top
      const bar = document.querySelector("nav.toc, .cc-toc");
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - (bar ? bar.offsetHeight : 0) - 14, behavior: "instant" });
    }
    else scrollTo({ top: el.getBoundingClientRect().top + scrollY + Math.min(down, el.offsetHeight), behavior: "instant" });
  }
  let ready = false, timer;
  function remember() {
    if (!ready || !innerWidth) return;
    const all = topics();
    if (!all.length) return; // the chapter is being closed and has no size any more: keep the place that was saved
    const now = all.filter((s) => s.getBoundingClientRect().top <= 120).pop();
    if (now) save(spot, { topic: now.id, down: Math.round(-now.getBoundingClientRect().top) });
    else try { localStorage.removeItem(spot); } catch { /* storage is blocked */ }
  }
  addEventListener("scroll", () => { clearTimeout(timer); timer = setTimeout(remember, 250); }, { passive: true });
  addEventListener("pagehide", remember);

  history.scrollRestoration = "manual";
  // The letters and pictures change the length of the page while it loads, so go there again when they are in
  setTimeout(go);
  addEventListener("pyqs-trimmed", () => setTimeout(go)); // modes.js puts old PYQs away a moment later
  addEventListener("load", () => {
    go();
    document.fonts.ready.then(() => setTimeout(() => { go(); ready = true; }, 80));
  });

  // ---------- Taps on pictures ----------

  // Every line that belongs to a part answers a tap, also the thin ones
  const css = document.createElement("style");
  css.textContent = `svg [data-p] [pointer-events="none"],svg [data-p][pointer-events="none"]{pointer-events:visiblePainted}`;
  document.head.append(css);

  // A tap on a name in the picture, or close to a thin part, counts as a tap on that part
  const plain = (words) => words.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  function labelOf(text) { // a long name stands in two or three lines, one under the other
    const lines = [text], x = text.getAttribute("x"), same = (el) => el && el.tagName === "text" && el.getAttribute("x") === x;
    while (same(lines[0].previousElementSibling)) lines.unshift(lines[0].previousElementSibling);
    while (same(lines.at(-1).nextElementSibling)) lines.push(lines.at(-1).nextElementSibling);
    return [plain(text.textContent), plain(lines.map((el) => el.textContent).join(" "))];
  }
  function partCalled(labels, things, nameOfThing) {
    for (const label of labels) for (const fits of [(n) => n === label, (n) => label.length > 3 && (n.startsWith(label) || label.startsWith(n) && n.length > 3)]) {
      const found = things.find((el) => fits(plain(nameOfThing(el))));
      if (found) return found;
    }
  }
  document.addEventListener("click", (e) => {
    const svg = e.target.closest?.("svg");
    if (!svg || e.target.closest("[data-p],button,a")) return;
    const parts = [...svg.querySelectorAll("[data-p]")], text = e.target.closest("text");
    let part;
    if (text) {
      const labels = labelOf(text).reverse(); // the whole name first
      part = partCalled(labels, parts, (el) => el.dataset.p) || (!parts.length && partCalled(labels, [...(svg.closest("[data-label]")?.querySelectorAll("button") || [])], (el) => el.textContent));
    }
    for (let far = 4; !part && parts.length && far <= 20; far += 4) for (let turn = 0; !part && turn < 12; turn++) {
      const near = document.elementFromPoint(e.clientX + far * Math.cos(turn * Math.PI / 6), e.clientY + far * Math.sin(turn * Math.PI / 6))?.closest("[data-p]");
      if (near && svg.contains(near)) part = near;
    }
    if (part) part.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
})();
