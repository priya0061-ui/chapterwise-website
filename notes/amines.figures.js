// Drawings for Amines
{
const { T, tag, D, G, flow } = F;
const ball = (x, y, r, c, w, dark) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#2a2140" stroke-width="1.500"/><text x="${x}" y="${y + r * .36}" style="fill:${dark || "#1c1630"};font-weight:700;font-size:${r > 12 ? 16 : 12.5}px;text-anchor:middle">${w}</text>`;
const x = [90, 220, 350], y = [112, 156, 112], bond = (a, b, c, d) => D(`M${a} ${b}L${c} ${d}`, "#8f97b5", 5);
Fig("amHbond", x.map((a, i) => { const s = i === 1 ? 1 : -1; return bond(a, y[i], a, y[i] + s * 54) + bond(a, y[i], a + 40, y[i] + (i === 1 ? -14 : 14)) + bond(a, y[i], a - 26, y[i] - s * 34); }).join("")
 + G("Hydrogen bond", D("M130 126L200 150M260 142L330 118M390 126L440 142M20 142L70 119", "#4fd68a", 4, 'stroke-dasharray="3 7"')) + G("R", x.map((a, i) => ball(a, y[i] + (i === 1 ? 62 : -62), 19, "#ffd06a", "R")).join("")) + G("H", x.map((a, i) => ball(a + 40, y[i] + (i === 1 ? -14 : 14), 11, "#fff", "H") + ball(a - 26, y[i] - (i === 1 ? 36 : -36), 11, "#fff", "H")).join("")) + G("N", x.map((a, i) => ball(a, y[i], 21, "#7da7ff", "N")).join("")) + tag(200, 48, "hydrogen bond", 166, 137, 14) + T(230, 262, "each dotted line pulls two molecules together", 13.5));
}
