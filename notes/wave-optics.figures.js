// Drawings for Wave Optics
{
const { T, tag, D, G, arrow } = F;
const inc = [0, .35, .7].map((k) => { const x = 130 - 90 * .643 * k - 0, y = 220 - 90 * .766 * k; return D(`M${x} ${y}L${x + 117.3 * 1.05} ${y - 98.5 * 1.05}`, "#7da7ff", k ? 1.6 : 4); }).join("");
Fig("woReflect", G("Mirror", `<path d="M40 220H430V236H40Z" fill="#8b93ad"/><path d="M40 220H430" stroke="#e6ecff" stroke-width="3"/>`) + G("Normal", D("M130 220V60M330 220V60", "#8f97b5", 1.6, 'stroke-dasharray="5 5"')) + G("Wave that comes in, AB", inc) + G("Path BC", arrow(247.3, 121.500, 330, 220, "#ffb52e", 3) + arrow(66, 143.800, 130, 220, "#ffb52e", 3)) + G("Small wave from A", D("M258.600 220A128.600 128.600 0 0 0 73 104.700", "#ff9ac0", 2, 'stroke-dasharray="6 4"')) + G("Path AE", arrow(130, 220, 212.700, 121.500, "#5fe08f", 3) + arrow(330, 220, 394, 143.800, "#5fe08f", 3)) + G("Wave that goes out, CE", D("M330 220L212.700 121.500", "#5fe08f", 4))
 + T(122, 254, "A", 16) + T(338, 254, "C", 16) + T(256, 112, "B", 16) + T(204, 112, "E", 16) + T(114, 160, "i", 15) + T(146, 160, "r", 15) + T(230, 284, "BC = AE, so i = r", 15));
}
