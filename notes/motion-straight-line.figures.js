// Drawings for Motion in a Straight Line
{
const { T, tag, D, G, arrow, move } = F;
const ruler = `<rect x="-17" y="0" width="34" height="190" rx="3" fill="#ffd36b" stroke="#a8741a" stroke-width="2.5"/>` + Array.from({ length: 19 }, (_, i) => `<path d="M-17 ${8 + i * 9.6}h${i % 5 ? 8 : 15}" stroke="#7a4f0c" stroke-width="1.6"/>`).join("");
const arm = (x, y, m, c) => `<g transform="translate(${x} ${y}) scale(${m} 1)"><path d="M-120 -15H-52V17H-120Z" fill="${c}"/><path d="M-54 -13C-40 -20 -24 -18 -12 -15C-4 -13 -4 -4 -12 -4L-34 -3M-54 14C-40 22 -24 18 -12 13C-4 9 -4 2 -12 2L-34 2L-54 -13Z" fill="#f6c9a0" stroke="#9a5b34" stroke-width="2" stroke-linejoin="round"/></g>`;
const pair = (x, y, c) => `<path d="M${x - 118} ${y - 15}H${x - 56}V${y + 18}H${x - 118}Z" fill="${c}" stroke="#2a3a6a" stroke-width="2"/><path d="M${x - 58} ${y - 14}C${x - 44} ${y - 24} ${x - 30} ${y - 20} ${x - 19} ${y - 9}L${x - 19} ${y + 3}L${x - 40} ${y + 1}L${x - 36} ${y + 18}H${x - 58}Z" fill="#f6c9a0" stroke="#9a5b34" stroke-width="2" stroke-linejoin="round"/>`;
Fig("msRuler", G("Ruler", `<g transform="translate(140 0)">${move("translate", "0 36;0 36;0 104;0 104", 4, ruler, 'keyTimes="0;.45;.6;1" calcMode="spline" keySplines="0 0 1 1;.5 0 1 1;0 0 1 1"')}</g>`)
 + G("Friend's hand", `<g>${pair(140, 44, "#b58cff")}<animate attributeName="opacity" values="1;1;.35;.35" keyTimes="0;.45;.5;1" dur="4s" repeatCount="indefinite"/></g>`) + G("Your fingers", `<path d="M258 214H322V248H258Z" fill="#5fc9a0" stroke="#1d6a4a" stroke-width="2"/><path d="M260 216C240 206 176 208 163 218C157 224 160 230 168 230L206 230L170 236C160 240 164 250 174 249L260 247Z" fill="#f6c9a0" stroke="#9a5b34" stroke-width="2" stroke-linejoin="round"/>`)
 + G("Distance d", D("M208 126H226M208 194H226M217 128V150M217 172V192", "#ff6b9d", 2.5)) + T(217, 167, "d", 17) + T(70, 88, "friend lets go", 13.5) + T(318, 270, "you catch it", 13.5) + T(350, 80, "t = √(2d/g)", 18) + T(350, 106, "d = 21 cm: t ≈ 0.2 s", 14));
}
