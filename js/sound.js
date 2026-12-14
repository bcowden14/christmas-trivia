/**
 * Web Audio API Festive & Funny Classroom Sound Effects
 * Zero external audio files needed — works 100% offline in any classroom!
 */

export const FUNNY_MISS_MODES = [
  { id: 'random', label: '🎲 Random Funny Mix (Recommended)' },
  { id: 'trombone', label: '🎺 Sad Trombone (Wah-Wah-Waaah)' },
  { id: 'slide', label: '📉 Cartoon Slide Whistle + Thud' },
  { id: 'boing', label: '🌀 Cartoon Spring Boing' },
  { id: 'buzzer', label: '🚨 Silly Buzzer + Duck Quack' },
  { id: 'elfslip', label: '🧝 Clumsy Elf Slip & Jingle Crash' },
];

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.missMode = 'random';
    this.lastRandomMiss = null;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  setMissMode(mode) {
    this.missMode = mode || 'random';
  }

  /** Helper: short burst of filtered white noise (great for sleigh bells & percussion) */
  playNoiseBurst(ctx, startTime, duration, filterFreq, filterType = 'bandpass', volume = 0.08, q = 3) {
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }

  /** Helper: sparkly sleigh-bell shimmer */
  playSleighBells(ctx, startTime, duration = 0.28, volume = 0.07) {
    // High metallic jingle bursts
    [4200, 5800, 7400].forEach((freq, i) => {
      this.playNoiseBurst(ctx, startTime + i * 0.025, duration * 0.75, freq, 'bandpass', volume, 6);
    });
  }

  /** Crisp wooden carnival wheel peg click */
  playTick() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.028);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);

    // Subtle crisp wooden snap
    this.playNoiseBurst(ctx, now, 0.02, 2200, 'highpass', 0.05, 1);
  }

  /** Bright sleigh-bell + glockenspiel chime when the wheel lands */
  playWheelLand() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.playSleighBells(ctx, now, 0.35, 0.07);

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, t);

      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.22, t);

      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      overtone.start(t);
      osc.stop(t + 0.45);
      overtone.stop(t + 0.45);
    });
  }

  /** Joyful holiday ding-ding + sleigh bell sparkle for a correct answer */
  playCorrect() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.playSleighBells(ctx, now + 0.04, 0.25, 0.055);

    const notes = [587.33, 739.99, 880, 1174.66]; // D5 F#5 A5 D6
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.35);
    });
  }

  /** Play the configured (or randomized) funny incorrect-answer sound! */
  playMiss(overrideMode = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    let mode = overrideMode || this.missMode;
    if (mode === 'random') {
      const options = ['trombone', 'slide', 'boing', 'buzzer', 'elfslip'].filter(
        (m) => m !== this.lastRandomMiss
      );
      mode = options[Math.floor(Math.random() * options.length)];
      this.lastRandomMiss = mode;
    }

    switch (mode) {
      case 'trombone':
        this.playSadTrombone(ctx);
        break;
      case 'slide':
        this.playSlideWhistle(ctx);
        break;
      case 'boing':
        this.playCartoonBoing(ctx);
        break;
      case 'buzzer':
        this.playBuzzerQuack(ctx);
        break;
      case 'elfslip':
        this.playElfSlip(ctx);
        break;
      default:
        this.playSadTrombone(ctx);
    }
  }

  /** 1. Classic Sad Trombone ("Wah - Wah - Wah - Waaaaah") */
  playSadTrombone(ctx) {
    const now = ctx.currentTime;
    const notes = [
      { f: 293.66, start: 0.0, dur: 0.27, droop: false },  // D4
      { f: 277.18, start: 0.30, dur: 0.27, droop: false }, // C#4
      { f: 261.63, start: 0.60, dur: 0.27, droop: false }, // C4
      { f: 246.94, start: 0.90, dur: 0.72, droop: true },  // B3 -> droop!
    ];

    notes.forEach(({ f, start, dur, droop }) => {
      const t = now + start;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t);

      if (droop) {
        // Dramatic pitch slide down + comic vibrato wobble
        osc.frequency.linearRampToValueAtTime(f * 0.87, t + dur);
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(6.5, t);
        lfoGain.gain.setValueAtTime(5.5, t);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(t);
        lfo.stop(t + dur + 0.04);
      } else {
        osc.frequency.linearRampToValueAtTime(f * 0.985, t + dur);
      }

      // Brassy wah-wah filter envelope
      filter.type = 'lowpass';
      filter.Q.setValueAtTime(4.5, t);
      filter.frequency.setValueAtTime(550, t);
      filter.frequency.linearRampToValueAtTime(1450, t + 0.08);
      filter.frequency.exponentialRampToValueAtTime(420, t + dur);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.03);
      gain.gain.setValueAtTime(0.16, t + dur * 0.75);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + dur + 0.05);
    });
  }

  /** 2. Cartoon Slide Whistle Fall + Comical Thud */
  playSlideWhistle(ctx) {
    const now = ctx.currentTime;

    // Falling whistle
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1250, now);
    osc.frequency.exponentialRampToValueAtTime(1450, now + 0.08); // tiny comic lift
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.88);  // long plunge

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.04);
    gain.gain.setValueAtTime(0.16, now + 0.72);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);

    // Cartoon splat/thud at the bottom
    const thudTime = now + 0.88;
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(145, thudTime);
    thud.frequency.exponentialRampToValueAtTime(42, thudTime + 0.22);

    thudGain.gain.setValueAtTime(0.28, thudTime);
    thudGain.gain.exponentialRampToValueAtTime(0.001, thudTime + 0.25);

    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(thudTime);
    thud.stop(thudTime + 0.28);

    this.playNoiseBurst(ctx, thudTime, 0.12, 480, 'lowpass', 0.14, 1);
  }

  /** 3. Bouncy Cartoon Spring ("Boi-oi-oi-oing!") */
  playCartoonBoing(ctx) {
    const now = ctx.currentTime;
    const dur = 0.95;

    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.18);
    osc.frequency.exponentialRampToValueAtTime(210, now + dur);

    // Fast spring wobble
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(13, now);
    lfo.frequency.linearRampToValueAtTime(7, now + dur);
    lfoGain.gain.setValueAtTime(85, now);
    lfoGain.gain.exponentialRampToValueAtTime(10, now + dur);

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(700, now);
    filter.Q.setValueAtTime(2.2, now);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + dur + 0.04);
    lfo.stop(now + dur + 0.04);
  }

  /** 4. Game Show Buzzer + Comedic Duck Quack */
  playBuzzerQuack(ctx) {
    const now = ctx.currentTime;

    // Low game-show buzzer
    [95, 101].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.setValueAtTime(0.11, now + 0.34);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);
    });

    // Two funny little duck quacks right after
    [0.48, 0.72].forEach((offset) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(230, t + 0.16);

      filter.type = 'bandpass';
      filter.Q.setValueAtTime(6, t);
      filter.frequency.setValueAtTime(1600, t);
      filter.frequency.exponentialRampToValueAtTime(680, t + 0.16);

      gain.gain.setValueAtTime(0.01, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  /** 5. Clumsy Elf Slip & Jingle Bell Crash */
  playElfSlip(ctx) {
    const now = ctx.currentTime;

    // Quick upward comic slip chirp
    const slip = ctx.createOscillator();
    const slipGain = ctx.createGain();
    slip.type = 'sine';
    slip.frequency.setValueAtTime(420, now);
    slip.frequency.exponentialRampToValueAtTime(1750, now + 0.18);
    slip.frequency.exponentialRampToValueAtTime(280, now + 0.48);

    slipGain.gain.setValueAtTime(0.16, now);
    slipGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    slip.connect(slipGain);
    slipGain.connect(ctx.destination);
    slip.start(now);
    slip.stop(now + 0.52);

    // Clumsy crash + chaotic jingle bells
    const crashTime = now + 0.46;
    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(130, crashTime);
    thump.frequency.exponentialRampToValueAtTime(45, crashTime + 0.24);
    thumpGain.gain.setValueAtTime(0.26, crashTime);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, crashTime + 0.26);
    thump.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thump.start(crashTime);
    thump.stop(crashTime + 0.28);

    this.playSleighBells(ctx, crashTime, 0.45, 0.1);
    this.playSleighBells(ctx, crashTime + 0.18, 0.35, 0.06);
  }

  /** Festive holiday fanfare when a tournament champion is crowned */
  playFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.playSleighBells(ctx, now, 0.65, 0.08);

    // Cheerful "We Wish You a Merry Christmas" celebratory phrase
    const melody = [
      { f: 392.0, t: 0.0, d: 0.16 },  // G4
      { f: 523.25, t: 0.16, d: 0.16 }, // C5
      { f: 523.25, t: 0.32, d: 0.11 }, // C5
      { f: 587.33, t: 0.43, d: 0.11 }, // D5
      { f: 523.25, t: 0.54, d: 0.11 }, // C5
      { f: 493.88, t: 0.65, d: 0.11 }, // B4
      { f: 440.0, t: 0.76, d: 0.20 },  // A4
      { f: 587.33, t: 0.96, d: 0.20 }, // D5
      { f: 783.99, t: 1.16, d: 0.48 }, // G5
    ];

    melody.forEach(({ f, t, d }) => {
      const start = now + t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, start);

      gain.gain.setValueAtTime(0.16, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + d);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + d + 0.04);
    });
  }

  /** Building suspense drumroll before revealing the trivia answer */
  playDrumroll(durationMs = 1050) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const totalSec = durationMs / 1000;
    const hits = 14;

    for (let i = 0; i < hits; i++) {
      const progress = i / hits;
      const t = now + progress * totalSec;
      const vol = 0.035 + progress * 0.11; // crescendo!

      // Snare-like filtered noise tap
      this.playNoiseBurst(ctx, t, 0.055, 1100 + progress * 700, 'bandpass', vol, 2.2);

      // Subtle low timpani body
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120 + progress * 45, t);
      osc.frequency.exponentialRampToValueAtTime(75, t + 0.055);
      gain.gain.setValueAtTime(vol * 0.9, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.065);
    }
  }

  /** Dramatic bright game-show "TA-DA!" chord + sleigh bell burst on answer reveal */
  playRevealTaDa() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.playSleighBells(ctx, now, 0.55, 0.09);

    // Quick grace-note pickup into big major 9th festive chord
    const pickup = ctx.createOscillator();
    const pGain = ctx.createGain();
    pickup.type = 'triangle';
    pickup.frequency.setValueAtTime(392.0, now); // G4
    pGain.gain.setValueAtTime(0.14, now);
    pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    pickup.connect(pGain);
    pGain.connect(ctx.destination);
    pickup.start(now);
    pickup.stop(now + 0.12);

    const chord = [523.25, 659.25, 783.99, 1046.5, 1174.66]; // C5, E5, G5, C6, D6
    chord.forEach((freq, idx) => {
      const t = now + 0.09 + idx * 0.02;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx < 2 ? 'sawtooth' : 'triangle';

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, t);

      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(idx < 2 ? 0.07 : 0.12, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.85);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  /** Game-show "Ask your Teacher" lifeline activation fanfare + school-bell ring */
  playLifelineActivated() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Bright magical rising sparkle sweep (game-show lifeline activated!)
    const sweepNotes = [440, 554.37, 659.25, 880, 1108.73, 1318.51]; // A major arpeggio
    sweepNotes.forEach((freq, idx) => {
      const t = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });

    // 2. Cheerful brassy school-bell double ring right after
    [0.42, 0.62].forEach((offset) => {
      const t = now + offset;
      [1567.98, 2349.32].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(i === 0 ? 0.13 : 0.06, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    });

    this.playSleighBells(ctx, now + 0.35, 0.4, 0.06);
  }

  /** Crisp clock tick for the final 5 seconds of the 15-second turn timer */
  playTimerTick(secondsLeft = 5) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    // Higher urgency pitch as countdown nears 1
    const freq = secondsLeft <= 2 ? 1180 : 880;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + 0.06);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  /** Dramatic game-show "TIME'S UP!" double-horn buzzer */
  playTimeUp() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [0, 0.24].forEach((offset, idx) => {
      const t = now + offset;
      const dur = idx === 0 ? 0.18 : 0.48;
      [155, 163].forEach((freq) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, t);

        gain.gain.setValueAtTime(0.13, t);
        gain.gain.setValueAtTime(0.12, t + dur * 0.75);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.03);
      });
    });
  }
}

export const sound = new SoundManager();
