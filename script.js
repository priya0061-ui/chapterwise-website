// This file makes the site work: showing chapters, and saving, finding and deleting notes.

const $ = (id) => document.getElementById(id);
const MAX_FILE = 25 * 1024 * 1024; // biggest file allowed: 25 MB
const FILE_TYPES = ["application/pdf", "image/png", "image/jpeg", "image/webp"];

let db;                // where notes are stored in the browser
let notes = [];        // every saved note
let editing = null;    // the note being edited, or null for a new one
let saveName = null;   // what to do when the "add a chapter" box is saved
let imageLinks = [];   // temporary links for photos on the page

// Chapters you added yourself: { subject, chapter }
let extras = [];
try { extras = JSON.parse(localStorage.getItem("extras")) || []; } catch { extras = []; }

// ---------- Storage ----------

function openStorage() {
  return new Promise((done, fail) => {
    const request = indexedDB.open("chapterwise", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("notes", { keyPath: "id" });
    request.onsuccess = () => done(request.result);
    request.onerror = () => fail(request.error);
  });
}

// Runs one storage action and waits until it has really finished.
function store(mode, action) {
  return new Promise((done, fail) => {
    const job = db.transaction("notes", mode);
    const request = action(job.objectStore("notes"));
    job.oncomplete = () => done(request && request.result);
    job.onerror = job.onabort = () => fail(job.error);
  });
}

async function loadNotes() {
  notes = await store("readonly", (box) => box.getAll());
  for (const n of notes) n.group = n.group || groupFor(n.subject, n.chapter, n.exam);
  notes.sort((a, b) => b.updated - a.updated);
}

// ---------- Subjects, classes and chapters ----------

const MINE = "Added by you";

function subjectsOf() {
  return [...new Set([...Object.keys(SUBJECTS), ...extras.map((x) => x.subject)])];
}

// The chapters in groups: Class 11, Class 12, and any you added
function chapterGroups(subject) {
  const groups = { ...(SUBJECTS[subject] || {}) };
  const added = extras.filter((x) => x.subject === subject && x.chapter).map((x) => x.chapter);
  if (added.length) groups[MINE] = added;
  return groups;
}

// Notes and chapters used to be kept under NEET or CUET. This finds their class instead.
function groupFor(subject, chapter, exam) {
  const groups = SUBJECTS[subject] || {};
  const order = exam === "CUET" ? ["Class 12", "Class 11"] : ["Class 11", "Class 12"];
  return order.find((g) => (groups[g] || []).includes(chapter)) || MINE;
}

function tidyExtras(list) {
  const seen = new Set();
  return list.filter((x) => x.chapter).map(({ subject, chapter }) => ({ subject, chapter }))
    .filter((x) => !seen.has(x.subject + "/" + x.chapter) && seen.add(x.subject + "/" + x.chapter));
}
extras = tidyExtras(extras);

function notesIn(subject, group, chapter) {
  return notes.filter((n) => n.subject === subject && n.group === group && n.chapter === chapter);
}

// Ready-made notes or tests (from library.js) that belong to a chapter
function readyIn(subject, group, chapter, kind) {
  return LIBRARY.filter((r) => r.kind === kind && r.subject === subject && r.group === group && r.chapter === chapter);
}

function link(...parts) {
  return "#/" + parts.map(encodeURIComponent).join("/");
}

// The address bar says where you are, so the browser's Back button works.
// It looks like #/Biology/Class 12/Evolution
function whereAmI() {
  let parts = [];
  try { parts = location.hash.slice(2).split("/").map(decodeURIComponent); } catch { /* broken link */ }
  const subject = subjectsOf().find((s) => s.toLowerCase() === (parts[0] || "").toLowerCase());
  if (!subject) return { home: true };
  const group = Object.keys(chapterGroups(subject)).find((g) => g === parts[1]);
  const chapter = group && chapterGroups(subject)[group].find((c) => c === parts[2]);
  const reading = chapter && LIBRARY.find((r) => r.id === parts[3] && r.chapter === chapter && r.group === group && r.subject === subject);
  return { subject, group, chapter, reading };
}

// ---------- Drawing the page ----------

// Makes one piece of the page, e.g. make("p", { className: "muted" }, "Hello")
function make(tag, settings = {}, ...children) {
  const el = Object.assign(document.createElement(tag), settings);
  el.append(...children);
  return el;
}

function navLink(text, href, current) {
  const a = make("a", { href }, text);
  if (current) a.setAttribute("aria-current", "page");
  return a;
}

function draw() {
  const here = whereAmI();
  const query = $("search").value.trim().toLowerCase();
  const welcome = Boolean(here.home && !query);
  document.body.dataset.subject = query ? "" : here.subject || "";
  document.body.classList.toggle("reading", Boolean(here.reading && !query));
  imageLinks.forEach((url) => URL.revokeObjectURL(url));
  imageLinks = [];

  // Close the open chapter. If it is only hidden, it forgets the place and opens at the top next time
  if (welcome) $("page").replaceChildren();
  $("welcome").hidden = !welcome;
  $("page").hidden = welcome;
  $("subjects").hidden = welcome || Boolean(here.reading && !query);
  $("subjects").replaceChildren(...subjectsOf().map((s) => {
    const a = navLink(s, link(s), s === here.subject);
    a.dataset.subject = s;
    return a;
  }));

  if (query) drawSearch(query);
  else if (welcome) drawWelcome();
  else if (here.reading) drawReader(here);
  else if (here.chapter) drawChapter(here);
  else drawSubject(here);
}

// The picture for each subject is in subject-art.js
function doodle(subject) {
  const box = make("span", { className: "doodle" });
  box.innerHTML = `<svg viewBox="0 0 160 140" aria-hidden="true">${ART[subject] || ""}</svg>`;
  return box;
}

// The exams each subject's notes are for. CUET and boards only ask Class 12, and NEET has no Maths.
const SCIENCE = "NCERT based notes for NEET, CUET and boards";
const EXAMS = { Biology: SCIENCE, Chemistry: SCIENCE, Physics: SCIENCE, Maths: "NCERT based notes for CUET and boards" };

// How many chapters of a subject have notes, out of how many
function readyCount(subject) {
  const all = Object.entries(SUBJECTS[subject] || {}).flatMap(([group, names]) => names.map((c) => [group, c]));
  return [all.filter(([group, c]) => readyIn(subject, group, c, "notes").length).length, all.length];
}

function drawWelcome() {
  $("books").replaceChildren(...Object.keys(SUBJECTS).map((s) => {
    const [ready, all] = readyCount(s);
    const entry = make("a", { className: "entry", href: link(s) },
      make("strong", {}, s), make("span", {}, `${ready} of ${all} chapters`));
    entry.dataset.subject = s;
    entry.style.setProperty("--ready", (ready / all) * 100 + "%");
    return entry;
  }));

  const last = LIBRARY.find((r) => r.id === localStorage.getItem("last-read"));
  const next = last || LIBRARY.find((r) => r.id === "coordination-compounds");
  $("start").href = link(next.subject, next.group, next.chapter, next.id);
  // Two parts, so that a phone can show a small button with the chapter's name beside it
  const go = document.createElement("b"), name = document.createElement("small");
  go.textContent = last ? "Continue" : "Start reading"; name.textContent = next.title + (LIBRARY.some((r) => r !== next && r.title === next.title) ? ", " + next.group : "");
  $("start").replaceChildren(go, " ", name);

  const counts = Object.keys(SUBJECTS).map(readyCount);
  const add = (i) => counts.reduce((sum, c) => sum + c[i], 0);
  $("so-far").textContent = add(0) === add(1) ? `All ${add(1)} chapters are ready to read.` : `${add(0)} of ${add(1)} chapters are ready to read, with more on the way.`;
}

// The one question you can try on the opening page. Its answer isn't saved.
const tryButtons = [...document.querySelectorAll("#try .option")];
tryButtons.forEach((button) => {
  button.onclick = () => {
    const right = "right" in button.dataset;
    tryButtons.forEach((b) => { b.disabled = true; b.classList.toggle("right", "right" in b.dataset); });
    if (!right) button.classList.add("wrong");
    $("try-why").textContent = (right ? "Right. " : "Not this one. ")
      + "Carbon has four bond pairs and no lone pairs. The four pairs repel each other equally, so they point to the corners of a tetrahedron, 109.5° apart.";
    $("try-score").textContent = right ? "1 of 1" : "0 of 1";
    $("try-ring").style.strokeDasharray = right ? "100 100" : "0 100";
  };
});

// A card for one set of notes, or one timed test
function readyCard(r) {
  const card = make("a", { className: "ready", href: link(r.subject, r.group, r.chapter, r.id) },
    make("span", { className: "kind" }, r.kind === "test" ? "Timed test" : "Notes"), make("strong", {}, r.title),
    make("span", { className: "muted" }, r.group));
  card.dataset.subject = r.subject;
  return card;
}

function drawReader({ subject, group, chapter, reading }) {
  classShown = group; // so going back shows the same class
  if (reading.kind === "notes") localStorage.setItem("last-read", reading.id);
  const file = `notes/${reading.id}.html?v=122`; // raise the number after changing the notes, so browsers load the new ones
  // The bar on top shows only the way back and the chapter's name
  const hasTests = readyIn(subject, group, chapter, "test").length > 0;
  $("open-chapter").replaceChildren(
    hasTests ? make("a", { className: "back", href: link(subject, group, chapter) }, `Back to ${chapter}`) : make("a", { className: "back", href: link(subject) }, `Back to ${subject}`),
    make("strong", {}, reading.title));
  // Already open? Leave it alone so you don't lose your place.
  const open = $("page").querySelector("iframe");
  if (open && open.getAttribute("src").split("#")[0] === file) return;
  // A topic picked in the search opens right there. Otherwise the chapter opens where you stopped (see notes/keep.js)
  const src = file + (openAt ? "#" + encodeURIComponent(openAt) : "");
  openAt = "";
  const frame = make("iframe", { src, title: reading.title });
  frame.onload = () => addNext(frame, reading);
  $("page").replaceChildren(frame);
}

// At the end of a chapter: a button for the next chapter of the same subject.
// After the last chapter of Class 11 comes the first one of Class 12
function addNext(frame, reading) {
  const all = Object.entries(SUBJECTS[reading.subject] || {}).flatMap(([group, names]) => names.map((c) => readyIn(reading.subject, group, c, "notes")[0])).filter(Boolean);
  const next = all[all.findIndex((r) => r.id === reading.id) + 1];
  const last = [...frame.contentDocument.querySelectorAll("section")].filter((s) => s.getClientRects().length).pop();
  if (!next || !last) return;
  const a = frame.contentDocument.createElement("a");
  a.href = "../index.html" + link(next.subject, next.group, next.chapter, next.id);
  a.target = "_top";
  a.id = "next-chapter";
  a.textContent = `Next chapter: ${next.title}${next.group === reading.group ? "" : ", " + next.group} →`;
  a.style.cssText = "display:block;width:fit-content;max-width:calc(100% - 32px);box-sizing:border-box;margin:36px auto;padding:14px 22px;border:2px solid currentColor;border-radius:14px;color:inherit;font-weight:700;font-size:17px;line-height:1.4;text-align:center;text-decoration:none";
  a.onclick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return; // a new tab
    event.preventDefault();
    goTo(link(next.subject, next.group, next.chapter, next.id));
  };
  last.after(a);
}

let openAt = ""; // the topic that was picked in the search

// On a phone one class shows at a time, with a button for each. This is the one that was open last
let classShown = "Class 11";

function drawSubject({ subject }) {
  const groups = Object.entries(chapterGroups(subject));
  const [readyTotal, all] = readyCount(subject);

  const lists = groups.map(([group, names]) => make("section", { className: "sheet" },
    make("h2", {}, group),
    make("ol", { className: "chapters" }, ...names.map((chapter, i) => {
      const ready = [...readyIn(subject, group, chapter, "notes"), ...readyIn(subject, group, chapter, "test")];
      const own = notesIn(subject, group, chapter).filter((n) => !n.question).length;
      const count = ready.length + own;
      // One set of notes and nothing else? Open it straight away.
      const straight = ready.length === 1 && !own ? [ready[0].id] : [];
      const a = make("a", { href: link(subject, group, chapter, ...straight) },
        make("span", { className: "number" }, String(i + 1)),
        make("span", {}, chapter),
        make("span", { className: "count" }, count ? "" : "Soon"));
      if (count) a.classList.add("has");
      return make("li", {}, a);
    }))));

  const names = groups.map(([group]) => group);
  const buttons = names.map((group) => make("button", { onclick: () => showClass(group) }, group));
  function showClass(group) {
    classShown = group;
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(names[i] === group)));
    lists.forEach((list, i) => list.classList.toggle("other-class", names[i] !== group));
  }
  showClass(names.includes(classShown) ? classShown : names[0]);

  $("page").replaceChildren(
    make("div", { className: "page-head" }, doodle(subject),
      make("div", {}, make("h1", {}, subject),
        ...(EXAMS[subject] ? [make("p", { className: "exams" }, EXAMS[subject])] : []),
        make("p", { className: "muted" }, `${readyTotal} of ${all} chapters ready`)),
      ),
    make("div", { className: "classes", role: "group", ariaLabel: "Choose a class" }, ...buttons),
    make("div", { className: "sheets" }, ...lists));
}


function drawChapter({ subject, group, chapter }) {
  classShown = group;
  const ready = [...readyIn(subject, group, chapter, "notes"), ...readyIn(subject, group, chapter, "test")];
  const written = notesIn(subject, group, chapter).filter((n) => !n.question);
  const parts = [
    make("a", { className: "back", href: link(subject) }, `Back to ${subject}`),
    make("div", { className: "page-head" },
      make("h1", {}, chapter),
      make("div", { className: "row" },
        make("button", { className: "main", onclick: () => openNote(null) }, "Add a note"))),
  ];
  if (ready.length) parts.push(make("div", { className: "shelf" }, ...ready.map(readyCard)));
  if (written.length) parts.push(make("h2", { className: "gap" }, "Notes you added"), ...written.map(noteCard));
  if (!ready.length && !written.length)
    parts.push(make("p", { className: "empty" }, "These notes aren't written yet. You can add your own here: type them, or attach a PDF or a photo of your notebook."));
  $("page").replaceChildren(...parts);
}

function noteCard(note) {
  const card = make("article", { className: "note" }, make("h2", {}, note.title));
  card.append(make("p", { className: "muted" },
    "Saved " + new Date(note.updated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })));
  if (note.text) card.append(make("p", { className: "text" }, note.text));
  const buttons = make("div", { className: "row" });
  if (note.file) {
    const url = URL.createObjectURL(note.file);
    imageLinks.push(url);
    if (note.file.type.startsWith("image/")) card.append(make("img", { src: url, alt: "Photo attached to " + note.title }));
    buttons.append(make("a", { className: "main small", href: url, target: "_blank" },
      note.file.type === "application/pdf" ? "Open PDF" : "Open photo"));
  }
  buttons.append(
    make("button", { className: "quiet small", onclick: () => openNote(note) }, "Edit"),
    make("button", { className: "quiet small", onclick: () => deleteNote(note) }, "Delete"));
  card.append(buttons);
  return card;
}

// "Newton’s" and "newton's" are the same for the search
const plain = (words) => words.toLowerCase().replace(/[’‘]/g, "'").normalize("NFKD").replace(/[\u0300-\u036f]/g, "");

function drawSearch(query) {
  const typed = plain(query).split(/\s+/);
  const has = (...words) => { const all = plain(words.join(" ")); return typed.every((t) => all.includes(t)); };
  // For topics each typed word must be the start of a word, so "ion" does not find "motion"
  const starts = (words) => { const all = " " + plain(words).replace(/[^\p{L}\p{N}]+/gu, " "); return typed.every((t) => all.includes(" " + t.replace(/[^\p{L}\p{N}]+/gu, " ").trim())); };
  const row = (href, main, side, at = "") => make("li", {},
    make("a", { href, onclick: () => { openAt = at; $("search").value = ""; setTimeout(draw); } },
      make("span", { className: "number" }, "›"), make("span", {}, main), make("span", { className: "count" }, side)));

  // Every chapter once. It opens straight away when it has one set of notes
  const chapters = subjectsOf().flatMap((subject) => Object.entries(chapterGroups(subject)).flatMap(([group, names]) => names.flatMap((c) => {
    const ready = readyIn(subject, group, c, "notes");
    if (!has(c, ...ready.map((r) => r.title)) && !ready.some((r) => starts(OTHER_NAMES[r.id] || ""))) return [];
    const straight = ready.length === 1 && !notesIn(subject, group, c).length ? [ready[0].id] : [];
    return [row(link(subject, group, c, ...straight), c, `${subject}, ${group}`)];
  })));
  const mine = notes.filter((n) => !n.question && has(n.title, n.text, n.fileName || "")).map((n) =>
    row(link(n.subject, n.group, n.chapter), n.title, n.subject));

  // Topics with the word in their name come first, then those with it in a small heading
  const names = [], inside = [];
  if (query.length > 1) for (const r of LIBRARY) for (const [id, topic, headings] of TOPICS[r.id] || []) {
    const href = link(r.subject, r.group, r.chapter, r.id), side = `${r.title}, ${r.group}`;
    if (starts(topic)) { names.push(row(href, topic, side, id)); continue; }
    const heading = headings.find(starts);
    if (heading) inside.push(row(href, heading, side, id + "/" + heading));
  }
  const topics = [...names, ...inside], most = 40;

  const parts = [make("h1", {}, "Search results")];
  for (const [heading, rows] of [["Chapters", chapters], ["Added by you", mine], ["Topics inside chapters", topics.slice(0, most)]])
    if (rows.length) parts.push(make("h2", { className: "gap" }, heading), make("ul", { className: "chapters" }, ...rows));
  if (topics.length > most) parts.push(make("p", { className: "muted" }, `These are the first ${most} of ${topics.length} topics. Type one more word to find yours.`));
  if (parts.length === 1) parts.push(make("p", { className: "muted" }, "Nothing matches that. Try a shorter word."));
  $("page").replaceChildren(...parts);
}

// ---------- Adding, editing and deleting notes ----------

function openNote(note) {
  editing = note;
  const here = note || whereAmI();
  $("note-form").reset();
  $("note-box").dataset.place = JSON.stringify([here.subject, here.group, here.chapter]);
  $("note-heading").textContent = note ? "Edit note" : "Add a note";
  $("note-where").textContent = `${here.subject}, ${here.group}: ${here.chapter}`;
  $("note-title").value = note ? note.title : "";
  $("note-text").value = note ? note.text : "";
  $("note-error").textContent = "";
  const hasFile = Boolean(note && note.file);
  $("current-file").hidden = $("remove-line").hidden = !hasFile;
  $("current-file").textContent = hasFile ? `Attached now: ${note.fileName}. Choosing a new file replaces it.` : "";
  $("note-box").showModal();
}

$("note-form").onsubmit = async (event) => {
  event.preventDefault();
  const title = $("note-title").value.trim();
  const text = $("note-text").value.trim();
  const picked = $("note-file").files[0];
  let file = editing ? editing.file : null;
  let fileName = editing ? editing.fileName : "";
  if ($("remove-file").checked) { file = null; fileName = ""; }
  if (picked) { file = picked; fileName = picked.name; }

  const problem = !title ? "Give the note a title."
    : !text && !file ? "Type something or attach a file."
    : picked && !FILE_TYPES.includes(picked.type) ? "Only PDF, PNG, JPG and WEBP files work here."
    : picked && picked.size > MAX_FILE ? "That file is over 25 MB. Try a smaller one." : "";
  $("note-error").textContent = problem;
  if (problem) return;

  const [subject, group, chapter] = JSON.parse($("note-box").dataset.place);
  const id = editing ? editing.id : Date.now() + "-" + Math.random().toString(36).slice(2);
  try {
    await store("readwrite", (box) => box.put({ id, subject, group, chapter, title, text, file, fileName, updated: Date.now() }));
  } catch {
    $("note-error").textContent = "The note could not be saved. The browser may be out of space.";
    return;
  }
  await loadNotes();
  $("note-box").close();
  draw();
};

async function deleteNote(note) {
  if (!confirm(`Delete "${note.title}"? This can't be undone.`)) return;
  await store("readwrite", (box) => box.delete(note.id));
  await loadNotes();
  draw();
}

// ---------- Adding your own chapters ----------

function askName(heading, taken, action) {
  $("name-form").reset();
  $("name-heading").textContent = heading;
  $("name-error").textContent = "";
  saveName = (name) => {
    if (!name) return "Type a name first.";
    if (taken.some((t) => t.toLowerCase() === name.toLowerCase())) return "That one already exists.";
    action(name);
    localStorage.setItem("extras", JSON.stringify(extras));
    return "";
  };
  $("name-box").showModal();
}

function addChapter(subject) {
  askName(`Add a chapter to ${subject}`, Object.values(chapterGroups(subject)).flat(), (chapter) => {
    extras.push({ subject, chapter });
  });
}

$("name-form").onsubmit = (event) => {
  event.preventDefault();
  const problem = saveName($("name-input").value.trim());
  $("name-error").textContent = problem;
  if (problem) return;
  $("name-box").close();
  draw();
};

// ---------- Backup ----------

function fileToText(file) {
  return new Promise((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(reader.result);
    reader.onerror = () => fail(reader.error);
    reader.readAsDataURL(file);
  });
}

$("backup").onclick = async () => {
  const saved = [];
  for (const n of notes) saved.push({ ...n, file: n.file ? await fileToText(n.file) : null });
  const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "chapterwise", extras, notes: saved })], { type: "application/json" }));
  make("a", { href: url, download: `notes-backup-${new Date().toLocaleDateString("en-CA")}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};

$("restore").onclick = () => $("restore-file").click();
$("restore-file").onchange = async (event) => {
  const picked = event.target.files[0];
  event.target.value = "";
  if (!picked) return;
  try {
    const data = JSON.parse(await picked.text());
    if (data.app !== "chapterwise") throw new Error("not a backup");
    let added = 0;
    for (const n of data.notes) {
      const mine = notes.find((m) => m.id === n.id);
      if (mine && mine.updated >= n.updated) continue; // keep the newer copy
      const file = n.file ? await (await fetch(n.file)).blob() : null;
      if (file && !FILE_TYPES.includes(file.type)) continue;
      await store("readwrite", (box) => box.put({ ...n, file }));
      added++;
    }
    extras = tidyExtras([...extras, ...data.extras]);
    localStorage.setItem("extras", JSON.stringify(extras));
    await loadNotes();
    draw();
    alert(`Backup restored. ${added} added or updated.`);
  } catch {
    alert("That file could not be restored. Pick a backup file downloaded from this site.");
  }
};

// ---------- Start ----------

$("note-cancel").onclick = () => $("note-box").close();
$("name-cancel").onclick = () => $("name-box").close();
$("search").oninput = draw;
// Going back to a list shows it where you left it, not from the top again
history.scrollRestoration = "manual";
const hashNow = () => (location.hash.length > 2 ? location.hash : "#/");
const leftAt = {}; // how far down each list was
let shown = hashNow();
window.addEventListener("scroll", () => { if (shown === hashNow() && !stepping) leftAt[shown] = window.scrollY; }, { passive: true });
const showPage = () => {
  const from = shown, to = hashNow();
  const goingBack = from !== to && (to === "#/" || from.startsWith(to + "/"));
  $("search").value = "";
  shown = "";
  draw();
  window.scrollTo({ top: goingBack ? leftAt[to] || 0 : 0, behavior: "instant" });
  shown = to;
};
let stepping = false; // true while the code itself is going back
window.onhashchange = () => { if (!stepping) showPage(); };

// ---------- The Back button ----------

// Back goes UP, not through everything you clicked: chapter, then its subject, then the main page.
// So Biology, Chemistry, Maths, Physics and then Back once is the main page.
// Each place keeps its "trail", the way down to it, e.g. ["#/", "#/Biology", "#/Biology/Class%2012/Evolution"].
// A click keeps the part of the trail that lies above the new place, and swaps the rest for the new place.
document.addEventListener("click", (event) => {
  const a = event.target.closest?.('a[href^="#/"]');
  if (!a || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  goTo(a.getAttribute("href"));
});

function goTo(to) {
  const now = location.hash.length > 2 ? location.hash : "#/";
  if (to === now) return showPage();

  let trail = history.state?.trail;
  if (!trail) { // the website was opened here, so the main page is not below it yet
    trail = now === "#/" ? ["#/"] : ["#/", now];
    history.replaceState({ trail: ["#/"] }, "", "#/");
    if (trail.length > 1) history.pushState({ trail }, "", now);
  }
  const above = trail.filter((place) => place !== to && (place === "#/" ? to !== "#/" : to.startsWith(place + "/")));
  const next = [...above, to], back = trail.length - next.length;
  if (back < 0) { history.pushState({ trail: next }, "", to); return showPage(); }
  const land = () => { stepping = false; history.replaceState({ trail: next }, "", to); showPage(); };
  if (!back) return land();
  stepping = true;
  window.addEventListener("popstate", () => setTimeout(land), { once: true });
  history.go(-back);
}

openStorage().then(async (opened) => {
  db = opened;
  await loadNotes();
  draw();
}).catch(() => {
  $("page").replaceChildren(make("p", { className: "empty" }, "This browser is blocking storage, so notes can't be saved. Try a normal window instead of a private one."));
});
