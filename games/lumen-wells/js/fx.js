(function (global) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function makeTitleMark(el) {
    el.innerHTML = `
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="wellFill" cx="42%" cy="32%" r="70%">
            <stop offset="0%" stop-color="#fff7d2"/>
            <stop offset="38%" stop-color="#f0c35a"/>
            <stop offset="100%" stop-color="#1a1433"/>
          </radialGradient>
        </defs>
        <ellipse cx="80" cy="98" rx="54" ry="14" fill="rgba(155,140,255,0.18)"/>
        <circle cx="80" cy="86" r="36" fill="url(#wellFill)"/>
        <ellipse cx="80" cy="86" rx="58" ry="16" stroke="#9b8cff" stroke-width="2" opacity="0.85"/>
        <ellipse cx="80" cy="86" rx="44" ry="11" stroke="#6ec8ff" stroke-width="1.2" opacity="0.55"/>
        <path d="M80 22 L84 48 L80 44 L76 48 Z" fill="#fff1b0"/>
        <circle cx="80" cy="22" r="5" fill="#fff1b0"/>
        <circle cx="48" cy="40" r="2.4" fill="#9b8cff"/>
        <circle cx="118" cy="48" r="2" fill="#7ee0c7"/>
        <circle cx="30" cy="72" r="1.6" fill="#6ec8ff"/>
        <circle cx="132" cy="78" r="1.8" fill="#f0c35a"/>
      </svg>`;
  }

  const ICONS = {
    spark: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 3l2.2 8.2L26 16l-7.8 4.8L16 29l-2.2-8.2L6 16l7.8-4.8L16 3z" fill="#f0c35a"/><circle cx="16" cy="16" r="2.4" fill="#fff6c8"/></svg>`,
    coil: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 6c5.5 0 10 3.2 10 8s-4.5 8-10 8-10-3.2-10-8" stroke="#7ee0c7" stroke-width="2.2" fill="none"/><path d="M16 10c3.3 0 6 1.8 6 4.5S19.3 19 16 19s-6-1.8-6-4.5" stroke="#bff7e8" stroke-width="2" fill="none"/><circle cx="16" cy="14.5" r="1.8" fill="#7ee0c7"/></svg>`,
    prism: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 4l11 22H5L16 4z" fill="#2a2050" stroke="#9b8cff" stroke-width="1.6"/><path d="M16 4v22" stroke="#c7bfff" stroke-width="1.2"/><path d="M9 26l16-8" stroke="#6ec8ff" stroke-width="1"/><path d="M9 26l16 2" stroke="#ff7a6e" stroke-width="1"/></svg>`,
    halo: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="5" fill="#f4c9a3"/><circle cx="16" cy="16" r="9" stroke="#f4c9a3" stroke-width="1.6" opacity="0.9"/><circle cx="16" cy="16" r="13" stroke="#ffe2c2" stroke-width="1.2" opacity="0.55"/></svg>`,
    nova: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 3l2 9 9 2-9 2-2 9-2-9-9-2 9-2 2-9z" fill="#ff7a6e"/><path d="M7 7l4 5M25 7l-4 5M7 25l4-5M25 25l-4-5" stroke="#ffd0c8" stroke-width="1.4"/></svg>`,
    aether: `<svg viewBox="0 0 32 32" fill="none"><path d="M6 16c3-7 7-7 10 0s7 7 10 0" stroke="#6ec8ff" stroke-width="1.8" fill="none"/><path d="M6 20c3-7 7-7 10 0s7 7 10 0" stroke="#b8e6ff" stroke-width="1.3" fill="none" opacity="0.7"/><circle cx="16" cy="16" r="2.5" fill="#6ec8ff"/></svg>`,
    quasar: `<svg viewBox="0 0 32 32" fill="none"><ellipse cx="16" cy="16" rx="11" ry="4.2" stroke="#e07aff" stroke-width="1.6"/><rect x="14.4" y="4" width="3.2" height="24" rx="1.4" fill="#e07aff"/><circle cx="16" cy="16" r="3.1" fill="#ffd4ff"/></svg>`,
    zenith: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 5l4 8 9 1.2-6.8 5.8 2 8.5L16 24l-8.2 4.5 2-8.5L3 14.2 12 13 16 5z" fill="#fff1b0"/><circle cx="16" cy="15" r="2" fill="#7a5a10"/></svg>`,
    pulse: `<svg viewBox="0 0 32 32" fill="none"><path d="M3 16h6l3-8 5 16 3-8h9" stroke="#7ee0c7" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    ascent: `<svg viewBox="0 0 32 32" fill="none"><path d="M8 24l8-8 8 8" stroke="#f0c35a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M10 17l6-6 6 6" stroke="#ffe7a3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="16" cy="7" r="2.1" fill="#fff1b0"/></svg>`,
    constellation: `<svg viewBox="0 0 32 32" fill="none"><circle cx="8" cy="20" r="2" fill="#9b8cff"/><circle cx="16" cy="8" r="2.2" fill="#c7bfff"/><circle cx="25" cy="18" r="2" fill="#9b8cff"/><circle cx="14" cy="24" r="1.5" fill="#6ec8ff"/><path d="M8 20L16 8l9 10-11 6" stroke="#9b8cff" stroke-width="1.3" opacity="0.85"/></svg>`,
    offering: `<svg viewBox="0 0 32 32" fill="none"><path d="M8 14c0-5 8-10 8-10s8 5 8 10-3.6 8-8 8-8-3-8-8z" fill="#e07aff" opacity="0.9"/><path d="M16 22v6M12 28h8" stroke="#ffd4ff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    dawn: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="18" r="7" fill="#f0c35a"/><path d="M16 4v5M5 18h5M25 18h2M8 8l3 3M24 8l-3 3" stroke="#fff1b0" stroke-width="1.6" stroke-linecap="round"/><path d="M4 27h24" stroke="#f4c9a3" stroke-width="2" stroke-linecap="round"/></svg>`,
  };

  function icon(name) {
    return ICONS[name] || ICONS.spark;
  }

  function particles(canvas) {
    const ctx = canvas.getContext("2d");
    const dots = [];
    let w = 0, h = 0, raf = 0, t = 0;

    function resize() {
      w = canvas.width = window.innerWidth * devicePixelRatio;
      h = canvas.height = window.innerHeight * devicePixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    }
    function seed() {
      const n = reduced ? 18 : 70;
      dots.length = 0;
      for (let i = 0; i < n; i++) {
        dots.push({
          x: Math.random(),
          y: Math.random(),
          r: (Math.random() * 1.8 + 0.4) * devicePixelRatio,
          s: Math.random() * 0.12 + 0.03,
          a: Math.random() * 0.5 + 0.15,
          hue: Math.random() < 0.5 ? "255, 230, 160" : (Math.random() < 0.5 ? "170, 160, 255" : "140, 220, 255"),
          ph: Math.random() * Math.PI * 2,
        });
      }
    }
    function frame(now) {
      t = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      // soft nebula orbs
      if (!reduced) {
        const orbs = [
          { x: 0.7 + Math.sin(t * 0.15) * 0.05, y: 0.15, c: "120, 90, 255", r: 0.38 },
          { x: 0.2, y: 0.75 + Math.cos(t * 0.12) * 0.04, c: "240, 170, 60", r: 0.32 },
          { x: 0.5, y: 0.5, c: "80, 140, 220", r: 0.22 },
        ];
        orbs.forEach((o) => {
          const g = ctx.createRadialGradient(o.x * w, o.y * h, 0, o.x * w, o.y * h, o.r * w);
          g.addColorStop(0, `rgba(${o.c}, 0.16)`);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        });
      }
      dots.forEach((d) => {
        const y = (d.y + t * d.s * 0.08) % 1;
        const x = d.x + Math.sin(t * 0.4 + d.ph) * 0.02;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${d.hue}, ${d.a})`;
        ctx.arc(x * w, y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    }

    resize();
    seed();
    window.addEventListener("resize", () => { resize(); });
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }

  function sparks(layer, x, y, color, n = 14) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "spark";
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const dist = 40 + Math.random() * 70;
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.background = color;
      el.style.color = color;
      el.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      el.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      layer.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }
  }

  function veil(layer, color) {
    const el = document.createElement("div");
    el.className = "flash-veil";
    el.style.setProperty("--veil", color);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  global.LWFx = { makeTitleMark, icon, particles, sparks, veil, reduced };
})(window);
