// Drawings for Chemical Kinetics
{
const { T, tag, D, G, arrow, move } = F;
const L = "#8f97b5";
Fig("ckLog", D("M70 20V220H430", L, 2.5) + G("The line", D("M70 220L390 50", "#7da7ff", 4)) + G("Slope", D("M190 156H310V92.500", "#ffc94d", 2.5, 'stroke-dasharray="6 5"')) + G("Start", `<circle cx="70" cy="220" r="6" fill="#ff6b9d" stroke="#2a2140"/>`) + `<g pointer-events="none">${move("translate", "0 0;320 -170", 6, `<circle cx="70" cy="220" r="6" fill="#4fd68a" stroke="#2a2140"/>`)}</g>` + T(376, 128, "slope = k/2.303", 14) + T(250, 246, "time t", 14) + T(136, 26, "log [R]₀/[R]", 14) + T(54, 238, "0", 14));
const at = (x, y, w, c) => `<circle cx="${x}" cy="${y}" r="19" fill="${c}" stroke="#2a2140" stroke-width="2"/>` + T(x, y + 5, w, 15, "fill:#1c1630;"), H = "#ffffff", I = "#c79bff", dash = 'stroke-dasharray="4 5"';
const pair = (x, a, b) => D(`M${x} 56V122`, L, 6) + at(x, 56, a[0], a[1]) + at(x, 122, b[0], b[1]);
Fig("ckHI", G("H₂ and I₂", pair(40, ["H", H], ["H", H]) + pair(104, ["I", I], ["I", I])) + arrow(136, 89, 172, 89, "#ffc94d", 4) + G("Activated complex", `<rect x="180" y="24" width="112" height="130" rx="14" fill="#ffc94d" opacity=".16"/>` + D("M206 56V122M266 56V122", "#ff6b9d", 4, dash) + D("M206 56H266M206 122H266", "#4fd68a", 4, dash) + at(206, 56, "H", H) + at(206, 122, "H", H) + at(266, 56, "I", I) + at(266, 122, "I", I)) + arrow(300, 89, 336, 89, "#ffc94d", 4) + G("2 HI", D("M362 56H424M362 122H424", L, 6) + at(362, 56, "H", H) + at(424, 56, "I", I) + at(362, 122, "H", H) + at(424, 122, "I", I)) + T(72, 176, "H₂ + I₂", 14) + T(236, 176, "in between", 14) + T(393, 176, "2 HI", 14) + T(230, 202, "pink bonds break, green bonds form", 13.5));
}
