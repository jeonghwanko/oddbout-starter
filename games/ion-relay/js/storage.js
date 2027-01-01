(() => {
  const key = 'oddbout.ion-relay.v1';
  const defaults = Object.freeze({
    mute: 1, autofire: 0, score: 0, level: 0, rounds: 0, kills: 0, bullets: 0, powerups: 0, time: 0
  });
  let lastRaw, readOnly;
  $.setupStorage = () => {
    $.storage = { ...defaults };
    readOnly = false;
    try {
      lastRaw = window.localStorage.getItem(key);
      if (lastRaw === null) return;
      const saved = JSON.parse(lastRaw);
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new TypeError('Invalid save');
      for (const field of Object.keys(defaults)) {
        const value = saved[field];
        const valid = field === 'mute' || field === 'autofire'
          ? value === 0 || value === 1
          : Number.isSafeInteger(value) && value >= 0;
        if (!valid) throw new TypeError('Invalid save field');
      }
      if (Object.keys(saved).length !== Object.keys(defaults).length) throw new TypeError('Unrecognized save fields');
      for (const field of Object.keys(defaults)) $.storage[field] = saved[field];
    } catch {
      readOnly = true;
    }
  };
  $.storageWritable = () => !readOnly;
  $.updateStorage = () => {
    if (readOnly) return;
    try {
      if (window.localStorage.getItem(key) !== lastRaw) throw new Error('Local record changed in another tab');
      const encoded = JSON.stringify($.storage);
      window.localStorage.setItem(key, encoded);
      lastRaw = encoded;
    } catch {
      readOnly = true; // Preserve any unreadable, newer or externally updated record.
    }
  };
})();
