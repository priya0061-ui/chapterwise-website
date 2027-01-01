// Shared by every new NCERT chapter page: practice questions and scores.
// The page says which chapter it is with <body data-chapter="...">.
// Answers are saved in the same place as the Questions part, so your progress matches in both.

const CHAPTER = document.body.dataset.chapter;
const TOPICS = NEW_QUESTIONS[CHAPTER];
// The names people see. Class 12 names no exam, so nobody skips a question thinking it is for someone else.
// The short names CUET and NEET are only used inside this file.
const LEVEL_NAMES = { CUET: "Basic", NEET: document.body.dataset.class === "11" ? "NEET-level" : "Challenge" };

function readSaved(name) {
  try { return JSON.parse(localStorage.getItem(name)) || {}; } catch { return {}; }
}

// Reads first and then changes one thing, so other chapters' answers stay safe.
function changeSaved(name, change) {
  const all = readSaved(name);
  change(all);
  try { localStorage.setItem(name, JSON.stringify(all)); } catch { /* storage is blocked */ }
}

// ---------- Practice boxes ----------

// Number every question from the start of the chapter: this is the name its answer is saved under
let total = 0;
for (const topic of Object.values(TOPICS)) {
  // CUET-level questions first, then the NEET-level ones
  topic.real = topic.questions.some((q) => q[4]); // real PYQs carry their exam and year
  topic.levels = [...topic.questions.map(() => "CUET"), ...(topic.neet || []).map(() => "NEET")];
  topic.questions = [...topic.questions, ...(topic.neet || [])];
  topic.keys = topic.questions.map(() => CHAPTER + ":" + total++);
}

// A PYQ section (a topic of real PYQs) shows at most 30, the newest.
// The others keep their key, so saved answers keep their place.
const MAX_PYQS = 30;
let allPyqs = 0, keptPyqs = 0; // all minus kept = how many are put away
const away = (topic, i) => topic.away && topic.away.has(i);
(() => {
  try { if (localStorage.getItem("pyq-trim") === "off") return; } catch { /* storage is blocked */ }
  for (const topic of Object.values(TOPICS)) {
    if (!topic.real) continue;
    const list = [];
    topic.questions.forEach((q, i) => { const m = /(19|20)\d\d/.exec(q[4] || ""); if (m) list.push({ i, year: +m[0] }); });
    allPyqs += list.length;
    if (list.length <= MAX_PYQS) { keptPyqs += list.length; continue; }
    const keep = new Set(list.sort((a, b) => b.year - a.year || a.i - b.i).slice(0, MAX_PYQS).map((x) => x.i));
    keptPyqs += keep.size;
    topic.away = new Set(list.filter((x) => !keep.has(x.i)).map((x) => x.i));
  }
  window.PYQS_TRIMMED = true; // modes.js leaves this page alone
})();
// The number a reader sees: only the questions on the page count, so there are no gaps
const seenNumber = {};
let seenSoFar = 0;
for (const topic of Object.values(TOPICS)) topic.keys.forEach((key, i) => { if (!away(topic, i)) seenNumber[key] = ++seenSoFar; });
const shownCount = (topic) => topic.questions.filter((q, i) => !away(topic, i)).length;

function drawPractice(box) {
  const topic = TOPICS[box.dataset.topic];
  box.innerHTML = `<div class="ph"><h3>${topic.real ? "" : "Practice: "}${topic.title} · ${shownCount(topic)} questions</h3>
    <span class="score"></span><button class="reset">Reset</button></div><div class="qs"></div>`;
  box.querySelector(".reset").onclick = () => {
    changeSaved("answers", (all) => topic.keys.forEach((key) => delete all[key]));
    drawPractice(box);
    drawProgress();
  };

  topic.questions.forEach(([question, options, right, why, exam], i) => {
    if (away(topic, i)) return;
    const key = topic.keys[i];
    const card = document.createElement("div");
    card.className = "q";
    card.innerHTML = `<div class="qtop"><span class="qn">${seenNumber[key]}.</span><span class="qt">${question}</span><span class="tag ${exam || topic.levels[i] === "NEET" ? "pyq" : ""}">${exam || LEVEL_NAMES[topic.levels[i]]}</span></div>
      <div class="opts">${options.map((o, j) => `<button class="opt"><b>${"ABCD"[j]}</b><span>${o}</span></button>`).join("")}</div>
      <div class="ex" aria-live="polite" hidden></div>`;
    const buttons = [...card.querySelectorAll(".opt")];

    const reveal = (picked) => {
      buttons.forEach((b, j) => {
        b.disabled = true;
        b.classList.toggle("right", j === right);
        b.classList.toggle("wrong", j === picked && j !== right);
      });
      const ex = card.querySelector(".ex");
      ex.hidden = false;
      ex.innerHTML = `<strong>${picked === right ? "Correct!" : "Answer: " + "ABCD"[right] + "."}</strong> ${why}`;
    };

    buttons.forEach((b, j) => {
      b.onclick = () => {
        changeSaved("answers", (all) => { all[key] = j; });
        reveal(j);
        drawProgress();
      };
    });
    const before = readSaved("answers")[key];
    if (before !== undefined) reveal(before);
    box.querySelector(".qs").append(card);
  });
}

// ---------- Progress at the top ----------

function percent(right, tried) {
  return tried ? Math.round((right / tried) * 100) + "%" : "–";
}

function drawProgress() {
  const answers = readSaved("answers");
  let done = 0, rightTotal = 0;
  document.querySelectorAll(".practice").forEach((box) => {
    const topic = TOPICS[box.dataset.topic];
    let tried = 0, right = 0;
    topic.keys.forEach((key, i) => {
      if (!(key in answers) || away(topic, i)) return;
      const correct = answers[key] === topic.questions[i][2] ? 1 : 0;
      tried++;
      right += correct;
    });
    done += tried;
    rightTotal += right;
    box.querySelector(".score").textContent = `${right}/${shownCount(topic)}`;
  });
  document.getElementById("stats").innerHTML = `
    <div class="grid3">
      <div class="card stat"><b>${done}</b><span>attempted, out of ${total - (allPyqs - keptPyqs)}</span></div>
      <div class="card stat"><b>${rightTotal}</b><span>correct</span></div>
      <div class="card stat"><b>${percent(rightTotal, done)}</b><span>of your answers were right</span></div>
    </div>`;

  document.getElementById("prog").textContent =
    `${done}/${total - (allPyqs - keptPyqs)} done · ${rightTotal} right`;
}

// ---------- Step-by-step diagrams ----------

// A picture with Back and Next. "steps" is a list of [picture, words].
function stepper(id, steps) {
  const box = document.getElementById(id);
  box.innerHTML = `<svg viewBox="0 0 460 ${box.dataset.h || 320}" role="img" aria-label="${box.dataset.label}"></svg>
    <p class="steptext" aria-live="polite"></p><div class="m3d-bar"><button>Back</button><button>Next</button><span class="m3d-tip"></span></div>`;
  const [back, next] = box.querySelectorAll("button");
  let at = 0;
  const show = () => {
    box.querySelector("svg").innerHTML = steps[at][0];
    box.querySelector(".steptext").innerHTML = steps[at][1];
    box.querySelector(".m3d-tip").textContent = `Step ${at + 1} of ${steps.length}`;
    back.disabled = at === 0;
    next.textContent = at === steps.length - 1 ? "Start again" : "Next";
  };
  back.onclick = () => { at--; show(); };
  next.onclick = () => { at = (at + 1) % steps.length; show(); };
  show();
}

document.querySelectorAll(".practice").forEach(drawPractice);
drawProgress();
document.getElementById("qcount").textContent = Object.values(TOPICS).filter((t) => !t.real).reduce((sum, t) => sum + t.keys.length, 0);
