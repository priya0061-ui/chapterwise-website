// Drawings for Locomotion and Movement
{
const { T, tag, S, D, G, bone, BONE, EDGE, comb, dots } = F;
{ // a muscle cut across
  const spots = [[150, 92, 50], [214, 170, 50], [126, 190, 46], [184, 254, 38], [222, 82, 26], [96, 128, 18]];
  const inFace = (x, y) => ((x - 165) / 104) ** 2 + ((y - 165) / 132) ** 2 < .95;
  const fib = spots.map(([x, y, r]) => comb(x - r, y - r, x + r, y + r, 8.500, (a, b, c) => Math.hypot(a - x, b - y) < r - c * .8));
  Fig("nfMuscle", S("Fascia", "M165 26H330V304H165Z", "#c96a72") + `<g pointer-events="none">${D("M250 60H330M262 110H330M270 165H330M262 220H330M250 270H330", "#8f3a46", 3)}${D("M240 44H330M268 136H330M266 194H330M240 288H330", "#e79aa0", 4)}</g>`
    + `<ellipse data-p="Fascia" cx="165" cy="165" rx="112" ry="140" fill="#f2b56b" stroke="#a8651e" stroke-width="3"/><ellipse cx="165" cy="165" rx="101" ry="129" fill="#ffe1d6" pointer-events="none"/>`
    + spots.map(([x, y, r]) => `<circle data-p="Fascicle" cx="${x}" cy="${y}" r="${r}" fill="#f7b3bd" stroke="#b8475a" stroke-width="3"/>`).join("") + S("Muscle fibre", dots(fib.flat()), "#e8637a", "#8f2338", 1.6)
    + G("Blood capillary", [[172, 140], [98, 158], [176, 214], [186, 58], [150, 236]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#d3202b" stroke="#fff" stroke-width="1.5"/>`).join("") + D("M98 158C70 160 60 168 20 162M176 214C120 236 80 226 18 236", "#d3202b", 5))
    + G("Muscle fibre", `<rect x="14" y="184" width="112" height="22" rx="11" fill="#e8637a" stroke="#8f2338" stroke-width="2"/>` + D("M26 184V206M36 184V206M46 184V206M56 184V206M66 184V206M76 184V206M86 184V206M96 184V206", "#8f2338", 1.4)) + `<ellipse data-p="Sarcolemma" cx="16" cy="195" rx="8" ry="12" fill="#ffd7dd" stroke="#6d1626" stroke-width="3.5"/>`
    + tag(342, 60, "Fascia", 240, 60) + tag(342, 112, "Fascicle|(muscle bundle)", 256, 146) + tag(342, 176, "Muscle fibre", 230, 178) + tag(342, 236, "Blood capillary", 177, 214) + T(44, 268, "Sarcolemma", 14) + D("M30 256L16 208", "#8f97b5", 1.3));
}
{ // thin filament
  const X = (i) => 26 + i * 15, wave = (i, s) => 84 + s * 15 * Math.sin(i * .52), back = (i, s) => s * Math.cos(i * .52) > 0;
  const bead = (i, s) => `<circle cx="${X(i)}" cy="${wave(i, s).toFixed(1)}" r="9.5" fill="${s > 0 ? "#ffb35c" : "#ffd08f"}" stroke="#a8651e" stroke-width="1.5"/>`;
  const n = 21, half = (front) => Array.from({ length: n }, (_, i) => [1, -1].filter((s) => back(i, s) === front).map((s) => bead(i, s)).join("")).join("");
  const line = (s, w, c) => D(Art.through(Array.from({ length: 41 }, (_, k) => [20 + k * 7.8, 84 + s * 15 * Math.sin((k * 7.8 - 6) / 15 * .52 + .75)])), c, w);
  Fig("nfActin", G("F actin", half(false)) + G("Tropomyosin", line(-1, 5, "#1d5fa8") + line(1, 5, "#1d5fa8")) + G("F actin", half(true)) + G("Tropomyosin", line(-1, 3, "#6db3f2"))
    + G("Troponin", [70, 162, 254].map((x) => [[0, 0], [9, -7], [13, 4]].map(([a, b]) => `<circle cx="${x + a}" cy="${60 + b}" r="6" fill="#c65bd0" stroke="#6d1f78" stroke-width="1.5"/>`).join("")).join(""))
    + tag(360, 40, "Troponin", 270, 58) + tag(360, 90, "Tropomyosin", 330, 78) + tag(360, 136, "F actin", 312, 98) + T(170, 150, "one bead = one G actin", 13.5) + D("M170 140L176 106", "#8f97b5", 1.3));
}
{ // myosin
  const tail = Art.through(Array.from({ length: 23 }, (_, i) => [20 + i * 9, 162 + 7 * Math.sin(i * 1.05)])), tail2 = Art.through(Array.from({ length: 23 }, (_, i) => [20 + i * 9, 162 - 7 * Math.sin(i * 1.05)]));
  Fig("nfMyosin", G("Tail", D(tail, "#7a1f1f", 11) + D(tail, "#e0605a", 7) + D(tail2, "#7a1f1f", 11) + D(tail2, "#ff9a8c", 7)) + S("Short arm", "M212 158C232 156 236 132 246 112L262 120C254 146 246 172 218 172Z", "#ffbf5e", "#a8651e", 2)
    + S("Head", "M238 116C226 88 246 44 280 46C312 50 312 92 288 108C272 120 254 126 238 116Z", "#ff8a7a", "#8f2338", 2.5) + `<ellipse data-p="ATP binding site" cx="258" cy="92" rx="11" ry="9" fill="#ffe066" stroke="#8a6a00" stroke-width="2"/>` + `<path data-p="Actin binding site" d="M276 46C296 44 310 60 306 80L294 76C296 64 290 56 276 58Z" fill="#59d08d" stroke="#14632b" stroke-width="2"/>`
    + `<g pointer-events="none">${Art.flow("M330 160C300 150 280 120 260 94", 2, 5, `<g><circle r="10" fill="#ffe066" stroke="#8a6a00"/><text style="font-size:7.5px;font-weight:700;fill:#23305c">ATP</text></g>`)}</g>`
    + tag(338, 40, "Actin binding|site", 304, 60) + tag(338, 96, "Head", 294, 96) + tag(200, 66, "ATP binding|site", 248, 90) + tag(338, 196, "Short arm", 236, 164) + T(110, 126, "Tail (LMM)", 14.5) + D("M110 136V150", "#8f97b5", 1.3) + D("M318 44H326V172H318", "#8f97b5", 2) + T(396, 140, "cross arm (HMM)", 13));
}
{ // skull, facing right
  const m = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${+x + 72} ${+y + 10}`), P = (n, d, f) => S(n, m(d), f, "#7a5a35", 2);
  Fig("nfSkull", P("Parietal", "M172 20C100 16 44 54 32 114L70 136Q96 104 130 110L178 100L178 78Z", "#ffd0a8") + P("Frontal", "M172 20C224 22 262 60 262 120L222 116L190 112L178 100L178 78Z", "#ffe9b8") + P("Occipital", "M32 114C26 152 38 192 74 210L104 206L92 172L70 136Z", "#c9dcff")
    + P("Temporal", "M70 136Q96 104 130 110Q160 116 166 150L160 176L138 186L130 208L112 202L92 172Z", "#ffb3a6") + P("Sphenoid", "M166 150Q168 130 162 114L178 100L190 112L198 142L180 168L160 176Z", "#b9e6c9")
    + `<ellipse cx="304" cy="148" rx="25" ry="21" fill="#2b2140" stroke="#7a5a35" stroke-width="2"/>` + P("Ethmoid", "M224 124L238 122L238 148L226 150Z", "#d8b6f0") + P("Lacrimal", "M239 126L251 128L250 150L239 149Z", "#7fd3e0") + P("Nasal", "M252 122L264 124L278 154L262 150Z", "#ffa8d2")
    + P("Zygomatic", "M196 150Q212 164 240 160L246 180L222 188L206 174L168 176L168 166L196 162Z", "#f7d35c") + P("Maxilla", "M250 152L264 152L274 178L270 202L206 204L212 188L246 182L242 160Z", "#b6e07c")
    + G("Maxilla", [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${282 + i * 8.6}" y="213" width="8" height="11" rx="2.5" fill="#fff" stroke="#7a5a35"/>`).join("")) + G("Mandible", [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${286 + i * 8.6}" y="226" width="8" height="12" rx="2.5" fill="#fff" stroke="#7a5a35"/>`).join("")) + P("Mandible", "M158 186L176 180L182 198L198 230L266 228L268 250Q258 264 230 260L186 252Q164 244 160 214Z", "#ffc9a0")
    + P("Occipital condyle", "M92 208Q104 202 122 206Q124 220 108 222Q94 220 92 208Z", "#ff7d6e") + P("Hyoid", "M150 270Q176 292 206 274L208 284Q176 304 146 282Z", "#e8d5f7") + `<circle cx="208" cy="188" r="4" fill="#5a2a20"/>`
    + tag(90, 70, "Parietal", 140, 76) + tag(90, 160, "Temporal", 176, 160) + tag(90, 210, "Occipital", 126, 180) + tag(90, 256, "Occipital|condyle", 178, 226) + tag(352, 22, "Frontal", 296, 62) + tag(364, 52, "Sphenoid", 252, 130) + tag(364, 82, "Ethmoid", 304, 142) + tag(364, 112, "Lacrimal", 317, 146) + tag(364, 142, "Nasal", 336, 144) + tag(364, 174, "Zygomatic", 304, 186) + tag(364, 206, "Maxilla", 332, 194) + tag(364, 256, "Mandible", 326, 258) + tag(364, 300, "Hyoid", 274, 290));
}
{ // spine from the side, front to the left
  const way = [[176, 22], [166, 60], [176, 96], [204, 150], [206, 200], [192, 250], [182, 290], [190, 326]], at = (() => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", Art.through(way)); const L = p.getTotalLength(); return (t) => { const a = p.getPointAtLength(L * t), b = p.getPointAtLength(Math.min(L, L * t + 1)), c = p.getPointAtLength(Math.max(0, L * t - 1)); return [a.x, a.y, Math.atan2(b.y - c.y, b.x - c.x) * 57.296 - 90]; }; })();
  const kinds = [["Cervical (7)", 7, 8.2, 22, 14, "#ffd06b"], ["Thoracic (12)", 12, 10.8, 27, 22, "#ff9f8a"], ["Lumbar (5)", 5, 15.6, 36, 20, "#8fd0ff"]]; let t = 0, s = "", y = {}; const total = 7 * 8.2 + 12 * 10.8 + 5 * 15.6 + 8;
  for (const [name, n, h, w, sp, c] of kinds) { y[name] = []; for (let i = 0; i < n; i++) { const [a, b, r] = at((t + h / 2) / total); y[name].push([a, b]); t += h; s += `<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${r.toFixed(1)})"><g data-p="${name}"><path d="M${w / 2 - 2} ${-h * .3}L${w / 2 + sp} ${h * .45}L${w / 2 + sp - 4} ${h * .8}L${w / 2 - 2} ${h * .3}Z" fill="${c}" stroke="#7a5a35" stroke-width="1.4"/><rect x="${-w / 2}" y="${-h / 2 + 1}" width="${w}" height="${h - 3.2}" rx="3" fill="${c}" stroke="#7a5a35" stroke-width="1.6"/></g><rect data-p="Intervertebral disc" x="${-w / 2 + 2}" y="${h / 2 - 2.6}" width="${w - 4}" height="3" rx="1.5" fill="#3f8fd6"/></g>`; } }
  const mid = (k) => [y[k][0], y[k][y[k].length - 1]], br = (k) => { const [a, b] = mid(k); return D(`M250 ${a[1] - 4}H258V${b[1] + 5}H250`, "#8f97b5", 2); }, lab = (k, w) => { const [a, b] = mid(k); return `<g>${T(312, (a[1] + b[1]) / 2, w, 15, "text-anchor:start").replace('x="312"', 'x="268"')}</g>`; };
  Fig("nfSpine", s + S("Sacral (1, fused)", "M170 318L208 312C222 330 224 350 214 368L200 366C196 346 186 332 170 318Z", "#c7a6f0", "#5b3a94", 2) + D("M182 326L212 322M192 338L218 334M198 350L218 348", "#5b3a94", 1.4) + S("Coccygeal (1, fused)", "M200 370L212 370C212 380 206 390 196 394C198 384 200 378 200 370Z", "#7fd6a0", "#1f7a45", 2)
    + br("Cervical (7)") + br("Thoracic (12)") + br("Lumbar (5)") + lab("Cervical (7)", "Cervical: 7") + lab("Thoracic (12)", "Thoracic: 12") + lab("Lumbar (5)", "Lumbar: 5") + tag(268, 340, "Sacrum: 1 (fused)", 216, 342) + tag(268, 384, "Coccyx: 1 (fused)", 206, 382) + tag(120, 262, "Intervertebral|disc", 172, 264) + tag(130, 24, "Atlas|(first vertebra)", 162, 24) + T(70, 160, "front", 13, "opacity:.75") + T(390, 160, "back", 13, "opacity:.75"));
}
{ // ribs from the front
  const cx = 176; let s = "", num = "";
  for (let i = 12; i >= 1; i--) { const y = 34 + i * 17, w = [46, 66, 82, 94, 102, 107, 110, 110, 107, 100, 86, 62][i - 1], kind = i < 8 ? "True ribs" : i < 11 ? "False ribs" : "Floating ribs", c = i < 8 ? "#ffe0a6" : i < 11 ? "#ff9f8a" : "#b99af0";
    const end = i < 11 ? [cx + w * .52, y + 40 + i * 1.6] : [cx + w * .96, y + 26 + (12 - i) * 4], d = `M${cx + 9} ${y}C${cx + w * .7} ${y - 16} ${cx + w * 1.25} ${y + 10} ${end[0] + (i < 11 ? w * .34 : 0)} ${end[1] - (i < 11 ? 14 : 0)}` + (i < 11 ? `Q${end[0] + w * .2} ${end[1]} ${end[0]} ${end[1]}` : "");
    const st = i < 8 ? [cx + 11, 74 + i * 13.5] : [cx + 176 * .23 + (i - 8) * 5, 0], car = i < 8 ? `M${end[0]} ${end[1]}Q${(end[0] + st[0]) / 2} ${end[1] - 2} ${st[0]} ${st[1]}` : `M${end[0]} ${end[1]}L${cx + 30 + (i - 8) * 6} ${198 + (i - 8) * 14}`;
    const one = `<path d="${d}" fill="none" stroke="#7a5a35" stroke-width="10.5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/>`, k = i < 11 ? `<path d="${car}" fill="none" stroke="#2f7fb5" stroke-width="8.5" stroke-linecap="round"/><path d="${car}" fill="none" stroke="#a9dcff" stroke-width="5.5" stroke-linecap="round"/>` : "";
    s += G("Hyaline cartilage", F.mirror(cx, k)) + G(kind, F.mirror(cx, one)); num += T(i > 10 ? 40 : cx - w - 18, y + (i > 10 ? 24 : 14), i, 12.5); }
  const spine = Array.from({ length: 14 }, (_, i) => `<rect x="${cx - 11}" y="${36 + i * 19}" width="22" height="15" rx="4" fill="#e8d6b0" stroke="#7a5a35" stroke-width="1.5"/>`).join("");
  Fig("nfRibs", spine + s + S("Sternum", `M${cx - 17} 70Q${cx} 62 ${cx + 17} 70L${cx + 13} 92L${cx + 10} 168Q${cx} 190 ${cx - 10} 168L${cx - 13} 92Z`, "#fff3d6", "#7a5a35", 2) + num
    + tag(326, 60, "Sternum", 190, 76) + tag(326, 112, "True ribs|1 to 7", 276, 120) + tag(326, 168, "Hyaline|cartilage", 216, 148) + tag(326, 214, "False ribs|8 to 10", 284, 200) + tag(326, 274, "Floating ribs|11 and 12", 214, 234));
}
const hand = (x, y, toes) => { let c = "", m = "", p = ""; const row = [[-13, 0], [-4, -2], [5, -2], [14, 0], [-10, 10], [-1, 9], [8, 9], [16, 10]];
  for (const [a, b] of toes ? row.slice(0, 7) : row) c += `<ellipse cx="${x + a}" cy="${y + b}" rx="5.4" ry="5" fill="#ffd06b" stroke="${EDGE}" stroke-width="1.4"/>`;
  for (let i = 0; i < 5; i++) { const s = (i - 2) * 10.5, thumb = i === 0, x1 = x + s * .85 + 1, y1 = y + 20 - (thumb && !toes ? 6 : 0), dx = (i - 2) * 2.8 - (thumb && !toes ? 9 : 0), L = toes ? 25 : thumb ? 18 : 27; m += bone(x1, y1, x1 + dx, y1 + L, 5, 1.4);
    let px = x1 + dx, py = y1 + L + 3; const lens = toes ? (thumb ? [13, 10] : [10, 7, 6]) : thumb ? [14, 11] : [[], [17, 12, 9], [19, 13, 10], [18, 12, 9], [13, 9, 8]][i]; for (const l of lens) { p += bone(px, py, px + dx / L * l, py + l, 4.4, 1.35); px += dx / L * (l + 2.5); py += l + 2.5; } }
  return [c, m, p]; };
{ // right arm from the front: the thumb is on the outer side
  const [c, m, p] = hand(142, 318);
  Fig("nfArm", S("Scapula", "M150 46L214 58Q218 100 186 146Q176 118 158 84Z", "#cfe0ff", "#4a67a8", 2) + D("M158 60L208 72", "#4a67a8", 3) + S("Scapula", "M146 38L176 44L172 58L150 54Z", "#a9c4ff", "#4a67a8", 2) + S("Clavicle", "M150 34C176 16 206 42 246 26L248 36C206 54 178 30 154 44Z", BONE, EDGE, 2)
    + `<ellipse data-p="Glenoid cavity" cx="157" cy="68" rx="6" ry="12" fill="#5a78c9" stroke="#2b3f7a" stroke-width="1.6"/>` + G("Humerus", `<circle cx="141" cy="66" r="14" fill="${BONE}" stroke="${EDGE}" stroke-width="2"/>` + bone(134, 74, 140, 190, 14, 1.25, 1.5)) + G("Radius", bone(131, 204, 130, 304, 9, 1.4, 1.8)) + G("Ulna", bone(148, 200, 156, 304, 9, 1.9, 1.3)) + G("Carpals (8)", c) + G("Metacarpals (5)", m) + G("Phalanges (14)", p)
    + tag(290, 24, "Clavicle", 230, 34) + tag(290, 76, "Scapula", 202, 92) + tag(290, 116, "Glenoid cavity", 158, 72) + tag(290, 156, "Humerus", 142, 150) + tag(290, 238, "Ulna (little|finger side)", 154, 250) + tag(96, 240, "Radius|(thumb side)", 126, 250) + tag(290, 318, "Carpals: 8", 164, 324) + tag(290, 354, "Metacarpals: 5", 166, 352) + tag(290, 396, "Phalanges: 14", 168, 388));
}
{ // right leg from the front
  const [c, m, p] = hand(158, 358, true);
  Fig("nfLeg", S("Ilium", "M140 22Q178 4 206 34L210 66L176 78L156 80Q132 60 140 22Z", "#ffd9b0", EDGE, 2) + S("Pubis", "M176 78L210 66L232 86L226 98L190 92Z", "#a9dcff", "#2f7fb5", 2) + S("Ischium", "M166 82L190 92L212 98L204 118L186 124L172 108Z", "#c7a6f0", "#5b3a94", 2) + `<circle data-p="Acetabulum" cx="162" cy="80" r="17" fill="#8a5a3a" stroke="#4a2c18" stroke-width="2"/>`
    + G("Femur", `<circle cx="159" cy="80" r="12" fill="${BONE}" stroke="${EDGE}" stroke-width="2"/><path d="M154 74L128 86L134 102L162 90Z" fill="${BONE}" stroke="${EDGE}" stroke-width="1.6"/>` + bone(133, 92, 152, 208, 15, 1.2, 1.6)) + G("Tibia", bone(158, 224, 160, 338, 14, 1.5, 1.3)) + G("Fibula", bone(137, 228, 142, 340, 6, 1.6, 1.8)) + `<ellipse data-p="Patella" cx="154" cy="212" rx="10" ry="11" fill="#ffd06b" stroke="${EDGE}" stroke-width="2"/>`
    + G("Tarsals (7)", c) + G("Metatarsals (5)", m) + G("Phalanges (14)", p)
    + tag(290, 28, "Ilium", 200, 40) + tag(290, 76, "Pubis", 216, 84) + tag(290, 118, "Ischium", 198, 112) + tag(96, 66, "Acetabulum", 150, 72) + tag(290, 160, "Femur", 150, 156) + tag(290, 212, "Patella", 162, 212) + tag(290, 268, "Tibia", 164, 276) + tag(96, 288, "Fibula", 138, 288) + tag(290, 344, "Tarsals: 7", 176, 360) + tag(290, 380, "Metatarsals: 5", 182, 392) + tag(290, 414, "Phalanges: 14", 184, 414));
}
}
