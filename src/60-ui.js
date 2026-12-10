    // ───── UI: styles and React components ─────
    const CSS = `
.lx-root {
  --void: #03050b; --cyan: #3df2ff; --amber: #ffb020; --magenta: #ff3d6e; --mint: #6dffb0; --ink: #e9f6ff; --dim: #8296b8;
  --line: rgba(61,242,255,.26); --glass: rgba(5,11,24,.76);
  --display: Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Roboto Condensed", "Arial Narrow", "Segoe UI", sans-serif;
  --mono: "Cascadia Mono", "Cascadia Code", Consolas, "SF Mono", Menlo, "DejaVu Sans Mono", monospace;
  --ui: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
  position: relative; width: 100%; height: 100%; min-height: 480px; overflow: hidden; background: var(--void); color: var(--ink);
  font: 13px/1.4 var(--ui); user-select: none; -webkit-user-select: none; isolation: isolate; outline: none; contain: layout paint style; container-type: inline-size;
}
.lx-root *, .lx-root *::before, .lx-root *::after { box-sizing: border-box; }
:where(.lx-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.lx-root) button:focus-visible { outline: 1.5px solid var(--cyan); outline-offset: 2px; }
.lx-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
.lx-playing .lx-canvas { cursor: none; }
.lx-key { display: inline-block; min-width: 20px; padding: 2px 6px; margin: 0 2px; font: 700 11px/1.2 var(--mono); color: #e8f6ff; text-align: center; background: rgba(8,16,32,.72); border: 1px solid #2c3e58; border-radius: 3px; }

.lx-hud { position: absolute; left: 0; right: 0; top: 0; padding: 10px 12px 20px; z-index: 2; pointer-events: none;
  background: linear-gradient(180deg, rgba(3,5,11,.9) 0%, rgba(3,5,11,.6) 64%, rgba(3,5,11,0) 100%); }
.lx-top { display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 8px; max-width: 560px; margin: 0 auto; }
.lx-k { font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: var(--dim); }
.lx-score { margin-top: 5px; font: 700 27px/1 var(--display); font-variant-numeric: tabular-nums; color: var(--amber); text-shadow: 0 0 16px rgba(255,176,32,.5); transform-origin: left center; animation: lx-tick .22s ease-out; }
.lx-combo { display: inline-block; margin-top: 6px; font: 700 10.5px/1 var(--display); letter-spacing: .2em; color: var(--cyan); }
.lx-combo.on { padding: 3px 7px 3px 8px; color: #06121c; background: var(--cyan); box-shadow: 0 0 10px rgba(61,242,255,.5); }
.lx-wave { text-align: center; }
.lx-wave-v { margin-top: 5px; font: 700 16px/1 var(--display); letter-spacing: .22em; padding-left: .22em; color: var(--cyan); text-shadow: 0 0 12px rgba(61,242,255,.5); }
.lx-wave-bar { margin: 7px auto 0; display: flex; gap: 4px; justify-content: center; }
.lx-wave-bar i { width: 12px; height: 3px; background: rgba(53,224,255,.25); transform: skewX(-24deg); }
.lx-wave-bar i.on { background: #35e0ff; box-shadow: 0 0 6px #35e0ff; }
.lx-right { display: flex; flex-direction: column; align-items: flex-end; }
.lx-shield { display: flex; gap: 3px; margin-top: 6px; animation: lx-shake .35s; }
.lx-shield i { width: 15px; height: 9px; clip-path: polygon(5px 0, 100% 0, calc(100% - 5px) 100%, 0 100%); border: 0 !important; background: rgba(61,242,255,.16); transition: background .2s, box-shadow .2s; }
.lx-shield i.on { background: var(--cyan); box-shadow: 0 0 9px rgba(61,242,255,.75); }
.lx-btns { display: flex; gap: 6px; margin-top: 9px; }
.lx-ib { pointer-events: auto; width: 32px; height: 32px; display: grid; place-items: center; border: 1.5px solid var(--line) !important; background: var(--glass) !important; color: #a9bbd2 !important; transition: color .15s, border-color .15s; }
.lx-ib:hover { color: #fff !important; border-color: var(--cyan) !important; }
.lx-ib svg { width: 16px; height: 16px; }

.lx-prompt { position: relative; display: flex; flex-direction: column; justify-content: center; margin: 10px auto 0; max-width: 560px; min-height: 94px; padding: 10px 18px 12px 16px; background: linear-gradient(180deg, rgba(9,20,42,.92), rgba(4,10,22,.84)); border: 1px solid rgba(61,242,255,.36); box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 12px 28px rgba(0,0,0,.4); clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%); animation: lx-prompt .34s cubic-bezier(.2,.9,.2,1); }
.lx-prompt::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, var(--pc, var(--cyan)), transparent); }
.lx-tags { display: flex; align-items: center; gap: 6px; }
.lx-tag { font: 700 9.5px/1 var(--display); letter-spacing: .18em; padding: 3px 6px 3px 7px; color: var(--pc, var(--cyan)); border: 1px solid currentColor; }
.lx-tag.q { color: #a9bbd2; border-color: rgba(169,187,210,.6); }
.lx-tag.drill { color: var(--magenta); border-color: var(--magenta); }
.lx-target-k { margin-left: auto; font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: #7f93ac; transition: color .15s; }
.lx-target-k.typing { color: var(--cyan); }
.lx-target-k.hit { color: var(--mint); }
.lx-target-k.wrong { color: var(--magenta); }
.lx-typed { display: inline-block; max-width: 46%; margin-left: 8px; font: 700 11px/1 var(--mono); letter-spacing: 0; color: #fff; vertical-align: bottom; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lx-zh { margin-top: 8px; font-size: 21px; line-height: 1.32; font-weight: 600; color: #fff; letter-spacing: .02em; text-shadow: 0 0 20px rgba(61,242,255,.3); padding-right: 50px; }
.lx-sub { margin-top: 4px; font: 500 13px/1.25 var(--mono); color: #b4c6dc; }
.lx-lock { position: absolute; right: 16px; top: 50%; width: 38px; height: 38px; margin-top: -19px; color: var(--pc, var(--cyan)); opacity: .7; animation: lx-spin 10s linear infinite; transition: color .15s; }
.lx-lock.typing { color: var(--cyan); }
.lx-lock.hit { color: var(--mint); }
.lx-lock.wrong { color: var(--magenta); }
.lx-lock svg { width: 100%; height: 100%; display: block; }
@container (max-width: 430px) { .lx-lock { width: 30px; height: 30px; margin-top: -15px; right: 12px; } .lx-zh { padding-right: 40px; } }
.lx-hint { margin: 9px auto 0; width: fit-content; max-width: 560px; padding: 5px 12px; font-size: 11.5px; letter-spacing: .06em; color: #a8bcd4; background: rgba(5,11,24,.82); border: 1px solid rgba(130,150,184,.42); animation: lx-rise .4s both; }

.lx-powers { position: absolute; left: clamp(12px, 3.7cqw, 24px); right: clamp(12px, 3.7cqw, 24px); bottom: clamp(12px, 3.7cqw, 24px); display: flex; justify-content: space-between; align-items: flex-end; z-index: 2; pointer-events: none; }
.lx-pw { pointer-events: auto; width: clamp(64px, 14.8cqw, 96px); padding: clamp(7px, 1.5cqw, 11px) 6px clamp(6px, 1.3cqw, 10px); display: flex; flex-direction: column; align-items: center; gap: clamp(4px, .9cqw, 7px); background: var(--glass); border: 1px solid rgba(130,150,184,.3); color: #a9bbd2; clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%); transition: border-color .2s, color .2s; }
.lx-pw.ready { color: #fff; border-color: var(--c); animation: lx-ready 1.1s ease-in-out infinite; }
.lx-ring { position: relative; width: 56%; aspect-ratio: 1; border-radius: 26%; background: conic-gradient(var(--c) calc(var(--p) * 1%), rgba(255,255,255,.1) 0); display: grid; place-items: center; }
.lx-ring::after { content: ''; position: absolute; inset: 2px; border-radius: 24%; background: #060c1a; }
.lx-ring svg { position: relative; z-index: 1; width: 46%; height: 46%; }
.lx-pw-t { display: flex; flex-direction: column; gap: 5px; align-items: center; }
.lx-pw-n { font: 700 clamp(9.5px, 1.7cqw, 12px)/1 var(--display); letter-spacing: .14em; padding-left: .14em; }
.lx-pw .lx-key { font-size: clamp(9px, 1.5cqw, 11px); }
.lx-pw-row { display: flex; align-items: center; justify-content: center; gap: 5px; }
.lx-pw-ready { font: 700 clamp(9px, 1.5cqw, 11px)/1.2 var(--display); letter-spacing: .1em; color: var(--c); }

.lx-toast { position: absolute; left: 50%; top: 74%; transform: translate(-50%, -50%); z-index: 3; pointer-events: none; text-align: center; width: min(480px, calc(100% - 36px)); padding: 12px 18px 13px; --tc: rgba(109,255,176,.42); --tcs: var(--mint); background: rgba(11,18,32,.93); backdrop-filter: blur(8px); border: 1px solid var(--tc); border-top: 2px solid var(--tcs); clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%); animation: lx-toast .9s both; }
.lx-toast.wrong { --tc: rgba(255,61,110,.5); --tcs: var(--magenta); animation-duration: 1.6s; }
.lx-toast.breach { --tc: rgba(255,176,32,.5); --tcs: var(--amber); animation-duration: 1.5s; }
.lx-toast.info { --tc: rgba(61,242,255,.42); --tcs: var(--cyan); width: 200px; height: 40px; padding: 0; display: flex; align-items: center; justify-content: center; gap: 9px; background: #060d1d; border-color: var(--tc); }
.lx-toast-tag { display: inline-block; font: 700 9.5px/1 var(--display); letter-spacing: .3em; padding: 3px 7px 3px 10px; color: var(--tcs); border: 1px solid currentColor; }
.lx-toast-en { margin-top: 8px; font: 700 20px/1.2 var(--mono); color: var(--tcs); text-shadow: 0 0 16px var(--tc); overflow-wrap: anywhere; }
.lx-toast.long .lx-toast-en { font-size: 14.5px; line-height: 1.3; }
.lx-toast-zh { margin-top: 5px; font-size: 14px; color: var(--ink); }
.lx-toast-sub { margin-top: 5px; font: 500 11.5px/1.25 var(--mono); color: #b4c6dc; }
.lx-toast.wrong .lx-toast-en { text-decoration: line-through; text-decoration-thickness: 1.5px; }
.lx-toast-right { margin-top: 8px; display: flex; align-items: baseline; justify-content: center; gap: 8px; font: 700 9.5px/1 var(--display); letter-spacing: .2em; color: rgba(109,255,176,.8); }
.lx-toast-right b { font: 700 20px/1.15 var(--mono); letter-spacing: 0; color: var(--mint); text-shadow: 0 0 16px rgba(109,255,176,.55); overflow-wrap: anywhere; }
.lx-toast-ic { width: 18px; height: 18px; flex: none; color: var(--cyan); }
.lx-toast-ic svg { width: 100%; height: 100%; display: block; }
.lx-toast.info .lx-toast-en { margin-top: 0; font: 700 15px/1 var(--display); letter-spacing: .2em; color: var(--cyan); text-shadow: none; }

.lx-banner { position: absolute; left: 0; right: 0; top: 44%; z-index: 3; pointer-events: none; text-align: center; animation: lx-banner 1.7s both; }
.lx-banner span { display: inline-block; padding: 11px 30px 11px 39px; font: 700 26px/1 var(--display); letter-spacing: .34em; color: #fff; text-shadow: 0 0 18px rgba(61,242,255,.8); background: linear-gradient(90deg, rgba(61,242,255,0), rgba(61,242,255,.2) 34%, rgba(61,242,255,.2) 66%, rgba(61,242,255,0)); border-top: 1px solid rgba(61,242,255,.7); border-bottom: 1px solid rgba(61,242,255,.7); }

.lx-overlay { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 18px 16px; overflow: auto; background: linear-gradient(180deg, rgba(3,5,11,.5) 0%, rgba(3,5,11,.68) 24%, rgba(3,5,11,.68) 72%, rgba(3,5,11,0) 100%); animation: lx-fade .3s both; }
.lx-overlay.dim { background: rgba(3,5,11,.74); backdrop-filter: blur(3px); }
.lx-kicker { font: 600 10px/1 var(--display); letter-spacing: .36em; padding-left: .36em; color: var(--cyan); text-shadow: 0 0 12px rgba(61,242,255,.6); animation: lx-rise .5s .04s both; }
.lx-logo { margin-top: 14px; font: 700 italic clamp(34px, 13.5vw, 78px)/.84 var(--display); font: 700 italic clamp(40px, 12.2cqw, 72px)/.84 var(--display); letter-spacing: -.01em; color: #fff; text-shadow: 0 0 26px rgba(61,242,255,.6), 0 0 3px #fff; white-space: nowrap; animation: lx-rise .55s .1s both; }
.lx-logo b { color: var(--cyan); text-shadow: 0 0 26px rgba(61,242,255,.8); font-weight: 700; padding: 0 .03em; }
.lx-logo-cn { margin-top: 13px; font: 800 20px/1 var(--ui); letter-spacing: .62em; margin-right: -.62em; color: var(--ink); animation: lx-rise .55s .16s both; }
.lx-tagline { margin-top: 9px; font-size: 13px; letter-spacing: .06em; color: #c3d2e4; text-shadow: 0 0 10px rgba(3,5,11,.95), 0 0 22px rgba(3,5,11,.85); animation: lx-rise .55s .22s both; }
.lx-decks { margin-top: 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: min(100%, 400px); max-width: calc(100% - 16px); animation: lx-rise .55s .28s both; }
.lx-deck { position: relative; padding: 11px 6px 10px; text-align: center; background: var(--glass) !important; border: 1px solid rgba(130,150,184,.26) !important; clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%); transition: background .15s, border-color .15s; }
.lx-deck:hover { border-color: rgba(61,242,255,.6) !important; }
.lx-deck.on { background: linear-gradient(180deg, rgba(61,242,255,.12), rgba(6,14,30,.9)) !important; border-color: var(--cyan) !important; box-shadow: inset 0 0 18px rgba(61,242,255,.14); }
.lx-deck-t { display: block; font: 700 16px/1 var(--display); letter-spacing: .08em; color: #fff; }
.lx-deck-s { display: block; margin-top: 5px; font-size: 12px; letter-spacing: .02em; color: #a8bcd4; }
.lx-deck.on .lx-deck-s { color: var(--cyan); }
.lx-types { margin-top: 10px; display: flex; gap: 8px; animation: lx-rise .55s .34s both; }
.lx-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; font-size: 12px; letter-spacing: .08em; color: rgba(61,242,255,.85) !important; border: 1px solid rgba(61,242,255,.4) !important; background: rgba(5,11,24,.5) !important; transition: all .15s; }
.lx-chip.on { color: var(--cyan) !important; font-weight: 600; background: rgba(61,242,255,.18) !important; border-color: var(--cyan) !important; box-shadow: inset 0 0 12px rgba(61,242,255,.16); }
.lx-chip.opt { color: rgba(168,188,212,.9) !important; border-color: rgba(130,150,184,.45) !important; border-style: dashed !important; }
.lx-chip.opt.on { color: var(--cyan) !important; border-style: solid !important; border-color: var(--cyan) !important; background: rgba(61,242,255,.18) !important; }
.lx-chip svg { width: 11px; height: 11px; }
.lx-start { margin-top: 20px; position: relative; padding: 14px 40px 14px 46px; font: 700 17px/1 var(--display) !important; letter-spacing: .3em; color: #03121a !important; background: linear-gradient(180deg, #b6fbff, #3df2ff 55%, #17c3dc) !important; clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%); filter: drop-shadow(0 0 14px rgba(61,242,255,.65)); animation: lx-rise .55s .4s both, lx-pulse 1.9s ease-in-out 1s infinite; }
.lx-start small { display: block; margin-top: 6px; font: 700 11px/1 var(--display); letter-spacing: .22em; color: rgba(6,34,48,.9); }
.lx-meta { margin-top: 20px; display: flex; gap: 22px; align-items: center; animation: lx-rise .55s .46s both; }
.lx-stat { text-align: center; }
.lx-stat b { display: block; font: 700 17px/1 var(--display); font-variant-numeric: tabular-nums; color: var(--ink); }
.lx-stat span { display: block; margin-top: 5px; font: 600 9.5px/1 var(--display); letter-spacing: .2em; color: var(--dim); }
.lx-stat.m b { color: #fff; text-shadow: 0 0 12px rgba(61,242,255,.55); }
.lx-stat.m:hover span { color: var(--cyan); }
.lx-toggles { margin-top: 16px; display: flex; gap: 6px; animation: lx-rise .55s .52s both; }
.lx-tg { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; font: 600 10.5px/1 var(--display); letter-spacing: .1em; color: var(--cyan) !important; border: 1px solid rgba(61,242,255,.75) !important; transition: all .15s; }
.lx-tg.off { color: #93a8c0 !important; border-color: rgba(61,242,255,.45) !important; }
.lx-tg-ic { position: relative; display: inline-flex; width: 13px; height: 13px; }
.lx-tg-ic svg { width: 13px; height: 13px; }
.lx-tg-ic.off::after { content: ''; position: absolute; left: -2px; right: -2px; top: 50%; height: 1.5px; margin-top: -.75px; background: #93a8c0; transform: rotate(-45deg); }
.lx-howto { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; row-gap: 7px; margin-top: 14px; font-size: 12px; letter-spacing: .04em; color: #a8bcd4; animation: lx-rise .55s .58s both; }
.lx-howto > span { padding: 0 11px; border-left: 1px solid rgba(130,150,184,.32); white-space: nowrap; }
.lx-howto > span:nth-child(6n+1) { border-left: 0; }
@container (max-width: 620px) { .lx-howto { display: grid; grid-template-columns: repeat(3, auto); justify-content: center; justify-items: center; } .lx-howto > span:nth-child(6n+1) { border-left: 1px solid rgba(130,150,184,.32); } .lx-howto > span:nth-child(3n+1) { border-left: 0; } }

.lx-panel { position: relative; width: min(100%, 400px); padding: 18px 18px 16px; background: linear-gradient(180deg, rgba(9,20,42,.95), rgba(4,9,20,.95)); border: 1px solid rgba(61,242,255,.46); box-shadow: 0 30px 70px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.06); clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px)); animation: lx-panel .35s cubic-bezier(.2,.9,.2,1) both; }
.lx-panel > * { max-width: 100%; }
.lx-panel h2 { margin: 0; font: 700 21px/1 var(--display); letter-spacing: .26em; color: #fff; text-shadow: 0 0 16px rgba(61,242,255,.5); }
.lx-panel h2.bad { color: var(--magenta); text-shadow: 0 0 16px rgba(255,61,110,.5); }
.lx-panel h2.good { color: var(--mint); text-shadow: 0 0 16px rgba(109,255,176,.5); }
.lx-rule { height: 1px; margin-top: 13px; background: linear-gradient(90deg, var(--rc, var(--cyan)), transparent); }
.lx-sub2 { margin-top: 9px; font-size: 11.5px; color: #a8bcd4; }
.lx-btns2 { margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap; }
.lx-btn { flex: 1 1 auto; padding: 11px 14px; font: 700 12px/1 var(--display) !important; letter-spacing: .2em; color: var(--ink) !important; border: 1px solid rgba(130,150,184,.34) !important; background: rgba(8,16,32,.7) !important; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%); transition: all .15s; }
.lx-btn:hover { border-color: var(--cyan) !important; color: #fff !important; }
.lx-btn.pri { color: #03121a !important; background: linear-gradient(180deg, #b6fbff, #3df2ff 55%, #17c3dc) !important; border-color: transparent !important; }
.lx-btn.warn { color: var(--magenta) !important; border-color: rgba(255,61,110,.5) !important; }
.lx-panel .lx-toggles { margin-top: 14px; animation: none; }
.lx-res-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 14px; }
.lx-rank { position: relative; flex: none; width: 96px; height: 96px; display: grid; place-items: center; animation: lx-rank .6s .15s both; }
.lx-rank svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.lx-rank .trk { fill: rgba(6,13,29,.72); stroke: rgba(130,150,184,.26); stroke-width: 1.5; }
.lx-rank .tick { fill: none; stroke: rgba(130,150,184,.42); stroke-width: 4; stroke-dasharray: 1.2 7.5; }
.lx-rank .arc { fill: none; stroke: var(--rc); stroke-width: 3.5; stroke-linecap: round; filter: drop-shadow(0 0 5px var(--rc)); }
.lx-rank b { position: relative; font: 700 italic 46px/.8 var(--display); color: var(--rt, var(--rc)); text-shadow: 0 0 20px rgba(2,6,14,.9); }
.lx-res-k { font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: var(--dim); }
.lx-res-score { margin-top: 6px; font: 700 38px/1 var(--display); font-variant-numeric: tabular-nums; color: var(--amber); text-shadow: 0 0 20px rgba(255,176,32,.55); }
.lx-newbest { display: inline-block; margin-top: 9px; padding: 4px 8px; font: 700 12px/1 var(--display); letter-spacing: .14em; color: #0b1220; background: #ffb020; }
.lx-grid { margin-top: 16px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.lx-cell { padding: 8px 4px 7px; text-align: center; background: rgba(61,242,255,.05); border: 1px solid rgba(61,242,255,.14); }
.lx-cell b { display: block; font: 700 16px/1 var(--display); font-variant-numeric: tabular-nums; color: #fff; }
.lx-cell span { display: block; margin-top: 5px; font: 600 8.5px/1 var(--display); letter-spacing: .14em; color: var(--dim); }
.lx-missed { margin-top: 12px; max-height: 170px; overflow: auto; border-top: 1px solid rgba(61,242,255,.14); scrollbar-width: thin; scrollbar-color: rgba(61,242,255,.3) transparent; }
.lx-missed-h { position: sticky; top: 0; padding: 9px 0 7px; font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: var(--dim); background: #060d1d; }
.lx-row { display: grid; grid-template-columns: 58% 42%; gap: 10px; align-items: baseline; padding: 6px 0; border-bottom: 1px dashed rgba(130,150,184,.14); }
.lx-row.np { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) auto; align-items: center; }
.lx-row b { font: 700 12.5px/1.3 var(--mono); color: var(--magenta); overflow-wrap: anywhere; }
.lx-row span { font-size: 11.5px; color: var(--ink); text-align: right; text-wrap: balance; }
.lx-pips { display: inline-flex; align-items: center; gap: 4px; }
.lx-pips em { margin-right: 2px; font: 700 10px/1 var(--mono); font-style: normal; color: var(--dim); }
.lx-pips i { width: 9px; height: 9px; border-radius: 50%; border: 1px solid rgba(109,255,176,.75); }
.lx-pips i.on { background: var(--mint); box-shadow: 0 0 6px rgba(109,255,176,.6); }
.lx-empty { padding: 14px 0 6px; font-size: 12px; color: var(--mint); }
@container (max-width: 430px) { .lx-btns2 { flex-direction: column; } .lx-btn { flex: none; } .lx-row, .lx-row.np { grid-template-columns: 1fr auto; gap: 2px 10px; } .lx-row b { grid-column: 1 / -1; } .lx-row span { text-align: left; } }

/* ───── Word Lab: the reinforcement card that opens after a miss ───── */
.lx-toast-lab { pointer-events: auto; display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; padding: 7px 13px 7px 11px; font: 700 11.5px/1 var(--display); letter-spacing: .16em; color: #04130c !important; background: linear-gradient(180deg, #b6ffd6, #6dffb0 60%, #3fd98a) !important; border: 0 !important; clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px); }
.lx-toast-lab svg { width: 13px; height: 13px; }
.lx-toast-lab:hover { filter: brightness(1.12); }

.lx-lab { position: absolute; inset: 0; z-index: 6; display: flex; align-items: center; justify-content: center; padding: 14px 12px; background: radial-gradient(120% 90% at 50% 0%, rgba(24,40,86,.9), rgba(3,6,14,.96) 70%); backdrop-filter: blur(6px); animation: lx-fade .22s both; }
.lx-lab-card { position: relative; width: min(100%, 460px); max-height: 100%; overflow: auto; padding: 16px 16px 14px; background: linear-gradient(180deg, rgba(10,20,44,.97), rgba(4,9,20,.98)); border: 1px solid rgba(109,255,176,.42); box-shadow: 0 30px 80px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.07); clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px)); animation: lx-lab-in .42s cubic-bezier(.2,.9,.2,1) both; scrollbar-width: thin; }
.lx-lab-orbit { position: absolute; left: 50%; top: -60px; width: 300px; height: 300px; margin-left: -150px; border-radius: 50%; border: 1px dashed rgba(109,255,176,.18); animation: lx-spin 32s linear infinite; pointer-events: none; }
.lx-lab-orbit::after { content: ''; position: absolute; inset: 34px; border-radius: 50%; border: 1px solid rgba(61,242,255,.14); }
.lx-lab-k { display: flex; align-items: center; gap: 7px; font: 700 9px/1 var(--display); letter-spacing: .3em; color: var(--mint); }
.lx-lab-k i { width: 16px; height: 1px; background: var(--mint); opacity: .6; }
.lx-lab-word { margin-top: 9px; display: flex; align-items: flex-end; gap: 10px; flex-wrap: wrap; }
.lx-lab-word b { font: 700 clamp(27px, 7.4cqw, 38px)/1 var(--mono); letter-spacing: -.01em; color: #fff; text-shadow: 0 0 22px rgba(109,255,176,.5); word-break: break-word; }
.lx-lab-word em { font: 500 12.5px/1.4 var(--mono); font-style: normal; letter-spacing: 0; color: #a8bcd4; padding-bottom: 3px; }
.lx-lab-zh { margin-top: 7px; font-size: 17px; line-height: 1.35; font-weight: 600; color: #eaf6ff; }
.lx-lab-rank { margin-top: 11px; display: flex; align-items: center; gap: 8px; font: 700 9px/1 var(--display); letter-spacing: .2em; color: var(--dim); }
.lx-lab-num { color: #cfe6ff; }
.lx-lab-pct { letter-spacing: .12em; color: rgba(130,150,184,.9); }
.lx-lab-bar { position: relative; flex: 1; min-width: 40px; height: 4px; background: repeating-linear-gradient(90deg, rgba(130,150,184,.2) 0 calc(25% - 1px), rgba(130,150,184,.42) calc(25% - 1px) 25%); overflow: hidden; }
.lx-lab-bar i { position: absolute; left: 0; top: 0; bottom: 0; background: linear-gradient(90deg, var(--mint), var(--cyan)); box-shadow: 0 0 10px rgba(109,255,176,.6); }
.lx-lab-sec { margin-top: 13px; padding-top: 11px; border-top: 1px solid rgba(61,242,255,.12); animation: lx-rise .45s both; }
.lx-lab-sec:nth-of-type(3) { animation-delay: .06s; }
.lx-lab-sec:nth-of-type(4) { animation-delay: .12s; }
.lx-lab-h { display: flex; align-items: center; gap: 6px; font: 700 9px/1 var(--display); letter-spacing: .26em; color: var(--cyan); }
.lx-lab-h::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(61,242,255,.35), transparent); }
.lx-lab-p { margin-top: 8px; font-size: 12.5px; line-height: 1.55; color: #c9d8ea; }
.lx-lab-ex { margin-top: 8px; font: 500 14px/1.5 var(--mono); color: #eaf6ff; }
.lx-lab-ex mark { background: rgba(109,255,176,.2); color: var(--mint); padding: 0 2px; }
.lx-lab-exz { margin-top: 5px; font-size: 12.5px; color: #a8bcd4; }
.lx-lab-chips { margin-top: 9px; display: flex; flex-wrap: wrap; gap: 6px; }
.lx-lab-chip { pointer-events: auto; padding: 5px 9px; font: 600 11px/1 var(--display); letter-spacing: .06em; color: #cfe6ff !important; background: rgba(61,242,255,.08) !important; border: 1px solid rgba(61,242,255,.28) !important; }
.lx-lab-chip b { color: var(--mint); font-weight: 700; margin-right: 4px; }
.lx-lab-chip:hover { border-color: var(--cyan) !important; color: #fff !important; }
.lx-lab-chip.say { display: inline-grid; place-items: center; width: 26px; height: 26px; padding: 0; background: rgba(109,255,176,.1) !important; border-color: rgba(109,255,176,.5) !important; color: var(--mint) !important; }
.lx-lab-chip.say svg { width: 13px; height: 13px; display: block; }
.lx-lab-chip.say:hover { background: rgba(109,255,176,.22) !important; box-shadow: 0 0 14px rgba(109,255,176,.45); }
.lx-lab-spell { margin-top: 12px; padding: 11px 11px 12px; background: rgba(6,14,30,.7); border: 1px solid rgba(109,255,176,.26); }
.lx-lab-h.cnt::after { display: none; }
.lx-lab-h.cnt i { flex: 1; height: 1px; background: linear-gradient(90deg, rgba(61,242,255,.35), transparent); }
.lx-lab-cnt { font: 700 9.5px/1 var(--display) !important; letter-spacing: .16em !important; color: rgba(130,150,184,.95) !important; }
.lx-lab-cnt.ok { color: var(--mint) !important; }
.lx-lab-slot { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; min-height: 32px; }
.lx-lab-slot i { display: grid; place-items: center; width: 30px; height: 32px; font: 700 15px/1 var(--mono); font-style: normal; color: #06121c; background: var(--mint); border: 1px solid transparent; clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px); animation: lx-pop .18s both; }
.lx-lab-slot i.ghost, .lx-lab-slot i.now { background: rgba(10,20,40,.85); color: rgba(130,150,184,.55); border-color: rgba(130,150,184,.42); }
.lx-lab-slot i.now { border-color: var(--mint); color: var(--mint); background: rgba(109,255,176,.1); box-shadow: inset 0 0 12px rgba(109,255,176,.18); }
.lx-lab-slot i.now::after { content: ''; width: 12px; height: 2px; background: var(--mint); box-shadow: 0 0 8px rgba(109,255,176,.8); animation: lx-pulse2 1.1s infinite; }
.lx-lab-bank { margin-top: 9px; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.lx-lab-tile { pointer-events: auto; width: 30px; height: 34px; padding: 0; display: grid; place-items: center; font: 700 15px/1 var(--mono); color: #eaf6ff !important; background: rgba(16,30,56,.95) !important; border: 1px solid rgba(130,150,184,.4) !important; transition: transform .12s, border-color .12s, opacity .12s; }
.lx-lab-tile:hover { border-color: var(--mint) !important; transform: translateY(-2px); }
.lx-lab-tile.used { opacity: .18; pointer-events: none; }
.lx-lab-tile.bad { animation: lx-shake .3s; border-color: var(--magenta) !important; color: var(--magenta) !important; }
.lx-lab-tile.good { border-color: var(--mint) !important; box-shadow: 0 0 14px rgba(109,255,176,.5); }
.lx-lab-foot { margin-top: 12px; display: flex; align-items: center; gap: 8px; }
.lx-lab-hint { flex: 1; font: 600 10px/1.3 var(--display); letter-spacing: .14em; color: var(--dim); }
.lx-lab-hint.ok { color: var(--mint); }
.lx-lab-hint.bad { color: var(--magenta); }
.lx-lab-btn { pointer-events: auto; padding: 9px 15px; font: 700 11px/1 var(--display) !important; letter-spacing: .18em; color: var(--ink) !important; border: 1px solid rgba(130,150,184,.36) !important; background: rgba(8,16,32,.8) !important; }
.lx-lab-btn.pri { color: #03121a !important; background: linear-gradient(180deg, #b6ffd6, #6dffb0) !important; border-color: transparent !important; }
.lx-lab-btn:hover { border-color: var(--mint) !important; color: #fff !important; }
.lx-lab-done { position: absolute; inset: 0; display: grid; place-items: center; padding: 16px; text-align: center; background: rgba(3,8,16,.985); backdrop-filter: blur(5px); animation: lx-fade .18s both; }
.lx-lab-done > div { display: flex; flex-direction: column; align-items: center; padding: 24px 26px 22px; background: radial-gradient(120% 80% at 50% 0%, rgba(109,255,176,.1), rgba(5,11,24,.96) 62%); border: 1px solid rgba(109,255,176,.3); box-shadow: 0 0 44px rgba(109,255,176,.12), inset 0 1px 0 rgba(255,255,255,.06); clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)); animation: lx-pop .34s both; }
.lx-lab-done-ic { display: grid; place-items: center; width: 54px; height: 54px; color: var(--mint); border: 1px solid rgba(109,255,176,.6); border-radius: 50%; box-shadow: 0 0 30px rgba(109,255,176,.35), inset 0 0 22px rgba(109,255,176,.16); }
.lx-lab-done-ic svg { width: 26px; height: 26px; }
.lx-lab-done b { display: block; margin-top: 14px; font: 700 20px/1 var(--display); letter-spacing: .28em; color: var(--mint); text-shadow: 0 0 22px rgba(109,255,176,.7); }
.lx-lab-done-word { margin-top: 13px; font: 700 26px/1.1 var(--mono); color: #fff; text-shadow: 0 0 20px rgba(61,242,255,.45); overflow-wrap: anywhere; }
.lx-lab-done-zh { margin-top: 7px; font-size: 13px; line-height: 1.4; color: #c9d8ea; }
.lx-lab-done-pill { margin-top: 13px; padding: 5px 10px; font: 700 10px/1 var(--display); letter-spacing: .18em; color: var(--mint); background: rgba(109,255,176,.1); border: 1px solid rgba(109,255,176,.42); }
.lx-lab-done .lx-lab-btn { margin-top: 17px; }
@container (max-width: 430px) {
  .lx-lab { padding: 10px 8px; }
  .lx-lab-card { padding: 13px 12px 12px; }
  .lx-lab-zh { font-size: 15px; }
  .lx-lab-ex { font-size: 13px; }
  .lx-lab-slot, .lx-lab-bank { gap: 4px; }
  .lx-lab-slot i, .lx-lab-tile { width: 26px; height: 30px; font-size: 14px; }
}
@container (max-width: 356px) { .lx-lab-pct { display: none; } }

@keyframes lx-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes lx-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes lx-tick { from { transform: scale(1.14); filter: brightness(1.5); } to { transform: none; filter: none; } }
@keyframes lx-prompt { from { opacity: 0; transform: translateY(-8px) scaleY(.92); filter: brightness(2); } to { opacity: 1; transform: none; filter: none; } }
@keyframes lx-toast { 0% { opacity: 0; transform: translate(-50%, -42%); } 12% { opacity: 1; transform: translate(-50%, -50%); } 80% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -54%); } }
@keyframes lx-banner { 0% { opacity: 0; transform: scaleX(.2); } 14% { opacity: 1; transform: scaleX(1.04); } 22% { transform: scaleX(1); } 76% { opacity: 1; } 100% { opacity: 0; transform: scaleX(1.15); } }
@keyframes lx-ready { 0%, 100% { box-shadow: inset 0 0 12px -8px var(--c); } 50% { box-shadow: inset 0 0 22px -2px var(--c); } }
@keyframes lx-pulse { 0%, 100% { filter: drop-shadow(0 0 12px rgba(61,242,255,.55)); } 50% { filter: drop-shadow(0 0 26px rgba(61,242,255,1)); } }
@keyframes lx-pulse2 { 0%, 100% { opacity: 1; } 50% { opacity: .6; } }
@keyframes lx-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-5px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(3px); } }
@keyframes lx-panel { from { opacity: 0; transform: translateY(14px) scale(.97); } to { opacity: 1; transform: none; } }
@keyframes lx-rank { from { opacity: 0; transform: scale(2.2) rotate(-8deg); } to { opacity: 1; transform: none; } }
@keyframes lx-spin { to { transform: rotate(360deg); } }
@keyframes lx-pop { 0% { opacity: 0; transform: scale(.4) translateY(6px); } 60% { opacity: 1; transform: scale(1.12); } 100% { opacity: 1; transform: none; } }
@keyframes lx-lab-in { from { opacity: 0; transform: translateY(18px) scale(.94); filter: brightness(1.6); } to { opacity: 1; transform: none; filter: none; } }
@media (prefers-reduced-motion: reduce) { .lx-root *, .lx-root *::before, .lx-root *::after { animation-duration: .01s !important; animation-iteration-count: 1 !important; transition-duration: .01s !important; } }
`;

    const ICON = {
      pause: 'M5 3.5h2.2v9H5zM8.8 3.5H11v9H8.8z',
      sound: 'M2.5 6h2.6L8.5 3v10L5.1 10H2.5zM10.6 5.4a3.6 3.6 0 010 5.2M12.4 3.6a6 6 0 010 8.8',
      mute: 'M2.5 6h2.6L8.5 3v10L5.1 10H2.5zM10.6 6l3 4M13.6 6l-3 4',
      voice: 'M2.5 3.5h11v8h-6l-3 3v-3h-2z',
      music: 'M6 12.5V4l7-1.5v8.5M6 12.5a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0zM13 11a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0z',
      check: 'M3 8.6l3.2 3.2L13 5',
      freeze: 'M8 1.5v13M2.4 4.8l11.2 6.4M13.6 4.8L2.4 11.2',
      scan: 'M8 2.8a5.2 5.2 0 100 10.4 5.2 5.2 0 000-10.4zM8 6.4a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2zM8 .8v2M8 13.2v2M.8 8h2M13.2 8h2',
      spark: 'M8 1.6l1.6 4.4 4.4 1.6-4.4 1.6L8 13.6 6.4 9.2 2 7.6l4.4-1.6z',
    };
    function Icon({ d, fill }) {
      return h('svg', { viewBox: '0 0 16 16', fill: fill ? 'currentColor' : 'none', stroke: fill ? 'none' : 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d }));
    }
    const K = (text) => h('kbd', { className: 'lx-key' }, text);
    function Toggles({ snap, act }) {
      const items = [['sfx', tr('sfx'), ICON.sound], ['voice', tr('voice'), ICON.voice], ['music', tr('music'), ICON.music]];
      return h('div', { className: 'lx-toggles' }, items.map(([k, label, d]) =>
        h('button', { key: k, className: 'lx-tg' + (snap[k] ? '' : ' off'), onClick: () => act.toggle(k), 'aria-pressed': !!snap[k] },
          h('span', { className: 'lx-tg-ic' + (snap[k] ? '' : ' off') }, h(Icon, { d })), label + ' · ' + tr(snap[k] ? 'on' : 'off'))));
    }
    function Title({ snap, act }) {
      const decks = [['ielts', tr('deckIelts'), tr('deckIeltsSub')], ['toeic', tr('deckToeic'), tr('deckToeicSub')], ['mix', tr('deckMix'), tr('deckMixSub')]];
      const types = [['word', tr('typeWord')], ['phrase', tr('typePhrase')], ['sentence', tr('typeSentence')]];
      return h('div', { className: 'lx-overlay' },
        h('div', { className: 'lx-kicker' }, tr('kicker')),
        h('div', { className: 'lx-logo' }, 'LEXI', h('b', null, '/'), 'STRIKE'),
        h('div', { className: 'lx-logo-cn' }, '词击'),
        h('div', { className: 'lx-tagline' }, tr('tagline')),
        h('div', { className: 'lx-decks' }, decks.map(([id, t, s]) =>
          h('button', { key: id, className: 'lx-deck' + (snap.deck === id ? ' on' : ''), onClick: () => act.setDeck(id), 'aria-pressed': snap.deck === id },
            h('span', { className: 'lx-deck-t' }, t), h('span', { className: 'lx-deck-s' }, s)))),
        h('div', { className: 'lx-types' }, types.map(([id, t]) =>
          h('button', { key: id, className: 'lx-chip' + (snap.types[id] ? ' on' : ''), onClick: () => act.toggleType(id), 'aria-pressed': !!snap.types[id] },
            snap.types[id] ? h(Icon, { d: ICON.check }) : null, t)),
          h('button', { key: 'basic', className: 'lx-chip opt' + (snap.basic ? ' on' : ''), onClick: () => act.toggle('basic'), 'aria-pressed': !!snap.basic, title: tr('basicHint') },
            snap.basic ? h(Icon, { d: ICON.check }) : null, tr('basic'))),
        h('button', { className: 'lx-start', onClick: () => act.start(false) }, tr('start'), h('small', null, tr('startSub'))),
        h('div', { className: 'lx-meta' },
          h('div', { className: 'lx-stat' }, h('b', null, fmt(snap.best)), h('span', null, tr('best'))),
          h('div', { className: 'lx-stat' }, h('b', null, snap.mastered + '/' + snap.total), h('span', null, tr('mastered'))),
          h('button', { className: 'lx-stat m', onClick: act.notebook }, h('b', null, snap.mistakeCount), h('span', null, tr('mistakes')))),
        h(Toggles, { snap, act }),
        h('div', { className: 'lx-howto' }, [tr('howto0'), tr('howto1'), tr('howto2'), h('span', null, K('1'), tr('howto3')), h('span', null, K('2'), tr('howto4')), h('span', null, K('Esc'), tr('howto5'))].map((c, i) => h('span', { key: i }, c))),
      );
    }
    function Power({ kind, snap, act }) {
      const cost = kind === 'freeze' ? FREEZE_COST : SCAN_COST;
      const have = kind === 'freeze' ? snap.freeze : snap.scan;
      const ready = have >= cost && !(kind === 'freeze' && snap.frozen);
      return h('button', {
        className: 'lx-pw' + (ready ? ' ready' : ''),
        style: { '--c': kind === 'freeze' ? '#3df2ff' : '#ffb020', '--p': Math.round((have / cost) * 100) },
        onClick: () => (kind === 'freeze' ? act.freeze() : act.scan()), 'aria-label': tr(kind), title: tr(kind),
      },
        h('span', { className: 'lx-ring' }, h(Icon, { d: ICON[kind] })),
        h('span', { className: 'lx-pw-t' }, h('span', { className: 'lx-pw-n' }, tr(kind)), h('span', { className: 'lx-pw-row' }, K(kind === 'freeze' ? '1' : '2'), ready ? h('span', { className: 'lx-pw-ready' }, tr('ready')) : null)));
    }
    function Toast({ t, snap, act }) {
      if (t.kind === 'info') {
        return h('div', { className: 'lx-toast info', key: t.seq },
          h('span', { className: 'lx-toast-ic' }, h(Icon, { d: t.en === tr('frozen') ? ICON.freeze : ICON.scan })),
          h('div', { className: 'lx-toast-en' }, t.en));
      }
      const tag = t.kind === 'wrong' ? tr('wrong') : t.kind === 'breach' ? tr('breach') : tr('answer');
      const canLab = (t.kind === 'wrong' || t.kind === 'breach') && snap && snap.failId;
      return h('div', { className: 'lx-toast ' + t.kind + (t.en.length > 24 ? ' long' : '') + (canLab ? ' labbable' : ''), key: t.seq },
        h('span', { className: 'lx-toast-tag' }, tag),
        h('div', { className: 'lx-toast-en' }, t.en),
        t.zh ? h('div', { className: 'lx-toast-zh' }, t.zh) : null,
        t.sub ? h('div', { className: 'lx-toast-sub' }, t.sub) : null,
        t.right ? h('div', { className: 'lx-toast-right' }, h('span', null, tr('answer')), h('b', null, t.right)) : null,
        canLab ? h('div', null, h('button', { className: 'lx-toast-lab', onClick: () => act.openLab(snap.failId) }, h(Icon, { d: ICON.spark }), tr('labOpen'))) : null);
    }
    function Hud({ snap, act, hudRef }) {
      const p = snap.prompt;
      const typeKey = p ? (p.type === 'word' ? 'typeWord' : p.type === 'phrase' ? 'typePhrase' : 'typeSentence') : '';
      const lk = snap.lock || { state: 'idle', typed: '' };
      const lockText = lk.state === 'typing' ? tr('lockTyping') : lk.state === 'hit' ? tr('lockHit') : lk.state === 'wrong' ? tr('lockWrong') : tr('target');
      return h(React.Fragment, null,
        h('div', { className: 'lx-hud', ref: hudRef },
          h('div', { className: 'lx-top' },
            h('div', null,
              h('div', { className: 'lx-k' }, tr('score')),
              h('div', { className: 'lx-score', key: snap.scoreSeq }, fmt(snap.score)),
              snap.combo > 0 ? h('div', { className: 'lx-combo' + (snap.combo > 1 ? ' on' : '') }, tr('combo') + ' ×' + snap.combo) : null),
            h('div', { className: 'lx-wave' },
              h('div', { className: 'lx-k' }, tr('wave')),
              h('div', { className: 'lx-wave-v' }, String(snap.level).padStart(2, '0')),
              h('div', { className: 'lx-wave-bar' }, Array.from({ length: WAVE_SIZE }, (_, i) => h('i', { key: i, className: i < snap.progress ? 'on' : '' })))),
            h('div', { className: 'lx-right' },
              h('div', { className: 'lx-k' }, tr('shield')),
              h('div', { className: 'lx-shield', key: 'sh' + snap.shield }, Array.from({ length: MAX_SHIELD }, (_, i) => h('i', { key: i, className: i < snap.shield ? 'on' : '' }))),
              h('div', { className: 'lx-btns' },
                h('button', { className: 'lx-ib', title: tr('sfx'), 'aria-label': tr('sfx'), onClick: () => act.toggle('sfx') }, h(Icon, { d: snap.sfx ? ICON.sound : ICON.mute })),
                h('button', { className: 'lx-ib', title: tr('paused'), 'aria-label': tr('paused'), onClick: act.pause }, h(Icon, { d: ICON.pause, fill: true }))))),
          p ? h('div', { className: 'lx-prompt', key: p.seq, style: { '--pc': TYPE_COLOR[p.type] } },
            h('div', { className: 'lx-tags' },
              h('span', { className: 'lx-tag' }, tr(typeKey)),
              (p.decks && p.decks.length ? p.decks : ['exam']).map((d) => h('span', { className: 'lx-tag q', key: d }, d === 'ielts' ? 'IELTS' : d === 'toeic' ? 'TOEIC' : tr('deckExam'))),
              snap.drill ? h('span', { className: 'lx-tag drill' }, tr('drillTag')) : null,
              h('span', { className: 'lx-target-k ' + lk.state }, lockText, lk.state === 'typing' && lk.typed ? h('span', { className: 'lx-typed' }, '  ' + lk.typed) : null)),
            h('div', { className: 'lx-zh' }, p.zh),
            p.ipa ? h('div', { className: 'lx-sub' }, [p.pos, p.ipa].filter(Boolean).join('  ')) : (p.pos ? h('div', { className: 'lx-sub' }, p.pos) : null),
            h('div', { className: 'lx-lock ' + lk.state }, h('svg', { viewBox: '0 0 38 38', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, 'aria-hidden': true },
              h('circle', { cx: 19, cy: 19, r: 12 }),
              h('circle', { cx: 19, cy: 19, r: 3.2 }),
              h('path', { d: 'M19 2v7M19 29v7M2 19h7M29 19h7' }),
              h('path', { d: 'M19 9.5l2.2 3.8h-4.4z', fill: 'currentColor', stroke: 'none' })))) : null,
          snap.coach && lk.state === 'idle' ? h('div', { className: 'lx-hint', key: 'coach' }, tr('coach')) : null),
        h('div', { className: 'lx-powers' }, h(Power, { kind: 'freeze', snap, act }), h(Power, { kind: 'scan', snap, act })),
        snap.toast ? h(Toast, { t: snap.toast, snap, act }) : null,
        snap.banner ? h('div', { className: 'lx-banner', key: 'b' + snap.banner.seq }, h('span', null, tr('waveBanner', { n: String(snap.banner.n).padStart(2, '0') }))) : null,
      );
    }
    const LAB_LABEL = { 3: 'labF3', p: 'labFp', d: 'labFd', i: 'labFi', s: 'labFs', r: 'labFr', t: 'labFt' };
    const POS_TIP = { n: 'tipN', vt: 'tipV', vi: 'tipV', v: 'tipV', a: 'tipA', adj: 'tipA', adv: 'tipAdv', prep: 'tipPrep', conj: 'tipConj', pron: 'tipPron', num: 'tipNum', pl: 'tipPart', pref: 'tipPart', aux: 'tipPart' };
    const posTip = (pos) => tr(POS_TIP[String(pos || '').toLowerCase().split('.')[0].trim()] || 'tipPart');
    function Lab({ snap, act }) {
      const lab = snap.lab;
      const [idx, setIdx] = useState(0);
      const [wrong, setWrong] = useState(-1);
      const [used, setUsed] = useState({});
      const [done, setDone] = useState(false);
      const [tiles] = useState(() => {
        const letters = (lab && lab.letters) || [];
        const arr = letters.map((ch, i) => ({ ch, k: i + ':' + ch + ':' + Math.random() }));
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
        return arr;
      });
      if (!lab) return null;
      const forms = (lab.forms || '').split(' ').filter(Boolean).map((pair) => {
        const i = pair.indexOf(':');
        return { k: pair.slice(0, i), v: pair.slice(i + 1) };
      });
      const denom = lab.maxRank || lab.total || 0;
      const rankPct = lab.rank && denom ? clamp(Math.round(100 - (lab.rank / denom) * 100), 3, 100) : (lab.rank ? 100 : 0);
      const rankTop = lab.rank && denom ? Math.min(100, (lab.rank / denom) * 100) : 0;
      const topTxt = rankTop < 10 ? rankTop.toFixed(1) : String(Math.round(rankTop));
      const tap = (tile, i) => {
        if (used[i] || done) return;
        if (lab.letters[idx] === tile.ch) {
          const next = idx + 1;
          const u = Object.assign({}, used, { [i]: true });
          setUsed(u);
          setIdx(next);
          setWrong(-1);
          act.speak(lab.en);
          if (next >= lab.letters.length) {
            setDone(true);
            act.labPass(lab.id, true);
            setTimeout(() => act.closeLab(), 2600);
          }
        } else {
          setWrong(i);
          act.labPass(lab.id, false);
          setTimeout(() => setWrong(-1), 340);
        }
      };
      const exParts = lab.ex ? lab.ex.split(new RegExp('(' + lab.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i')) : [];
      return h('div', { className: 'lx-lab' },
        h('div', { className: 'lx-lab-card' },
          h('div', { className: 'lx-lab-orbit' }),
          h('div', { className: 'lx-lab-k' }, h('i'), tr('labKicker')),
          h('div', { className: 'lx-lab-word' },
            h('b', null, lab.en),
            lab.ipa ? h('em', null, [lab.pos, '/' + lab.ipa + '/'].filter(Boolean).join(' ')) : (lab.pos ? h('em', null, lab.pos) : null),
            h('button', { className: 'lx-lab-chip say', onClick: () => act.speak(lab.en), title: tr('labSpeak'), 'aria-label': tr('labSpeak') }, h(Icon, { d: ICON.sound }))),
          h('div', { className: 'lx-lab-zh' }, lab.zh),
          lab.rank ? h('div', { className: 'lx-lab-rank' },
            h('span', null, tr('labRank')),
            h('span', { className: 'lx-lab-bar', title: '#' + lab.rank + (lab.total ? ' / ' + lab.total : '') }, h('i', { style: { width: rankPct + '%' } })),
            h('span', { className: 'lx-lab-num' }, '#' + lab.rank),
            denom ? h('span', { className: 'lx-lab-pct' }, tr('labPct', { n: topTxt })) : null) : null,
          h('div', { className: 'lx-lab-sec' },
            h('div', { className: 'lx-lab-h' }, tr('labMeaning')),
            h('div', { className: 'lx-lab-p' }, lab.def || posTip(lab.pos)),
            h('div', { className: 'lx-lab-chips' }, (lab.decks || []).map((d) => h('span', { className: 'lx-lab-chip', key: d }, d === 'ielts' ? 'IELTS' : d === 'toeic' ? 'TOEIC' : tr('deckExam'))))),
          (forms.length || (lab.kin && lab.kin.length)) ? h('div', { className: 'lx-lab-sec' },
            h('div', { className: 'lx-lab-h' }, tr('labUsage')),
            forms.length ? h('div', { className: 'lx-lab-chips' }, forms.map((f) => h('button', { className: 'lx-lab-chip', key: f.k + f.v, onClick: () => act.speak(f.v) }, h('b', null, tr(LAB_LABEL[f.k] || 'labFs')), f.v))) : null,
            lab.kin && lab.kin.length ? h('div', { className: 'lx-lab-p' }, tr('labKin') + ' ' + lab.kin.join(' · ')) : null) : null,
          h('div', { className: 'lx-lab-sec' },
            h('div', { className: 'lx-lab-h' }, tr('labExample')),
            lab.ex
              ? h('div', null,
                h('div', { className: 'lx-lab-ex' }, exParts.map((part, i) => (part.toLowerCase() === lab.en.toLowerCase() ? h('mark', { key: i }, part) : part))),
                h('div', { className: 'lx-lab-exz' }, lab.exzh))
              : h('div', { className: 'lx-lab-p' }, tr('labNoExample'))),
          h('div', { className: 'lx-lab-spell' },
            h('div', { className: 'lx-lab-h cnt' },
              h('span', null, tr('labSpell')),
              h('i'),
              h('span', { className: 'lx-lab-cnt' + (done ? ' ok' : '') }, Math.min(idx, lab.letters.length) + '/' + lab.letters.length)),
            h('div', { className: 'lx-lab-slot' }, lab.letters.map((ch, i) => (i < idx
              ? h('i', { key: i, className: 'on' }, ch)
              : h('i', { key: i, className: i === idx && !done ? 'now' : 'ghost' }, '·')))),
            h('div', { className: 'lx-lab-bank' }, tiles.map((tile, i) => h('button', {
              key: tile.k,
              className: 'lx-lab-tile' + (used[i] ? ' used' : '') + (wrong === i ? ' bad' : ''),
              onClick: () => tap(tile, i), 'aria-label': tile.ch,
            }, tile.ch)))),
          h('div', { className: 'lx-lab-foot' },
            h('div', { className: 'lx-lab-hint' + (done ? ' ok' : '') }, done ? tr('labPass') : tr('labSpellHint')),
            h('button', { className: 'lx-lab-btn', onClick: () => act.closeLab() }, tr('labSkip'))),
          done ? h('div', { className: 'lx-lab-done' },
            h('div', null,
              h('span', { className: 'lx-lab-done-ic' }, h(Icon, { d: ICON.check })),
              h('b', null, tr('labDone')),
              h('span', { className: 'lx-lab-done-word' }, lab.en),
              h('span', { className: 'lx-lab-done-zh' }, lab.zh),
              h('span', { className: 'lx-lab-done-pill' }, tr('labMastery')),
              h('button', { className: 'lx-lab-btn pri', onClick: () => act.closeLab() }, tr('labSkip')))) : null));
    }
    function Pause({ snap, act }) {
      return h('div', { className: 'lx-overlay dim' },
        h('div', { className: 'lx-panel' },
          h('h2', null, tr('paused')),
          h('div', { className: 'lx-sub2' }, snap.short ? tr('tooShort') : [tr('pausedHint0'), K('P'), tr('pausedHint1'), K('Esc'), tr('pausedHint2')]),
          h('div', { className: 'lx-btns2' },
            h('button', { className: 'lx-btn pri', onClick: act.resume }, tr('resume')),
            h('button', { className: 'lx-btn', onClick: act.restart }, tr('restart')),
            h('button', { className: 'lx-btn', onClick: act.quit }, tr('quit'))),
          h(Toggles, { snap, act })));
    }
    function Notebook({ snap, act }) {
      const list = snap.notebook;
      return h('div', { className: 'lx-overlay dim' },
        h('div', { className: 'lx-panel' },
          h('h2', null, tr('notebookTitle')),
          h('div', { className: 'lx-sub2' }, tr('notebookHint')),
          list.length
            ? h('div', { className: 'lx-missed' }, list.map((it) => h('div', { className: 'lx-row np', key: it.id },
              h('b', null, it.en),
              h('span', null, it.zh),
              h('span', { className: 'lx-pips', title: it.ok + '/2' }, h('em', null, it.ok + '/2'), h('i', { className: it.ok >= 1 ? 'on' : '' }), h('i')))))
            : h('div', { className: 'lx-empty' }, tr('notebookEmpty')),
          h('div', { className: 'lx-btns2' },
            h('button', { className: 'lx-btn', onClick: act.closeNotebook }, tr('back')),
            list.length ? h('button', { className: 'lx-btn pri', onClick: () => act.start(true) }, tr('drill')) : null,
            list.length ? h('button', { className: 'lx-btn warn', onClick: act.clearMistakes }, tr('clear')) : null)));
    }
    const RING = 2 * Math.PI * 44;
    function Results({ snap, act }) {
      const r = snap.results;
      if (!r) return null;
      const cell = (v, k) => h('div', { className: 'lx-cell' }, h('b', null, v), h('span', null, k));
      return h('div', { className: 'lx-overlay dim' },
        h('div', { className: 'lx-panel', style: { '--rc': { S: '#ffb020', A: '#3df2ff', B: '#6dffb0', C: '#8296b8' }[r.rank], '--rt': { S: '#ffcf70', A: '#a8f6ff', B: '#b6ffd6', C: '#dbe8fa' }[r.rank] } },
          h('h2', { className: r.cleared ? 'good' : 'bad' }, tr(r.cleared ? 'cleared' : 'over')),
          h('div', { className: 'lx-rule' }),
          h('div', { className: 'lx-res-top' },
            h('div', null,
              h('div', { className: 'lx-res-k' }, tr('score')),
              h('div', { className: 'lx-res-score' }, fmt(r.score)),
              r.best ? h('div', { className: 'lx-newbest' }, tr('newBest')) : null),
            h('div', { className: 'lx-rank', title: tr('rank') },
              h('svg', { viewBox: '0 0 100 100', 'aria-hidden': true },
                h('circle', { className: 'trk', cx: 50, cy: 50, r: 44 }),
                h('circle', { className: 'tick', cx: 50, cy: 50, r: 36 }),
                h('circle', { className: 'arc', cx: 50, cy: 50, r: 44, strokeDasharray: (RING * Math.max(1, r.acc) / 100).toFixed(1) + ' ' + RING.toFixed(1), transform: 'rotate(-90 50 50)' })),
              h('b', null, r.rank))),
          h('div', { className: 'lx-grid' }, cell(r.acc + '%', tr('accuracy')), cell('×' + r.maxCombo, tr('maxCombo')), cell(String(r.level).padStart(2, '0'), tr('reached')), cell(r.correct + '/' + r.asked, tr('hits'))),
          h('div', { className: 'lx-missed' },
            h('div', { className: 'lx-missed-h' }, tr('missedTitle') + ' · ' + r.missed.length),
            r.missed.length
              ? r.missed.map((it) => h('div', { className: 'lx-row', key: it.id }, h('b', null, it.en), h('span', null, it.zh)))
              : h('div', { className: 'lx-empty' }, tr('noneMissed'))),
          h('div', { className: 'lx-btns2' },
            h('button', { className: 'lx-btn pri', onClick: () => act.start(snap.drill) }, tr('again')),
            snap.mistakeCount ? h('button', { className: 'lx-btn', onClick: () => act.start(true) }, tr('drill')) : null,
            h('button', { className: 'lx-btn', onClick: act.quit }, tr('quit')))));
    }

    const DEBUG = typeof window !== 'undefined' && (window.__LEXI_DEBUG__ === true || /[?&]lexi-debug\b/.test(location.search));
    function LexiStrikeBody({ useTabInfo }) {
      const info = useTabInfo();
      const snap = useSyncExternalStore(uiSub, uiGet);
      const [, bump] = useState(0);
      const rootRef = useRef(null);
      const canvasRef = useRef(null);
      const hudRef = useRef(null);
      const focusRoot = () => { const el = rootRef.current; if (el && document.activeElement !== el) el.focus({ preventScroll: true }); };
      useEffect(() => (localeStore ? localeStore.subscribe(() => bump((n) => n + 1)) : undefined), []);
      useEffect(() => {
        const root = rootRef.current;
        attach(canvasRef.current);
        const measure = () => {
          const r = root.getBoundingClientRect();
          resize(Math.max(220, Math.round(r.width)), Math.max(300, Math.round(r.height)), Math.min(2, window.devicePixelRatio || 1));
          if (hudRef.current) setHud(Math.round(hudRef.current.getBoundingClientRect().bottom - r.top));
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(root);
        let raf = 0;
        let last = performance.now();
        const loop = (now) => {
          raf = requestAnimationFrame(loop);
          const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
          last = now;
          if (!G.visible) return;
          if (G.hitStop > 0) { G.hitStop -= dt; update(dt * 0.06); } else update(dt);
          render();
        };
        raf = requestAnimationFrame(loop);
        // Progress is saved shortly after each answer; flush it when the page is hidden or closed.
        const flush = () => { if (saveTimer) persist(); };
        window.addEventListener('pagehide', flush);
        document.addEventListener('visibilitychange', flush);
        if (DEBUG) window.__lexi = { G, SAVE, UI, ITEMS, start: startRun, hitEnemy, killEnemy, explode, breach, gameOver, useFreeze, useScan, ask, typeKey, unlock, update, render, toast, banner, uiSet, togglePause, quit, openLab, closeLab, labResult };
        return () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          window.removeEventListener('pagehide', flush);
          document.removeEventListener('visibilitychange', flush);
          flush();
          musicStop();
          if (DEBUG) delete window.__lexi;
        };
      }, []);
      useEffect(() => { setActive(info.tab.visible, G.focused); }, [info.tab.visible]);
      useLayoutEffect(() => {
        const root = rootRef.current;
        if (hudRef.current && root) setHud(Math.round(hudRef.current.getBoundingClientRect().bottom - root.getBoundingClientRect().top));
      }, [snap.prompt, snap.mode]);
      const act = useMemo(() => ({
        start(drill) { if (startRun(drill)) requestAnimationFrame(focusRoot); },
        setDeck(id) { SAVE.set.deck = id; persist(); sfx.click(); uiSet(uiStats()); },
        toggleType(id) {
          const t = SAVE.set.types;
          if (t[id] && Object.keys(t).filter((k) => t[k]).length <= 1) return;
          t[id] = !t[id];
          persist();
          sfx.click();
          uiSet(uiStats());
        },
        toggle(key) {
          SAVE.set[key] = !SAVE.set[key];
          persist();
          auResume();
          sfx.click();
          if (key === 'music') musicSync();
          uiSet(uiStats());
        },
        pause() { togglePause(); },
        resume() { if (G.mode === 'paused') togglePause(); requestAnimationFrame(focusRoot); },
        restart() { startRun(!!(G.run && G.run.drill)); requestAnimationFrame(focusRoot); },
        quit() { quit(); requestAnimationFrame(focusRoot); },
        notebook() { G.mode = 'notebook'; sfx.click(); uiSet({ mode: 'notebook' }); },
        closeNotebook() { G.mode = 'title'; sfx.click(); uiSet(Object.assign({ mode: 'title' }, uiStats())); },
        clearMistakes() { SAVE.mistakes = {}; persist(); sfx.click(); uiSet(uiStats()); },
        freeze() { useFreeze(); requestAnimationFrame(focusRoot); },
        scan() { useScan(); requestAnimationFrame(focusRoot); },
        openLab(id) { openLab(ITEMS_BY_ID[id] || (G.q && G.q.target)); },
        closeLab() { closeLab(); requestAnimationFrame(focusRoot); },
        labPass(id, ok) { labResult(id, ok); },
        speak(text) { auResume(); speak(text); },
      }), []);
      const onKey = (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.keyCode === 229) return;
        const k = e.key;
        const onRoot = e.target === rootRef.current;
        if (snap.mode === 'title') { if (k === 'Enter' && onRoot) { e.preventDefault(); act.start(false); } return; }
        if (snap.mode === 'notebook') { if (k === 'Escape') { e.preventDefault(); act.closeNotebook(); } return; }
        if (snap.mode === 'lab') { if (k === 'Escape') { e.preventDefault(); act.closeLab(); } return; }
        if (snap.mode === 'over') { if (k === 'Enter' && onRoot) { e.preventDefault(); act.start(snap.drill); } return; }
        if (snap.mode === 'paused') {
          if (k === 'Escape' || k === 'Enter' || k === 'p' || k === 'P') { e.preventDefault(); act.resume(); }
          return;
        }
        if (snap.mode !== 'playing') return;
        if (k === 'Escape') { e.preventDefault(); if (G.lock) unlock(); else act.pause(); return; }
        if (k === 'Backspace') { e.preventDefault(); unlock(); return; }
        if (k === '1') { e.preventDefault(); useFreeze(); return; }
        if (k === '2' || k === 'Tab') { e.preventDefault(); useScan(); return; }
        if (k === ' ') { e.preventDefault(); return; }
        if (k.length === 1) {
          const ch = k.toLowerCase();
          if (/[a-z0-9]/.test(ch)) { e.preventDefault(); auResume(); typeKey(ch); }
        }
      };
      const ptr = (e) => {
        const r = canvasRef.current.getBoundingClientRect();
        G.ptr.x = e.clientX - r.left;
        G.ptr.y = e.clientY - r.top;
        G.ptr.inside = true;
      };
      return h('div', {
        className: 'lx-root' + (snap.mode === 'playing' ? ' lx-playing' : ''), 'data-lexi-strike': 'root', ref: rootRef, tabIndex: 0,
        onKeyDown: onKey,
        onFocus: () => setActive(G.visible, true),
        onBlur: (e) => { const root = e.currentTarget; setTimeout(() => { if (!root.contains(document.activeElement)) setActive(G.visible, false); }, 0); },
        onPointerDown: () => { auResume(); focusRoot(); },
      },
        h('style', null, CSS),
        h('canvas', {
          className: 'lx-canvas', ref: canvasRef,
          onPointerMove: ptr,
          onPointerDown: (e) => { if (e.button !== 0) return; ptr(e); G.ptr.down = true; e.preventDefault(); fire(); },
          onPointerUp: () => { G.ptr.down = false; },
          onPointerCancel: () => { G.ptr.down = false; },
          onPointerLeave: () => { G.ptr.inside = false; G.ptr.down = false; },
          onContextMenu: (e) => e.preventDefault(),
        }),
        snap.mode === 'playing' || snap.mode === 'paused' || snap.mode === 'over' || snap.mode === 'lab' ? h(Hud, { snap, act, hudRef }) : null,
        snap.mode === 'title' ? h(Title, { snap, act }) : null,
        snap.mode === 'notebook' ? h(Notebook, { snap, act }) : null,
        snap.mode === 'paused' ? h(Pause, { snap, act }) : null,
        snap.mode === 'over' ? h(Results, { snap, act }) : null,
        snap.mode === 'lab' ? h(Lab, { snap, act }) : null,
      );
    }
