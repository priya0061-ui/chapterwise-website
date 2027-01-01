// Counts visits with GoatCounter: no cookies, no names. The numbers are at https://chpnotes.goatcounter.com
// Every place is counted by its name: the main page, a subject, a chapter. Only the website online is counted, not a copy on a computer.
const countVisit = (() => {
  const online = location.protocol === "https:" || location.hostname.endsWith(".test");
  let last = "", waiting = [];
  const send = (path) => window.goatcounter.count({ path, title: path === "/" ? "Main page" : path.slice(1).replace("/", ": ") });
  if (online) {
    window.goatcounter = { no_onload: true };
    // After everything else, so that the website opens just as fast
    addEventListener("load", () => setTimeout(() => {
      const script = Object.assign(document.createElement("script"), { async: true, src: "https://gc.zgo.at/count.js" });
      script.dataset.goatcounter = "https://chpnotes.goatcounter.com/count";
      script.onload = () => { waiting.forEach(send); waiting = null; };
      document.head.append(script);
    }, 1500));
  }
  return ({ subject, chapter }) => {
    const path = "/" + [subject, chapter].filter(Boolean).join("/");
    if (!online || path === last) return;
    last = path;
    if (waiting) waiting.push(path); else send(path);
  };
})();
