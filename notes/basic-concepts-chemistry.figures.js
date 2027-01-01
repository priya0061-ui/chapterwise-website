// Drawings for Some Basic Concepts of Chemistry
{
const { T, D, G } = F;
const GL = "#8fa5cc", W = "#5fb4ff", marks = (x, y0, y1, n, w = 9) => Array.from({ length: n }, (_, i) => D(`M${x} ${y0 + (y1 - y0) * i / (n - 1)}h${i % 5 ? w : w * 1.7}`, "#8f97b5", 1.4)).join("");
Fig("bcVolume", G("Measuring cylinder", `<rect x="34" y="116" width="42" height="146" fill="${W}" opacity=".8"/>` + D("M32 40V262H78V40M26 40H38", GL, 3.5) + `<rect x="18" y="262" width="74" height="10" rx="3" fill="${GL}"/>` + marks(48, 60, 244, 21))
 + G("Burette", `<rect x="132" y="66" width="16" height="150" fill="${W}" opacity=".8"/>` + D("M130 22V222L137 232V244M150 22V222L143 232V244M137 256V280M143 256V280", GL, 3) + `<rect x="122" y="243" width="36" height="13" rx="4" fill="#ffb35c" stroke="#a8641a" stroke-width="2"/>` + marks(134, 40, 210, 21, 6) + `<path d="M140 284q5 8 0 11q-5 -3 0 -11z" fill="${W}"><animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite"/></path>`)
 + G("Pipette", `<path d="M212 118C200 126 200 166 212 176V262L216 272L220 262V176C232 166 232 126 220 118V74H212Z" fill="${W}" opacity=".8"/>` + D("M212 20V118C200 126 200 166 212 176V262L216 274L220 262V176C232 166 232 126 220 118V20", GL, 3) + D("M206 74H226", "#ff6b9d", 3))
 + G("Volumetric flask", `<path d="M344 90H364V168C410 186 414 262 390 272H318C294 262 298 186 344 168Z" fill="${W}" opacity=".8"/>` + D("M342 34V166C296 184 290 268 316 274H392C418 268 412 184 366 166V34M336 34H372", GL, 3.5) + D("M338 90H370", "#ff6b9d", 3) + `<path d="M344 34V22H364V34Z" fill="#ffb35c" stroke="#a8641a" stroke-width="2"/>`)
 + T(56, 306, "cylinder", 14) + T(140, 311, "burette", 14) + T(216, 306, "pipette", 14) + T(354, 306, "volumetric flask", 14) + T(420, 94, "one mark", 13) + T(258, 78, "one mark", 13));
}
