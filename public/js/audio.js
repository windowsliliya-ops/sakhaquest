// Звук (раздел 8.4, ТК-01, ТК-06, ТК-07).
//  • до первого жеста ребёнка звук не воспроизводится (unlock() вызывается по кнопке «Играть»);
//  • одновременно звучит только одна запись: новая прерывает предыдущую;
//  • если записи нет или она не загрузилась — игра не останавливается, ошибка пишется в консоль;
//  • записи — только носитель языка; синтез речи не применяется. Эффекты (звёздочка, щелчок)
//    генерируются Web Audio API и не содержат речи.

const SILENT_WAV =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

class Player {
  constructor() {
    this.volume = 0.8;
    this.muted = false;
    this.unlocked = false;
    this.el = null;
    this.ctx = null;
    this.cancel = null; // завершает текущее ожидание (когда запись прервана)
    this.warned = new Set();
  }

  /** Вызывается из обработчика пользовательского жеста. */
  unlock() {
    if (this.unlocked) {
      this.ctx?.state === 'suspended' && this.ctx.resume().catch(() => {});
      return;
    }
    this.unlocked = true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.ctx.resume().catch(() => {});
      }
    } catch {
      this.ctx = null;
    }
    try {
      this.el = new Audio();
      this.el.preload = 'auto';
      this.el.src = SILENT_WAV;
      const p = this.el.play();
      p && p.catch(() => {});
    } catch {
      this.el = null;
    }
  }

  setVolume(v) {
    this.volume = Math.min(1, Math.max(0, Number(v) || 0));
    if (this.el) this.el.volume = this.volume;
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.muted) this.stop();
  }

  stop() {
    if (this.cancel) {
      const c = this.cancel;
      this.cancel = null;
      c('interrupted');
    }
    if (this.el) {
      try {
        this.el.pause();
        this.el.currentTime = 0;
      } catch {
        /* ignore */
      }
    }
  }

  /**
   * Воспроизводит первый доступный файл из списка.
   * Возвращает true — дослушано до конца, false — записи нет / прервано.
   */
  async play(sources, label = '') {
    return (await this.playEx(sources, label)) === 'ended';
  }

  /** То же, но с причиной: 'ended' | 'interrupted' | 'missing' | 'blocked'. */
  async playEx(sources, label = '') {
    this.stop();
    if (!this.unlocked || this.muted) return 'blocked';
    if (!sources || sources.length === 0) {
      this.#warn(label, 'запись не подключена');
      return 'missing';
    }
    if (!this.el) this.el = new Audio();
    for (const src of sources) {
      const result = await this.#tryOne(src);
      if (result === 'ended' || result === 'interrupted') return result;
    }
    this.#warn(label, `файл не загрузился (${sources.join(', ')})`);
    return 'missing';
  }

  #warn(label, reason) {
    const key = `${label}|${reason}`;
    if (this.warned.has(key)) return;
    this.warned.add(key);
    console.error(`[audio] ${label || 'звук'}: ${reason}`);
  }

  #tryOne(src) {
    return new Promise((resolve) => {
      const el = this.el;
      let done = false;
      const finish = (r) => {
        if (done) return;
        done = true;
        el.removeEventListener('ended', onEnded);
        el.removeEventListener('error', onError);
        if (this.cancel === cancel) this.cancel = null;
        resolve(r);
      };
      const onEnded = () => finish('ended');
      const onError = () => finish('error');
      const cancel = (r) => finish(r);
      this.cancel = cancel;
      el.addEventListener('ended', onEnded);
      el.addEventListener('error', onError);
      el.volume = this.volume;
      el.src = src;
      const p = el.play();
      if (p && p.catch) p.catch(() => finish('error'));
    });
  }

  // ---- Звуковые эффекты (без речи) ----
  #tone(freq, start, dur, type = 'sine', gain = 0.18, slideTo = null) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    const peak = gain * this.volume;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  sfx(name) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      switch (name) {
        case 'pop': // нажатие / записи нет
          this.#tone(520, 0, 0.12, 'sine', 0.2, 760);
          break;
        case 'tick': // переворот карточки
          this.#tone(680, 0, 0.05, 'triangle', 0.12);
          break;
        case 'star': // верный ответ
          this.#tone(660, 0, 0.12, 'sine', 0.2);
          this.#tone(880, 0.09, 0.12, 'sine', 0.2);
          this.#tone(1320, 0.18, 0.22, 'sine', 0.18);
          break;
        case 'chime': // экран результата
          [523, 659, 784, 1047].forEach((f, i) => this.#tone(f, i * 0.12, 0.28, 'sine', 0.18));
          break;
        case 'soft': // мягкая подсказка (без «звука ошибки»)
          this.#tone(392, 0, 0.18, 'sine', 0.1);
          break;
        default:
      }
    } catch {
      /* звук не критичен */
    }
  }
}

export const audio = new Player();

/** Источники файла для слова: поле audio из словника (его заполняет npm run sync-media). */
export const wordSources = (w) => (Array.isArray(w?.audio) ? w.audio : []);
