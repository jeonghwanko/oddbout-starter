/* Lumen Wells — early-game formulas adapted from MIT-licensed work by IvarK et al. */
(function () {
  const D = (v) => (v instanceof Decimal ? v : new Decimal(v));
  const MAX = Decimal.NUMBER_MAX_VALUE || D("1.7976931348623157e308");
  const SAVE_KEY = "lumen-wells-save";
  const START_LUMEN = D(10);

  const WELLS = [
    { id: 1, key: "spark", name: "Spark", color: "#f0c35a", base: 10, costMult: 1e3 },
    { id: 2, key: "coil", name: "Coil", color: "#7ee0c7", base: 100, costMult: 1e4 },
    { id: 3, key: "prism", name: "Prism", color: "#9b8cff", base: 1e4, costMult: 1e5 },
    { id: 4, key: "halo", name: "Halo", color: "#f4c9a3", base: 1e6, costMult: 1e6 },
    { id: 5, key: "nova", name: "Nova", color: "#ff7a6e", base: 1e9, costMult: 1e8 },
    { id: 6, key: "aether", name: "Aether", color: "#6ec8ff", base: 1e13, costMult: 1e10 },
    { id: 7, key: "quasar", name: "Quasar", color: "#e07aff", base: 1e18, costMult: 1e12 },
    { id: 8, key: "zenith", name: "Zenith", color: "#fff1b0", base: 1e24, costMult: 1e15 },
  ];

  const UPGRADES = [
    { id: "timeMult", name: "Long watch", desc: "All wells gain a multiplier from time in the observatory.", cost: 1, req: null },
    { id: "buy10Mult", name: "Deeper taps", desc: "Buying 10 of a well rises from ×2 to ×2.2.", cost: 1, req: null },
    { id: "thisInfinityTimeMult", name: "This dawn", desc: "All wells gain a multiplier from time since the last Dawn.", cost: 3, req: null },
    { id: "skipReset1", name: "First seed", desc: "Every reset starts with 1 Ascent, unlocking Nova.", cost: 20, req: null },
    { id: "dim18mult", name: "Spark & Zenith", desc: "Spark and Zenith grow with the number of Dawns.", cost: 1, req: "timeMult" },
    { id: "dim27mult", name: "Coil & Quasar", desc: "Coil and Quasar grow with the number of Dawns.", cost: 1, req: "buy10Mult" },
    { id: "unspentIPMult", name: "Held light", desc: "Spark is multiplied by unspent Dawnlight.", cost: 5, req: "thisInfinityTimeMult" },
    { id: "skipReset2", name: "Second seed", desc: "Every reset starts with 2 Ascents, unlocking Aether.", cost: 40, req: "skipReset1" },
    { id: "dim36mult", name: "Prism & Aether", desc: "Prism and Aether grow with the number of Dawns.", cost: 1, req: "dim18mult" },
    { id: "dim45mult", name: "Halo & Nova", desc: "Halo and Nova grow with the number of Dawns.", cost: 1, req: "dim27mult" },
    { id: "dimboostMult", name: "Higher ascent", desc: "Ascent power rises from ×2 to ×2.5.", cost: 7, req: "unspentIPMult" },
    { id: "skipReset3", name: "Third seed", desc: "Every reset starts with 3 Ascents, unlocking Quasar.", cost: 80, req: "skipReset2" },
    { id: "resetBoost", name: "Lighter steps", desc: "Ascent and Constellation need 9 fewer wells.", cost: 1, req: "dim36mult" },
    { id: "galaxyBoost", name: "Brighter sky", desc: "Constellations are twice as strong.", cost: 2, req: "dim45mult" },
    { id: "ipGen", name: "Quiet dawn", desc: "Gain Dawnlight 10 times slower than your fastest Dawn.", cost: 10, req: "dimboostMult" },
    { id: "skipResetGalaxy", name: "Sky seed", desc: "Every reset starts with 4 Ascents and 1 Constellation.", cost: 300, req: "skipReset3" },
  ];

  function fmt(value, digits) {
    const x = D(value);
    if ((typeof x.isFinite === "function" && !x.isFinite()) || (typeof x.isNaN === "function" && x.isNaN())) return "∞";
    if (x.lt(0)) return "−" + fmt(x.neg(), digits);
    if (x.eq(0)) return "0";
    if (x.gte(MAX)) return "Overflow";
    const places = digits == null ? 2 : digits;
    if (x.lt(1000)) {
      const n = x.toNumber();
      if (Number.isInteger(n) || x.eq(x.floor())) return String(Math.floor(n));
      if (n < 10) return n.toFixed(2);
      if (n < 100) return n.toFixed(1);
      return String(Math.floor(n));
    }
    if (x.lt(1e6)) return Math.floor(x.toNumber()).toLocaleString("en-US");
    const exp = Math.floor(x.log10());
    let m = x.div(D(10).pow(exp)).toNumber();
    if (m >= 10 - 1e-9) { return "1e" + (exp + 1); }
    let man = m.toFixed(places);
    if (man.startsWith("10")) return "1e" + (exp + 1);
    man = man.replace(/\.?0+$/, "");
    return man + "e" + exp;
  }

  function fmtRate(v) {
    const x = D(v);
    if (x.lt(0.01) && x.gt(0)) return "+" + fmt(x, 3) + " /s";
    return "+" + fmt(x) + " /s";
  }

  function emptyWells() {
    return WELLS.map(() => ({ amount: D(0), bought: 0 }));
  }

  function newState() {
    return {
      lumen: START_LUMEN,
      wells: emptyWells(),
      tickBought: 0,
      boosts: 0,
      galaxies: 0,
      sacrificed: D(0),
      ip: D(0),
      dawns: 0,
      upgrades: {},
      autos: { wells: [false, false, false, false, false, false, false, false], pulse: false, ascent: false, constellation: false, dawn: false },
      totalMs: 0,
      thisDawnMs: 0,
      bestDawnMs: 1e15,
      lastReal: Date.now(),
      started: false,
      milestones: {},
      muted: false,
    };
  }

  let S = newState();
  let shownLumen = D(10);
  let lastExp = 1;
  let autoAcc = 0;
  let ipGenAcc = 0;
  let lastUi = 0;
  const ui = {};

  function hasUp(id) { return !!S.upgrades[id]; }

  function buy10Mult() { return hasUp("buy10Mult") ? 2.2 : 2; }
  function boostPower() { return hasUp("dimboostMult") ? 2.5 : 2; }
  function reqDiscount() { return hasUp("resetBoost") ? 9 : 0; }
  function galaxyEffect() { return hasUp("galaxyBoost") ? 2 : 1; }

  function startingBoosts() {
    if (hasUp("skipResetGalaxy")) return 4;
    if (hasUp("skipReset3")) return 3;
    if (hasUp("skipReset2")) return 2;
    if (hasUp("skipReset1")) return 1;
    return 0;
  }

  function skipResetsIfPossible() {
    if (hasUp("skipResetGalaxy") && S.boosts < 4) {
      S.boosts = 4;
      if (S.galaxies === 0) S.galaxies = 1;
    } else if (hasUp("skipReset3") && S.boosts < 3) S.boosts = 3;
    else if (hasUp("skipReset2") && S.boosts < 2) S.boosts = 2;
    else if (hasUp("skipReset1") && S.boosts < 1) S.boosts = 1;
  }

  function wellCost(tier, bought) {
    const w = WELLS[tier - 1];
    const purchases = Math.floor(bought / 10);
    return D(w.base).times(D(w.costMult).pow(purchases));
  }
  function remainingUntil10(bought) { return 10 - (bought % 10); }
  function costUntil10(tier, bought) { return wellCost(tier, bought).times(remainingUntil10(bought)); }

  function isWellUnlocked(tier) {
    if (tier > S.boosts + 4) return false;
    if (tier === 1) return true;
    return D(S.wells[tier - 2].amount).gt(0);
  }

  function tickMultiplier() {
    let galaxies = S.galaxies;
    const effects = galaxyEffect();
    if (galaxies < 3) {
      let base = 1 / 1.1245;
      if (S.galaxies === 1) base = 1 / 1.11888888;
      if (S.galaxies === 2) base = 1 / 1.11267177;
      const perGalaxy = 0.02 * effects;
      return Math.max(0.01, base - galaxies * perGalaxy);
    }
    let g = (galaxies - 2) * effects;
    return 0.8 * Math.pow(0.965, g - 2);
  }

  function tickCurrent() {
    return D(1000).times(D(tickMultiplier()).pow(S.tickBought));
  }
  function tickPerSecond() { return D(1000).div(tickCurrent()); }
  function tickCost() { return D(1000).times(D(10).pow(S.tickBought)); }
  function pulseUnlocked() { return S.wells[1].bought > 0; }

  function infDimMult() { return D(S.dawns).times(0.2).plus(1); }

  function totalTimeMult() {
    if (!hasUp("timeMult")) return D(1);
    const minutes = S.totalMs / 60000;
    return D(Math.pow(Math.max(minutes / 2, 0), 0.15) || 0).max(1);
  }
  function thisDawnMult() {
    if (!hasUp("thisInfinityTimeMult")) return D(1);
    const minutes = S.thisDawnMs / 60000;
    return D(Math.max(Math.pow(minutes / 4, 0.25), 1));
  }
  function unspentMult() {
    if (!hasUp("unspentIPMult")) return D(1);
    return S.ip.div(2).pow(1.5).plus(1);
  }

  function sacrificeTotal() {
    if (S.sacrificed.eq(0)) return D(1);
    const pre = D(S.sacrificed.log10() / 10).max(1);
    return pre.pow(2);
  }
  function sacrificeNext() {
    const ad1 = D(S.wells[0].amount);
    if (ad1.lte(1)) return D(1);
    const top = ad1.log10() / 10;
    const bot = Math.max(S.sacrificed.gt(1) ? S.sacrificed.log10() / 10 : 1, 1);
    return D(Math.pow(top / bot, 2));
  }

  function dimBoostMult(tier) {
    return D(boostPower()).pow(S.boosts + 1 - tier).max(1);
  }

  function dimMultiplier(tier) {
    let m = D(1);
    m = m.times(D(buy10Mult()).pow(Math.floor(S.wells[tier - 1].bought / 10)));
    m = m.times(dimBoostMult(tier));
    m = m.times(totalTimeMult());
    m = m.times(thisDawnMult());
    if (hasUp("dim18mult") && (tier === 1 || tier === 8)) m = m.times(infDimMult());
    if (hasUp("dim27mult") && (tier === 2 || tier === 7)) m = m.times(infDimMult());
    if (hasUp("dim36mult") && (tier === 3 || tier === 6)) m = m.times(infDimMult());
    if (hasUp("dim45mult") && (tier === 4 || tier === 5)) m = m.times(infDimMult());
    if (tier === 1) m = m.times(unspentMult());
    if (tier === 8) m = m.times(sacrificeTotal());
    return m.max(1);
  }

  function productionPerSecond(tier) {
    const amt = D(S.wells[tier - 1].amount);
    return amt.times(dimMultiplier(tier)).times(tickPerSecond());
  }
  function productionForDiff(tier, diffMs) {
    return productionPerSecond(tier).times(diffMs / 1000);
  }

  function canDawn() { return S.lumen.gte(MAX); }

  function lumenPerSecond() {
    if (canDawn()) return D(0);
    return productionPerSecond(1);
  }

  function simulate(diffMs) {
    if (diffMs <= 0) return;
    if (diffMs > 1000) {
      const steps = Math.ceil(diffMs / 200);
      const slice = diffMs / steps;
      for (let i = 0; i < steps; i++) simulate(slice);
      return;
    }
    S.totalMs += diffMs;
    S.thisDawnMs += diffMs;
    if (canDawn()) return;
    for (let tier = 7; tier >= 1; tier--) {
      const prod = productionForDiff(tier + 1, diffMs / 10);
      if (prod.gt(0)) S.wells[tier - 1].amount = D(S.wells[tier - 1].amount).plus(prod);
    }
    const gain = productionForDiff(1, diffMs);
    if (gain.gt(0)) {
      S.lumen = S.lumen.plus(gain);
      if (S.lumen.gt(MAX)) S.lumen = D(MAX);
    }
  }

  function resetWellsAndPulse() {
    S.wells = emptyWells();
    S.tickBought = 0;
    S.sacrificed = D(0);
    S.lumen = START_LUMEN;
  }

  function boostReq() {
    const targetResets = S.boosts + 1;
    const tier = Math.min(targetResets + 3, 8);
    let amount = 20;
    if (tier === 8) amount += Math.round((targetResets - 5) * 15);
    amount -= reqDiscount();
    amount = Math.max(1, Math.round(amount));
    return { tier, amount };
  }
  function canAscent() {
    if (canDawn()) return false;
    const r = boostReq();
    return D(S.wells[r.tier - 1].amount).gte(r.amount);
  }
  function doAscent() {
    if (!canAscent()) return false;
    S.boosts += 1;
    resetWellsAndPulse();
    skipResetsIfPossible();
    return true;
  }

  function galaxyReq() {
    let amount = 80 + S.galaxies * 60;
    amount -= reqDiscount();
    amount = Math.max(1, Math.floor(amount));
    return { tier: 8, amount };
  }
  function canConstellation() {
    if (canDawn()) return false;
    if (S.boosts < 4 && !isWellUnlocked(8)) return false;
    const r = galaxyReq();
    return isWellUnlocked(8) && D(S.wells[7].amount).gte(r.amount);
  }
  function constellationVisible() {
    return isWellUnlocked(8) || S.boosts >= 4 || S.galaxies > 0;
  }
  function doConstellation() {
    if (!canConstellation()) return false;
    S.galaxies += 1;
    S.boosts = 0;
    resetWellsAndPulse();
    skipResetsIfPossible();
    return true;
  }

  function offeringUnlocked() { return S.boosts >= 5 || hasMilestone("offering"); }

  function ratioToward(amount, need) {
    const a = D(amount), n = D(need);
    if (n.lte(0)) return 1;
    if (a.lte(0)) return 0;
    const r = a.div(n);
    if (!r.isFinite || (typeof r.isFinite === "function" && !r.isFinite())) return a.gte(n) ? 1 : 0;
    const v = r.toNumber();
    if (!Number.isFinite(v)) return a.gte(n) ? 1 : 0;
    return Math.max(0, Math.min(1, v));
  }
  function ascentProgress() {
    const r = boostReq();
    if (!isWellUnlocked(r.tier)) return 0;
    return ratioToward(S.wells[r.tier - 1].amount, r.amount);
  }
  function wellRevealed(tier) {
    if (tier === 1 || isWellUnlocked(tier)) return true;
    if (tier > 1 && S.wells[tier - 2].bought >= 1 && tier <= S.boosts + 5) return true;
    if (tier === S.boosts + 5 && ascentProgress() >= 0.4) return true;
    return false;
  }
  function ascentRevealed() {
    return S.boosts > 0 || canAscent() || ascentProgress() >= 0.4;
  }
  function constellationRevealed() {
    if (S.galaxies > 0 || canConstellation()) return true;
    if (!constellationVisible()) return false;
    const r = galaxyReq();
    return isWellUnlocked(r.tier) && ratioToward(S.wells[r.tier - 1].amount, r.amount) >= 0.4;
  }
  function offeringRevealed() {
    if (offeringUnlocked()) return true;
    if (S.boosts >= 4) return ascentProgress() >= 0.4;
    return false;
  }
  function canOffering() {
    return offeringUnlocked() && D(S.wells[0].amount).gt(1) && sacrificeNext().gt(1) && !canDawn();
  }
  function doOffering() {
    if (!canOffering()) return false;
    S.sacrificed = S.sacrificed.plus(D(S.wells[0].amount));
    for (let i = 0; i < 7; i++) S.wells[i].amount = D(0);
    return true;
  }

  function doDawn() {
    if (!canDawn()) return false;
    const took = S.thisDawnMs;
    S.dawns += 1;
    S.ip = S.ip.plus(1);
    if (took > 0 && took < S.bestDawnMs) S.bestDawnMs = took;
    S.boosts = 0;
    S.galaxies = 0;
    resetWellsAndPulse();
    S.thisDawnMs = 0;
    skipResetsIfPossible();
    return true;
  }

  function buyOne(tier) {
    if (!isWellUnlocked(tier) || canDawn()) return false;
    const cost = wellCost(tier, S.wells[tier - 1].bought);
    if (S.lumen.lt(cost) || cost.gt(MAX)) return false;
    S.lumen = S.lumen.minus(cost);
    S.wells[tier - 1].amount = D(S.wells[tier - 1].amount).plus(1);
    S.wells[tier - 1].bought += 1;
    return true;
  }
  function buyUntil10(tier) {
    if (!isWellUnlocked(tier) || canDawn()) return false;
    const w = S.wells[tier - 1];
    const cost = costUntil10(tier, w.bought);
    if (S.lumen.lt(cost) || wellCost(tier, w.bought).gt(MAX)) return false;
    const n = remainingUntil10(w.bought);
    S.lumen = S.lumen.minus(cost);
    w.amount = D(w.amount).plus(n);
    w.bought += n;
    return true;
  }
  function buyPulse() {
    if (!pulseUnlocked() || canDawn()) return false;
    const cost = tickCost();
    if (S.lumen.lt(cost) || cost.gt(MAX)) return false;
    S.lumen = S.lumen.minus(cost);
    S.tickBought += 1;
    return true;
  }
  function buyMaxPulse() {
    let n = 0;
    while (buyPulse()) n++;
    return n;
  }
  function buyMaxAll() {
    buyMaxPulse();
    for (let t = 8; t >= 1; t--) {
      if (!isWellUnlocked(t)) continue;
      let guard = 0;
      while (buyUntil10(t) && guard++ < 2000) { /* fill */ }
      while (buyOne(t) && guard++ < 2100) { /* remainder */ }
    }
  }

  function canBuyUpgrade(id) {
    const u = UPGRADES.find((x) => x.id === id);
    if (!u || hasUp(id)) return false;
    if (u.req && !hasUp(u.req)) return false;
    return S.ip.gte(u.cost);
  }
  function buyUpgrade(id) {
    const u = UPGRADES.find((x) => x.id === id);
    if (!canBuyUpgrade(id)) return false;
    S.ip = S.ip.minus(u.cost);
    S.upgrades[id] = true;
    return true;
  }

  function tickAutobuyers(diff) {
    if (S.dawns < 1) return;
    autoAcc += diff;
    if (autoAcc < 1000) return;
    autoAcc = 0;
    for (let t = 8; t >= 1; t--) {
      if (S.autos.wells[t - 1]) buyUntil10(t) || buyOne(t);
    }
    if (S.autos.pulse) buyMaxPulse();
    if (S.autos.ascent) doAscent();
    if (S.autos.constellation) doConstellation();
    if (S.autos.dawn && canDawn()) openDawn();
  }

  function tickIpGen(diff) {
    if (!hasUp("ipGen")) return;
    if (S.bestDawnMs >= 1e15) return;
    const period = S.bestDawnMs * 10;
    if (period <= 0) return;
    ipGenAcc += diff;
    while (ipGenAcc >= period) {
      ipGenAcc -= period;
      S.ip = S.ip.plus(1);
    }
  }

  /* ---------- persistence ---------- */
  function serialize() {
    return JSON.stringify({
      v: 1,
      lumen: S.lumen.toString(),
      wells: S.wells.map((w) => ({ amount: D(w.amount).toString(), bought: w.bought })),
      tickBought: S.tickBought,
      boosts: S.boosts,
      galaxies: S.galaxies,
      sacrificed: S.sacrificed.toString(),
      ip: S.ip.toString(),
      dawns: S.dawns,
      upgrades: S.upgrades,
      autos: S.autos,
      totalMs: S.totalMs,
      thisDawnMs: S.thisDawnMs,
      bestDawnMs: S.bestDawnMs,
      lastReal: Date.now(),
      started: S.started,
      milestones: S.milestones,
    });
  }
  function deserialize(raw) {
    const d = JSON.parse(raw);
    S = newState();
    S.lumen = D(d.lumen);
    S.wells = (d.wells || []).map((w) => ({ amount: D(w.amount), bought: w.bought | 0 }));
    while (S.wells.length < 8) S.wells.push({ amount: D(0), bought: 0 });
    S.tickBought = d.tickBought | 0;
    S.boosts = d.boosts | 0;
    S.galaxies = d.galaxies | 0;
    S.sacrificed = D(d.sacrificed || 0);
    S.ip = D(d.ip || 0);
    S.dawns = d.dawns | 0;
    S.upgrades = d.upgrades || {};
    S.autos = Object.assign(newState().autos, d.autos || {});
    S.totalMs = d.totalMs || 0;
    S.thisDawnMs = d.thisDawnMs || 0;
    S.bestDawnMs = d.bestDawnMs || 1e15;
    S.started = !!d.started;
    S.milestones = d.milestones || {};
    shownLumen = D(S.lumen);
    const elapsed = Math.max(0, Date.now() - (d.lastReal || Date.now()));
    const offline = Math.min(elapsed, 8 * 3600 * 1000);
    if (offline > 5000) simulate(offline);
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, serialize()); } catch (e) { /* ignore */ }
  }
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      deserialize(raw);
      return true;
    } catch (e) { return false; }
  }

  /* ---------- milestones / juice ---------- */
  function hasMilestone(id) { return !!S.milestones[id]; }
  function toast(title, body) {
    const layer = document.getElementById("toast-layer");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = "<b></b><span></span>";
    el.querySelector("b").textContent = title;
    el.querySelector("span").textContent = body || "";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
  function milestone(id, title, body) {
    if (S.milestones[id]) return;
    S.milestones[id] = true;
    toast(title, body);
  }
  function checkMilestones() {
    if (S.wells[0].bought >= 1) milestone("first-spark", "The first well", "Spark begins to gather light.");
    if (S.wells[0].bought >= 10) milestone("ten-spark", "A deeper spark", "Every ten purchases strengthen a well.");
    if (pulseUnlocked()) milestone("pulse", "Pulse unlocked", "The observatory can now beat faster.");
    WELLS.forEach((w, i) => {
      if (isWellUnlocked(w.id) && i > 0) milestone("well-" + w.key, w.name + " opens", "A new well joins the cascade.");
    });
    if (S.boosts >= 1) milestone("ascent", "First Ascent", "The lower wells wake stronger.");
    if (S.boosts >= 5) milestone("offering", "Offering unlocked", "Zenith can drink the lower wells.");
    if (S.galaxies >= 1) milestone("constellation", "First Constellation", "Pulse now cuts faster through the dark.");
    if (S.lumen.log10() >= 100) milestone("e100", "A hundred orders", "The wells are getting bright.");
    if (S.lumen.log10() >= 300) milestone("e300", "Near overflow", "Dawn is close — keep pouring.");
    if (S.dawns >= 1) milestone("dawn", "First Dawn", "Light folded, then began again.");
  }

  /* ---------- UI ---------- */
  function $(id) { return document.getElementById(id); }

  function ripple(btn, ev) {
    const r = document.createElement("span");
    r.className = "ripple";
    const box = btn.getBoundingClientRect();
    const x = ev && ev.clientX ? ev.clientX - box.left : box.width / 2;
    const y = ev && ev.clientY ? ev.clientY - box.top : box.height / 2;
    r.style.left = x + "px";
    r.style.top = y + "px";
    btn.appendChild(r);
    setTimeout(() => r.remove(), 500);
  }

  function burst(color, kind) {
    const layer = $("fx-layer");
    const x = window.innerWidth / 2;
    const y = window.innerHeight * 0.28;
    LWFx.sparks(layer, x, y, color, kind === "dawn" ? 28 : 16);
    const veils = {
      ascent: "rgba(240,195,90,0.5)",
      constellation: "rgba(155,140,255,0.5)",
      offering: "rgba(224,122,255,0.45)",
      dawn: "rgba(255,236,180,0.7)",
    };
    LWFx.veil(layer, veils[kind] || veils.ascent);
  }

  function buildWells() {
    const list = $("well-list");
    list.innerHTML = "";
    WELLS.forEach((w) => {
      const el = document.createElement("article");
      el.className = "well";
      el.dataset.tier = String(w.id);
      el.style.setProperty("--accent", w.color);
      el.innerHTML =
        '<div class="well-icon">' + LWFx.icon(w.key) + "</div>" +
        '<div class="well-head"><h3 class="well-name"></h3><span class="well-mult"></span></div>' +
        '<div class="well-body"><div><p class="well-amt"></p><p class="well-sub"></p><div class="pips"></div></div>' +
        '<div class="buy-row">' +
        '<button type="button" class="buy buy-one">Buy 1<small></small></button>' +
        '<button type="button" class="buy buy-10">Until 10<small></small></button>' +
        "</div></div>";
      el.querySelector(".well-name").textContent = w.name;
      const pips = el.querySelector(".pips");
      for (let i = 0; i < 10; i++) pips.appendChild(document.createElement("i"));
      el.querySelector(".buy-one").addEventListener("click", (ev) => {
        if (buyOne(w.id)) {
          ripple(ev.currentTarget, ev);
          LWAudio.buy();
          el.classList.remove("flash");
          void el.offsetWidth;
          el.classList.add("flash");
          el.querySelector(".well-icon").classList.remove("tick");
          void el.offsetWidth;
          el.querySelector(".well-icon").classList.add("tick");
          sync(true);
        }
      });
      el.querySelector(".buy-10").addEventListener("click", (ev) => {
        if (buyUntil10(w.id)) {
          ripple(ev.currentTarget, ev);
          LWAudio.buy10();
          el.classList.remove("flash");
          void el.offsetWidth;
          el.classList.add("flash");
          el.querySelector(".well-icon").classList.remove("tick");
          void el.offsetWidth;
          el.querySelector(".well-icon").classList.add("tick");
          const box = el.getBoundingClientRect();
          LWFx.sparks($("fx-layer"), box.left + box.width * 0.2, box.top + 30, w.color, 10);
          sync(true);
        }
      });
      list.appendChild(el);
    });
    const maxRow = document.createElement("div");
    maxRow.className = "max-row";
    maxRow.innerHTML = '<button type="button" class="buy is-on" id="btn-max">Fill wells</button>';
    list.appendChild(maxRow);
    $("btn-max").addEventListener("click", (ev) => {
      buyMaxAll();
      ripple(ev.currentTarget, ev);
      LWAudio.buy10();
      sync(true);
    });
  }

  function buildPulse() {
    const card = $("pulse-card");
    card.innerHTML =
      '<div class="well-icon">' + LWFx.icon("pulse") + "</div>" +
      '<div class="meta"><h3>Pulse</h3><p id="pulse-meta"></p></div>' +
      '<div class="buy-col"><button type="button" class="buy" id="btn-pulse">Speed<small></small></button></div>';
    $("btn-pulse").addEventListener("click", (ev) => {
      if (buyPulse()) {
        ripple(ev.currentTarget, ev);
        LWAudio.buy();
        sync(true);
      }
    });
  }

  function prestigeTemplate(kind, name) {
    return (
      '<button type="button" class="prestige-btn ' + kind + '" id="btn-' + kind + '">' +
      '<span class="prestige-ico">' + LWFx.icon(kind) + "</span>" +
      '<span class="prestige-name">' + name + "</span>" +
      '<span class="prestige-req"></span></button>'
    );
  }

  function buildPrestige() {
    $("prestige-dock").innerHTML =
      prestigeTemplate("ascent", "Ascent") +
      prestigeTemplate("constellation", "Constellation") +
      prestigeTemplate("offering", "Offering") +
      prestigeTemplate("dawn", "Dawn");
    $("btn-ascent").addEventListener("click", () => {
      if (doAscent()) {
        LWAudio.ascent();
        burst("#f0c35a", "ascent");
        toast("Ascent", "The wells reset, brighter than before.");
        sync(true);
      }
    });
    $("btn-constellation").addEventListener("click", () => {
      if (doConstellation()) {
        LWAudio.constellation();
        burst("#9b8cff", "constellation");
        toast("Constellation", "Pulse quickens under a new sky.");
        sync(true);
      }
    });
    $("btn-offering").addEventListener("click", () => {
      if (doOffering()) {
        LWAudio.offering();
        burst("#e07aff", "offering");
        toast("Offering", "Lower wells empty. Zenith drinks.");
        sync(true);
      }
    });
    $("btn-dawn").addEventListener("click", () => openDawn());
  }

  function openDawn() {
    if (!canDawn()) return;
    LWAudio.dawn();
    burst("#fff1b0", "dawn");
    const first = S.dawns === 0;
    $("dawn-eyebrow").textContent = first ? "First Dawn" : "Dawn";
    $("dawn-title").textContent = first ? "The wells overflow" : "Light folds again";
    $("dawn-ip").textContent = "+1 Dawnlight";
    $("dawn-sub").textContent = first
      ? "Eight wells collapse into a single seed of dawnlight."
      : "Another seed of dawnlight is gathered.";
    show($("dawn-modal"), true);
  }

  function buildUpgrades() {
    const grid = $("upgrade-grid");
    grid.innerHTML = "";
    UPGRADES.forEach((u) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "upg";
      b.dataset.id = u.id;
      b.innerHTML = '<span class="upg-name"></span><span class="upg-desc"></span><span class="upg-cost"></span>';
      b.querySelector(".upg-name").textContent = u.name;
      b.querySelector(".upg-desc").textContent = u.desc;
      b.addEventListener("click", () => {
        if (buyUpgrade(u.id)) {
          LWAudio.ui();
          toast(u.name, "Dawnlight takes root.");
          sync(true);
        }
      });
      grid.appendChild(b);
    });
  }

  function buildAutos() {
    const block = $("auto-block");
    const rows = [
      ...WELLS.map((w, i) => ({ key: "w" + i, label: "Auto " + w.name, kind: "well", i })),
      { key: "pulse", label: "Auto Pulse", kind: "pulse" },
      { key: "ascent", label: "Auto Ascent", kind: "ascent" },
      { key: "constellation", label: "Auto Constellation", kind: "constellation" },
      { key: "dawn", label: "Auto Dawn", kind: "dawn" },
    ];
    block.innerHTML = "<h3>Keepers</h3>";
    rows.forEach((row) => {
      const el = document.createElement("div");
      el.className = "auto-row";
      el.innerHTML = "<span></span><button type=\"button\" class=\"toggle\" aria-pressed=\"false\"></button>";
      el.querySelector("span").textContent = row.label;
      const btn = el.querySelector(".toggle");
      btn.addEventListener("click", () => {
        if (row.kind === "well") S.autos.wells[row.i] = !S.autos.wells[row.i];
        else S.autos[row.kind] = !S.autos[row.kind];
        LWAudio.ui();
        sync(true);
      });
      btn.dataset.key = row.key;
      block.appendChild(el);
    });
  }

  function show(el, on) {
    if (!el) return;
    el.classList.toggle("hidden", !on);
    if (on) el.removeAttribute("hidden");
    else el.setAttribute("hidden", "");
  }

  function updateMuteIcon() {
    const path = $("mute-icon");
    const btn = $("btn-mute");
    const muted = LWAudio.muted;
    btn.setAttribute("aria-pressed", muted ? "true" : "false");
    btn.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
    path.setAttribute("d", muted
      ? "M4 9v6h4l5 4V5L8 9H4zm12.5 1.5l3.5-3.5 1.4 1.4-3.5 3.5 3.5 3.5-1.4 1.4-3.5-3.5-3.5 3.5-1.4-1.4 3.5-3.5-3.5-3.5 1.4-1.4 3.5 3.5z"
      : "M4 9v6h4l5 4V5L8 9H4zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4zM16 5.1c2.9 1.2 5 4 5 6.9s-2.1 5.7-5 6.9v-2.1c1.8-.9 3-2.7 3-4.8s-1.2-3.9-3-4.8V5.1z");
  }

  function wellName(tier) { return WELLS[tier - 1].name; }

  function sync(force) {
    const lumenEl = $("lumen-value");
    const target = S.lumen;
    if (force) shownLumen = D(target);
    else {
      const a = shownLumen;
      const b = target;
      if (b.gt(a)) {
        const mixed = a.plus(b.minus(a).times(0.28));
        shownLumen = mixed.gt(b) ? D(b) : mixed;
        if (b.minus(shownLumen).div(b.max(1)).lt(0.002)) shownLumen = D(b);
      } else shownLumen = D(b);
    }
    lumenEl.textContent = fmt(shownLumen);
    const exp = shownLumen.gt(0) ? Math.floor(shownLumen.log10()) : 0;
    if (exp > lastExp && exp >= 3) {
      lumenEl.classList.remove("pop");
      void lumenEl.offsetWidth;
      lumenEl.classList.add("pop");
    }
    lastExp = exp;
    const rate = lumenPerSecond();
    const rateEl = $("lumen-rate");
    rateEl.textContent = fmtRate(rate);
    rateEl.classList.toggle("is-live", rate.gt(0));

    const pulseOn = pulseUnlocked();
    show($("pulse-card"), pulseOn);
    if (pulseOn) {
      const cost = tickCost();
      const afford = S.lumen.gte(cost) && !canDawn();
      $("pulse-meta").textContent = "×" + fmt(tickPerSecond(), 3) + "  ·  " + S.tickBought + " beats";
      const btn = $("btn-pulse");
      btn.classList.toggle("is-on", afford);
      btn.disabled = !afford;
      btn.querySelector("small").textContent = fmt(cost);
    }

    document.querySelectorAll(".well").forEach((el) => {
      const tier = +el.dataset.tier;
      const w = S.wells[tier - 1];
      const unlocked = isWellUnlocked(tier);
      const revealed = wellRevealed(tier);
      show(el, revealed);
      el.classList.toggle("is-locked", !unlocked);
      el.classList.toggle("is-near", revealed && !unlocked);
      const mult = dimMultiplier(tier);
      el.querySelector(".well-mult").textContent = "×" + fmt(mult);
      el.querySelector(".well-amt").textContent = fmt(w.amount);
      const rate = productionPerSecond(tier);
      const sub = unlocked
        ? (tier === 1 ? fmtRate(rate) + " Lumen" : fmtRate(rate) + " " + wellName(tier - 1))
        : (tier > S.boosts + 4 ? "Needs Ascent" : "Needs the well above");
      el.querySelector(".well-sub").textContent = sub;
      const pips = el.querySelectorAll(".pips i");
      const filled = w.bought % 10;
      pips.forEach((p, i) => p.classList.toggle("on", i < filled));
      const c1 = wellCost(tier, w.bought);
      const c10 = costUntil10(tier, w.bought);
      const b1 = el.querySelector(".buy-one");
      const b10 = el.querySelector(".buy-10");
      const a1 = unlocked && S.lumen.gte(c1) && !canDawn() && c1.lte(MAX);
      const a10 = unlocked && S.lumen.gte(c10) && !canDawn() && c1.lte(MAX);
      b1.disabled = !a1;
      b10.disabled = !a10;
      b1.classList.toggle("is-on", a1);
      b10.classList.toggle("is-on", a10);
      b1.querySelector("small").textContent = fmt(c1);
      b10.querySelector("small").textContent = fmt(c10);
    });

    // prestige
    const reqA = boostReq();
    const btnA = $("btn-ascent");
    const readyA = canAscent();
    const visA = ascentRevealed();
    show(btnA, visA);
    btnA.disabled = !readyA;
    btnA.classList.toggle("is-ready", readyA);
    btnA.classList.toggle("is-near", visA && !readyA);
    let aEffect;
    if (S.boosts < 4) aEffect = "Unlock " + wellName(S.boosts + 5) + " and multiply lower wells.";
    else if (S.boosts === 4) aEffect = "Unlock Offering and multiply the wells.";
    else aEffect = "Multiply wells by ×" + fmt(D(boostPower()), 1) + ".";
    if (visA) {
      btnA.querySelector(".prestige-req").textContent = readyA
        ? aEffect
        : "Need " + reqA.amount + " " + wellName(reqA.tier);
    }

    const btnC = $("btn-constellation");
    const visC = constellationRevealed();
    show(btnC, visC);
    btnC.classList.toggle("is-near", visC && !canConstellation());
    if (visC) {
      const reqC = galaxyReq();
      const readyC = canConstellation();
      btnC.disabled = !readyC;
      btnC.classList.toggle("is-ready", readyC);
      btnC.querySelector(".prestige-req").textContent = readyC
        ? "Reset Ascents to quicken Pulse. You have " + S.galaxies + "."
        : "Need " + reqC.amount + " " + wellName(8);
    }

    const btnO = $("btn-offering");
    const visO = offeringRevealed();
    show(btnO, visO);
    btnO.classList.toggle("is-near", visO && !canOffering());
    if (visO) {
      const readyO = canOffering();
      btnO.disabled = !readyO;
      btnO.classList.toggle("is-ready", readyO);
      const next = sacrificeNext();
      const tot = sacrificeTotal();
      btnO.querySelector(".prestige-req").textContent = readyO
        ? "Empty wells 1–7 for ×" + fmt(next) + " on Zenith (now ×" + fmt(tot) + ")."
        : "Need more Spark. Zenith is at ×" + fmt(tot) + ".";
    }

    const dockOn = visA || visC || visO || canDawn();
    $("prestige-dock").classList.toggle("is-empty", !dockOn);

    const btnD = $("btn-dawn");
    const readyD = canDawn();
    show(btnD, readyD);
    if (readyD) {
      btnD.disabled = false;
      btnD.classList.add("is-ready");
      btnD.querySelector(".prestige-req").textContent = "The wells have overflowed. Fold them for 1 Dawnlight.";
    }

    const dawnTab = S.dawns >= 1;
    show($("tabs"), dawnTab);
    if (dawnTab) {
      $("ip-value").textContent = fmt(S.ip);
      $("dawn-count").textContent = S.dawns === 1 ? "1 Dawn recorded." : S.dawns + " Dawns recorded.";
      document.querySelectorAll(".upg").forEach((el) => {
        const id = el.dataset.id;
        const u = UPGRADES.find((x) => x.id === id);
        const owned = hasUp(id);
        const locked = !!(u.req && !hasUp(u.req));
        const can = canBuyUpgrade(id);
        el.classList.toggle("is-on", owned);
        el.classList.toggle("can", can);
        el.disabled = owned || locked || !can;
        el.querySelector(".upg-cost").textContent = owned ? "Rooted" : locked ? "Sealed" : fmt(u.cost) + " Dawnlight";
      });
      document.querySelectorAll(".toggle").forEach((btn) => {
        const key = btn.dataset.key;
        let on = false;
        if (key && key.charAt(0) === "w") on = !!S.autos.wells[+key.slice(1)];
        else on = !!S.autos[key];
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    checkMilestones();
  }

  function setTab(name) {
    const wells = name === "wells";
    show($("tab-wells"), wells);
    show($("tab-dawn"), !wells);
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-on", t.dataset.tab === name));
  }

  function enterGame() {
    S.started = true;
    show($("title-screen"), false);
    show($("game-screen"), true);
    LWAudio.unlock();
    LWAudio.ui();
    sync(true);
    save();
  }

  function resetAll() {
    S = newState();
    shownLumen = D(10);
    lastExp = 1;
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    show($("menu-modal"), false);
    show($("game-screen"), false);
    show($("title-screen"), true);
    $("btn-begin").textContent = "Open the wells";
    sync(true);
  }

  let last = performance.now();
  let saveAcc = 0;
  function frame(now) {
    let diff = now - last;
    last = now;
    if (diff > 30000) diff = 30000;
    if (S.started) {
      simulate(diff);
      tickAutobuyers(diff);
      tickIpGen(diff);
      saveAcc += diff;
      if (saveAcc > 4000) { saveAcc = 0; save(); }
    }
    if (S.started && (now - lastUi > 80 || D(S.lumen).minus(shownLumen).abs().gt(0))) {
      lastUi = now;
      sync(false);
    }
    requestAnimationFrame(frame);
  }

  function bind() {
    const mark = $("title-mark"); if (mark) LWFx.makeTitleMark(mark);
    LWFx.particles($("fx"));
    buildWells();
    buildPulse();
    buildPrestige();
    buildUpgrades();
    buildAutos();

    const hasSave = load();
    if (hasSave && S.started) $("btn-begin").textContent = "Continue";
    updateMuteIcon();

    $("btn-begin").addEventListener("click", enterGame);
    $("btn-credits-title").addEventListener("click", () => { location.href = "credits.html"; });
    $("btn-credits").addEventListener("click", () => { location.href = "credits.html"; });
    $("btn-mute").addEventListener("click", () => {
      LWAudio.unlock();
      LWAudio.setMuted(!LWAudio.muted);
      updateMuteIcon();
    });
    $("btn-menu").addEventListener("click", () => { LWAudio.ui(); show($("menu-modal"), true); });
    $("btn-menu-close").addEventListener("click", () => show($("menu-modal"), false));
    $("menu-modal").addEventListener("click", (e) => { if (e.target.id === "menu-modal") show($("menu-modal"), false); });
    $("btn-export").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(serialize());
        toast("Save copied", "Your observatory is on the clipboard.");
      } catch (e) {
        toast("Copy failed", "Select and copy the text from a prompt.");
        prompt("Copy this save", serialize());
      }
    });
    $("btn-import").addEventListener("click", () => {
      const raw = prompt("Paste a Lumen Wells save");
      if (!raw) return;
      try { deserialize(raw); S.started = true; show($("menu-modal"), false); sync(true); save(); toast("Save loaded", ""); }
      catch (e) { toast("Could not read that save", ""); }
    });
    $("btn-reset").addEventListener("click", () => {
      if (confirm("Reset the observatory? This cannot be undone.")) resetAll();
    });
    $("btn-dawn-continue").addEventListener("click", () => {
      doDawn();
      show($("dawn-modal"), false);
      setTab("dawn");
      sync(true);
      save();
    });
    document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => { LWAudio.ui(); setTab(t.dataset.tab); }));

    window.addEventListener("pointerdown", () => LWAudio.unlock(), { once: true });
    document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
    window.addEventListener("beforeunload", save);
    sync(true);
    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
