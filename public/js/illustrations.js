// Иллюстрации слов в стилистике макета Figma: плоские формы без контуров, мягкая тень на земле,
// яркий шарф, палитра «Солнечная северная сказка».
// Лошадь, лиса, заяц, медведь, солнце, горы, медаль, «Цвета» и «Семья» — векторы из макета Figma;
// остальные нарисованы в том же стиле.

const FIGMA = {
"bear":["0 0 273 237","<ellipse cx=\"136.754\" cy=\"216.263\" rx=\"112.22\" ry=\"9.99533\" fill=\"#C9DFCF\"/><ellipse cx=\"137.663\" cy=\"158.108\" rx=\"78.5997\" ry=\"53.6113\" fill=\"#B98A64\"/><ellipse cx=\"138.117\" cy=\"168.558\" rx=\"39.0727\" ry=\"35.8923\" fill=\"#DCB994\"/><ellipse cx=\"79.9627\" cy=\"65.8783\" rx=\"24.534\" ry=\"24.9883\" fill=\"#B98A64\"/><ellipse cx=\"197.181\" cy=\"65.8783\" rx=\"24.534\" ry=\"24.9883\" fill=\"#B98A64\"/><circle cx=\"79.5083\" cy=\"64.9697\" r=\"12.267\" fill=\"#825C48\"/><circle cx=\"196.726\" cy=\"64.9697\" r=\"12.267\" fill=\"#825C48\"/><ellipse cx=\"139.48\" cy=\"110.403\" rx=\"79.5083\" ry=\"52.2483\" fill=\"#C69A73\"/><ellipse cx=\"102.225\" cy=\"100.862\" rx=\"4.089\" ry=\"4.54333\" fill=\"#243E43\"/><ellipse cx=\"174.01\" cy=\"100.862\" rx=\"4.089\" ry=\"4.54333\" fill=\"#243E43\"/><ellipse cx=\"138.572\" cy=\"129.939\" rx=\"30.4403\" ry=\"20.8993\" fill=\"#E9CCAA\"/><ellipse cx=\"139.48\" cy=\"119.49\" rx=\"12.267\" ry=\"7.72367\" fill=\"#654B3D\"/><path d=\"M124.487 132.665C134.18 139.329 143.872 139.329 153.565 132.665C143.872 143.569 134.18 143.569 124.487 132.665Z\" fill=\"#825C48\"/><ellipse cx=\"79.5083\" cy=\"202.633\" rx=\"32.2577\" ry=\"16.356\" fill=\"#A57756\"/><ellipse cx=\"195.818\" cy=\"202.633\" rx=\"32.2577\" ry=\"16.356\" fill=\"#A57756\"/><path d=\"M72.6933 149.021H204.45L207.176 167.195L159.017 169.921L172.647 198.089L144.478 193.546L135.391 169.012L72.6933 165.377V149.021Z\" fill=\"#147D79\"/><circle cx=\"144.024\" cy=\"164.923\" r=\"6.815\" fill=\"#FFD25A\"/>"],
"horse":["0 0 252 218","<ellipse cx=\"125.968\" cy=\"199.206\" rx=\"103.369\" ry=\"9.207\" fill=\"#C9DFCF\"/><path d=\"M72.843 92.907C26.315 92.907 34.216 131.078 18.414 171.158C42.117 190.244 72.843 172.113 65.8199 147.301C60.5526 125.353 82.4998 111.038 72.843 92.907Z\" fill=\"#644936\"/><path d=\"M72.819 134.757H102.951L95.418 200.043H74.493L72.819 134.757ZM157.356 134.757H189.162L187.488 200.043H164.052L157.356 134.757Z\" fill=\"#AD7146\"/><path d=\"M76.156 88.6299C104.808 82.0181 146.099 87.8034 181.492 86.1505L201.717 111.771C192.447 153.921 179.807 163.012 140.201 161.359L79.5268 157.227C44.1338 153.095 42.4484 98.5475 76.156 88.6299Z\" fill=\"#D79A62\"/><path d=\"M56.916 134.757H88.722L82.863 200.043H63.612L56.916 134.757ZM130.572 134.757H163.215L158.193 200.043H137.268L130.572 134.757Z\" fill=\"#D79A62\"/><path d=\"M60.264 185.814H84.537V200.88H60.264V185.814ZM80.352 185.814H101.277V200.88H80.352V185.814ZM134.757 185.814H156.519V200.88H134.757V185.814ZM168.237 185.814H189.999V200.88H168.237V185.814Z\" fill=\"#644936\"/><path d=\"M165.726 44.361L199.206 53.568L207.576 140.616H142.29L154.008 72.819L165.726 44.361Z\" fill=\"#D79A62\"/><path d=\"M169.074 40.176C142.29 47.709 152.334 62.775 141.453 70.308L149.823 77.841L137.268 90.396L147.312 100.44L138.105 113.832L154.008 132.246L173.259 63.612L183.303 46.872L169.074 40.176Z\" fill=\"#644936\"/><path d=\"M164.121 46.0767C163.219 17.8214 171.331 5.35588 179.443 13.6663L186.654 40.2595L194.766 11.1731C207.384 7.84899 211.891 33.6112 205.582 51.894L164.121 46.0767Z\" fill=\"#D79A62\"/><ellipse cx=\"194.603\" cy=\"72.819\" rx=\"31.3875\" ry=\"35.991\" fill=\"#D79A62\"/><ellipse cx=\"211.343\" cy=\"89.9775\" rx=\"25.5285\" ry=\"17.9955\" fill=\"#F3CCA1\"/><path d=\"M162.378 46.5187C174.933 26.2654 195.858 31.9363 205.065 40.0376L186.651 58.6706L179.118 49.7592L168.237 61.101L162.378 46.5187Z\" fill=\"#644936\"/><ellipse cx=\"204.646\" cy=\"62.3565\" rx=\"2.9295\" ry=\"3.7665\" fill=\"#243E43\"/><ellipse cx=\"225.153\" cy=\"84.1185\" rx=\"2.511\" ry=\"2.0925\" fill=\"#9B6844\"/><ellipse cx=\"197.951\" cy=\"76.5855\" rx=\"6.2775\" ry=\"3.7665\" fill=\"#ECA183\"/><path d=\"M209.25 92.907C213.714 97.1681 218.457 97.1681 223.479 92.907C220.689 99.603 215.946 99.603 209.25 92.907Z\" fill=\"#9B6844\"/><path d=\"M157.806 97.929L211.611 102.114L213.435 117.18L183.34 114.669L191.548 143.964L174.221 138.942L169.661 115.506L152.334 112.995L157.806 97.929Z\" fill=\"#147D79\"/><circle cx=\"186.651\" cy=\"114.669\" r=\"5.022\" fill=\"#FFD25A\"/>"],
"fox":["0 0 150 130","<ellipse cx=\"75.25\" cy=\"119\" rx=\"61.75\" ry=\"5.5\" fill=\"#C9DFCF\"/><path d=\"M77.5 94.9552C102.258 107.943 121.073 80.9689 132.462 49C151.773 91.4586 132.462 125.925 91.8594 114.936L77.5 94.9552Z\" fill=\"#DD7847\"/><path d=\"M120 69.5L133.444 49C140.683 60.5 141.717 70 137.581 77.5L129.307 74.5L125.688 70L122.585 73L120 69.5Z\" fill=\"#FFF1D6\"/><ellipse cx=\"75.5\" cy=\"88\" rx=\"33.5\" ry=\"28.5\" fill=\"#E68A50\"/><ellipse cx=\"67.5\" cy=\"90.75\" rx=\"14\" ry=\"22.25\" fill=\"#FFF1D6\"/><path d=\"M36.5 58.5L39.5 15L66.5 34L83 32.5L105 15.5L106 60.5L36.5 58.5Z\" fill=\"#DB7145\"/><path d=\"M43.5 44.5L44.5 23L60.5 36L43.5 44.5ZM83.5 36L97.5 23L99.5 47.5L83.5 36Z\" fill=\"#813F37\"/><path d=\"M32.5 44.4949C53.5 37.1684 84.5 37.1684 110 44.4949L94.5 72.3355L71.5 86.5L48.5 73.3123L32.5 44.4949Z\" fill=\"#E68A50\"/><path d=\"M33 56L68.5 68L109.5 56L93.5 73L71.5 86.5L50.5 74L33 56Z\" fill=\"#FFF1D6\"/><ellipse cx=\"53.5\" cy=\"54.75\" rx=\"2\" ry=\"2.25\" fill=\"#243E43\"/><ellipse cx=\"89\" cy=\"54.75\" rx=\"2\" ry=\"2.25\" fill=\"#243E43\"/><path d=\"M67 67.7955C71 66.0682 75.1667 66.0682 79.5 67.7955L73.5 76L67 67.7955Z\" fill=\"#243E43\"/><ellipse cx=\"57\" cy=\"113.75\" rx=\"9.5\" ry=\"6.25\" fill=\"#813F37\"/><ellipse cx=\"94\" cy=\"113.75\" rx=\"9.5\" ry=\"6.25\" fill=\"#813F37\"/><path d=\"M48 82H90.5L92.5 91.5L71 91L77 101L64 99L60 91L48 90V82Z\" fill=\"#147D79\"/>"],
"hare":["0 0 150 130","<ellipse cx=\"75.25\" cy=\"119\" rx=\"61.75\" ry=\"5.5\" fill=\"#C9DFCF\"/><ellipse cx=\"112.5\" cy=\"100.25\" rx=\"11\" ry=\"11.25\" fill=\"white\"/><ellipse cx=\"76.75\" cy=\"88.5\" rx=\"34.25\" ry=\"29\" fill=\"#C6DDE0\"/><ellipse cx=\"76.25\" cy=\"93\" rx=\"19.25\" ry=\"19\" fill=\"#F7FCF4\"/><ellipse cx=\"56.5\" cy=\"32.5\" rx=\"9.5\" ry=\"28\" fill=\"#C6DDE0\"/><ellipse cx=\"86.5\" cy=\"30.5\" rx=\"9.5\" ry=\"29\" fill=\"#C6DDE0\"/><ellipse cx=\"56.5\" cy=\"30.5\" rx=\"3.5\" ry=\"19.5\" fill=\"#EAAE9E\"/><ellipse cx=\"86.5\" cy=\"28.75\" rx=\"3.5\" ry=\"20.75\" fill=\"#EAAE9E\"/><ellipse cx=\"72\" cy=\"65.5\" rx=\"32.5\" ry=\"25\" fill=\"#D5E7E6\"/><ellipse cx=\"58\" cy=\"61.5\" rx=\"2\" ry=\"2.5\" fill=\"#243E43\"/><ellipse cx=\"87\" cy=\"61.5\" rx=\"2\" ry=\"2.5\" fill=\"#243E43\"/><ellipse cx=\"73\" cy=\"75.75\" rx=\"10\" ry=\"6.25\" fill=\"#F7FCF4\"/><ellipse cx=\"72.75\" cy=\"69.75\" rx=\"3.25\" ry=\"2.25\" fill=\"#CE8F88\"/><ellipse cx=\"53.25\" cy=\"71.25\" rx=\"4.75\" ry=\"2.75\" fill=\"#ECAFA0\"/><ellipse cx=\"93.25\" cy=\"71.25\" rx=\"4.75\" ry=\"2.75\" fill=\"#ECAFA0\"/><ellipse cx=\"55.5\" cy=\"114.25\" rx=\"15.5\" ry=\"6.25\" fill=\"#D5E7E6\"/><ellipse cx=\"97\" cy=\"114.25\" rx=\"15.5\" ry=\"6.25\" fill=\"#D5E7E6\"/><path d=\"M49.5 84.5H93L95 93L74.5 93.5L80 105L68.5 103L64 93.5L49.5 92.5V84.5Z\" fill=\"#E66B4E\"/>"],
"medal":["0 0 265 265","<path d=\"M75.8562 159L129.519 170.925L96.725 265L81.8187 238.5L60.95 253.075L75.8562 159ZM129.519 170.925L180.2 159L204.05 253.075L177.219 238.5L165.294 265L129.519 170.925Z\" fill=\"#E66B4E\"/><circle cx=\"132.5\" cy=\"113.95\" r=\"111.3\" fill=\"#D9A332\"/><ellipse cx=\"132.5\" cy=\"107.325\" rx=\"111.3\" ry=\"107.325\" fill=\"#FFD25A\"/><ellipse cx=\"132.5\" cy=\"107.325\" rx=\"90.1\" ry=\"86.125\" fill=\"#FFE696\"/><path d=\"M132.5 47.7L152.375 88.2957L198.75 95.0617L165.625 127.538L173.575 174.9L132.5 153.249L91.425 174.9L99.375 127.538L66.25 95.0617L112.625 88.2957L132.5 47.7Z\" fill=\"#E66B4E\"/>"],
"sun":["0 0 77 77","<path d=\"M38.5 0L46.2 11.55L60.06 6.16L62.37 21.56L77 25.41L69.3 38.5L77 52.36L61.6 56.21L59.29 71.61L45.43 66.22L38.5 77L30.8 65.45L16.94 71.61L14.63 56.21L0 51.59L7.7 38.5L0 24.64L15.4 20.79L17.71 6.16L31.57 11.55L38.5 0Z\" fill=\"#FFD25A\"/><circle cx=\"38.5\" cy=\"38.5\" r=\"23.87\" fill=\"#FFDD79\"/><ellipse cx=\"29.645\" cy=\"35.035\" rx=\"1.925\" ry=\"2.695\" fill=\"#243E43\"/><ellipse cx=\"47.355\" cy=\"35.035\" rx=\"1.925\" ry=\"2.695\" fill=\"#243E43\"/><path d=\"M30.8 42.35C35.9333 46.6728 41.0667 46.6728 46.2 42.35C41.0667 52.6167 35.9333 52.6167 30.8 42.35Z\" fill=\"#243E43\"/>"],
"nature":["0 0 132 115","<ellipse cx=\"66\" cy=\"54.78\" rx=\"59.4\" ry=\"49.5\" fill=\"#DFEFF3\"/><g transform=\"translate(14.52 6.6)\"><path d=\"M21.12 0L25.344 6.336L32.947 3.379L34.214 11.827L42.24 13.939L38.016 21.12L42.24 28.723L33.792 30.835L32.525 39.283L24.922 36.326L21.12 42.24L16.896 35.904L9.293 39.283L8.026 30.835L0 28.301L4.224 21.12L0 13.517L8.448 11.405L9.715 3.379L17.318 6.336L21.12 0Z\" fill=\"#FFD25A\"/><circle cx=\"21.12\" cy=\"21.12\" r=\"13.09\" fill=\"#FFDD79\"/><ellipse cx=\"16.26\" cy=\"19.22\" rx=\"1.06\" ry=\"1.48\" fill=\"#243E43\"/><ellipse cx=\"25.98\" cy=\"19.22\" rx=\"1.06\" ry=\"1.48\" fill=\"#243E43\"/><path d=\"M16.9 23.23C19.7 25.6 22.5 25.6 25.3 23.23C22.5 28.86 19.7 28.86 16.9 23.23Z\" fill=\"#243E43\"/></g><path d=\"M5.94 104.94L45.54 39.6L76.56 76.84L97.68 48.75L124.74 104.94H5.94Z\" fill=\"#AACFC6\"/><path d=\"M102.3 44.22L116.16 67.32H110.88L123.42 91.08H105.6V108.24H99V91.08H82.5L94.38 67.32H88.44L102.3 44.22Z\" fill=\"#147D79\"/><ellipse cx=\"66\" cy=\"102.3\" rx=\"63.36\" ry=\"6.6\" fill=\"#D4E7CE\"/>"],
"colors":["0 0 132 115","<ellipse cx=\"38.94\" cy=\"63.69\" rx=\"26.4\" ry=\"29.37\" fill=\"#E66B4E\"/><ellipse cx=\"73.59\" cy=\"44.88\" rx=\"30.69\" ry=\"31.68\" fill=\"#FFD25A\"/><ellipse cx=\"95.37\" cy=\"76.89\" rx=\"26.73\" ry=\"29.37\" fill=\"#147D79\"/><ellipse cx=\"63.03\" cy=\"28.38\" rx=\"6.93\" ry=\"3.96\" fill=\"#FFF1BB\"/><ellipse cx=\"27.72\" cy=\"48.18\" rx=\"5.94\" ry=\"3.3\" fill=\"#FFC0A4\"/>"],
"family":["0 0 132 115","<defs><clipPath id=\"fa\"><rect width=\"40.26\" height=\"84.48\" transform=\"translate(11.88 18.48)\"/></clipPath><clipPath id=\"fb\"><rect width=\"40.26\" height=\"84.48\" transform=\"translate(80.52 17.16)\"/></clipPath><clipPath id=\"fc\"><rect width=\"40.26\" height=\"67.584\" transform=\"translate(48.18 40.92)\"/></clipPath></defs><ellipse cx=\"66\" cy=\"55.44\" rx=\"60.72\" ry=\"52.14\" fill=\"#FFE4D7\"/><g clip-path=\"url(#fa)\"><ellipse cx=\"32.01\" cy=\"74.91\" rx=\"20.13\" ry=\"27.39\" fill=\"#147D79\"/><ellipse cx=\"31.35\" cy=\"37.62\" rx=\"16.83\" ry=\"19.14\" fill=\"#664D40\"/><ellipse cx=\"31.68\" cy=\"40.26\" rx=\"14.52\" ry=\"13.86\" fill=\"#EFC09A\"/><ellipse cx=\"25.74\" cy=\"39.27\" rx=\"1.32\" ry=\"1.65\" fill=\"#243E43\"/><ellipse cx=\"36.3\" cy=\"39.27\" rx=\"1.32\" ry=\"1.65\" fill=\"#243E43\"/><path d=\"M27.06 44.88C29.48 46.64 31.9 46.64 34.32 44.88C31.9 49.28 29.48 49.28 27.06 44.88Z\" fill=\"#243E43\"/></g><g clip-path=\"url(#fb)\"><ellipse cx=\"100.65\" cy=\"73.59\" rx=\"20.13\" ry=\"27.39\" fill=\"#E66B4E\"/><ellipse cx=\"99.99\" cy=\"36.3\" rx=\"16.83\" ry=\"19.14\" fill=\"#664D40\"/><ellipse cx=\"100.32\" cy=\"38.94\" rx=\"14.52\" ry=\"13.86\" fill=\"#D5A27C\"/><ellipse cx=\"94.38\" cy=\"37.95\" rx=\"1.32\" ry=\"1.65\" fill=\"#243E43\"/><ellipse cx=\"104.94\" cy=\"37.95\" rx=\"1.32\" ry=\"1.65\" fill=\"#243E43\"/><path d=\"M95.7 43.56C98.12 45.32 100.54 45.32 102.96 43.56C100.54 47.96 98.12 47.96 95.7 43.56Z\" fill=\"#243E43\"/></g><g clip-path=\"url(#fc)\"><ellipse cx=\"64.28\" cy=\"86.06\" rx=\"16.1\" ry=\"21.91\" fill=\"#FFD25A\"/><ellipse cx=\"64.28\" cy=\"56.23\" rx=\"13.46\" ry=\"15.31\" fill=\"#664D40\"/><ellipse cx=\"65.08\" cy=\"59.93\" rx=\"11.62\" ry=\"11.09\" fill=\"#E6B38C\"/><ellipse cx=\"62.04\" cy=\"57.88\" rx=\"1.32\" ry=\"1.65\" fill=\"#243E43\"/><ellipse cx=\"72.6\" cy=\"57.88\" rx=\"1.32\" ry=\"1.65\" fill=\"#243E43\"/><path d=\"M63.36 62.04C65.78 63.8 68.2 63.8 70.62 62.04C68.2 66.44 65.78 66.44 63.36 62.04Z\" fill=\"#243E43\"/></g>"]
};

const INK = '#243E43';
const GROUND = '<ellipse cx="75" cy="119" rx="55" ry="5.5" fill="#C9DFCF"/>';
const eye = (x, y, r = 1) => `<ellipse cx="${x}" cy="${y}" rx="${2 * r}" ry="${2.5 * r}" fill="${INK}"/>`;
const scarf = (x, y, c, s = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0H43.5L45.5 8.5L25 9L30.5 20.5L19 18.5L14.5 9L0 8Z" fill="${c}"/>`;
const star = (cx, cy, R, r) => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r : R;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    p.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return p.join(' ');
};
const face = (cx, cy, k = 1) =>
  `<ellipse cx="${cx - 8 * k}" cy="${cy}" rx="${2 * k}" ry="${2.6 * k}" fill="${INK}"/><ellipse cx="${cx + 8 * k}" cy="${cy}" rx="${2 * k}" ry="${2.6 * k}" fill="${INK}"/>` +
  `<path d="M${cx - 6 * k} ${cy + 7 * k}C${cx - 2 * k} ${cy + 12 * k} ${cx + 2 * k} ${cy + 12 * k} ${cx + 6 * k} ${cy + 7 * k}C${cx + 2 * k} ${cy + 16 * k} ${cx - 2 * k} ${cy + 16 * k} ${cx - 6 * k} ${cy + 7 * k}Z" fill="${INK}"/>` +
  `<ellipse cx="${cx - 14 * k}" cy="${cy + 8 * k}" rx="${4.5 * k}" ry="${2.6 * k}" fill="#ECAFA0" opacity=".85"/><ellipse cx="${cx + 14 * k}" cy="${cy + 8 * k}" rx="${4.5 * k}" ry="${2.6 * k}" fill="#ECAFA0" opacity=".85"/>`;

const VB = '0 0 150 130';
const A = {}; // id -> [viewBox, markup]

// ---------- Животные ----------
A.animals_at = FIGMA.horse;
A.animals_sahyl = FIGMA.fox;
A.animals_kuobah = FIGMA.hare;
A.animals_ehe = FIGMA.bear;

A.animals_yt = [VB, GROUND +
  `<ellipse cx="112" cy="95" rx="6" ry="16" transform="rotate(28 112 95)" fill="#AD7146"/>` +
  `<ellipse cx="75" cy="92" rx="31" ry="27" fill="#D79A62"/><ellipse cx="75" cy="101" rx="16" ry="18" fill="#FFF1D6"/>` +
  `<ellipse cx="58" cy="114" rx="10" ry="6" fill="#AD7146"/><ellipse cx="92" cy="114" rx="10" ry="6" fill="#AD7146"/>` +
  `<ellipse cx="45" cy="54" rx="10" ry="19" transform="rotate(14 45 54)" fill="#8A5A3A"/><ellipse cx="105" cy="54" rx="10" ry="19" transform="rotate(-14 105 54)" fill="#8A5A3A"/>` +
  `<ellipse cx="75" cy="56" rx="30" ry="26" fill="#D79A62"/><ellipse cx="89" cy="51" rx="9" ry="10" fill="#AD7146"/>` +
  `<ellipse cx="75" cy="68" rx="15" ry="11" fill="#FFF1D6"/><ellipse cx="75" cy="63" rx="5" ry="3.6" fill="${INK}"/>` +
  `<path d="M68 72Q75 79 82 72" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><ellipse cx="75" cy="79" rx="3.6" ry="4.6" fill="#ECA183"/>` +
  eye(62, 51) + eye(88, 51) + scarf(53, 82, '#E66B4E')];

A.animals_ynah = [VB, GROUND +
  `<path d="M110 82Q124 88 119 104" fill="none" stroke="#4D6368" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="119" cy="108" rx="3.5" ry="6" fill="#4D6368"/>` +
  `<ellipse cx="75" cy="92" rx="37" ry="26" fill="#F7FCF4"/><ellipse cx="97" cy="88" rx="12" ry="9" fill="#4D6368"/><ellipse cx="55" cy="100" rx="9" ry="6.5" fill="#4D6368"/>` +
  `<rect x="46" y="102" width="15" height="16" rx="5" fill="#F7FCF4"/><rect x="89" y="102" width="15" height="16" rx="5" fill="#F7FCF4"/>` +
  `<rect x="46" y="113" width="15" height="6" rx="3" fill="#4D6368"/><rect x="89" y="113" width="15" height="6" rx="3" fill="#4D6368"/>` +
  `<path d="M57 36Q52 22 61 18Q62 28 65 34Z" fill="#F3CCA1"/><path d="M93 36Q98 22 89 18Q88 28 85 34Z" fill="#F3CCA1"/>` +
  `<ellipse cx="44" cy="48" rx="12" ry="6" transform="rotate(-18 44 48)" fill="#F7FCF4"/><ellipse cx="44" cy="48" rx="6.5" ry="3" transform="rotate(-18 44 48)" fill="#ECAFA0"/>` +
  `<ellipse cx="106" cy="48" rx="12" ry="6" transform="rotate(18 106 48)" fill="#F7FCF4"/><ellipse cx="106" cy="48" rx="6.5" ry="3" transform="rotate(18 106 48)" fill="#ECAFA0"/>` +
  `<ellipse cx="75" cy="54" rx="27" ry="24" fill="#F7FCF4"/><ellipse cx="62" cy="42" rx="11" ry="8" fill="#4D6368"/>` +
  `<ellipse cx="75" cy="67" rx="17" ry="12" fill="#ECAFA0"/><ellipse cx="68" cy="67" rx="2" ry="3" fill="#CE8F88"/><ellipse cx="82" cy="67" rx="2" ry="3" fill="#CE8F88"/>` +
  eye(62, 53) + eye(88, 53) + scarf(54, 80, '#147D79')];

A.animals_boro = [VB, GROUND +
  `<path d="M104 102Q130 100 126 72Q114 84 100 90Z" fill="#8FA3A8"/>` +
  `<ellipse cx="75" cy="92" rx="32" ry="27" fill="#9DB0B5"/><ellipse cx="73" cy="99" rx="14" ry="19" fill="#F1F6F5"/>` +
  `<ellipse cx="57" cy="114" rx="10" ry="6" fill="#6F858B"/><ellipse cx="93" cy="114" rx="10" ry="6" fill="#6F858B"/>` +
  `<path d="M40 54L43 12L66 32Z" fill="#8FA3A8"/><path d="M110 54L107 12L84 32Z" fill="#8FA3A8"/><path d="M47 40L49 23L60 33Z" fill="#5E7378"/><path d="M103 40L101 23L90 33Z" fill="#5E7378"/>` +
  `<path d="M38 52Q38 30 75 30Q112 30 112 52Q112 80 75 90Q38 80 38 52Z" fill="#9DB0B5"/>` +
  `<path d="M38 56Q56 70 75 66Q94 70 112 56Q106 82 75 90Q44 82 38 56Z" fill="#F1F6F5"/>` +
  `<path d="M67 65Q75 61 83 65L75 75Z" fill="${INK}"/>` + eye(57, 51) + eye(93, 51) + scarf(53, 81, '#E66B4E')];

A.animals_chychaah = [VB, GROUND +
  `<path d="M48 94L20 110L28 88Z" fill="#5FA8BF"/>` +
  `<ellipse cx="75" cy="82" rx="31" ry="29" fill="#8CC7D8"/><ellipse cx="82" cy="94" rx="19" ry="17" fill="#FFF1D6"/>` +
  `<circle cx="82" cy="56" r="23" fill="#8CC7D8"/><path d="M70 36Q72 24 82 28Q78 32 80 38Z" fill="#5FA8BF"/>` +
  `<path d="M56 78Q42 98 62 108Q74 96 74 78Z" fill="#5FA8BF"/>` +
  `<path d="M101 54L122 60L101 67Z" fill="#E68A50"/><circle cx="90" cy="53" r="3" fill="${INK}"/><circle cx="91" cy="52" r="1" fill="#fff"/>` +
  `<ellipse cx="94" cy="65" rx="5" ry="3" fill="#ECAFA0"/>` +
  `<path d="M70 108V117M84 108V117" stroke="#E68A50" stroke-width="3" stroke-linecap="round"/>` +
  scarf(60, 76, '#E66B4E', 0.8)];

A.animals_taba = [VB, GROUND +
  `<rect x="38" y="96" width="11" height="22" rx="4" fill="#A9693F"/><rect x="54" y="96" width="11" height="22" rx="4" fill="#A9693F"/>` +
  `<rect x="30" y="96" width="0" height="0"/>` +
  `<ellipse cx="68" cy="86" rx="38" ry="24" fill="#C98B5A"/><ellipse cx="104" cy="82" rx="0.1" ry="0.1"/>` +
  `<rect x="74" y="96" width="11" height="22" rx="4" fill="#C98B5A"/><rect x="90" y="96" width="11" height="22" rx="4" fill="#C98B5A"/>` +
  `<rect x="38" y="113" width="11" height="6" rx="3" fill="#644936"/><rect x="74" y="113" width="11" height="6" rx="3" fill="#644936"/><rect x="54" y="113" width="11" height="6" rx="3" fill="#644936"/><rect x="90" y="113" width="11" height="6" rx="3" fill="#644936"/>` +
  `<ellipse cx="32" cy="80" rx="6" ry="9" fill="#FFF1D6"/>` +
  `<path d="M86 78L98 38L120 44L112 86Z" fill="#C98B5A"/><ellipse cx="97" cy="82" rx="10" ry="12" fill="#FFF1D6"/>` +
  `<path d="M104 32Q96 16 104 6M101 20L92 16M103 12L111 8M116 32Q126 18 120 6M122 18L131 14" fill="none" stroke="#644936" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<ellipse cx="102" cy="36" rx="4.5" ry="9" transform="rotate(-30 102 36)" fill="#C98B5A"/>` +
  `<ellipse cx="114" cy="46" rx="17" ry="14" transform="rotate(-12 114 46)" fill="#C98B5A"/><ellipse cx="128" cy="52" rx="11" ry="8" fill="#F3CCA1"/>` +
  `<ellipse cx="136" cy="51" rx="3.4" ry="2.8" fill="${INK}"/>` + eye(118, 42) + scarf(86, 64, '#147D79', 0.85)];

A.animals_kuoska = [VB, GROUND +
  `<path d="M102 108Q134 108 125 76" fill="none" stroke="#E68A50" stroke-width="10" stroke-linecap="round"/>` +
  `<ellipse cx="75" cy="94" rx="28" ry="25" fill="#E68A50"/><ellipse cx="75" cy="101" rx="14" ry="17" fill="#FFF1D6"/>` +
  `<ellipse cx="62" cy="114" rx="9" ry="5.5" fill="#FFF1D6"/><ellipse cx="88" cy="114" rx="9" ry="5.5" fill="#FFF1D6"/>` +
  `<path d="M45 50L47 16L68 33Z" fill="#DB7145"/><path d="M105 50L103 16L82 33Z" fill="#DB7145"/><path d="M50 40L51 25L62 33Z" fill="#ECA183"/><path d="M100 40L99 25L88 33Z" fill="#ECA183"/>` +
  `<ellipse cx="75" cy="56" rx="31" ry="26" fill="#E68A50"/>` +
  `<path d="M75 31V42M65 33L67 42M85 33L83 42" stroke="#C85F36" stroke-width="3" stroke-linecap="round"/>` +
  `<ellipse cx="75" cy="68" rx="14" ry="9" fill="#FFF1D6"/><path d="M71 63H79L75 68Z" fill="#CE8F88"/>` +
  `<path d="M72 72Q75 75 78 72" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>` +
  `<path d="M58 66H46M58 70L47 74M92 66H104M92 70L103 74" stroke="#C85F36" stroke-width="1.6" stroke-linecap="round"/>` +
  eye(62, 54) + eye(88, 54) + scarf(53, 80, '#147D79')];

// ---------- Природа ----------
const SUNB = FIGMA.sun[1];
A.nature_kun = FIGMA.sun;
A.nature_yy = [VB,
  `<mask id="moonm"><rect width="150" height="130" fill="#fff"/><circle cx="92" cy="50" r="31" fill="#000"/></mask>` +
  `<circle cx="68" cy="64" r="40" fill="#FFD25A" mask="url(#moonm)"/>` +
  `<path d="M44 68q5 5 10 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M42 82q6 6 12 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
  `<ellipse cx="40" cy="76" rx="4.5" ry="2.6" fill="#F4A58F" opacity=".8"/>` +
  `<polygon points="${star(112, 34, 9, 4)}" fill="#FFD25A"/><polygon points="${star(124, 72, 7, 3)}" fill="#FFD25A"/><polygon points="${star(104, 98, 5, 2.4)}" fill="#E66B4E"/>`];
A.nature_sulus = [VB,
  `<polygon points="${star(75, 66, 46, 21)}" fill="#FFD25A"/><polygon points="${star(75, 67, 33, 15)}" fill="#FFDD79"/>` +
  face(75, 64, 0.85) +
  `<polygon points="${star(22, 30, 8, 3.5)}" fill="#E66B4E"/><polygon points="${star(130, 28, 6, 2.6)}" fill="#FFD25A"/><polygon points="${star(128, 104, 7, 3)}" fill="#FFD25A"/>`];
A.nature_mod = [VB, GROUND +
  `<path transform="translate(-52.6 14.6) scale(.9)" d="M102.3 44.22L116.16 67.32H110.88L123.42 91.08H105.6V108.24H99V91.08H82.5L94.38 67.32H88.44L102.3 44.22Z" fill="#74A99A"/>` +
  `<path transform="translate(-58.8 -28.7) scale(1.3)" d="M102.3 44.22L116.16 67.32H110.88L123.42 91.08H105.6V108.24H99V91.08H82.5L94.38 67.32H88.44L102.3 44.22Z" fill="#147D79"/>` +
  `<circle cx="104" cy="112" r="3" fill="#FFD25A"/><circle cx="46" cy="114" r="2.6" fill="#E66B4E"/>`];
A.nature_uu = [VB,
  `<ellipse cx="75" cy="116" rx="52" ry="6" fill="#BFE3F3"/>` +
  `<path d="M75 14C75 14 110 56 110 82A35 35 0 0 1 40 82C40 56 75 14 75 14Z" fill="#6BB8DB"/>` +
  `<path d="M52 88C52 98 58 104 66 106" fill="none" stroke="#BFE3F3" stroke-width="5" stroke-linecap="round"/>` +
  face(76, 78, 0.8)];
A.nature_haar = (() => {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const a = (i * 60 * Math.PI) / 180;
    s += `<g transform="rotate(${i * 60} 75 62)"><path d="M75 20V104M75 34l-10 -8M75 34l10 -8M75 90l-10 8M75 90l10 8" fill="none" stroke="#8CC7D8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return [VB, s + `<circle cx="75" cy="62" r="9" fill="#DFEFF3"/><circle cx="75" cy="62" r="4.5" fill="#8CC7D8"/><circle cx="22" cy="28" r="4" fill="#BFE3F3"/><circle cx="130" cy="100" r="5" fill="#BFE3F3"/><circle cx="128" cy="30" r="3" fill="#BFE3F3"/>`];
})();
A.nature_hallaan = [VB,
  `<g fill="#A9CAD6" transform="translate(0 6)"><circle cx="48" cy="72" r="21"/><circle cx="76" cy="56" r="28"/><circle cx="104" cy="70" r="22"/><rect x="30" y="72" width="94" height="22" rx="11"/></g>` +
  `<g fill="#EAF5F9"><circle cx="48" cy="72" r="21"/><circle cx="76" cy="56" r="28"/><circle cx="104" cy="70" r="22"/><rect x="30" y="72" width="94" height="22" rx="11"/></g>` +
  face(76, 72, 0.8) + `<polygon points="${star(122, 26, 9, 4)}" fill="#FFD25A"/><polygon points="${star(24, 36, 6, 2.6)}" fill="#FFD25A"/>`];
A.nature_haya = [VB, GROUND +
  `<g transform="translate(-6 -2) scale(1.18)"><path d="M5.94 104.94L45.54 39.6L76.56 76.84L97.68 48.75L124.74 104.94H5.94Z" fill="#AACFC6"/>` +
  `<path d="M45.54 39.6L54.85 50.8L50 54L45 50.5L40 54.5L35.64 55.9Z" fill="#F7FCF4"/><path d="M97.68 48.75L103.1 60L99 62L95 59L89.2 60Z" fill="#F7FCF4"/></g>` +
  `<path d="M106 112V104M101 104L106 92L111 104Z" fill="#147D79" stroke="#147D79" stroke-width="2" stroke-linejoin="round"/>`];
A.nature_orus = [VB,
  `<ellipse cx="75" cy="70" rx="62" ry="48" fill="#D4E7CE"/>` +
  `<path d="M16 96C48 82 38 54 74 58C108 62 96 36 132 26" fill="none" stroke="#7CC3E0" stroke-width="24" stroke-linecap="round"/>` +
  `<path d="M18 92C48 78 38 50 74 54C106 58 96 32 130 22" fill="none" stroke="#A9D4E8" stroke-width="4" stroke-linecap="round" stroke-dasharray="14 12"/>` +
  `<path d="M26 40v-14M22 40l4-12M30 40l-3-12" stroke="#74A99A" stroke-width="3" stroke-linecap="round"/><circle cx="118" cy="98" r="4" fill="#FFD25A"/><circle cx="30" cy="104" r="3.4" fill="#E66B4E"/>`];
A.nature_tyal = [VB,
  `<g fill="none" stroke="#8CC7D8" stroke-width="7" stroke-linecap="round"><path d="M18 52H86C106 52 106 30 90 30"/><path d="M28 76H112C134 76 134 102 114 102"/><path d="M18 100H64"/></g>` +
  `<ellipse cx="120" cy="46" rx="10" ry="5" transform="rotate(-30 120 46)" fill="#E66B4E"/><ellipse cx="44" cy="26" rx="9" ry="4.5" transform="rotate(20 44 26)" fill="#FFD25A"/>`];

// ---------- Семья ----------
const person = ({ x = 75, y = 40, s = 1.45, body, skin, hair, extra = '', behind = '' }) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${behind}` +
  `<path d="M-21 60C-21 38 -13 24 0 24C13 24 21 38 21 60Z" fill="${body}"/>` +
  `<ellipse cx="0" cy="-1" rx="16.8" ry="19.1" fill="${hair}"/><ellipse cx="0" cy="2" rx="14.5" ry="13.9" fill="${skin}"/>` +
  `<ellipse cx="-5.3" cy="1" rx="1.3" ry="1.65" fill="${INK}"/><ellipse cx="5.3" cy="1" rx="1.3" ry="1.65" fill="${INK}"/>` +
  `<path d="M-5 6.6C-2.5 8.3 2.5 8.3 5 6.6C2.5 11 -2.5 11 -5 6.6Z" fill="${INK}"/>` +
  `<ellipse cx="-9" cy="6" rx="2.6" ry="1.6" fill="#E9967F" opacity=".7"/><ellipse cx="9" cy="6" rx="2.6" ry="1.6" fill="#E9967F" opacity=".7"/>${extra}</g>`;
const BR = '#664D40';
A.family_iyie = [VB, person({ body: '#E66B4E', skin: '#EFC09A', hair: BR, behind: `<ellipse cx="0" cy="12" rx="19.5" ry="24" fill="${BR}"/>`, extra: `<circle cx="13" cy="-12" r="3.4" fill="#FFD25A"/>` })];
A.family_aga = [VB, person({ body: '#147D79', skin: '#D5A27C', hair: BR, extra: `<path d="M-6 10Q0 13 6 10" fill="none" stroke="${BR}" stroke-width="1.6" stroke-linecap="round"/>` })];
A.family_ehee = [VB, person({ body: '#0F615E', skin: '#D5A27C', hair: '#E6E1D8', extra: `<circle cx="-6.2" cy="1" r="4" fill="none" stroke="${INK}" stroke-width="1.1"/><circle cx="6.2" cy="1" r="4" fill="none" stroke="${INK}" stroke-width="1.1"/><path d="M-2.2 1H2.2" stroke="${INK}" stroke-width="1.1"/><path d="M-7 11Q0 6 7 11Q0 14 -7 11Z" fill="#E6E1D8"/>` })];
A.family_ebe = [VB, person({ y: 47, body: '#D4543A', skin: '#EFC09A', hair: '#E6E1D8', behind: `<circle cx="0" cy="-21" r="8.5" fill="#E6E1D8"/>`, extra: `<path d="M-16 26Q0 38 16 26" fill="none" stroke="#FFD25A" stroke-width="3" stroke-linecap="round"/>` })];
A.family_oho = [VB, person({ y: 52, s: 1.3, body: '#FFD25A', skin: '#E6B38C', hair: BR })];
A.family_uol = [VB, person({ y: 44, s: 1.4, body: '#147D79', skin: '#EFC09A', hair: '#3F2E26', extra: `<path d="M-14 -6Q0 -24 14 -6Q0 -12 -14 -6Z" fill="#3F2E26"/>` })];
A.family_kyys = [VB, person({ y: 44, s: 1.4, body: '#E66B4E', skin: '#EFC09A', hair: BR, behind: `<circle cx="-18" cy="8" r="6" fill="${BR}"/><circle cx="18" cy="8" r="6" fill="${BR}"/><circle cx="-17" cy="-4" r="3.4" fill="#FFD25A"/><circle cx="17" cy="-4" r="3.4" fill="#FFD25A"/>` })];
A.family_diie = [VB, GROUND +
  `<rect x="96" y="30" width="11" height="26" rx="2" fill="#AD7146"/>` +
  `<rect x="38" y="62" width="74" height="54" rx="5" fill="#FFF1D6"/><path d="M26 68L75 24L124 68Z" fill="#E66B4E"/><path d="M26 68L124 68L120 74H30Z" fill="#D4543A"/>` +
  `<path d="M66 116V96a9 9 0 0 1 18 0V116Z" fill="#147D79"/><circle cx="80" cy="102" r="1.6" fill="#FFD25A"/>` +
  `<rect x="44" y="78" width="16" height="16" rx="3" fill="#FFD25A"/><rect x="90" y="78" width="16" height="16" rx="3" fill="#FFD25A"/>` +
  `<path d="M52 78V94M44 86H60M98 78V94M90 86H106" stroke="#FFF1D6" stroke-width="2"/><circle cx="75" cy="50" r="6" fill="#FFF1D6"/>`];

// ---------- Еда ----------
const BREAD = GROUND +
  `<path d="M26 86C24 60 48 46 75 46C102 46 126 60 124 86C124 104 114 114 100 114H50C36 114 26 104 26 86Z" fill="#E3A857"/>` +
  `<path d="M38 78C40 62 58 54 75 54C92 54 110 62 112 78C98 71 52 71 38 78Z" fill="#F1C27A"/>` +
  `<path d="M54 64l8 14M74 60l8 16M94 64l8 14" fill="none" stroke="#C7893C" stroke-width="5" stroke-linecap="round"/>`;
const MILK = GROUND +
  `<rect x="60" y="22" width="30" height="13" rx="5" fill="#147D79"/><rect x="62" y="32" width="26" height="22" rx="4" fill="#BFDDE5"/>` +
  `<path d="M52 50H98V108Q98 116 90 116H60Q52 116 52 108Z" fill="#BFDDE5"/>` +
  `<path d="M55 66H95V108Q95 113 90 113H60Q55 113 55 108Z" fill="#FFFFFF"/><path d="M85 66H95V108Q95 113 90 113H85Z" fill="#E4ECEF"/>` +
  `<rect x="58" y="76" width="34" height="22" rx="6" fill="#DFEFF3"/><path d="M75 79q7 8 0 14q-7 -6 0 -14Z" fill="#6BB8DB"/>`;
A.food_kilieb = [VB, BREAD];
A.food_uut = [VB, MILK];
A.food_et = [VB, GROUND +
  `<path d="M82 74L116 98" stroke="#FFF1D6" stroke-width="13" stroke-linecap="round"/><circle cx="121" cy="98" r="7" fill="#FFF1D6"/><circle cx="116" cy="108" r="7" fill="#FFF1D6"/>` +
  `<ellipse cx="60" cy="62" rx="35" ry="30" fill="#D9604A"/><ellipse cx="55" cy="57" rx="22" ry="17" fill="#E98A75"/><ellipse cx="44" cy="46" rx="8" ry="4.5" transform="rotate(-25 44 46)" fill="#F6B5A6"/>` +
  `<path d="M42 66q10 6 22 -2" fill="none" stroke="#FFF1D6" stroke-width="3" stroke-linecap="round" opacity=".8"/>`];
A.food_balyk = [VB,
  `<path d="M104 62L136 38V86Z" fill="#4FA3C9"/><ellipse cx="68" cy="62" rx="42" ry="27" fill="#6BB8DB"/><ellipse cx="68" cy="73" rx="34" ry="12" fill="#BFE3F3"/>` +
  `<path d="M54 38Q68 22 86 38Z" fill="#4FA3C9"/><path d="M58 48Q50 62 58 76" fill="none" stroke="#4FA3C9" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M72 54q5 7 0 14M86 52q5 8 0 16" fill="none" stroke="#4FA3C9" stroke-width="2.4" stroke-linecap="round"/>` +
  `<circle cx="46" cy="56" r="5.5" fill="#fff"/><circle cx="45" cy="56" r="2.6" fill="${INK}"/><path d="M30 66q4 3 8 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` +
  `<circle cx="22" cy="36" r="4" fill="none" stroke="#6BB8DB" stroke-width="2"/><circle cx="14" cy="22" r="2.6" fill="none" stroke="#6BB8DB" stroke-width="2"/>` +
  `<ellipse cx="75" cy="118" rx="48" ry="5" fill="#C9DFCF"/>`];
A.food_chey = [VB, GROUND +
  `<ellipse cx="75" cy="108" rx="44" ry="8" fill="#FFF1D6"/>` +
  `<path d="M108 74H114C126 74 126 96 112 96H103" fill="none" stroke="#E66B4E" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M40 66H110V82C110 100 98 108 75 108C52 108 40 100 40 82Z" fill="#E66B4E"/><ellipse cx="75" cy="66" rx="35" ry="8" fill="#A9693A"/>` +
  `<path d="M40 84H110" stroke="#FFD25A" stroke-width="5"/><ellipse cx="56" cy="90" rx="5" ry="3" transform="rotate(30 56 90)" fill="#F4A58F"/>` +
  `<path d="M62 54q-7 -8 0 -15q7 -7 0 -15M82 54q-7 -8 0 -15q7 -7 0 -15" fill="none" stroke="#B7D3DD" stroke-width="4" stroke-linecap="round"/>`];
A.food_hayah = [VB,
  `<ellipse cx="75" cy="109" rx="56" ry="9" fill="#147D79"/><ellipse cx="75" cy="106" rx="52" ry="7" fill="#1E9590"/>` +
  `<path d="M32 76H98V106H32Z" fill="#FFD25A"/><path d="M32 76L52 58H118L98 76Z" fill="#FFF1BB"/><path d="M98 76L118 58V88L98 106Z" fill="#F0B93A"/>` +
  `<path d="M58 67H102" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M42 88H88" stroke="#FFF1BB" stroke-width="3" stroke-linecap="round" opacity=".7"/>`];
A.food_salamaat = [VB, GROUND +
  `<path d="M36 70C38 48 58 40 75 40C92 40 112 48 114 70Z" fill="#FFF1D6"/><circle cx="66" cy="52" r="5" fill="#E66B4E"/><circle cx="88" cy="55" r="5" fill="#E66B4E"/><circle cx="78" cy="46" r="4" fill="#9B3E5B"/><ellipse cx="96" cy="48" rx="7" ry="4" fill="#FFD25A"/>` +
  `<path d="M30 70H120C120 100 102 114 75 114C48 114 30 100 30 70Z" fill="#147D79"/><ellipse cx="75" cy="70" rx="45" ry="7" fill="#0F615E"/><path d="M36 70H114" stroke="#0F615E" stroke-width="2"/>` +
  `<circle cx="58" cy="92" r="3.4" fill="#FFD25A"/><circle cx="75" cy="97" r="3.4" fill="#FFD25A"/><circle cx="92" cy="92" r="3.4" fill="#FFD25A"/>` +
  `<path d="M62 30q-6 -7 0 -12M88 30q-6 -7 0 -12" fill="none" stroke="#B7D3DD" stroke-width="4" stroke-linecap="round"/>`];
A.food_kymys = [VB, GROUND +
  `<path d="M54 116H96L88 100H62Z" fill="#8A5A3A"/><rect x="67" y="84" width="16" height="18" rx="3" fill="#8A5A3A"/>` +
  `<path d="M34 42H116C116 74 98 88 75 88C52 88 34 74 34 42Z" fill="#AD7146"/><ellipse cx="75" cy="42" rx="41" ry="8" fill="#FFF1D6"/><ellipse cx="75" cy="43" rx="35" ry="5.5" fill="#FFFFFF"/>` +
  `<path d="M75 54l8 11l-8 11l-8 -11Z" fill="#FFD25A"/><circle cx="52" cy="62" r="3.2" fill="#FFD25A"/><circle cx="98" cy="62" r="3.2" fill="#FFD25A"/><path d="M42 50Q46 60 54 66" fill="none" stroke="#C48A55" stroke-width="3" stroke-linecap="round"/>`];

// ---------- Цвета: воздушные шары (как в макете) ----------
const balloon = (c, o = {}) =>
  `<ellipse cx="75" cy="120" rx="30" ry="4.5" fill="#C9DFCF"/>` +
  `<path d="M75 100C68 108 82 112 75 121" fill="none" stroke="#7C9096" stroke-width="2" stroke-linecap="round"/>` +
  `<ellipse cx="75" cy="56" rx="35" ry="41" fill="${c}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="2.5"` : ''}/>` +
  `<ellipse cx="85" cy="63" rx="22" ry="30" fill="#000" opacity=".06"/>` +
  `<path d="M70 96L80 96L75 105Z" fill="${c}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="2"` : ''}/>` +
  `<ellipse cx="59" cy="36" rx="8" ry="4.6" transform="rotate(-35 59 36)" fill="#fff" opacity=".6"/>`;
A.colors_urun = [VB, balloon('#FFFFFF', { stroke: '#C5D6D4' })];
A.colors_hara = [VB, balloon('#2A3B3F')];
A.colors_kyhyl = [VB, balloon('#DC4B3C')];
A.colors_kuoh = [VB, balloon('#3FA66B')];
A.colors_saharhai = [VB, balloon('#FFD25A')];
A.colors_kugas = [VB, balloon('#8B5A2B')];

// ---------- Числа: цифра + столько же точек ----------
for (let n = 0; n <= 10; n++) {
  const dots = [];
  const rows = n <= 5 ? [n] : [5, n - 5];
  rows.forEach((cnt, r) => {
    for (let i = 0; i < cnt; i++) dots.push(`<circle cx="${75 + (i - (cnt - 1) / 2) * 15}" cy="${rows.length === 1 ? 110 : 102 + r * 13}" r="4.6" fill="#E66B4E"/>`);
  });
  A[`numbers_${n}`] = [VB,
    `<circle cx="75" cy="${rows.length === 1 ? 50 : 44}" r="${rows.length === 1 ? 42 : 38}" fill="#FFF1BB"/>` +
    `<text x="75" y="${rows.length === 1 ? 72 : 62}" text-anchor="middle" font-size="${rows.length === 1 ? 62 : 52}" font-weight="900" fill="#147D79" font-family="Nunito, ui-rounded, 'Segoe UI', system-ui, sans-serif">${n}</text>` + dots.join('')];
}

const svg = (vb, body, cls = '') => `<svg class="illo ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${body}</svg>`;

/** Иллюстрация слова по id. */
export const hasIllo = (id) => !!A[id];
export const illo = (id, cls = '') => (A[id] ? svg(A[id][0], A[id][1], cls) : '');

const SKY = new Set(['nature_kun', 'nature_yy', 'nature_sulus', 'nature_hallaan', 'nature_tyal']);
/** Карточка «Слушаем»: слово на фоне северного луга (как на экране «Карточки» в макете). */
export function scene(id, img) {
  const a = img ? ['0 0 100 100'] : A[id];
  const [, , vw, vh] = a[0].split(' ').map(Number);
  const w = 224, h = 196, ar = vw / vh;
  const dw = Math.min(w, h * ar), dh = dw / ar;
  const x = 155 - dw / 2, y = 246 - dh;
  return `<svg class="illo scene" viewBox="0 0 310 285" aria-hidden="true" focusable="false">` +
    `<ellipse cx="155" cy="139" rx="143" ry="127" fill="#DFEFF3"/>` +
    (SKY.has(id) ? '' : `<g transform="translate(6 4) scale(.78)">${FIGMA.sun[1]}</g>`) +
    `<ellipse cx="155" cy="244" rx="155" ry="34" fill="#F1F7EE"/>` +
    (img ? `<image href="${img}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}"/>` : `<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" viewBox="${a[0]}">${a[1]}</svg>`) +
    `<circle cx="30" cy="258" r="6" fill="#FFD25A"/><circle cx="286" cy="252" r="4.5" fill="#E66B4E"/></svg>`;
}

const THEME = {
  animals: FIGMA.horse,
  nature: FIGMA.nature,
  colors: FIGMA.colors,
  family: FIGMA.family,
  numbers: ['0 0 132 115',
    `<ellipse cx="66" cy="55" rx="59" ry="49" fill="#FFF1BB"/>` +
    [['#E66B4E', 8, 50, -10, '1'], ['#FFD25A', 46, 36, 6, '2'], ['#147D79', 84, 56, -4, '3']].map(([c, x, y, r, t]) =>
      `<g transform="rotate(${r} ${x + 20} ${y + 20})"><rect x="${x}" y="${y}" width="40" height="40" rx="11" fill="${c}"/><text x="${x + 20}" y="${y + 30}" text-anchor="middle" font-size="28" font-weight="900" fill="${c === '#FFD25A' ? '#243E43' : '#fff'}" font-family="Nunito, ui-rounded, 'Segoe UI', system-ui, sans-serif">${t}</text></g>`).join('') +
    `<ellipse cx="66" cy="102" rx="58" ry="6" fill="#D4E7CE"/>`],
  food: ['0 0 132 115',
    `<ellipse cx="66" cy="55" rx="59" ry="49" fill="#E9F2DC"/>` +
    `<g transform="translate(-6 29) scale(.62)">${BREAD}</g><g transform="translate(39.5 19) scale(.7)">${MILK}</g>`],
};
export const themeIllo = (id) =>
  THEME[id] ? `<img class="illo theme-art" src="assets/img/themes/${id}.png" alt="" width="264" height="228" draggable="false">` : '';

/** Приветственная сцена: медвежонок на северном лугу. */
export function mascot() {
  return `<svg class="illo mascot" viewBox="0 0 350 290" role="img" aria-label="Медвежонок в бирюзовом шарфе на северном лугу">` +
    `<ellipse cx="175" cy="139.2" rx="157.5" ry="127.6" fill="#DFEFF3"/><g class="sun-g">${FIGMA.sun[1]}</g>` +
    `<path d="M24.5 249.078L90.72 174.387C102.76 160.51 114.8 160.918 126.84 175.611L162.96 212.344L223.16 145L325.5 255.2L24.5 249.078Z" fill="#B7D8D3"/>` +
    `<ellipse cx="175" cy="240.7" rx="175" ry="40.6" fill="#F1F7EE"/>` +
    `<path d="M292.25 121.8L313.25 164.865H302.75L318.5 200.1H299.6V226.2H287V200.1H266L281.75 164.865H271.25L292.25 121.8Z" fill="#74A99A"/>` +
    `<g transform="translate(38.7 43.656)">${FIGMA.bear[1]}</g><circle cx="41" cy="258.3" r="6" fill="#FFD25A"/><circle cx="312.5" cy="251" r="4.5" fill="#E66B4E"/></svg>`;
}
export const medal = () => svg(FIGMA.medal[0], FIGMA.medal[1], 'medal');
export const sun = () => svg(FIGMA.sun[0], FIGMA.sun[1], 'sun');
export const ALL_IDS = Object.keys(A);
