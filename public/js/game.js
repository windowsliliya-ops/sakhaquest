/** Генератор случайных чисел с фиксированным начальным значением (mulberry32). */
export function createRng(seed) {
  let a = (Number.isFinite(seed) ? seed : Date.now() ^ (Math.random() * 0xffffffff)) >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Перемешивание Фишера — Йетса; исходный массив не меняется. */
export function shuffle(list, rng = Math.random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Раунд: до `size` слов темы без повторов; если слов меньше — все. */
export function pickRoundWords(themeWords, size, rng) {
  return shuffle(themeWords, rng).slice(0, Math.max(0, size));
}

/** Количество вариантов ответа: 3, а на более поздних заданиях — 4 (если слов хватает). */
export function optionsCountFor(taskIndex, poolSize, min = 3, max = 4) {
  const wanted = taskIndex >= 2 ? max : min;
  return Math.max(1, Math.min(wanted, poolSize));
}

/** «Найди картинку»: верный вариант + дистракторы из той же темы; позиция верного — случайная. */
export function buildFindTask(target, themeWords, count, rng) {
  const distractors = shuffle(
    themeWords.filter((w) => w.id !== target.id),
    rng,
  ).slice(0, Math.max(0, count - 1));
  return { target, options: shuffle([target, ...distractors], rng) };
}

/** «Найди пару»: каждое слово дважды, карточки перемешаны. */
export function buildPairDeck(words, rng) {
  const cards = [];
  words.forEach((w) => {
    cards.push({ uid: `${w.id}#a`, id: w.id });
    cards.push({ uid: `${w.id}#b`, id: w.id });
  });
  return shuffle(cards, rng);
}

// ----- Прогресс -----
export function emptyProgress() {
  return { stars: 0, correct: {}, heard: {} };
}

export function isLearned(progress, wordId, threshold) {
  return (progress.correct[wordId] || 0) >= threshold;
}

export function learnedIds(progress, threshold) {
  return Object.keys(progress.correct).filter((id) => progress.correct[id] >= threshold);
}

/** Засчитывает верный ответ. Возвращает { learnedNow } — слово только что стало изученным. */
export function recordCorrect(progress, wordId, threshold) {
  const before = progress.correct[wordId] || 0;
  const after = before + 1;
  progress.correct[wordId] = after;
  return { learnedNow: before < threshold && after >= threshold };
}

/** Звезда — только за верный ответ с первой попытки. */
export function awardStar(progress, firstTry) {
  if (!firstTry) return 0;
  progress.stars += 1;
  return 1;
}

export function markHeard(progress, wordId) {
  progress.heard[wordId] = true;
}

/** Слияние локального и серверного прогресса (для необязательной синхронизации). */
export function mergeProgress(a, b) {
  const out = emptyProgress();
  out.stars = Math.max(a?.stars || 0, b?.stars || 0);
  for (const src of [a, b]) {
    for (const [id, n] of Object.entries(src?.correct || {})) out.correct[id] = Math.max(out.correct[id] || 0, n);
    for (const [id, v] of Object.entries(src?.heard || {})) if (v) out.heard[id] = true;
  }
  return out;
}

/** Тема пройдена, когда все её слова изучены. */
export function themeStats(progress, themeWords, threshold) {
  const learned = themeWords.filter((w) => isLearned(progress, w.id, threshold)).length;
  return { learned, total: themeWords.length, done: themeWords.length > 0 && learned === themeWords.length };
}

/** Нужно ли показывать экран перерыва. elapsedMs — активное время сессии. */
export function sessionExpired(elapsedMs, minutes) {
  return elapsedMs >= minutes * 60_000;
}
