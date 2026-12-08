import{n as m,t as l}from"./main-3FGQLQWZ.js";import"./chunk-D9NfwcEr.js";import"./chunk-BNRIp96H.js";var Ut=`TractorBeam`;var Gt=`tractorbeam`;var Kt=!1;var Yt=!0;var Xt={class:`scope-page tractor`};var Vt=`/* Shared/console.css */
/* Shared look of the bridge consoles (Helm Control, Navigation Control). The map fills the window and
   every control floats over it. All sizes are in rem and the root font size follows the window, so a
   console scales as one piece from an iPad (portrait or landscape) up to a 4K monitor. */
:root {
  color-scheme: dark;
  --bg: #02070f;
  --panel: rgba(5, 16, 31, 0.84);
  --panel-solid: #06111f;
  --edge: rgba(70, 160, 240, 0.55);
  --edge-soft: rgba(70, 160, 240, 0.22);
  --glow: rgba(47, 184, 255, 0.35);
  --cyan: #4fd6ff;
  --blue: #1a6fe6;
  --blue-hi: #3b97ff;
  --text: #e4f2ff;
  --muted: #92b2cd;
  --dim: #5c7b97;
  --red: #ff4f4f;
  --green: #4fe08d;
  --amber: #ffb648;
  --pad: 1rem;
  --top-h: 4.6rem;
  --left-w: 15rem;
  --right-w: 19.5rem;
  --dock-h: 6.9rem;
  font-size: clamp(9px, min(1.25vw, 2vh), 46px);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
}
@media (orientation: portrait) {
  :root {
    font-size: clamp(9px, min(2.08vw, 1.56vh), 46px);
    --left-w: 14rem;
    --right-w: 17.5rem;
  }
}
* { box-sizing: border-box; }
html, .mps-console { height: 100%; }
/* A console, not a document: holding a control on a touch screen must not select text, pop up the
   copy callout or the magnifier, or start dragging an image. */
.mps-console { margin: 0; overflow: hidden; background: var(--bg); -webkit-tap-highlight-color: transparent; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
img { -webkit-user-drag: none; }
[hidden] { display: none !important; }
button, select, input { font: inherit; color: inherit; }
svg { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

button {
  min-height: 2.75rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--edge);
  border-radius: 0.5rem;
  background: rgba(9, 28, 52, 0.85);
  color: var(--text);
  font-size: 0.8rem;
  letter-spacing: 0.09em;
  cursor: pointer;
  touch-action: manipulation;
}
button:hover:not(:disabled) { border-color: var(--cyan); box-shadow: 0 0 0.6rem var(--glow); }
button:focus-visible, [tabindex]:focus-visible, a:focus-visible, select:focus-visible { outline: 2px solid var(--cyan); outline-offset: 2px; }
button:disabled { opacity: 0.38; cursor: not-allowed; }
button.primary { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); border-color: #63b4ff; box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25); }
button.danger { color: #ffd0c4; background: rgba(70, 22, 18, 0.85); border-color: #a5513f; }
.icon-btn { display: inline-grid; place-items: center; padding: 0; width: 2.9rem; min-height: 2.9rem; }
.icon-btn svg { width: 1.5rem; height: 1.5rem; }
.icon-btn.small { width: 2.3rem; min-height: 2.3rem; border-color: transparent; background: transparent; }
.icon-btn.small svg { width: 1.2rem; height: 1.2rem; }

/* \u2500\u2500 Map \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#map { position: fixed; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
.map-blank, .srs-blank { position: fixed; inset: 0; display: grid; place-content: center; gap: 0.6rem; text-align: center; pointer-events: none; color: var(--amber); }
.map-blank b, .srs-blank b { font-size: 1.3rem; letter-spacing: 0.18em; font-weight: 600; }
.map-blank span, .srs-blank span { color: var(--muted); font-size: 1rem; }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.panel {
  position: relative;
  pointer-events: auto;
  background: var(--panel);
  border: 1px solid var(--edge);
  border-radius: 0.9rem;
  box-shadow: 0 0 1.4rem rgba(20, 110, 220, 0.18), inset 0 0 1.2rem rgba(40, 140, 255, 0.07);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  padding: 1rem;
}
.panel h2, .modal h2 { margin: 0; font-size: 0.95rem; font-weight: 500; letter-spacing: 0.16em; color: var(--text); }
small { font-size: 0.7rem; letter-spacing: 0.12em; color: var(--muted); }

.col { position: fixed; top: calc(var(--top-h) + 0.6rem); bottom: var(--pad); display: flex; flex-direction: column; gap: 0.9rem; pointer-events: none; z-index: 2; }
.col.left { left: var(--pad); width: var(--left-w); }
.col.right { right: var(--pad); width: var(--right-w); align-items: flex-end; }
@media (orientation: portrait) {
  .col.left, .col.right { bottom: calc(var(--dock-h) + 0.4rem); }
  .topbar { gap: 0.6rem; }
  .brand span { display: none; }
  .scan-tabs button { min-width: 6.5rem; }
  .topright { gap: 0.7rem; }
  .clock, .ship-state { padding-right: 0.7rem; }
  .clock small { white-space: nowrap; }
}

/* \u2500\u2500 Top bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.topbar {
  position: fixed; top: 0; left: 0; right: 0; height: var(--top-h); z-index: 3;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 0 var(--pad);
  background: linear-gradient(180deg, rgba(2, 8, 18, 0.92), rgba(2, 8, 18, 0.55));
}
.topbar::after {
  content: ''; position: absolute; left: var(--pad); right: var(--pad); bottom: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--edge) 12%, var(--edge) 88%, transparent);
}
.brand { display: flex; align-items: center; gap: 0.9rem; color: var(--cyan); text-decoration: none; min-height: 2.75rem; }
.brand img { width: 3rem; height: 3rem; display: block; }
.brand span { font-size: 1.15rem; font-weight: 700; letter-spacing: 0.2em; }
.scan { display: grid; justify-items: center; gap: 0.25rem; }
.scan-tabs { display: flex; padding: 0.2rem; border: 1px solid var(--edge); border-radius: 0.7rem; background: rgba(4, 14, 28, 0.9); }
.scan-tabs button { min-width: 8.5rem; border: 0; background: transparent; font-weight: 600; font-size: 0.95rem; letter-spacing: 0.14em; }
.scan-tabs button.active { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); }
.scan-caption { font-size: 0.65rem; letter-spacing: 0.16em; color: var(--dim); white-space: nowrap; }
.topright { display: flex; align-items: center; justify-content: flex-end; gap: 1.1rem; }
.clock { display: grid; text-align: left; line-height: 1.25; padding-right: 1.1rem; border-right: 1px solid var(--edge-soft); }
.clock small { color: var(--text); font-size: 0.72rem; white-space: nowrap; }
.clock b { font-size: 1rem; letter-spacing: 0.12em; font-variant-numeric: tabular-nums; }
.ship-state { display: flex; align-items: center; gap: 0.45rem; color: var(--cyan); font-size: 0.7rem; letter-spacing: 0.14em; padding-right: 1.1rem; border-right: 1px solid var(--edge-soft); }
.ship-state svg { width: 1.6rem; height: 1.6rem; }
.ship-state[data-state="AT WARP"] { color: #9fd0ff; text-shadow: 0 0 0.5rem var(--blue-hi); }
#menuBtn { border-color: transparent; background: transparent; }
#menuBtn svg { width: 1.9rem; height: 1.9rem; }

.seg { display: flex; padding: 0.18rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; background: rgba(2, 10, 20, 0.7); }
.seg button { flex: 1; min-width: 0; border: 0; background: transparent; padding: 0.45rem 0.3rem; font-size: 0.82rem; }
.seg button.active, .seg button[aria-selected="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.45); }
.bar { height: 0.45rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); overflow: hidden; }
.bar i { display: block; height: 100%; width: 0; background: linear-gradient(90deg, var(--blue-hi), var(--cyan)); box-shadow: 0 0 0.6rem var(--cyan); }

/* \u2500\u2500 Vertical sliders \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vslider { position: relative; touch-action: none; cursor: pointer; user-select: none; -webkit-user-select: none; outline: none; }
.vslider[aria-disabled="true"] { cursor: not-allowed; opacity: 0.45; }
.vs-body { position: absolute; inset: 1.25rem 0; }
.vs-tube { position: absolute; inset: 0 22%; border: 1px solid var(--edge); border-radius: 1.4rem; background: linear-gradient(180deg, rgba(10, 35, 66, 0.75), rgba(3, 12, 24, 0.85)); box-shadow: inset 0 0 1rem rgba(40, 140, 255, 0.18); }
.vs-fill { position: absolute; left: calc(50% - 1.5px); bottom: 0; width: 3px; border-radius: 3px; background: var(--cyan); box-shadow: 0 0 0.6rem var(--cyan), 0 0 1.2rem var(--blue-hi); }
.vs-limit { position: absolute; left: 22%; right: 22%; top: 0; background: repeating-linear-gradient(135deg, rgba(255, 90, 90, 0.18) 0 0.3rem, transparent 0.3rem 0.6rem); border-radius: 1.4rem 1.4rem 0 0; pointer-events: none; }
.vs-floor { position: absolute; left: 22%; right: 22%; bottom: 0; background: repeating-linear-gradient(135deg, rgba(255, 182, 72, 0.22) 0 0.3rem, transparent 0.3rem 0.6rem); border-top: 1px solid rgba(255, 182, 72, 0.7); border-radius: 0 0 1.4rem 1.4rem; pointer-events: none; }
.vs-tick { position: absolute; left: 0; right: 0; height: 0; display: flex; justify-content: center; align-items: center; pointer-events: none; }
.vs-tick::before { content: ''; width: 0.9rem; height: 1px; background: rgba(150, 190, 220, 0.45); }
.vs-tick b { position: absolute; padding: 0 0.3rem; border-radius: 0.3rem; background: #071a31; font-size: 0.9rem; font-weight: 500; line-height: 1.25; color: var(--text); font-variant-numeric: tabular-nums; }
.vs-tick.major::before { display: none; }
.vs-thumb { position: absolute; left: 4%; right: 4%; height: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.vs-thumb::before { content: ''; position: absolute; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--cyan) 18%, var(--cyan) 82%, transparent); box-shadow: 0 0 0.6rem var(--cyan); }
.vs-thumb::after { content: ''; position: absolute; left: -0.1rem; border: 0.35rem solid transparent; border-right-color: var(--cyan); transform: translateX(-50%); filter: drop-shadow(0 0 0.3rem var(--cyan)); }
.vs-thumb i { position: relative; width: 2.3rem; height: 2.3rem; border-radius: 50%; background: radial-gradient(circle at 50% 45%, #bff1ff 0 22%, #4cc3ff 40%, #1268d8 72%); border: 2px solid #c8f3ff; box-shadow: 0 0 0.8rem var(--cyan), 0 0 1.8rem rgba(47, 160, 255, 0.6); }
.vs-value { position: absolute; top: 0; left: 0; right: 0; text-align: center; font-size: 0.75rem; letter-spacing: 0.12em; color: var(--cyan); }
.vslider:focus-visible .vs-tube { outline: 2px solid var(--cyan); outline-offset: 2px; }

/* Range slider: narrow track on the left, labels on the right */
.range { flex: 1; min-height: 0; width: 11.5rem; display: flex; flex-direction: column; gap: 0.6rem; }
.range-slider { flex: 1; min-height: 6rem; }
.range-slider .vs-body { inset: 0.9rem 0; }
.range-slider .vs-tube { inset: 0 auto 0 0.4rem; width: 1.4rem; border-radius: 1rem; }
.range-slider .vs-limit, .range-slider .vs-floor { left: 0.4rem; right: auto; width: 1.4rem; }
.range-slider .vs-limit { border-radius: 1rem 1rem 0 0; }
.range-slider .vs-floor { border-radius: 0 0 1rem 1rem; }
.range-slider .vs-fill { left: calc(0.4rem + 0.7rem - 1.5px); }
.range-slider .vs-tick { justify-content: flex-start; left: 2.6rem; }
.range-slider .vs-tick::before { width: 0.45rem; }
.range-slider .vs-tick.major::before { display: block; width: 0.9rem; background: rgba(190, 220, 245, 0.7); }
.range-slider .vs-tick b { position: static; padding: 0; background: none; margin-left: 0.6rem; font-size: 0.78rem; white-space: nowrap; color: var(--muted); }
.range-slider .vs-tick.current b { color: var(--text); font-weight: 600; }
.range-slider .vs-thumb { left: 0; right: auto; width: 2.2rem; }
.range-slider .vs-thumb::before, .range-slider .vs-thumb::after { display: none; }
.range-slider .vs-thumb i { width: 1.9rem; height: 1.9rem; }
.range-slider .vs-value { display: none; }


/* \u2500\u2500 Target panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.target { width: 100%; flex: none; display: grid; gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.thead { display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.55rem; border-bottom: 1px solid var(--edge-soft); }
.thead h2 { font-size: 0.85rem; }
.tname { display: grid; grid-template-columns: auto 1fr; gap: 0.9rem; align-items: start; }
.tname i, .target-chip i { width: 1rem; height: 1rem; border-radius: 50%; margin-top: 0.45rem; background: var(--dot, var(--red)); box-shadow: 0 0 0.7rem var(--dot, var(--red)); }
.tname h3 { margin: 0; font-size: 1.45rem; font-weight: 500; line-height: 1.2; overflow-wrap: anywhere; }
.tname p { margin: 0.2rem 0 0; font-size: 0.88rem; color: var(--muted); }
.tnote { margin: 0; font-size: 0.72rem; line-height: 1.45; color: var(--amber); }
.tcalc { display: grid; gap: 0.4rem; }
/* Label and value rows in a panel */
.rows { margin: 0; display: grid; }
.rows div { display: flex; justify-content: space-between; gap: 0.8rem; padding: 0.45rem 0; border-bottom: 1px solid var(--edge-soft); }
.rows dt { font-size: 0.72rem; letter-spacing: 0.1em; color: var(--muted); }
.rows dd { margin: 0; font-size: 0.85rem; font-variant-numeric: tabular-nums; text-align: right; }
.tactions { display: grid; grid-template-columns: 1fr auto; gap: 0.6rem; }
.popover { position: absolute; right: 1rem; bottom: 4.2rem; z-index: 4; display: grid; min-width: 15rem; padding: 0.4rem; border: 1px solid var(--edge); border-radius: 0.7rem; background: var(--panel-solid); box-shadow: 0 0.6rem 2rem rgba(0, 0, 0, 0.6); }
.popover button { border: 0; background: transparent; text-align: left; letter-spacing: 0.03em; font-size: 0.85rem; }
.popover button:hover:not(:disabled) { background: rgba(40, 110, 200, 0.25); box-shadow: none; }
.target.collapsed { visibility: hidden; }
.target-chip { position: absolute; top: 0; right: 0; pointer-events: auto; display: flex; align-items: center; gap: 0.6rem; max-width: 100%; background: var(--panel); }
.target-chip i { margin: 0; width: 0.7rem; height: 0.7rem; }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); z-index: 2; height: var(--dock-h);
  display: flex; align-items: flex-start; justify-content: center; gap: 0.45rem; padding: 0.75rem 2.4rem 0;
  filter: drop-shadow(0 0 0.8rem rgba(20, 110, 220, 0.3));
}
.dock::before, .dock::after { content: ''; position: absolute; z-index: -1; clip-path: polygon(3rem 0, calc(100% - 3rem) 0, 100% 100%, 0 100%); }
.dock::before { inset: 0; background: var(--edge); }
.dock::after { inset: 1px 1px 0; background: rgba(4, 14, 28, 0.92); }
.dock button { display: grid; justify-items: center; gap: 0.4rem; min-width: 4.75rem; min-height: 0; padding: 0; border: 0; background: transparent; font-size: 0.6rem; letter-spacing: 0.06em; white-space: nowrap; }
.dock button:hover:not(:disabled) { box-shadow: none; }
.dock .ring { width: 3.25rem; height: 3.25rem; border-radius: 50%; display: grid; place-items: center; border: 1.5px solid var(--edge); background: radial-gradient(circle, rgba(20, 60, 110, 0.6), rgba(4, 14, 28, 0.8)); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
.dock button:hover .ring, .dock button:focus-visible .ring { border-color: var(--cyan); box-shadow: 0 0 1.1rem var(--glow); }
.dock .ring svg { width: 1.6rem; height: 1.6rem; }
.dock-sep { align-self: stretch; width: 1px; margin: 0.3rem 0.35rem 1.4rem; background: linear-gradient(180deg, transparent, var(--edge), transparent); }
@media (orientation: portrait) {
  .dock { left: 0; right: 0; transform: none; gap: 0.5rem; padding: 0.75rem 2.8rem 0; }
}

/* \u2500\u2500 Map chips and notices \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.contact-chip { position: fixed; z-index: 2; left: 50%; bottom: calc(var(--dock-h) + 0.6rem); transform: translateX(-50%); max-width: 46rem; padding: 0.45rem 1rem; border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel); font-size: 0.78rem; letter-spacing: 0.04em; color: var(--cyan); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
.toast { position: fixed; z-index: 5; left: 50%; top: calc(var(--top-h) + 0.9rem); transform: translate(-50%, -0.4rem); max-width: min(40rem, 50vw); padding: 0.6rem 1.1rem; border: 1px solid var(--edge); border-radius: 0.7rem; background: var(--panel-solid); font-size: 0.82rem; line-height: 1.45; text-align: center; box-shadow: 0 0.5rem 1.6rem rgba(0, 0, 0, 0.5); opacity: 0; pointer-events: none; transition: opacity 0.25s, transform 0.25s; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (orientation: portrait) {
  .contact-chip { left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w)); transform: none; bottom: auto; top: calc(var(--top-h) + 0.8rem); white-space: normal; max-width: none; }
}

/* \u2500\u2500 Modals \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.modal {
  width: min(34rem, 94vw); max-height: 90dvh; overflow: auto; padding: 1.1rem 1.3rem 1.3rem;
  color: var(--text); background: var(--panel-solid); border: 1px solid var(--edge); border-radius: 1rem;
  box-shadow: 0 0 2rem rgba(20, 110, 220, 0.35), 0 1.5rem 3rem rgba(0, 0, 0, 0.6);
}
.modal.narrow { width: min(24rem, 94vw); }
.modal::backdrop { background: rgba(0, 4, 12, 0.55); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); }
.mhead { display: flex; align-items: center; gap: 0.5rem; padding-bottom: 0.7rem; margin-bottom: 0.9rem; border-bottom: 1px solid var(--edge-soft); }
.mhead h2 { flex: 1; }
.msection { display: grid; gap: 0.7rem; padding: 0.4rem 0 1rem; }
.msection + .msection { border-top: 1px solid var(--edge-soft); padding-top: 1rem; }
.msection h3 { margin: 0; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.16em; color: var(--muted); }
.mrow { display: flex; gap: 0.6rem; align-items: center; }
.mrow > * { flex: 1; }
.wide { width: 100%; }
.mnote { margin: 0; font-size: 0.75rem; line-height: 1.5; color: var(--muted); }
.mnote[data-error] { color: #ff8f8f; min-height: 0; }
.mnote[data-error]:empty { display: none; }
.mstatus { font-size: 0.8rem; color: var(--cyan); }
.fields-view { display: grid; gap: 0.8rem; }
.field { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0.8rem; padding: 0.7rem 0.9rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(9, 28, 52, 0.45); }
.field > div:not(.seg) { display: grid; gap: 0.25rem; }
.field b { font-size: 1.35rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.field.unit { grid-template-columns: 1fr; }
.field.disabled { opacity: 0.4; }
.switch { display: flex; align-items: center; gap: 0.7rem; font-size: 0.85rem; cursor: pointer; min-height: 2.75rem; }
.switch small { margin-left: auto; }
.switch input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.switch span { flex: none; width: 2.8rem; height: 1.6rem; border-radius: 1rem; border: 1px solid var(--edge); background: rgba(9, 28, 52, 0.85); position: relative; transition: background 0.2s; }
.switch span::after { content: ''; position: absolute; top: 0.15rem; left: 0.15rem; width: 1.2rem; height: 1.2rem; border-radius: 50%; background: var(--muted); transition: transform 0.2s, background 0.2s; }
.switch input:checked + span { background: var(--blue); }
.switch input:checked + span::after { transform: translateX(1.2rem); background: #fff; }
.switch input:focus-visible + span { outline: 2px solid var(--cyan); outline-offset: 2px; }
.switch input:disabled + span { opacity: 0.4; }
.preset-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: 0.6rem; }
.preset-grid button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); }
select { min-height: 2.75rem; padding: 0 0.7rem; border: 1px solid var(--edge); border-radius: 0.5rem; background: rgba(9, 28, 52, 0.85); font-size: 0.85rem; }
.nav-status { font-size: 0.85rem; color: var(--green); }
.nav-status.offline { color: var(--red); }
.menu-list { display: grid; gap: 0.6rem; }
.menu-list > * { display: grid; gap: 0.25rem; text-align: left; padding: 0.8rem 1rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(9, 28, 52, 0.45); color: var(--text); text-decoration: none; letter-spacing: 0.02em; font-size: 0.9rem; }
.menu-list > *:hover { border-color: var(--cyan); }
.menu-list span { font-size: 0.75rem; color: var(--muted); }

/* Numeric keypad */
.keypad { display: grid; gap: 0.7rem; }
.keypad-label { font-size: 0.75rem; letter-spacing: 0.14em; color: var(--muted); }
.keypad-display { display: flex; align-items: baseline; justify-content: flex-end; gap: 0.4rem; min-height: 3.6rem; padding: 0.4rem 1rem; border: 1px solid var(--edge); border-radius: 0.6rem; background: #01060d; color: var(--cyan); font-size: 2.1rem; font-variant-numeric: tabular-nums; overflow: hidden; }
.keypad-display em { font-style: normal; font-size: 1rem; color: var(--muted); }
.keypad-keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
.keypad-keys button { min-height: 3.3rem; font-size: 1.25rem; letter-spacing: 0; }
.keypad-error { margin: 0; min-height: 1rem; font-size: 0.75rem; color: #ff8f8f; }

/* On-screen keyboard for a search box. It takes the list's place while it is open. */
.search-keys { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; justify-content: flex-end; gap: 0.6rem; padding-top: 0.2rem; }
.search-keys[hidden] { display: none; }
.search-status { margin: 0 0 auto; font-size: 0.75rem; letter-spacing: 0.12em; color: var(--cyan); }
.search-rows { display: grid; gap: 0.45rem; }
.search-row { display: flex; justify-content: center; gap: 0.45rem; }
.search-row button { flex: 0 1 3.1rem; min-width: 0; min-height: 3.1rem; padding: 0; font-size: 1.05rem; letter-spacing: 0; }
.search-row button[data-key="\\232B"] { flex-basis: 4.6rem; font-size: 1.2rem; }
.search-row button[data-key="CLEAR"], .search-row button[data-key="DONE"] { flex: 0 1 7rem; font-size: 0.8rem; letter-spacing: 0.12em; }
.search-row button[data-key="SPACE"] { flex: 1 1 14rem; max-width: 18rem; }

/* Shared/scope.css */
/* The forward targeting scope shared by the weapon consoles (Torpedo Launch, EPW and EBW Control, Fighter Control): the
   full-window scope, the aim tape, the target and zoom panels, the advisory line, the bottom bar's toggles and
   the history. Loaded after ./console.css; each console adds its weapon panel. Used in landscape. */
:root { --left-w: 17rem; --right-w: 17rem; --advisory-h: 2.6rem; }
.mps-console.scope-page { background: #000; }
/* Notices drop below the aim tape. */
.toast { top: calc(var(--top-h) + 3.8rem); }

/* The scope layers fill the window; the overlay canvas takes the drags, taps, pinches and wheel. */
.scope-layer { position: fixed; inset: 0; width: 100%; height: 100%; display: block; }
#stars, #scene3d { pointer-events: none; }
#hud { touch-action: none; cursor: grab; }
#hud:active { cursor: grabbing; }

/* Top bar */
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.weapon-state[data-level="off"] { color: var(--muted); }
.weapon-state[data-level="busy"] { color: #9fd0ff; }
.weapon-state[data-level="ok"] { color: var(--green); }
.weapon-state[data-level="bad"] { color: #ff6b6b; text-shadow: 0 0 0.5rem rgba(255, 80, 80, 0.6); }

/* Columns stop above the bottom bar so the bar never covers them. */
.col { bottom: calc(var(--dock-h) + 0.5rem); }
.thead h2, .thead small { white-space: nowrap; }

/* \u2500\u2500 Aim tape \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.aim-tape {
  position: fixed; z-index: 2; top: calc(var(--top-h) + 0.6rem); left: 50%; transform: translateX(-50%);
  width: min(30rem, calc(100vw - var(--left-w) - var(--right-w) - var(--pad) * 6));
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.9rem;
  padding: 0.45rem 1rem; border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel); pointer-events: none;
}
.aim-tape small { font-size: 0.6rem; color: var(--cyan); }
.aim-tape.delegated small, .aim-tape.delegated b { color: var(--amber); }
.aim-tape > b { min-width: 4.2rem; text-align: right; font-size: 1rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.tape { position: relative; height: 1.7rem; margin: 0 0.6rem; background: repeating-linear-gradient(90deg, rgba(150, 190, 220, 0.5) 0 1px, transparent 1px calc(100% / 12)) 0 0 / calc(100% + 1px) 0.45rem no-repeat; border-top: 1px solid rgba(150, 190, 220, 0.5); }
.tape span { position: absolute; bottom: 0; transform: translateX(-50%); font-size: 0.58rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.tape i { position: absolute; top: -0.35rem; width: 0; height: 0; transform: translateX(-50%); }
.tape .mark { border: 0.45rem solid transparent; border-top-color: var(--cyan); filter: drop-shadow(0 0 0.3rem var(--cyan)); }
.aim-tape.delegated .tape .mark { border-top-color: var(--amber); filter: drop-shadow(0 0 0.3rem var(--amber)); }
.tape .lead { top: -0.15rem; width: 0.7rem; height: 0.7rem; border: 2px solid #ffe04b; border-radius: 50%; }

/* \u2500\u2500 Weapon panel (left): the parts every weapon shares \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.weapon-panel { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.control-mode.delegated { color: var(--amber); }
.fire-row { display: grid; grid-template-columns: 1fr 1.4fr; gap: 0.6rem; }
.fire-row button { min-height: 3.2rem; font-weight: 600; letter-spacing: 0.14em; }
#armBtn.active { border-color: #ff8a8a; color: #ffd0d0; background: rgba(90, 20, 20, 0.7); }
.fire-row .fire:not(.blocked) { background: linear-gradient(180deg, #d6453a, #8f1f1a); border-color: #ff8a70; color: #fff; box-shadow: 0 0 1rem rgba(255, 70, 50, 0.5); }
.fire-row button.blocked { opacity: 0.4; cursor: not-allowed; }
.fire-row button.blocked:hover { box-shadow: none; }

/* \u2500\u2500 Target and zoom (right) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.target-panel { width: 100%; flex: none; display: grid; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.target-panel .tname i { --dot: #99d9ff; }
.target-panel[data-affiliation="enemy"] .tname i { --dot: var(--red); }
.target-panel[data-affiliation="friendly"] .tname i { --dot: var(--green); }
.target-panel[data-affiliation="body"] .tname i { --dot: #a5aab0; }
.target-panel[data-affiliation="enemy"] #targetKind { color: #ff8f8f; }
.target-panel .tname h3 { font-size: 1.2rem; }
.target-panel .tname p { font-size: 0.75rem; }
.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; }
.stats div { display: grid; gap: 0.1rem; padding: 0.4rem 0.6rem; border: 1px solid var(--edge-soft); border-radius: 0.55rem; background: rgba(9, 28, 52, 0.45); min-width: 0; }
.stats small { font-size: 0.55rem; }
.stats b { font-size: 0.85rem; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.shield-block { display: grid; grid-template-columns: 7.2rem 1fr; gap: 0.7rem; align-items: center; }
.hull-stack { min-width: 0; display: grid; gap: 0.35rem; }
.hull-stack > small { font-size: 0.55rem; line-height: 1.3; }
.shields { display: grid; grid-template-columns: 1fr 4.2rem 1fr; grid-template-rows: auto 4.2rem auto; grid-template-areas: ". f ." "p d s" ". a ."; align-items: center; justify-items: center; gap: 0.1rem 0.3rem; }
.shields svg { grid-area: d; width: 100%; height: 100%; }
.qv { display: grid; justify-items: center; line-height: 1.1; }
.qv small { font-size: 0.5rem; }
.qv b { font-size: 0.8rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.qv.f { grid-area: f; } .qv.s { grid-area: s; } .qv.a { grid-area: a; } .qv.p { grid-area: p; }
.q { stroke-width: 7; stroke-linecap: round; stroke: var(--cyan); filter: drop-shadow(0 0 3px var(--cyan)); transition: stroke 0.3s; }
.q[data-level="low"] { stroke: var(--amber); filter: drop-shadow(0 0 3px var(--amber)); }
.q[data-level="down"] { stroke: rgba(255, 90, 90, 0.45); stroke-dasharray: 3 6; filter: none; }
.hull-icon { fill: rgba(80, 140, 200, 0.35); stroke: #9cc3e6; stroke-width: 1.5; }
.hull-line { display: flex; justify-content: space-between; align-items: baseline; }
.hull-line small { font-size: 0.6rem; }
.hull-line b { font-size: 0.9rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.hull-bar i { background: linear-gradient(90deg, #2fae6a, var(--green)); box-shadow: 0 0 0.5rem var(--green); }
.hull-bar i.low { background: linear-gradient(90deg, #b8322e, var(--red)); box-shadow: 0 0 0.5rem var(--red); }
#subsystemNote { font-size: 0.68rem; }
.target-chip { position: static; display: flex; align-items: center; gap: 0.6rem; width: 100%; padding: 0.6rem 0.9rem; border: 1px solid var(--edge-soft); border-radius: 0.9rem; font-size: 0.68rem; letter-spacing: 0.12em; color: var(--muted); pointer-events: auto; }
.target-chip i { width: 0.7rem; height: 0.7rem; border-radius: 50%; border: 1.5px solid var(--muted); }
.zoom-panel { flex: 1; min-height: 9rem; width: 100%; display: flex; flex-direction: column; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.zoom-panel .vslider { flex: 1; width: 100%; min-height: 6rem; }
#zoomValue { color: var(--cyan); font-size: 0.8rem; }

/* What the firing solution needs, above the bottom bar */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel); pointer-events: none;
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: #ffe04b;
}
.advisory[data-level="ok"] { color: var(--green); border-color: rgba(79, 224, 141, 0.55); box-shadow: 0 0 1rem rgba(79, 224, 141, 0.2); }
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="off"] { color: var(--muted); }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button.active { color: var(--cyan); }
.dock button.active .ring { border-color: var(--cyan); background: radial-gradient(circle, rgba(40, 120, 230, 0.75), rgba(8, 30, 60, 0.85)); box-shadow: 0 0 1.1rem var(--glow), inset 0 0 0.8rem rgba(79, 214, 255, 0.35); }
.dock button.delegate.active { color: var(--amber); }
.dock button.delegate.active .ring { border-color: var(--amber); background: radial-gradient(circle, rgba(150, 90, 20, 0.6), rgba(30, 18, 4, 0.85)); box-shadow: 0 0 1.1rem rgba(255, 182, 72, 0.45); }
.dock button.blocked { opacity: 0.4; cursor: not-allowed; }
.dock button.blocked:hover .ring { border-color: var(--edge); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
.dock .ring { position: relative; }
.badge { position: absolute; top: -0.3rem; right: -0.45rem; min-width: 1.2rem; height: 1.2rem; padding: 0 0.3rem; border-radius: 0.6rem; background: var(--blue); border: 1px solid #63b4ff; font-style: normal; font-size: 0.62rem; line-height: 1.1rem; text-align: center; color: #fff; }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#historyDialog { width: min(40rem, 94vw); }
.history { display: grid; gap: 0.5rem; max-height: 60dvh; overflow-y: auto; scrollbar-width: none; }
.history::-webkit-scrollbar { display: none; }
.shot { display: grid; gap: 0.2rem; padding: 0.6rem 0.9rem; border: 1px solid var(--edge-soft); border-left: 3px solid var(--tone, var(--muted)); border-radius: 0.6rem; background: rgba(9, 28, 52, 0.45); }
.shot div { display: flex; justify-content: space-between; gap: 0.8rem; }
.shot b { font-size: 0.85rem; font-weight: 600; letter-spacing: 0.08em; }
.shot em { font-style: normal; font-size: 0.68rem; letter-spacing: 0.12em; color: var(--tone, var(--muted)); }
.shot span { font-size: 0.75rem; color: var(--muted); }
.shot[data-result="impact"], .shot[data-result="proximity"] { --tone: var(--green); }
.shot[data-result="miss"] { --tone: var(--amber); }
.shot[data-result="flight"] { --tone: var(--cyan); }
.history-actions { margin-top: 0.9rem; }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field b, .msection .field b { font-size: 1.1rem; }
.shot[data-result="hit"] { --tone: var(--green); }
/* SHIP MOTION in the weapon consoles' demo controls: the stand-in's chosen speed and direction light up. */
.mrow.ship-motion button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); border-color: #63b4ff; box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25); }

/* Combat (MissionProtocol 1.0.0-Beta9): critical damage, the targeting computer offline, the lock button, a wreck, a place's shield. */
.critical-note { margin: 0; flex: none; padding: 0.4rem 0.6rem; border: 1px solid rgba(255, 90, 90, 0.55); border-radius: 0.55rem; background: rgba(70, 12, 12, 0.6);
  color: #ff8f8f; font-size: 0.68rem; line-height: 1.35; letter-spacing: 0.04em; }
.targeting-offline { position: fixed; z-index: 2; left: 50%; transform: translateX(-50%); bottom: calc(var(--dock-h) + var(--advisory-h) + 1.1rem);
  padding: 0.35rem 1.1rem; border: 1px solid rgba(255, 90, 90, 0.7); border-radius: 2rem; background: rgba(60, 8, 8, 0.85); pointer-events: none;
  color: #ff8f8f; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.16em; white-space: nowrap; box-shadow: 0 0 1rem rgba(255, 60, 60, 0.35); }
.lock-btn { min-height: 2.4rem; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.14em; }
.lock-btn.active { border-color: #ffe04b; color: #ffe04b; }
.lock-btn.blocked { opacity: 0.4; cursor: not-allowed; }
.place-shield { padding-top: 0.2rem; }
.target-panel[data-affiliation="wreck"] .tname i { --dot: #6b7a86; }
.target-panel[data-affiliation="wreck"] #targetKind { color: #8d99a3; }

/* TractorBeam/styles.css */
/* Tractor Beam Control. The console look is ../Shared/console.css and the scope's (aim tape, layers, target
   panel, advisory, dock) ../Shared/scope.css; this adds the emitter, the joysticks, the tractor plot and the
   reticle readout. The console is used in landscape. */
:root { --left-w: 17rem; --right-w: 17rem; }

/* Top bar state */
.beam-state[data-level="off"] { color: var(--muted); }
.beam-state[data-level="busy"] { color: var(--cyan); }
.beam-state[data-level="ok"] { color: var(--green); }
.beam-state[data-level="bad"] { color: var(--red); }

/* Aim tape: the held ship's bearing in green; the aim follows it. */
.tape .held { top: -0.15rem; width: 0.7rem; height: 0.7rem; border: 2px solid var(--green); border-radius: 50%; box-shadow: 0 0 0.4rem var(--green); }
.aim-tape.following small { color: var(--green); }

/* What is under the reticle, just below it */
.reticle-chip {
  position: fixed; z-index: 2; left: 50%; top: calc(50% + 2.4rem); transform: translateX(-50%);
  display: flex; align-items: baseline; gap: 0.6rem; padding: 0.35rem 0.8rem; white-space: nowrap; pointer-events: none;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: rgba(4, 14, 28, 0.82); font-size: 0.75rem;
}
.reticle-chip b { font-weight: 600; }
.reticle-chip span { color: var(--cyan); font-variant-numeric: tabular-nums; }
.reticle-chip em { font-style: normal; font-size: 0.6rem; font-weight: 600; letter-spacing: 0.12em; color: var(--green); }
.reticle-chip[data-level="warn"] em { color: var(--amber); }

/* \u2500\u2500 Left: emitter and position stick \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.emitter-panel { width: 100%; flex: none; display: grid; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.thead small[data-level="ok"] { color: var(--green); }
.thead small[data-level="busy"] { color: var(--cyan); }
.thead small[data-level="bad"] { color: #ff8f9b; }
.thead small[data-level="off"] { color: var(--muted); }
.beam-meter { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.beam-meter div { display: grid; grid-template-columns: auto auto; justify-content: start; align-items: baseline; column-gap: 0.25rem; }
.beam-meter small { grid-column: 1 / -1; font-size: 0.58rem; }
.beam-meter b { font-size: 1.45rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; }
.beam-meter b.bad { color: #ff8f9b; }
.beam-meter em { font-style: normal; font-size: 0.7rem; color: var(--muted); }
.load-bar i { background: linear-gradient(90deg, #2bb37a, var(--green)); box-shadow: 0 0 0.6rem var(--green); }
.emitter-panel .rows div { padding: 0.35rem 0; }

.stick-panel { width: 100%; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 0.5rem; padding: 0.9rem 1rem 1rem; }
.heading-panel { flex: none; }
/* The wrap is a size container, so the round stick can be sized from its width and height at once. */
.stick-wrap { position: relative; flex: 1; min-height: 9rem; display: grid; place-items: center; container-type: size; }
.stick-wrap.wide { flex: none; min-height: 0; height: 6.4rem; }
.stick-cue { position: absolute; font-size: 0.55rem; letter-spacing: 0.12em; color: var(--dim); pointer-events: none; }
.stick-cue.up { top: 0; left: 50%; transform: translateX(-50%); }
.stick-cue.down { bottom: 0; left: 50%; transform: translateX(-50%); }
.stick-cue.left { left: 0; top: 50%; transform: translateY(-50%); writing-mode: vertical-rl; rotate: 180deg; }
.stick-cue.right { right: 0; top: 50%; transform: translateY(-50%); writing-mode: vertical-rl; }
.wide .stick-cue.left, .wide .stick-cue.right { writing-mode: horizontal-tb; rotate: none; top: auto; bottom: 0; transform: none; }
.joystick { position: relative; width: min(100% - 2.6rem, 100cqh, 12.5rem); aspect-ratio: 1; touch-action: none; cursor: grab; container-type: size; }
/* Sized from both sides directly: WebKit centres a square shrunk by max-height at its unshrunk width, which
   pushed the stick out of its panel. */
.stick-wrap:not(.wide) .joystick { --size: min(100cqw - 2.6rem, 100cqh - 2rem, 12.5rem); width: var(--size); height: var(--size); aspect-ratio: auto; }
.joystick.horizontal { width: calc(100% - 0.4rem); aspect-ratio: auto; height: 4.4rem; }
.stick-base { position: absolute; inset: 0; border: 1px solid var(--edge); border-radius: 50%; background: radial-gradient(circle, rgba(20, 60, 110, 0.55), rgba(3, 12, 24, 0.85) 70%); box-shadow: inset 0 0 1.2rem rgba(40, 140, 255, 0.2); }
.stick-base::before, .stick-base::after { content: ''; position: absolute; background: rgba(120, 180, 230, 0.2); }
.stick-base::before { left: 50%; top: 12%; bottom: 12%; width: 1px; }
.stick-base::after { top: 50%; left: 12%; right: 12%; height: 1px; }
.horizontal .stick-base { border-radius: 2.2rem; }
.horizontal .stick-base::before { top: 18%; bottom: 18%; }
.stick-knob { position: absolute; left: 50%; top: 50%; width: 38%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none; background: radial-gradient(circle at 50% 42%, #bff1ff 0 18%, #4cc3ff 40%, #1268d8 75%); border: 2px solid #c8f3ff; box-shadow: 0 0 0.8rem var(--cyan), 0 0 1.6rem rgba(47, 160, 255, 0.5); transition: transform 0.12s ease-out; }
.horizontal .stick-knob { width: auto; height: 82%; }
.joystick.active .stick-knob { transition: none; }
.joystick.active .stick-base { border-color: var(--cyan); box-shadow: inset 0 0 1.4rem rgba(79, 214, 255, 0.35), 0 0 1rem var(--glow); }
.joystick.disabled { cursor: not-allowed; opacity: 0.4; }
.joystick.disabled .stick-knob { background: radial-gradient(circle at 50% 42%, #9db3c4 0 18%, #5d7a94 45%, #2a3f55 80%); border-color: #8aa2b6; box-shadow: none; }
.stick-readout { display: flex; justify-content: space-between; gap: 0.5rem; font-size: 0.6rem; letter-spacing: 0.1em; color: var(--muted); }
.stick-readout b { margin-left: 0.3rem; font-size: 0.75rem; font-weight: 500; color: var(--text); font-variant-numeric: tabular-nums; letter-spacing: 0; }

/* \u2500\u2500 Right: target, plot and heading stick \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.target-panel[data-affiliation="ready"] .tname i { --dot: var(--cyan); }
.target-panel[data-affiliation="far"] .tname i { --dot: #7f95a8; }
.target-panel[data-affiliation="none"] .tname i { --dot: #3b5168; box-shadow: none; }
.target-panel .tname h3 { font-size: 1.1rem; }
.stats b[data-level="ok"] { color: var(--green); }
.stats b[data-level="warn"] { color: var(--amber); }
.plot-panel { width: 100%; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 0.4rem; padding: 0.8rem 1rem 0.9rem; }
.plot-panel small { color: var(--muted); }
#plot { flex: 1; min-height: 6rem; width: 100%; stroke: none; }
.p-bg { fill: rgba(2, 10, 20, 0.6); stroke: var(--edge-soft); stroke-width: 1; }
.p-range { fill: none; stroke: rgba(79, 214, 255, 0.6); stroke-width: 1; stroke-dasharray: 3 3; }
.p-warp { fill: rgba(255, 182, 72, 0.08); stroke: rgba(255, 182, 72, 0.7); stroke-width: 1; stroke-dasharray: 2 2; }
.p-warp.ready { fill: rgba(79, 224, 141, 0.12); stroke: var(--green); }
.p-aim { stroke: rgba(117, 239, 208, 0.45); stroke-width: 0.8; stroke-dasharray: 2 3; }
.p-own { opacity: 0.95; }
.p-shield { fill: rgba(120, 190, 255, 0.12); stroke: rgba(150, 210, 255, 0.7); stroke-width: 0.8; }
.p-beam { stroke: rgba(120, 255, 190, 0.7); stroke-width: 1.4; stroke-dasharray: 3 2; }
.p-label { fill: #d9ffe9; font-size: 7px; font-weight: 600; paint-order: stroke; stroke: rgba(2, 10, 20, 0.9); stroke-width: 2px; }

/* \u2500\u2500 Advisory and dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.advisory[data-level="busy"] { color: var(--cyan); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); }
#engageBtn:not(.blocked) { color: var(--green); }
#engageBtn:not(.blocked) .ring { border-color: var(--green); box-shadow: 0 0 1rem rgba(79, 224, 141, 0.45); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field { padding: 0.55rem 0.8rem; }
.field-grid .field b { font-size: 1.1rem; }
.field-grid .field button { min-height: 2.4rem; padding: 0.4rem 0.7rem; }
#menuDialog { width: min(42rem, 94vw); }
#diagnosticsDialog { width: min(50rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div { padding: 0.4rem 0; }
.diag-rows dd { max-width: 65%; }
.ship-shields { display: grid; gap: 0.1rem; }

/* Critical damage (Combat, Beta9; the live console's look) */
.crit-banner { flex: none; width: 100%; box-sizing: border-box; margin: 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 0.5rem; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
#rangeLimit.bad { color: #ff8f9b; }
`;var Jt=`<!-- The scope fills the window: stars, the 3D ships, and the tractor overlay on top. -->
<canvas id="stars" class="scope-layer" aria-hidden="true"></canvas>
<canvas id="scene3d" class="scope-layer" aria-hidden="true"></canvas>
<canvas id="hud" class="scope-layer" role="img" aria-label="Tractor scope. Drag left or right to aim; tap a ship to line up on it."></canvas>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">TRACTOR BEAM CONTROL</div>
    <div class="scan-caption" id="caption">TRACTOR EMITTER \xB7 UNSHIELDED SHIPS ONLY \xB7 RANGE 5 KM \xB7 ALL-ROUND COVERAGE</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state beam-state" id="stateBox" title="Beam state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V12"/><path d="M8 6l4 6 4-6"/><path d="M5 3h14"/><circle cx="12" cy="21" r="1.5"/></svg><span id="state">STANDBY</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Aim all round the ship, with the held ship's bearing in green -->
<div class="aim-tape" id="aimTape">
  <small id="aimMode">MANUAL AIM</small>
  <div class="tape" aria-hidden="true"><i id="heldMarker" class="held" hidden></i><i id="aimMarker" class="mark"></i></div>
  <b id="aimValue">0.0\xB0</b>
</div>

<!-- Under the reticle: what the beam is pointing at and how far away it is -->
<div class="reticle-chip" id="reticleChip" hidden><b id="reticleName"></b><span id="reticleRange"></span><em id="reticleStatus"></em></div>

<!-- Left: the emitter and the position joystick -->
<div class="col left" id="leftCol">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel emitter-panel" aria-label="Tractor emitter">
    <div class="thead"><h2>TRACTOR EMITTER</h2><small id="emitterState">STANDBY</small></div>
    <div class="beam-meter">
      <div><small>POWER DRAW</small><b id="powerDraw">1.0</b><em>PU</em></div>
      <div><small>AVAILABLE</small><b id="powerAvailable">12.0</b><em>PU</em></div>
    </div>
    <div class="bar load-bar"><i id="loadBar"></i></div>
    <dl class="rows">
      <div><dt>BEAM RANGE</dt><dd id="rangeLimit">5.0 km</dd></div>
      <div><dt>REACH ON POWER</dt><dd id="reachReading">full range</dd></div>
      <div><dt>MOVE SPEED</dt><dd id="moveReading">\u2014</dd></div>
      <div><dt>TURN RATE</dt><dd id="turnReading">\u2014</dd></div>
    </dl>
  </section>
  <section class="panel stick-panel" aria-label="Position joystick">
    <div class="thead"><h2>POSITION</h2><small id="positionNote">NO LOCK</small></div>
    <div class="stick-wrap">
      <span class="stick-cue up">PUSH AWAY</span><span class="stick-cue down">PULL IN</span><span class="stick-cue left">ORBIT \u25C0</span><span class="stick-cue right">\u25B6 ORBIT</span>
      <div class="joystick" id="positionStick" role="group" aria-label="Position: up pushes the held ship away, down pulls it in, left and right orbit it around us"><div class="stick-base"></div><div class="stick-knob"></div></div>
    </div>
    <div class="stick-readout"><span>RANGE RATE <b id="radialRate">0 m/s</b></span><span>ORBIT <b id="orbitRate">0.0\xB0/s</b></span></div>
  </section>
</div>

<!-- Right: the target, the tractor plot and the heading joystick -->
<div class="col right" id="rightCol">
  <section class="panel target-panel" id="targetPanel" aria-label="Target">
    <div class="thead"><h2 id="targetTitle">TARGET</h2><small id="targetKind">NONE</small></div>
    <div class="tname"><i aria-hidden="true"></i><div><h3 id="targetName">Nothing under the reticle</h3><p id="targetSub">Drag to aim, or tap a ship</p></div></div>
    <div class="stats">
      <div><small>RANGE</small><b id="targetRange">\u2014</b></div>
      <div><small>BEARING</small><b id="targetBearing">\u2014</b></div>
      <div><small>HEADING</small><b id="targetHeading">\u2014</b></div>
      <div><small>WARP FIELD</small><b id="targetWarp">\u2014</b></div>
    </div>
  </section>
  <section class="panel plot-panel" aria-label="Tractor plot">
    <div class="thead"><h2>TRACTOR PLOT</h2><small id="plotScale">\u2014</small></div>
    <svg id="plot" viewBox="-110 -110 220 220" role="img" aria-label="Top-down plot: our ship at the centre, the beam range, the warp field and nearby ships"></svg>
  </section>
  <section class="panel stick-panel heading-panel" aria-label="Target bearing joystick">
    <div class="thead"><h2>TARGET BEARING</h2><small id="headingNote">NO LOCK</small></div>
    <div class="stick-wrap wide">
      <span class="stick-cue left">\u25C0 PORT</span><span class="stick-cue right">STARBOARD \u25B6</span>
      <div class="joystick horizontal" id="headingStick" role="group" aria-label="Target bearing: left and right turn the held ship"><div class="stick-base"></div><div class="stick-knob"></div></div>
    </div>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Tractor functions">
  <button type="button" id="engageBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V11"/><path d="M7 4l5 7 5-7"/><circle cx="12" cy="20" r="1.6"/></svg></span>ENGAGE BEAM</button>
  <button type="button" id="releaseBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20v-5M12 9V4"/><path d="M8 12h8"/><circle cx="12" cy="20" r="1.6"/></svg></span>RELEASE</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="nextBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="12" r="6"/><circle cx="11" cy="12" r="1.2"/><path d="M19 8l3 4-3 4"/></svg></span>NEXT SHIP</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Diagnostics: every reading in one place -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Discovery model: the tractor emitter's ratings and power are provisional. Mass is not modelled yet; the beam holds ships only, and only with their shields down.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Emitter ratings, power, warp field, ships and their shields, and reset</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>TRACTOR EMITTER</h3>
        <div class="field-grid">
          <div class="field" data-field="beamRange"><div><small>BEAM RANGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxSpeed"><div><small>MAX MOVE SPEED</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="turnRate"><div><small>MAX TURN RATE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="clearance"><div><small>MINIMUM CLEARANCE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection">
        <h3>POWER</h3>
        <div class="field-grid">
          <div class="field" data-field="available"><div><small>AVAILABLE POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="idlePower"><div><small>IDLE POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxPower"><div><small>MAX POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">Holding a ship draws power by its distance: the idle power alongside, rising evenly to the max power at the beam range. The beam cannot lock, or push a ship, further out than the available power can hold, and a held ship is let go if the power falls below what its distance needs.</p>
      </div>
      <div class="msection">
        <h3>WARP FIELD</h3>
        <div class="field-grid">
          <div class="field" data-field="warpRadius"><div><small>FIELD RADIUS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="alignTolerance"><div><small>HEADING TOLERANCE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">A held ship is ready to go to warp with us when all of its hull is inside the field radius and its heading is within the tolerance of ours.</p>
      </div>
      <div class="msection">
        <h3>SHIPS</h3>
        <div id="shipShields" class="ship-shields"></div>
        <p class="mnote">The beam cannot lock on a ship with its shields up; a held ship that raises them breaks free.</p>
        <div class="mrow"><button type="button" id="addShip">ADD SHIP NEARBY</button><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var Qt=[`Shared/console-ui.js`,`Shared/scene.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`TractorBeam/tractor.js`,`Shared/habitability.js`];function Zt(q){var ke=q.globals.window;q.globals.self;q.globals.globalThis;q.globals.top;q.globals.parent;var h=q.globals.document,Ne=q.globals.location;q.globals.history;var Ae=q.globals.localStorage,Xe=q.globals.sessionStorage,Le=q.globals.setTimeout,pt=q.globals.setInterval,Ve=q.globals.clearTimeout;q.globals.clearInterval;var Je=q.globals.requestAnimationFrame;q.globals.cancelAnimationFrame;var Te=q.globals.addEventListener;q.globals.removeEventListener;q.globals.dispatchEvent;q.globals.open;q.globals.Audio;q.globals.AudioContext;q.globals.webkitAudioContext;q.globals.fetch;var ht=q.globals.performance,Qe=q.globals.Date;q.globals.MPS_CLOCK;var Ze=q.globals.MPS_STATIONS,_e=q.globals.MPS_DISPLAY;q.globals.module;q.globals.exports;q.globals.define;var ye,Ie,$e,Be,ue,je,qe;q.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var ye=(function(){"use strict";let c=a=>h.getElementById(a),j=(a,i,g)=>Math.min(g,Math.max(i,a)),Z=()=>parseFloat(getComputedStyle(h.documentElement).fontSize)||16;function L(){G(),pt(G,1e3)}let ee=null;function ie(a){let i=c(`notice`);i.textContent!==a&&(i.textContent=a),i.classList.add(`show`),Ve(ee),ee=Le(()=>i.classList.remove(`show`),4500)}let te=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,de={LY:te,BKM:1e9,MKM:1e6,KM:1};function V(a){return a>=te*.01?`LY`:a>=1e9?`BKM`:a>=1e6?`MKM`:`KM`}function Y(a){let i=V(a),g=a/de[i];return(g>=100?g.toLocaleString(void 0,{maximumFractionDigits:0}):g.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function F(a){let i=V(a),g=a/de[i],x={LY:g===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return g.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+x}let W=a=>NavWorld.courseLabel(a),X=a=>NavWorld.turnLabel(Math.abs(a)<.05?0:a);function ae(a,i){let{min:g,max:x,step:M}=i,v=i.value,R=Infinity,z=-Infinity,K=!1,H=!1;a.tabIndex=0,a.setAttribute(`role`,`slider`),a.setAttribute(`aria-orientation`,`vertical`),a.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let l=k=>a.querySelector(`.vs-`+k),N=k=>x===g?0:(k-g)/(x-g);function o(k){let Q=M?Math.round((k-g)/M)*M+g:k;return j(+Q.toFixed(6),Math.max(g,z),Math.min(x,R))}function s(){let k=N(v)*100;l(`thumb`).style.bottom=k+`%`,l(`fill`).style.height=k+`%`,l(`limit`).hidden=!(R<x),R<x&&(l(`limit`).style.height=(1-N(R))*100+`%`),l(`floor`).hidden=!(z>g),z>g&&(l(`floor`).style.height=N(z)*100+`%`),l(`value`).textContent=i.label?i.label(v):``,a.setAttribute(`aria-valuemin`,g),a.setAttribute(`aria-valuemax`,x),a.setAttribute(`aria-valuenow`,+v.toFixed(4)),a.setAttribute(`aria-valuetext`,i.format?i.format(v):String(v)),a.setAttribute(`aria-disabled`,String(K)),a.tabIndex=K?-1:0,a.querySelectorAll(`.vs-tick`).forEach(Q=>Q.classList.toggle(`current`,Math.abs(+Q.dataset.value-v)<1e-6))}function S(k,Q){if(k=o(k),k===v)return s();v=k,s(),Q&&i.onInput?.(v)}function C(k){let Q=l(`body`).getBoundingClientRect();S(g+j(1-(k.clientY-Q.top)/Q.height,0,1)*(x-g),!0)}a.addEventListener(`pointerdown`,k=>{K||(k.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture(k.pointerId),H=!0,C(k))}),a.addEventListener(`pointermove`,k=>H&&C(k));for(let k of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(k,()=>H=!1);a.addEventListener(`keydown`,k=>{if(K)return;let Q=i.keyStep||M,le={ArrowUp:Q,ArrowRight:Q,ArrowDown:-Q,ArrowLeft:-Q,PageUp:Q*5,PageDown:-Q*5};if(k.key in le)S(v+le[k.key],!0);else if(k.key===`Home`)S(g,!0);else if(k.key===`End`)S(x,!0);else return;k.preventDefault()});function se(k){l(`scale`).replaceChildren(...k.map(Q=>{let le=h.createElement(`div`);return le.className=`vs-tick`+(Q.label?` major`:``),le.style.bottom=N(Q.value)*100+`%`,le.dataset.value=Q.value,Q.label&&le.append(Object.assign(h.createElement(`b`),{textContent:Q.label})),le})),s()}return s(),{get value(){return v},set:k=>S(k,!1),setRange(k,Q){g=k,x=Q,v=o(v),s()},setLimit(k){k!==R&&(R=k,v=o(v),s())},setFloor(k){k!==z&&(z=k,v=o(v),s())},setDisabled(k){k!==K&&(K=k,s())},setTicks:se}}function b(a,i){let g=String(i.value??``),x=!0;a.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let M=a.querySelector(`[data-entry]`),v=a.querySelector(`.keypad-error`),R=()=>M.textContent=g||`0`;function z(l){v.textContent=``,l===`CLR`?g=``:l===`⌫`?g=x?``:g.slice(0,-1):l===`±`?i.signed&&(g=g.startsWith(`-`)?g.slice(1):`-`+g):(x&&(g=g.startsWith(`-`)&&i.signed?`-`:``),l===`.`?!g.includes(`.`)&&(i.decimals??3)>0&&(g+=g.replace(`-`,``)?`.`:`0.`):g.replace(/[-.]/g,``).length<10&&(!g.includes(`.`)||g.split(`.`)[1].length<(i.decimals??3))&&(g+=l)),x=!1,R()}let K=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];a.querySelector(`.keypad-keys`).replaceChildren(...K.map(l=>{if(!l)return h.createElement(`span`);let N=Object.assign(h.createElement(`button`),{type:`button`,textContent:l});return N.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[l]||l),N.onclick=()=>z(l),l===`⌫`&&(N.style.gridColumn=`span 2`),N}));function H(){let l=Number(g),N=g===``||g===`-`||!Number.isFinite(l)?`Enter a number.`:i.validate?.(l);if(N)return v.textContent=N;i.onSave(l)}a.querySelector(`[data-save]`).onclick=H,a.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),a.onkeydown=l=>{if(/^[0-9.]$/.test(l.key))z(l.key);else if(l.key===`Backspace`)z(`⌫`);else if(l.key===`-`&&i.signed)z(`±`);else if(l.key===`Enter`)H();else return;l.preventDefault()},R(),a.querySelector(`[data-save]`).focus()}function ne(a,i,g={}){a.setAttribute(`inputmode`,`none`);let x=Object.assign(h.createElement(`div`),{className:`search-keys`,hidden:!0});x.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let M=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],v=x.querySelector(`.search-status`),R=()=>v.textContent=g.status?g.status():``;function z(s){let S=a.selectionStart??a.value.length,C=a.selectionEnd??a.value.length;a.setRangeText(s,S,C,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function K(){let s=a.selectionStart??a.value.length,S=a.selectionEnd??a.value.length;s===S&&s>0?a.setRangeText(``,s-1,S,`end`):s!==S&&a.setRangeText(``,s,S,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function H(s){if(s===`DONE`)return N();s===`CLEAR`?(a.value=``,a.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?K():z(s===`SPACE`?` `:g.upper?s:s.toLowerCase())}x.querySelector(`.search-rows`).replaceChildren(...M.map(s=>{let S=Object.assign(h.createElement(`div`),{className:`search-row`});return S.replaceChildren(...[...s].map(C=>{let se=Object.assign(h.createElement(`button`),{type:`button`,textContent:C===`SPACE`?``:C});return se.dataset.key=C,se.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[C]||C),C===`DONE`&&(se.className=`primary`),se.addEventListener(`pointerdown`,k=>k.preventDefault()),se.addEventListener(`mousedown`,k=>k.preventDefault()),se.onclick=()=>H(C),se})),S})),i.after(x);function l(){!x.hidden||g.enabled&&!g.enabled()||(i.hidden=!0,x.hidden=!1,R())}function N(){x.hidden=!0,i.hidden=!1,a.blur(),g.onDone?.()}return a.addEventListener(`focus`,l),a.addEventListener(`click`,l),a.addEventListener(`input`,()=>queueMicrotask(R)),a.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),N())}),{show:l,hide:N,reset:()=>{x.hidden=!0,i.hidden=!1},element:x}}function A(a){let i=c(a);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function ce(){h.querySelectorAll(`[data-open]`).forEach(a=>a.onclick=()=>A(a.dataset.open)),h.querySelectorAll(`dialog [data-close]`).forEach(a=>a.onclick=()=>a.closest(`dialog`).close()),h.querySelectorAll(`dialog.modal`).forEach(a=>a.addEventListener(`click`,i=>{i.target===a&&a.close()}))}function u(a,i,{onChange:g}={}){let x=Object.fromEntries(Object.entries(i).map(([H,l])=>[H,l.value])),M=a.querySelector(`.fields-view`),v=h.createElement(`div`);v.hidden=!0,M.after(v);let R=M.querySelector(`[data-error]`);function z(){v.hidden=!0,M.hidden=!1}function K(){for(let[H,l]of Object.entries(i))a.querySelector(`[data-field="${H}"] [data-value]`).textContent=l.format(x[H])}for(let[H,l$1]of Object.entries(i))a.querySelector(`[data-field="${H}"] [data-edit]`).onclick=()=>{R.textContent=``,M.hidden=!0,v.hidden=!1,b(v,m(l({},l$1),{unit:typeof l$1.unit==`function`?l$1.unit():l$1.unit,value:x[H],onSave(N){x[H]=N,z(),K(),g?.(H,N)},onCancel:z}))};return a.addEventListener(`cancel`,H=>{v.hidden||(H.preventDefault(),z())}),a.addEventListener(`close`,z),K(),{values:x,paint:K,error:H=>R&&(R.textContent=H),closePad:z}}function he(a,i,g,x){let M=g,v=()=>a.querySelectorAll(`[${i}]`).forEach(R=>R.classList.toggle(`active`,R.getAttribute(i)===M));return a.querySelectorAll(`[${i}]`).forEach(R=>R.onclick=()=>{M=R.getAttribute(i),v(),x?.(M)}),v(),{get value(){return M}}}let d=a=>(a<0?`−`:``)+Math.abs(a).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,J=a=>a.toLocaleString(void 0,{maximumFractionDigits:4});function oe(a,i,g,x){let M=h.createElement(`canvas`);M.width=a*g,M.height=i*g;let v=M.getContext(`2d`);v.scale(g,g);let R=7,z=()=>((R=R*16807%2147483647)-1)/2147483646,K=v.createRadialGradient(a/2,i/2,0,a/2,i/2,Math.hypot(a,i)/2);K.addColorStop(0,`#061428`),K.addColorStop(1,`#01050c`),v.fillStyle=K,v.fillRect(0,0,a,i);for(let[N,o,s,S]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let C=v.createRadialGradient(N*a,o*i,0,N*a,o*i,s*Math.max(a,i));C.addColorStop(0,S),C.addColorStop(1,`rgba(0, 0, 0, 0)`),v.fillStyle=C,v.fillRect(0,0,a,i)}let H=Math.round(a*i/(x*x*5)),l=x/16;for(let N=0;N<H;N++){let o=z();v.fillStyle=`rgba(${200+z()*55}, ${210+z()*45}, 255, ${.15+o*o*.7})`,v.beginPath(),v.arc(z()*a,z()*i,(.3+o**3*1.2)*l,0,Math.PI*2),v.fill()}return M}function re(a){let i=10**Math.floor(Math.log10(a)),g=a/i;return(g<=1?1:g<=2?2:g<=2.5?2.5:g<=5?5:10)*i}function U(a,i,g,x){if(![...a,...i].every(Number.isFinite))return null;let M=i[0]-a[0],v=i[1]-a[1],R=0,z=1,K=[-M,M,-v,v],H=[a[0],g-a[0],a[1],x-a[1]];for(let l=0;l<4;l++){if(K[l]===0){if(H[l]<0)return null;continue}let N=H[l]/K[l];if(K[l]<0?R=Math.max(R,N):z=Math.min(z,N),R>z)return null}return[a[0]+R*M,a[1]+R*v,a[0]+z*M,a[1]+z*v]}function n(a,i,{width:g,height:x,rem:M,avoid:v=[],keepClear:R=null}){let z=(l,N=400)=>`${N} ${l*M}px system-ui, -apple-system, "Segoe UI", sans-serif`,K=[...h.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(l=>{let N=l.getBoundingClientRect();return{x:N.left,y:N.top,w:N.width,h:N.height}});for(let l of i)K.push({x:l.x-M*.45,y:l.y-M*.45,w:M*.9,h:M*.9});let H=M*1.05;i.sort((l,N)=>N.priority-l.priority),a.textAlign=`left`,a.textBaseline=`alphabetic`;for(let l of i){a.font=z(.84,500);let N=a.measureText(l.name).width;a.font=z(.76);let o=l.detail?a.measureText(l.detail).width:0,s=Math.max(N,o),S=l.detail?H*2:H,C=l.radius+M*.55,k=[[l.x+C,l.y-H*.75],[l.x-C-s,l.y-H*.75],[l.x-s/2,l.y-C-S],[l.x-s/2,l.y+C]].find(([m,D])=>m<M*.3||D<M*.3||m+s>g-M*.3||D+S>x-M*.3||v.some(me=>m<me.x+me.w&&m+s>me.x&&D<me.y+me.h&&D+S>me.y)||R&&!l.insideHub&&Math.hypot(j(R.cx,m,m+s)-R.cx,j(R.cy,D,D+S)-R.cy)<R.r?!1:!K.some(me=>m<me.x+me.w+M*.3&&m+s+M*.3>me.x&&D<me.y+me.h+M*.2&&D+S+M*.2>me.y));if(!k)continue;let[Q,le]=k,we={x:Q,y:le,w:s,h:S};K.push(we),l.contact&&(l.contact.labelBox=we),a.save(),a.shadowColor=`rgba(0, 0, 0, 0.9)`,a.shadowBlur=M*.35,a.font=z(.84,500),a.fillStyle=`#eef7ff`,a.fillText(l.name,Q,le+H*.8),l.detail&&(a.font=z(.76),a.fillStyle=`#9fbad1`,a.fillText(l.detail,Q,le+H*1.82)),a.restore()}}function E(){h.addEventListener(`contextmenu`,a=>{a.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&a.preventDefault()})}function G(){let a=new Qe,i=g=>String(g).padStart(2,`0`);c(`stardate`).textContent=`${a.getFullYear()+500}.${i(a.getMonth()+1)}.${i(a.getDate())}`,c(`clock`).textContent=`${i(a.getHours())}:${i(a.getMinutes())}:${i(a.getSeconds())}`}return{$:c,clamp:j,rem:Z,say:ie,units:de,unitFor:V,formatDistance:Y,distanceWords:F,courseLabel:W,turnLabel:X,verticalSlider:ae,keypad:b,searchKeyboard:ne,openDialog:A,wireDialogs:ce,fieldForm:u,segmented:he,angleFormat:d,numberFormat:J,buildStarfield:oe,niceStep:re,clipSegment:U,placeLabels:n,guardTouch:E,paintClock:G,startClock:L}})();q.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ie=(function(){"use strict";let c=typeof Ze<`u`&&Ze||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],j=`
.menu-list > .qs-menu, .menu-list > .qs-menu:hover { display: grid; gap: 0.5rem; padding: 0 0 0.6rem; border: 0; border-bottom: 1px solid var(--edge-soft); border-radius: 0; background: none; }
.qs-menu h3 { margin: 0; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.16em; color: var(--muted); }
.qs-divisions { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: 0.45rem; }
.qs-divisions button { display: grid; gap: 0.2rem; justify-items: start; text-align: left; padding: 0.6rem 0.8rem; letter-spacing: 0.04em; font-size: 0.88rem; }
.qs-divisions button b { font-weight: 600; }
.qs-divisions button.qs-current { border-color: var(--cyan); }
.qs-overlay .qs-tabs { display: grid; grid-template-columns: repeat(5, 1fr); margin-bottom: 0.9rem; }
.qs-overlay .qs-tabs button { min-height: 2.75rem; font-size: 0.78rem; letter-spacing: 0.04em; }
.qs-overlay .qs-list > a { cursor: pointer; touch-action: manipulation; }
.qs-overlay .qs-list > .qs-here { border-color: var(--cyan); background: rgba(20, 70, 120, 0.45); }
.qs-overlay .qs-here em { margin-left: 0.5rem; font-style: normal; font-size: 0.66rem; letter-spacing: 0.14em; color: var(--cyan); }
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,Z=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,L=null,ee=c[0].key;function ie(){let W=c.flatMap(X=>X.consoles.map(ae=>ae[0]));return Ne.pathname.split(`/`).find(X=>W.includes(X))||``}function te(W,X={},ae=``){let b=Object.assign(h.createElement(W),X);return ae&&(b.innerHTML=ae),b}function de(){let W=c.find(b=>b.key===ee),X=ie();L.querySelector(`h2`).textContent=W.name.toUpperCase(),L.querySelectorAll(`.qs-tabs button`).forEach(b=>b.setAttribute(`aria-selected`,String(b.dataset.division===ee))),L.querySelector(`.qs-list`).replaceChildren(...W.consoles.map(([b,ne,A])=>{let ce=b===X?te(`div`,{className:`qs-here`},`<b>${ne} <em>YOU ARE HERE</em></b><span>${A}</span>`):te(`a`,{href:`../${b}/index.html`},`<b>${ne}</b><span>${A}</span>`);return ce.setAttribute(`role`,`listitem`),ce.dataset.console=b,b===X&&ce.setAttribute(`aria-current`,`page`),ce}))}function V(){L=te(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),L.setAttribute(`aria-labelledby`,`quickSwitchTitle`),L.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${Z}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${c.map(W=>`<button type="button" role="tab" data-division="${W.key}">${W.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,L.querySelector(`.mhead button`).addEventListener(`click`,()=>L.close()),L.querySelectorAll(`.qs-tabs button`).forEach(W=>W.addEventListener(`click`,()=>{ee=W.dataset.division,de()})),L.addEventListener(`click`,W=>{W.target===L&&L.close()}),h.body.appendChild(L)}function Y(W){ee=W,de(),h.getElementById(`menuDialog`)?.close(),L.open||L.showModal()}function F(){let W=h.getElementById(`menuMain`);if(!W||W.querySelector(`.qs-menu`))return;h.head.appendChild(te(`style`,{textContent:j}));let X=ie(),ae=te(`div`,{className:`qs-menu`});ae.setAttribute(`role`,`group`),ae.setAttribute(`aria-labelledby`,`quickSwitchHeading`),ae.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let b of c){let ne=te(`button`,{type:`button`},`<b>${b.name}</b><span>${b.consoles.length} consoles</span>`);ne.dataset.division=b.key,ne.setAttribute(`aria-haspopup`,`dialog`),b.consoles.some(A=>A[0]===X)&&ne.classList.add(`qs-current`),ne.addEventListener(`click`,()=>Y(b.key)),ae.querySelector(`.qs-divisions`).appendChild(ne)}W.prepend(ae),V()}return h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,F):F(),{divisions:c,open:Y}})();q.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var $e=(function(){"use strict";let c=`fullscreenToggle`,j=`fullscreenNotice`,L={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},ee=`
#${j} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${j}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,ie=h.documentElement,te=!1,de=0,V=()=>h.fullscreenElement||h.webkitFullscreenElement||null,Y=()=>V()!==null,F=()=>(typeof ie.requestFullscreen==`function`||typeof ie.webkitRequestFullscreen==`function`)&&(h.fullscreenEnabled===!0||h.webkitFullscreenEnabled===!0),W=()=>ie.requestFullscreen?ie.requestFullscreen({navigationUI:`hide`}):ie.webkitRequestFullscreen(),X=()=>h.exitFullscreen?h.exitFullscreen():h.webkitExitFullscreen?.(),ae=(U,n)=>{U&&typeof U.catch==`function`&&U.catch(n)};function b(U,n={},E=``){let G=Object.assign(h.createElement(U),n);return E&&(G.innerHTML=E),G}function ne(U,n=`info`){let E=h.getElementById(j);E||(E=b(`div`,{id:j}),h.body.appendChild(E)),E.setAttribute(`role`,n===`error`?`alert`:`status`),E.dataset.kind=n,E.textContent=U,E.hidden=!1,Ve(de),de=Le(()=>{E.hidden=!0},7e3)}function A(){te&&(te=!1,ne(L.refused,`error`))}function ce(){let U=h.getElementById(`menuDialog`);U?.open&&U.close()}function u(){if(ce(),!F()){ne(L.unsupported,`error`);return}te=!0;try{ae(W(),A)}catch{A()}}function he(){ce();try{ae(X(),()=>{})}catch{}}function d(){let U=h.getElementById(c);if(!U)return;let[n,E]=Y()?L.exit:L.enter;U.querySelector(`b`).textContent=n,U.querySelector(`span`).textContent=E}function J(){Y()&&te&&ne(L.on),te=!1,d()}function oe(){let U=h.getElementById(`menuMain`);if(!U||h.getElementById(c))return;h.head.appendChild(b(`style`,{textContent:ee}));let n=b(`button`,{type:`button`,id:c},`<b></b><span></span>`);n.addEventListener(`click`,()=>Y()?he():u());let E=U.querySelector(`:scope > .qs-menu`);E?E.after(n):U.prepend(n),d(),h.addEventListener(`fullscreenchange`,J),h.addEventListener(`webkitfullscreenchange`,J),h.addEventListener(`fullscreenerror`,A),h.addEventListener(`webkitfullscreenerror`,A)}return typeof _e<`u`&&_e.installed||(h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,oe):oe()),{isFullscreen:Y,supported:F}})();q.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Be=(function(){"use strict";let c=`mps-app-mode`,j=`mpsBackToStations`,L=new URL(`../`,Ne.href),ee=new URL(`app/`,L).href,ie=new Set([L.href,new URL(`index.html`,L).href]),te=d=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${d})`).matches;function de(){return te(`standalone`)||navigator.standalone===!0?!0:te(`fullscreen`)&&!h.fullscreenElement&&!!navigator.serviceWorker?.controller}function V(){try{return Xe.getItem(c)===`1`}catch{return!1}}function Y(){try{Xe.setItem(c,`1`)}catch{}}let F=d=>d.startsWith(L.href);function W(d){if(!d.href||d.id===j)return!1;let J=d.href.split(`#`)[0];return ie.has(J)?(d.href=ee,d.removeAttribute(`target`),!0):d.target===`_blank`&&F(d.href)?(d.removeAttribute(`target`),!0):!1}let X=`
#${j} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${j}:hover, #${j}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${j} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function ae(){let d=h.createElement(`a`);return d.id=j,d.href=ee,d.setAttribute(`aria-label`,`Back to stations`),d.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,d}function b(d){if(d.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...d.childNodes].some(re=>re.nodeType===Node.TEXT_NODE&&re.textContent.trim()))return!0;let J=getComputedStyle(d);return(re=>re&&re!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(re))(J.backgroundColor)||J.backgroundImage!==`none`||parseFloat(J.borderTopWidth)>0||parseFloat(J.borderLeftWidth)>0}function ne(d,J,oe){if(d.left<0||d.top<0||d.right>innerWidth||d.bottom>innerHeight)return!0;let re=[d.left+2,(d.left+d.right)/2,d.right-2],U=[d.top+2,(d.top+d.bottom)/2,d.bottom-2];for(let n of re)for(let E of U)for(let G of h.elementsFromPoint(n,E)){if(G===J||J.contains(G)||oe&&G.contains(oe))continue;if(G===h.documentElement||G===h.body)break;let a=G.getBoundingClientRect();if(!(a.width>=innerWidth*.6||a.height>=innerHeight*.6)&&b(G))return!0}return!1}function A(d){let J=[d,...d.querySelectorAll(`*`)].filter(E=>E!==d||E.childElementCount===0).filter(E=>E.matches(`img, svg, canvas`)||[...E.childNodes].some(G=>G.nodeType===Node.TEXT_NODE&&G.textContent.trim())).map(E=>E.getBoundingClientRect()).filter(E=>E.width&&E.height);if(!J.length)return d.getBoundingClientRect();let oe=Math.min(...J.map(E=>E.left)),re=Math.max(...J.map(E=>E.right)),U=Math.min(...J.map(E=>E.top)),n=Math.max(...J.map(E=>E.bottom));return{left:oe,right:re,top:U,bottom:n,width:re-oe,height:n-U}}function ce(d){let J=d.offsetWidth,oe=d.offsetHeight,re=h.querySelector(`.brand`),U=[];if(re){let E=A(re),G=Math.max(8,E.top+(E.height-oe)/2);U.push({left:E.right+8,top:G},{left:E.left-8-J,top:G})}U.push({left:8,top:innerHeight-oe-8},{left:8,top:8});for(let E of U){let G={left:E.left,top:E.top,right:E.left+J,bottom:E.top+oe};if(d.style.left=`${E.left}px`,d.style.top=`${E.top}px`,!ne(G,d,re))return E}let n=U[U.length-2];return d.style.left=`${n.left}px`,d.style.top=`${n.top}px`,n}function u(){Y(),h.querySelectorAll(`a[href]`).forEach(W),h.addEventListener(`click`,oe=>{let re=oe.target instanceof Element?oe.target.closest(`a[href]`):null;re&&W(re)},!0);let d=h.createElement(`style`);d.textContent=X,h.head.appendChild(d);let J=ae();h.body.appendChild(J),ce(J),Te(`load`,()=>ce(J)),Le(()=>ce(J),600),Te(`resize`,()=>ce(J)),Te(`orientationchange`,()=>Le(()=>ce(J),200))}let he=de()||V();return he&&(h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,u):u()),{active:he,picker:ee}})();q.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var ue=(function(){"use strict";let c={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},j=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],Z=1e4,L=`shipsim.demo.combat`,ee={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},ie=()=>({critical:{},places:Object.fromEntries(Object.entries(ee).filter(([,o])=>o).map(([o])=>[o,{raised:!0,strength:Z}]))}),te=[],de=j.map(o=>o.key),V=Y();function Y(){try{let o=JSON.parse(Ae.getItem(L)||`null`);if(o&&typeof o==`object`)return{critical:o.critical||{},places:o.places||{}}}catch{}return ie()}function F(){try{Ae.setItem(L,JSON.stringify(V))}catch{}W()}function W(){for(let o of te)try{o(V)}catch(s){console.error(s)}K()}ke.addEventListener(`storage`,o=>{o.key===L&&(V=Y(),W())});let X=o=>c[o]??o,ae=o=>j.find(s=>s.key===o),b=o=>(V.critical[o]||[]).filter(s=>ae(o)?.effects.includes(s)),ne=(o,s)=>b(o).includes(s),A=o=>{let s=b(o);return s.length?`CRITICAL: ${s.map(X).join(`; `)}`:``},ce=o=>o.filter(s=>b(s).length).map(s=>`CRITICAL \xB7 ${ae(s).name}: ${b(s).map(X).join(`; `)}`);function u(o,s){let S=(s||[]).filter(C=>ae(o)?.effects.includes(C));S.length?V.critical[o]=S:delete V.critical[o],F()}function he(o,s){let S=b(o);u(o,S.includes(s)?S.filter(C=>C!==s):[...S,s])}function d(){V.critical={},F()}function J(o,s=3){let S=V.places[o];return!S||!S.raised&&S.strength>=Z?null:{name:o,raised:!!S.raised,strength:S.strength,maxStrength:Z,radiusKm:s}}let oe=o=>{let s=`${Math.round(o.maxStrength>0?o.strength/o.maxStrength*100:0)}%`;return o.raised&&o.strength>0?`SHIELD UP ${s}`:o.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},re=o=>{let s=J(o);return!!s&&s.raised&&s.strength>0};function U(o,s,S=Z){V.places[o]={raised:!!s,strength:Math.max(0,Math.min(Z,S))},F()}function n(o,s=!1){o in ee||(ee[o]=!!s,s&&!(o in V.places)?(V.places[o]={raised:!0,strength:Z},F()):K())}function E(){V=ie(),F()}function G(o){return te.push(o),()=>te.splice(te.indexOf(o),1)}function a(o){de=o.filter(ae),K()}let i=`
.dc-overlay .dc-list { display: grid; gap: 0.55rem; }
.dc-overlay .dc-comp { display: grid; gap: 0.35rem; padding: 0.55rem 0.7rem; border: 1px solid var(--edge-soft, #234); border-radius: 0.5rem; }
.dc-overlay .dc-comp > b { font-size: 0.82rem; letter-spacing: 0.08em; }
.dc-overlay .dc-comp.dc-hit { border-color: #f45b65; }
.dc-overlay .dc-comp.dc-hit > b { color: #f45b65; }
.dc-overlay .dc-effects { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.dc-overlay .dc-effects button { min-height: 2.4rem; padding: 0.35rem 0.6rem; font-size: 0.74rem; text-align: left; }
.dc-overlay .dc-effects button[aria-pressed="true"] { border-color: #f45b65; color: #ffb3b8; background: rgba(140, 25, 35, 0.35); }
.dc-overlay h3 { margin: 0.6rem 0 0.2rem; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.16em; color: var(--muted, #8aa); }
.dc-overlay .dc-actions { position: sticky; top: -1.1rem; z-index: 1; display: flex; gap: 0.5rem; margin: 0 0 0.6rem; padding: 0.5rem 0; background: var(--panel-solid, #07111d); }
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,g=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,x=null,M=``;function v(o,s={},S=``){let C=Object.assign(h.createElement(o),s);return S&&(C.innerHTML=S),C}function R(o){let s=v(`div`,{className:`dc-comp`+(b(o.key).length?` dc-hit`:``)});s.dataset.component=o.key,s.appendChild(v(`b`,{textContent:o.name.toUpperCase()}));let S=v(`div`,{className:`dc-effects`});for(let C of o.effects){let se=v(`button`,{type:`button`,textContent:X(C)});se.dataset.effect=C,se.setAttribute(`aria-pressed`,String(ne(o.key,C))),se.addEventListener(`click`,()=>he(o.key,C)),S.appendChild(se)}return s.appendChild(S),s}function z(o){let s=V.places[o]||{raised:!1,strength:Z},S=v(`div`,{className:`dc-comp`});S.dataset.place=o,S.appendChild(v(`b`,{textContent:`${o.toUpperCase()} \xB7 ${oe(m(l({},s),{maxStrength:Z}))}`}));let C=v(`div`,{className:`dc-effects`});for(let[se,k,Q]of[[`Raise`,!0,Z],[`Drain`,!0,0],[`Lower`,!1,Z]]){let le=v(`button`,{type:`button`,textContent:se});le.dataset.shield=se.toLowerCase(),le.setAttribute(`aria-pressed`,String(!!s.raised===k&&s.strength===Q)),le.addEventListener(`click`,()=>U(o,k,Q)),C.appendChild(le)}return S.appendChild(C),S}function K(){if(!x)return;let o=JSON.stringify([V,de,Object.keys(ee)]);if(o===M)return;M=o;let s=x.querySelector(`.dc-list`),S=j.filter(k=>de.includes(k.key)),C=j.filter(k=>!de.includes(k.key)),se=[...new Set([...Object.keys(ee),...Object.keys(V.places)])];s.replaceChildren(...S.map(R),...C.length?[v(`h3`,{textContent:S.length?`OTHER COMPONENTS`:`COMPONENTS`}),...C.map(R)]:[],v(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...se.map(z))}function H(){K(),h.getElementById(`menuDialog`)?.close(),x.open||x.showModal()}function l$2(){let o=h.getElementById(`menuMain`);if(!o||o.querySelector(`#openCritical`))return;h.head.appendChild(v(`style`,{textContent:i})),x=v(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),x.setAttribute(`aria-labelledby`,`criticalTitle`),x.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${g}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,x.querySelector(`.mhead button`).addEventListener(`click`,()=>x.close()),x.querySelector(`#criticalClear`).addEventListener(`click`,d),x.querySelector(`#criticalReset`).addEventListener(`click`,()=>{V.places=ie().places,F()}),x.addEventListener(`click`,C=>{C.target===x&&x.close()}),h.body.appendChild(x);let s=v(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,H);let S=o.querySelector(`.qs-menu`);S?S.after(s):o.prepend(s)}h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,l$2):l$2();let N={EFFECTS:c,COMPONENTS:j,PLACE_MAX:Z,text:X,component:ae,critical:b,has:ne,banner:A,lines:ce,set:u,toggle:he,clearCritical:d,placeShield:J,placeShieldText:oe,shielded:re,setPlaceShield:U,registerPlace:n,reset:E,onChange:G,page:a,open:H};return ke.DemoCombat=N,N})();ke.DemoCombat!==void 0&&(ue=ke.DemoCombat),q.script(`TractorBeam/tractor.js`,{src:`tractor.js?v=20261109`});var je=(function(){"use strict";let{$:c,clamp:j,say:Z,fieldForm:L,numberFormat:ee}=ye,ie=.1,te=`http://www.w3.org/2000/svg`,de=20,V=120,Y=.08,F=e=>e*Math.PI/180,W=e=>e*180/Math.PI,X=e=>(e%360+540)%360-180,ae=e=>(e%360+360)%360,b=(e,t=1)=>e.toLocaleString(void 0,{minimumFractionDigits:t,maximumFractionDigits:t}),ne=e=>(e<-.05?`−`:e>.05?`+`:``)+b(Math.abs(e))+`°`,A=e=>e>=1e9?ee(Math.round(e/1e9))+` MKM`:e>=1e5?ee(Math.round(e/1e3))+` km`:e>=1e4?b(e/1e3,1)+` km`:e>=1e3?b(e/1e3,2)+` km`:Math.round(e)+` m`,ce={beamRange:5e3,maxSpeed:100,turnRate:6,clearance:40,available:12,idlePower:1,maxPower:12,warpRadius:500,alignTolerance:10},u=l({},ce),he=()=>ue.has(`tractor`,`range-halved`),d=()=>u.beamRange*(he()?.5:1),J=[{name:`Freighter Meridian`,note:`Disabled · drifting`,bearing:-14,range:2400,length:180,yaw:75,shields:!1},{name:`Shuttle Kestrel`,note:`Adrift · no power`,bearing:12,range:1100,length:40,yaw:200,shields:!1},{name:`Training ship A`,note:`Holding station`,bearing:-38,range:7800,length:430,yaw:168,shields:!0}],oe=[{key:`station`,name:`Training Station Halcyon`,kind:`station`,bearing:32,distance:14200,radius:450},{key:`earth`,name:`Earth`,kind:`planet`,bearing:-24,distance:192e6,radius:6371e3,color:`#638fbb`,model:!0},{key:`earth-sat-1`,name:`Moon`,kind:`moon`,bearing:156,distance:192e6,radius:1737e3,color:`#a5aab0`,model:!0},{key:`sol`,name:`Sol`,kind:`star`,bearing:105,distance:1496e8,radius:6957e5,color:`#ffe1a0`,model:!0}],re={station:`Stations`,planet:`Planets`,moon:`Moons`,star:`Stars`},U=[`Courier Vega`,`Tug Brannock`,`Runabout Iris`,`Hauler Tamsin`,`Scout Orrin`],n;function E(){n={ships:J.map(e=>l({},e)),aim:0,zoom:1,panTo:null,held:null,rates:{radial:0,orbit:0,turn:0,speed:0}}}E();let G=()=>n.ships.find(e=>e.name===n.held)||null,a=e=>u.idlePower+(u.maxPower-u.idlePower)*j(e/d(),0,1);function i(){return u.available>=u.maxPower?d():u.available<u.idlePower||u.maxPower<=u.idlePower?0:d()*(u.available-u.idlePower)/(u.maxPower-u.idlePower)}let g=()=>u.available>=u.idlePower,x=()=>G()?a(G().range):u.idlePower,M=e=>V/2+e.length/2+u.clearance,v=(e,t)=>Math.max(.6,W(Math.atan(e/Math.max(1,t))));function R(){return[...n.ships.map(t=>({object:t,kind:`ship`,range:t.range,off:Math.abs(X(t.bearing-n.aim)),size:v(t.length/2,t.range)})),...oe.map(t=>({object:t,kind:t.kind,range:t.distance,off:Math.abs(X(t.bearing-n.aim)),size:v(t.radius,t.distance)}))].filter(t=>t.off<=t.size).sort((t,r)=>t.range-r.range)[0]||null}function z(){if(n.held)return`The beam is holding ${n.held}. Release it first.`;if(!g())return`Not enough power to run the emitter: ${b(u.idlePower)} PU needed, ${b(u.available)} PU available.`;let e=R();return e?e.kind!==`ship`?`${re[e.kind]} cannot be tractored. The beam holds ships only.`:e.range>d()?`${e.object.name} is ${A(e.range)} away; the beam reaches ${A(d())}.`:e.object.shields?`${e.object.name} has its shields up. The beam cannot lock through shields.`:a(e.range)>u.available+1e-9?`Holding ${e.object.name} at ${A(e.range)} needs ${b(a(e.range))} PU; ${b(u.available)} PU available reaches ${A(i())}.`:null:`Nothing under the reticle. Line up on a ship within beam range.`}function K(e){let t=e.range+e.length/2<=u.warpRadius,r=X(e.yaw),y=Math.abs(r)<=u.alignTolerance;return{inside:t,aligned:y,ready:t&&y,toGo:Math.max(0,e.range+e.length/2-u.warpRadius),turn:r}}function H(){let e=z();if(e)return Z(e),ge();let t=R().object;n.held=t.name,n.panTo=null,Z(`Tractor beam locked on ${t.name}.`),ge()}function l$3(e){if(!n.held)return Z(`The beam is not holding anything.`);Z(e||`${n.held} released.`),n.held=null,C.position.reset(),C.heading.reset(),ge()}function N(){if(n.held)return Z(`The view follows ${n.held} while the beam holds it.`);let e=n.ships.filter(t=>t.range<=d()&&!t.shields).sort((t,r)=>ae(t.bearing-n.aim-.5)-ae(r.bearing-n.aim-.5));if(!e.length)return Z(`No ships the beam can lock within range.`);n.panTo=e[0].bearing,Z(`Lining up on ${e[0].name}.`)}function o(){if(n.ships.length>=8)return Z(`That is enough ships for the demo.`);let e=U.find(t=>!n.ships.some(r=>r.name===t));n.ships.push({name:e,note:`Drifting`,bearing:Math.round(Math.random()*120-60),range:Math.round(600+Math.random()*3900),length:Math.round(40+Math.random()*260),yaw:Math.round(Math.random()*360),shields:!1}),Z(`${e} added nearby.`),ge()}function s(e=ie){if(n.panTo!==null){let $=X(n.panTo-n.aim),pe=150*e;n.aim=X(n.aim+j($,-pe,pe)),Math.abs($)<=pe&&(n.panTo=null)}let t=G();if(!t){n.rates={radial:0,orbit:0,turn:0,speed:0};return}if(a(t.range)>u.available+1e-9)return l$3(`Beam lost: not enough power to hold ${t.name} at ${A(t.range)}.`);if(t.shields)return l$3(`Beam lost: ${t.name} raised its shields.`);if(t.range>d()+.5)return l$3(`Beam lost: ${t.name} is beyond the beam's ${A(d())} reach.`);let{x:r,y}=C.position.value,B=-y,O=Math.min(1,Math.hypot(r,B)),I=u.maxSpeed*O,P=O>0?B/Math.hypot(r,B)*I:0,p=O>0?r/Math.hypot(r,B)*I:0,f=t.range;t.range=j(t.range+P*e,M(t),Math.max(f,Math.min(d(),i())));let T=W(p*e/t.range);t.bearing=X(t.bearing+T);let w=C.heading.value.x*u.turnRate;t.yaw=ae(t.yaw+w*e),n.rates={radial:(t.range-f)/e,orbit:T/e,turn:w,speed:I},n.aim=t.bearing}function S(e,{horizontal:t=!1}={}){let r=e.querySelector(`.stick-knob`),y=null,B=!0,O={x:0,y:0},I={x:0,y:0};function P(w,$){r.style.transform=`translate(calc(-50% + ${(w*100).toFixed(1)}%), calc(-50% + ${($*100).toFixed(1)}%))`,e.classList.toggle(`active`,!!(w||$))}function p(w,$){t&&($=0);let pe=Math.hypot(w,$);pe>1&&(w/=pe,$/=pe);let ve=Math.min(1,pe),Se=ve<Y?0:(ve-Y)/(1-Y);I.x=ve?w/ve*Se:0,I.y=ve?$/ve*Se:0,P(w,$)}function f(w){let $=e.getBoundingClientRect(),pe=$.width*.36;p((w.clientX-($.left+$.width/2))/pe,(w.clientY-($.top+$.height/2))/pe)}e.addEventListener(`pointerdown`,w=>{if(!(!B||y!==null)){w.preventDefault(),y=w.pointerId;try{e.setPointerCapture(w.pointerId)}catch{}f(w)}}),e.addEventListener(`pointermove`,w=>w.pointerId===y&&f(w));let T=w=>{w.pointerId===y&&(y=null,p(O.x,O.y))};for(let w of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(w,T);return{value:I,get held(){return y!==null},set:p,keyboard(w,$){O={x:w,y:$},y===null&&p(w,$)},reset(){y=null,O={x:0,y:0},p(0,0)},setEnabled(w){B=w,e.classList.toggle(`disabled`,!w),w||this.reset()}}}let C={position:S(c(`positionStick`)),heading:S(c(`headingStick`),{horizontal:!0})},se=new Set;function k(){let e=t=>se.has(t)?1:0;C.position.keyboard(e(`d`)-e(`a`),e(`s`)-e(`w`)),C.heading.keyboard(e(`e`)-e(`q`),0)}ke.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target instanceof Element&&e.target.closest(`input, textarea, dialog`))return;let t=e.key.toLowerCase();`wasdqe`.includes(t)&&t.length===1?(se.add(t),k(),e.preventDefault()):(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&!n.held?(n.aim=X(n.aim+(e.key===`ArrowLeft`?-.5:.5)/(e.shiftKey?5:1)),n.panTo=null,e.preventDefault()):e.key===`+`||e.key===`=`?n.zoom=j(n.zoom*1.25,1,de):e.key===`-`&&(n.zoom=j(n.zoom/1.25,1,de))}),ke.addEventListener(`keyup`,e=>{se.delete(e.key.toLowerCase()),k()}),ke.addEventListener(`blur`,()=>(se.clear(),k()));let Q=c(`stars`),le=c(`hud`),we=Q.getContext(`2d`),m$1=le.getContext(`2d`),D={W:0,H:0,dpr:1,s:1,cx:0,cy:0},me=()=>ye.rem(),He=(e,t=600)=>`${t} ${e}px system-ui, -apple-system, "Segoe UI", sans-serif`,Ce=()=>520*n.zoom*D.s,gt=Array.from({length:1400},(e,t)=>({bearing:(.5+.7548776662466927*t)%1*360-180,elevation:W(Math.asin(2*((.5+.5698402909980532*t)%1)-1)),size:1+t%3,color:[`#ffc4b5`,`#a9d5ff`,`#fff0ad`,`#ffffff`][t%4]})),Fe=``;function et(){let e=innerWidth,t=innerHeight,r=Math.min(devicePixelRatio||1,2);if(!(e===D.W&&t===D.H&&r===D.dpr)){Object.assign(D,{W:e,H:t,dpr:r,s:e/600,cx:e/2,cy:t/2});for(let y of[Q,le])y.width=Math.round(e*r),y.height=Math.round(t*r);Fe=``}}function ut(){let e=[D.W,D.H,D.dpr,n.aim.toFixed(3),n.zoom.toFixed(3)].join();if(e===Fe)return;Fe=e;let t=Ce();we.setTransform(D.dpr,0,0,D.dpr,0,0),we.clearRect(0,0,D.W,D.H);for(let r of gt){let y=X(r.bearing-n.aim);if(Math.abs(y)>=65)continue;let B=F(y),O=D.cx+t*Math.tan(B),I=D.cy-t*Math.tan(F(r.elevation))/Math.cos(B);O<-4||O>D.W+4||I<-4||I>D.H+4||(we.fillStyle=r.color,we.beginPath(),we.arc(O,I,Math.min(2.4,Math.max(.6,r.size/2*D.s*.75)),0,Math.PI*2),we.fill())}}function tt(e,t,r){let y=F(-n.aim),B=e*Math.cos(y)+r*Math.sin(y),O=-e*Math.sin(y)+r*Math.cos(y);return{x:D.cx+Ce()*B/Math.max(.1,O),y:D.cy-Ce()*t/Math.max(.1,O),z:O}}let at=(e,t)=>[Math.sin(F(e))*t,Math.cos(F(e))*t];function ft(e){let[t,r]=at(e.bearing,e.range),y=F(e.yaw),B=e.length/2,O=e.length*.164,I=e.length*.125,P=[];for(let T of[-B,B])for(let w of[-O,O])for(let $ of[-I,I]){let pe=t+T*Math.sin(y)+w*Math.cos(y),ve=r+T*Math.cos(y)-w*Math.sin(y);P.push(tt(pe,$,ve))}if(P.some(T=>T.z<1))return null;let p=P.map(T=>T.x),f=P.map(T=>T.y);return{x:Math.min(...p),y:Math.min(...f),w:Math.max(...p)-Math.min(...p),h:Math.max(...f)-Math.min(...f),cx:(Math.min(...p)+Math.max(...p))/2,cy:(Math.min(...f)+Math.max(...f))/2}}let We=e=>Math.abs(X(e-n.aim))<80,Re=new URLSearchParams(Ne.search).get(`models`)!==`0`,Ue=null,Pe=!Re,De=!Re;Re&&ke.LaunchScene?Ue=LaunchScene.create(c(`scene3d`),{onReady:()=>Pe=!0,onError:()=>{De=Pe=!0,Z(`3D models unavailable. Ships are shown as outlines.`)}}):De=Pe=!0;function bt(){!Ue||De||Ue.update({bodies:oe.filter(e=>e.model).map(e=>({key:e.key,kind:e.kind,bearing:e.bearing,distance:e.distance,radiusMeters:e.radius,color:e.color})),targets:n.ships.filter(e=>We(e.bearing)).map(e=>({name:e.name,bearing:e.bearing,range:e.range,length:e.length,yaw:e.yaw})),aim:n.aim,focal:520*n.zoom,width:D.W,height:D.H})}let Oe=[],xe={held:`#4fe08d`,ready:`#4fd6ff`,far:`#7f95a8`,body:`#a0c3d4`};function vt(e){let t=D.s,r=me();m$1.setTransform(D.dpr,0,0,D.dpr,0,0),m$1.clearRect(0,0,D.W,D.H),Oe=[],m$1.strokeStyle=`rgba(80, 140, 190, 0.25)`,m$1.lineWidth=1,m$1.beginPath(),m$1.moveTo(0,D.cy),m$1.lineTo(D.W,D.cy),m$1.stroke();for(let p of oe){if(!We(p.bearing))continue;let[f,T]=at(p.bearing,p.distance),w=tt(f,0,T),$=Math.max(4,Ce()*p.radius/w.z);p.model||(m$1.fillStyle=`rgba(70, 110, 140, 0.55)`,m$1.strokeStyle=xe.body,m$1.lineWidth=1.5,m$1.beginPath(),m$1.arc(w.x,w.y,$,0,Math.PI*2),m$1.fill(),m$1.stroke(),m$1.beginPath(),m$1.ellipse(w.x,w.y,$*1.9,$*.45,0,0,Math.PI*2),m$1.stroke()),p.kind===`station`&&p!==(!G()&&R()?.object)&&nt(p.name,A(p.distance),w.x,w.y+$+1.2*r,xe.body),Oe.push({key:`body:`+p.key,bearing:p.bearing,x:w.x-$,y:w.y-$,w:$*2,h:$*2,depth:p.distance})}let y=G(),B=!y&&R()?.object;for(let p of[...n.ships].sort((f,T)=>T.range-f.range)){if(!We(p.bearing))continue;let f=ft(p);if(!f)continue;let T=p===y?xe.held:p.range<=d()&&!p.shields?xe.ready:xe.far,w=6*t*.5;De&&(m$1.fillStyle=`rgba(120, 150, 175, 0.35)`,m$1.fillRect(f.x,f.y+f.h*.3,f.w,f.h*.4)),p.shields&&(m$1.save(),m$1.fillStyle=`rgba(120, 190, 255, 0.10)`,m$1.strokeStyle=`rgba(150, 210, 255, 0.55)`,m$1.lineWidth=1.2,m$1.beginPath(),m$1.ellipse(f.cx,f.cy,f.w*.62+6,f.h*.62+6,0,0,Math.PI*2),m$1.fill(),m$1.stroke(),m$1.restore()),m$1.strokeStyle=T,m$1.lineWidth=p===y?2:1.2,p===y?yt(f.x-w,f.y-w,f.w+w*2,f.h+w*2):m$1.strokeRect(f.x-w,f.y-w,f.w+w*2,f.h+w*2),p!==B&&nt(p.name,`${A(p.range)}${p.range>d()?` · OUT OF RANGE`:``}${p.shields?` · SHIELDS UP`:``}`,f.cx,f.y+f.h+w+1.2*r,T),Oe.push({key:`ship:`+p.name,bearing:p.bearing,x:f.x-12,y:f.y-12,w:f.w+24,h:f.h+24,depth:p.range}),p===y&&wt(f,e)}let O=R(),I=!n.held&&O&&z(),P=n.held?xe.held:O?I?`#ffb648`:xe.ready:`#75efd0`;m$1.strokeStyle=P,m$1.lineWidth=2,m$1.beginPath(),m$1.arc(D.cx,D.cy,24*t*.5,0,Math.PI*2);for(let[p,f,T,w]of[[-35,0,-13,0],[13,0,35,0],[0,-35,0,-13],[0,13,0,35]])m$1.moveTo(D.cx+p*t*.5,D.cy+f*t*.5),m$1.lineTo(D.cx+T*t*.5,D.cy+w*t*.5);m$1.stroke(),Re&&!Pe&&(m$1.fillStyle=`#93b6cb`,m$1.font=He(.8*r),m$1.textAlign=`center`,m$1.fillText(`LOADING 3D MODELS…`,D.cx,D.cy-40*t*.5))}function yt(e,t,r,y){let B=Math.min(r,y)*.3;m$1.beginPath();for(let[O,I,P,p]of[[e,t,1,1],[e+r,t,-1,1],[e,t+y,1,-1],[e+r,t+y,-1,-1]])m$1.moveTo(O+P*B,I),m$1.lineTo(O,I),m$1.lineTo(O,I+p*B);m$1.stroke()}function nt(e,t,r,y,B){let O=me();m$1.save(),m$1.textAlign=`center`,m$1.shadowColor=`rgba(0, 0, 0, 0.9)`,m$1.shadowBlur=O*.35,m$1.font=He(.8*O,500),m$1.fillStyle=`#eef7ff`,m$1.fillText(e,r,y),m$1.font=He(.72*O,400),m$1.fillStyle=B,m$1.fillText(t,r,y+O*.95),m$1.restore()}function wt(e,t){let r=D.cx,y=D.H+10,B=Math.max(e.w,e.h)*.6+6,O=e.cx,I=e.cy,P=Math.atan2(I-y,O-r),p=-Math.sin(P),f=Math.cos(P),T=m$1.createLinearGradient(r,y,O,I);T.addColorStop(0,`rgba(120, 255, 190, 0.05)`),T.addColorStop(1,`rgba(120, 255, 190, 0.28)`),m$1.fillStyle=T,m$1.beginPath(),m$1.moveTo(r+p*8,y+f*8),m$1.lineTo(O+p*B,I+f*B),m$1.lineTo(O-p*B,I-f*B),m$1.lineTo(r-p*8,y-f*8),m$1.closePath(),m$1.fill(),m$1.save(),m$1.strokeStyle=`rgba(160, 255, 210, 0.75)`,m$1.lineWidth=2,m$1.setLineDash([10,16]),m$1.lineDashOffset=-(t/18)%26,m$1.beginPath(),m$1.moveTo(r,y),m$1.lineTo(O,I),m$1.stroke(),m$1.restore()}(function(){let t=new Map,r=!1,y=0,B=!1,O=()=>{let[P,p]=[...t.values()];return P&&p?Math.hypot(P.x-p.x,P.y-p.y):0};le.addEventListener(`pointerdown`,P=>{le.setPointerCapture(P.pointerId),t.set(P.pointerId,{x:P.clientX,y:P.clientY}),t.size===1&&(r=!1,B=!1),y=O()}),le.addEventListener(`pointermove`,P=>{let p=t.get(P.pointerId);if(!p)return;let f=P.clientX-p.x;if(t.set(P.pointerId,{x:P.clientX,y:P.clientY}),t.size===2){let T=O();y>0&&T>0&&(n.zoom=j(n.zoom*T/y,1,de)),y=T,r=!0;return}if(!(Math.abs(f)<.5&&!r)){if(r=!0,n.held){B||Z(`The view follows ${n.held} while the beam holds it.`),B=!0;return}n.panTo=null,n.aim=X(n.aim-W(Math.atan(f/Ce())))}});let I=P=>{if(!t.has(P.pointerId)||(t.delete(P.pointerId),y=O(),t.size||r||P.type!==`pointerup`||n.held))return;let p=Oe.filter(f=>P.clientX>=f.x&&P.clientX<=f.x+f.w&&P.clientY>=f.y&&P.clientY<=f.y+f.h).sort((f,T)=>f.depth-T.depth)[0];p&&(n.panTo=p.bearing)};for(let P of[`pointerup`,`pointercancel`,`lostpointercapture`])le.addEventListener(P,I);le.addEventListener(`wheel`,P=>{P.preventDefault(),n.zoom=j(n.zoom*Math.exp(-P.deltaY*(P.deltaMode===1?16:1)*.002),1,de)},{passive:!1})})();let rt=c(`plot`),fe=(e,t,r=rt)=>{let y=h.createElementNS(te,e);for(let[B,O]of Object.entries(t))y.setAttribute(B,O);return r.append(y),y};function kt(){let e=G(),t=e?j((e.range+e.length)*1.35,u.warpRadius*1.5,d()*1.12):d()*1.12,r=100/t,y=(p,f)=>[Math.sin(F(p))*f*r,-Math.cos(F(p))*f*r];c(`plotScale`).textContent=`EDGE ${A(t)}`,rt.replaceChildren();let B=fe(`defs`,{});for(let[p,f]of[[`tintHeld`,`0.2 0 0 0 0.05  0 0.85 0 0 0.25  0 0 0.45 0 0.1  0 0 0 1 0`],[`tintReady`,`0.2 0 0 0 0.05  0 0.7 0 0 0.25  0 0 0.85 0 0.3  0 0 0 1 0`],[`tintFar`,`0.42 0 0 0 0  0 0.48 0 0 0  0 0 0.55 0 0  0 0 0 0.85 0`]]){let T=fe(`filter`,{id:p,"color-interpolation-filters":`sRGB`},B);fe(`feColorMatrix`,{type:`matrix`,values:f},T)}fe(`circle`,{r:104,class:`p-bg`}),d()*r<=106&&fe(`circle`,{r:(d()*r).toFixed(1),class:`p-range`}),fe(`circle`,{r:(u.warpRadius*r).toFixed(1),class:`p-warp`+(e&&K(e).ready?` ready`:``)});let[O,I]=y(n.aim,t);fe(`line`,{x1:0,y1:0,x2:O.toFixed(1),y2:I.toFixed(1),class:`p-aim`});let P=(p,f,T,w,$,pe,ve)=>{let Se=Math.max(ve,w*1.04*r);fe(`image`,l({href:`../Helm/assets/terran-escort-top.png`,x:(p-Se/2).toFixed(2),y:(f-Se/2).toFixed(2),width:Se.toFixed(2),height:Se.toFixed(2),transform:`rotate(${(90+T).toFixed(1)} ${p.toFixed(2)} ${f.toFixed(2)})`,class:$},pe?{filter:`url(#${pe})`}:{}))};P(0,0,0,V,`p-own`,null,26);for(let p of n.ships){if(p.range>t*1.04)continue;let[f,T]=y(p.bearing,p.range),w=p===e?`held`:p.range<=d()&&!p.shields?`ready`:`far`;p===e&&fe(`line`,{x1:0,y1:0,x2:f.toFixed(1),y2:T.toFixed(1),class:`p-beam`}),p.shields&&fe(`circle`,{cx:f.toFixed(1),cy:T.toFixed(1),r:Math.max(4.5,p.length*.65*r).toFixed(1),class:`p-shield`}),P(f,T,p.yaw,p.length,`p-ship `+w,{held:`tintHeld`,ready:`tintReady`,far:`tintFar`}[w],w===`held`?26:20),p===e&&(fe(`text`,{x:(f+12).toFixed(1),y:(T-8).toFixed(1),class:`p-label`}).textContent=p.name)}}let _=(e,t)=>{let r=c(e);r.textContent!==t&&(r.textContent=t)};function xt(){return g()?n.held?G()&&K(G()).ready?[`WARP READY`,`ok`]:[`LOCKED`,`ok`]:z()?[`STANDBY`,`off`]:[`READY`,`busy`]:[`NO POWER`,`bad`]}function St(){let e=G();if(e){let r=K(e);return r.ready?[`${e.name} is inside the warp field and aligned. Ready to extend the warp field around it.`,`ok`]:r.inside?[`${e.name} is inside the warp field. Turn it ${b(Math.abs(r.turn),0)}\xB0 to ${r.turn>0?`port`:`starboard`} to match our heading.`,`busy`]:[`Holding ${e.name} at ${A(e.range)}. Pull it within the ${A(u.warpRadius)} warp field: ${A(r.toGo)} to go.`,`busy`]}if(!g())return[`Not enough power to run the emitter: ${b(u.idlePower)} PU needed, ${b(u.available)} PU available.`,`bad`];let t=R();return t?t.kind!==`ship`?[`${t.object.name} \xB7 ${A(t.range)}. ${re[t.kind]} cannot be tractored; the beam holds ships only.`,`warn`]:t.range>d()?[`${t.object.name} is ${A(t.range)} away. Close to within ${A(d())} to lock on.`,`warn`]:t.object.shields?[`${t.object.name} has its shields up. The beam cannot lock on a shielded ship.`,`warn`]:a(t.range)>u.available+1e-9?[`Holding ${t.object.name} at ${A(t.range)} needs ${b(a(t.range))} PU. With ${b(u.available)} PU the beam holds out to ${A(i())}.`,`warn`]:[`${t.object.name} is in beam range under the reticle. Engage the beam to lock on.`,`busy`]:[`Line the reticle up on a ship within beam range, or tap one. Next Ship swings to the ships in range.`,`off`]}function ge(){let e=G(),t=R(),r=!!e,[y,B]=xt();_(`state`,y),c(`stateBox`).dataset.level=B,_(`caption`,`TRACTOR EMITTER \xB7 UNSHIELDED SHIPS ONLY \xB7 RANGE ${A(d()).toUpperCase()}${he()?` (HALVED)`:``} \xB7 ALL-ROUND COVERAGE`),Et(),_(`aimMode`,r?`FOLLOWING HELD SHIP`:`MANUAL AIM`),_(`aimValue`,ne(n.aim)),c(`aimTape`).classList.toggle(`following`,r),c(`aimMarker`).style.left=(n.aim+180)/360*100+`%`,c(`heldMarker`).hidden=!r,r&&(c(`heldMarker`).style.left=(e.bearing+180)/360*100+`%`);let O=c(`reticleChip`);if(O.hidden=!t||r,t&&!r){let T=z();_(`reticleName`,t.object.name),_(`reticleRange`,A(t.range)),_(`reticleStatus`,t.kind!==`ship`?`SHIPS ONLY`:t.range>d()?`OUT OF RANGE`:t.object.shields?`SHIELDS UP`:T?`NOT ENOUGH POWER`:`LOCKABLE \xB7 ${b(a(t.range))} PU`),O.dataset.level=T?`warn`:`ok`}_(`emitterState`,y),c(`emitterState`).dataset.level=B,_(`powerDraw`,b(x())),_(`powerAvailable`,b(u.available)),c(`powerAvailable`).classList.toggle(`bad`,!g()||i()<d()),c(`loadBar`).style.width=j(x()/Math.max(.1,u.maxPower)*100,0,100)+`%`,_(`rangeLimit`,he()?`${A(d())} \xB7 HALVED`:A(d())),c(`rangeLimit`).classList.toggle(`bad`,he()),_(`reachReading`,i()>=d()?`full range`:A(i())),c(`reachReading`).className=i()<d()?`warn`:``,_(`moveReading`,r?`${b(n.rates.speed,0)} of ${b(u.maxSpeed,0)} m/s`:`max ${b(u.maxSpeed,0)} m/s`),_(`turnReading`,r?`${b(Math.abs(n.rates.turn))} of ${b(u.turnRate)}\xB0/s`:`max ${b(u.turnRate)}\xB0/s`),C.position.setEnabled(r),C.heading.setEnabled(r),_(`positionNote`,r?e.range<=M(e)+.5?`MINIMUM CLEARANCE`:e.range>=d()-.5?`BEAM LIMIT`:e.range>=i()-.5?`POWER LIMIT`:`HOLDING`:`NO LOCK`),_(`headingNote`,r?`${b(Math.abs(X(e.yaw)),0)}\xB0`:`NO LOCK`),_(`radialRate`,`${n.rates.radial>=.5?`+`:n.rates.radial<=-.5?`−`:``}${b(Math.abs(n.rates.radial),0)} m/s`),_(`orbitRate`,ne(n.rates.orbit).replace(`°`,`°/s`));let I=e?{object:e,kind:`ship`,range:e.range}:t;if(_(`targetTitle`,e?`HELD SHIP`:`TARGET`),c(`targetPanel`).dataset.affiliation=I?I.kind!==`ship`?`body`:e?`friendly`:I.range<=d()&&!I.object.shields?`ready`:`far`:`none`,I){let T=I.object,w=I.kind===`ship`;_(`targetKind`,w?e?`LOCKED`:T.shields?`SHIP · SHIELDS UP`:I.range<=d()?`SHIP · IN RANGE`:`SHIP · OUT OF RANGE`:I.kind.toUpperCase()+` · NOT TRACTORABLE`),_(`targetName`,T.name),_(`targetSub`,w?`${T.length} m hull \xB7 ${T.note} \xB7 shields ${T.shields?`up`:`down`}`:`${re[I.kind].slice(0,-1)} \xB7 radius ${A(T.radius)}`),_(`targetRange`,A(I.range)),_(`targetBearing`,ne(T.bearing)),_(`targetHeading`,w?ne(X(T.yaw)):`—`);let $=w?K(T):null;_(`targetWarp`,$?$.ready?`READY`:$.inside?`TURN ${b(Math.abs($.turn),0)}\xB0`:`${A($.toGo)} OUT`:`—`),c(`targetWarp`).dataset.level=$?$.ready?`ok`:`warn`:``}else{_(`targetKind`,`NONE`),_(`targetName`,`Nothing under the reticle`),_(`targetSub`,`Drag to aim, or tap a ship`);for(let T of[`targetRange`,`targetBearing`,`targetHeading`,`targetWarp`])_(T,`—`)}let P=z();c(`engageBtn`).classList.toggle(`blocked`,!!P),c(`engageBtn`).setAttribute(`aria-disabled`,String(!!P)),c(`releaseBtn`).classList.toggle(`blocked`,!r),c(`releaseBtn`).setAttribute(`aria-disabled`,String(!r)),c(`nextBtn`).classList.toggle(`blocked`,r);let[p,f]=St();_(`advisory`,p),c(`advisory`).dataset.level=f,kt(),c(`diagnosticsDialog`).open&&ot(),c(`menuDialog`).open&&(c(`addShip`).disabled=n.ships.length>=8)}let it=null;function Et(){let e=ue.critical(`tractor`),t=e.length?`Tractor beam: ${e.map(ue.text).join(`; `)}`:``;if(t===it)return;it=t;let r=c(`criticalBanner`);r.replaceChildren(),r.hidden=!t,t&&r.append(Object.assign(h.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${t}`)}function ot(){let e=G(),t=[[`Beam`,n.held?`Holding ${n.held}`:`Standby`],[`Beam range`,A(d())+(he()?` (halved from ${A(u.beamRange)})`:``)],[`Critical damage`,ue.critical(`tractor`).map(ue.text).join(`; `)||`none`],[`Max move speed`,b(u.maxSpeed,0)+` m/s`],[`Max turn rate`,b(u.turnRate)+`°/s`],[`Minimum clearance`,A(u.clearance)+` between hulls`],[`Power draw`,b(x())+` PU`],[`Available power`,b(u.available)+` PU`],[`Idle · max power`,`${b(u.idlePower)} PU alongside \xB7 ${b(u.maxPower)} PU at ${A(d())}`],[`Reach on available power`,A(i())],[`Warp field`,`${A(u.warpRadius)} radius \xB7 heading within ${b(u.alignTolerance,0)}\xB0`],[`Aim · zoom`,`${ne(n.aim)} \xB7 ${b(n.zoom)}\xD7`],...e?[[`Held ship`,`${A(e.range)} at ${ne(e.bearing)} \xB7 heading ${ne(X(e.yaw))}`],[`Held ship motion`,`${b(n.rates.radial,0)} m/s range \xB7 ${b(n.rates.orbit,2)}\xB0/s orbit \xB7 ${b(n.rates.turn)}\xB0/s turn`]]:[],[`Ships nearby`,n.ships.map(r=>`${r.name} ${A(r.range)}${r.shields?` (shields up)`:``}`).join(` · `)]];c(`diagnostics`).replaceChildren(...t.map(([r,y])=>{let B=h.createElement(`div`);return B.append(Object.assign(h.createElement(`dt`),{textContent:r.toUpperCase()}),Object.assign(h.createElement(`dd`),{textContent:y})),B}))}c(`diagnosticsDialog`).addEventListener(`opened`,ot);let Ee=(e,t)=>r=>r<e?t:null,Ge=L(c(`menuDialog`),{beamRange:{title:`BEAM RANGE`,unit:`m`,value:u.beamRange,decimals:0,format:A,validate:Ee(100,`Enter at least 100 m.`)},maxSpeed:{title:`MAX MOVE SPEED`,unit:`m/s`,value:u.maxSpeed,decimals:0,format:e=>ee(e)+` m/s`,validate:Ee(1,`Enter at least 1 m/s.`)},turnRate:{title:`MAX TURN RATE`,unit:`°/s`,value:u.turnRate,decimals:1,format:e=>ee(e)+`°/s`,validate:Ee(.1,`Enter at least 0.1°/s.`)},clearance:{title:`MINIMUM CLEARANCE`,unit:`m`,value:u.clearance,decimals:0,format:e=>ee(e)+` m`,validate:Ee(0,`Clearance cannot be negative.`)},available:{title:`AVAILABLE POWER`,unit:`PU`,value:u.available,decimals:1,format:e=>b(e)+` PU`,validate:Ee(0,`Power cannot be negative.`)},idlePower:{title:`IDLE POWER`,unit:`PU`,value:u.idlePower,decimals:1,format:e=>b(e)+` PU`,validate:e=>e<0?`Power cannot be negative.`:e>=u.maxPower?`Idle must be below the max power.`:null},maxPower:{title:`MAX POWER`,unit:`PU`,value:u.maxPower,decimals:1,format:e=>b(e)+` PU`,validate:e=>e<=u.idlePower?`The max must be above the idle power.`:null},warpRadius:{title:`WARP FIELD RADIUS`,unit:`m`,value:u.warpRadius,decimals:0,format:A,validate:Ee(V/2,`Enter at least ${V/2} m.`)},alignTolerance:{title:`HEADING TOLERANCE`,unit:`°`,value:u.alignTolerance,decimals:1,format:e=>ee(e)+`°`,validate:e=>e<0||e>180?`Enter 0 to 180°.`:null}},{onChange(e,t){u[e]=t;let r=G();r&&(r.range=j(r.range,M(r),d())),ge()}});function Ke(e){c(`menuMain`).hidden=e!==`main`,c(`demoControls`).hidden=e!==`demo`,c(`menuBack`).hidden=e===`main`,_(`menuTitle`,e===`main`?`MENU`:`DEMO CONTROLS`)}c(`menuBtn`).onclick=()=>{Ke(`main`),ye.openDialog(`menuDialog`)},c(`openDemoControls`).onclick=()=>{for(let e of Object.keys(Ge.values))Ge.values[e]=u[e];Ge.paint(),st(),Ke(`demo`),ge()},c(`menuBack`).onclick=()=>Ke(`main`),c(`addShip`).onclick=()=>{o(),st()};function st(){c(`shipShields`).replaceChildren(...n.ships.map(e=>{let t=h.createElement(`label`);t.className=`switch`,t.innerHTML=`<input type="checkbox"><span></span>`,t.append(e.name+` shields up`);let r=t.querySelector(`input`);return r.checked=e.shields,r.dataset.ship=e.name,r.onchange=()=>lt(e.name,r.checked),t}))}function lt(e,t){let r=n.ships.find(y=>y.name===e);r&&(r.shields=t,t&&n.held===e&&l$3(`Beam lost: ${e} raised its shields.`),ge())}c(`resetDemo`).onclick=()=>{Object.assign(u,ce),E(),C.position.reset(),C.heading.reset(),c(`menuDialog`).close(),Z(`Demo reset.`),ge()},ye.wireDialogs(),c(`engageBtn`).onclick=H,c(`releaseBtn`).onclick=()=>l$3(),c(`nextBtn`).onclick=N;let dt=!0,ct=ht.now(),ze=0,Ye=0;function mt(e){let t=Math.min(250,Math.max(0,e-ct));if(ct=e,dt)for(ze+=t/1e3;ze>=ie;)s(ie),ze-=ie;et(),ut(),bt(),vt(e),Ye+=t,Ye>=100&&(Ye=0,ge()),Je(mt)}return et(),ue.page([`tractor`]),ue.onChange(ge),ge(),Je(mt),ye.startClock(),ye.guardTouch(),{state:()=>m(l({},n),{ships:n.ships.map(e=>m(l({},e),{minRange:M(e),warp:K(e)})),settings:l({},u),under:R()?.object.name??null,problem:z(),sticks:{position:l({},C.position.value),heading:l({},C.heading.value)}}),step:e=>{for(let t=0;t<e-1e-9;t+=ie)s(ie);ge()},pause:e=>{dt=!e,ze=0},configure:e=>{Object.assign(u,e),ge()},aimAt:e=>{n.aim=X(e),n.panTo=null,ge()},stick:(e,t,r=0)=>C[e].set(t,r),shields:(e,t)=>lt(e,t)}})();q.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var qe=(function(){"use strict";let c=`xmps-demo-habitability`;function j(){try{let Y=JSON.parse(Ae.getItem(c)||`null`);return Y&&typeof Y.habitable==`boolean`?Y:{habitable:!0}}catch{return{habitable:!0}}}function Z(Y,F=``){let W=j();if(!(W.habitable===Y&&(Y||W.cause===F))){try{Ae.setItem(c,JSON.stringify({habitable:Y,cause:F,at:Qe.now()}))}catch{}te()}}let L=null,ee=null;function ie(){let Y=h.createElement(`style`);Y.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,h.head.append(Y),L=h.createElement(`div`),L.className=`non-habitable`,L.id=`nonHabitable`,L.setAttribute(`role`,`alertdialog`),L.setAttribute(`aria-modal`,`true`),L.setAttribute(`aria-labelledby`,`nonHabitableTitle`),L.hidden=!0,L.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,h.body.append(L)}function te(){if(!L)return;let Y=j();if(L.hidden=Y.habitable,L.querySelector(`#nonHabitableCause`).textContent=Y.cause?Y.cause.toUpperCase():``,L.querySelectorAll(`button, a`).forEach(F=>F.remove()),ee){let F=Object.assign(h.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});F.onclick=ee,L.append(F)}else L.append(Object.assign(h.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));Y.habitable||h.querySelectorAll(`dialog[open]`).forEach(F=>F.close())}let de=!1;function V({onRestart:Y}={}){ee=Y||ee,L||ie(),de||(de=!0,Te(`storage`,F=>{(F.key===c||F.key===null)&&te()})),te()}return h.currentScript?.hasAttribute(`data-watch`)&&(h.body?V():Te(`DOMContentLoaded`,()=>V())),{KEY:c,read:j,report:Z,watch:V}})();return{ConsoleUI:[()=>ye,c=>{ye=c}],QuickSwitch:[()=>Ie,c=>{Ie=c}],FullscreenMenu:[()=>$e,c=>{$e=c}],AppShell:[()=>Be,c=>{Be=c}],DemoCombat:[()=>ue,c=>{ue=c}],TractorControl:[()=>je,c=>{je=c}],Habitability:[()=>qe,c=>{qe=c}]}}export{Kt as background,Vt as css,Ut as folder,Jt as markup,Xt as rootAttributes,Zt as run,Qt as scripts,Gt as slug,Yt as webgl};