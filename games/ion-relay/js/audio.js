/* Ion Relay: original oscillator patches; no assets or third-party synthesizer. */
(() => {
  let ctx, bed;
  const patches = Object.freeze({
    shoot: ['triangle', 630, 260, .064, .11],
    shootAlt: ['sine', 1260, 650, .055, .07],
    hit: ['sine', 240, 135, .075, .16],
    explosion: ['triangle', 100, 42, .22, .17],
    explosionAlt: ['sawtooth', 74, 30, .18, .075],
    takingDamage: ['square', 101, 77, .075, .06],
    death: ['sawtooth', 190, 37, .44, .11],
    levelup: ['triangle', 370, 980, .23, .14],
    powerup: ['sine', 620, 1120, .19, .16],
    click: ['sine', 460, 620, .055, .1],
    hover: ['sine', 390, 530, .045, .06]
  });
  const voices = new Set();
  const whenRunning = (fn) => {
    if (!ctx) return;
    if (ctx.state === 'running') { fn(); return; }
    ctx.resume().then(() => { if (ctx.state === 'running') fn(); }).catch(() => {});
  };
  $.audio = {
    unlock() {
      try {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        ctx ??= new Context();
        whenRunning(() => this.syncBed());
      } catch { /* Keep a silent game playable. */ }
    },
    silence() {
      for (const voice of voices) {
        try { voice.stop(); } catch { /* Already stopped. */ }
      }
      this.stopBed();
    },
    startBed() {
      if (!ctx || bed || $.mute || ctx.state !== 'running') return;
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      const a = ctx.createOscillator(), b = ctx.createOscillator();
      a.type = 'sine'; b.type = 'sine';
      a.frequency.value = 82; b.frequency.value = 123.5;
      a.connect(filter); b.connect(filter);
      filter.connect(master).connect(ctx.destination);
      const now = ctx.currentTime;
      master.gain.linearRampToValueAtTime(0.028, now + 0.8);
      a.start(now); b.start(now);
      bed = { master, filter, oscs: [a, b] };
    },
    stopBed() {
      if (!bed || !ctx) return;
      const current = bed, now = ctx.currentTime;
      bed = null;
      try { current.master.gain.cancelScheduledValues(now); current.master.gain.setValueAtTime(current.master.gain.value, now); current.master.gain.linearRampToValueAtTime(0.0001, now + 0.2); } catch { /* already closing */ }
      for (const osc of current.oscs) {
        try { osc.stop(now + 0.22); } catch { /* already stopped */ }
      }
      const close = () => {
        for (const osc of current.oscs) { try { osc.disconnect(); } catch { /* */ } }
        try { current.filter.disconnect(); } catch { /* */ }
        try { current.master.disconnect(); } catch { /* */ }
      };
      current.oscs[current.oscs.length - 1].onended = close;
      setTimeout(close, 280);
    },
    syncBed() {
      if ($.mute || ctx?.state !== 'running') this.stopBed();
      else this.startBed();
    },
    play(name) {
      if ($.mute || voices.size >= 24) return;
      const patch = patches[name];
      if (!patch) return;
      const fire = () => {
        if ($.mute || !ctx || ctx.state !== 'running' || voices.size >= 24) return;
        const [wave, from, to, duration, gain] = patch;
        const now = ctx.currentTime, finish = now + duration;
        const osc = ctx.createOscillator(), volume = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(from, now);
        osc.frequency.exponentialRampToValueAtTime(to, finish);
        volume.gain.setValueAtTime(.001, now);
        volume.gain.linearRampToValueAtTime(gain, now + .007);
        volume.gain.exponentialRampToValueAtTime(.001, finish);
        osc.connect(volume).connect(ctx.destination);
        voices.add(osc);
        osc.onended = () => { voices.delete(osc); osc.disconnect(); volume.disconnect(); };
        osc.start(now);
        osc.stop(finish);
      };
      if (!ctx) return;
      whenRunning(fire);
    }
  };
})();
