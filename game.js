(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants & Tuning
  // ---------------------------------------------------------------------------
  const WIDTH_SPECS = [
    { idx: 0, mm: 12, label: '12mm', color: '#f2c567', dark: '#7c5c1e', px: 38, shape: 'needle' },
    { idx: 1, mm: 18, label: '18mm', color: '#6fd4ae', dark: '#21614b', px: 54, shape: 'collar' },
    { idx: 2, mm: 24, label: '24mm', color: '#eb955d', dark: '#7a3d18', px: 70, shape: 'core' },
    { idx: 3, mm: 30, label: '30mm', color: '#8cc4eb', dark: '#275273', px: 86, shape: 'spool' },
    { idx: 4, mm: 36, label: '36mm', color: '#cf95e8', dark: '#592e6b', px: 102, shape: 'crown' },
  ];

  const LEVELS = [
    {
      id: 0,
      badge: 'STAGE 1 / 5',
      name: 'Tutorial Grove',
      cols: 4,
      rows: 3,
      quota: 5,
      budget: 22,
      integrity: 3,
      maxParts: 2,
      bins: [0, 1, 2, 3],
      startCol: 1,
      startRow: 1,
      startWidth: 1,
      allowedWidths: [0, 1, 2, 3],
      sporesWakeAfterSorted: 2,
      hasGuideBeam: true,
      initialSpores: [
        {
          id: 'w_spore',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 0,
          interval: 3.3,
          telegraph: 1.25,
          activeFromStart: false,
        },
        {
          id: 'e_alcove',
          type: 'alcove',
          col: 4,
          row: 1,
          activeFromStart: true,
        },
      ],
      initialQueue: [1, 2, 0, 3, 1, 2, 0, 3],
    },
    {
      id: 1,
      badge: 'STAGE 2 / 5',
      name: 'Biolume Hollow',
      cols: 4,
      rows: 3,
      quota: 6,
      budget: 20,
      integrity: 3,
      maxParts: 2,
      bins: [2, 0, 3, 1],
      startCol: 1,
      startRow: 2,
      startWidth: 0,
      allowedWidths: [0, 1, 2, 3],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'hollow_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.6,
          telegraph: 1.1,
          activeFromStart: true,
        },
        {
          id: 'e_alcove',
          type: 'alcove',
          col: 4,
          row: 1,
          activeFromStart: true,
        },
      ],
      initialQueue: [2, 0, 3, 1, 3, 2, 1, 0],
    },
    {
      id: 2,
      badge: 'STAGE 3 / 5',
      name: 'Spore Convergence',
      cols: 5,
      rows: 3,
      quota: 7,
      budget: 20,
      integrity: 3,
      maxParts: 3,
      bins: [3, 0, 4, 1, 2],
      startCol: 2,
      startRow: 2,
      startWidth: 2,
      allowedWidths: [0, 1, 2, 3, 4],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'west_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 1,
          interval: 2.35,
          telegraph: 1.0,
          activeFromStart: true,
        },
        {
          id: 'east_patrol',
          type: 'patrol',
          path: [
            { col: 5, row: 1 },
            { col: 4, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 4, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.6,
          telegraph: 1.0,
          activeFromStart: true,
        },
        {
          id: 'bloom_stalker',
          type: 'bloom',
          targets: [
            { col: 0, row: 2 },
            { col: 4, row: 2 },
            { col: 0, row: 0 },
            { col: 4, row: 0 },
          ],
          targetIdx: 0,
          interval: 3.9,
          telegraph: 1.45,
          activeFromStart: true,
        },
      ],
      initialQueue: [4, 1, 3, 0, 2, 4, 1, 3, 2, 0, 4],
    },
    {
      id: 3,
      badge: 'STAGE 4 / 5',
      name: 'Velvet Abyss',
      cols: 5,
      rows: 3,
      quota: 8,
      budget: 18,
      integrity: 3,
      maxParts: 3,
      bins: [4, 2, 0, 3, 1],
      startCol: 2,
      startRow: 2,
      startWidth: 0,
      allowedWidths: [0, 1, 2, 3, 4],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'west_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.05,
          telegraph: 0.95,
          activeFromStart: true,
        },
        {
          id: 'east_patrol',
          type: 'patrol',
          path: [
            { col: 5, row: 1 },
            { col: 4, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 4, row: 1 },
          ],
          pathIdx: 1,
          interval: 2.25,
          telegraph: 0.95,
          activeFromStart: true,
        },
        {
          id: 'bloom_stalker',
          type: 'bloom',
          targets: [
            { col: 0, row: 2 },
            { col: 4, row: 2 },
            { col: 1, row: 0 },
            { col: 3, row: 0 },
          ],
          targetIdx: 1,
          interval: 3.3,
          telegraph: 1.3,
          activeFromStart: true,
        },
      ],
      initialQueue: [3, 0, 4, 2, 1, 4, 0, 3, 2, 1],
    },
    {
      id: 4,
      badge: 'STAGE 5 / 5',
      name: 'Elder Mycelium',
      cols: 5,
      rows: 3,
      quota: 9,
      budget: 18,
      integrity: 2,
      maxParts: 3,
      bins: [1, 4, 2, 0, 3],
      startCol: 2,
      startRow: 2,
      startWidth: 2,
      allowedWidths: [0, 1, 2, 3, 4],
      sporesWakeAfterSorted: 0,
      hasGuideBeam: false,
      initialSpores: [
        {
          id: 'west_patrol',
          type: 'patrol',
          path: [
            { col: -1, row: 1 },
            { col: 0, row: 1 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
            { col: 1, row: 1 },
            { col: 0, row: 1 },
          ],
          pathIdx: 1,
          interval: 1.85,
          telegraph: 0.9,
          activeFromStart: true,
        },
        {
          id: 'east_patrol',
          type: 'patrol',
          path: [
            { col: 5, row: 1 },
            { col: 4, row: 1 },
            { col: 3, row: 1 },
            { col: 2, row: 1 },
            { col: 3, row: 1 },
            { col: 4, row: 1 },
          ],
          pathIdx: 2,
          interval: 2.05,
          telegraph: 0.9,
          activeFromStart: true,
        },
        {
          id: 'bloom_stalker',
          type: 'bloom',
          targets: [
            { col: 0, row: 2 },
            { col: 4, row: 2 },
            { col: 0, row: 0 },
            { col: 4, row: 0 },
          ],
          targetIdx: 2,
          interval: 2.9,
          telegraph: 1.2,
          activeFromStart: true,
        },
      ],
      initialQueue: [4, 2, 0, 3, 1, 4, 3, 1, 2, 0],
    },
  ];

  // Logical scene coordinate system (responsive aspect fit inside full-bleed canvas)
  const SCENE_W = 1280;
  const SCENE_H = 720;

  // ---------------------------------------------------------------------------
  // Procedural Web Audio Engine
  // ---------------------------------------------------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensure() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggle() {
      this.muted = !this.muted;
      return this.muted;
    }

    tone(freq, dur, type = 'sine', vol = 0.08, endFreq = null, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, endFreq), t + dur);
      }
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    drive() {
      this.tone(165, 0.085, 'triangle', 0.055, 220);
      this.tone(82, 0.07, 'sine', 0.04, 65);
    }

    jawTick(widthIdx) {
      const base = 320 + widthIdx * 68;
      this.tone(base, 0.055, 'square', 0.025, base * 1.12);
      this.tone(base * 2, 0.04, 'sine', 0.03, base * 1.8);
    }

    exactClamp() {
      this.tone(523.25, 0.14, 'triangle', 0.085, 523.25);
      this.tone(659.25, 0.18, 'sine', 0.075, 659.25, 0.055);
      this.tone(783.99, 0.22, 'sine', 0.06, 783.99, 0.11);
    }

    exactSort() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.tone(n, 0.26, 'triangle', 0.075, n * 1.005, i * 0.06);
      });
    }

    mismatch() {
      this.tone(155, 0.16, 'sawtooth', 0.06, 98);
      this.tone(112, 0.18, 'square', 0.035, 84, 0.04);
    }

    sporeWarn() {
      this.tone(140, 0.22, 'sine', 0.03, 195);
    }

    sporeWake() {
      this.tone(110, 0.55, 'sawtooth', 0.045, 72);
      this.tone(220, 0.45, 'triangle', 0.04, 150, 0.08);
    }

    sporeHit() {
      this.tone(92, 0.32, 'sawtooth', 0.1, 38);
      this.tone(210, 0.2, 'square', 0.05, 64, 0.02);
    }

    stageClear() {
      const chord = [392.0, 493.88, 587.33, 783.99, 987.77];
      chord.forEach((n, i) => {
        this.tone(n, 0.55, 'triangle', 0.07, n, i * 0.075);
      });
    }

    gameOver() {
      this.tone(261.63, 0.3, 'triangle', 0.07, 220);
      this.tone(207.65, 0.35, 'triangle', 0.065, 174.61, 0.18);
      this.tone(146.83, 0.55, 'sawtooth', 0.045, 98, 0.38);
    }
  }

  // ---------------------------------------------------------------------------
  // Utility Helpers
  // ---------------------------------------------------------------------------
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

})();
