(function (global) {
  const FILES = {
    buy: "media/buy.mp3",
    buy10: "media/buy10.mp3",
    ascent: "media/ascent.mp3",
    constellation: "media/constellation.mp3",
    dawn: "media/dawn.mp3",
    offering: "media/offering.mp3",
    ui: "media/ui.mp3",
    ambient: "media/ambient.mp3",
  };

  const buffers = {};
  let muted = false;
  let unlocked = false;
  let ambient = null;
  let lastBuyAt = 0;

  function loadFlag() {
    try { return localStorage.getItem("lumen-wells-mute") === "1"; } catch (e) { return false; }
  }
  function saveFlag() {
    try { localStorage.setItem("lumen-wells-mute", muted ? "1" : "0"); } catch (e) { /* ignore */ }
  }

  muted = loadFlag();

  function preload() {
    Object.entries(FILES).forEach(([key, src]) => {
      const a = new Audio();
      a.preload = "auto";
      a.src = src;
      buffers[key] = a;
    });
    ambient = new Audio(FILES.ambient);
    ambient.loop = true;
    ambient.volume = 0.28;
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    preload();
    const kick = buffers.ui;
    if (kick) {
      kick.volume = 0;
      kick.play().then(() => {
        kick.pause();
        kick.currentTime = 0;
        kick.volume = 1;
      }).catch(() => {});
    }
    syncAmbient();
  }

  function syncAmbient() {
    if (!ambient) return;
    if (muted || !unlocked) {
      ambient.pause();
      return;
    }
    const p = ambient.play();
    if (p && p.catch) p.catch(() => {});
  }

  function play(name, { volume = 0.7, throttle = 0 } = {}) {
    if (muted || !unlocked) return;
    if (throttle) {
      const now = performance.now();
      if (now - lastBuyAt < throttle) return;
      lastBuyAt = now;
    }
    const src = buffers[name] || new Audio(FILES[name]);
    const a = src.cloneNode();
    a.volume = volume;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  }

  function setMuted(next) {
    muted = !!next;
    saveFlag();
    syncAmbient();
  }

  global.LWAudio = {
    unlock,
    play,
    setMuted,
    get muted() { return muted; },
    buy() { play("buy", { volume: 0.45, throttle: 80 }); },
    buy10() { play("buy10", { volume: 0.55, throttle: 60 }); },
    ascent() { play("ascent", { volume: 0.7 }); },
    constellation() { play("constellation", { volume: 0.75 }); },
    dawn() { play("dawn", { volume: 0.85 }); },
    offering() { play("offering", { volume: 0.7 }); },
    ui() { play("ui", { volume: 0.4 }); },
  };
})(window);
