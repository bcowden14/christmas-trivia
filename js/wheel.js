/**
 * Interactive Christmas Category Wheel (High-DPI HTML5 Canvas)
 *
 * Features:
 * - Crisp retina-scaled rendering
 * - Gold outer bezel with twinkling holiday bulbs
 * - Realistic smooth cubic ease-out spin animation
 * - Peg tick sound on slice crossings
 * - Accurate slice calculation matching top pointer (12 o'clock)
 */

import { sound } from './sound.js?v=27';

export class CategoryWheel {
  constructor(canvas, categories, onResult) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.categories = categories;
    this.onResult = onResult;

    this.angle = 0; // radians, 0 means slice 0 starts at 3 o'clock; pointer is at -PI/2 (12 o'clock)
    this.isSpinning = false;
    this.bulbPhase = 0;
    this.lastSliceIndex = -1;
    this.lastPegIndex = -1;
    this.rafId = null;
    this.idleTimer = null;

    this.resize();
    this.draw();
    this.startBulbTwinkle();
  }

  setCategories(categories) {
    this.categories = categories;
    this.draw();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displaySize = this.canvas.clientWidth || 380;
    this.size = displaySize;
    this.canvas.width = displaySize * dpr;
    this.canvas.height = displaySize * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }

  startBulbTwinkle() {
    if (this.idleTimer) clearInterval(this.idleTimer);
    this.idleTimer = setInterval(() => {
      if (!this.isSpinning) {
        this.bulbPhase = (this.bulbPhase + 1) % 2;
        this.draw();
      }
    }, 650);
  }

  /** Compute normalized angular spans for each category based on optional `weight` (default 1) */
  getSliceSpans() {
    const count = this.categories.length;
    if (count === 0) return [];
    const totalWeight = this.categories.reduce((sum, c) => sum + (Number(c.weight) > 0 ? Number(c.weight) : 1), 0);
    let cursor = 0;
    return this.categories.map((c) => {
      const w = Number(c.weight) > 0 ? Number(c.weight) : 1;
      const arc = (w / totalWeight) * Math.PI * 2;
      const span = { start: cursor, end: cursor + arc, arc };
      cursor += arc;
      return span;
    });
  }

  /** Determine which slice index is currently under the 12 o'clock pointer */
  getSliceIndexAtAngle(angle) {
    const spans = this.getSliceSpans();
    if (spans.length === 0) return -1;
    // Pointer is at -PI/2 (top). In wheel-local coordinates, that angle is (-PI/2 - angle).
    let normalized = (-Math.PI / 2 - angle) % (Math.PI * 2);
    if (normalized < 0) normalized += Math.PI * 2;
    for (let i = 0; i < spans.length; i++) {
      if (normalized >= spans[i].start && normalized < spans[i].end) {
        return i;
      }
    }
    return spans.length - 1;
  }

  spin(opts = {}) {
    if (this.isSpinning || this.categories.length === 0) return null;
    this.isSpinning = true;

    const startAngle = typeof opts.startAngle === 'number' ? opts.startAngle : this.angle;
    this.angle = startAngle;

    let totalDelta;
    if (typeof opts.totalDelta === 'number') {
      totalDelta = opts.totalDelta;
    } else {
      // Exact uniform 1-in-N random chance across ALL categories (including narrower wedges like The 1900s!)
      const spans = this.getSliceSpans();
      let randInt;
      if (window.crypto && window.crypto.getRandomValues) {
        const buf = new Uint32Array(1);
        window.crypto.getRandomValues(buf);
        randInt = buf[0] % spans.length;
      } else {
        randInt = Math.floor(Math.random() * spans.length);
      }
      const chosenSpan = spans[randInt];
      // Land cleanly inside the middle 65% of the chosen wedge (never on a divider line!)
      const safeLocalAngle = chosenSpan.start + chosenSpan.arc * (0.175 + Math.random() * 0.65);

      // Final angle (mod 2PI) such that (-PI/2 - finalAngle) mod 2PI === safeLocalAngle
      let desiredMod = (-Math.PI / 2 - safeLocalAngle) % (Math.PI * 2);
      if (desiredMod < 0) desiredMod += Math.PI * 2;
      let currentMod = startAngle % (Math.PI * 2);
      if (currentMod < 0) currentMod += Math.PI * 2;

      let forwardDelta = desiredMod - currentMod;
      if (forwardDelta < 0) forwardDelta += Math.PI * 2;

      const fullRotations = (5 + Math.floor(Math.random() * 3)) * Math.PI * 2;
      totalDelta = fullRotations + forwardDelta;
    }

    const duration = typeof opts.duration === 'number' ? opts.duration : 4200 + Math.random() * 800;
    const silent = Boolean(opts.silent);
    const startTime = performance.now();

    this.lastSliceIndex = this.getSliceIndexAtAngle(this.angle);
    const usingCustomWheelAudio = !silent && sound.startCustomWheelSpin();

    const animate = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Quartic ease-out for thrilling slow-down at the end
      const eased = 1 - Math.pow(1 - t, 4);

      this.angle = startAngle + totalDelta * eased;

      // Twinkle bulbs faster during spin
      if (Math.floor(elapsed / 120) % 2 !== this.bulbPhase) {
        this.bulbPhase = Math.floor(elapsed / 120) % 2;
      }

      // Wheel of Fortune style peg clicks: 24 pegs around the rim (every 15°)
      if (!usingCustomWheelAudio) {
        const pegSpacing = (Math.PI * 2) / 24;
        const currentPeg = Math.floor(this.angle / pegSpacing);
        if (currentPeg !== this.lastPegIndex) {
          this.lastPegIndex = currentPeg;
          // Speed factor goes from 1.0 (fast start) down to 0.0 (slow dramatic finish)
          const speedFactor = Math.pow(1 - t, 3);
          if (!silent) sound.playTick(speedFactor);
        }
      }

      this.draw();

      if (t < 1) {
        this.rafId = requestAnimationFrame(animate);
      } else {
        this.isSpinning = false;
        this.angle = this.angle % (Math.PI * 2);
        this.draw();
        if (usingCustomWheelAudio) sound.stopCustomWheelSpin();
        const winningIndex = this.getSliceIndexAtAngle(this.angle);
        const category = this.categories[winningIndex];
        if (!silent) sound.playWheelLand();
        if (this.onResult && category) {
          this.onResult(category);
        }
      }
    };

    this.rafId = requestAnimationFrame(animate);
    return { startAngle, totalDelta, duration };
  }

  draw() {
    const ctx = this.ctx;
    const size = this.size || 380;
    const cx = size / 2;
    const cy = size / 2;
    const outerRadius = size / 2 - 8;
    const wheelRadius = outerRadius - 18;
    const spans = this.getSliceSpans();

    ctx.clearRect(0, 0, size, size);

    // Outer drop shadow & antique gold bezel
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
    const bezelGrad = ctx.createLinearGradient(0, 0, size, size);
    bezelGrad.addColorStop(0, '#F5D061');
    bezelGrad.addColorStop(0.5, '#C8962E');
    bezelGrad.addColorStop(1, '#8C5F13');
    ctx.fillStyle = bezelGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#5C3B09';
    ctx.stroke();
    ctx.restore();

    // Inner dark ring behind slices
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, wheelRadius + 3, 0, Math.PI * 2);
    ctx.fillStyle = '#1E1B18';
    ctx.fill();
    ctx.restore();

    // Draw weighted slices
    for (let i = 0; i < spans.length; i++) {
      const cat = this.categories[i];
      const span = spans[i];
      const start = this.angle + span.start;
      const end = this.angle + span.end;
      const isNarrow = span.arc < 0.48;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, wheelRadius, start, end);
      ctx.closePath();

      // Subtle radial shading on each wedge
      const wedgeGrad = ctx.createRadialGradient(cx, cy, wheelRadius * 0.15, cx, cy, wheelRadius);
      wedgeGrad.addColorStop(0, this.lightenHex(cat.color, 18));
      wedgeGrad.addColorStop(1, cat.color);
      ctx.fillStyle = wedgeGrad;
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#F5D061';
      ctx.stroke();

      // Category icon & label
      const mid = start + span.arc / 2;
      ctx.translate(cx, cy);
      ctx.rotate(mid);

      // Icon near outer rim
      const iconScale = isNarrow ? 0.042 : 0.052;
      ctx.font = `${Math.max(13, Math.round(size * iconScale))}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cat.icon || '🎄', wheelRadius * (isNarrow ? 0.85 : 0.82), 0);

      // Short category name
      const fontScale = isNarrow ? 0.028 : 0.032;
      ctx.fillStyle = cat.textColor || '#FFFDF7';
      ctx.font = `800 ${Math.max(9.5, Math.round(size * fontScale))}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 3;
      ctx.fillText(cat.shortName || cat.name, wheelRadius * (isNarrow ? 0.74 : 0.69), 0);
      ctx.restore();
    }

    // Gold pegs on the bezel + twinkling holiday bulbs
    const bulbCount = 16;
    const bulbRingRadius = wheelRadius + 10;
    for (let i = 0; i < bulbCount; i++) {
      const a = (i / bulbCount) * Math.PI * 2 - Math.PI / 2;
      const bx = cx + Math.cos(a) * bulbRingRadius;
      const by = cy + Math.sin(a) * bulbRingRadius;
      const isLit = (i + this.bulbPhase) % 2 === 0;

      ctx.save();
      ctx.beginPath();
      ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = isLit ? '#FFF8DC' : '#9B6E1C';
      if (isLit) {
        ctx.shadowColor = '#FFE58F';
        ctx.shadowBlur = 8;
      }
      ctx.fill();
      ctx.restore();
    }

    // Center hub medallion
    const hubRadius = size * 0.092;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, hubRadius, 0, Math.PI * 2);
    const hubGrad = ctx.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, hubRadius);
    hubGrad.addColorStop(0, '#FFF6D1');
    hubGrad.addColorStop(0.5, '#D9A438');
    hubGrad.addColorStop(1, '#8C5F13');
    ctx.fillStyle = hubGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFDF7';
    ctx.stroke();

    // Inner star/snowflake emblem
    ctx.fillStyle = '#7F1D1D';
    ctx.font = `700 ${Math.round(hubRadius * 0.9)}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', cx, cy + 1);
    ctx.restore();
  }

  lightenHex(hex, amount) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return hex;
    const r = Math.min(255, parseInt(clean.slice(0, 2), 16) + amount);
    const g = Math.min(255, parseInt(clean.slice(2, 4), 16) + amount);
    const b = Math.min(255, parseInt(clean.slice(4, 6), 16) + amount);
    return `rgb(${r}, ${g}, ${b})`;
  }
}
