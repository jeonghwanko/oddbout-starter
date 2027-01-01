/* Ion Relay visual layer: original code-drawn sprites, atmosphere, and juice. No third-party assets. */
(() => {
  const TAU = Math.PI * 2;
  const hsla = (h, s, l, a) => 'hsla(' + h + ', ' + s + '%, ' + l + '%, ' + a + ')';

  function roundRect(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, rad);
    else c.rect(x, y, w, h);
  }

  function regular(c, r, sides, rot) {
    c.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = rot + TAU * i / sides;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }

  function threatHue(e) {
    const h = e.hue;
    if (h >= 150 && h <= 200) return 8;
    if (h >= 100 && h <= 149) return 38;
    return h;
  }

  function paintBody(c, hue, sat, lit, fillA) {
    c.save();
    c.shadowColor = hsla(hue, 100, 62, 0.9);
    c.shadowBlur = 12;
    c.fillStyle = hsla(hue, Math.min(100, sat + 8), Math.max(16, lit - 16), Math.max(0.88, fillA));
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = hsla(hue, 100, 78, 1);
    c.lineWidth = 2.8;
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.55)';
    c.lineWidth = 0.8;
    c.stroke();
    c.restore();
  }

  function core(c, r, hue, sat) {
    const pulse = 0.55 + 0.45 * Math.sin(($.tick || 0) / 7);
    c.fillStyle = hsla(hue, sat, 72, 0.35 + pulse * 0.4);
    c.beginPath();
    c.arc(0, 0, r * 0.22, 0, TAU);
    c.fill();
    c.fillStyle = hsla(hue, sat, 92, 0.9);
    c.fillRect(-r * 0.07, -r * 0.07, r * 0.14, r * 0.14);
  }

  const drones = [
    function scout(c, r, e) { // 0 arrow fuselage
      c.beginPath();
      c.moveTo(r * 1.35, 0);
      c.lineTo(r * 0.1, r * 0.42);
      c.lineTo(-r * 0.95, r * 0.22);
      c.lineTo(-r * 0.55, 0);
      c.lineTo(-r * 0.95, -r * 0.22);
      c.lineTo(r * 0.1, -r * 0.42);
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.22);
      c.fillStyle = hsla(e.hue, e.saturation, 88, 0.85);
      c.fillRect(-r * 0.15, -r * 0.1, r * 0.7, r * 0.2);
      core(c, r, e.hue, e.saturation);
    },
    function dagger(c, r, e) { // 1 thin spike
      c.beginPath();
      c.moveTo(r * 1.45, 0);
      c.lineTo(-r * 0.2, r * 0.38);
      c.lineTo(-r * 0.85, 0);
      c.lineTo(-r * 0.2, -r * 0.38);
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.22);
      c.strokeStyle = hsla(e.hue, e.saturation, 95, 0.95);
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(r * 0.55, 0); c.lineTo(-r * 0.4, 0); c.stroke();
      core(c, r * 0.8, e.hue, e.saturation);
    },
    function hunter(c, r, e) { // 2 wide seeker with eye
      c.beginPath();
      c.moveTo(r * 1.15, 0);
      c.lineTo(-r * 0.55, r * 0.92);
      c.lineTo(-r * 0.15, 0);
      c.lineTo(-r * 0.55, -r * 0.92);
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.28);
      c.fillStyle = hsla(e.hue, 40, 8, 0.95);
      c.beginPath(); c.ellipse(r * 0.18, 0, r * 0.34, r * 0.2, 0, 0, TAU); c.fill();
      c.fillStyle = hsla(e.hue, e.saturation, 92, 1);
      c.beginPath(); c.arc(r * 0.28, 0, r * 0.13, 0, TAU); c.fill();
    },
    function splitter(c, r, e) { // 3 hex mothership
      regular(c, r, 6, Math.PI / 6);
      paintBody(c, e.hue, e.saturation, e.lightness, 0.16);
      regular(c, r * 0.58, 6, 0);
      c.strokeStyle = hsla(e.hue, e.saturation, 80, 0.8);
      c.lineWidth = 2; c.stroke();
      for (let i = 0; i < 6; i++) {
        const a = i * TAU / 6 + Math.PI / 6;
        c.fillStyle = hsla(e.hue, e.saturation, 70, 0.9);
        c.beginPath();
        c.arc(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.14, 0, TAU);
        c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 1; c.stroke();
      }
      core(c, r, e.hue, e.saturation);
    },
    function wanderer(c, r, e) { // 4 crossed fins
      c.beginPath();
      c.moveTo(r * 1.05, 0);
      c.lineTo(r * 0.15, r * 0.22);
      c.lineTo(0, r * 1.15);
      c.lineTo(-r * 0.15, r * 0.22);
      c.lineTo(-r, 0);
      c.lineTo(-r * 0.15, -r * 0.22);
      c.lineTo(0, -r * 1.15);
      c.lineTo(r * 0.15, -r * 0.22);
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.22);
      c.strokeStyle = hsla(e.hue, e.saturation, 92, 0.9);
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(-r, 0); c.lineTo(-r * 1.35, 0); c.stroke();
      core(c, r, e.hue, e.saturation);
    },
    function stealth(c, r, e) { // 5 broken chevron
      c.beginPath();
      c.moveTo(r * 1.05, 0); c.lineTo(-r * 0.35, r * 0.7); c.lineTo(-r * 0.05, 0); c.lineTo(-r * 0.35, -r * 0.7);
      c.closePath();
      c.fillStyle = hsla(e.hue, e.saturation, 16, 0.78);
      c.fill();
      c.strokeStyle = hsla(e.hue, 100, 82, 0.95);
      c.lineWidth = 3.2; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]);
    },
    function brute(c, r, e) { // 6 heavy octagon
      regular(c, r, 8, Math.PI / 8);
      paintBody(c, e.hue, e.saturation, e.lightness, 0.18);
      regular(c, r * 0.62, 8, 0);
      c.strokeStyle = hsla(e.hue, satOr(e, 30), 22, 0.7);
      c.lineWidth = Math.max(3, r * 0.08); c.stroke();
      core(c, r * 0.85, e.hue, e.saturation);
    },
    function dart(c, r, e) { // 7 needle
      c.beginPath();
      c.moveTo(r * 1.6, 0);
      c.lineTo(-r * 0.85, r * 0.28);
      c.lineTo(-r * 0.5, 0);
      c.lineTo(-r * 0.85, -r * 0.28);
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.3);
      c.fillStyle = hsla(e.hue, e.saturation, 95, 0.9);
      c.fillRect(-r * 0.1, -r * 0.07, r * 0.85, r * 0.14);
    },
    function grower(c, r, e) { // 8 spiked star
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = i * TAU / 8, b = a + TAU / 16;
        const outer = i % 2 ? r * 0.85 : r * 1.35;
        if (i === 0) c.moveTo(Math.cos(a) * outer, Math.sin(a) * outer);
        else c.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        c.lineTo(Math.cos(b) * r * 0.52, Math.sin(b) * r * 0.52);
      }
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.22);
      core(c, r, e.hue, e.saturation);
    },
    function orbiter(c, r, e) { // 9 fat crescent
      c.beginPath();
      c.arc(0, 0, r * 1.05, 0.45, TAU - 0.45);
      c.arc(r * 0.22, 0, r * 0.58, TAU - 0.95, 0.95, true);
      c.closePath();
      paintBody(c, e.hue, e.saturation, e.lightness, 0.22);
      c.fillStyle = hsla(e.hue, e.saturation, 90, 1);
      c.beginPath(); c.arc(-r * 0.2, 0, r * 0.16, 0, TAU); c.fill();
    },
    function spawner(c, r, e) { // 10 carrier bays
      regular(c, r, 6, 0);
      paintBody(c, e.hue, e.saturation, e.lightness, 0.16);
      for (let i = 0; i < 3; i++) {
        const a = i * TAU / 3 + Math.PI / 6;
        c.fillStyle = hsla(e.hue, e.saturation, 14, 0.95);
        c.beginPath();
        c.arc(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.18, 0, TAU);
        c.fill();
        c.strokeStyle = hsla(e.hue, e.saturation, 84, 0.9);
        c.lineWidth = 1.6; c.stroke();
      }
      core(c, r * 0.7, e.hue, e.saturation);
    },
    function turret(c, r, e) { // 11 pentagon + long barrel
      regular(c, r * 0.78, 5, -Math.PI / 2);
      paintBody(c, e.hue, e.saturation, e.lightness, 0.25);
      c.fillStyle = hsla(e.hue, e.saturation, 16, 0.9);
      c.fillRect(r * 0.1, -r * 0.14, r * 1.15, r * 0.28);
      c.fillStyle = hsla(e.hue, e.saturation, 86, 0.95);
      c.fillRect(r * 1.0, -r * 0.08, r * 0.4, r * 0.16);
      core(c, r * 0.65, e.hue, e.saturation);
    },
    function speck(c, r, e) { // 12 tiny diamond
      regular(c, Math.max(r, 6), 4, Math.PI / 4);
      paintBody(c, e.hue, e.saturation, Math.max(e.lightness, 60), 0.7);
    }
  ];

  function satOr(e, fallback) { return e.saturation || fallback; }

  function facing(e) {
    if (e.type === 11 && $.hero) return Math.atan2($.hero.y - e.y, $.hero.x - e.x);
    if (e.type === 3 || e.type === 6 || e.type === 10) return ($.enemyOffsetMod || 0) * 0.012 + e.type;
    const speed = Math.hypot(e.vx, e.vy);
    if (speed > 0.04) return Math.atan2(e.vy, e.vx);
    return ($.enemyOffsetMod || 0) * 0.014 * (e.type % 2 ? 1 : -1) + e.type;
  }

  function drawHero(c, hero, opts) {
    const fired = hero.weapon && hero.weapon.fireFlag > 0;
    const hurt = hero.takingDamage;
    const moving = Math.abs(hero.vx) + Math.abs(hero.vy) > 0.55;
    const t = $.tick || 0;
    c.save();
    c.translate(hero.x, hero.y);
    if (opts && opts.scale) c.scale(opts.scale, opts.scale);
    c.rotate(hero.direction);
    c.shadowColor = hurt ? '#fa98a5' : '#d9fff3';
    c.shadowBlur = hurt ? 22 : 18;
    c.scale(1.45, 1.45);
    if (moving) {
      const flicker = 0.65 + 0.35 * Math.sin(t * 1.8);
      const flame = c.createLinearGradient(-28, 0, -10, 0);
      flame.addColorStop(0, 'rgba(80,140,255,0)');
      flame.addColorStop(0.6, 'rgba(136,175,239,' + (0.45 * flicker) + ')');
      flame.addColorStop(1, 'rgba(209,255,246,' + (0.85 * flicker) + ')');
      c.fillStyle = flame;
      c.beginPath();
      c.moveTo(-9, -4);
      c.lineTo(-22 - flicker * 8, 0);
      c.lineTo(-9, 4);
      c.closePath();
      c.fill();
    }
    c.fillStyle = hurt ? '#fa98a5' : '#c8ffe9';
    c.beginPath();
    c.moveTo(18, 0);
    c.lineTo(5, -9);
    c.lineTo(-10, -14);
    c.lineTo(-7, -4);
    c.lineTo(-16, 0);
    c.lineTo(-7, 4);
    c.lineTo(-10, 14);
    c.lineTo(5, 9);
    c.closePath();
    c.fill();
    c.strokeStyle = '#ffffff';
    c.lineWidth = 1.8;
    c.stroke();
    c.shadowBlur = 0;
    c.fillStyle = '#1a2d52';
    c.beginPath();
    c.moveTo(7, 0);
    c.lineTo(-5, -4);
    c.lineTo(-5, 4);
    c.closePath();
    c.fill();
    c.fillStyle = '#e9fff7';
    c.beginPath();
    c.moveTo(5, 0);
    c.lineTo(-2.6, -1.8);
    c.lineTo(-2.6, 1.8);
    c.closePath();
    c.fill();
    if (fired) {
      c.fillStyle = '#ffffff';
      c.shadowColor = '#a1ffe0';
      c.shadowBlur = 16;
      c.beginPath();
      c.moveTo(18, -3.2);
      c.lineTo(36, 0);
      c.lineTo(18, 3.2);
      c.closePath();
      c.fill();
      c.shadowBlur = 0;
    }
    if (opts && opts.powerGlow) {
      c.strokeStyle = opts.powerGlow;
      c.lineWidth = 1.2;
      c.globalAlpha = 0.7;
      c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.stroke();
      c.globalAlpha = 1;
    }
    c.restore();
  }

  function heroPowerGlow() {
    if (!$.powerupTimers) return null;
    if ($.powerupTimers[4] > 0) return 'hsla(0, 90%, 65%, 0.9)';
    if ($.powerupTimers[3] > 0) return 'hsla(200, 90%, 65%, 0.9)';
    if ($.powerupTimers[2] > 0) return 'hsla(100, 90%, 60%, 0.9)';
    if ($.powerupTimers[1] > 0) return 'hsla(200, 80%, 70%, 0.7)';
    return null;
  }

  function renderHero() {
    if (this.life <= 0) return;
    if (this.weapon && this.weapon.fireFlag > 0) this.weapon.fireFlag -= $.dt;
    drawHero($.ctxmg, this, { powerGlow: heroPowerGlow() });
  }

  function renderSpawnPing(e) {
    const c = $.ctxmg;
    if (!c || !$.cw) return;
    const left = -$.screen.x, top = -$.screen.y, right = left + $.cw, bottom = top + $.ch;
    const pad = 20;
    const dx = Math.max(0, left - e.x, e.x - right);
    const dy = Math.max(0, top - e.y, e.y - bottom);
    const dist = Math.hypot(dx, dy);
    const edge = 70;
    const off = !e.inView;
    const nearEdge = e.x < left + edge || e.x > right - edge || e.y < top + edge || e.y > bottom - edge;
    if (off && dist > 200) return;
    if (!off && !nearEdge) return;
    const px = Math.max(left + pad, Math.min(right - pad, e.x));
    const py = Math.max(top + pad, Math.min(bottom - pad, e.y));
    const ang = Math.atan2(e.y - py, e.x - px);
    const hue = threatHue(e);
    const pulse = 0.62 + 0.38 * Math.sin((($.tick || 0) * 0.42) + e.x * 0.02);
    const size = 16 + pulse * 7;
    c.save();
    c.translate(px, py);
    c.rotate(ang);
    c.shadowColor = hsla(hue, 100, 62, 1);
    c.shadowBlur = 20;
    c.beginPath();
    c.moveTo(size + 6, 0);
    c.lineTo(-size * 0.5, size * 0.82);
    c.lineTo(-size * 0.12, 0);
    c.lineTo(-size * 0.5, -size * 0.82);
    c.closePath();
    c.fillStyle = hsla(hue, 100, 58, 0.98);
    c.fill();
    c.strokeStyle = '#fff8f0';
    c.lineWidth = 2.6;
    c.stroke();
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(255,255,255,0.95)';
    c.beginPath();
    c.arc(size * 0.12, 0, 2.6 + pulse, 0, TAU);
    c.fill();
    c.restore();
  }

  function visualEnemy(e) {
    return { hue: threatHue(e), saturation: Math.min(100, (e.saturation || 80) + 10), lightness: Math.max(e.lightness || 50, 46) };
  }

  function renderEnemy() {
    renderSpawnPing(this);
    if (!this.inView) return;
    const c = $.ctxmg, r = this.radius;
    const vis = visualEnemy(this);
    c.save();
    c.translate(this.x, this.y);
    c.rotate(facing(this));
    const draw = drones[this.type] || drones[0];
    draw(c, r * 1.08, vis);
    c.restore();
    if ($.slow) {
      $.util.fillCircle(c, this.x, this.y, r, 'hsla(' + $.util.rand(160, 220) + ', 100%, 50%, 0.25)');
    }
    if (this.hitFlag > 0) {
      this.hitFlag -= $.dt;
      const flash = this.hitFlag / 10;
      c.save();
      c.globalAlpha = flash;
      c.translate(this.x, this.y);
      c.strokeStyle = hsla(this.hue, this.saturation, 90, 1);
      c.lineWidth = 2 + flash * 3;
      c.beginPath(); c.arc(0, 0, r + 3, 0, TAU); c.stroke();
      c.restore();
      $.util.fillCircle(c, this.x, this.y, r, hsla(this.hue, this.saturation, 80, flash * 0.55));
    }
    this.renderHealth();
  }

  function renderPowerup() {
    const c = $.ctxmg, x = this.x, y = this.y, w = this.width, h = this.height;
    const pulse = 0.5 + 0.5 * Math.sin(($.tick || 0) / 10 + this.type);
    c.save();
    c.shadowColor = hsla(this.hue, this.saturation, this.lightness, 0.55 + pulse * 0.35);
    c.shadowBlur = 14;
    c.fillStyle = '#07101f';
    roundRect(c, x - 1, y - 1, w + 2, h + 2, 5);
    c.fill();
    c.shadowBlur = 0;
    const bar = c.createLinearGradient(x, y, x, y + h);
    bar.addColorStop(0, hsla(this.hue, this.saturation, 22, 0.95));
    bar.addColorStop(1, '#0b1426');
    c.fillStyle = bar;
    roundRect(c, x, y, w, h, 4);
    c.fill();
    c.strokeStyle = hsla(this.hue, this.saturation, this.lightness, 0.85);
    c.lineWidth = 1.2;
    c.stroke();
    c.fillStyle = hsla(this.hue, this.saturation, 88, 0.16 + pulse * 0.1);
    roundRect(c, x, y, w, h / 2, 4);
    c.fill();
    c.beginPath();
    $.text({
      ctx: c,
      x: x + this.hpadding,
      y: y + this.vpadding,
      text: this.title,
      hspacing: 1,
      vspacing: 0,
      halign: 'top',
      valign: 'left',
      scale: 1,
      snap: 0,
      render: true
    });
    c.fillStyle = hsla(this.hue, this.saturation, Math.max(62, this.lightness), 1);
    c.fill();
    c.restore();
  }

  const originalBullet = $.Bullet.prototype.render;
  function renderBullet(i) {
    if (!this.inView) return;
    const c = $.ctxmg;
    c.save();
    c.shadowColor = this.strokeStyle || '#fff';
    c.shadowBlur = 14;
    originalBullet.call(this, i);
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(this.x, this.y, Math.max(2.4, (this.radius || 3) * 0.7), 0, TAU);
    c.fill();
    c.restore();
  }

  const originalExplosion = $.Explosion.prototype.render;
  function renderExplosion(i) {
    originalExplosion.call(this, i);
    if (!$.util.arcInRect(this.x, this.y, this.radius, -$.screen.x, -$.screen.y, $.cw, $.ch)) return;
    const t = Math.min(1, this.tick / this.tickMax);
    const c = $.ctxmg;
    const hue = threatHue(this);
    c.save();
    c.shadowColor = hsla(hue, 100, 70, 1);
    c.shadowBlur = 18;
    c.fillStyle = hsla(hue, 100, 88, (1 - t) * 0.85);
    c.beginPath();
    c.arc(this.x, this.y, this.radius * (0.18 + (1 - t) * 0.28), 0, TAU);
    c.fill();
    c.strokeStyle = '#fff8f0';
    c.lineWidth = 3.6;
    c.globalAlpha = 1 - t;
    c.beginPath();
    c.arc(this.x, this.y, this.radius * (0.5 + t * 1.35), 0, TAU);
    c.stroke();
    c.strokeStyle = hsla(hue, 100, 68, 1);
    c.lineWidth = 2;
    c.beginPath();
    c.arc(this.x, this.y, this.radius * (0.85 + t * 1.85), 0, TAU);
    c.stroke();
    c.restore();
  }

  function renderMinimap() {
    const m = $.minimap, c = $.ctxmg;
    c.save();
    c.fillStyle = 'rgba(7, 14, 32, 0.82)';
    c.strokeStyle = '#7adfc4';
    c.lineWidth = 1;
    roundRect(c, m.x, m.y, m.width, m.height, 3);
    c.fill();
    c.stroke();
    c.fillStyle = 'rgba(161, 255, 224, 0.08)';
    c.fillRect(
      Math.floor(m.x + -$.screen.x * m.scale),
      Math.floor(m.y + -$.screen.y * m.scale),
      Math.floor($.cw * m.scale),
      Math.floor($.ch * m.scale)
    );
    for (let i = 0; i < $.enemies.length; i++) {
      const enemy = $.enemies[i];
      const x = m.x + Math.floor(enemy.x * m.scale);
      const y = m.y + Math.floor(enemy.y * m.scale);
      if ($.util.pointInRect(x + 1, y + 1, m.x, m.y, m.width, m.height)) {
        c.fillStyle = 'hsl(' + enemy.hue + ', ' + enemy.saturation + '%, 58%)';
        c.fillRect(x, y, 2, 2);
      }
    }
    c.beginPath();
    for (let i = 0; i < $.bullets.length; i++) {
      const bullet = $.bullets[i];
      const x = m.x + Math.floor(bullet.x * m.scale);
      const y = m.y + Math.floor(bullet.y * m.scale);
      if ($.util.pointInRect(x, y, m.x, m.y, m.width, m.height)) c.rect(x, y, 1, 1);
    }
    c.fillStyle = '#fff';
    c.fill();
    const hx = m.x + Math.floor($.hero.x * m.scale);
    const hy = m.y + Math.floor($.hero.y * m.scale);
    c.fillStyle = '#a1ffe0';
    c.fillRect(hx - 1, hy - 1, 3, 3);
    c.restore();
  }

  function hitVignette() {
    if (!$.hero || !$.hero.takingDamage || $.hero.life <= 0) return;
    const c = $.ctxmg;
    const g = c.createRadialGradient($.cw / 2, $.ch / 2, $.ch * 0.25, $.cw / 2, $.ch / 2, $.cw * 0.62);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(200, 40, 70, 0.28)');
    c.fillStyle = g;
    c.fillRect(0, 0, $.cw, $.ch);
  }

  function radarSweep(c, cx, cy, radius, time) {
    const ang = time * 0.7;
    c.save();
    c.translate(cx, cy);
    c.rotate(ang);
    const g = c.createLinearGradient(0, 0, radius, 0);
    g.addColorStop(0, 'rgba(161,255,224,0.22)');
    g.addColorStop(1, 'rgba(161,255,224,0)');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, radius, -0.32, 0.02);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(161,255,224,0.45)';
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(radius, 0); c.stroke();
    c.restore();
  }

  function renderMenuScene() {
    if (!$.ctxmg || !$.cw) return;
    const c = $.ctxmg, t = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
    c.clearRect(0, 0, $.cw, $.ch);
    radarSweep(c, $.cw * 0.68, $.ch * 0.5, 260, t);
    const ship = {
      x: $.cw * 0.18 + Math.cos(t * 0.5) * 22,
      y: $.ch * 0.46 + Math.sin(t * 0.4) * 28,
      direction: -0.35 + Math.sin(t * 0.55) * 0.25,
      vx: 2, vy: 0.4,
      takingDamage: 0,
      weapon: { fireFlag: 0 }
    };
    const kinds = [0, 1, 2, 4, 7];
    for (let i = 0; i < 5; i++) {
      const drift = t * (0.18 + i * 0.04) + i * 1.7;
      const enemy = {
        type: kinds[i],
        hue: [180, 120, 330, 30, 300][i],
        saturation: 100,
        lightness: 50,
        vx: 1, vy: 0.2,
        radius: [14, 13, 16, 15, 12][i]
      };
      c.save();
      c.globalAlpha = 0.9;
      c.translate($.cw * 0.62 + Math.cos(drift) * (90 + i * 18), $.ch * 0.38 + Math.sin(drift * 1.2) * (50 + i * 10));
      c.rotate(drift + i);
      drones[enemy.type](c, enemy.radius, enemy);
      c.restore();
    }
    drawHero(c, ship, { scale: 1.7 });
  }

  const originalInterface = $.renderInterface;
  function renderMuzzle() {
    const m = $.muzzle;
    if (!m || m.tick <= 0) return;
    const c = $.ctxmg;
    const a = m.tick / 8;
    c.save();
    c.translate(m.x, m.y);
    c.rotate(m.dir);
    c.shadowColor = '#d9fff3';
    c.shadowBlur = 18;
    c.fillStyle = 'rgba(255,255,255,' + a + ')';
    c.beginPath();
    c.moveTo(0, -4 * a);
    c.lineTo(22 + a * 10, 0);
    c.lineTo(0, 4 * a);
    c.closePath();
    c.fill();
    c.restore();
    m.tick -= $.dt || 1;
  }

  function renderAnnounce() {
    const a = $.announce;
    if (!a || a.tick > a.tickMax) return;
    a.tick += $.dt || 1;
    const life = a.tick / a.tickMax;
    const alpha = life < 0.15 ? life / 0.15 : (life > 0.7 ? (1 - life) / 0.3 : 1);
    if (alpha <= 0) return;
    const c = $.ctxmg;
    const x = -$.screen.x + $.cw / 2;
    const y = -$.screen.y + $.ch * 0.18;
    c.save();
    c.globalAlpha = Math.max(0, Math.min(1, alpha));
    c.beginPath();
    $.text({
      ctx: c, x: x, y: y, text: String(a.text || ''),
      hspacing: 2, vspacing: 0, halign: 'center', valign: 'center',
      scale: 5, snap: 1, render: 1
    });
    c.fillStyle = hsla(a.hue || 160, 90, 85, 1);
    c.shadowColor = hsla(a.hue || 160, 100, 60, 1);
    c.shadowBlur = 16;
    c.fill();
    c.restore();
  }

  function renderInterface() {
    originalInterface();
    const c = $.ctxmg, t = ($.tick || 0) / 60;
    c.save();
    c.translate($.cw * 0.5, $.ch * 0.5);
    c.rotate(t * 0.7);
    c.strokeStyle = 'rgba(161,255,224,0.04)';
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(220, 0); c.stroke();
    c.restore();
    renderMuzzle();
    renderAnnounce();
    hitVignette();
  }

  function install() {
    $.Hero.prototype.render = renderHero;
    $.Enemy.prototype.render = renderEnemy;
    $.Powerup.prototype.render = renderPowerup;
    $.Bullet.prototype.render = renderBullet;
    $.Explosion.prototype.render = renderExplosion;
    $.renderMinimap = renderMinimap;
    $.renderInterface = renderInterface;
    const prevMenu = $.states.menu;
    $.states.menu = function () {
      if (prevMenu) prevMenu();
      renderMenuScene();
    };
    renderMenuScene();
    if ($.audio && $.audio.syncBed) $.audio.syncBed();
  }

  const prevInit = $.init;
  $.init = function () {
    prevInit.apply(this, arguments);
    install();
  };
})();
