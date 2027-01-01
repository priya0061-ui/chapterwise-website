// Puts the older chapters into the same format as Coordination Compounds.
// It only moves things around: the words, diagrams and questions stay the same.
// It must be the last script on the page.
(() => {
  // For each page: the line above the title, then the title in two parts (the second part gets the colours)
  const PAGES = {
    "biomolecules": ["Class 11 Biology · NCERT based notes for NEET", "", "Biomolecules"],
    "animal-kingdom": ["Class 11 Biology · NCERT based notes for NEET", "Animal", "Kingdom"],
    "photosynthesis": ["Class 11 Biology · NCERT based notes for NEET", "Photosynthesis", "in Higher Plants"],
    "respiration-in-plants": ["Class 11 Biology · NCERT based notes for NEET", "Respiration", "in Plants"],
    "molecular-basis-of-inheritance": ["Class 12 Biology · NCERT based notes for NEET, CUET and boards", "Molecular Basis of", "Inheritance"],
    "electrostatic-potential": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Electrostatic Potential", "and Capacitance"],
    "current-electricity": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Current", "Electricity"],
    "moving-charges": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Moving Charges", "and Magnetism"],
    "magnetism-matter": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Magnetism", "and Matter"],
    "electromagnetic-induction": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Electromagnetic", "Induction"],
    "alternating-current": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Alternating", "Current"],
    "electromagnetic-waves": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Electromagnetic", "Waves"],
    "ray-optics": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Ray Optics and", "Optical Instruments"],
    "wave-optics": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Wave", "Optics"],
    "dual-nature": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Dual Nature of", "Radiation and Matter"],
    "atoms": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "", "Atoms"],
    "nuclei": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "", "Nuclei"],
    "semiconductors": ["Class 12 Physics · NCERT based notes for NEET, CUET and boards", "Semiconductor", "Electronics"],
    "units-measurements": ["Class 11 Physics · NCERT based notes for NEET", "Units and", "Measurements"],
    "motion-straight-line": ["Class 11 Physics · NCERT based notes for NEET", "Motion in a", "Straight Line"],
    "motion-plane": ["Class 11 Physics · NCERT based notes for NEET", "Motion in a", "Plane"],
    "laws-motion": ["Class 11 Physics · NCERT based notes for NEET", "Laws of", "Motion"],
    "work-energy-power": ["Class 11 Physics · NCERT based notes for NEET", "Work, Energy", "and Power"],
    "rotational-motion": ["Class 11 Physics · NCERT based notes for NEET", "System of Particles and", "Rotational Motion"],
    "gravitation": ["Class 11 Physics · NCERT based notes for NEET", "", "Gravitation"],
    "solids-mechanical": ["Class 11 Physics · NCERT based notes for NEET", "Mechanical Properties of", "Solids"],
    "fluids-mechanical": ["Class 11 Physics · NCERT based notes for NEET", "Mechanical Properties of", "Fluids"],
    "thermal-properties": ["Class 11 Physics · NCERT based notes for NEET", "Thermal Properties", "of Matter"],
    "thermodynamics-physics": ["Class 11 Physics · NCERT based notes for NEET", "", "Thermodynamics"],
    "kinetic-theory": ["Class 11 Physics · NCERT based notes for NEET", "Kinetic", "Theory"],
    "oscillations": ["Class 11 Physics · NCERT based notes for NEET", "", "Oscillations"],
    "waves": ["Class 11 Physics · NCERT based notes for NEET", "", "Waves"],
    "experimental-skills": ["Class 11 and 12 Physics · notes for NEET", "Experimental", "Skills"],
    "d-and-f-block": ["Class 12 Chemistry · NCERT based notes for NEET, CUET and boards", "The d- and f-Block", "Elements"],
    "limits-continuity-differentiability": ["Class 12 Maths · NCERT based notes for CUET and boards", "Continuity and", "Differentiability"],
    "derivatives-practice": ["Class 12 Maths · NCERT based notes for CUET", "Application of", "Derivatives"],
    "integrals": ["Class 12 Maths · NCERT based notes for CUET and boards", "", "Integrals"],
    "probability-11": ["Class 11 Maths · NCERT based notes", "", "Probability"],
    "statistics": ["Class 11 Maths · NCERT based notes", "", "Statistics"],
    "limits-and-derivatives": ["Class 11 Maths · NCERT based notes", "Limits", "and Derivatives"],
    "three-dimensional-geometry-11": ["Class 11 Maths · NCERT based notes", "Introduction to", "Three Dimensional Geometry"],
    "conic-sections": ["Class 11 Maths · NCERT based notes", "Conic", "Sections"],
    "straight-lines": ["Class 11 Maths · NCERT based notes", "Straight", "Lines"],
    "sequences-and-series": ["Class 11 Maths · NCERT based notes", "Sequences", "and Series"],
    "binomial-theorem": ["Class 11 Maths · NCERT based notes", "Binomial", "Theorem"],
    "permutations-and-combinations": ["Class 11 Maths · NCERT based notes", "Permutations", "and Combinations"],
    "linear-inequalities": ["Class 11 Maths · NCERT based notes", "Linear", "Inequalities"],
    "complex-numbers": ["Class 11 Maths · NCERT based notes", "Complex Numbers", "and Quadratic Equations"],
    "trigonometric-functions": ["Class 11 Maths · NCERT based notes", "Trigonometric", "Functions"],
    "relations-and-functions-11": ["Class 11 Maths · NCERT based notes", "Relations", "and Functions"],
    "sets": ["Class 11 Maths · NCERT based notes", "", "Sets"],
    "probability": ["Class 12 Maths · NCERT based notes for CUET", "", "Probability"],
    "three-dimensional-geometry": ["Class 12 Maths · NCERT based notes for CUET", "Three Dimensional", "Geometry"],
    "vector-algebra": ["Class 12 Maths · NCERT based notes for CUET", "Vector", "Algebra"],
    "linear-programming": ["Class 12 Maths · NCERT based notes for CUET", "Linear", "Programming"],
    "differential-equations": ["Class 12 Maths · NCERT based notes for CUET", "Differential", "Equations"],
    "inverse-trigonometric-functions": ["Class 12 Maths · NCERT based notes for CUET", "Inverse Trigonometric", "Functions"],
    "relations-and-functions": ["Class 12 Maths · NCERT based notes for CUET", "Relations", "and Functions"],
    "determinants": ["Class 12 Maths · NCERT based notes for CUET", "", "Determinants"],
    "matrices": ["Class 12 Maths · NCERT based notes for CUET", "", "Matrices"],
    "application-of-integrals": ["Class 12 Maths · NCERT based notes for CUET", "Application of", "Integrals"],
  };
  const id = location.pathname.split("/").pop().replace(".html", "");
  const page = PAGES[id];
  if (!page) return;

  const COLOURS = ["lu", "pu", "pr", "vi", "pb"];
  const BOXES = ["box", "tip", "note", "why", "warn", "key", "word", "eg", "think", "der", "exm", "mn"];
  const has = (el, names) => names.some((name) => el.classList.contains(name));
  const make = (tag, className, html = "") => {
    const el = document.createElement(tag);
    el.className = className;
    el.innerHTML = html;
    return el;
  };
  const QUIZ = ".quiz, .qz, .practice, .qs, #pyqs, #prac, [id^='pg'], .q, .qi";
  const isQuiz = (el) => el.matches(QUIZ) || (/^q\d+$/.test(el.id) && el.querySelector(".opts"));

  document.documentElement.classList.add("cc", "cc-built");

  // ---------- Questions ----------

  function tidyQuestions(root) {
    root.querySelectorAll(".opts").forEach((opts) => {
      if (!opts.closest(".cc-q")) {
        let card = opts.closest(".qi, li.q, div.q");
        if (!card) {
          // The question, its options and its answer sit side by side, so give them one card
          card = make("div", "");
          const question = opts.previousElementSibling, answer = opts.nextElementSibling;
          opts.before(card);
          card.append(...[question, opts, answer].filter(Boolean));
        }
        card.classList.add("cc-q");
      }
      // "A. Water" or "(a) Water" becomes a letter and an answer, like Coordination Compounds
      opts.querySelectorAll("button").forEach((button) => {
        const first = button.firstChild;
        const letter = first && first.nodeType === 3 && first.data.match(/^\s*\(?([a-dA-D])[).]\s*/);
        if (!letter) return;
        first.data = first.data.slice(letter[0].length);
        const words = make("span", "");
        words.append(...button.childNodes);
        button.append(make("b", "cc-l", letter[1].toUpperCase()), words);
      });
    });
  }

  function practiceBox(el, title) {
    el.classList.add("cc-practice");
    el.dataset.title = title;
    const old = el.querySelector(":scope > h3, :scope > h4, :scope > .phead");
    const oldTitle = old ? (old.querySelector("h3") || old).textContent.trim() : "";
    const own = /check|quiz|practice|topic \d/i.test(oldTitle) ? "" : oldTitle;
    if (old) old.hidden = true;
    if (old) old.style.display = "none";
    el.prepend(make("div", "cc-ph", `<h3></h3><span class="cc-score"></span>`));
    el.querySelector(".cc-ph h3").dataset.name = (own || title).replace(/^Practice:\s*/i, "").replace(/^\d+ questions$/, "all topics");
    return el;
  }

  // ---------- Sections ----------

  // Puts the parts of one topic into cards, boxes, tables and practice boxes
  function buildStack(parts, title) {
    const stack = make("div", "cc-stack");
    let card = null;
    const inCard = (el) => {
      if (!card) stack.append(card = make("div", "cc-card"));
      card.append(el);
    };
    const alone = (el, className) => { el.classList.add(className); stack.append(el); card = null; };

    parts.forEach((el, i) => {
      const onlyTable = el.matches("table") || (has(el, ["scroll", "scrollt"]) && el.querySelector("table"));
      if (el.matches("script, style")) return stack.append(el);
      if (isQuiz(el)) {
        if (el.matches(".q, .qi")) { // loose questions: collect them in one box
          let box = stack.lastElementChild;
          if (!box || !box.matches(".cc-practice.loose")) stack.append(box = practiceBox(make("div", "loose"), title));
          box.append(el);
        } else {
          practiceBox(el, title);
          stack.append(el);
        }
        card = null;
      } else if (el.matches(".secreset") && stack.lastElementChild?.matches(".loose")) {
        stack.lastElementChild.append(el);
      } else if (el.matches("h3, h4")) {
        card = null;
        inCard(el);
      } else if (el.matches("table")) {
        const wrap = make("div", "cc-tbl");
        wrap.append(el);
        stack.append(wrap);
        card = null;
      } else if (onlyTable) alone(el, "cc-tbl");
      else if (el.matches("details")) alone(el, "cc-details");
      else if (el.matches(".grid, .grid2, .two, .figs, .gal")) alone(el, "cc-grid");
      else if (el.matches(".card")) alone(el, "cc-card");
      else if (has(el, BOXES)) alone(el, el.querySelector("table") ? "cc-card" : "cc-box");
      else if (!card && el.matches(".cap, .hint, .sm") && parts[i - 1]?.matches("table, .scroll")) alone(el, "cc-cap");
      else inCard(el);
    });
    // A card that only has a heading belongs to whatever comes next
    stack.querySelectorAll(":scope > .cc-card").forEach((c) => {
      const next = c.nextElementSibling;
      if (c.children.length === 1 && c.firstElementChild.matches("h3, h4") && next && !next.matches(".cc-card, .cc-practice")) c.append(next);
    });
    return stack;
  }

  // Takes the parts out of the old wrappers, so they are all in one list.
  // Where a drawing was beside the notes, it now comes after them.
  function partsOf(el) {
    return [...el.children].flatMap((child) => {
      if (!child.matches(".body, .wrap")) return [child];
      const side = child.matches(".two") && child.querySelector(":scope > .side");
      if (!side) return [...child.children];
      const main = [...child.children].filter((x) => x !== side).flatMap((x) => [...x.children]);
      return [...main, ...(has(side, BOXES) ? [side] : side.children)];
    });
  }

  const sections = [...document.querySelectorAll("section")].filter((s) => s.id !== "my-score");
  const oldHeader = document.querySelector("header.hero, div.hero, body > header");
  const oldNav = [...document.querySelectorAll("nav")].find((n) => !n.closest("section"));
  const links = [];

  // PYQ sections and My score are kept aside: they get no number
  let counted = 0;
  sections.forEach((section, i) => {
    const parts = partsOf(section);
    const head = section.querySelector(":scope > header, :scope > .sh, :scope > .wrap > header");
    const heading = (head || section).querySelector("h2") || (head || section).querySelector("h3");
    const words = heading.cloneNode(true);
    words.querySelectorAll(".n, .num").forEach((n) => n.remove());
    const title = words.innerHTML.replace(/^\s*\d+(\.\d+)*\.?\s+(?=\S)/, "");
    words.querySelectorAll(".pill").forEach((n) => n.remove()); // "Often asked" stays in the heading, not in the name of the practice box
    const plain = words.textContent.replace(/^\s*\d+(\.\d+)*\.?\s+/, "").trim();

    const aside = /pyq|previous year/i.test(section.id + " " + plain) ? "★" : /my score|results/i.test(section.id + " " + plain) ? "" : null;
    const number = aside === null ? String(++counted) : aside;
    const top = make("div", "cc-sh", `${number ? `<div class="cc-n">${number}</div>` : ""}<h2>${title}</h2>`);
    let rest = parts.filter((el) => el !== head && el !== heading && !el.matches("span.tag"));
    // Buttons that were in the old heading, such as "Reset this section"
    const controls = head?.matches(".sh") ? head.querySelector(":scope > span") : null;
    if (controls) { controls.classList.add("btns"); rest.splice(1, 0, controls); }

    let intro = head?.querySelector("p");
    if (!intro && rest[0]?.matches("p:not(.cap)") && rest.length > 1 && !rest[0].id) intro = rest.shift();
    intro?.classList.add("cc-intro");

    const stack = buildStack(rest, plain);
    section.classList.add("cc-sec", COLOURS[i % 5]);
    section.style.removeProperty("--c");
    section.style.setProperty("--cc", "var(--c)");
    section.replaceChildren(...[top, intro, stack].filter(Boolean));
    const short = oldNav?.querySelector(`a[href="#${section.id}"]`)?.textContent.replace(/^[^\p{L}]*(?=[\p{L}])/u, "").trim();
    links.push([section, (short || plain).replace(/^./, (x) => x.toUpperCase())]);
  });

  // ---------- Top of the page ----------

  const art = oldHeader.querySelector(".helix, .heroart svg, svg:not(button svg)");
  const lead = oldHeader.querySelector("p.lead, .ht p:not(.ch), .txt p:not(.eyebrow), p:not(.tag):not(.ch):not(.cap)");
  const say = oldHeader.querySelector(".say");
  const hero = make("header", "cc-wrap cc-hero", `<div><div class="cc-eyebrow">${page[0]}</div><h1>${page[1]} <span>${page[2]}</span></h1>
    <p class="cc-lead"></p>
    <div class="cc-legend"><span><mark>Highlighted</mark> = must remember</span></div></div>`);
  if (art && !art.closest(".pets")) {
    const frame = make("div", "cc-art pb" + (/biomolecules|electrostatic|current|moving|animal/.test(id) ? " dark" : ""));
    const key = oldHeader.querySelector("p.key"); // what the colours in the picture mean
    if (key) key.className = "cap";
    frame.append(art, ...(key ? [key] : []), ...(say ? [say] : []));
    hero.append(frame);
  } else hero.style.gridTemplateColumns = "1fr";

  // The same opening words on every chapter. Two pages open with part of the notes, so that goes in the first topic.
  // Real PYQs come first in the row of topics, highlighted
  const pyqs = links.filter(([section, words]) => section.querySelector(".opts") && /pyq|previous year/i.test(words + section.querySelector("h2").textContent));
  // Only questions on the page count: modes.js puts away PYQs past the newest 30 of a section
  const onPage = (box) => [...box.querySelectorAll(".opts")].filter((o) => !o.closest("[hidden]")).length;
  const size = ([section]) => onPage(section);
  // PYQs with a year tag inside an ordinary topic
  const inTopics = [...document.querySelectorAll(".tag.py")].filter((t) => !t.closest("[hidden]") && !pyqs.some(([section]) => section.contains(t))).length;
  const pyqCount = pyqs.reduce((sum, one) => sum + size(one), 0) + inTopics;
  // With two PYQ sections the link says which exam it is
  const exam = ([section]) => (pyqs.length > 1 ? section.querySelector("h2").textContent.match(/CUET|NEET|Board/)[0] + " " : "");
  const leadBox = hero.querySelector(".cc-lead");
  const writeLead = () => {
    const inTopics = [...document.querySelectorAll(".tag.py")].filter((t) => !t.closest("[hidden]") && !pyqs.some(([section]) => section.contains(t))).length;
    const pyqCount = pyqs.reduce((sum, one) => sum + size(one), 0) + inTopics;
    const count = onPage(document) - pyqCount;
    leadBox.textContent = `${id === "experimental-skills" ? "All 18 experiments of the NEET syllabus" : "The NCERT chapter"} in simple words, with ${count} practice questions${pyqCount ? ` and ${pyqCount} PYQs` : ""}. Tap an option to check it.`;
  };
  writeLead(); addEventListener("pyqs-trimmed", writeLead);
  if (/molecular|animal/.test(id)) sections[0].querySelector(".cc-stack").prepend(make("div", "cc-card", `<p>${lead.innerHTML}</p>`));

  const toc = make("nav", "cc-toc");
  toc.setAttribute("aria-label", "Sections");
  toc.innerHTML = `<div class="cc-wrap"><span class="cc-prog"></span></div>`;
  links.forEach(([section, words], i) => {
    const a = make("a", COLOURS[i % 5]);
    a.href = "#" + section.id;
    a.textContent = `${i + 1} · ${words}`;
    const real = pyqCount && pyqs.find((one) => one[0] === section);
    if (real) {
      a.textContent = `★ ${exam(real)}PYQs`;
      a.classList.add("pyqs");
      toc.querySelector(".cc-prog").before(a);
    } else toc.firstChild.append(a);
  });

  // Every topic goes in one column, in order, with the score at the end
  const main = make("main", "cc-main");
  const score = document.getElementById("my-score");
  // A box with an id may be listening for taps on its sections, so move the whole box
  main.append(...new Set(sections.map((s) => (s.parentElement.id ? s.parentElement : s))));
  if (score) {
    score.removeAttribute("style");
    score.classList.add("cc-sec", "pu");
    main.append(score);
    const a = make("a", "pu", "★ My score");
    a.href = "#my-score";
    toc.firstChild.append(a);
  }
  const footer = document.querySelector("footer");
  document.body.prepend(hero, toc, main, ...(footer ? [footer] : []));
  // What is left of the old layout stays in the page, because its scripts may still use it
  const old = make("div", "");
  old.hidden = true;
  old.append(oldHeader, ...(oldNav ? [oldNav] : []));
  document.body.append(old);
  document.querySelectorAll("body > main:not(.cc-main), body > .wrap").forEach((el) => {
    if (!el.querySelector("section")) el.hidden = true;
    if (el.hidden) el.style.display = "none";
  });

  // ---------- Scores ----------

  const marked = (opts) => opts.querySelector(".right, .ok, .r, .wrong, .no, .w");
  const correct = (opts) => marked(opts) && !opts.querySelector(".wrong, .no, .w");
  // PYQs past the first 10 are put away by modes.js (they are on the chapter's PYQ page), so they do not count here
  const shown = (el) => !el.closest("[hidden]");
  addEventListener("pyqs-trimmed", () => draw());

  function draw() {
    document.querySelectorAll(".cc-practice").forEach((box) => {
      const all = [...box.querySelectorAll(".opts")].filter(shown);
      const real = [...box.querySelectorAll(".tag.py")].filter(shown).length;
      box.querySelector(".cc-ph h3").textContent = (all.length === real ? `${box.querySelector(".cc-ph h3").dataset.name} · ${real} questions` : `Practice: ${box.querySelector(".cc-ph h3").dataset.name} · ${real ? `${all.length - real} questions and ${real} ${real > 1 ? "PYQs" : "PYQ"}` : `${all.length} questions`}`);
      box.querySelector(".cc-score").textContent = `${all.filter(correct).length}/${all.length}`;
    });
    const questions = [...document.querySelectorAll(".opts")].filter(shown);
    toc.querySelector(".cc-prog").textContent = questions.length ? `${questions.filter(marked).length}/${questions.length} done · ${questions.filter(correct).length} right` : "";
  }

  tidyQuestions(document);
  draw();

  // Some pages draw their questions again after a tap or a reset, so tidy them again when that happens
  // This happens before the screen is painted, so nobody sees the untidy question for a moment
  const watcher = new MutationObserver(() => {
    document.querySelectorAll(".cc-practice").forEach((box) => {
      if (!box.querySelector(".cc-ph")) practiceBox(box, box.dataset.title); // a reset removed the heading
    });
    tidyQuestions(document);
    draw();
    watcher.takeRecords(); // ignore the changes we just made ourselves
  });
  watcher.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
})();
