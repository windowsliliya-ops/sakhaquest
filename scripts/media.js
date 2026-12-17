// Проверка словника и подключение медиафайлов.
//   npm run check-data   — проверяет words.json и показывает, каких файлов не хватает
//   npm run sync-media   — находит файлы в public/assets и прописывает их в words.json
//
// Соглашения об именах (id слова берётся из words.json):
//   assets/audio/words/<id>.mp3|ogg      озвучка слова
//   assets/audio/themes/<тема>.mp3|ogg   название темы
//   assets/audio/ui/<имя>.mp3|ogg        welcome, praise, hint, explain_listen, explain_find, explain_pair
//   assets/img/<id>.webp|png|svg|jpg     иллюстрация слова (необязательно; иначе эмодзи/цвет/цифра)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const FILE = path.join(PUB, 'data', 'words.json');
const AUDIO_EXT = ['.mp3', '.ogg'];
const IMG_EXT = ['.webp', '.png', '.svg', '.jpg'];
const SPECIAL = /[ҕҥөүһ]/i;

// Читаемый вид words.json: слова сгруппированы по темам, одно слово — одна строка.
function format(d) {
  const order = d.themes.map((t) => t.id);
  const words = [...d.words].sort((a, b) => order.indexOf(a.theme) - order.indexOf(b.theme));
  const line = (o) => JSON.stringify(o);
  let out = '{\n';
  for (const k of Object.keys(d)) {
    if (k === 'themes') out += ` "themes": [\n${d.themes.map((t) => '  ' + line(t)).join(',\n')}\n ],\n`;
    else if (k === 'words') {
      out += ' "words": [\n';
      order.forEach((tid, i) => {
        const ws = words.filter((w) => w.theme === tid);
        const t = d.themes[i];
        out += ws.map((w, j) => `  ${line(w)}` + (words.indexOf(w) === words.length - 1 ? '' : ',')).join('\n') + (i < order.length - 1 ? '\n\n' : '\n');
      });
      out += ' ]\n';
    } else out += ` ${JSON.stringify(k)}: ${line(d[k])},\n`;
  }
  return out + '}\n';
}

const cmd = process.argv[2] || 'check';
const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const find = (dir, base, exts) =>
  exts.map((e) => path.join(dir, base + e)).filter((p) => fs.existsSync(p)).map((p) => path.relative(PUB, p).split(path.sep).join('/'));

const audioDir = (sub) => path.join(PUB, 'assets', 'audio', sub);

const errors = [];
const warnings = [];
const ids = new Set();
const themeIds = new Set(data.themes.map((t) => t.id));

for (const w of data.words) {
  if (!w.id || ids.has(w.id)) errors.push(`повторяющийся или пустой id: ${w.id}`);
  ids.add(w.id);
  if (!themeIds.has(w.theme)) errors.push(`${w.id}: неизвестная тема «${w.theme}»`);
  if (!w.sah) errors.push(`${w.id}: пустое слово на якутском`);
  if (!w.ru) warnings.push(`${w.id}: нет перевода`);
  if (!(w.emoji || w.swatch || w.numeral || w.image)) errors.push(`${w.id}: нет иллюстрации`);
  if (!/^[a-z0-9_]+$/.test(w.id || '')) errors.push(`${w.id}: id только из латинских букв, цифр и _`);
}
for (const t of data.themes) {
  const n = data.words.filter((w) => w.theme === t.id).length;
  if (n < 4) warnings.push(`тема «${t.ru}»: слов ${n} (для «Найди картинку» нужно не меньше 4)`);
  else if (n < 8) warnings.push(`тема «${t.ru}»: слов ${n} (ориентир ТЗ — 8–10)`);
}

if (cmd === 'sync') {
  let a = 0;
  let im = 0;
  for (const w of data.words) {
    w.audio = find(audioDir('words'), w.id, AUDIO_EXT);
    if (w.audio.length) a += 1;
    const img = find(path.join(PUB, 'assets', 'img'), w.id, IMG_EXT);
    if (img.length) {
      w.image = img[0];
      im += 1;
    } else delete w.image;
  }
  for (const t of data.themes) t.audio = find(audioDir('themes'), t.id, AUDIO_EXT);
  data.ui.welcome = find(audioDir('ui'), 'welcome', AUDIO_EXT);
  data.ui.praise = find(audioDir('ui'), 'praise', AUDIO_EXT);
  data.ui.hint = find(audioDir('ui'), 'hint', AUDIO_EXT);
  for (const m of ['listen', 'find', 'pair']) data.ui.explain[m] = find(audioDir('ui'), `explain_${m}`, AUDIO_EXT);
  fs.writeFileSync(FILE, format(data));
  console.log(`words.json обновлён: озвучка у ${a} из ${data.words.length} слов, изображения у ${im}.`);
}

// отчёт
const noAudio = data.words.filter((w) => !(w.audio || []).length);
for (const w of data.words) {
  for (const f of [...(w.audio || []), ...(w.image ? [w.image] : [])]) {
    if (!fs.existsSync(path.join(PUB, f))) errors.push(`${w.id}: файл не найден — ${f}`);
  }
}
const letters = new Set(data.words.flatMap((w) => [...w.sah].filter((ch) => SPECIAL.test(ch))));
console.log(`Тем: ${data.themes.length}, слов: ${data.words.length}`);
console.log(`Специальные буквы в словнике: ${[...letters].join(' ') || 'нет'}`);
console.log(`Не утверждено лингвистом (verified:false): ${data.words.filter((w) => !w.verified).length}`);
console.log(`Нет озвучки: ${noAudio.length} из ${data.words.length}`);
if (noAudio.length && noAudio.length <= 80) console.log('  Ожидаемые файлы: ' + noAudio.map((w) => `assets/audio/words/${w.id}.mp3`).join(', '));
warnings.forEach((m) => console.warn('Предупреждение:', m));
errors.forEach((m) => console.error('ОШИБКА:', m));
process.exit(errors.length ? 1 : 0);
