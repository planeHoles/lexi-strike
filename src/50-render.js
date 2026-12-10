    // ───── Renderer ─────
    const DISPLAY = 'Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Roboto Condensed", "Arial Narrow", "Segoe UI", sans-serif';
    let cv = null;
    let ctx = null;
    let bloomA = null;
    let bloomB = null;
    let neb = null;
    let vig = null;
    let rvig = null;
    let fvig = null;
    let glow = null;
    let glowA = null;
    let glowR = null;
    let scan = null;
    let scanPat = null;
    function makeCanvas(w, h) {
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w));
      c.height = Math.max(1, Math.round(h));
      return c;
    }
    function mulberry32(a) {
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function rr(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.lineTo(x + w - r, y);
      c.quadraticCurveTo(x + w, y, x + w, y + r);
      c.lineTo(x + w, y + h - r);
      c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r);
      c.lineTo(x, y + r);
      c.quadraticCurveTo(x, y, x + r, y);
      c.closePath();
    }
    function attach(canvas) {
      cv = canvas;
      ctx = canvas.getContext('2d', { alpha: false });
      const sprite = (c2, mid) => {
        const s = makeCanvas(48, 48);
        const g = s.getContext('2d');
        const gg = g.createRadialGradient(24, 24, 0, 24, 24, 24);
        gg.addColorStop(0, `rgba(${c2},1)`);
        gg.addColorStop(0.25, `rgba(${c2},${mid})`);
        gg.addColorStop(1, `rgba(${c2},0)`);
        g.fillStyle = gg;
        g.fillRect(0, 0, 48, 48);
        return s;
      };
      glow = sprite('255,255,255', 0.45);
      glowA = sprite('255,176,32', 0.5);
      glowR = sprite('255,61,110', 0.55);
    }
    function resize(w, h, dpr) {
      G.W = w;
      G.H = h;
      G.dpr = dpr;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      geoUpdate();
      buildBackdrop();
    }
    function edgeVignette(color, inner, outer) {
      const c = makeCanvas(G.W / 4, G.H / 4);
      const x = c.getContext('2d');
      const g = x.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * inner, c.width / 2, c.height / 2, Math.hypot(c.width, c.height) * outer);
      g.addColorStop(0, color + ',0)');
      g.addColorStop(1, color + ',0.95)');
      x.fillStyle = g;
      x.fillRect(0, 0, c.width, c.height);
      return c;
    }
    function buildBackdrop() {
      const { W, H } = G;
      const r = mulberry32(20261109);
      bloomA = makeCanvas(W / 4, H / 4);
      bloomB = makeCanvas(W / 9, H / 9);
      // Nebula: big soft clouds plus small bright knots, tiled vertically so the scroll never seams.
      neb = makeCanvas(W / 2, H * 0.8);
      const n = neb.getContext('2d');
      n.fillStyle = '#000';
      n.fillRect(0, 0, neb.width, neb.height);
      const cols = ['61,242,255', '70,96,255', '128,84,255', '28,74,220', '255,61,110'];
      const blob = (x, y, rad, c, a) => {
        for (const oy of [-neb.height, 0, neb.height]) {
          const g = n.createRadialGradient(x, y + oy, 0, x, y + oy, rad);
          g.addColorStop(0, `rgba(${c},${a})`);
          g.addColorStop(0.5, `rgba(${c},${a * 0.42})`);
          g.addColorStop(1, `rgba(${c},0)`);
          n.fillStyle = g;
          n.fillRect(x - rad, y + oy - rad, rad * 2, rad * 2);
        }
      };
      for (let i = 0; i < 16; i++) blob(r() * neb.width, r() * neb.height, 70 + r() * 130, cols[Math.floor(r() * 4)], 0.1 + r() * 0.1);
      for (let i = 0; i < 14; i++) {
        const x = r() * neb.width;
        const y = r() * neb.height;
        blob(x, y, 16 + r() * 34, cols[Math.floor(r() * cols.length)], 0.16 + r() * 0.14);
        blob(x + (r() - 0.5) * 30, y + (r() - 0.5) * 30, 8 + r() * 12, '255,255,255', 0.1);
      }
      vig = makeCanvas(W / 2, H / 2);
      const v = vig.getContext('2d');
      const vg = v.createRadialGradient(vig.width / 2, vig.height * 0.52, Math.min(vig.width, vig.height) * 0.3, vig.width / 2, vig.height * 0.52, Math.hypot(vig.width, vig.height) * 0.6);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.7)');
      v.fillStyle = vg;
      v.fillRect(0, 0, vig.width, vig.height);
      rvig = edgeVignette('rgba(255,40,80', 0.34, 0.5);
      fvig = edgeVignette('rgba(190,240,255', 0.3, 0.6);
      scan = makeCanvas(1, 3);
      const sc = scan.getContext('2d');
      sc.fillStyle = 'rgba(0,0,0,0.13)';
      sc.fillRect(0, 0, 1, 1);
      scanPat = ctx.createPattern(scan, 'repeat');
      // Stars: three parallax layers, a diagonal Milky Way band, and a few glinting beacons.
      G.stars = [];
      const count = Math.round((W * H) / 2300);
      for (let i = 0; i < count; i++) {
        const z = r();
        const layer = z < 0.58 ? 0 : z < 0.9 ? 1 : 2;
        const tint = r();
        G.stars.push({
          x: r() * W, y: r() * (H + 24), l: layer, s: layer === 0 ? 0.8 : layer === 1 ? 1.25 : 1.8,
          a: layer === 0 ? 0.4 + r() * 0.35 : layer === 1 ? 0.6 + r() * 0.35 : 0.85 + r() * 0.15,
          sp: 0.6 + r() * 2.2, ph: r() * 6.28, c: tint < 0.18 ? '#ffd9a0' : tint < 0.42 ? '#a8e4ff' : '#ffffff',
          glint: layer === 2 && r() < 0.3,
        });
      }
      for (let i = 0; i < 240; i++) {
        const x = r() * W;
        const y = (0.12 + 0.52 * (x / W)) * H + (r() + r() + r() - 1.5) * H * 0.09;
        G.stars.push({ x, y: ((y % (H + 24)) + H + 24) % (H + 24), l: 0, s: 0.7, a: 0.22 + r() * 0.4, sp: 0.8 + r() * 1.6, ph: r() * 6.28, c: r() < 0.3 ? '#bfe6ff' : '#ffffff', glint: false });
      }
      G.dust = [];
      for (let i = 0; i < 46; i++) G.dust.push({ x: r() * W, y: r() * (H + 40), v: 140 + r() * 240, a: 0.1 + r() * 0.24, len: 0.03 + r() * 0.03 });
      // City lights: clusters on the night side.
      G.cities = [];
      G.cityGlow = [];
      for (let i = 0; i < 24; i++) {
        const th = (r() - 0.5) * 1.3;
        const d = 8 + r() * (G.geo.rise - 12);
        const n2 = 6 + Math.floor(r() * 11);
        const warm = r() < 0.8;
        G.cityGlow.push({ th, d, a: 0.16 + r() * 0.2 });
        for (let j = 0; j < n2; j++) {
          G.cities.push({
            th: th + (r() + r() - 1) * 0.022, d: clamp(d + (r() + r() - 1) * 12, 5, G.geo.rise - 4), s: r() < 0.16 ? 2 : 1,
            a: 0.45 + r() * 0.55, sp: 0.8 + r() * 3, ph: r() * 6.28, warm: r() < 0.25 ? false : warm,
          });
        }
      }
    }

    function planetCy() { return G.geo.cy + (1 - ease(G.fx.intro)) * 150; }
    function limbAt(x, cy) {
      const g = G.geo;
      const dx = x - g.cx;
      return cy - Math.sqrt(Math.max(0, g.R * g.R - dx * dx));
    }
    function drawSpace(c, t) {
      const { W, H } = G;
      const g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#02030a');
      g.addColorStop(0.45, '#040a1d');
      g.addColorStop(0.82, '#061234');
      g.addColorStop(1, '#0a1c4c');
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      if (neb) {
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.9;
        const nh = H * 1.6;
        const off = (G.scroll[0] * 0.5) % nh;
        c.drawImage(neb, 0, off - nh, W, nh);
        c.drawImage(neb, 0, off, W, nh);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
      }
      const streak = (1 - ease(G.fx.intro)) * 46;
      for (const s of G.stars) {
        const y = (s.y + G.scroll[s.l]) % (H + 24) - 12;
        const tw = 0.6 + 0.4 * Math.sin(t * s.sp + s.ph);
        c.globalAlpha = s.a * tw;
        c.fillStyle = s.c;
        if (streak > 2 && s.l > 0) c.fillRect(s.x, y - streak * s.l * 0.5, s.s, s.s + streak * s.l * 0.5);
        else c.fillRect(s.x, y, s.s, s.s);
        if (s.glint) {
          c.globalCompositeOperation = 'lighter';
          c.globalAlpha = s.a * tw * 0.55;
          c.drawImage(glow, s.x - 7, y - 7, 14, 14);
          c.fillStyle = '#ffffff';
          c.globalAlpha = s.a * tw * 0.7;
          c.fillRect(s.x - 5, y + 0.4, 11, 0.8);
          c.fillRect(s.x + 0.4, y - 5, 0.8, 11);
          c.globalCompositeOperation = 'source-over';
        }
      }
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = '#a8ecff';
      for (const d of G.dust) {
        const y = (d.y + G.scroll[2] * (d.v / 32)) % (H + 40) - 20;
        c.globalAlpha = d.a;
        c.fillRect(d.x, y, 1, d.len * d.v * (1 + streak * 0.06));
      }
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
      // A ringed moon, lit from the sunrise below: above the logo on the title, low over the limb in play.
      const play = G.mode !== 'title' && G.mode !== 'notebook';
      const m0 = G.moon || (G.moon = { x: 0, y: 0, s: 0, a: 0, k: play ? 1 : 0 });
      const mk = 0.05;
      const baseR = clamp(W * 0.105, 30, 72);
      // Keep the tilted ring 26px clear of the right edge: the anchor is derived from the ring's own extent.
      const ringX = (sc) => baseR * sc * 2.5;
      const target = (isPlay) => {
        const sc = isPlay ? 0.85 : 0.7;
        const y = isPlay ? H * 0.66 : Math.min(112, H * 0.13);
        return { x: Math.min(W * 0.86, W - 26 - ringX(sc)), y, s: sc, a: isPlay ? 1 : 0.9 };
      };
      // One 500ms eased move when the mode changes, so the moon never drifts under the player's eyes.
      m0.k += ((play ? 1 : 0) - m0.k) * Math.min(1, mk * 2.6);
      if (!m0.init) { const t0 = target(play); m0.x = t0.x; m0.y = t0.y; m0.s = t0.s; m0.a = t0.a; m0.init = true; }
      const tFrom = target(false);
      const tTo = target(true);
      const kk = m0.k * m0.k * (3 - 2 * m0.k);
      const tx0 = tFrom.x + (tTo.x - tFrom.x) * kk;
      const ty0 = tFrom.y + (tTo.y - tFrom.y) * kk;
      m0.x += (tx0 - m0.x) * mk;
      m0.y += (ty0 - m0.y) * mk;
      m0.s += ((tFrom.s + (tTo.s - tFrom.s) * kk) - m0.s) * mk;
      m0.a += ((tFrom.a + (tTo.a - tFrom.a) * kk) - m0.a) * mk;
      const mr = clamp(W * 0.105, 30, 72) * m0.s;
      const mx = m0.x + Math.sin(t * 0.05) * 4;
      const my = m0.y + Math.cos(t * 0.04) * 3;
      c.save();
      c.globalAlpha = m0.a;
      c.translate(mx, my);
      c.rotate(-0.3);
      c.strokeStyle = 'rgba(150,215,255,0.22)';
      c.lineWidth = mr * 0.17;
      c.beginPath();
      c.ellipse(0, 0, mr * 2.05, mr * 0.5, 0, Math.PI, 6.283);
      c.stroke();
      c.restore();
      const mg = c.createRadialGradient(mx - mr * 0.5, my + mr * 0.55, mr * 0.1, mx, my, mr * 1.05);
      mg.addColorStop(0, '#31568c');
      mg.addColorStop(0.45, '#101f40');
      mg.addColorStop(1, '#050912');
      c.fillStyle = mg;
      c.beginPath();
      c.arc(mx, my, mr, 0, 6.283);
      c.fill();
      c.save();
      c.translate(mx, my);
      c.rotate(-0.3);
      c.strokeStyle = 'rgba(175,228,255,0.5)';
      c.lineWidth = mr * 0.17;
      c.beginPath();
      c.ellipse(0, 0, mr * 2.05, mr * 0.5, 0, 0, Math.PI);
      c.stroke();
      c.strokeStyle = 'rgba(175,228,255,0.2)';
      c.lineWidth = mr * 0.05;
      c.beginPath();
      c.ellipse(0, 0, mr * 2.5, mr * 0.62, 0, 0, Math.PI);
      c.stroke();
      c.restore();
      // Sunrise behind the limb.
      const cy = planetCy();
      const sx = W * 0.27;
      const sy = limbAt(sx, cy);
      c.globalCompositeOperation = 'lighter';
      const sg = c.createRadialGradient(sx, sy, 0, sx, sy, 280);
      sg.addColorStop(0, 'rgba(215,251,255,0.9)');
      sg.addColorStop(0.05, 'rgba(150,238,255,0.55)');
      sg.addColorStop(0.22, 'rgba(61,160,255,0.2)');
      sg.addColorStop(1, 'rgba(30,80,255,0)');
      c.fillStyle = sg;
      c.fillRect(sx - 280, sy - 280, 560, 560);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(sx, sy, 12, 0, 6.283);
      c.fill();
      c.globalCompositeOperation = 'source-over';
      // Shooting stars.
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      for (const sh of G.shots) {
        const k = sh.life / sh.max;
        const a = Math.sin(k * Math.PI);
        const len = 0.11;
        const g2 = c.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * len, sh.y - sh.vy * len);
        g2.addColorStop(0, `rgba(220,250,255,${0.9 * a})`);
        g2.addColorStop(1, 'rgba(61,242,255,0)');
        c.strokeStyle = g2;
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(sh.x, sh.y);
        c.lineTo(sh.x - sh.vx * len, sh.y - sh.vy * len);
        c.stroke();
      }
      c.restore();
    }

    function drawPlanet(c, t) {
      const g = G.geo;
      const cx = g.cx;
      const cy = planetCy();
      const R = g.R;
      const halo = c.createRadialGradient(cx, cy, R - 4, cx, cy, R + 120);
      halo.addColorStop(0, 'rgba(61,242,255,0)');
      halo.addColorStop(0.035, 'rgba(120,240,255,0.62)');
      halo.addColorStop(0.1, 'rgba(61,200,255,0.34)');
      halo.addColorStop(0.34, 'rgba(40,120,255,0.15)');
      halo.addColorStop(1, 'rgba(20,60,200,0)');
      c.fillStyle = halo;
      c.beginPath();
      c.arc(cx, cy, R + 120, 0, 6.283);
      c.fill();
      const body = c.createLinearGradient(0, cy - R, 0, G.H);
      body.addColorStop(0, '#0a1a3a');
      body.addColorStop(0.3, '#050d20');
      body.addColorStop(1, '#02040a');
      c.fillStyle = body;
      c.beginPath();
      c.arc(cx, cy, R, 0, 6.283);
      c.fill();
      c.save();
      c.beginPath();
      c.arc(cx, cy, R, 0, 6.283);
      c.clip();
      c.strokeStyle = 'rgba(61,242,255,0.09)';
      c.lineWidth = 1;
      for (let d = 22; d < g.rise + 60; d += 22) {
        c.beginPath();
        c.arc(cx, cy, R - d, Math.PI * 1.2, Math.PI * 1.8);
        c.stroke();
      }
      c.globalCompositeOperation = 'lighter';
      for (const cg of G.cityGlow) {
        const th = cg.th + t * 0.0045;
        const rr2 = R - cg.d;
        const x = cx + rr2 * Math.sin(th);
        const y = cy - rr2 * Math.cos(th);
        if (y > G.H + 20) continue;
        c.globalAlpha = cg.a * (0.75 + 0.25 * Math.sin(t * 0.9 + cg.th * 40));
        c.drawImage(glowA, x - 18, y - 18, 36, 36);
      }
      c.globalCompositeOperation = 'source-over';
      for (const ct of G.cities) {
        const th = ct.th + t * 0.0045;
        const rr2 = R - ct.d;
        const x = cx + rr2 * Math.sin(th);
        const y = cy - rr2 * Math.cos(th);
        if (y > G.H + 2) continue;
        c.globalAlpha = ct.a * (0.5 + 0.5 * Math.sin(t * ct.sp + ct.ph));
        c.fillStyle = ct.warm ? '#ffb020' : '#bfe9ff';
        c.fillRect(x, y, ct.s, ct.s);
      }
      c.restore();
      c.globalAlpha = 1;
      c.lineCap = 'round';
      c.strokeStyle = 'rgba(61,242,255,0.36)';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(cx, cy, R + 2.5, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      c.strokeStyle = 'rgba(200,253,255,0.97)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(cx, cy, R, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      c.strokeStyle = 'rgba(61,242,255,0.1)';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(cx, cy, R + 15, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      // The sun's streak and rays, in front of the limb.
      const sx = G.W * 0.27;
      const sy = limbAt(sx, cy);
      c.globalCompositeOperation = 'lighter';
      const st = c.createLinearGradient(sx - 340, 0, sx + 340, 0);
      st.addColorStop(0, 'rgba(160,240,255,0)');
      st.addColorStop(0.5, 'rgba(225,253,255,0.95)');
      st.addColorStop(1, 'rgba(160,240,255,0)');
      c.fillStyle = st;
      c.beginPath();
      c.ellipse(sx, sy, 340, 2.2, 0, 0, 6.283);
      c.fill();
      c.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + (i - 3) * 0.27 + Math.sin(t * 0.3 + i) * 0.035;
        const len = 120 + 70 * Math.sin(t * 0.6 + i * 1.7);
        const rg = c.createLinearGradient(sx, sy, sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        rg.addColorStop(0, 'rgba(190,245,255,0.2)');
        rg.addColorStop(1, 'rgba(190,245,255,0)');
        c.strokeStyle = rg;
        c.lineWidth = 9 + (i % 3) * 7;
        c.beginPath();
        c.moveTo(sx, sy);
        c.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        c.stroke();
      }
      const core = c.createRadialGradient(sx, sy, 0, sx, sy, 46);
      core.addColorStop(0, 'rgba(255,255,255,0.95)');
      core.addColorStop(0.3, 'rgba(190,248,255,0.5)');
      core.addColorStop(1, 'rgba(120,220,255,0)');
      c.fillStyle = core;
      c.beginPath();
      c.arc(sx, sy, 46, 0, 6.283);
      c.fill();
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
    }

    function frontY() {
      let y = -1e9;
      for (const e of G.enemies) if (!e.dead && e.y + e.h / 2 > y) y = e.y + e.h / 2;
      return y;
    }
    function drawLane(c, t) {
      if (G.mode === 'title' || G.mode === 'notebook') return;
      const g = G.geo;
      const cy = planetCy();
      const danger = G.q && !G.q.resolved ? clamp(1 - (limbY(g.cx) - 8 - frontY()) / 220, 0, 1) : 0;
      c.save();
      c.setLineDash([5, 9]);
      c.lineDashOffset = -t * 14;
      c.strokeStyle = `rgba(255,61,110,${0.28 + danger * 0.6})`;
      c.lineWidth = 1 + danger;
      c.beginPath();
      c.arc(g.cx, cy, g.R + 9, Math.PI * 1.2, Math.PI * 1.8);
      c.stroke();
      c.restore();
    }

    // Top-down quadcopter: a pod, four arms and four rotor discs. Wider for phrases, widest for sentences.
    function drawDrone(c, x, y, e, col, t) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 5 + e.ph);
      const w = e.type === 'sentence' ? 1.5 : e.type === 'phrase' ? 1.18 : 1;
      const ga = c.globalAlpha;
      c.save();
      c.translate(x, y);
      c.scale(w, 1);
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = ga * 0.4;
      c.drawImage(glow, -18, -10, 36, 20);
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = ga;
      c.lineWidth = 1.1;
      c.strokeStyle = col;
      c.fillStyle = 'rgba(5,11,24,0.95)';
      c.beginPath();
      for (const [ax, ay] of [[-11, -5.2], [11, -5.2], [-11, 5.2], [11, 5.2]]) { c.moveTo(0, 0); c.lineTo(ax, ay); }
      c.stroke();
      for (const [ax, ay] of [[-11, -5.2], [11, -5.2], [-11, 5.2], [11, 5.2]]) {
        c.beginPath();
        c.ellipse(ax, ay, 5.8, 2.3, 0, 0, 6.283);
        c.fill();
        c.stroke();
      }
      c.beginPath();
      c.ellipse(0, 0, 6.6, 4.3, 0, 0, 6.283);
      c.fill();
      c.stroke();
      c.globalAlpha = ga * pulse;
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(0, 0, 1.7, 0, 6.283);
      c.fill();
      c.restore();
    }
    // Target frame: corner brackets with side ticks, always outside the plate so it never covers a letter.
    function drawFrame(c, x, y, e, col) {
      const o = 8;
      const L = 12;
      const x0 = x - e.w / 2 - o;
      const x1 = x + e.w / 2 + o;
      const y0 = y - e.h / 2 - o;
      const y1 = y + e.h / 2 + o;
      c.save();
      c.strokeStyle = col;
      c.lineWidth = 2;
      c.lineCap = 'square';
      c.beginPath();
      c.moveTo(x0, y0 + L); c.lineTo(x0, y0); c.lineTo(x0 + L, y0);
      c.moveTo(x1 - L, y0); c.lineTo(x1, y0); c.lineTo(x1, y0 + L);
      c.moveTo(x1, y1 - L); c.lineTo(x1, y1); c.lineTo(x1 - L, y1);
      c.moveTo(x0 + L, y1); c.lineTo(x0, y1); c.lineTo(x0, y1 - L);
      c.moveTo(x, y0 - 4); c.lineTo(x, y0);
      c.moveTo(x, y1); c.lineTo(x, y1 + 4);
      c.moveTo(x0 - 4, y); c.lineTo(x0, y);
      c.moveTo(x1, y); c.lineTo(x1 + 4, y);
      c.stroke();
      c.restore();
    }

    function drawEnemy(c, e, t) {
      if (e.a <= 0) return;
      const hov = G.hover === e;
      const locked = G.lock && G.lock.e === e;
      const frozen = G.power.frozen > 0;
      const col = e.reveal ? MINT : frozen ? '#c8f6ff' : TYPE_COLOR[e.type];
      const k = e.a;
      const x = e.x + (e.kick ? Math.sin(t * 70) * e.kick * 5 : 0);
      const y = e.y;
      const x0 = x - e.w / 2;
      const y0 = y - e.h / 2;
      c.save();
      c.globalAlpha = k;
      if (k < 1) {
        c.translate(x, y);
        c.scale(1 + (1 - k) * 0.55, 1);
        c.translate(-x, -y);
      }
      c.globalAlpha = k;
      if (!e.reveal) {
        drawDrone(c, x, y0 - 18, e, col, t);
        c.strokeStyle = col;
        c.globalAlpha = k * 0.5;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x, y0 - 9);
        c.lineTo(x, y0);
        c.stroke();
      }
      c.globalAlpha = k;
      const pg = c.createLinearGradient(0, y0, 0, y0 + e.h);
      if (frozen) { pg.addColorStop(0, 'rgba(84,150,210,0.62)'); pg.addColorStop(1, 'rgba(22,52,100,0.7)'); }
      else { pg.addColorStop(0, 'rgba(20,36,68,0.94)'); pg.addColorStop(1, 'rgba(4,9,20,0.94)'); }
      c.fillStyle = pg;
      rr(c, x0, y0, e.w, e.h, 7);
      c.fill();
      c.strokeStyle = col;
      c.globalAlpha = k * (hov || locked || e.reveal ? 1 : 0.78);
      c.lineWidth = e.reveal ? 2 : hov || locked ? 1.7 : 1.15;
      rr(c, x0 + 0.5, y0 + 0.5, e.w - 1, e.h - 1, 7);
      c.stroke();
      c.globalAlpha = k * 0.9;
      c.fillStyle = col;
      rr(c, x0 + 6, y0 + 7, 2.5, e.h - 14, 1.2);
      c.fill();
      c.globalAlpha = k;
      const size = parseFloat((e.font.match(/(\d+)px/) || [0, 15])[1]);
      const lh = size + 4;
      c.font = e.font;
      c.textBaseline = 'middle';
      const n = locked ? G.lock.n : -1;
      const tx = x + 3;
      e.lines.forEach((ln, li) => {
        const ty = y + (li - (e.lines.length - 1) / 2) * lh + 0.5;
        if (n < 0) {
          c.textAlign = 'center';
          c.fillStyle = hov ? '#ffffff' : '#e9f6ff';
          c.fillText(ln, tx, ty);
          return;
        }
        const tw = c.measureText(ln).width;
        let cx = tx - tw / 2;
        c.textAlign = 'left';
        for (let ci = 0; ci < ln.length; ci++) {
          const ch = ln[ci];
          const w = c.measureText(ch).width;
          let ki = -1;
          if (/[a-z0-9]/i.test(ch)) for (let j = 0; j < e.keyPos.length; j++) if (e.keyPos[j][0] === li && e.keyPos[j][1] === ci) { ki = j; break; }
          if (ki >= 0 && ki < n) c.fillStyle = MINT;
          else if (ki === n) { c.fillStyle = '#ffffff'; c.fillRect(cx, ty + size * 0.44, Math.max(2, w), 2); }
          else c.fillStyle = 'rgba(233,246,255,0.62)';
          c.fillText(ch, cx, ty);
          cx += w;
        }
      });
      if (k < 1) {
        c.globalAlpha = (1 - k) * 0.9;
        c.fillStyle = '#ffffff';
        c.fillRect(x - e.w / 2, y - 0.75, e.w, 1.5);
      }
      c.restore();
      if (locked) drawFrame(c, x, y, e, MINT);
      else if (hov && !G.lock) drawFrame(c, x, y, e, TYPE_COLOR[e.type]);
      if (e.reveal) {
        const label = tr('answer');
        c.save();
        c.font = `700 10px ${DISPLAY}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        const tw = c.measureText(label).width + 12;
        const tx = x - tw / 2;
        const ty = y0 - 22;
        c.fillStyle = MINT;
        rr(c, tx, ty, tw, 15, 3);
        c.fill();
        c.fillStyle = '#04130c';
        c.fillText(label, x, ty + 8);
        c.restore();
      }
    }

    function drawAim(c, t) {
      if (G.mode !== 'playing' || !G.ptr.inside) return;
      const s = G.ship;
      if (s.show <= 0) return;
      const x = s.x;
      const y = s.y;
      c.save();
      c.setLineDash([3, 7]);
      c.lineDashOffset = -t * 46;
      c.strokeStyle = G.hover ? 'rgba(255,255,255,0.6)' : 'rgba(61,242,255,0.34)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x + Math.sin(s.ang) * 40, y - Math.cos(s.ang) * 40);
      c.lineTo(G.ptr.x, G.ptr.y);
      c.stroke();
      c.restore();
    }

    function drawShip(c, t) {
      const s = G.ship;
      if (s.show <= 0) return;
      const k = ease(s.show);
      const x = s.x;
      const y = s.y + (1 - k) * 110 + s.recoil * 6;
      const hurt = s.hurt > 0.05;
      const line = hurt ? '#ff6a90' : '#5ff5ff';
      c.save();
      c.globalAlpha = k;
      c.translate(x, y);
      c.rotate(s.ang);
      // engine glow under the thrusters
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = k * 0.55;
      c.drawImage(hurt ? glowR : glow, -24, 12, 48, 48);
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = k;
      c.scale(1.5, 1.5);
      const fl = 0.72 + 0.28 * Math.sin(t * 61) + (1 - ease(G.fx.intro)) * 2.2;
      c.globalCompositeOperation = 'lighter';
      for (const ex of [-6, 6]) {
        const fg = c.createLinearGradient(0, 13, 0, 13 + 34 * fl);
        fg.addColorStop(0, 'rgba(230,255,255,1)');
        fg.addColorStop(0.3, 'rgba(61,242,255,0.7)');
        fg.addColorStop(1, 'rgba(61,242,255,0)');
        c.fillStyle = fg;
        c.beginPath();
        c.moveTo(ex - 3.8, 13);
        c.lineTo(ex, 13 + 34 * fl);
        c.lineTo(ex + 3.8, 13);
        c.closePath();
        c.fill();
      }
      c.globalCompositeOperation = 'source-over';
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(0, -24); c.lineTo(5.5, -8); c.lineTo(21, 7); c.lineTo(21, 13); c.lineTo(8, 10); c.lineTo(5.5, 15);
      c.lineTo(-5.5, 15); c.lineTo(-8, 10); c.lineTo(-21, 13); c.lineTo(-21, 7); c.lineTo(-5.5, -8);
      c.closePath();
      const bg = c.createLinearGradient(0, -24, 0, 15);
      bg.addColorStop(0, '#12284a');
      bg.addColorStop(1, '#060d1c');
      c.fillStyle = bg;
      c.fill();
      c.strokeStyle = line;
      c.lineWidth = 1.5;
      c.stroke();
      c.strokeStyle = 'rgba(61,242,255,0.55)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(5.5, -8); c.lineTo(8, 10);
      c.moveTo(-5.5, -8); c.lineTo(-8, 10);
      c.moveTo(21, 7); c.lineTo(11, 3);
      c.moveTo(-21, 7); c.lineTo(-11, 3);
      c.stroke();
      c.fillStyle = '#ffb020';
      c.beginPath();
      c.moveTo(0, -15); c.lineTo(2.8, -5); c.lineTo(0, 1); c.lineTo(-2.8, -5);
      c.closePath();
      c.fill();
      const blink = Math.sin(t * 6) > 0.2 ? 1 : 0.25;
      c.globalAlpha = k * blink;
      c.fillStyle = '#ff3d6e';
      c.fillRect(-21, 8, 2, 2);
      c.fillStyle = '#6dffb0';
      c.fillRect(19, 8, 2, 2);
      c.restore();
    }

    function drawBolts(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      for (const b of G.bolts) {
        const tx = b.x - b.dx * 56;
        const ty = b.y - b.dy * 56;
        const g = c.createLinearGradient(tx, ty, b.x, b.y);
        g.addColorStop(0, 'rgba(61,242,255,0)');
        g.addColorStop(1, 'rgba(61,242,255,0.95)');
        c.strokeStyle = g;
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(tx, ty);
        c.lineTo(b.x, b.y);
        c.stroke();
        c.strokeStyle = '#ffffff';
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(b.x - b.dx * 20, b.y - b.dy * 20);
        c.lineTo(b.x, b.y);
        c.stroke();
      }
      c.restore();
    }
    function drawParts(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (const p of G.parts) {
        const k = p.life / p.max;
        const a = 1 - k;
        if (p.kind === 'core') {
          c.globalAlpha = 1;
          c.fillStyle = '#ffffff';
          c.beginPath();
          c.arc(p.x, p.y, p.r * (1 - k * 0.5), 0, 6.283);
          c.fill();
        } else if (p.kind === 'flash') {
          const rad = p.r * (0.5 + k * 0.6);
          const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
          g.addColorStop(0, p.col);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          c.globalAlpha = a * a * 0.9;
          c.fillStyle = g;
          c.beginPath();
          c.arc(p.x, p.y, rad, 0, 6.283);
          c.fill();
        } else if (p.kind === 'spark') {
          c.globalAlpha = a;
          c.fillStyle = p.col;
          const s = p.s * (0.6 + a * 0.6);
          c.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        } else if (p.kind === 'ember') {
          c.globalAlpha = a * 0.5;
          c.drawImage(glow, p.x - 7, p.y - 7, 14, 14);
          c.globalAlpha = a;
          c.fillStyle = '#ffffff';
          c.fillRect(p.x - 1, p.y - 1, 2, 2);
        } else {
          c.globalAlpha = a;
          c.strokeStyle = p.col;
          c.lineWidth = 1.3;
          const dx = Math.cos(p.rot) * p.len * 0.5;
          const dy = Math.sin(p.rot) * p.len * 0.5;
          c.beginPath();
          c.moveTo(p.x - dx, p.y - dy);
          c.lineTo(p.x + dx, p.y + dy);
          c.stroke();
        }
      }
      c.restore();
    }
    function drawRays(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      for (const r of G.rays) {
        const k = r.life / r.dur;
        const e = 1 - Math.pow(1 - k, 2);
        c.globalAlpha = (1 - k) * 0.75;
        c.strokeStyle = r.col;
        for (let i = 0; i < r.n; i++) {
          const a = r.rot + (i / r.n) * 6.283;
          const r0 = r.r0 + (r.r1 - r.r0) * e * 0.45;
          const r1 = r.r0 + (r.r1 - r.r0) * e * (0.7 + 0.3 * ((i * 7) % 5) / 4);
          c.lineWidth = 2.2 * (1 - k) + 0.4;
          c.beginPath();
          c.moveTo(r.x + Math.cos(a) * r0, r.y + Math.sin(a) * r0);
          c.lineTo(r.x + Math.cos(a) * r1, r.y + Math.sin(a) * r1);
          c.stroke();
        }
      }
      c.restore();
    }
    function drawRings(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (const r of G.rings) {
        if (r.life < 0) continue;
        const k = r.life / r.dur;
        c.globalAlpha = (1 - k) * 0.9;
        c.strokeStyle = r.col;
        c.lineWidth = Math.max(0.4, r.w * (1 - k));
        c.beginPath();
        c.arc(r.x, r.y, r.r + (r.max - r.r) * (1 - Math.pow(1 - k, 3)), 0, 6.283);
        c.stroke();
      }
      c.restore();
    }
    function drawGlyphs(c) {
      c.save();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (const g of G.glyphs) {
        const k = g.life / g.max;
        c.globalAlpha = (1 - k) * (g.a === undefined ? 0.95 : g.a);
        c.fillStyle = g.col;
        c.font = g.font;
        c.save();
        c.translate(g.x, g.y);
        c.rotate(g.rot);
        c.fillText(g.ch, 0, 0);
        c.restore();
      }
      c.restore();
    }
    function drawPops(c) {
      c.save();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineJoin = 'round';
      for (const p of G.pops) {
        const k = p.life / p.max;
        c.globalAlpha = k < 0.12 ? k / 0.12 : 1 - Math.pow((k - 0.12) / 0.88, 2);
        c.font = `700 ${p.size}px ${DISPLAY}`;
        const s = 1 + (1 - Math.min(1, k * 6)) * 0.5;
        c.save();
        c.translate(p.x, p.y);
        c.scale(s, s);
        if (p.pill) {
          const tw = c.measureText(p.text).width + 16;
          c.fillStyle = 'rgba(11,18,32,0.92)';
          rr(c, -tw / 2, -11, tw, 22, 5);
          c.fill();
          c.strokeStyle = p.col;
          c.lineWidth = 1;
          rr(c, -tw / 2, -11, tw, 22, 5);
          c.stroke();
          c.fillStyle = p.col;
          c.fillText(p.text, 0, 0.5);
        } else {
          c.strokeStyle = 'rgba(2,5,12,0.9)';
          c.lineWidth = 4;
          c.strokeText(p.text, 0, 0);
          c.fillStyle = p.col;
          c.fillText(p.text, 0, 0);
        }
        c.restore();
      }
      c.restore();
    }
    function drawReticle(c, t) {
      if (G.mode !== 'playing' || !G.ptr.inside) return;
      const { x, y } = G.ptr;
      const hov = !!G.hover;
      // Over a plate the frame takes over; the pointer keeps only a centre dot so it never covers a letter.
      if (!hov) {
        const near = G.enemies.reduce((best, e) => {
          const d = Math.hypot(e.x - x, e.y - y);
          return d < best.d ? { d, e } : best;
        }, { d: 1e9, e: null });
        const tinted = near.e && near.d < 190;
        c.save();
        c.translate(x, y);
        c.rotate(t * 0.9);
        c.strokeStyle = tinted ? TYPE_COLOR[near.e.type] : 'rgba(206,228,255,0.62)';
        c.lineWidth = 1.2;
        c.globalAlpha = tinted ? 0.9 : 0.55;
        c.beginPath();
        c.arc(0, 0, 9, 0, 6.283);
        c.stroke();
        c.beginPath();
        for (let i = 0; i < 4; i++) {
          const a = i * 1.5708 + 0.7854;
          c.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
          c.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
        }
        c.stroke();
        c.restore();
      }
      c.fillStyle = '#ffffff';
      c.fillRect(x - 1, y - 1, 2, 2);
    }

    function render() {
      if (!ctx || !G.W) return;
      const { W, H, dpr, t } = G;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      drawSpace(ctx, t);
      const tr = G.fx.trauma * G.fx.trauma * (REDUCED ? 4 : 13);
      ctx.save();
      if (tr > 0.05) ctx.translate((Math.random() - 0.5) * tr, (Math.random() - 0.5) * tr);
      drawPlanet(ctx, t);
      drawLane(ctx, t);
      drawAim(ctx, t);
      for (const e of G.enemies) drawEnemy(ctx, e, t);
      drawShip(ctx, t);
      drawBolts(ctx);
      drawParts(ctx);
      drawRays(ctx);
      drawRings(ctx);
      drawGlyphs(ctx);
      ctx.restore();
      if (G.sweep) {
        const sk = G.sweep.life / G.sweep.dur;
        const y0 = G.geo.hud + 6;
        const sy = y0 + (limbY(W / 2) - y0) * sk;
        const sg = ctx.createLinearGradient(0, sy - 80, 0, sy);
        sg.addColorStop(0, 'rgba(61,242,255,0)');
        sg.addColorStop(1, 'rgba(61,242,255,0.32)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, sy - 80, W, 80);
        ctx.fillStyle = '#d6fcff';
        ctx.fillRect(0, sy - 1, W, 2);
      }
      // Bloom: two cheap down-sampled copies added back on top.
      const a = bloomA.getContext('2d');
      const b = bloomB.getContext('2d');
      a.globalCompositeOperation = 'copy';
      a.drawImage(cv, 0, 0, bloomA.width, bloomA.height);
      b.globalCompositeOperation = 'copy';
      b.drawImage(bloomA, 0, 0, bloomB.width, bloomB.height);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = 0.3;
      ctx.drawImage(bloomA, 0, 0, cv.width, cv.height);
      ctx.globalAlpha = 0.26;
      ctx.drawImage(bloomB, 0, 0, cv.width, cv.height);
      ctx.restore();
      // Chromatic fringe on kills: the bloom buffers are tinted red and cyan and slid apart.
      // It reuses the quarter-resolution copies, so it costs two small fills and two upscales.
      if (G.fx.ab > 0.03 && !REDUCED) {
        const d = 2 + 4 * G.fx.ab;
        a.globalCompositeOperation = 'multiply';
        a.fillStyle = '#ff0000';
        a.fillRect(0, 0, bloomA.width, bloomA.height);
        b.globalCompositeOperation = 'multiply';
        b.fillStyle = '#00ffff';
        b.fillRect(0, 0, bloomB.width, bloomB.height);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.imageSmoothingEnabled = true;
        ctx.globalAlpha = Math.min(1, G.fx.ab * 1.1);
        ctx.drawImage(bloomA, -d, 0, W, H);
        ctx.drawImage(bloomB, d, 0, W, H);
        ctx.restore();
      }
      drawPops(ctx);
      ctx.drawImage(vig, 0, 0, W, H);
      if (G.power.frozen > 0) {
        ctx.globalAlpha = Math.min(1, G.power.frozen * 2) * 0.8;
        ctx.drawImage(fvig, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
      if (G.fx.red > 0.01) {
        ctx.globalAlpha = Math.min(1, G.fx.red) * 0.26;
        ctx.drawImage(rvig, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
      if (G.fx.white > 0.01) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(170,244,255,${G.fx.white * 0.4})`;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'source-over';
      }
      if (scanPat) {
        ctx.fillStyle = scanPat;
        ctx.fillRect(0, 0, W, H);
      }
      drawReticle(ctx, t);
    }
