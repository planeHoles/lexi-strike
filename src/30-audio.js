    // ───── Audio: everything is synthesised, no assets ─────
    const AU = { ctx: null, master: null, noise: null, music: null, utter: null };
    function auEnsure() {
      if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {}); return AU.ctx; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { AU.ctx = new AC(); } catch (e) { return null; }
      const c = AU.ctx;
      AU.master = c.createGain();
      AU.master.gain.value = 0.4;
      const comp = c.createDynamicsCompressor();
      AU.master.connect(comp);
      comp.connect(c.destination);
      const len = Math.floor(c.sampleRate * 1.2);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      AU.noise = buf;
      return c;
    }
    function auResume() { const c = auEnsure(); if (c && c.state === 'suspended') c.resume().catch(() => {}); }
    function tone(type, f0, f1, dur, vol, delay) {
      if (!SAVE.set.sfx) return;
      const c = auEnsure();
      if (!c) return;
      const t = c.currentTime + (delay || 0);
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(AU.master);
      o.start(t);
      o.stop(t + dur + 0.03);
    }
    function noise(dur, f0, f1, vol, delay) {
      if (!SAVE.set.sfx) return;
      const c = auEnsure();
      if (!c) return;
      const t = c.currentTime + (delay || 0);
      const s = c.createBufferSource();
      s.buffer = AU.noise;
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f);
      f.connect(g);
      g.connect(AU.master);
      s.start(t);
      s.stop(t + dur + 0.03);
    }
    const sfx = {
      laser() { tone('sawtooth', 1500, 300, 0.09, 0.1); tone('square', 2200, 800, 0.05, 0.035); },
      key(n) { const f = 900 + Math.min(n, 14) * 55; tone('square', f, f * 0.6, 0.045, 0.05); tone('sawtooth', 1700, 420, 0.07, 0.06); },
      typo() { tone('square', 150, 110, 0.09, 0.09); },
      boom(big) { noise(big ? 0.55 : 0.3, big ? 2600 : 3400, 130, big ? 0.5 : 0.3); tone('sine', big ? 150 : 220, 36, big ? 0.45 : 0.24, 0.34); },
      good(n) { const b = 523.25 * Math.pow(2, Math.min(n, 14) / 12); tone('triangle', b, b, 0.12, 0.2); tone('triangle', b * 1.5, b * 1.5, 0.22, 0.18, 0.07); },
      bad() { tone('square', 190, 68, 0.26, 0.2); tone('sawtooth', 142, 58, 0.3, 0.13, 0.02); },
      breach() { noise(0.6, 900, 80, 0.5); tone('sawtooth', 120, 38, 0.5, 0.26); },
      wave() { [0, 4, 7, 12].forEach((s, i) => tone('triangle', 392 * Math.pow(2, s / 12), 392 * Math.pow(2, s / 12), 0.18, 0.16, i * 0.075)); },
      freeze() { tone('sine', 1900, 260, 0.55, 0.17); noise(0.5, 6500, 700, 0.13); },
      scan() { tone('sine', 880, 1760, 0.16, 0.13); tone('sine', 1320, 2640, 0.14, 0.09, 0.08); },
      click() { tone('square', 880, 660, 0.04, 0.06); },
      start() { tone('sawtooth', 110, 880, 0.55, 0.13); noise(0.65, 300, 5200, 0.15); },
      over() { [7, 3, 0, -5].forEach((s, i) => tone('triangle', 330 * Math.pow(2, s / 12), 330 * Math.pow(2, s / 12), 0.32, 0.19, i * 0.17)); },
    };
    // Ambient pad: Am – F – C – G, four seconds per chord, with a sparse pluck line.
    const CHORDS = [
      [110, 164.81, 220, 261.63, 329.63],
      [87.31, 130.81, 174.61, 220, 261.63],
      [130.81, 196, 261.63, 329.63, 392],
      [98, 146.83, 196, 246.94, 293.66],
    ];
    function musicStart() {
      if (AU.music) return;
      const c = auEnsure();
      if (!c) return;
      const out = c.createGain();
      out.gain.value = 0.0001;
      out.connect(AU.master);
      out.gain.exponentialRampToValueAtTime(0.15, c.currentTime + 2.5);
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 950;
      lp.Q.value = 0.6;
      lp.connect(out);
      let step = 0;
      const play = () => {
        const t0 = c.currentTime + 0.06;
        const ch = CHORDS[step % CHORDS.length];
        ch.forEach((f, i) => {
          for (const det of [-6, 7]) {
            const o = c.createOscillator();
            o.type = i < 2 ? 'sine' : 'triangle';
            o.frequency.value = f;
            o.detune.value = det;
            const g = c.createGain();
            const v = i < 2 ? 0.2 : 0.085;
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(v, t0 + 1.1);
            g.gain.setValueAtTime(v, t0 + 2.7);
            g.gain.linearRampToValueAtTime(0.0001, t0 + 4.6);
            o.connect(g);
            g.connect(lp);
            o.start(t0);
            o.stop(t0 + 4.7);
          }
        });
        [0, 2, 4, 3, 1, 4].forEach((k, j) => {
          const t = t0 + j * 0.36;
          const o = c.createOscillator();
          o.type = 'sine';
          o.frequency.value = ch[k] * 2;
          const g = c.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.06, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
          o.connect(g);
          g.connect(lp);
          o.start(t);
          o.stop(t + 1);
        });
        step++;
      };
      play();
      AU.music = { out, timer: setInterval(play, 2200) };
    }
    function musicStop() {
      const m = AU.music;
      if (!m) return;
      AU.music = null;
      clearInterval(m.timer);
      try {
        const c = AU.ctx;
        m.out.gain.cancelScheduledValues(c.currentTime);
        m.out.gain.setValueAtTime(Math.max(0.0001, m.out.gain.value), c.currentTime);
        m.out.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.6);
      } catch (e) { /* the context may already be gone */ }
      setTimeout(() => { try { m.out.disconnect(); } catch (e) { /* ignore */ } }, 900);
    }
    function musicSync() {
      const want = SAVE.set.music && (G.mode === 'title' || G.mode === 'playing');
      if (want) musicStart(); else musicStop();
    }
    function pickVoice() {
      try {
        const vs = speechSynthesis.getVoices() || [];
        return vs.find((v) => v.localService && /^en-(US|GB)/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
      } catch (e) { return null; }
    }
    function speak(text) {
      if (!SAVE.set.voice || typeof speechSynthesis === 'undefined') return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.96;
        u.volume = 0.9;
        const v = pickVoice();
        if (v) u.voice = v;
        AU.utter = u; // keep a reference: Chrome may garbage-collect a live utterance
        speechSynthesis.speak(u);
      } catch (e) { /* speech is optional */ }
    }
