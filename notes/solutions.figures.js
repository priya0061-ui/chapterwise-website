// Drawings for Solutions
{
const { T, tag, D, G, arrow, move, flow } = F;
const salt = Array.from({ length: 22 }, (_, i) => `<circle cx="${84 + (i * 47) % 128}" cy="${108 + (i * 61) % 118}" r="5" fill="#ff9a4d" stroke="#a8541a"/>`).join("");
Fig("soRo", G("Salt water", `<rect x="60" y="84" width="172" height="166" fill="#4f9dff" opacity=".75"/>` + salt) + G("Pure water", `<rect x="244" y="120" width="160" height="130" fill="#a9dcff" opacity=".85"/>`) + G("Membrane (SPM)", `<path d="M238 60V250" stroke="#b58cff" stroke-width="10" stroke-dasharray="9 4"/>`) + D("M58 40V252H406V60M406 216", "#9fb4d8", 5)
 + G("Piston", move("translate", "0 -8;0 6;0 6;0 -8", 5, `<rect x="62" y="70" width="168" height="14" rx="3" fill="#8b93ad" stroke="#4a5270" stroke-width="2"/><rect x="138" y="30" width="16" height="42" fill="#8b93ad"/>` + arrow(110, 24, 110, 66, "#ff6b9d", 5) + arrow(184, 24, 184, 66, "#ff6b9d", 5), 'keyTimes="0;.5;.8;1"'))
 + G("Water goes through", [128, 168, 208].map((y, i) => flow(`M176 ${y}H330`, 3, 3.4 + i * .3, `<circle r="5" fill="#fff" stroke="#23607a" stroke-width="1.500"/>`)).join("")) + G("Outlet", `<path d="M404 220H438V232H404Z" fill="#a9dcff" stroke="#9fb4d8" stroke-width="2"/>` + flow("M440 228V262", 3, 1.2, `<circle r="4" fill="#a9dcff"/>`))
 + T(146, 16, "pressure bigger than Π", 14) + T(146, 276, "salt water", 14) + T(324, 276, "pure water", 14) + tag(300, 44, "membrane (SPM)", 243, 72, 13.5));
}
