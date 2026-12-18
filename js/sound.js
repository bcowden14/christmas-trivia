/**
 * Web Audio API Festive & Funny Classroom Sound Effects
 * Zero external audio files needed — works 100% offline in any classroom!
 */

import { customAudio } from './custom-audio.js?v=31';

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
    this.clockTimer = null;
    this.clockMasterGain = null;
    this.clockDroneOscs = [];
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
    if (muted) {
      this.stopQuizClockMusic();
      customAudio.stopAll();
    }
  }

  startCustomWheelSpin() {
    return customAudio.playNext('wheel', { muted: this.muted, loop: true });
  }

  stopCustomWheelSpin() {
    customAudio.stopWheelAudio();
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

  /** Wheel of Fortune style peg-and-flapper clack sound (speedFactor 0..1) */
  playTick(speedFactor = 0.5) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const speed = Math.max(0, Math.min(1, Number(speedFactor) || 0.5));
    // Slight natural peg-to-peg variation so it sounds physical, not robotic
    const jitter = 0.96 + Math.random() * 0.08;

    // 1. Hollow acrylic/wood body "tock" (signature Wheel of Fortune resonance)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'triangle';
    const startFreq = (580 + speed * 140) * jitter;
    const endFreq = (210 + speed * 45) * jitter;
    bodyOsc.frequency.setValueAtTime(startFreq, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.022);

    const bodyVol = 0.16 - speed * 0.035;
    bodyGain.gain.setValueAtTime(bodyVol, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.034);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.038);

    // 2. Low woody rim thump (stronger as the wheel slows down)
    const thumpOsc = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(175 * jitter, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(75, now + 0.028);

    thumpGain.gain.setValueAtTime(0.11 - speed * 0.04, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);

    thumpOsc.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.036);

    // 3. Crisp rubber/leather flapper snap off the peg
    this.playNoiseBurst(ctx, now, 0.015, (1950 + speed * 450) * jitter, 'bandpass', 0.11, 2.2);
    // Subtle high click transient
    this.playNoiseBurst(ctx, now, 0.008, 4200 * jitter, 'highpass', 0.04, 1.0);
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

  /** Play custom uploaded Round Win MP3 (alternating) when a student wins a round */
  playRoundWin() {
    return customAudio.playNext('win', { muted: this.muted });
  }

  /** Joyful holiday ding-ding + sleigh bell sparkle for a correct answer */
  playCorrect() {
    if (customAudio.playNext('correct', { muted: this.muted })) return;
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
    if (!overrideMode && customAudio.playNext('wrong', { muted: this.muted })) return;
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

  /** Escalating suspense drumroll + rising orchestral tension swell before revealing an answer */
  playDrumroll(durationMs = 2550) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const totalSec = durationMs / 1000;

    // 1. Accelerating snare + timpani drumroll (starts steady, speeds up and crescendos!)
    const hits = Math.max(18, Math.round(totalSec * 14));
    for (let i = 0; i < hits; i++) {
      const linear = i / hits;
      // Ease-in curve bunches hits closer together near the climax
      const t = now + Math.pow(linear, 0.82) * (totalSec * 0.94);
      const vol = 0.03 + Math.pow(linear, 1.35) * 0.14;

      // Crisp snare tap
      this.playNoiseBurst(ctx, t, 0.055, 1000 + linear * 1200, 'bandpass', vol, 2.0);

      // Warm timpani pulse
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(110 + linear * 65, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.055);
      gain.gain.setValueAtTime(vol * 0.95, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.062);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.068);
    }

    // 2. Rising dramatic tension swell underneath (game-show suspense!)
    const swellNotes = [146.83, 220.0, 293.66]; // D3, A3, D4
    swellNotes.forEach((baseFreq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      // Subtle upward tension bend into the climax
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.122, now + totalSec * 0.94); // up a whole step!

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(260, now);
      filter.frequency.exponentialRampToValueAtTime(1750, now + totalSec * 0.94);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.055 : 0.04, now + totalSec * 0.88);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + totalSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + totalSec + 0.04);
    });
  }

  /** Dramatic bright game-show "TA-DA!" chord + sleigh bell burst on answer reveal */
  playRevealTaDa() {
    if (customAudio.playNext('correct', { muted: this.muted })) return;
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

  /**
   * 2.8-second dramatic cinematic movie-trailer score for Elimination Rounds:
   * Deep brass "BWAAAH!" drop + booming timpani + rising tension + final epic hit!
   */
  playEliminationIntro() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Helper: booming cinematic timpani / war-drum hit
    const playDrumHit = (offset, startFreq = 135, endFreq = 38, vol = 0.34, dur = 0.42) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur * 0.75);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);

      // Punchy transient slap
      this.playNoiseBurst(ctx, t, 0.07, 420, 'lowpass', vol * 0.45, 1.2);
    };

    // Helper: cinematic brass horn swell/stab
    const playBrass = (freqs, offset, dur, peakVol = 0.09, filterPeak = 1400) => {
      const t = now + offset;
      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, t);

        filter.type = 'lowpass';
        filter.Q.setValueAtTime(2.5, t);
        filter.frequency.setValueAtTime(220, t);
        filter.frequency.exponentialRampToValueAtTime(filterPeak, t + Math.min(0.22, dur * 0.4));
        filter.frequency.exponentialRampToValueAtTime(280, t + dur);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(peakVol, t + 0.06);
        gain.gain.setValueAtTime(peakVol * 0.85, t + dur * 0.7);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.04);
      });
    };

    // 1. Opening movie-trailer "BWAAAH!" sub-bass brass impact (0.0s - 0.9s)
    playDrumHit(0.0, 150, 34, 0.38, 0.55);
    playBrass([73.42, 110.0, 146.83], 0.02, 0.85, 0.085, 1100); // D2, A2, D3

    // 2. Urgent war-drum pulse (0.65s - 1.5s)
    playDrumHit(0.65, 125, 42, 0.25, 0.28);
    playDrumHit(0.92, 132, 42, 0.28, 0.28);
    playDrumHit(1.18, 145, 44, 0.32, 0.32);

    // 3. Rising dark minor brass tension (0.85s - 1.55s)
    playBrass([174.61, 220.0, 293.66], 0.85, 0.65, 0.075, 1500); // F3, A3, D4

    // 4. Final EPIC clash impact + cymbal crash + dramatic resolving chord (1.52s - 2.75s)
    playDrumHit(1.52, 165, 32, 0.42, 0.65);
    playBrass([73.42, 146.83, 220.0, 293.66, 349.23], 1.52, 1.25, 0.08, 2200); // Full D minor cinematic chord
    this.playNoiseBurst(ctx, now + 1.52, 0.95, 5200, 'highpass', 0.11, 1.2); // Cymbal crash shimmer
    this.playSleighBells(ctx, now + 1.6, 0.55, 0.05); // Subtle Christmas metallic sparkle
  }

  /**
   * "Who Wants to Be a Millionaire"-style Hot Seat suspense countdown bed:
   * - Low heartbeat double-thump bass (120 BPM)
   * - Dark tense minor string pad drone (F#m / C# / A)
   * - Shimmering high-hat / marimba-like tension ticks that intensify each beat
   */
  startQuizClockMusic() {
    this.stopQuizClockMusic();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.95, now + 0.18);
    master.connect(ctx.destination);
    this.clockMasterGain = master;

    // 1. Dark atmospheric minor string pad drone (F#2, C#3, A3)
    const padFreqs = [92.5, 138.59, 220.0];
    this.clockDroneOscs = padFreqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(idx === 0 ? 280 : 620, now);

      gain.gain.setValueAtTime(idx === 0 ? 0.045 : 0.032, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      return osc;
    });

    // 2. Pulsing heartbeat + suspense chime pattern (16th/8th-note steps at 120 BPM = 250ms per step)
    const chimeNotes = [369.99, 440.0, 554.37, 440.0, 369.99, 493.88, 554.37, 659.25]; // F#4, A4, C#5, A4, F#4, B4, C#5, E5
    let step = 0;

    const playStep = () => {
      if (!this.clockMasterGain || this.muted) return;
      const t = ctx.currentTime;
      const beatInBar = step % 4; // 0, 1, 2, 3

      // Iconic Millionaire heartbeat bass thump on beats 0 and 1 (lub-dub!)
      if (beatInBar === 0 || beatInBar === 1) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(beatInBar === 0 ? 96 : 82, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.15);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(beatInBar === 0 ? 0.24 : 0.16, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19);

        osc.connect(gain);
        gain.connect(master);
        osc.start(t);
        osc.stop(t + 0.22);
      }

      // Crisp suspenseful metallic tick on every step
      const tickOsc = ctx.createOscillator();
      const tickGain = ctx.createGain();
      tickOsc.type = 'triangle';
      tickOsc.frequency.setValueAtTime(beatInBar === 0 ? 1480 : 1108, t);
      tickGain.gain.setValueAtTime(beatInBar === 0 ? 0.045 : 0.025, t);
      tickGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.055);
      tickOsc.connect(tickGain);
      tickGain.connect(master);
      tickOsc.start(t);
      tickOsc.stop(t + 0.065);

      // Shimmering Millionaire-style tense Rhodes/bell arpeggio every 2 steps
      if (step % 2 === 0) {
        const noteFreq = chimeNotes[(step / 2) % chimeNotes.length];
        const bell = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bell.type = 'sine';
        bell.frequency.setValueAtTime(noteFreq, t);
        bellGain.gain.setValueAtTime(0.001, t);
        bellGain.gain.linearRampToValueAtTime(0.055, t + 0.02);
        bellGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
        bell.connect(bellGain);
        bellGain.connect(master);
        bell.start(t);
        bell.stop(t + 0.45);
      }

      step += 1;
    };

    playStep();
    this.clockTimer = setInterval(playStep, 250);
  }

  /** Smoothly fade out and stop the Millionaire-style suspense countdown music */
  stopQuizClockMusic() {
    if (this.clockTimer) {
      clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
    const master = this.clockMasterGain;
    const oscs = this.clockDroneOscs;
    this.clockMasterGain = null;
    this.clockDroneOscs = [];

    if (master && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.001, master.gain.value), now);
        master.gain.exponentialRampToValueAtTime(0.0005, now + 0.09);
      } catch {}
    }
    if (oscs.length > 0 && this.ctx) {
      const stopAt = this.ctx.currentTime + 0.11;
      oscs.forEach((osc) => {
        try {
          osc.stop(stopAt);
        } catch {}
      });
    }
  }
}

export const sound = new SoundManager();
