// When the website opens on its first page, pictures of the real notes pages twist around each other
// like the two strands of DNA: across a laptop, down a phone. Then the main page opens from the middle,
// and the words in the middle fly to the top of it and become its heading.
// Half of the pictures show the top of a chapter, with its name, and half show a diagram from inside one.
// In Light mode the pictures show the Light notes (pages/light), so the opening matches the main page.
// The pictures are in the "pages" folder. notes-tools/take_page_pictures.mjs makes them.

// The cat waits for this before it walks in (see drawWelcome in script.js)
let introDone = Promise.resolve();

(() => {
  const onFirstPage = location.hash.replace(/^#?\/?/, "") === "";
  if (!onFirstPage || typeof PAGE_PICTURES === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // How long each part takes, in seconds
  const FLOW = 1.7, OPEN = 0.8; // 2.5 in all

  const intro = document.getElementById("intro"), stage = document.getElementById("intro-pages");
  const words = document.getElementById("intro-words");
  // One box per word, so that each word can fly to its own place in the heading of the main page
  words.innerHTML = words.textContent.split(" ").map((word) => `<span>${word}</span>`).join(" ");
  let heading = null, flights = [];
  let finished;
  introDone = new Promise((done) => { finished = done; });
  intro.hidden = false;
  document.documentElement.classList.add("intro-on");

  const clamp = (k) => Math.max(0, Math.min(1, k));
  const smooth = (k) => k * k * (3 - 2 * k);
  const mix = (a, b, k) => a + (b - a) * k;

  let pages = [], clock = 0, before = 0, opening = null, over = false;
  let wide = 0, high = 0; // the size of the window

  function measure() {
    wide = innerWidth;
    high = innerHeight;
    stage.style.setProperty("--w", Math.round(Math.min(230, wide * 0.34, high * 0.29)) + "px");
  }

  // Where page number i is now. Even pages are on one strand, odd pages on the other.
  // open is 0 until the main page starts opening, then it grows to 1. Angles are in radians.
  function spot(i, open) {
    const tall = wide < 700, arrive = smooth(clamp(clock / 0.6));
    const along = ((Math.floor(i / 2) + 0.5) / (pages.length / 2) + clock * 0.07) % 1; // 0 is one end of the strand, 1 the other
    const turn = along * Math.PI * 2.6 + clock * (light ? 2.4 : 1.7) + (i % 2) * Math.PI + open * 1.2;
    const far = (along - 0.5) * 1.25 * (tall ? high : wide);
    const side = Math.sin(turn) * (tall ? wide * 0.33 : high * 0.3) * arrive * (1 + open * open * 2.6);
    return {
      x: tall ? side : far, y: tall ? far : side, z: Math.cos(turn) * 190 - 90,
      turn: tall ? Math.cos(turn) * 0.35 : 0, lean: tall ? 0 : Math.cos(turn) * 0.14,
      back: (1 - Math.cos(turn)) / 2,
      show: clamp(Math.min(arrive * 3, along * 12, (1 - along) * 12)), // fades in, and fades at both ends
    };
  }

  function paint() {
    const open = opening === null ? 0 : clamp((clock - opening) / OPEN);
    pages.forEach((page, i) => {
      const p = spot(i, open);
      page.style.visibility = "visible";
      page.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, ${p.z.toFixed(1)}px) rotateY(${p.turn.toFixed(3)}rad) rotateZ(${p.lean.toFixed(3)}rad) scale(0.66)`;
      page.style.opacity = p.show.toFixed(3);
      // Pages behind the words, and pages at the back, are dimmer, so the words stay easy to read
      const away = Math.hypot(p.x / Math.min(wide * 0.36, 480), p.y / (high * 0.24));
      page.firstChild.style.opacity = (mix(0.34, 1, smooth(clamp((away - 0.45) / 0.75))) * mix(1, 0.5, p.back)).toFixed(3);
    });
    if (opening === null) words.style.opacity = clamp(clock / 0.35).toFixed(3);
    const way = smooth(open);
    if (heading && open > 0.7) heading.parentElement.classList.remove("waiting");
    flights.forEach(({ word, from, to }) => {
      word.style.transform = `translate(${mix(from.x, to.x, way).toFixed(2)}px, ${mix(from.y, to.y, way).toFixed(2)}px) scale(${mix(1, to.size, way).toFixed(4)})`;
    });

    // The main page shows through a window that grows from the middle
    if (open > 0) {
      const k = smooth(open), w = 50 * k, h = mix(12, 50, k);
      const [l, r, t, b] = [50 - w, 50 + w, 50 - h, 50 + h].map((n) => n.toFixed(2) + "%");
      intro.style.clipPath = `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${l} ${t}, ${r} ${t}, ${r} ${b}, ${l} ${b}, ${l} ${t})`;
    }
  }

  // Where the letters of one word are on the screen
  function lettersAt(node, start, end) {
    const range = document.createRange();
    range.setStart(node, start);
    range.setEnd(node, end);
    return range.getBoundingClientRect();
  }

  // Works out the way from each word in the middle to the same word in the heading of the main page
  function planFlights() {
    const spans = [...words.children], before = spans.map((word) => lettersAt(word.firstChild, 0, word.textContent.length));
    if (!light) document.documentElement.classList.remove("intro-on"); // a phone does this at the end, because it is heavy work
    const title = document.querySelector("#welcome h1");
    const text = title?.firstChild;
    if (!title?.offsetWidth || text.textContent !== words.textContent) { words.remove(); return; } // nothing to turn into
    heading = title;
    if (light) words.classList.add("calm");
    words.setAttribute("aria-hidden", "true");
    document.body.append(words); // out of the opening, so that the growing window doesn't cut the words
    words.classList.add("flying");
    words.style.opacity = 1;
    let letter = 0;
    flights = spans.map((word, i) => {
      const length = word.textContent.length, box = word.getBoundingClientRect();
      const now = lettersAt(word.firstChild, 0, length), there = lettersAt(text, letter, letter + length);
      letter += length + 1;
      word.style.transformOrigin = `${now.left - box.left}px ${now.top - box.top}px`;
      return { word, from: { x: before[i].left - now.left, y: before[i].top - now.top }, to: { x: there.left - now.left, y: there.top - now.top, size: there.width / now.width } };
    });
    words.style.color = getComputedStyle(heading).color;
    words.classList.add("landing"); // the dark edge around the letters goes away just before they land
    heading.style.visibility = "hidden"; // the flying words take its place
    heading.parentElement.classList.add("waiting"); // the lines under it show once the words are nearly there
  }

  function startOpening() {
    if (opening !== null) return;
    opening = clock;
    planFlights();
    finished();
    if (light) openLight();
  }

  // ---------- On a phone ----------
  // The same twist. Every move is worked out before it starts and given to the browser as a whole,
  // so it stays smooth while the phone is still busy loading the main page.
  const light = matchMedia("(pointer: coarse)").matches || innerWidth < 700;

  function twistLight() {
    const STEPS = 60;
    pages.forEach((page, i) => {
      const frames = [];
      let was = null;
      for (let n = 0; n <= STEPS; n++) {
        clock = (FLOW + OPEN) * n / STEPS;
        const p = spot(i, clamp((clock - FLOW) / OPEN));
        const away = Math.hypot(p.x / (wide * 0.36), p.y / (high * 0.24));
        const frame = {
          offset: n / STEPS,
          transform: `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, ${p.z.toFixed(1)}px) rotateY(${p.turn.toFixed(3)}rad) scale(0.66)`,
          opacity: +(p.show * mix(0.34, 1, smooth(clamp((away - 0.45) / 0.75))) * mix(1, 0.5, p.back)).toFixed(3),
        };
        // A page that reaches one end goes on at the other end: it jumps there while nobody can see it
        if (was && Math.abs(p.y - was.y) > high * 0.5) frames.push({ ...was.frame, offset: frame.offset, opacity: 0 }, { ...frame, opacity: 0 });
        else frames.push(frame);
        was = { y: p.y, frame };
      }
      page.style.visibility = "visible";
      page.animate(frames, { duration: (FLOW + OPEN) * 1000, fill: "both" });
    });
    clock = 0;
    setTimeout(() => { if (opening === null) intro.style.opacity = .999; }, FLOW * 400); // not fully solid: now the phone draws the main page behind it in good time
    setTimeout(startOpening, FLOW * 1000);
  }

  function openLight() {
    const time = { duration: OPEN * 1000, easing: "ease-in-out", fill: "both" };
    intro.animate([{ opacity: .999 }, { opacity: 0 }], { duration: OPEN * 600, easing: "ease-in", fill: "both" }); // the pages are gone before the words land
    flights.forEach(({ word, from, to }) => word.animate([{ transform: `translate(${from.x}px, ${from.y}px) scale(1)` }, { transform: `translate(${to.x}px, ${to.y}px) scale(${to.size})` }], time));
    setTimeout(() => heading?.parentElement.classList.remove("waiting"), OPEN * 700);
    setTimeout(() => { intro.style.display = "none"; }, OPEN * 620); // from here on only the words move
    setTimeout(end, OPEN * 1000);
  }

  function end() {
    if (over) return;
    over = true;
    startOpening();
    document.documentElement.classList.remove("intro-on");
    intro.remove();
    words.remove();
    if (heading) { heading.style.visibility = ""; heading.parentElement.classList.remove("waiting"); }
    removeEventListener("keydown", startOpening);
    removeEventListener("wheel", startOpening);
    removeEventListener("resize", measure);
  }

  function step(time) {
    if (over) return;
    clock += Math.min(0.05, (time - before) / 1000);
    before = time;
    if (clock > FLOW) startOpening();
    paint();
    if (opening !== null && clock >= opening + OPEN) end();
    else requestAnimationFrame(step);
  }

  // A tap, a key or scrolling goes straight to the main page
  intro.onclick = startOpening;
  addEventListener("keydown", startOpening);
  addEventListener("wheel", startOpening, { passive: true });
  addEventListener("resize", measure);
  measure();

  // A different mix every time: a name page, then a diagram page, and so on
  const shuffle = (list) => list.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
  const EACH = 11;
  const names = shuffle(PAGE_PICTURES.names).slice(0, EACH), inside = shuffle(PAGE_PICTURES.inside).slice(0, EACH);
  const files = names.flatMap((id, i) => (inside[i] ? [id, inside[i] + "-inside"] : [id]));

  if (light) words.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, fill: "both" }); // the words come first

  // On a phone all 22 pictures come in one small file (notes-tools/phone_sheets.py), so none is missing
  // when the internet is slow. The twist starts as soon as it is there.
  if (light) {
    const sheet = Object.assign(new Image(), { fetchPriority: "high", src: `pages/phone/${siteMode() === "light" ? "light/" : ""}${Math.floor(Math.random() * 6)}.webp` });
    Promise.race([sheet.decode(), new Promise((_, late) => setTimeout(late, 5000))]).then(() => {
      if (over || opening !== null) return;
      pages = Array.from({ length: EACH * 2 }, (_, i) => {
        const page = document.createElement("div"), picture = document.createElement("i");
        picture.style.background = `url("${sheet.src}") ${Math.floor(i / 2) * 100 / (EACH - 1)}% ${i % 2 * 100}% / ${EACH * 100}% 200%`;
        page.append(picture);
        return page;
      });
      stage.append(...pages);
      intro.classList.add("light-work");
      setTimeout(end, 6000);
      requestAnimationFrame(twistLight);
    }, end);
    return;
  }

  // Wait for the pictures, but never for long. One that doesn't arrive is left out.
  const ready = [];
  const loading = files.map(async (file, i) => {
    const picture = Object.assign(new Image(), { src: `pages/${siteMode() === "light" ? "light/" : ""}${file}.webp`, alt: "" });
    try { await picture.decode(); } catch { return; }
    ready[i] = document.createElement("div");
    ready[i].append(picture);
  });
  Promise.race([Promise.all(loading), new Promise((done) => setTimeout(done, 2500))]).then(() => {
    if (over) return;
    pages = ready.filter(Boolean);
    if (!pages.length) return end();
    stage.append(...pages);
    before = performance.now();
    requestAnimationFrame(step);
    setTimeout(end, 12000); // in case the browser stops drawing, the main page must still open
  });
})();
