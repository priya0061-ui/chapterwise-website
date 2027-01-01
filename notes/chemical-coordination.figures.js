// Drawings for Chemical Coordination and Integration
{
const { T, tag, S, D, G, flow } = F;
{
  const cell = (x, y) => `<path d="M${x} ${y - 18}L${x + 6} ${y - 7}L${x + 18} ${y - 6}L${x + 9} ${y + 4}L${x + 6} ${y + 16}L${x - 5} ${y + 9}L${x - 17} ${y + 8}L${x - 9} ${y - 3}L${x - 13} ${y - 14}Z" fill="#ff7f94" stroke="#8f2338" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4.5" fill="#5a1026"/>`;
  const n1 = "M150 74C152 96 156 112 158 126", n2 = "M214 78C212 120 200 150 200 190C202 214 216 228 228 246", vein = "M152 128C140 150 170 150 158 172C150 186 176 188 160 204C140 214 128 220 118 240";
  const dot = (c) => `<circle r="4" fill="${c}" stroke="#4a1020" stroke-width=".8"/>`;
  Fig("nfPit", S("Hypothalamus", "M52 26C120 6 260 6 312 30C318 66 290 92 250 100C236 108 226 120 222 138L136 138C132 116 116 104 88 96C58 86 46 56 52 26Z", "#d8d3e6", "#6a5f8f", 2.5) + S("Stalk", "M136 136H222C214 156 212 170 214 186H146C146 168 144 152 136 136Z", "#f7b98a", "#a8561e", 2.5)
    + S("Anterior pituitary", "M146 184H182V206C184 246 186 290 150 304C104 314 70 284 78 244C84 208 116 190 146 184Z", "#ff9a5c", "#a8461e", 2.5) + S("Posterior pituitary", "M184 184H214C258 192 284 222 276 262C268 300 216 314 190 296C186 260 184 220 184 184Z", "#ffd08f", "#a8651e", 2.5)
    + G("Portal circulation", D(vein, "#8f1420", 7) + D(vein, "#e8505c", 4) + D("M118 240C100 250 104 268 116 274M118 240C130 256 138 262 134 280M118 240C112 226 100 226 96 234", "#e8505c", 3.5))
    + G("Hypothalamic neurons", D(n1, "#8f2338", 5) + D(n1, "#ff9db0", 2.5) + D(n2, "#8f2338", 5) + D(n2, "#ff9db0", 2.5) + D("M228 246L240 252M228 246L230 262M228 246L218 260", "#8f2338", 3) + cell(150, 62) + cell(214, 66))
    + `<g pointer-events="none">${flow(vein, 6, 7, dot("#ffc2e6"))}${flow(n2, 6, 8, dot("#ffe066"))}</g>`
    + tag(346, 40, "Hypothalamus", 300, 40) + tag(346, 88, "Hypothalamic|neurons", 232, 70) + tag(346, 152, "Stalk", 210, 152) + tag(346, 206, "Portal|circulation", 164, 170) + tag(346, 262, "Posterior|pituitary", 272, 250) + T(120, 326, "Anterior pituitary", 14.5));
}
{
  const cx = 118, tube = (x, back) => S("Trachea", `M${x - 24} 90H${x + 24}V300H${x - 24}Z`, "#e8f1fb", "#6f8fb0", 2) + G("Trachea", Array.from({ length: 11 }, (_, i) => back ? D(`M${x - 24} ${104 + i * 18}Q${x - 18} ${110 + i * 18} ${x - 12} ${106 + i * 18}M${x + 12} ${106 + i * 18}Q${x + 18} ${110 + i * 18} ${x + 24} ${104 + i * 18}`, "#8fb4d8", 6) : D(`M${x - 22} ${104 + i * 18}Q${x} ${114 + i * 18} ${x + 22} ${104 + i * 18}`, "#8fb4d8", 7)).join(""));
  const lar = (x) => S("Larynx", `M${x - 34} 40Q${x - 20} 30 ${x} 44Q${x + 20} 30 ${x + 34} 40L${x + 26} 92H${x - 26}Z`, "#ffd9b8", "#a8651e", 2.2);
  const lobe = (x) => F.mirror(x, S("Thyroid gland", `M${x - 18} 118C${x - 30} 96 ${x - 52} 96 ${x - 58} 130C${x - 66} 170 ${x - 58} 214 ${x - 38} 222C${x - 20} 220 ${x - 14} 190 ${x - 14} 178Z`, "#e8636e", "#8f1f2e", 2.5));
  Fig("nfThy", tube(cx) + lar(cx) + S("Isthmus", `M${cx - 18} 172Q${cx} 180 ${cx + 18} 172V200Q${cx} 208 ${cx - 18} 200Z`, "#ffa3a8", "#8f1f2e", 2) + lobe(cx) + tube(330, true) + lar(330) + lobe(330)
    + F.mirror(330, `<ellipse data-p="Parathyroid glands" cx="288" cy="136" rx="8" ry="11" fill="#ffe066" stroke="#8a6a00" stroke-width="2.2"/><ellipse data-p="Parathyroid glands" cx="290" cy="196" rx="8" ry="11" fill="#ffe066" stroke="#8a6a00" stroke-width="2.2"/>`)
    + T(cx, 16, "From the front", 15) + T(330, 16, "From the back", 15) + tag(182, 62, "Larynx", 146, 62, 13.5) + tag(188, 104, "Thyroid", 168, 128, 13.5) + tag(188, 240, "Isthmus", 126, 192, 13.5) + tag(188, 280, "Trachea", 138, 276, 13.5) + T(410, 256, "4 parathyroid", 13) + T(410, 271, "glands", 13) + D("M404 246L374 206M396 246L380 146", "#8f97b5", 1.3));
}
{
  const wedge = (d, n, c) => S(n, d, c, "#8a4a12", 2);
  Fig("nfAdr", S("Kidney", "M70 128C22 122 12 178 16 220C22 276 62 306 92 288C112 272 92 244 88 222C86 200 112 190 118 166C120 142 100 130 70 128Z", "#b8583a", "#6d2a18", 2.5) + D("M96 214C116 226 120 262 122 306", "#f2c98a", 9) + S("Adrenal gland", "M24 142C32 108 56 84 84 82C112 88 124 116 120 142C100 122 52 120 24 142Z", "#ffcf4a", "#a8761e", 2.5)
    + D("M132 112C150 96 160 96 176 104M168 94L178 105L163 108", "#8f97b5", 2.5)
    + wedge("M190 276C196 196 236 62 282 40C330 30 356 150 372 276C378 300 344 304 336 280C326 236 306 200 284 200C258 202 244 240 232 280C222 304 186 302 190 276Z", "Zona glomerulosa", "#ffe27a") + wedge("M202 274C210 200 244 78 284 54C322 48 346 160 360 274C360 288 348 290 344 274C334 226 312 188 284 188C254 190 236 232 222 276C216 290 202 288 202 274Z", "Zona fasciculata", "#ffb84a") + wedge("M212 262C222 200 250 108 285 88C314 90 334 170 350 262C334 214 314 176 284 176C252 178 232 214 212 262Z", "Zona reticularis", "#ff8f4a") + wedge("M224 230C236 190 260 132 285 116C308 124 324 176 336 222C322 190 306 164 284 164C260 166 240 194 224 230Z", "Adrenal medulla", "#d9384a")
    + D("M194 20H352", "#8f97b5", 2) + T(272, 10, "the gland cut open", 13) + G("Adrenal cortex", D("M374 60H382V170H374", "#8f97b5", 2) + `<rect x="368" y="50" width="86" height="130" fill="transparent"/>`)
    + T(70, 66, "Adrenal gland", 14) + T(58, 232, "Kidney", 14, "fill:#fff") + tag(388, 72, "Outer:|glomerulosa", 318, 62, 12) + tag(388, 112, "Middle:|fasciculata", 334, 128, 12) + tag(388, 152, "Inner:|reticularis", 322, 146, 12) + T(414, 40, "Cortex", 14.5) + tag(384, 214, "Medulla", 300, 148, 14));
}
}
