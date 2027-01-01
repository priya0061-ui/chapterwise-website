// Drawings for Electric Charges and Fields
{
const { T, tag, D, G, move } = F;
const minus = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#6f9dff" stroke="#23448f" stroke-width="1.500"/><path d="M${x - 3.5} ${y}h7" stroke="#fff" stroke-width="2"/>`;
const leaf = (s) => `<g transform="translate(200 206)">${move("rotate", `${-4 * s};${-4 * s};${-34 * s};${-34 * s};${-4 * s}`, 6, `<rect x="${s > 0 ? 0 : -5}" y="0" width="5" height="66" fill="#ffd34d" stroke="#a8741a" stroke-width="1.5"/>`, 'keyTimes="0;.25;.4;.85;1"')}</g>`;
Fig("elScope", G("Glass jar", `<path d="M150 112H250V140Q300 160 300 214V284Q300 296 288 296H112Q100 296 100 284V214Q100 160 150 140Z" fill="#8fd0ff" opacity=".2"/>` + D("M150 112V140Q100 160 100 214V284Q100 296 112 296H288Q300 296 300 284V214Q300 160 250 140V112", "#8fa5cc", 4)) + G("Rubber stopper", `<path d="M146 100H254L248 126H152Z" fill="#8a4a2a" stroke="#4a2210" stroke-width="2"/>`)
 + G("Metal rod", `<rect x="195" y="58" width="10" height="150" fill="#c4ccdd" stroke="#5a6688" stroke-width="2"/>`) + G("Metal knob", `<circle cx="200" cy="50" r="17" fill="#c4ccdd" stroke="#5a6688" stroke-width="2.5"/>`) + G("Gold leaves", leaf(1) + leaf(-1))
 + G("Charged rod", move("translate", "-70 -10;-70 -10;0 0;0 0;-70 -10", 6, `<rect x="66" y="34" width="116" height="16" rx="8" fill="#b58cff" stroke="#4a2a8a" stroke-width="2"/>` + [88, 112, 136, 160].map((x) => minus(x, 42)).join(""), 'keyTimes="0;.25;.4;.85;1"'))
 + tag(330, 50, "metal knob", 218, 50, 14) + tag(330, 112, "rubber stopper", 250, 112, 14) + tag(330, 166, "metal rod", 206, 168, 14) + tag(330, 226, "gold leaves", 214, 242, 14) + tag(330, 276, "glass jar", 299, 266, 14) + T(92, 78, "charged rod", 14));
}
