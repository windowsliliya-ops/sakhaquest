// Экраны игры, кроме игрового (раздел 7.1 ТЗ): старт, карта тем, выбор мини-игры,
// результат, альбом, перерыв, режим для взрослых.
import { app, el, $, icon, attachHold, confirmDialog, setSetting, updateStars } from './core.js';
import { audio, wordSources } from './audio.js';
import { bearScene, medalSvg, starSvg, wordArt, sunSvg, themeIllo } from './art.js';
import { db, flush, resetProgress, storageAvailable } from './storage.js';
import { learnedIds, themeStats } from './game.js';
import { disableSync, enableSync, serverAvailable, syncState } from './sync.js';

const threshold = () => app.p('learnThreshold') || 2;
const wordsWord = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'слово' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'слова' : 'слов');

/** Звук названия темы / пояснения: если записи нет — короткий «щелчок». */
async function playUi(sources, label) {
  const status = await audio.playEx(sources, label);
  if (status === 'missing') audio.sfx('pop');
  return status === 'ended';
}

export function playPraise() {
  audio.sfx('chime');
  const list = app.data.ui?.praise || [];
  if (list.length) setTimeout(() => audio.play(list, 'похвала'), 450);
}

// ---------------------------------------------------------------- Старт
function initStart() {
  const node = app.screens.start.node;
  node.append(
    el('div', { class: 'start-top' },
      el('p', { class: 'hello', text: 'Привет!' }),
      el('div', { class: 'start-tools' },
        el('button', { class: 'btn-icon', id: 'btn-mute', 'aria-label': 'Звук включён', 'aria-pressed': 'false', html: icon('speaker', 30) }),
        el('button', { class: 'btn-icon', id: 'btn-album-start', 'aria-label': 'Альбом слов', html: icon('album', 30) }),
        el('button', { class: 'btn-icon hold', id: 'btn-gear', 'aria-label': 'Для взрослых: удерживайте 3 секунды', html: icon('gear', 30) }),
      ),
    ),
    el('div', { class: 'start-hero' },
      el('h1', { class: 'game-title', id: 'start-title', text: 'Саха тыла' }),
      el('p', { class: 'tagline', text: 'Давай играть и узнавать!' }),
    ),
    el('div', { class: 'hero-art', html: bearScene() }),
    el('div', { class: 'start-actions' },
      el('button', { class: 'btn btn-primary btn-xl', id: 'btn-play', html: `${icon('play', 30)}<span>Играть</span>` }),
      el('button', { class: 'link-hold hold', id: 'btn-adults', text: 'Для взрослых', 'aria-label': 'Для взрослых: удерживайте 3 секунды' }),
    ),
    el('p', { class: 'footer-note', text: 'Саха тыла · Учимся играя' }),
  );

  $('#btn-play').addEventListener('click', () => {
    audio.unlock(); // первый пользовательский жест — только теперь разрешён звук (ФТ-01)
    audio.sfx('pop');
    if (!app.session.started) app.startSession();
    const w = app.data.ui?.welcome || [];
    if (w.length) audio.play(w, 'приветствие');
    app.go('themes');
  });

  $('#btn-mute').addEventListener('click', () => {
    audio.unlock();
    const muted = !audio.muted;
    audio.setMuted(muted);
    const b = $('#btn-mute');
    b.innerHTML = icon(muted ? 'speakerOff' : 'speaker', 30);
    b.setAttribute('aria-pressed', String(muted));
    b.setAttribute('aria-label', muted ? 'Звук выключен' : 'Звук включён');
    if (!muted) audio.sfx('pop');
  });

  $('#btn-album-start').addEventListener('click', () => {
    audio.unlock();
    app.go('album');
  });

  const holdMs = app.p('holdMs') || 3000;
  const enterAdults = () => app.go('adults');
  attachHold($('#btn-gear'), holdMs, enterAdults);
  attachHold($('#btn-adults'), holdMs, enterAdults);
}

// ---------------------------------------------------------------- Карта тем
function renderThemes() {
  const node = app.screens.themes.node;
  node.replaceChildren();
  const stats = app.data.themes.map((t) => ({ t, s: themeStats(db.progress, app.themeWords(t.id), threshold()) }));
  const done = stats.filter((x) => x.s.done).length;

  const grid = el('ul', { class: 'theme-grid', role: 'list' });
  stats.forEach(({ t, s }) => {
    const pct = s.total ? Math.round((s.learned / s.total) * 100) : 0;
    const card = el('li', { class: 'theme-item' },
      el('button', {
        class: `theme-card${s.done ? ' is-done' : ''}`,
        style: `--tc:${t.color}`,
        'aria-label': `${t.ru}: изучено ${s.learned} из ${s.total}`,
        onclick: () => app.go('minigames', { theme: t.id }),
      },
        el('span', { class: 'theme-art-wrap', html: themeIllo(t.id) }),
        el('span', { class: 'theme-name', text: t.ru }),
        el('span', { class: 'theme-count', html: `${s.done ? icon('check', 18) : ''}<span>${s.learned} из ${s.total} слов</span>` }),
        el('span', { class: 'theme-bar', 'aria-hidden': 'true' }, el('i', { style: `width:${pct}%` })),
      ),
      el('button', {
        class: 'theme-sound',
        'aria-label': `Послушать: ${t.ru}`,
        onclick: (e) => {
          e.stopPropagation();
          playUi(t.audio, `тема «${t.ru}»`);
        },
      }, el('span', { class: 'ring', html: icon('speaker', 20) })),
    );
    grid.append(card);
  });

  node.append(
    el('div', { class: 'screen-head' },
      el('h1', { text: 'Что узнаем дальше?' }),
      el('p', { class: 'sub', text: `Пройдено тем: ${done} из ${app.data.themes.length}` }),
    ),
    grid,
    el('div', { class: 'screen-foot' },
      el('button', { class: 'btn btn-secondary', onclick: () => app.go('album'), html: `${icon('album', 26)}<span>Альбом</span>` }),
    ),
  );
}

// ---------------------------------------------------------------- Выбор мини-игры
const MODES = [
  { id: 'listen', title: 'Слушаем', ic: 'animals_at', desc: 'Нажми и послушай', color: '#E0F1E8' },
  { id: 'find', title: 'Находим', ic: 'animals_kuobah', desc: 'Найди картинку', color: '#FFE4D7' },
  { id: 'pair', title: 'Пара', ic: 'animals_sahyl', desc: 'Найди пару', color: '#FFF0C2' },
];

function renderMinigames({ theme }) {
  const t = app.themesById.get(theme);
  const node = app.screens.minigames.node;
  node.replaceChildren();
  const words = app.themeWords(theme);
  const s = themeStats(db.progress, words, threshold());
  const mins = app.sessionMinutes();

  const list = el('ul', { class: 'mode-list', role: 'list' });
  MODES.forEach((m) => {
    const sources = app.data.ui?.explain?.[m.id] || [];
    list.append(
      el('li', {},
        el('button', {
          class: 'mode-card',
          style: `--mc:${m.color}`,
          'aria-label': `${m.title}. ${m.desc}`,
          onclick: async (e) => {
            const btn = e.currentTarget;
            if (btn.dataset.busy) return;
            btn.dataset.busy = '1';
            btn.classList.add('is-picked');
            // голосовое пояснение, затем старт (ФТ-03); если записи нет — старт сразу
            if (sources.length) await Promise.race([audio.play(sources, `пояснение «${m.title}»`), new Promise((r) => setTimeout(r, 4000))]);
            else audio.sfx('pop');
            if (app.current === 'minigames') app.go('game', { theme, mode: m.id });
          },
        },
          el('span', { class: 'mode-ic', 'aria-hidden': 'true', html: wordArt({ id: m.ic }) }),
          el('span', { class: 'mode-text' },
            el('span', { class: 'mode-title', text: m.title }),
            el('span', { class: 'mode-desc', text: m.desc }),
          ),
        ),
      ),
    );
  });

  node.append(
    el('div', { class: 'screen-head' },
      el('div', { class: 'theme-hero', 'aria-hidden': 'true', html: themeIllo(t.id) }),
      el('h1', { text: t.ru }),
      el('p', { class: 'sub', html: `${icon('clock', 20)}<span>${words.length} ${wordsWord(words.length)} · изучено ${s.learned}</span>` }),
    ),
    list,
    el('p', { class: 'foot-note', text: `Через ${mins} минут — короткая пауза` }),
  );
}

// ---------------------------------------------------------------- Результат
function renderResult({ theme, mode, stars = 0, total = 0, newly = [], heard = 0 }) {
  const node = app.screens.result.node;
  node.replaceChildren();
  const t = app.themesById.get(theme);
  const rows = [];
  if (mode !== 'listen' && total > 0) {
    for (let i = 0; i < total; i++) rows.push(starSvg(i < stars, 44));
  }
  let sub;
  if (mode === 'listen') sub = `Ты послушал ${heard} ${wordsWord(heard)}`;
  else if (newly.length) sub = `Новых слов в альбоме: ${newly.length}`;
  else sub = 'Ты молодец! Попробуй ещё раз';

  node.append(
    el('div', { class: 'result-wrap' },
      el('div', { class: 'result-medal', html: medalSvg() }),
      el('div', { class: 'result-text' },
        el('h1', { class: 'praise', text: 'Үчүгэй!' }),
        rows.length ? el('div', { class: 'star-row', role: 'img', 'aria-label': `Звёзд собрано: ${stars} из ${total}`, html: rows.join('') }) : null,
        el('p', { class: 'sub', text: sub }),
        newly.length
          ? el('ul', { class: 'chips', role: 'list' }, newly.map((id) => el('li', { text: app.wordsById.get(id)?.sah })))
          : null,
        el('p', { class: 'badge-ok', text: `${t.ru} · Готово` }),
        el('div', { class: 'result-actions' },
          el('button', { class: 'btn btn-primary btn-xl', onclick: () => app.go('game', { theme, mode }), html: `${icon('next', 28)}<span>Дальше</span>` }),
          el('button', { class: 'btn btn-secondary', onclick: () => app.go('themes'), text: 'К темам' }),
        ),
      ),
    ),
  );
  playPraise();
}

// ---------------------------------------------------------------- Альбом
function renderAlbum(params = {}) {
  const node = app.screens.album.node;
  node.replaceChildren();
  const th = threshold();
  const learned = new Set(learnedIds(db.progress, th));
  const activeTheme = params.theme || 'all';

  const tabs = el('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Темы альбома' });
  [{ id: 'all', icon: '✨', ru: 'Все' }, ...app.data.themes].forEach((t) => {
    tabs.append(
      el('button', {
        class: `tab${t.id === activeTheme ? ' is-on' : ''}`,
        role: 'tab',
        'aria-selected': String(t.id === activeTheme),
        'aria-label': t.ru,
        onclick: () => renderAlbum({ theme: t.id }),
      }, el('span', { class: 'tab-ic', 'aria-hidden': 'true', html: t.id === 'all' ? starSvg(true, 34) : themeIllo(t.id) }), el('span', { class: 'tab-name', text: t.ru })),
    );
  });

  const words = app.data.words.filter((w) => activeTheme === 'all' || w.theme === activeTheme);
  const grid = el('ul', { class: 'album-grid', role: 'list' });
  words.forEach((w) => {
    const ok = learned.has(w.id);
    grid.append(
      el('li', {},
        el('button', {
          class: `album-card${ok ? '' : ' is-locked'}`,
          'aria-label': ok ? `${w.sah}, ${w.ru}` : 'Слово ещё не изучено',
          'aria-disabled': ok ? null : 'true',
          onclick: (e) => {
            if (!ok) return; // неизученное слово — силуэт, без реакции
            audio.unlock();
            audio.playEx(wordSources(w), `слово «${w.sah}»`).then((st) => st === 'missing' && audio.sfx('pop'));
            e.currentTarget.classList.remove('pulse');
            void e.currentTarget.offsetWidth;
            e.currentTarget.classList.add('pulse');
          },
        },
          el('span', { class: 'album-art-wrap', html: wordArt(w, 'album-art') }),
          el('span', { class: 'album-word', text: ok ? w.sah : '?' }),
        ),
      ),
    );
  });

  node.append(
    el('div', { class: 'screen-head' },
      el('h1', { text: 'Альбом' }),
      el('p', { class: 'sub', text: `Изучено слов: ${learned.size} из ${app.data.words.length}` }),
    ),
    tabs,
    grid,
  );
  node.scrollTop = 0;
}

// ---------------------------------------------------------------- Перерыв
let breakTimer = 0;
let breakStepTimer = 0;
function renderBreak() {
  const node = app.screens.break.node;
  node.replaceChildren();
  const secs = app.p('breakSeconds') || 15;
  const reduce = document.documentElement.dataset.reduceMotion === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stage = el('div', { class: `eye-stage${reduce ? ' is-static' : ''}`, 'aria-hidden': 'true' },
    el('div', { class: 'eye-sun', html: sunSvg() }),
  );
  const btn = el('button', { class: 'btn btn-primary btn-xl', id: 'btn-continue', disabled: true, onclick: () => {
    app.resetSession(); // таймер сессии сбрасывается после перерыва
    app.go('themes');
  } },
    el('span', { class: 'cd', text: String(secs) }),
    el('span', { class: 'lbl', html: `${icon('play', 28)}<span>Продолжить</span>` }),
  );

  node.append(
    el('div', { class: 'break-wrap' },
      el('h1', { text: 'Отдохнём!' }),
      el('p', { class: 'sub', text: 'Следи глазами за солнышком' }),
      stage,
      el('div', { class: 'break-bear', html: wordArt({ id: 'animals_ehe' }, 'break-bear-art') }),
      btn,
    ),
  );

  // Статичный вариант (настройка «Уменьшить движение»): солнышко просто меняет место каждые 2 секунды.
  if (reduce) {
    const spots = [['10%', '50%'], ['90%', '50%'], ['50%', '12%'], ['50%', '88%'], ['50%', '50%']];
    let i = 0;
    const sun = stage.firstChild;
    const place = () => {
      const [x, y] = spots[i++ % spots.length];
      sun.style.left = x;
      sun.style.top = y;
    };
    place();
    breakStepTimer = setInterval(place, 2000);
  }

  let left = secs;
  clearInterval(breakTimer);
  breakTimer = setInterval(() => {
    if (app.session.hidden) return;
    left -= 1;
    if (left <= 0) {
      clearInterval(breakTimer);
      btn.disabled = false;
      btn.classList.add('is-ready');
      btn.querySelector('.cd').textContent = '';
    } else btn.querySelector('.cd').textContent = String(left);
  }, 1000);
}

// ---------------------------------------------------------------- Режим для взрослых
function renderAdults() {
  const node = app.screens.adults.node;
  node.replaceChildren();
  const th = threshold();
  const learned = learnedIds(db.progress, th).length;

  const volume = el('input', { type: 'range', id: 'set-volume', min: '0', max: '100', step: '5', value: String(Math.round(db.settings.volume * 100)), 'aria-label': 'Громкость' });
  const volOut = el('output', { for: 'set-volume', text: `${Math.round(db.settings.volume * 100)}%` });
  volume.addEventListener('input', () => {
    volOut.textContent = `${volume.value}%`;
    setSetting('volume', Number(volume.value) / 100);
  });
  volume.addEventListener('change', () => {
    audio.unlock();
    audio.sfx('pop');
  });

  const seg = el('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Время игровой сессии' });
  [app.p('sessionMinutesDefault') || 10, app.p('sessionMinutesAlt') || 15].forEach((m) => {
    seg.append(
      el('button', {
        class: `seg-btn${db.settings.sessionMinutes === m ? ' is-on' : ''}`,
        role: 'radio',
        'aria-checked': String(db.settings.sessionMinutes === m),
        text: `${m} минут`,
        onclick: () => {
          setSetting('sessionMinutes', m);
          $$seg(seg, m);
        },
      }),
    );
  });

  const toggle = (id, label, hint, value, onChange) => {
    const input = el('input', { type: 'checkbox', id, role: 'switch', class: 'switch-input' });
    input.checked = value;
    input.addEventListener('change', () => onChange(input.checked, input));
    return el('label', { class: 'row', for: id },
      el('span', { class: 'row-text' }, el('span', { class: 'row-title', text: label }), hint ? el('span', { class: 'row-hint', text: hint }) : null),
      input,
      el('span', { class: 'switch', 'aria-hidden': 'true' }),
    );
  };

  const syncHint = el('span', { class: 'row-hint', id: 'sync-hint', text: syncText() });

  node.append(
    el('div', { class: 'screen-head' }, el('h1', { text: 'Для взрослых' }), el('p', { class: 'sub', text: 'Настройки и справка' })),
    ...(storageAvailable()
      ? []
      : [el('p', { class: 'notice', role: 'status', text: 'Память браузера недоступна: прогресс и настройки не сохраняются после закрытия страницы.' })]),
    el('div', { class: 'panel' },
      el('div', { class: 'row' }, el('span', { class: 'row-text' }, el('span', { class: 'row-title', text: 'Громкость' })), volOut),
      el('div', { class: 'row row-wide' }, volume),
      el('div', { class: 'row row-stack' }, el('span', { class: 'row-title', text: 'Время игровой сессии' }), seg,
        el('span', { class: 'row-hint', text: 'По окончании времени включается перерыв с упражнением для глаз.' })),
      toggle('set-reduce', 'Уменьшить движение', 'Без анимации: смена оттенка и статичная звезда', db.settings.reduceMotion, (v) => setSetting('reduceMotion', v)),
      toggle('set-dark', 'Тёмная тема', 'Для вечернего времени', db.settings.theme === 'dark', (v) => setSetting('theme', v ? 'dark' : 'light')),
      el('label', { class: 'row', for: 'set-sync' },
        el('span', { class: 'row-text' }, el('span', { class: 'row-title', text: 'Сохранять прогресс на сервере' }), syncHint),
        (() => {
          const i = el('input', { type: 'checkbox', id: 'set-sync', role: 'switch', class: 'switch-input' });
          i.checked = !!db.settings.sync;
          i.addEventListener('change', async () => {
            i.disabled = true;
            if (i.checked) {
              const ok = await enableSync();
              i.checked = ok;
            } else await disableSync({ deleteRemote: true });
            i.disabled = false;
            syncHint.textContent = syncText();
          });
          return i;
        })(),
        el('span', { class: 'switch', 'aria-hidden': 'true' }),
      ),
    ),
    el('div', { class: 'panel' },
      el('p', { class: 'row-title', text: `Изучено слов: ${learned} из ${app.data.words.length} · звёзд: ${db.progress.stars}` }),
      el('button', {
        class: 'btn btn-danger',
        id: 'btn-reset',
        text: 'Сбросить прогресс',
        onclick: async () => {
          const yes = await confirmDialog('Удалить все звёзды и изученные слова? Это действие нельзя отменить.', 'Сбросить', 'Отмена');
          if (!yes) return;
          resetProgress();
          if (db.settings.sync) disableSync({ deleteRemote: true }).then(() => enableSync());
          updateStars();
          renderAdults();
        },
      }),
    ),
    el('div', { class: 'panel help' },
      el('h2', { text: 'Справка' }),
      el('p', { text: 'Игра помогает детям 4–7 лет познакомиться со словами якутского языка на слух и по картинке: ребёнок слушает слово, находит картинку и ищет пары.' }),
      el('p', { text: 'Игра не заменяет программу обучения якутскому языку, не проверяет и не оценивает знания ребёнка в целях аттестации.' }),
      el('p', { text: 'Рекомендуемое время за экраном: 10 минут для детей 5 лет, до 15 минут для 6–7 лет, не более одного занятия в день.' }),
      el('p', { text: 'Персональные данные не собираются. Прогресс хранится в памяти браузера на этом устройстве и не передаётся, если не включено сохранение на сервере (в этом случае отправляются только анонимный номер устройства и счётчики слов).' }),
      app.data.words.some((w) => w.verified === false)
        ? el('p', { class: 'notice', text: 'Словарь и озвучка ещё не утверждены лингвистом — носителем якутского языка.' })
        : null,
    ),
    el('div', { class: 'screen-foot' }, el('button', { class: 'btn btn-secondary', onclick: () => app.go('start'), html: `${icon('close', 26)}<span>Закрыть</span>` })),
  );

  serverAvailable().then((ok) => {
    if (app.current !== 'adults') return;
    if (!ok && !db.settings.sync) {
      const i = $('#set-sync');
      if (i) {
        i.disabled = true;
        $('#sync-hint').textContent = 'Сервер недоступен: игра работает без него';
      }
    }
  });
}

function $$seg(seg, m) {
  seg.querySelectorAll('.seg-btn').forEach((b) => {
    const on = b.textContent.startsWith(String(m));
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-checked', String(on));
  });
}

function syncText() {
  if (!db.settings.sync) return 'Выключено. Прогресс остаётся только на этом устройстве';
  if (syncState.status === 'unavailable') return 'Сервер недоступен: прогресс пока хранится на устройстве';
  if (syncState.status === 'error') return 'Не удалось связаться с сервером, попробуем позже';
  return 'Включено: сохраняются звёзды и изученные слова';
}

// ---------------------------------------------------------------- Регистрация
export function registerScreens() {
  app.register('start', { header: false, pause: false, enter() {} });
  app.register('themes', { title: '', enter: renderThemes });
  app.register('minigames', { title: '', enter: renderMinigames });
  app.register('result', { title: '', pause: false, enter: renderResult });
  app.register('album', { title: '', pause: false, enter: renderAlbum });
  app.register('break', {
    header: false,
    pause: false,
    enter: renderBreak,
    leave() {
      clearInterval(breakTimer);
      clearInterval(breakStepTimer);
    },
  });
  app.register('adults', { title: '', pause: false, enter: renderAdults, leave: flush });
  initStart();
}

