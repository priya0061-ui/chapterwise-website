// Dark or Light for the whole website: the main page, the opening and the notes.
// It loads in the <head>, so the website never flashes the wrong colours. The first time it matches the device. A tap on the button is saved as "notes-mode".
// The notes have their own file for this, notes/modes.js, and get the choice from setMode below.
const siteMode = () => (document.documentElement.classList.contains("light") ? "light" : "dark");

function setMode(mode) {
  const root = document.documentElement, light = mode === "light";
  root.classList.toggle("light", light);
  document.querySelector("meta[name=theme-color]").content = light ? "#f8f5e9" : "#1a1a3a";
  if (light && !document.getElementById("light-fonts")) {
    document.head.append(Object.assign(document.createElement("link"), { id: "light-fonts", rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400..700;1,400&family=Young+Serif&display=swap" }));
  }
  document.querySelectorAll("#modes button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === siteMode())));
  // The chapter that is open now
  document.querySelector("#page iframe")?.contentWindow.postMessage({ notesMode: siteMode() }, "*");
}

// Until someone taps Dark or Light, the website follows their phone or laptop
const deviceIsLight = matchMedia("(prefers-color-scheme: light)");
function firstMode() {
  let saved = null;
  try { saved = localStorage.getItem("notes-mode"); } catch { /* storage is blocked */ }
  return saved || (deviceIsLight.matches ? "light" : "dark");
}
setMode(firstMode());
deviceIsLight.addEventListener("change", () => setMode(firstMode()));

addEventListener("DOMContentLoaded", () => {
  document.getElementById("modes").onclick = (e) => {
    const mode = e.target.dataset.mode;
    if (!mode) return;
    try { localStorage.setItem("notes-mode", mode); } catch { /* storage is blocked */ }
    setMode(mode);
  };
  setMode(siteMode());
});
