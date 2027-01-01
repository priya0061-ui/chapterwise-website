// Drawings for Mechanical Properties of Solids
{
const { T, tag, D, G, arrow, move } = F;
const load = (x) => arrow(x, 4, x, 36, "#ff6b9d", 5);
Fig("smBeam", G("Load W", arrow(96, 14, 96, 58, "#ff6b9d", 5) + arrow(262, 14, 262, 50, "#ff6b9d", 5)) + G("Beam that sags", `<path d="M20 70Q96 112 172 70V88Q96 130 20 88Z" fill="#c9905c" stroke="#7a4a20" stroke-width="2.5"/><path d="M14 92H34V150H14ZM158 92H178V150H158Z" fill="#8b93ad"/>`) + D("M20 70H172", "#8f97b5", 1.8, 'stroke-dasharray="5 4"') + G("Sag δ", D("M96 70V91", "#4fd68a", 3)) + T(112, 66, "δ", 15) + G("Length L", D("M24 164H168M24 158V170M168 158V170", "#8f97b5", 2)) + T(96, 186, "L", 15)
 + G("Beam that buckles", `<path d="M254 52H268C300 80 296 118 268 150H254C280 118 284 82 254 52Z" fill="#c9905c" stroke="#7a4a20" stroke-width="2.5"/>`) + T(262, 174, "thin and deep:", 13.5) + T(262, 190, "it buckles", 13.5)
 + G("I shape", `<path d="M350 52H434V72H400V130H434V150H350V130H384V72H350Z" fill="#8b93ad" stroke="#4a5270" stroke-width="2.5"/>`) + T(392, 174, "I shape:", 13.5) + T(392, 190, "strong and light", 13.5));
const col = (x, ends) => `<path d="${ends ? `M${x - 44} 44H${x + 44}V58L${x + 20} 80V188L${x + 44} 210V224H${x - 44}V210L${x - 20} 188V80L${x - 44} 58Z` : `M${x - 20} 64Q${x} 24 ${x + 20} 64V204Q${x} 244 ${x - 20} 204Z`}" fill="#d9c7a5" stroke="#8a7348" stroke-width="2.5"/>`;
Fig("smPillar", `<path d="M40 224H420" stroke="#8f97b5" stroke-width="4"/>` + G("Rounded ends", col(130, 0) + `<path d="M70 32H190V44H70Z" fill="#8b93ad"/>`) + G("Wide ends", col(330, 1) + `<path d="M260 32H400V44H260Z" fill="#8b93ad"/>`) + G("Load", arrow(130, 0, 130, 30, "#ff6b9d", 5) + arrow(330, 0, 330, 30, "#ff6b9d", 5) + arrow(296, 0, 296, 30, "#ff6b9d", 5) + arrow(364, 0, 364, 30, "#ff6b9d", 5)) + T(130, 250, "rounded ends: carries less", 13.5) + T(330, 250, "wide ends: carries more", 13.5));
}
