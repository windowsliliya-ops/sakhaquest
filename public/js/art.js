// Векторные иллюстрации и иконки в стиле макета «Солнечная северная сказка».
// Иконки рисуются линией currentColor, поэтому цвет задаётся CSS.

import { hasIllo, illo, scene, themeIllo, mascot, medal, sun } from './illustrations.js';

const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  speaker: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  speakerOff: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  album: '<rect x="4" y="4.5" width="16" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 4.5-4.5 3 3 2.5-2.5L19 17"/>',
  next: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  prev: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  ear: '<path d="M7 9.5a5 5 0 0 1 10 0c0 2.6-2 3.3-3 4.8-.8 1.2-.4 3.2-2.4 3.2a2.6 2.6 0 0 1-2.6-2.6"/><path d="M10 9.5a2 2 0 0 1 4 0"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  cards: '<rect x="3.5" y="6" width="9" height="12" rx="2" transform="rotate(-8 8 12)"/><rect x="11.5" y="6" width="9" height="12" rx="2" transform="rotate(8 16 12)"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
};

export function icon(name, size = 28) {
  return (
    `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
    `stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">` +
    `${ICONS[name] || ''}</svg>`
  );
}

function starPoints(cx, cy, outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** Звезда-награда. filled=false — пустая (контур). */
export function starSvg(filled = true, size = 36) {
  return (
    `<svg class="star-svg${filled ? ' is-on' : ''}" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">` +
    `<polygon points="${starPoints(20, 21, 17, 7.6)}" fill="${filled ? '#FFD25A' : 'none'}" ` +
    `stroke="${filled ? '#92400E' : 'currentColor'}" stroke-width="1.9" stroke-linejoin="round" ${filled ? '' : 'opacity=".45"'}/></svg>`
  );
}

/** Награда, солнышко и приветственная сцена — векторы из макета Figma. */
export const medalSvg = () => medal();
export const sunSvg = () => sun();
export const bearScene = () => mascot();

/** Иллюстрация слова: файл из assets/img (если подключён) или рисунок в стиле макета. */
export function wordArt(word, cls = '') {
  const c = `art ${cls}`.trim();
  if (word.image) return `<img class="${c}" src="${word.image}" alt="" width="200" height="200" loading="lazy" draggable="false">`;
  if (hasIllo(word.id)) return illo(word.id, cls);
  return `<span class="${c} emoji" aria-hidden="true">${word.emoji || '❓'}</span>`;
}

/** Карточка «Слушаем»: слово на фоне северного луга. */
export function wordScene(word) {
  if (word.image) return scene(word.id, word.image);
  return hasIllo(word.id) ? scene(word.id) : wordArt(word, 'scene');
}
export { themeIllo };
