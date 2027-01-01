// Drawings for Gravitation
{
const { T, tag, S, D, G, arrow, move } = F;
const orbit = "M40 140A190 116 0 0 1 420 140A190 116 0 0 1 40 140";
Fig("grEllipse", G("Ellipse", D(orbit, "#7da7ff", 3)) + G("Major axis 2a", D("M40 140H420", "#ffc94d", 2.5)) + G("Minor axis 2b", D("M230 24V256", "#5fe08f", 2.5))
 + G("Focus", `<circle cx="80" cy="140" r="17" fill="#ffd34d" stroke="#e08a10" stroke-width="3"/><circle cx="380" cy="140" r="6" fill="none" stroke="#ffc94d" stroke-width="2.5"/>`)
 + G("Perihelion P", `<circle cx="40" cy="140" r="6" fill="#ff6b9d"/>`) + G("Aphelion A", `<circle cx="420" cy="140" r="6" fill="#b58cff"/>`) + `<circle r="10" fill="#4fa3ff" stroke="#1c4f9a" stroke-width="2" pointer-events="none"><animateMotion path="${orbit}" dur="7s" repeatCount="indefinite" calcMode="spline" keyPoints="0;.5;1" keyTimes="0;.5;1" keySplines=".2 .55 .75 .8;.25 .2 .8 .45"/></circle>`
 + T(22, 134, "P", 16) + T(438, 134, "A", 16) + T(98, 176, "Sun, focus S", 13) + T(362, 168, "focus S′", 13) + T(300, 132, "a", 15) + T(244, 90, "b", 15) + T(230, 282, "PA = 2a: the longest line. a = semi-major axis", 13.5));
const big = (x, y, more = "") => `<circle cx="${x}" cy="${y}" r="25" fill="#8b93ad" stroke="#464f70" stroke-width="2.5" ${more}/>`;
Fig("grCavendish", `<path d="M160 22H300" stroke="#8f97b5" stroke-width="7"/>` + G("Thin wire", D("M230 25V150", "#ffc94d", 2.5) + `<path d="M216 74A15 6 0 0 0 244 74" fill="none" stroke="#ff6b9d" stroke-width="2.5"/><path d="M247 66L246 78L236 73Z" fill="#ff6b9d"/>`)
 + G("Big lead balls", big(84, 214) + big(376, 104)) + T(84, 262, "big ball S₁", 13) + T(376, 68, "big ball S₂", 13)
 + `<ellipse cx="230" cy="158" rx="150" ry="46" fill="none" stroke="#8f97b5" stroke-width="1.5" stroke-dasharray="5 5"/>`
 + `<g pointer-events="all"><g>` + G("Bar with small balls", `<path d="M84 158L376 158" stroke="#d9a066" stroke-width="8" stroke-linecap="round"><animate attributeName="d" values="M82 150L378 166;M86 168L374 148;M86 168L374 148;M82 150L378 166" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/></path><circle cx="84" cy="158" r="12" fill="#ff8f6b" stroke="#9c3a1a" stroke-width="2.5"><animate attributeName="cy" values="150;168;168;150" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/></circle><circle cx="376" cy="158" r="12" fill="#ff8f6b" stroke="#9c3a1a" stroke-width="2.5"><animate attributeName="cy" values="166;148;148;166" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/></circle>`) + `</g></g>`
 + T(44, 148, "A", 15) + T(416, 170, "B", 15) + tag(296, 226, "bar with small balls", 270, 160, 13) + tag(282, 52, "thin wire", 231, 48, 13));
Fig("grShell", G("Shell", `<circle cx="112" cy="150" r="66" fill="none" stroke="#7da7ff" stroke-width="13"/><circle cx="352" cy="150" r="78" fill="none" stroke="#7da7ff" stroke-width="13"/>`)
 + G("Ball outside", `<circle cx="216" cy="150" r="9" fill="#ff8f6b" stroke="#9c3a1a" stroke-width="2"/>` + arrow(204, 150, 142, 150, "#ff6b9d", 4)) + G("Centre", `<circle cx="112" cy="150" r="5" fill="#ffc94d"/>` + D("M112 150H140", "#ffc94d", 2, 'stroke-dasharray="4 4"'))
 + G("Ball inside", `<circle cx="326" cy="136" r="9" fill="#5fe08f" stroke="#1d7a42" stroke-width="2"/>` + arrow(315, 128, 296, 114, "#8f97b5", 2.4) + arrow(338, 145, 382, 175, "#8f97b5", 2.4) + arrow(337, 128, 356, 110, "#8f97b5", 2.4) + arrow(317, 146, 302, 164, "#8f97b5", 2.4))
 + T(112, 48, "outside: pulled", 14) + T(112, 64, "to the centre", 14) + T(352, 48, "inside: all pulls cancel", 14) + T(112, 252, "F = GMm/r²", 15) + T(352, 252, "F = 0", 15));
}
