// Adds a "My score" box to the end of an older notes page.
// It watches which options you tap and counts your first try on each question.
(() => {
  const RIGHT = "right ok r".split(" ");
  const WRONG = "wrong no w".split(" ");
  const has = (button, names) => names.some((name) => button.classList.contains(name));
  const groups = () => [...document.querySelectorAll(".opts")];
  const isMarked = (group) => [...group.children].some((b) => has(b, RIGHT) || has(b, WRONG));

  // A name for each question: its own number if the page gives one, or else its position on the page
  const nameOf = (group) => String(
    group.querySelector("button")?.dataset.i ?? group.closest(".q[data-i]")?.dataset.i ?? groups().indexOf(group));

  const score = window.scoreSoFar || {}; // for example { "4": true, "7": false }
  const total = groups().length;

  const box = document.createElement("section");
  box.id = "my-score";
  box.style.cssText = "max-width:900px;margin:30px auto;padding:20px";
  // Just above the footer, or else after everything in the main part of the page
  const footer = document.querySelector("footer");
  const main = document.querySelector("main, .wrap");
  if (footer) footer.before(box);
  else main.append(box);

  function draw() {
    const tried = Object.keys(score).length;
    const right = Object.values(score).filter(Boolean).length;
    const tile = (number, words) => `<div style="flex:1 1 150px;border:2px solid currentColor;border-radius:16px;padding:14px 18px">
      <b style="display:block;font-size:34px;line-height:1.2">${number}</b>${words}</div>`;
    box.innerHTML = `<h2>My score</h2><div style="display:flex;flex-wrap:wrap;gap:12px;margin:12px 0" aria-live="polite">
      ${tile(tried, `attempted, out of ${total}`)}${tile(right, "correct")}
      ${tile(tried ? Math.round((right / tried) * 100) + "%" : "–", "of your answers were right")}</div>`;
  }

  // This runs before the page's own code, so we can see whether the question was already answered
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".opts button");
    const group = button && button.closest(".opts");
    const firstTry = button && !button.disabled && !isMarked(group);
    const name = group && nameOf(group);
    const position = group && [...group.children].indexOf(button);

    // Then wait for the page to mark the answer
    setTimeout(() => {
      if (event.target.closest("#qreset")) Object.keys(score).forEach((key) => delete score[key]);
      for (const g of groups()) if (!isMarked(g)) delete score[nameOf(g)]; // it was reset
      if (firstTry) {
        const now = groups().find((g) => nameOf(g) === name);
        if (now && isMarked(now)) score[name] = !has(now.children[position], WRONG);
      }
      draw();
    });
  }, true);

  draw();
})();
