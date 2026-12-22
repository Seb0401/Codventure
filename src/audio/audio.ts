// Audio generado por código (Web Audio): efectos y música sin archivos externos.

type Sfx = 'click' | 'dice' | 'hop' | 'card' | 'power' | 'coin' | 'good' | 'bad' | 'win' | 'event' | 'turn' | 'pop' | 'shop' | 'hit';

const MUTE_KEY = 'codventure.mute';

class Audio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicGain!: GainNode;
  private musicTimer = 0;
  private musicTheme: string | null = null;
  muted = (() => { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch { return false; } })();
  /** Silencio temporal de efectos (pruebas automáticas). No se guarda. */
  hushed = false;

  /** El navegador solo permite audio tras una interacción: se inicia en el primer toque. */
  private ensure() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.5;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.18;
    this.musicGain.connect(this.master);
    return this.ctx;
  }

  unlock() { const c = this.ensure(); if (c && c.state === 'suspended') void c.resume(); }

  setMuted(m: boolean) {
    this.muted = m;
    try { localStorage.setItem(MUTE_KEY, m ? '1' : '0'); } catch { /* sin almacenamiento */ }
    if (this.ctx) this.master.gain.value = m ? 0 : 0.5;
  }

  private tone(freq: number, dur: number, opts: { type?: OscillatorType; vol?: number; slide?: number; delay?: number; dest?: AudioNode } = {}) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + (opts.delay ?? 0);
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = opts.type ?? 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (opts.slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * opts.slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(opts.vol ?? 0.3, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(opts.dest ?? this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  private noise(dur: number, vol = 0.2, delay = 0, freq = 1200) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = freq;
    const g = c.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
  }

  play(s: Sfx) {
    if (this.muted || this.hushed) return;
    switch (s) {
      case 'click': this.tone(660, 0.06, { type: 'triangle', vol: 0.2 }); break;
      case 'pop': this.tone(520, 0.12, { type: 'sine', vol: 0.3, slide: 1.8 }); break;
      case 'dice': for (let i = 0; i < 6; i++) this.noise(0.05, 0.25, i * 0.06, 2500 + Math.random() * 1500); break;
      case 'hop': this.tone(300 + Math.random() * 80, 0.1, { type: 'square', vol: 0.08, slide: 1.6 }); break;
      case 'card': this.noise(0.12, 0.25, 0, 4000); this.tone(880, 0.12, { type: 'triangle', vol: 0.12, delay: 0.05 }); break;
      case 'power': this.tone(220, 0.4, { type: 'sawtooth', vol: 0.15, slide: 4 }); this.tone(440, 0.35, { type: 'square', vol: 0.06, slide: 3, delay: 0.05 }); break;
      case 'coin': this.tone(988, 0.08, { type: 'square', vol: 0.12 }); this.tone(1319, 0.2, { type: 'square', vol: 0.12, delay: 0.08 }); break;
      case 'shop': this.tone(784, 0.1, { type: 'triangle', vol: 0.2 }); this.tone(1047, 0.18, { type: 'triangle', vol: 0.2, delay: 0.09 }); break;
      case 'good': [523, 659, 784].forEach((f, i) => this.tone(f, 0.18, { type: 'triangle', vol: 0.2, delay: i * 0.08 })); break;
      case 'bad': this.tone(330, 0.35, { type: 'sawtooth', vol: 0.15, slide: 0.4 }); break;
      case 'hit': this.noise(0.18, 0.4, 0, 500); this.tone(110, 0.2, { type: 'square', vol: 0.15, slide: 0.5 }); break;
      case 'event': [392, 523, 659, 523].forEach((f, i) => this.tone(f, 0.22, { type: 'sine', vol: 0.18, delay: i * 0.11 })); break;
      case 'turn': this.tone(587, 0.12, { type: 'triangle', vol: 0.2 }); this.tone(880, 0.2, { type: 'triangle', vol: 0.2, delay: 0.1 }); break;
      case 'win': [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, 0.28, { type: 'square', vol: 0.12, delay: i * 0.12 })); break;
    }
  }

  /** Una melodía corta (el minijuego del compás): [frecuencia (0 = silencio), duración en segundos] por nota. */
  melodia(seq: [number, number][]) {
    if (this.muted || this.hushed) return;
    let t = 0.05;
    for (const [f, d] of seq) { if (f > 0) this.tone(f, Math.max(0.08, d * 0.85), { type: 'triangle', vol: 0.22, delay: t }); t += d; }
  }

  /** Un acorde (el minijuego del acorde): las notas a la vez o, con `arpegio`, una tras otra. */
  acorde(freqs: number[], arpegio = false) {
    if (this.muted || this.hushed) return;
    freqs.forEach((f, i) => this.tone(f, arpegio ? 0.55 : 1.2, { type: 'triangle', vol: 0.15, delay: 0.05 + (arpegio ? i * 0.32 : 0) }));
  }

  /** Música de fondo: un secuenciador simple con bajo y arpegio según el tema. */
  music(theme: MusicTheme | null) {
    if (theme === this.musicTheme) return;
    this.musicTheme = theme;
    clearInterval(this.musicTimer);
    if (!theme) return;
    const c = this.ensure();
    if (!c) return;
    const scales: Record<string, { bass: number[]; arp: number[]; bpm: number; wave: OscillatorType }> = {
      lava: { bass: [110, 110, 131, 98], arp: [220, 262, 330, 392, 330, 262], bpm: 112, wave: 'square' },
      mar: { bass: [98, 131, 110, 147], arp: [294, 370, 440, 554, 440, 370], bpm: 92, wave: 'triangle' },
      nexo: { bass: [87, 110, 98, 82], arp: [349, 440, 523, 659, 523, 440], bpm: 80, wave: 'sine' },
      arrecife: { bass: [82, 98, 110, 73], arp: [330, 392, 494, 587, 494, 392], bpm: 100, wave: 'triangle' },
      combate: { bass: [73, 73, 87, 65], arp: [147, 175, 220, 262, 220, 175], bpm: 132, wave: 'sawtooth' },
      // El Archivo: tranquilo, de biblioteca (re menor, triangular)
      archivo: { bass: [73, 87, 98, 65], arp: [294, 349, 440, 523, 440, 349], bpm: 72, wave: 'triangle' },
    };
    const sc = scales[theme];
    let step = 0;
    const beat = 60 / sc.bpm / 2;
    this.musicTimer = window.setInterval(() => {
      if (this.muted || !this.ctx) return;
      const bar = Math.floor(step / 8) % sc.bass.length;
      if (step % 8 === 0) this.tone(sc.bass[bar], beat * 7, { type: 'triangle', vol: 0.5, dest: this.musicGain });
      if (step % 2 === 0) this.tone(sc.arp[(step / 2) % sc.arp.length] * (bar % 2 ? 1.122 : 1), beat * 1.6, { type: sc.wave, vol: 0.18, dest: this.musicGain });
      if (step % 4 === 2) this.noise(0.04, 0.05, 0, 6000);
      step++;
    }, beat * 1000);
  }
}

export type MusicTheme = 'lava' | 'mar' | 'nexo' | 'arrecife' | 'combate' | 'archivo';

export const audio = new Audio();

// Desbloquear el audio con la primera interacción del usuario.
window.addEventListener('pointerdown', () => audio.unlock(), { once: true });
window.addEventListener('keydown', () => audio.unlock(), { once: true });
