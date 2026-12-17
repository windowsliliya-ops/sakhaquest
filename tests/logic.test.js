// Тесты игровой логики (раздел 8.3 ТЗ, приложение В). Запуск: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as G from '../public/js/game.js';

const data = JSON.parse(fs.readFileSync(new URL('../public/data/words.json', import.meta.url), 'utf8'));
const animals = data.words.filter((w) => w.theme === 'animals');

test('генератор с одним seed даёт одинаковую последовательность', () => {
  const a = G.createRng(42);
  const b = G.createRng(42);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  assert.notEqual(G.createRng(1)(), G.createRng(2)());
});

test('раунд: не больше 5 слов, без повторов', () => {
  const words = G.pickRoundWords(animals, 5, G.createRng(1));
  assert.equal(words.length, 5);
  assert.equal(new Set(words.map((w) => w.id)).size, 5);
});

test('раунд: если слов меньше 5 — используются все', () => {
  assert.equal(G.pickRoundWords(animals.slice(0, 3), 5, G.createRng(1)).length, 3);
});

test('«Найди картинку»: верный вариант среди 3–4, дистракторы из той же темы без повторов', () => {
  for (let seed = 0; seed < 50; seed++) {
    const rng = G.createRng(seed);
    const target = animals[seed % animals.length];
    const count = G.optionsCountFor(seed % 5, animals.length);
    const t = G.buildFindTask(target, animals, count, rng);
    assert.ok(t.options.length >= 3 && t.options.length <= 4);
    assert.equal(t.options.filter((o) => o.id === target.id).length, 1);
    assert.equal(new Set(t.options.map((o) => o.id)).size, t.options.length);
    assert.ok(t.options.every((o) => o.theme === 'animals'));
  }
});

test('позиция верного варианта случайна', () => {
  const rng = G.createRng(5);
  const pos = new Set();
  for (let i = 0; i < 60; i++) pos.add(G.buildFindTask(animals[0], animals, 3, rng).options.findIndex((o) => o.id === animals[0].id));
  assert.ok(pos.size === 3);
});

test('«Найди пару»: каждое слово ровно дважды', () => {
  const words = animals.slice(0, 5);
  const deck = G.buildPairDeck(words, G.createRng(3));
  assert.equal(deck.length, 10);
  for (const w of words) assert.equal(deck.filter((c) => c.id === w.id).length, 2);
  assert.equal(new Set(deck.map((c) => c.uid)).size, 10);
});

test('звезда только за верный ответ с первой попытки (ТК-03, ТК-04)', () => {
  const p = G.emptyProgress();
  assert.equal(G.awardStar(p, true), 1);
  assert.equal(G.awardStar(p, false), 0);
  assert.equal(p.stars, 1); // ошибка ничего не списывает
});

test('слово изучено после заданного числа верных ответов (ТК-05)', () => {
  const p = G.emptyProgress();
  assert.equal(G.recordCorrect(p, 'x', 2).learnedNow, false);
  assert.equal(G.isLearned(p, 'x', 2), false);
  assert.equal(G.recordCorrect(p, 'x', 2).learnedNow, true);
  assert.equal(G.isLearned(p, 'x', 2), true);
  assert.equal(G.recordCorrect(p, 'x', 2).learnedNow, false);
  assert.deepEqual(G.learnedIds(p, 2), ['x']);
});

test('слияние прогресса берёт максимум', () => {
  const m = G.mergeProgress({ stars: 3, correct: { a: 1, b: 2 }, heard: { a: true } }, { stars: 5, correct: { a: 2 }, heard: { c: true } });
  assert.deepEqual(m, { stars: 5, correct: { a: 2, b: 2 }, heard: { a: true, c: true } });
});

test('статистика темы', () => {
  const p = G.emptyProgress();
  animals.forEach((w) => (p.correct[w.id] = 2));
  assert.equal(G.themeStats(p, animals, 2).done, true);
});

test('таймер сессии: 10 и 15 минут (ТК-10)', () => {
  assert.equal(G.sessionExpired(599_999, 10), false);
  assert.equal(G.sessionExpired(600_000, 10), true);
  assert.equal(G.sessionExpired(600_000, 15), false);
  assert.equal(G.sessionExpired(900_000, 15), true);
});

test('словник: уникальные id, слова привязаны к темам, есть специальные буквы (ТК-12)', () => {
  const ids = data.words.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
  const themes = new Set(data.themes.map((t) => t.id));
  assert.ok(data.words.every((w) => themes.has(w.theme) && w.sah && w.ru));
  const all = data.words.map((w) => w.sah).join('');
  for (const ch of 'ҕҥөүһ') assert.ok(all.includes(ch), `нет буквы ${ch}`);
  assert.ok(data.themes.every((t) => data.words.filter((w) => w.theme === t.id).length >= 4));
});
