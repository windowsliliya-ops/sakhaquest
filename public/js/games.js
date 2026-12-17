// Игровой экран и три мини-игры (ФТ-04 … ФТ-07, ФТ-12; правила — раздел 8.3 ТЗ).
import { app, el, $, icon, bumpStars } from './core.js';
import { audio, wordSources } from './audio.js';
import { starSvg, wordArt, wordScene } from './art.js';
import { db, save } from './storage.js';
import * as G from './game.js';

let round = null;

const threshold = () => app.p('learnThreshold') || 2;

/** Воспроизведение слова; если записи нет — карточка подсвечивается, звучит «щелчок», ошибка — в консоль. */
async function speak(word, node) {
  const sources = wordSources(word);
  const status = await audio.playEx(sources, `слово «${word.sah}»`);
  if (status === 'missing') {
    audio.sfx('pop'); // записи нет — ребёнок слышит «щелчок», карточка подсвечивается
    if (node) flash(node);
  }
  return status === 'ended';
}

function flash(node) {
  node.classList.remove('no-audio');
  void node.offsetWidth;
  node.classList.add('no-audio');
}

function renderDots(total, done, current = -1) {
  const wrap = $('#game-dots');
  wrap.replaceChildren(
    ...Array.from({ length: total }, (_, i) =>
      el('i', { class: `dot${i < done ? ' is-done' : ''}${i === current ? ' is-current' : ''}` }),
    ),
  );
  wrap.setAttribute('aria-label', `Выполнено ${done} из ${total}`);
}

function finish() {
  const { theme, mode, stars, tasks, newly, heard } = round;
  const out = { theme, mode, stars, total: tasks, newly: [...newly], heard: heard.size };
  save();
  app.go('result', out);
}

function setLive(text) {
  const live = $('#game-live');
  if (live) live.textContent = text;
}

// ------------------------------------------------------------ Нажми и послушай
function startListen(body) {
  const total = round.words.length;
  const wrap = el('div', { class: 'listen' });
  body.append(wrap);

  const show = () => {
    const w = round.words[round.index];
    renderDots(total, round.heard.size, round.index);
    wrap.replaceChildren(
      el('p', { class: 'counter', text: `Карточка ${round.index + 1} из ${total}` }),
      el('div', { class: 'word-card', id: 'word-card' },
        el('button', {
          class: 'word-art-btn',
          'aria-label': `Послушать слово ${w.sah}`,
          html: wordScene(w),
          onclick: () => hear(w),
        }),
        el('div', { class: 'word-line' },
          el('span', { class: 'word-text', lang: 'sah', text: w.sah }),
          el('button', { class: 'btn-icon btn-sound', 'aria-label': 'Повторить звук', html: icon('speaker', 32), onclick: () => hear(w) }),
        ),
        el('p', { class: 'word-ru', text: w.ru }),
      ),
      el('div', { class: 'nav-row' },
        el('button', {
          class: 'btn-icon btn-back',
          'aria-label': 'Назад',
          disabled: round.index === 0,
          html: icon('prev', 30),
          onclick: () => {
            round.index -= 1;
            show();
            hear(round.words[round.index], true);
          },
        }),
        el('button', {
          class: 'btn btn-primary btn-xl',
          id: 'btn-next',
          html: `${icon('next', 28)}<span>Дальше</span>`,
          onclick: () => {
            if (round.index >= total - 1) return finish();
            round.index += 1;
            show();
            hear(round.words[round.index], true);
          },
        }),
      ),
    );
  };

  const hear = (w, quiet = false) => {
    const node = $('#word-card');
    G.markHeard(db.progress, w.id);
    round.heard.add(w.id);
    save();
    renderDots(total, round.heard.size, round.index);
    node?.classList.remove('pulse');
    void node?.offsetWidth;
    node?.classList.add('pulse');
    return speak(w, quiet ? null : node);
  };

  show();
  app.later(() => hear(round.words[0], true), 350);
}

// ------------------------------------------------------------ Найди картинку
function startFind(body) {
  const total = round.words.length;
  round.tasks = total;
  const stage = el('div', { class: 'find' });
  body.append(stage);

  const task = () => {
    const w = round.words[round.index];
    const pool = app.themeWords(round.theme);
    const count = G.optionsCountFor(round.index, pool.length, app.p('findOptionsMin') || 3, app.p('findOptionsMax') || 4);
    const t = G.buildFindTask(w, pool, count, app.rng);
    round.attempts = 0;
    round.locked = false;

    const hint = el('div', { class: 'hint-card', id: 'hint-card', hidden: true, role: 'status' },
      el('span', { class: 'hint-title', text: 'Попробуй ещё' }),
      el('button', { class: 'btn btn-secondary', html: `${icon('speaker', 24)}<span>Послушай слово</span>`, onclick: () => speak(w) }),
    );
    const praise = el('div', { class: 'praise-pop', id: 'praise-pop', hidden: true, 'aria-hidden': 'true' },
      el('span', { class: 'big-star', html: starSvg(true, 72) }),
      el('span', { class: 'praise-text', text: 'Үчүгэй!' }),
    );

    const opts = el('ul', { class: `options n${t.options.length}`, role: 'list', style: `--n:${t.options.length}` });
    t.options.forEach((o) => {
      opts.append(
        el('li', {},
          el('button', {
            class: 'option',
            'data-id': o.id,
            'aria-label': o.ru,
            html: wordArt(o, 'option-art'),
            onclick: (e) => pick(e.currentTarget, o, w),
          }),
        ),
      );
    });

    stage.replaceChildren(
      el('div', { class: 'prompt' },
        el('p', { class: 'prompt-q' }, 'Где ', el('span', { class: 'prompt-word', lang: 'sah', text: w.sah }), '?'),
        el('button', { class: 'btn-icon btn-sound', id: 'btn-repeat', 'aria-label': 'Повторить звук', html: icon('speaker', 30), onclick: () => speak(w, $('#btn-repeat')) }),
      ),
      opts,
      el('div', { class: 'find-foot' },
        el('div', { class: 'dots', id: 'game-dots', role: 'img' }),
        el('p', { class: 'counter', text: `Вопрос ${round.index + 1} из ${total}` }),
        hint,
      ),
      praise,
    );
    renderDots(total, round.index, round.index);
    setLive('');
    app.later(() => speak(w), 350);
  };

  const pick = (btn, option, target) => {
    if (round.locked || btn.disabled) return;
    if (option.id === target.id) {
      round.locked = true;
      btn.classList.add('is-right');
      const first = round.attempts === 0;
      const got = G.awardStar(db.progress, first);
      if (got) {
        round.stars += 1;
        bumpStars();
      }
      const { learnedNow } = G.recordCorrect(db.progress, target.id, threshold());
      if (learnedNow) round.newly.add(target.id);
      save();
      $('#hint-card').hidden = true;
      const p = $('#praise-pop');
      p.hidden = false;
      p.querySelector('.big-star').style.visibility = got ? 'visible' : 'hidden';
      audio.sfx('star');
      setLive(`Верно! Это ${target.sah}`);
      const list = app.data.ui?.praise || [];
      if (list.length) app.later(() => audio.play(list, 'похвала'), 400);
      app.later(() => {
        round.index += 1;
        round.index >= total ? finish() : task();
      }, 1700);
    } else {
      round.attempts += 1;
      btn.disabled = true; // без штрафа: просто выбираем дальше
      btn.classList.add('is-wrong');
      audio.sfx('soft');
      $('#hint-card').hidden = false;
      setLive('Попробуй ещё');
    }
  };

  task();
}

// ------------------------------------------------------------ Найди пару
function startPair(body) {
  const words = round.words.slice(0, app.p('maxPairs') || 5);
  const total = words.length;
  round.tasks = total;
  const deck = G.buildPairDeck(words, app.rng);
  const state = { open: [], matched: new Set(), locked: false };
  renderDots(total, 0);

  const grid = el('ul', { class: `pair-grid c${deck.length}`, role: 'list' });
  deck.forEach((c) => {
    const w = app.wordsById.get(c.id);
    const btn = el('button', {
      class: 'pair-card',
      'data-uid': c.uid,
      'aria-label': 'Закрытая карточка',
      onclick: () => flip(btn, c, w),
    },
      el('span', { class: 'face back', 'aria-hidden': 'true' }),
      el('span', { class: 'face front' }, el('span', { class: 'pair-art-wrap', html: wordArt(w, 'pair-art') }), el('span', { class: 'pair-word', text: w.sah })),
    );
    grid.append(el('li', {}, btn));
  });
  body.append(el('div', { class: 'pair' }, el('p', { class: 'counter', id: 'pair-counter', text: 'Открой две одинаковые карточки' }), grid));

  function flip(btn, c, w) {
    if (state.locked || state.matched.has(c.id) || state.open.some((o) => o.c.uid === c.uid)) return;
    btn.classList.add('is-open');
    btn.setAttribute('aria-label', w.ru);
    audio.sfx('tick');
    state.open.push({ btn, c, w });
    if (state.open.length < 2) return;

    const [a, b] = state.open;
    if (a.c.id === b.c.id) {
      state.matched.add(c.id);
      [a, b].forEach((x) => x.btn.classList.add('is-match'));
      state.open = [];
      round.stars += 1;
      db.progress.stars += 1;
      bumpStars();
      const { learnedNow } = G.recordCorrect(db.progress, w.id, threshold());
      if (learnedNow) round.newly.add(w.id);
      save();
      audio.sfx('star');
      app.later(() => speak(w, a.btn), 250); // при совпадении звучит слово
      renderDots(total, state.matched.size);
      setLive(`Пара найдена: ${w.sah}`);
      if (state.matched.size === total) app.later(finish, 1900);
    } else {
      state.locked = true; // без штрафа и без звука ошибки: карточки просто закрываются
      app.later(() => {
        a.btn.classList.remove('is-open');
        b.btn.classList.remove('is-open');
        a.btn.setAttribute('aria-label', 'Закрытая карточка');
        b.btn.setAttribute('aria-label', 'Закрытая карточка');
        state.open = [];
        state.locked = false;
      }, 900);
    }
  }
}

// ------------------------------------------------------------ Экран
function enterGame({ theme, mode }) {
  const node = app.screens.game.node;
  const pool = app.themeWords(theme);
  const size = app.p('roundSize') || 5;
  const words = G.pickRoundWords(pool, size, app.rng);
  round = {
    theme,
    mode,
    words,
    index: 0,
    stars: 0,
    tasks: words.length,
    attempts: 0,
    locked: false,
    heard: new Set(),
    newly: new Set(),
  };
  node.replaceChildren(
    ...(mode === 'find' ? [] : [el('div', { class: 'dots', id: 'game-dots', role: 'img' })]),
    el('div', { class: 'game-body', id: 'game-body' }),
    el('p', { class: 'sr-only', id: 'game-live', role: 'status', 'aria-live': 'polite' }),
  );
  const body = $('#game-body');
  if (!words.length) {
    body.append(el('p', { class: 'sub', text: 'В этой теме пока нет слов' }));
    return;
  }
  if (mode === 'listen') startListen(body);
  else if (mode === 'find') startFind(body);
  else startPair(body);
}

export function registerGame() {
  app.register('game', {
    title: (p) => app.themesById.get(p.theme)?.ru || '',
    enter: enterGame,
    leave() {
      round = null;
    },
  });
}

export const _internals = { get round() { return round; } };
