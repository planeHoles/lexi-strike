    // ───── Engine ─────
    const MONO = '"Cascadia Mono", "Cascadia Code", Consolas, "SF Mono", Menlo, "DejaVu Sans Mono", monospace';
    const TYPE_COLOR = { word: '#3df2ff', phrase: '#ffb020', sentence: '#ff5c8a' };
    const MINT = '#6dffb0';
    const RED = '#ff3d6e';
    const MAX_SHIELD = 5;
    const FREEZE_COST = 6;
    const SCAN_COST = 4;
    const WAVE_SIZE = 6;
    const STORE_KEY = 'lexi-strike/v2';
    // Slowest word in the corpus: the denominator for the frequency percentile shown in the lab.
    const MAX_RANK = WORDS.reduce((m, w) => Math.max(m, w.rank || 0), 1);
    const REDUCED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const ease = (k) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
    const rnd = (a, b) => a + Math.random() * (b - a);
    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr;
    };
    const fmt = (n) => Math.round(n).toLocaleString('en-US');
    const mctx = document.createElement('canvas').getContext('2d');

    function defaultSave() {
      return {
        best: 0, plays: 0, streak: 0, day: '', mastery: {}, mistakes: {},
        set: { deck: 'mix', types: { word: true, phrase: true, sentence: true }, basic: false, sfx: true, voice: true, music: false },
      };
    }
    function loadSave() {
      const base = defaultSave();
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (raw) {
          const d = JSON.parse(raw);
          Object.assign(base, d);
          base.set = Object.assign(defaultSave().set, d.set || {});
          base.set.types = Object.assign(defaultSave().set.types, (d.set && d.set.types) || {});
        }
      } catch (e) { /* a corrupt save just starts over */ }
      return base;
    }
    const SAVE = loadSave();
    let saveTimer = 0;
    function persist() {
      clearTimeout(saveTimer);
      saveTimer = 0;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(SAVE)); } catch (e) { /* private mode */ }
    }
    function persistSoon() { if (!saveTimer) saveTimer = setTimeout(persist, 400); }

    const G = {
      W: 0, H: 0, dpr: 1, t: 0, mode: 'title', visible: true, focused: false,
      level: 1, score: 0, combo: 0, maxCombo: 0, shield: MAX_SHIELD, asked: 0, correct: 0, perfect: 0, typos: 0,
      q: null, qSeq: 0, eid: 0, nextQ: 0, overT: 0, toastT: 0, toastSeq: 0, bannerSeq: 0, bannerT: 0, scoreSeq: 0, hitStop: 0, pending: null,
      enemies: [], bolts: [], parts: [], rings: [], rays: [], glyphs: [], pops: [], timers: [], shots: [],
      lock: null, hover: null,
      ship: { x: 0, y: 0, vx: 0, ang: 0, cool: 0, recoil: 0, show: 0, hurt: 0 },
      ptr: { x: 0, y: 0, down: false, inside: false },
      power: { freeze: 0, scan: 0, frozen: 0 },
      fx: { trauma: 0, red: 0, white: 0, ab: 0, intro: 1 },
      scroll: [0, 0, 0],
      run: null,
      geo: { hud: 176, rise: 118, R: 900, cx: 0, cy: 0, spawnY: 0, shipY: 0, shipMin: 120, shipMax: 280, maxRows: 6 },
    };
    const SCROLL_SPEED = [5, 13, 32];

    // The React side reads this snapshot; the engine pushes only when a field really changes.
    const UI = { snap: {}, subs: new Set() };
    function uiSet(patch) {
      let changed = false;
      for (const k in patch) if (!Object.is(UI.snap[k], patch[k])) { changed = true; break; }
      if (!changed) return;
      UI.snap = Object.assign({}, UI.snap, patch);
      UI.subs.forEach((f) => f());
    }
    function uiGet() { return UI.snap; }
    function uiSub(f) { UI.subs.add(f); return () => UI.subs.delete(f); }
    function poolFor(deck, types, drill) {
      const basic = !!(SAVE.set && SAVE.set.basic);
      return ITEMS.filter((it) => {
        if (!types[it.type]) return false;
        if (drill) return !!SAVE.mistakes[it.id];
        if (deck !== 'mix' && !(it.decks || [it.deck]).includes(deck)) return false;
        // The 1,000 most frequent English words are data, but they are not exam material.
        if (!basic && it.basic) return false;
        return true;
      });
    }
    function uiStats() {
      const set = SAVE.set;
      return {
        deck: set.deck, types: Object.assign({}, set.types), basic: !!set.basic, sfx: set.sfx, voice: set.voice, music: set.music,
        best: SAVE.best, streak: SAVE.streak, total: ITEMS.length,
        mastered: ITEMS.filter((it) => (SAVE.mastery[it.id] || 0) >= 3).length,
        mistakeCount: Object.keys(SAVE.mistakes).length,
        poolSize: poolFor(set.deck, set.types, false).length,
        notebook: Object.keys(SAVE.mistakes).map((id) => { const it = ITEMS_BY_ID[id]; return it ? { id, en: it.en, zh: it.zh, ok: SAVE.mistakes[id].ok || 0 } : null; }).filter(Boolean),
      };
    }
    UI.snap = Object.assign({
      mode: 'title', score: 0, combo: 0, shield: MAX_SHIELD, level: 1, progress: 0, prompt: null, toast: null,
      banner: null, results: null, frozen: false, drill: false, scoreSeq: 0, freeze: 0, scan: 0, short: false, coach: false, lock: { state: 'idle', typed: '' },
      failId: '', lab: null,
    }, uiStats());

    function limbY(x) {
      const g = G.geo;
      const dx = x - g.cx;
      return g.cy - Math.sqrt(Math.max(0, g.R * g.R - dx * dx));
    }
    function geoUpdate() {
      const { W, H } = G;
      const g = G.geo;
      g.rise = clamp(H * 0.145, 96, 134);
      g.R = Math.max(620, W * 2.1);
      g.cx = W / 2;
      g.cy = H + g.R - g.rise;
      g.shipY = H - clamp(g.rise * 0.42, 40, 58) - 8;
      g.spawnY = g.hud + 30;
      g.shipMin = Math.min(118, W * 0.31);
      g.shipMax = W - g.shipMin;
      g.maxRows = Math.max(0, Math.floor((limbY(g.cx) - 34 - g.spawnY) / 62));
      if (!G.ship.x) G.ship.x = W / 2;
      G.ship.x = W / 2;
      G.ship.y = g.shipY;
    }
    function setHud(h) { if (Math.abs(h - G.geo.hud) > 1) { G.geo.hud = h; geoUpdate(); } }

    function syncHud() {
      uiSet({
        score: G.score, combo: G.combo, shield: G.shield, level: G.level, progress: G.correct % WAVE_SIZE,
        freeze: G.power.freeze, scan: G.power.scan, frozen: G.power.frozen > 0, scoreSeq: ++G.scoreSeq,
      });
    }
    function toast(kind, en, zh, sub, dur, right, y) {
      uiSet({ toast: { seq: ++G.toastSeq, kind, en, zh, sub: sub || '', right: right || '', y: y === undefined ? 0.64 : y } });
      G.toastT = dur || 1.2;
    }
    function banner(n) { uiSet({ banner: { seq: ++G.bannerSeq, n } }); G.bannerT = 1.7; }
    function after(delay, fn) { G.timers.push({ at: G.t + delay, fn }); }

    // ───── Run lifecycle ─────
    function startRun(drill) {
      const set = SAVE.set;
      const pool = poolFor(set.deck, set.types, !!drill);
      if (!pool.length) return false;
      G.run = { pool, recent: [], retry: [], missed: [], drill: !!drill };
      G.level = 1; G.score = 0; G.combo = 0; G.maxCombo = 0; G.shield = MAX_SHIELD;
      G.asked = 0; G.correct = 0; G.perfect = 0; G.typos = 0;
      G.enemies.length = 0; G.bolts.length = 0; G.parts.length = 0; G.rings.length = 0;
      G.glyphs.length = 0; G.pops.length = 0; G.timers.length = 0; G.rays.length = 0;
      G.lock = null; G.hover = null; G.q = null; G.pending = null; G.overT = 0; G.toastT = 0; G.hitStop = 0;
      G.power.freeze = 0; G.power.scan = 0; G.power.frozen = 0;
      G.fx.intro = 0; G.fx.red = 0; G.fx.white = 0; G.fx.trauma = 0; G.fx.ab = 0;
      G.ship.show = 0;
      G.mode = 'playing';
      G.nextQ = 1.3;
      auResume();
      sfx.start();
      musicSync();
      uiSet(Object.assign({
        mode: 'playing', score: 0, combo: 0, shield: MAX_SHIELD, level: 1, progress: 0, prompt: null, toast: null,
        results: null, frozen: false, drill: !!drill, scoreSeq: ++G.scoreSeq, freeze: 0, scan: 0, short: false, coach: false,
      }, uiStats()));
      banner(1);
      return true;
    }
    function quit() {
      G.mode = 'title';
      G.enemies.length = 0; G.bolts.length = 0; G.timers.length = 0; G.lock = null; G.hover = null; G.q = null; G.pending = null;
      G.power.frozen = 0; G.fx.ab = 0;
      musicSync();
      uiSet(Object.assign({ mode: 'title', prompt: null, toast: null, banner: null, results: null, frozen: false, coach: false }, uiStats()));
    }
    function togglePause() {
      if (G.mode === 'playing') { G.mode = 'paused'; G.ptr.down = false; }
      else if (G.mode === 'paused') { G.mode = 'playing'; auResume(); }
      else return;
      musicSync();
      uiSet({ mode: G.mode });
    }

    // ───── Word Lab: the reinforcement card that opens on a miss ─────
    function kinOf(it) {
      if (it.type !== 'word' || it.en.length < 4) return [];
      const stem = it.en.slice(0, Math.min(6, it.en.length - 1));
      const out = [];
      for (const o of ITEMS) {
        if (o === it || o.type !== 'word' || !o.en.startsWith(stem)) continue;
        out.push(o);
        if (out.length >= 6) break;
      }
      return out.slice(0, 4).map((o) => o.en);
    }
    function openLab(it) {
      if (!it || G.mode === 'lab') return;
      G.labFrom = G.mode;
      G.mode = 'lab';
      G.ptr.down = false;
      if (G.lock) unlock();
      const letters = it.en.toLowerCase().replace(/[^a-z]/g, '').split('');
      uiSet({
        mode: 'lab',
        lab: {
          id: it.id, en: it.en, zh: it.zh, ipa: it.ipa || '', pos: it.pos || '',
          rank: it.rank || 0, total: WORDS.length, maxRank: MAX_RANK, type: it.type, decks: it.decks || [it.deck || 'ielts'],
          ex: it.ex || '', exzh: it.exzh || '', def: it.def || '', forms: it.forms || '',
          letters, kin: kinOf(it),
        },
      });
      sfx.click();
    }
    function closeLab() {
      if (G.mode !== 'lab') return;
      const from = G.labFrom === 'playing' || G.labFrom === 'paused' ? 'playing' : (G.labFrom || 'title');
      G.mode = from;
      G.ptr.down = false;
      uiSet({ mode: from });
      if (from === 'playing') auResume();
      musicSync();
    }
    // Passing the spelling challenge counts as a correct recall for spaced repetition.
    function labResult(id, ok) {
      const item = ITEMS_BY_ID[id];
      if (!item) return;
      if (ok) { recordResult(item, true); sfx.good(2); } else sfx.typo();
      uiSet(Object.assign({}, uiStats()));
    }
    function setActive(visible, focused) {
      G.visible = visible;
      G.focused = focused;
      if ((!visible || !focused) && G.mode === 'playing') togglePause();
    }
    function gameOver(cleared) {
      G.mode = 'over';
      G.ptr.down = false;
      const acc = G.asked ? Math.round((G.correct / G.asked) * 100) : 0;
      const rank = cleared || (acc >= 95 && G.correct >= 15) ? 'S' : acc >= 85 ? 'A' : acc >= 70 ? 'B' : 'C';
      const best = G.score > SAVE.best;
      if (best) SAVE.best = G.score;
      SAVE.plays++;
      const today = new Date().toISOString().slice(0, 10);
      if (SAVE.day !== today) {
        const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        SAVE.streak = SAVE.day === y ? SAVE.streak + 1 : 1;
        SAVE.day = today;
      }
      persist();
      const missed = [];
      for (const it of G.run.missed) if (!missed.includes(it)) missed.push(it);
      uiSet(Object.assign({
        mode: 'over', prompt: null, banner: null, frozen: false,
        results: {
          score: G.score, acc, rank, maxCombo: G.maxCombo, level: G.level, correct: G.correct, asked: G.asked,
          perfect: G.perfect, missed: missed.slice(0, 60), cleared: !!cleared, best, typos: G.typos,
        },
      }, uiStats()));
      sfx.over();
      musicSync();
    }

    // ───── Question building ─────
    function similar(a, b) {
      if (a.zh === b.zh || a.zh.includes(b.zh) || b.zh.includes(a.zh)) return true;
      return a.keys.slice(0, 5) === b.keys.slice(0, 5);
    }
    function pickTarget() {
      const run = G.run;
      const due = run.retry.filter((r) => r.after <= 0);
      if (due.length) {
        const r = due[Math.floor(Math.random() * due.length)];
        run.retry.splice(run.retry.indexOf(r), 1);
        return ITEMS_BY_ID[r.id];
      }
      let list = run.pool.filter((it) => !run.recent.includes(it.id));
      if (!list.length) list = run.pool.slice();
      if (!list.length) return null;
      let total = 0;
      const w = list.map((it) => {
        const m = SAVE.mastery[it.id] || 0;
        const x = (4 - m) + (SAVE.mistakes[it.id] ? 5 : 0) + (m === 0 ? 2 : 0);
        total += x;
        return x;
      });
      let r = Math.random() * total;
      for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
      return list[list.length - 1];
    }
    function pickDistractors(target, n) {
      const run = G.run;
      const out = [];
      // Words and phrases keep unique first letters so one keystroke locks exactly one plate;
      // sentences are long enough that the nearest match is good enough.
      const strict = target.type !== 'sentence';
      const firsts = new Set([target.keys[0]]);
      const score = (it) => {
        let s = Math.random() * 2;
        if (it.type === target.type) s += 5;
        if (target.type === 'word' && it.type === 'word') {
          if (it.pos === target.pos) s += 1.5;
          s -= Math.min(3, Math.abs(it.en.length - target.en.length) * 0.35);
        }
        return s;
      };
      const usable = (it) => it.id !== target.id && !similar(it, target) && !(strict && firsts.has(it.keys[0]));
      // The pool is 10k words deep, so score a random sample instead of sorting everything on every question.
      const src = run.pool;
      const cands = [];
      const seen = new Set();
      if (src.length <= 700) {
        for (const it of src) if (usable(it)) { seen.add(it.id); cands.push([score(it), it]) }
      } else {
        for (let i = 0; i < 700; i++) {
          const it = src[(Math.random() * src.length) | 0];
          if (seen.has(it.id) || !usable(it)) continue;
          seen.add(it.id);
          cands.push([score(it), it]);
        }
      }
      cands.sort((a, b) => b[0] - a[0]);
      let pool = cands;
      if (pool.length < n) {
        const extra = ITEMS.filter((it) => usable(it) && !pool.some((p) => p[1] === it))
          .map((it) => [score(it) - 3, it]).sort((a, b) => b[0] - a[0]);
        pool = pool.concat(extra);
      }
      for (const [, it] of pool) {
        if (out.length >= n) break;
        if (strict && firsts.has(it.keys[0])) continue;
        out.push(it);
        firsts.add(it.keys[0]);
      }
      return out;
    }
    function plateFont(type) {
      const k = clamp(G.W / 380, 0.86, 1.14);
      return type === 'sentence' ? `600 ${Math.round(13.5 * k)}px ${MONO}` : `700 ${Math.round((type === 'phrase' ? 15 : 16) * k)}px ${MONO}`;
    }
    function layout(items) {
      const W = G.W;
      const margin = 10;
      const boxes = items.map((it) => {
        const font = plateFont(it.type);
        const avail = it.type === 'sentence' ? Math.min(W - 36, Math.round(W * 0.82)) : W - margin * 2;
        mctx.font = font;
        let lines = [it.en];
        if (mctx.measureText(it.en).width > avail - 34) {
          const words = it.en.split(' ');
          let best = 1;
          let bestDiff = 1e9;
          for (let i = 1; i < words.length; i++) {
            const d = Math.abs(mctx.measureText(words.slice(0, i).join(' ')).width - mctx.measureText(words.slice(i).join(' ')).width);
            if (d < bestDiff) { bestDiff = d; best = i; }
          }
          lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
        }
        const tw = Math.max(...lines.map((l) => mctx.measureText(l).width));
        return { it, font, lines, w: Math.min(avail, Math.ceil(tw) + 32), h: lines.length > 1 ? 52 : 32 };
      });
      // At most half the options per row (rounded up), so a formation always has depth, never one flat line.
      const maxW = Math.max(...boxes.map((b) => b.w));
      const perRow = Math.max(1, Math.min(Math.ceil(boxes.length / 2), Math.floor((W - margin * 2 + 8) / (maxW + 8))));
      const rows = [];
      for (let i = 0; i < boxes.length; i += perRow) rows.push(boxes.slice(i, i + perRow));
      // One width per row: equal cards read as a formation, ragged ones read as accidents.
      for (const r of rows) { const mw = Math.max(...r.map((b) => b.w)); for (const b of r) b.w = mw; }
      // Sentences sit one per row, so they also need one width across rows or the stack looks ragged.
      if (boxes.some((b) => b.it.type === 'sentence')) {
        const sw = Math.max(...boxes.filter((b) => b.it.type === 'sentence').map((b) => b.w));
        for (const b of boxes) if (b.it.type === 'sentence') b.w = sw;
      }
      const top = G.geo.spawnY;
      const span = Math.max(120, limbY(W / 2) - 150 - top);
      const pitch = rows.length <= 1 ? 0 : rows.length === 2 ? Math.min(170, span) : clamp(span / (rows.length - 1), 66, 118);
      let front = top;
      rows.forEach((r, ri) => {
        const sum = r.reduce((s, b) => s + b.w, 0);
        const gap = (W - margin * 2 - sum) / r.length;
        let x = margin + gap / 2;
        const rh = Math.max(...r.map((b) => b.h));
        const ry = top + ri * pitch;
        r.forEach((b, ci) => {
          b.x0 = x + b.w / 2;
          x += b.w + gap;
          b.y = ry + rh / 2;
          b.ri = ri;
          b.ci = ci;
        });
        front = ry + rh;
      });
      return { boxes, front };
    }
    function waveTime() { return Math.max(4.6, 11 - (G.level - 1) * 0.65); }
    function ask() {
      const run = G.run;
      for (const r of run.retry) r.after--;
      const target = pickTarget();
      if (!target) { gameOver(true); return; }
      if (G.geo.maxRows < 1) {
        G.mode = 'paused';
        uiSet({ mode: 'paused', short: true });
        return;
      }
      let want = target.type === 'sentence' ? (G.level < 4 ? 2 : 3) : G.level < 3 ? 3 : G.level < 7 ? 4 : 5;
      want = Math.max(1, Math.min(want, G.geo.maxRows));
      const opts = [target].concat(pickDistractors(target, want - 1));
      // The prompt goes to the DOM first; the plates are laid out on the next frame, once the
      // HUD's measured height for this prompt is known.
      G.pending = { target, opts, q: { target, t0: 0, resolved: false, wrong: 0, speed: 0, seq: ++G.qSeq, typed: false } };
      G.asked++;
      run.recent.push(target.id);
      if (run.recent.length > 16) run.recent.shift();
      uiSet({ prompt: { seq: G.pending.q.seq, id: target.id, type: target.type, deck: target.deck, decks: target.decks || [target.deck], zh: target.zh, pos: target.pos || '', ipa: target.ipa || '', rank: target.rank || 0 }, short: false, coach: G.asked <= 2 && !run.drill, lock: { state: 'idle', typed: '' } });
    }
    function spawnPending() {
      const p = G.pending;
      G.pending = null;
      const target = p.target;
      const q = p.q;
      q.t0 = G.t;
      const lay = layout(shuffle(p.opts));
      for (const e of G.enemies.slice()) killEnemy(e, 'chain', rnd(0, 0.14));
      G.enemies.length = 0;
      G.lock = null;
      G.hover = null;
      for (const b of lay.boxes) {
        const keyPos = [];
        b.lines.forEach((ln, li) => { for (let ci = 0; ci < ln.length; ci++) if (/[a-z0-9]/i.test(ln[ci])) keyPos.push([li, ci]); });
        G.enemies.push({
          id: ++G.eid, it: b.it, isTarget: b.it === target, type: b.it.type, text: b.it.en, lines: b.lines, font: b.font,
          w: b.w, h: b.h, x: b.x0, x0: b.x0, y: b.y, ph: rnd(0, 6.28), born: G.t + 0.1 + b.ri * 0.17 + b.ci * 0.06,
          a: 0, reveal: false, dead: false, kick: 0, keyPos,
        });
      }
      q.speed = Math.max(8, (limbY(G.geo.cx) - 10 - lay.front) / waveTime());
      G.q = q;
    }

    // ───── Effects (spawned here, drawn by the renderer) ─────
    function sparks(x, y, col, n, speed) {
      if (G.parts.length > 520) n = Math.min(n, 4);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283;
        const v = speed * (0.25 + Math.random() * 0.9);
        G.parts.push({ kind: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 0.3 + Math.random() * 0.5, col, s: 1 + Math.random() * 1.8, drag: 2.6 });
      }
    }
    function shards(x, y, col, n) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283;
        const v = 90 + Math.random() * 220;
        G.parts.push({ kind: 'shard', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 0.4 + Math.random() * 0.4, col, len: 4 + Math.random() * 8, rot: a, vr: rnd(-12, 12), drag: 1.8 });
      }
    }
    function pop(x, y, text, col, size, pill) { G.pops.push({ x, y, vy: -74, text, col, size: size || 18, pill: !!pill, life: 0, max: 0.95 }); }
    function explode(e, kind) {
      const big = kind === 'good' || kind === 'bad';
      const col = kind === 'bad' ? RED : kind === 'scan' ? '#9fb4d6' : kind === 'good' ? MINT : TYPE_COLOR[e.type];
      const x = clamp(e.x, 48, G.W - 48);
      const y = e.y;
      if (big) {
        // The real hit: white core, thin shockwave, colour ring, rays and embers.
        G.parts.push({ kind: 'core', x, y, vx: 0, vy: 0, life: 0, max: 0.05, col: '#ffffff', r: 30 });
        G.rings.push({ x, y, r: 22, max: 128, life: 0, dur: 0.3, col: '#ffffff', w: 1 });
        G.rings.push({ x, y, r: 8, max: 104, life: 0, dur: 0.42, col, w: 2.4 });
        G.rings.push({ x, y, r: 4, max: 68, life: -0.06, dur: 0.36, col: '#ffffff', w: 1.4 });
        G.rays.push({ x, y, r0: 12, r1: 190, n: 12, rot: rnd(0, 6.28), life: 0, dur: 0.3, col });
        sparks(x, y, col, 26, 380);
        for (let i = 0; i < 9; i++) {
          const a = Math.random() * 6.283;
          const v = 60 + Math.random() * 190;
          G.parts.push({ kind: 'ember', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0, max: 0.7 + Math.random() * 0.6, col, drag: 1.6, g: 170 });
        }
        G.parts.push({ kind: 'flash', x, y, vx: 0, vy: 0, life: 0, max: 0.22, col, r: 130 });
      } else {
        // Decoys leave only a small puff, so the real hit still reads as the big one.
        G.rings.push({ x, y, r: 5, max: kind === 'scan' ? 30 : 38, life: 0, dur: 0.28, col, w: 1.4 });
        sparks(x, y, col, kind === 'scan' ? 5 : 7, kind === 'scan' ? 130 : 180);
        G.parts.push({ kind: 'flash', x, y, vx: 0, vy: 0, life: 0, max: 0.14, col, r: 34 });
      }
      shards(x, y - e.h / 2 - 16, '#ffffff', big ? 10 : 3);
      const size = parseFloat((e.font.match(/(\d+)px/) || [0, 15])[1]);
      mctx.font = e.font;
      // Only the real hit scatters its letters; a decoy puff breaking into text reads as debris.
      if (big) e.lines.forEach((ln, li) => {
        const tw = mctx.measureText(ln).width;
        let gx = e.x - tw / 2;
        const oy = e.lines.length > 1 ? (li - 0.5) * (size + 4) : 0;
        for (const ch of ln) {
          const w = mctx.measureText(ch).width;
          if (ch !== ' ') G.glyphs.push({ ch, x: gx + w / 2, y: e.y + oy, vx: rnd(-230, 230), vy: rnd(-250, -40), rot: 0, vr: rnd(-11, 11), life: 0, max: rnd(0.4, 0.6), col: '#e9f6ff', font: e.font, a: 0.9 });
          gx += w;
        }
      });
      if (big) G.fx.trauma = Math.min(1, G.fx.trauma + (kind === 'bad' ? 0.55 : 0.3));
    }
    function killEnemy(e, kind, delay) {
      if (e.dead) return;
      e.dead = true;
      const i = G.enemies.indexOf(e);
      if (i >= 0) G.enemies.splice(i, 1);
      if (G.lock && G.lock.e === e) G.lock = null;
      if (G.hover === e) G.hover = null;
      if (delay > 0) after(delay, () => explode(e, kind)); else explode(e, kind);
    }
    function burn(x, y) {
      G.parts.push({ kind: 'flash', x, y, vx: 0, vy: 0, life: 0, max: 0.24, col: '#ff8a4a', r: 36 });
      sparks(x, y, '#ffb020', 10, 190);
    }

    // ───── Combat ─────
    function launch(sx, sy, dx, dy, target, final, typed) {
      G.bolts.push({ x: sx + dx * 16, y: sy + dy * 16, dx, dy, target, final, typed, speed: 2600 });
      G.parts.push({ kind: 'flash', x: sx + dx * 20, y: sy + dy * 20, vx: 0, vy: 0, life: 0, max: 0.08, col: '#c8fbff', r: 15 });
      G.ship.recoil = Math.max(G.ship.recoil, final ? 1 : 0.55);
    }
    function nose() {
      const s = G.ship;
      return [s.x + Math.sin(s.ang) * 34, s.y - Math.cos(s.ang) * 34];
    }
    function pickEnemy(x, y) {
      let best = null;
      let bestD = 1e9;
      for (const e of G.enemies) {
        if (e.dead || e.a < 0.5) continue;
        if (Math.abs(x - e.x) <= e.w / 2 + 8 && Math.abs(y - e.y) <= e.h / 2 + 12) {
          const d = Math.hypot(x - e.x, y - e.y);
          if (d < bestD) { bestD = d; best = e; }
        }
      }
      return best;
    }
    function fire() {
      if (G.mode !== 'playing' || !G.q || G.q.resolved || G.ship.cool > 0) return;
      G.ship.cool = 0.17;
      const [sx, sy] = nose();
      const e = G.hover;
      if (e && G.lock && G.lock.e !== e) G.lock = null;
      let dx;
      let dy;
      if (e) { dx = e.x - sx; dy = e.y - sy; } else { dx = G.ptr.x - sx; dy = Math.min(G.ptr.y, sy - 70) - sy; }
      const d = Math.hypot(dx, dy) || 1;
      launch(sx, sy, dx / d, dy / d, e, !!e, false);
      sfx.laser();
    }
    function typeKey(ch) {
      if (G.mode !== 'playing' || !G.q || G.q.resolved) return;
      let lk = G.lock;
      if (!lk) {
        const cands = G.enemies.filter((e) => !e.dead && e.a > 0.3 && e.it.keys[0] === ch);
        if (!cands.length) { misfire(null); return; }
        cands.sort((a, b) => b.y - a.y);
        lk = G.lock = { e: cands[0], n: 0 };
      }
      const e = lk.e;
      const keys = e.it.keys;
      if (keys[lk.n] !== ch) { misfire(e); return; }
      lk.n++;
      G.q.typed = true;
      const last = lk.n >= keys.length;
      const kp = e.keyPos[lk.n - 1];
      uiSet({ lock: { state: 'typing', typed: last ? e.text : e.lines[kp[0]].slice(0, kp[1] + 1) } });
      const [sx, sy] = nose();
      const dx = e.x - sx;
      const dy = e.y - sy;
      const d = Math.hypot(dx, dy) || 1;
      launch(sx, sy, dx / d, dy / d, e, last, true);
      sfx.key(lk.n);
    }
    function misfire(e) {
      G.typos++;
      if (e) e.kick = 1;
      sfx.typo();
      G.fx.trauma = Math.min(1, G.fx.trauma + 0.1);
    }
    function unlock() { G.lock = null; if (G.mode === 'playing' && G.q && !G.q.resolved) uiSet({ lock: { state: 'idle', typed: '' } }); }
    function recordResult(it, ok) {
      const m = SAVE.mastery;
      const cur = m[it.id] || 0;
      if (ok) {
        m[it.id] = Math.min(3, cur + 1);
        const mm = SAVE.mistakes[it.id];
        if (mm) { mm.ok = (mm.ok || 0) + 1; if (mm.ok >= 2) delete SAVE.mistakes[it.id]; }
      } else {
        m[it.id] = Math.max(0, cur - 1);
        const mm = SAVE.mistakes[it.id] || { n: 0, ok: 0 };
        mm.n++;
        mm.ok = 0;
        mm.at = Date.now();
        SAVE.mistakes[it.id] = mm;
        G.run.missed.push(it);
        G.run.retry.push({ id: it.id, after: 3 });
      }
      persistSoon();
    }
    function revealAnswer(kind) {
      const q = G.q;
      const tg = q.target;
      for (const e of G.enemies.slice()) {
        if (e.dead) continue;
        if (e.isTarget) { e.reveal = true; e.revealT = G.t; } else killEnemy(e, 'chain', rnd(0.02, 0.16));
      }
      toast(kind, tg.en, tg.zh, tg.ipa ? tg.pos + '  ·  ' + tg.ipa : '', kind === 'good' ? 1.05 : 1.6);
      uiSet({ lock: { state: kind === 'good' ? 'hit' : 'wrong', typed: '' } });
      if (kind === 'good') speak(tg.en);
    }
    function hitEnemy(e, typed) {
      const q = G.q;
      if (e.dead || !q || q.resolved) return;
      if (e.isTarget) {
        q.resolved = true;
        const dtq = G.t - q.t0;
        const perfect = dtq < 1.7 && q.wrong === 0;
        G.combo++;
        if (G.combo > G.maxCombo) G.maxCombo = G.combo;
        G.correct++;
        if (perfect) G.perfect++;
        const mult = 1 + Math.min(G.combo, 20) * 0.1;
        const base = e.type === 'sentence' ? 220 : e.type === 'phrase' ? 150 : 100;
        const quick = Math.round(clamp(1 - dtq / 9, 0, 1) * 60);
        let pts = (base + quick) * mult * (perfect ? 1.5 : 1) * (typed ? 1.4 : 1);
        pts = Math.round(pts / 10) * 10;
        G.score += pts;
        G.power.freeze = Math.min(FREEZE_COST, G.power.freeze + 1);
        G.power.scan = Math.min(SCAN_COST, G.power.scan + 1);
        killEnemy(e, 'good');
        const py = e.y - e.h / 2 - 30;
        pop(e.x, py, '+' + fmt(pts), perfect ? '#ffffff' : '#ffb020', perfect ? 23 : 19);
        if (perfect) pop(e.x, py - 25, tr('perfect'), MINT, 14);
        if (typed) pop(e.x, e.y + e.h / 2 + 12, tr('typedBonus'), '#ffb020', 13, true);
        sfx.boom(e.type === 'sentence');
        sfx.good(G.combo);
        G.hitStop = e.type === 'sentence' ? 0.1 : 0.05;
        G.fx.white = REDUCED ? 0.1 : 0.3;
        G.fx.ab = 0.8;
        revealAnswer('good');
        recordResult(q.target, true);
        if (G.correct % WAVE_SIZE === 0) {
          G.level++;
          if (G.shield < MAX_SHIELD) { G.shield++; pop(G.ship.x, G.ship.y - 46, tr('shieldUp'), '#3df2ff', 14); }
          G.nextQ = 1.65;
          after(0.35, () => { banner(G.level); sfx.wave(); });
        } else G.nextQ = 0.62;
        syncHud();
      } else {
        q.wrong++;
        G.combo = 0;
        G.shield--;
        G.ship.hurt = 1;
        G.fx.red = 0.8;
        G.fx.trauma = Math.min(1, G.fx.trauma + 0.5);
        G.fx.ab = 0.32;
        sfx.bad();
        sfx.boom(false);
        killEnemy(e, 'bad');
        toast('wrong', e.it.en, e.it.zh, '', 1.7, q.target.en);
        uiSet({ lock: { state: 'wrong', typed: '' }, failId: q.target.id });
        for (const o of G.enemies) if (o.isTarget && !o.dead) o.reveal = true;
        if (G.shield <= 0) {
          q.resolved = true;
          G.overT = 1.15;
          revealAnswer('breach');
          recordResult(q.target, false);
        }
        syncHud();
      }
    }
    function breach(e) {
      const q = G.q;
      q.resolved = true;
      G.combo = 0;
      G.shield--;
      G.ship.hurt = 1;
      G.fx.red = 1;
      G.fx.trauma = 1;
      sfx.breach();
      const ly = limbY(e.x);
      G.rings.push({ x: e.x, y: ly, r: 6, max: 120, life: 0, dur: 0.6, col: RED, w: 3 });
      burn(e.x, ly);
      revealAnswer('breach');
      recordResult(q.target, false);
      uiSet({ failId: q.target.id });
      G.nextQ = 1.5;
      if (G.shield <= 0) G.overT = 1.3;
      syncHud();
    }
    function useFreeze() {
      if (G.mode !== 'playing' || G.power.freeze < FREEZE_COST || G.power.frozen > 0 || !G.q) return false;
      G.power.freeze = 0;
      G.power.frozen = 4.2;
      G.rings.push({ x: G.ship.x, y: G.ship.y, r: 12, max: Math.hypot(G.W, G.H), life: 0, dur: 0.75, col: '#3df2ff', w: 3 });
      G.fx.white = REDUCED ? 0.1 : 0.28;
      sfx.freeze();
      toast('info', tr('frozen'), '', '', 0.9);
      syncHud();
      return true;
    }
    function useScan() {
      if (G.mode !== 'playing' || G.power.scan < SCAN_COST || !G.q || G.q.resolved) return false;
      G.power.scan = 0;
      G.power.frozen = 0; // a scan replaces the freeze, never stacks on it
      G.sweep = { life: 0, dur: 0.55 };
      const wrong = shuffle(G.enemies.filter((e) => !e.dead && !e.isTarget));
      const n = Math.max(1, Math.ceil(wrong.length / 2));
      wrong.slice(0, n).forEach((e, i) => killEnemy(e, 'scan', i * 0.09));
      sfx.scan();
      toast('info', tr('scanned'), '', '', 0.9);
      syncHud();
      return true;
    }

    // ───── Frame update ─────
    function update(dt) {
      G.t += dt;
      const fx = G.fx;
      fx.trauma = Math.max(0, fx.trauma - dt * 1.9);
      fx.red = Math.max(0, fx.red - dt * 4);
      fx.white = Math.max(0, fx.white - dt * 4.5);
      fx.ab = Math.max(0, fx.ab - dt * 7);
      if (G.sweep) { G.sweep.life += dt; if (G.sweep.life >= G.sweep.dur) G.sweep = null; }
      for (let i = G.timers.length - 1; i >= 0; i--) {
        if (G.timers[i].at <= G.t) { const tm = G.timers[i]; G.timers.splice(i, 1); tm.fn(); }
      }
      if (G.toastT > 0) { G.toastT -= dt; if (G.toastT <= 0) uiSet({ toast: null }); }
      if (G.bannerT > 0) { G.bannerT -= dt; if (G.bannerT <= 0) uiSet({ banner: null }); }
      if (G.mode === 'paused' || G.mode === 'lab') return;
      if (fx.intro < 1) fx.intro = Math.min(1, fx.intro + dt / 1.15);
      const boost = 1 + (1 - ease(fx.intro)) * 16;
      for (let i = 0; i < 3; i++) G.scroll[i] += SCROLL_SPEED[i] * boost * dt;

      const s = G.ship;
      const geo = G.geo;
      s.show = Math.min(1, s.show + dt * 2.4);
      s.x = G.W / 2;
      s.y = geo.shipY;
      s.hurt = Math.max(0, s.hurt - dt * 4.5);
      // The ship holds the centre line and turns its nose toward the aim point.
      let want = Math.sin(G.t * 0.6) * 0.05;
      if (G.mode === 'playing' && G.ptr.inside) want = clamp(Math.atan2(G.ptr.x - s.x, s.y - G.ptr.y), -0.7, 0.7);
      s.ang += (want - s.ang) * (1 - Math.exp(-dt * 14));
      s.vx = (want - s.ang) * 600;
      s.cool = Math.max(0, s.cool - dt);
      s.recoil = Math.max(0, s.recoil - dt * 9);
      if (s.show >= 1 && G.parts.length < 420 && Math.random() < dt * 70) {
        const ca = Math.cos(s.ang);
        const sa = Math.sin(s.ang);
        for (const ex of [-9, 9]) {
          const px = s.x + ex * ca - 24 * sa;
          const py = s.y + ex * sa + 24 * ca;
          G.parts.push({ kind: 'spark', x: px + rnd(-1.5, 1.5), y: py, vx: -sa * rnd(130, 240) + rnd(-14, 14), vy: ca * rnd(130, 240), life: 0, max: rnd(0.18, 0.36), col: Math.random() < 0.5 ? '#3df2ff' : '#c8fbff', s: rnd(1.2, 2.6), drag: 1.2 });
        }
      }
      G.hover = G.mode === 'playing' && G.ptr.inside && G.q && !G.q.resolved ? pickEnemy(G.ptr.x, G.ptr.y) : null;
      if (G.ptr.down) fire();
      if (G.pending) spawnPending();

      if (G.mode === 'playing') {
        if (G.overT > 0) { G.overT -= dt; if (G.overT <= 0) { gameOver(false); return; } }
        else if (!G.q || G.q.resolved) { G.nextQ -= dt; if (G.nextQ <= 0) { G.q = null; ask(); } }
      }
      if (G.power.frozen > 0) {
        G.power.frozen -= dt;
        if (Math.random() < dt * 26) G.parts.push({ kind: 'spark', x: rnd(0, G.W), y: rnd(0, G.H * 0.8), vx: rnd(-10, 10), vy: rnd(12, 34), life: 0, max: rnd(0.7, 1.3), col: '#e8fbff', s: rnd(1, 2), drag: 0 });
        if (G.power.frozen <= 0) { G.power.frozen = 0; syncHud(); }
      }
      const q = G.q;
      const slow = G.power.frozen > 0 ? 0.12 : 1;
      for (let i = G.enemies.length - 1; i >= 0; i--) {
        const e = G.enemies[i];
        if (G.t < e.born) continue;
        e.a = Math.min(1, e.a + dt * 6);
        e.kick = Math.max(0, e.kick - dt * 5);
        e.y += (q ? q.speed : 0) * slow * dt;
        e.x = e.x0 + Math.sin(G.t * 1.25 + e.ph) * 5;
        const ly = limbY(e.x);
        if (q && !q.resolved && e.y + e.h / 2 >= ly - 8) { breach(e); break; }
        if (e.y - e.h / 2 > ly + 34) {
          G.enemies.splice(i, 1);
          burn(e.x, ly);
          if (G.lock && G.lock.e === e) G.lock = null;
        }
      }
      for (let i = G.bolts.length - 1; i >= 0; i--) {
        const b = G.bolts[i];
        const e = b.target;
        const step = b.speed * dt;
        if (e && !e.dead) {
          const tx2 = e.x - b.x;
          const ty2 = e.y - b.y;
          const d = Math.hypot(tx2, ty2) || 1;
          b.dx = tx2 / d;
          b.dy = ty2 / d;
          if (d <= step + 12) {
            G.bolts.splice(i, 1);
            if (b.final) hitEnemy(e, b.typed);
            else { e.kick = 0.45; sparks(e.x + rnd(-e.w / 3, e.w / 3), e.y + e.h / 2, TYPE_COLOR[e.type], 4, 150); }
            continue;
          }
          b.x += b.dx * step;
          b.y += b.dy * step;
        } else {
          b.target = null;
          b.x += b.dx * step;
          b.y += b.dy * step;
          if (b.y < -60 || b.x < -60 || b.x > G.W + 60 || b.y > G.H + 60) G.bolts.splice(i, 1);
        }
      }
      for (let i = G.parts.length - 1; i >= 0; i--) {
        const p = G.parts[i];
        p.life += dt;
        if (p.life >= p.max) { G.parts.splice(i, 1); continue; }
        if (p.kind === 'flash') continue;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const dr = Math.exp(-dt * p.drag);
        p.vx *= dr;
        p.vy *= dr;
        if (p.kind === 'shard') { p.vy += 260 * dt; p.rot += p.vr * dt; }
        if (p.kind === 'ember') p.vy += p.g * dt;
      }
      for (let i = G.rays.length - 1; i >= 0; i--) {
        const r = G.rays[i];
        r.life += dt;
        if (r.life >= r.dur) G.rays.splice(i, 1);
      }
      for (let i = G.rings.length - 1; i >= 0; i--) {
        const r = G.rings[i];
        r.life += dt;
        if (r.life >= r.dur) G.rings.splice(i, 1);
      }
      for (let i = G.glyphs.length - 1; i >= 0; i--) {
        const g = G.glyphs[i];
        g.life += dt;
        if (g.life >= g.max) { G.glyphs.splice(i, 1); continue; }
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.vy += 300 * dt;
        g.rot += g.vr * dt;
      }
      for (let i = G.pops.length - 1; i >= 0; i--) {
        const p = G.pops[i];
        p.life += dt;
        if (p.life >= p.max) { G.pops.splice(i, 1); continue; }
        p.y += p.vy * dt * (1 - p.life / p.max);
      }
      for (let i = G.shots.length - 1; i >= 0; i--) {
        const sh = G.shots[i];
        sh.life += dt;
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        if (sh.life >= sh.max) G.shots.splice(i, 1);
      }
      if (Math.random() < dt * 0.22 && G.mode !== 'paused') {
        G.shots.push({ x: rnd(0, G.W), y: rnd(-20, G.H * 0.4), vx: rnd(-260, -120), vy: rnd(160, 300), life: 0, max: rnd(0.5, 0.9) });
      }
    }
