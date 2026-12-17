import{n as m,t as l}from"./main-6MZKFHXQ.js";import"./chunk-Bw02lyA-.js";import"./chunk-CdRGyaf-.js";var Ut=`TractorBeam`;var Gt=`tractorbeam`;var Kt=!1;var Yt=!0;var Xt={class:`scope-page tractor`};var Vt=`/* Shared/console.css */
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
  font-size: clamp(9px, min(1.25vw, calc(2 * var(--mps-vh, 1vh))), 46px);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
}
@media (orientation: portrait) {
  :root {
    font-size: clamp(9px, min(2.08vw, calc(1.56 * var(--mps-vh, 1vh))), 46px);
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

.col { position: fixed; top: calc(calc(var(--top-h) + 0.6rem) + var(--mps-safe-top, 0px)); bottom: calc(var(--pad) + var(--mps-safe-bottom, 0px)); display: flex; flex-direction: column; gap: 0.9rem; pointer-events: none; z-index: 2; }
.col.left { left: calc(var(--pad) + var(--mps-safe-left, 0px)); width: var(--left-w); }
.col.right { right: calc(var(--pad) + var(--mps-safe-right, 0px)); width: var(--right-w); align-items: flex-end; }
@media (orientation: portrait) {
  .col.left, .col.right { bottom: calc(calc(var(--dock-h) + 0.4rem) + var(--mps-safe-bottom, 0px)); }
  .topbar { gap: 0.6rem; }
  .brand span { display: none; }
  .scan-tabs button { min-width: 6.5rem; }
  .topright { gap: 0.7rem; }
  .clock, .ship-state { padding-right: 0.7rem; }
  .clock small { white-space: nowrap; }
}

/* \u2500\u2500 Top bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.topbar {
  position: fixed; top: calc(0px + var(--mps-safe-top, 0px)); left: calc(0px + var(--mps-safe-left, 0px)); right: calc(0px + var(--mps-safe-right, 0px)); height: var(--top-h); z-index: 3;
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
  position: fixed; bottom: calc(0px + var(--mps-safe-bottom, 0px)); left: 50%; transform: translateX(-50%); z-index: 2; height: var(--dock-h);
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
  .dock { left: calc(0px + var(--mps-safe-left, 0px)); right: calc(0px + var(--mps-safe-right, 0px)); transform: none; gap: 0.5rem; padding: 0.75rem 2.8rem 0; }
}

/* \u2500\u2500 Map chips and notices \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.contact-chip { position: fixed; z-index: 2; left: 50%; bottom: calc(calc(var(--dock-h) + 0.6rem) + var(--mps-safe-bottom, 0px)); transform: translateX(-50%); max-width: 46rem; padding: 0.45rem 1rem; border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel); font-size: 0.78rem; letter-spacing: 0.04em; color: var(--cyan); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
.toast { position: fixed; z-index: 5; left: 50%; top: calc(calc(var(--top-h) + 0.9rem) + var(--mps-safe-top, 0px)); transform: translate(-50%, -0.4rem); max-width: min(40rem, 50vw); padding: 0.6rem 1.1rem; border: 1px solid var(--edge); border-radius: 0.7rem; background: var(--panel-solid); font-size: 0.82rem; line-height: 1.45; text-align: center; box-shadow: 0 0.5rem 1.6rem rgba(0, 0, 0, 0.5); opacity: 0; pointer-events: none; transition: opacity 0.25s, transform 0.25s; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (orientation: portrait) {
  .contact-chip { left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px)); transform: none; bottom: auto; top: calc(calc(var(--top-h) + 0.8rem) + var(--mps-safe-top, 0px)); white-space: normal; max-width: none; }
}

/* \u2500\u2500 Modals \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.modal {
  width: min(34rem, 94vw); max-height: calc(90 * var(--mps-vh, 1dvh)); overflow: auto; padding: 1.1rem 1.3rem 1.3rem;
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
.toast { top: calc(calc(var(--top-h) + 3.8rem) + var(--mps-safe-top, 0px)); }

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
.col { bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); }
.thead h2, .thead small { white-space: nowrap; }

/* \u2500\u2500 Aim tape \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.aim-tape {
  position: fixed; z-index: 2; top: calc(calc(var(--top-h) + 0.6rem) + var(--mps-safe-top, 0px)); left: 50%; transform: translateX(-50%);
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
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); min-height: var(--advisory-h);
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
.history { display: grid; gap: 0.5rem; max-height: calc(60 * var(--mps-vh, 1dvh)); overflow-y: auto; scrollbar-width: none; }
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
.targeting-offline { position: fixed; z-index: 2; left: 50%; transform: translateX(-50%); bottom: calc(calc(var(--dock-h) + var(--advisory-h) + 1.1rem) + var(--mps-safe-bottom, 0px));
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
</dialog>`;var Qt=[`Shared/console-ui.js`,`Shared/scene.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`TractorBeam/tractor.js`,`Shared/habitability.js`];function Zt(W){var he=W.globals.window;W.globals.self;W.globals.globalThis;W.globals.top;W.globals.parent;var p=W.globals.document,Ne=W.globals.location;W.globals.history;var Ae=W.globals.localStorage,Xe=W.globals.sessionStorage,Le=W.globals.setTimeout,pt=W.globals.setInterval,Ve=W.globals.clearTimeout;W.globals.clearInterval;var Je=W.globals.requestAnimationFrame;W.globals.cancelAnimationFrame;var Te=W.globals.addEventListener;W.globals.removeEventListener;W.globals.dispatchEvent;W.globals.open;W.globals.Audio;W.globals.AudioContext;W.globals.webkitAudioContext;W.globals.fetch;var ht=W.globals.performance,Qe=W.globals.Date;W.globals.MPS_CLOCK;var Ze=W.globals.MPS_STATIONS,_e=W.globals.MPS_DISPLAY;W.globals.module;W.globals.exports;W.globals.define;var we,Ie,$e,Be,fe,je,qe;W.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var we=(function(){"use strict";let d=a=>p.getElementById(a),F=(a,i,h)=>Math.min(h,Math.max(i,a)),_=()=>parseFloat(getComputedStyle(p.documentElement).fontSize)||16;function A(){z(),pt(z,1e3)}let te=null;function ie(a){let i=d(`notice`);i.textContent!==a&&(i.textContent=a),i.classList.add(`show`),Ve(te),te=Le(()=>i.classList.remove(`show`),4500)}let ae=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,le={LY:ae,BKM:1e9,MKM:1e6,KM:1};function J(a){return a>=ae*.01?`LY`:a>=1e9?`BKM`:a>=1e6?`MKM`:`KM`}function X(a){let i=J(a),h=a/le[i];return(h>=100?h.toLocaleString(void 0,{maximumFractionDigits:0}):h.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function G(a){let i=J(a),h=a/le[i],x={LY:h===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return h.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+x}let K=a=>NavWorld.courseLabel(a),V=a=>NavWorld.turnLabel(Math.abs(a)<.05?0:a);function ne(a,i){let{min:h,max:x,step:C}=i,b=i.value,L=Infinity,N=-Infinity,Y=!1,U=!1;a.tabIndex=0,a.setAttribute(`role`,`slider`),a.setAttribute(`aria-orientation`,`vertical`),a.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let l=k=>a.querySelector(`.vs-`+k),I=k=>x===h?0:(k-h)/(x-h);function o(k){let Z=C?Math.round((k-h)/C)*C+h:k;return F(+Z.toFixed(6),Math.max(h,N),Math.min(x,L))}function s(){let k=I(b)*100;l(`thumb`).style.bottom=k+`%`,l(`fill`).style.height=k+`%`,l(`limit`).hidden=!(L<x),L<x&&(l(`limit`).style.height=(1-I(L))*100+`%`),l(`floor`).hidden=!(N>h),N>h&&(l(`floor`).style.height=I(N)*100+`%`),l(`value`).textContent=i.label?i.label(b):``,a.setAttribute(`aria-valuemin`,h),a.setAttribute(`aria-valuemax`,x),a.setAttribute(`aria-valuenow`,+b.toFixed(4)),a.setAttribute(`aria-valuetext`,i.format?i.format(b):String(b)),a.setAttribute(`aria-disabled`,String(Y)),a.tabIndex=Y?-1:0,a.querySelectorAll(`.vs-tick`).forEach(Z=>Z.classList.toggle(`current`,Math.abs(+Z.dataset.value-b)<1e-6))}function S(k,Z){if(k=o(k),k===b)return s();b=k,s(),Z&&i.onInput?.(b)}function T(k){let Z=l(`body`).getBoundingClientRect();S(h+F(1-(k.clientY-Z.top)/Z.height,0,1)*(x-h),!0)}a.addEventListener(`pointerdown`,k=>{Y||(k.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture(k.pointerId),U=!0,T(k))}),a.addEventListener(`pointermove`,k=>U&&T(k));for(let k of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(k,()=>U=!1);a.addEventListener(`keydown`,k=>{if(Y)return;let Z=i.keyStep||C,se={ArrowUp:Z,ArrowRight:Z,ArrowDown:-Z,ArrowLeft:-Z,PageUp:Z*5,PageDown:-Z*5};if(k.key in se)S(b+se[k.key],!0);else if(k.key===`Home`)S(h,!0);else if(k.key===`End`)S(x,!0);else return;k.preventDefault()});function oe(k){l(`scale`).replaceChildren(...k.map(Z=>{let se=p.createElement(`div`);return se.className=`vs-tick`+(Z.label?` major`:``),se.style.bottom=I(Z.value)*100+`%`,se.dataset.value=Z.value,Z.label&&se.append(Object.assign(p.createElement(`b`),{textContent:Z.label})),se})),s()}return s(),{get value(){return b},set:k=>S(k,!1),setRange(k,Z){h=k,x=Z,b=o(b),s()},setLimit(k){k!==L&&(L=k,b=o(b),s())},setFloor(k){k!==N&&(N=k,b=o(b),s())},setDisabled(k){k!==Y&&(Y=k,s())},setTicks:oe}}function f(a,i){let h=String(i.value??``),x=!0;a.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let C=a.querySelector(`[data-entry]`),b=a.querySelector(`.keypad-error`),L=()=>C.textContent=h||`0`;function N(l){b.textContent=``,l===`CLR`?h=``:l===`⌫`?h=x?``:h.slice(0,-1):l===`±`?i.signed&&(h=h.startsWith(`-`)?h.slice(1):`-`+h):(x&&(h=h.startsWith(`-`)&&i.signed?`-`:``),l===`.`?!h.includes(`.`)&&(i.decimals??3)>0&&(h+=h.replace(`-`,``)?`.`:`0.`):h.replace(/[-.]/g,``).length<10&&(!h.includes(`.`)||h.split(`.`)[1].length<(i.decimals??3))&&(h+=l)),x=!1,L()}let Y=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];a.querySelector(`.keypad-keys`).replaceChildren(...Y.map(l=>{if(!l)return p.createElement(`span`);let I=Object.assign(p.createElement(`button`),{type:`button`,textContent:l});return I.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[l]||l),I.onclick=()=>N(l),l===`⌫`&&(I.style.gridColumn=`span 2`),I}));function U(){let l=Number(h),I=h===``||h===`-`||!Number.isFinite(l)?`Enter a number.`:i.validate?.(l);if(I)return b.textContent=I;i.onSave(l)}a.querySelector(`[data-save]`).onclick=U,a.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),a.onkeydown=l=>{if(/^[0-9.]$/.test(l.key))N(l.key);else if(l.key===`Backspace`)N(`⌫`);else if(l.key===`-`&&i.signed)N(`±`);else if(l.key===`Enter`)U();else return;l.preventDefault()},L(),a.querySelector(`[data-save]`).focus()}function re(a,i,h={}){a.setAttribute(`inputmode`,`none`);let x=Object.assign(p.createElement(`div`),{className:`search-keys`,hidden:!0});x.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let C=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],b=x.querySelector(`.search-status`),L=()=>b.textContent=h.status?h.status():``;function N(s){let S=a.selectionStart??a.value.length,T=a.selectionEnd??a.value.length;a.setRangeText(s,S,T,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function Y(){let s=a.selectionStart??a.value.length,S=a.selectionEnd??a.value.length;s===S&&s>0?a.setRangeText(``,s-1,S,`end`):s!==S&&a.setRangeText(``,s,S,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function U(s){if(s===`DONE`)return I();s===`CLEAR`?(a.value=``,a.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?Y():N(s===`SPACE`?` `:h.upper?s:s.toLowerCase())}x.querySelector(`.search-rows`).replaceChildren(...C.map(s=>{let S=Object.assign(p.createElement(`div`),{className:`search-row`});return S.replaceChildren(...[...s].map(T=>{let oe=Object.assign(p.createElement(`button`),{type:`button`,textContent:T===`SPACE`?``:T});return oe.dataset.key=T,oe.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[T]||T),T===`DONE`&&(oe.className=`primary`),oe.addEventListener(`pointerdown`,k=>k.preventDefault()),oe.addEventListener(`mousedown`,k=>k.preventDefault()),oe.onclick=()=>U(T),oe})),S})),i.after(x);function l(){!x.hidden||h.enabled&&!h.enabled()||(i.hidden=!0,x.hidden=!1,L())}function I(){x.hidden=!0,i.hidden=!1,a.blur(),h.onDone?.()}return a.addEventListener(`focus`,l),a.addEventListener(`click`,l),a.addEventListener(`input`,()=>queueMicrotask(L)),a.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),I())}),{show:l,hide:I,reset:()=>{x.hidden=!0,i.hidden=!1},element:x}}function M(a){let i=d(a);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function ce(){p.querySelectorAll(`[data-open]`).forEach(a=>a.onclick=()=>M(a.dataset.open)),p.querySelectorAll(`dialog [data-close]`).forEach(a=>a.onclick=()=>a.closest(`dialog`).close()),p.querySelectorAll(`dialog.modal`).forEach(a=>a.addEventListener(`click`,i=>{i.target===a&&a.close()}))}function g(a,i,{onChange:h}={}){let x=Object.fromEntries(Object.entries(i).map(([U,l])=>[U,l.value])),C=a.querySelector(`.fields-view`),b=p.createElement(`div`);b.hidden=!0,C.after(b);let L=C.querySelector(`[data-error]`);function N(){b.hidden=!0,C.hidden=!1}function Y(){for(let[U,l]of Object.entries(i))a.querySelector(`[data-field="${U}"] [data-value]`).textContent=l.format(x[U])}for(let[U,l$1]of Object.entries(i))a.querySelector(`[data-field="${U}"] [data-edit]`).onclick=()=>{L.textContent=``,C.hidden=!0,b.hidden=!1,f(b,m(l({},l$1),{unit:typeof l$1.unit==`function`?l$1.unit():l$1.unit,value:x[U],onSave(I){x[U]=I,N(),Y(),h?.(U,I)},onCancel:N}))};return a.addEventListener(`cancel`,U=>{b.hidden||(U.preventDefault(),N())}),a.addEventListener(`close`,N),Y(),{values:x,paint:Y,error:U=>L&&(L.textContent=U),closePad:N}}function ge(a,i,h,x){let C=h,b=()=>a.querySelectorAll(`[${i}]`).forEach(L=>L.classList.toggle(`active`,L.getAttribute(i)===C));return a.querySelectorAll(`[${i}]`).forEach(L=>L.onclick=()=>{C=L.getAttribute(i),b(),x?.(C)}),b(),{get value(){return C}}}let $=a=>(a<0?`−`:``)+Math.abs(a).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,w=a=>a.toLocaleString(void 0,{maximumFractionDigits:4});function B(a,i,h,x){let C=p.createElement(`canvas`);C.width=a*h,C.height=i*h;let b=C.getContext(`2d`);b.scale(h,h);let L=7,N=()=>((L=L*16807%2147483647)-1)/2147483646,Y=b.createRadialGradient(a/2,i/2,0,a/2,i/2,Math.hypot(a,i)/2);Y.addColorStop(0,`#061428`),Y.addColorStop(1,`#01050c`),b.fillStyle=Y,b.fillRect(0,0,a,i);for(let[I,o,s,S]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let T=b.createRadialGradient(I*a,o*i,0,I*a,o*i,s*Math.max(a,i));T.addColorStop(0,S),T.addColorStop(1,`rgba(0, 0, 0, 0)`),b.fillStyle=T,b.fillRect(0,0,a,i)}let U=Math.round(a*i/(x*x*5)),l=x/16;for(let I=0;I<U;I++){let o=N();b.fillStyle=`rgba(${200+N()*55}, ${210+N()*45}, 255, ${.15+o*o*.7})`,b.beginPath(),b.arc(N()*a,N()*i,(.3+o**3*1.2)*l,0,Math.PI*2),b.fill()}return C}function de(a){let i=10**Math.floor(Math.log10(a)),h=a/i;return(h<=1?1:h<=2?2:h<=2.5?2.5:h<=5?5:10)*i}function P(a,i,h,x){if(![...a,...i].every(Number.isFinite))return null;let C=i[0]-a[0],b=i[1]-a[1],L=0,N=1,Y=[-C,C,-b,b],U=[a[0],h-a[0],a[1],x-a[1]];for(let l=0;l<4;l++){if(Y[l]===0){if(U[l]<0)return null;continue}let I=U[l]/Y[l];if(Y[l]<0?L=Math.max(L,I):N=Math.min(N,I),L>N)return null}return[a[0]+L*C,a[1]+L*b,a[0]+N*C,a[1]+N*b]}function n(a,i,{width:h,height:x,rem:C,avoid:b=[],keepClear:L=null}){let N=(l,I=400)=>`${I} ${l*C}px system-ui, -apple-system, "Segoe UI", sans-serif`,Y=[...p.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(l=>{let I=l.getBoundingClientRect();return{x:I.left,y:I.top,w:I.width,h:I.height}});for(let l of i)Y.push({x:l.x-C*.45,y:l.y-C*.45,w:C*.9,h:C*.9});let U=C*1.05;i.sort((l,I)=>I.priority-l.priority),a.textAlign=`left`,a.textBaseline=`alphabetic`;for(let l of i){a.font=N(.84,500);let I=a.measureText(l.name).width;a.font=N(.76);let o=l.detail?a.measureText(l.detail).width:0,s=Math.max(I,o),S=l.detail?U*2:U,T=l.radius+C*.55,k=[[l.x+T,l.y-U*.75],[l.x-T-s,l.y-U*.75],[l.x-s/2,l.y-T-S],[l.x-s/2,l.y+T]].find(([c,D])=>c<C*.3||D<C*.3||c+s>h-C*.3||D+S>x-C*.3||b.some(me=>c<me.x+me.w&&c+s>me.x&&D<me.y+me.h&&D+S>me.y)||L&&!l.insideHub&&Math.hypot(F(L.cx,c,c+s)-L.cx,F(L.cy,D,D+S)-L.cy)<L.r?!1:!Y.some(me=>c<me.x+me.w+C*.3&&c+s+C*.3>me.x&&D<me.y+me.h+C*.2&&D+S+C*.2>me.y));if(!k)continue;let[Z,se]=k,ke={x:Z,y:se,w:s,h:S};Y.push(ke),l.contact&&(l.contact.labelBox=ke),a.save(),a.shadowColor=`rgba(0, 0, 0, 0.9)`,a.shadowBlur=C*.35,a.font=N(.84,500),a.fillStyle=`#eef7ff`,a.fillText(l.name,Z,se+U*.8),l.detail&&(a.font=N(.76),a.fillStyle=`#9fbad1`,a.fillText(l.detail,Z,se+U*1.82)),a.restore()}}function Q(){p.addEventListener(`contextmenu`,a=>{a.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&a.preventDefault()})}function z(){let a=new Qe,i=h=>String(h).padStart(2,`0`);d(`stardate`).textContent=`${a.getFullYear()+500}.${i(a.getMonth()+1)}.${i(a.getDate())}`,d(`clock`).textContent=`${i(a.getHours())}:${i(a.getMinutes())}:${i(a.getSeconds())}`}return{$:d,clamp:F,rem:_,say:ie,units:le,unitFor:J,formatDistance:X,distanceWords:G,courseLabel:K,turnLabel:V,verticalSlider:ne,keypad:f,searchKeyboard:re,openDialog:M,wireDialogs:ce,fieldForm:g,segmented:ge,angleFormat:$,numberFormat:w,buildStarfield:B,niceStep:de,clipSegment:P,placeLabels:n,guardTouch:Q,paintClock:z,startClock:A}})();W.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ie=(function(){"use strict";let d=typeof Ze<`u`&&Ze||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],F=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,_=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,A=null,te=d[0].key;function ie(){let K=d.flatMap(V=>V.consoles.map(ne=>ne[0]));return Ne.pathname.split(`/`).find(V=>K.includes(V))||``}function ae(K,V={},ne=``){let f=Object.assign(p.createElement(K),V);return ne&&(f.innerHTML=ne),f}function le(){let K=d.find(f=>f.key===te),V=ie();A.querySelector(`h2`).textContent=K.name.toUpperCase(),A.querySelectorAll(`.qs-tabs button`).forEach(f=>f.setAttribute(`aria-selected`,String(f.dataset.division===te))),A.querySelector(`.qs-list`).replaceChildren(...K.consoles.map(([f,re,M])=>{let ce=f===V?ae(`div`,{className:`qs-here`},`<b>${re} <em>YOU ARE HERE</em></b><span>${M}</span>`):ae(`a`,{href:`../${f}/index.html`},`<b>${re}</b><span>${M}</span>`);return ce.setAttribute(`role`,`listitem`),ce.dataset.console=f,f===V&&ce.setAttribute(`aria-current`,`page`),ce}))}function J(){A=ae(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),A.setAttribute(`aria-labelledby`,`quickSwitchTitle`),A.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${_}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${d.map(K=>`<button type="button" role="tab" data-division="${K.key}">${K.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,A.querySelector(`.mhead button`).addEventListener(`click`,()=>A.close()),A.querySelectorAll(`.qs-tabs button`).forEach(K=>K.addEventListener(`click`,()=>{te=K.dataset.division,le()})),A.addEventListener(`click`,K=>{K.target===A&&A.close()}),p.body.appendChild(A)}function X(K){te=K,le(),p.getElementById(`menuDialog`)?.close(),A.open||A.showModal()}function G(){let K=p.getElementById(`menuMain`);if(!K||K.querySelector(`.qs-menu`))return;p.head.appendChild(ae(`style`,{textContent:F}));let V=ie(),ne=ae(`div`,{className:`qs-menu`});ne.setAttribute(`role`,`group`),ne.setAttribute(`aria-labelledby`,`quickSwitchHeading`),ne.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let f of d){let re=ae(`button`,{type:`button`},`<b>${f.name}</b><span>${f.consoles.length} consoles</span>`);re.dataset.division=f.key,re.setAttribute(`aria-haspopup`,`dialog`),f.consoles.some(M=>M[0]===V)&&re.classList.add(`qs-current`),re.addEventListener(`click`,()=>X(f.key)),ne.querySelector(`.qs-divisions`).appendChild(re)}K.prepend(ne),J()}return p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,G):G(),{divisions:d,open:X}})();W.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var $e=(function(){"use strict";let d=`fullscreenToggle`,F=`fullscreenNotice`,A={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},te=`
#${F} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${F}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,ie=p.documentElement,ae=!1,le=0,J=()=>p.fullscreenElement||p.webkitFullscreenElement||null,X=()=>J()!==null,G=()=>(typeof ie.requestFullscreen==`function`||typeof ie.webkitRequestFullscreen==`function`)&&(p.fullscreenEnabled===!0||p.webkitFullscreenEnabled===!0),K=()=>ie.requestFullscreen?ie.requestFullscreen({navigationUI:`hide`}):ie.webkitRequestFullscreen(),V=()=>p.exitFullscreen?p.exitFullscreen():p.webkitExitFullscreen?.(),ne=(P,n)=>{P&&typeof P.catch==`function`&&P.catch(n)};function f(P,n={},Q=``){let z=Object.assign(p.createElement(P),n);return Q&&(z.innerHTML=Q),z}function re(P,n=`info`){let Q=p.getElementById(F);Q||(Q=f(`div`,{id:F}),p.body.appendChild(Q)),Q.setAttribute(`role`,n===`error`?`alert`:`status`),Q.dataset.kind=n,Q.textContent=P,Q.hidden=!1,Ve(le),le=Le(()=>{Q.hidden=!0},7e3)}function M(){ae&&(ae=!1,re(A.refused,`error`))}function ce(){let P=p.getElementById(`menuDialog`);P?.open&&P.close()}function g(){if(ce(),!G()){re(A.unsupported,`error`);return}ae=!0;try{ne(K(),M)}catch{M()}}function ge(){ce();try{ne(V(),()=>{})}catch{}}function $(){let P=p.getElementById(d);if(!P)return;let[n,Q]=X()?A.exit:A.enter;P.querySelector(`b`).textContent=n,P.querySelector(`span`).textContent=Q}function w(){X()&&ae&&re(A.on),ae=!1,$()}function B(){let P=p.getElementById(`menuMain`);if(!P||p.getElementById(d))return;p.head.appendChild(f(`style`,{textContent:te}));let n=f(`button`,{type:`button`,id:d},`<b></b><span></span>`);n.addEventListener(`click`,()=>X()?ge():g());let Q=P.querySelector(`:scope > .qs-menu`);Q?Q.after(n):P.prepend(n),$(),p.addEventListener(`fullscreenchange`,w),p.addEventListener(`webkitfullscreenchange`,w),p.addEventListener(`fullscreenerror`,M),p.addEventListener(`webkitfullscreenerror`,M)}return typeof _e<`u`&&_e.installed||(p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,B):B()),{isFullscreen:X,supported:G}})();W.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Be=(function(){"use strict";let d=`mps-app-mode`,F=`mpsBackToStations`,A=new URL(`../`,Ne.href),te=new URL(`app/`,A).href,ie=new Set([A.href,new URL(`index.html`,A).href]),ae=w=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${w})`).matches;function le(){return ae(`standalone`)||navigator.standalone===!0?!0:ae(`fullscreen`)&&!p.fullscreenElement&&!!navigator.serviceWorker?.controller}function J(){try{return Xe.getItem(d)===`1`}catch{return!1}}function X(){try{Xe.setItem(d,`1`)}catch{}}let G=w=>w.startsWith(A.href);function K(w){if(!w.href||w.id===F)return!1;let B=w.href.split(`#`)[0];return ie.has(B)?(w.href=te,w.removeAttribute(`target`),!0):w.target===`_blank`&&G(w.href)?(w.removeAttribute(`target`),!0):!1}let V=`
#${F} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${F}:hover, #${F}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${F} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function ne(){let w=p.createElement(`a`);return w.id=F,w.href=te,w.setAttribute(`aria-label`,`Back to stations`),w.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,w}function f(w){if(w.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...w.childNodes].some(P=>P.nodeType===Node.TEXT_NODE&&P.textContent.trim()))return!0;let B=getComputedStyle(w);return(P=>P&&P!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(P))(B.backgroundColor)||B.backgroundImage!==`none`||parseFloat(B.borderTopWidth)>0||parseFloat(B.borderLeftWidth)>0}function re(w,B,de,P){if(w.left<P.left||w.top<P.top||w.right>he.innerWidth-P.right||w.bottom>he.innerHeight-P.bottom)return!0;let n=[w.left+2,(w.left+w.right)/2,w.right-2],Q=[w.top+2,(w.top+w.bottom)/2,w.bottom-2];for(let z of n)for(let a of Q)for(let i of p.elementsFromPoint(z,a)){if(i===B||B.contains(i)||de&&i.contains(de))continue;if(i===p.documentElement||i===p.body)break;let h=i.getBoundingClientRect();if(!(h.width>=he.innerWidth*.6||h.height>=he.innerHeight*.6)&&f(i))return!0}return!1}function M(w){let B=[w,...w.querySelectorAll(`*`)].filter(z=>z!==w||z.childElementCount===0).filter(z=>z.matches(`img, svg, canvas`)||[...z.childNodes].some(a=>a.nodeType===Node.TEXT_NODE&&a.textContent.trim())).map(z=>z.getBoundingClientRect()).filter(z=>z.width&&z.height);if(!B.length)return w.getBoundingClientRect();let de=Math.min(...B.map(z=>z.left)),P=Math.max(...B.map(z=>z.right)),n=Math.min(...B.map(z=>z.top)),Q=Math.max(...B.map(z=>z.bottom));return{left:de,right:P,top:n,bottom:Q,width:P-de,height:Q-n}}function ce(){let w=p.createElement(`div`);w.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,p.body.appendChild(w);let B=getComputedStyle(w),de={top:parseFloat(B.paddingTop)||0,right:parseFloat(B.paddingRight)||0,bottom:parseFloat(B.paddingBottom)||0,left:parseFloat(B.paddingLeft)||0};return w.remove(),de}function g(w){let B=w.offsetWidth,de=w.offsetHeight,P=p.querySelector(`.brand`),n=ce(),Q=[];if(P){let a=M(P),i=Math.max(n.top+8,a.top+(a.height-de)/2);Q.push({left:a.right+8,top:i},{left:a.left-8-B,top:i})}Q.push({left:n.left+8,top:he.innerHeight-n.bottom-de-8},{left:n.left+8,top:n.top+8});for(let a of Q){let i={left:a.left,top:a.top,right:a.left+B,bottom:a.top+de};if(w.style.left=`${a.left}px`,w.style.top=`${a.top}px`,!re(i,w,P,n))return a}let z=Q[Q.length-2];return w.style.left=`${z.left}px`,w.style.top=`${z.top}px`,z}function ge(){X(),p.querySelectorAll(`a[href]`).forEach(K),p.addEventListener(`click`,de=>{let P=de.target instanceof Element?de.target.closest(`a[href]`):null;P&&K(P)},!0);let w=p.createElement(`style`);w.textContent=V,p.head.appendChild(w);let B=ne();p.body.appendChild(B),g(B),Te(`load`,()=>g(B)),Le(()=>g(B),600),Te(`resize`,()=>g(B)),Te(`orientationchange`,()=>Le(()=>g(B),200))}let $=le()||J();return $&&(p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,ge):ge()),{active:$,picker:te}})();W.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var fe=(function(){"use strict";let d={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},F=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],_=1e4,A=`shipsim.demo.combat`,te={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},ie=()=>({critical:{},places:Object.fromEntries(Object.entries(te).filter(([,o])=>o).map(([o])=>[o,{raised:!0,strength:_}]))}),ae=[],le=F.map(o=>o.key),J=X();function X(){try{let o=JSON.parse(Ae.getItem(A)||`null`);if(o&&typeof o==`object`)return{critical:o.critical||{},places:o.places||{}}}catch{}return ie()}function G(){try{Ae.setItem(A,JSON.stringify(J))}catch{}K()}function K(){for(let o of ae)try{o(J)}catch(s){console.error(s)}Y()}he.addEventListener(`storage`,o=>{o.key===A&&(J=X(),K())});let V=o=>d[o]??o,ne=o=>F.find(s=>s.key===o),f=o=>(J.critical[o]||[]).filter(s=>ne(o)?.effects.includes(s)),re=(o,s)=>f(o).includes(s),M=o=>{let s=f(o);return s.length?`CRITICAL: ${s.map(V).join(`; `)}`:``},ce=o=>o.filter(s=>f(s).length).map(s=>`CRITICAL \xB7 ${ne(s).name}: ${f(s).map(V).join(`; `)}`);function g(o,s){let S=(s||[]).filter(T=>ne(o)?.effects.includes(T));S.length?J.critical[o]=S:delete J.critical[o],G()}function ge(o,s){let S=f(o);g(o,S.includes(s)?S.filter(T=>T!==s):[...S,s])}function $(){J.critical={},G()}function w(o,s=3){let S=J.places[o];return!S||!S.raised&&S.strength>=_?null:{name:o,raised:!!S.raised,strength:S.strength,maxStrength:_,radiusKm:s}}let B=o=>{let s=`${Math.round(o.maxStrength>0?o.strength/o.maxStrength*100:0)}%`;return o.raised&&o.strength>0?`SHIELD UP ${s}`:o.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},de=o=>{let s=w(o);return!!s&&s.raised&&s.strength>0};function P(o,s,S=_){J.places[o]={raised:!!s,strength:Math.max(0,Math.min(_,S))},G()}function n(o,s=!1){o in te||(te[o]=!!s,s&&!(o in J.places)?(J.places[o]={raised:!0,strength:_},G()):Y())}function Q(){J=ie(),G()}function z(o){return ae.push(o),()=>ae.splice(ae.indexOf(o),1)}function a(o){le=o.filter(ne),Y()}let i=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,h=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,x=null,C=``;function b(o,s={},S=``){let T=Object.assign(p.createElement(o),s);return S&&(T.innerHTML=S),T}function L(o){let s=b(`div`,{className:`dc-comp`+(f(o.key).length?` dc-hit`:``)});s.dataset.component=o.key,s.appendChild(b(`b`,{textContent:o.name.toUpperCase()}));let S=b(`div`,{className:`dc-effects`});for(let T of o.effects){let oe=b(`button`,{type:`button`,textContent:V(T)});oe.dataset.effect=T,oe.setAttribute(`aria-pressed`,String(re(o.key,T))),oe.addEventListener(`click`,()=>ge(o.key,T)),S.appendChild(oe)}return s.appendChild(S),s}function N(o){let s=J.places[o]||{raised:!1,strength:_},S=b(`div`,{className:`dc-comp`});S.dataset.place=o,S.appendChild(b(`b`,{textContent:`${o.toUpperCase()} \xB7 ${B(m(l({},s),{maxStrength:_}))}`}));let T=b(`div`,{className:`dc-effects`});for(let[oe,k,Z]of[[`Raise`,!0,_],[`Drain`,!0,0],[`Lower`,!1,_]]){let se=b(`button`,{type:`button`,textContent:oe});se.dataset.shield=oe.toLowerCase(),se.setAttribute(`aria-pressed`,String(!!s.raised===k&&s.strength===Z)),se.addEventListener(`click`,()=>P(o,k,Z)),T.appendChild(se)}return S.appendChild(T),S}function Y(){if(!x)return;let o=JSON.stringify([J,le,Object.keys(te)]);if(o===C)return;C=o;let s=x.querySelector(`.dc-list`),S=F.filter(k=>le.includes(k.key)),T=F.filter(k=>!le.includes(k.key)),oe=[...new Set([...Object.keys(te),...Object.keys(J.places)])];s.replaceChildren(...S.map(L),...T.length?[b(`h3`,{textContent:S.length?`OTHER COMPONENTS`:`COMPONENTS`}),...T.map(L)]:[],b(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...oe.map(N))}function U(){Y(),p.getElementById(`menuDialog`)?.close(),x.open||x.showModal()}function l$2(){let o=p.getElementById(`menuMain`);if(!o||o.querySelector(`#openCritical`))return;p.head.appendChild(b(`style`,{textContent:i})),x=b(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),x.setAttribute(`aria-labelledby`,`criticalTitle`),x.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${h}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,x.querySelector(`.mhead button`).addEventListener(`click`,()=>x.close()),x.querySelector(`#criticalClear`).addEventListener(`click`,$),x.querySelector(`#criticalReset`).addEventListener(`click`,()=>{J.places=ie().places,G()}),x.addEventListener(`click`,T=>{T.target===x&&x.close()}),p.body.appendChild(x);let s=b(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,U);let S=o.querySelector(`.qs-menu`);S?S.after(s):o.prepend(s)}p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,l$2):l$2();let I={EFFECTS:d,COMPONENTS:F,PLACE_MAX:_,text:V,component:ne,critical:f,has:re,banner:M,lines:ce,set:g,toggle:ge,clearCritical:$,placeShield:w,placeShieldText:B,shielded:de,setPlaceShield:P,registerPlace:n,reset:Q,onChange:z,page:a,open:U};return he.DemoCombat=I,I})();he.DemoCombat!==void 0&&(fe=he.DemoCombat),W.script(`TractorBeam/tractor.js`,{src:`tractor.js?v=20261109`});var je=(function(){"use strict";let{$:d,clamp:F,say:_,fieldForm:A,numberFormat:te}=we,ie=.1,ae=`http://www.w3.org/2000/svg`,le=20,J=120,X=.08,G=e=>e*Math.PI/180,K=e=>e*180/Math.PI,V=e=>(e%360+540)%360-180,ne=e=>(e%360+360)%360,f=(e,t=1)=>e.toLocaleString(void 0,{minimumFractionDigits:t,maximumFractionDigits:t}),re=e=>(e<-.05?`−`:e>.05?`+`:``)+f(Math.abs(e))+`°`,M=e=>e>=1e9?te(Math.round(e/1e9))+` MKM`:e>=1e5?te(Math.round(e/1e3))+` km`:e>=1e4?f(e/1e3,1)+` km`:e>=1e3?f(e/1e3,2)+` km`:Math.round(e)+` m`,ce={beamRange:5e3,maxSpeed:100,turnRate:6,clearance:40,available:12,idlePower:1,maxPower:12,warpRadius:500,alignTolerance:10},g=l({},ce),ge=()=>fe.has(`tractor`,`range-halved`),$=()=>g.beamRange*(ge()?.5:1),w=[{name:`Freighter Meridian`,note:`Disabled · drifting`,bearing:-14,range:2400,length:180,yaw:75,shields:!1},{name:`Shuttle Kestrel`,note:`Adrift · no power`,bearing:12,range:1100,length:40,yaw:200,shields:!1},{name:`Training ship A`,note:`Holding station`,bearing:-38,range:7800,length:430,yaw:168,shields:!0}],B=[{key:`station`,name:`Training Station Halcyon`,kind:`station`,bearing:32,distance:14200,radius:450},{key:`earth`,name:`Earth`,kind:`planet`,bearing:-24,distance:192e6,radius:6371e3,color:`#638fbb`,model:!0},{key:`earth-sat-1`,name:`Moon`,kind:`moon`,bearing:156,distance:192e6,radius:1737e3,color:`#a5aab0`,model:!0},{key:`sol`,name:`Sol`,kind:`star`,bearing:105,distance:1496e8,radius:6957e5,color:`#ffe1a0`,model:!0}],de={station:`Stations`,planet:`Planets`,moon:`Moons`,star:`Stars`},P=[`Courier Vega`,`Tug Brannock`,`Runabout Iris`,`Hauler Tamsin`,`Scout Orrin`],n;function Q(){n={ships:w.map(e=>l({},e)),aim:0,zoom:1,panTo:null,held:null,rates:{radial:0,orbit:0,turn:0,speed:0}}}Q();let z=()=>n.ships.find(e=>e.name===n.held)||null,a=e=>g.idlePower+(g.maxPower-g.idlePower)*F(e/$(),0,1);function i(){return g.available>=g.maxPower?$():g.available<g.idlePower||g.maxPower<=g.idlePower?0:$()*(g.available-g.idlePower)/(g.maxPower-g.idlePower)}let h=()=>g.available>=g.idlePower,x=()=>z()?a(z().range):g.idlePower,C=e=>J/2+e.length/2+g.clearance,b=(e,t)=>Math.max(.6,K(Math.atan(e/Math.max(1,t))));function L(){return[...n.ships.map(t=>({object:t,kind:`ship`,range:t.range,off:Math.abs(V(t.bearing-n.aim)),size:b(t.length/2,t.range)})),...B.map(t=>({object:t,kind:t.kind,range:t.distance,off:Math.abs(V(t.bearing-n.aim)),size:b(t.radius,t.distance)}))].filter(t=>t.off<=t.size).sort((t,r)=>t.range-r.range)[0]||null}function N(){if(n.held)return`The beam is holding ${n.held}. Release it first.`;if(!h())return`Not enough power to run the emitter: ${f(g.idlePower)} PU needed, ${f(g.available)} PU available.`;let e=L();return e?e.kind!==`ship`?`${de[e.kind]} cannot be tractored. The beam holds ships only.`:e.range>$()?`${e.object.name} is ${M(e.range)} away; the beam reaches ${M($())}.`:e.object.shields?`${e.object.name} has its shields up. The beam cannot lock through shields.`:a(e.range)>g.available+1e-9?`Holding ${e.object.name} at ${M(e.range)} needs ${f(a(e.range))} PU; ${f(g.available)} PU available reaches ${M(i())}.`:null:`Nothing under the reticle. Line up on a ship within beam range.`}function Y(e){let t=e.range+e.length/2<=g.warpRadius,r=V(e.yaw),v=Math.abs(r)<=g.alignTolerance;return{inside:t,aligned:v,ready:t&&v,toGo:Math.max(0,e.range+e.length/2-g.warpRadius),turn:r}}function U(){let e=N();if(e)return _(e),ue();let t=L().object;n.held=t.name,n.panTo=null,_(`Tractor beam locked on ${t.name}.`),ue()}function l$3(e){if(!n.held)return _(`The beam is not holding anything.`);_(e||`${n.held} released.`),n.held=null,T.position.reset(),T.heading.reset(),ue()}function I(){if(n.held)return _(`The view follows ${n.held} while the beam holds it.`);let e=n.ships.filter(t=>t.range<=$()&&!t.shields).sort((t,r)=>ne(t.bearing-n.aim-.5)-ne(r.bearing-n.aim-.5));if(!e.length)return _(`No ships the beam can lock within range.`);n.panTo=e[0].bearing,_(`Lining up on ${e[0].name}.`)}function o(){if(n.ships.length>=8)return _(`That is enough ships for the demo.`);let e=P.find(t=>!n.ships.some(r=>r.name===t));n.ships.push({name:e,note:`Drifting`,bearing:Math.round(Math.random()*120-60),range:Math.round(600+Math.random()*3900),length:Math.round(40+Math.random()*260),yaw:Math.round(Math.random()*360),shields:!1}),_(`${e} added nearby.`),ue()}function s(e=ie){if(n.panTo!==null){let q=V(n.panTo-n.aim),pe=150*e;n.aim=V(n.aim+F(q,-pe,pe)),Math.abs(q)<=pe&&(n.panTo=null)}let t=z();if(!t){n.rates={radial:0,orbit:0,turn:0,speed:0};return}if(a(t.range)>g.available+1e-9)return l$3(`Beam lost: not enough power to hold ${t.name} at ${M(t.range)}.`);if(t.shields)return l$3(`Beam lost: ${t.name} raised its shields.`);if(t.range>$()+.5)return l$3(`Beam lost: ${t.name} is beyond the beam's ${M($())} reach.`);let{x:r,y:v}=T.position.value,H=-v,O=Math.min(1,Math.hypot(r,H)),j=g.maxSpeed*O,R=O>0?H/Math.hypot(r,H)*j:0,m=O>0?r/Math.hypot(r,H)*j:0,u=t.range;t.range=F(t.range+R*e,C(t),Math.max(u,Math.min($(),i())));let E=K(m*e/t.range);t.bearing=V(t.bearing+E);let y=T.heading.value.x*g.turnRate;t.yaw=ne(t.yaw+y*e),n.rates={radial:(t.range-u)/e,orbit:E/e,turn:y,speed:j},n.aim=t.bearing}function S(e,{horizontal:t=!1}={}){let r=e.querySelector(`.stick-knob`),v=null,H=!0,O={x:0,y:0},j={x:0,y:0};function R(y,q){r.style.transform=`translate(calc(-50% + ${(y*100).toFixed(1)}%), calc(-50% + ${(q*100).toFixed(1)}%))`,e.classList.toggle(`active`,!!(y||q))}function m(y,q){t&&(q=0);let pe=Math.hypot(y,q);pe>1&&(y/=pe,q/=pe);let ye=Math.min(1,pe),Se=ye<X?0:(ye-X)/(1-X);j.x=ye?y/ye*Se:0,j.y=ye?q/ye*Se:0,R(y,q)}function u(y){let q=e.getBoundingClientRect(),pe=q.width*.36;m((y.clientX-(q.left+q.width/2))/pe,(y.clientY-(q.top+q.height/2))/pe)}e.addEventListener(`pointerdown`,y=>{if(!(!H||v!==null)){y.preventDefault(),v=y.pointerId;try{e.setPointerCapture(y.pointerId)}catch{}u(y)}}),e.addEventListener(`pointermove`,y=>y.pointerId===v&&u(y));let E=y=>{y.pointerId===v&&(v=null,m(O.x,O.y))};for(let y of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(y,E);return{value:j,get held(){return v!==null},set:m,keyboard(y,q){O={x:y,y:q},v===null&&m(y,q)},reset(){v=null,O={x:0,y:0},m(0,0)},setEnabled(y){H=y,e.classList.toggle(`disabled`,!y),y||this.reset()}}}let T={position:S(d(`positionStick`)),heading:S(d(`headingStick`),{horizontal:!0})},oe=new Set;function k(){let e=t=>oe.has(t)?1:0;T.position.keyboard(e(`d`)-e(`a`),e(`s`)-e(`w`)),T.heading.keyboard(e(`e`)-e(`q`),0)}he.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target instanceof Element&&e.target.closest(`input, textarea, dialog`))return;let t=e.key.toLowerCase();`wasdqe`.includes(t)&&t.length===1?(oe.add(t),k(),e.preventDefault()):(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&!n.held?(n.aim=V(n.aim+(e.key===`ArrowLeft`?-.5:.5)/(e.shiftKey?5:1)),n.panTo=null,e.preventDefault()):e.key===`+`||e.key===`=`?n.zoom=F(n.zoom*1.25,1,le):e.key===`-`&&(n.zoom=F(n.zoom/1.25,1,le))}),he.addEventListener(`keyup`,e=>{oe.delete(e.key.toLowerCase()),k()}),he.addEventListener(`blur`,()=>(oe.clear(),k()));let Z=d(`stars`),se=d(`hud`),ke=Z.getContext(`2d`),c=se.getContext(`2d`),D={W:0,H:0,dpr:1,s:1,cx:0,cy:0},me=()=>we.rem(),He=(e,t=600)=>`${t} ${e}px system-ui, -apple-system, "Segoe UI", sans-serif`,Ce=()=>520*n.zoom*D.s,gt=Array.from({length:1400},(e,t)=>({bearing:(.5+.7548776662466927*t)%1*360-180,elevation:K(Math.asin(2*((.5+.5698402909980532*t)%1)-1)),size:1+t%3,color:[`#ffc4b5`,`#a9d5ff`,`#fff0ad`,`#ffffff`][t%4]})),Fe=``;function et(){let e=he.innerWidth,t=he.innerHeight,r=Math.min(devicePixelRatio||1,2);if(!(e===D.W&&t===D.H&&r===D.dpr)){Object.assign(D,{W:e,H:t,dpr:r,s:e/600,cx:e/2,cy:t/2});for(let v of[Z,se])v.width=Math.round(e*r),v.height=Math.round(t*r);Fe=``}}function ut(){let e=[D.W,D.H,D.dpr,n.aim.toFixed(3),n.zoom.toFixed(3)].join();if(e===Fe)return;Fe=e;let t=Ce();ke.setTransform(D.dpr,0,0,D.dpr,0,0),ke.clearRect(0,0,D.W,D.H);for(let r of gt){let v=V(r.bearing-n.aim);if(Math.abs(v)>=65)continue;let H=G(v),O=D.cx+t*Math.tan(H),j=D.cy-t*Math.tan(G(r.elevation))/Math.cos(H);O<-4||O>D.W+4||j<-4||j>D.H+4||(ke.fillStyle=r.color,ke.beginPath(),ke.arc(O,j,Math.min(2.4,Math.max(.6,r.size/2*D.s*.75)),0,Math.PI*2),ke.fill())}}function tt(e,t,r){let v=G(-n.aim),H=e*Math.cos(v)+r*Math.sin(v),O=-e*Math.sin(v)+r*Math.cos(v);return{x:D.cx+Ce()*H/Math.max(.1,O),y:D.cy-Ce()*t/Math.max(.1,O),z:O}}let at=(e,t)=>[Math.sin(G(e))*t,Math.cos(G(e))*t];function ft(e){let[t,r]=at(e.bearing,e.range),v=G(e.yaw),H=e.length/2,O=e.length*.164,j=e.length*.125,R=[];for(let E of[-H,H])for(let y of[-O,O])for(let q of[-j,j]){let pe=t+E*Math.sin(v)+y*Math.cos(v),ye=r+E*Math.cos(v)-y*Math.sin(v);R.push(tt(pe,q,ye))}if(R.some(E=>E.z<1))return null;let m=R.map(E=>E.x),u=R.map(E=>E.y);return{x:Math.min(...m),y:Math.min(...u),w:Math.max(...m)-Math.min(...m),h:Math.max(...u)-Math.min(...u),cx:(Math.min(...m)+Math.max(...m))/2,cy:(Math.min(...u)+Math.max(...u))/2}}let We=e=>Math.abs(V(e-n.aim))<80,Re=new URLSearchParams(Ne.search).get(`models`)!==`0`,Ue=null,Pe=!Re,De=!Re;Re&&he.LaunchScene?Ue=LaunchScene.create(d(`scene3d`),{onReady:()=>Pe=!0,onError:()=>{De=Pe=!0,_(`3D models unavailable. Ships are shown as outlines.`)}}):De=Pe=!0;function bt(){!Ue||De||Ue.update({bodies:B.filter(e=>e.model).map(e=>({key:e.key,kind:e.kind,bearing:e.bearing,distance:e.distance,radiusMeters:e.radius,color:e.color})),targets:n.ships.filter(e=>We(e.bearing)).map(e=>({name:e.name,bearing:e.bearing,range:e.range,length:e.length,yaw:e.yaw})),aim:n.aim,focal:520*n.zoom,width:D.W,height:D.H})}let Oe=[],xe={held:`#4fe08d`,ready:`#4fd6ff`,far:`#7f95a8`,body:`#a0c3d4`};function vt(e){let t=D.s,r=me();c.setTransform(D.dpr,0,0,D.dpr,0,0),c.clearRect(0,0,D.W,D.H),Oe=[],c.strokeStyle=`rgba(80, 140, 190, 0.25)`,c.lineWidth=1,c.beginPath(),c.moveTo(0,D.cy),c.lineTo(D.W,D.cy),c.stroke();for(let m of B){if(!We(m.bearing))continue;let[u,E]=at(m.bearing,m.distance),y=tt(u,0,E),q=Math.max(4,Ce()*m.radius/y.z);m.model||(c.fillStyle=`rgba(70, 110, 140, 0.55)`,c.strokeStyle=xe.body,c.lineWidth=1.5,c.beginPath(),c.arc(y.x,y.y,q,0,Math.PI*2),c.fill(),c.stroke(),c.beginPath(),c.ellipse(y.x,y.y,q*1.9,q*.45,0,0,Math.PI*2),c.stroke()),m.kind===`station`&&m!==(!z()&&L()?.object)&&nt(m.name,M(m.distance),y.x,y.y+q+1.2*r,xe.body),Oe.push({key:`body:`+m.key,bearing:m.bearing,x:y.x-q,y:y.y-q,w:q*2,h:q*2,depth:m.distance})}let v=z(),H=!v&&L()?.object;for(let m of[...n.ships].sort((u,E)=>E.range-u.range)){if(!We(m.bearing))continue;let u=ft(m);if(!u)continue;let E=m===v?xe.held:m.range<=$()&&!m.shields?xe.ready:xe.far,y=6*t*.5;De&&(c.fillStyle=`rgba(120, 150, 175, 0.35)`,c.fillRect(u.x,u.y+u.h*.3,u.w,u.h*.4)),m.shields&&(c.save(),c.fillStyle=`rgba(120, 190, 255, 0.10)`,c.strokeStyle=`rgba(150, 210, 255, 0.55)`,c.lineWidth=1.2,c.beginPath(),c.ellipse(u.cx,u.cy,u.w*.62+6,u.h*.62+6,0,0,Math.PI*2),c.fill(),c.stroke(),c.restore()),c.strokeStyle=E,c.lineWidth=m===v?2:1.2,m===v?yt(u.x-y,u.y-y,u.w+y*2,u.h+y*2):c.strokeRect(u.x-y,u.y-y,u.w+y*2,u.h+y*2),m!==H&&nt(m.name,`${M(m.range)}${m.range>$()?` · OUT OF RANGE`:``}${m.shields?` · SHIELDS UP`:``}`,u.cx,u.y+u.h+y+1.2*r,E),Oe.push({key:`ship:`+m.name,bearing:m.bearing,x:u.x-12,y:u.y-12,w:u.w+24,h:u.h+24,depth:m.range}),m===v&&wt(u,e)}let O=L(),j=!n.held&&O&&N(),R=n.held?xe.held:O?j?`#ffb648`:xe.ready:`#75efd0`;c.strokeStyle=R,c.lineWidth=2,c.beginPath(),c.arc(D.cx,D.cy,24*t*.5,0,Math.PI*2);for(let[m,u,E,y]of[[-35,0,-13,0],[13,0,35,0],[0,-35,0,-13],[0,13,0,35]])c.moveTo(D.cx+m*t*.5,D.cy+u*t*.5),c.lineTo(D.cx+E*t*.5,D.cy+y*t*.5);c.stroke(),Re&&!Pe&&(c.fillStyle=`#93b6cb`,c.font=He(.8*r),c.textAlign=`center`,c.fillText(`LOADING 3D MODELS…`,D.cx,D.cy-40*t*.5))}function yt(e,t,r,v){let H=Math.min(r,v)*.3;c.beginPath();for(let[O,j,R,m]of[[e,t,1,1],[e+r,t,-1,1],[e,t+v,1,-1],[e+r,t+v,-1,-1]])c.moveTo(O+R*H,j),c.lineTo(O,j),c.lineTo(O,j+m*H);c.stroke()}function nt(e,t,r,v,H){let O=me();c.save(),c.textAlign=`center`,c.shadowColor=`rgba(0, 0, 0, 0.9)`,c.shadowBlur=O*.35,c.font=He(.8*O,500),c.fillStyle=`#eef7ff`,c.fillText(e,r,v),c.font=He(.72*O,400),c.fillStyle=H,c.fillText(t,r,v+O*.95),c.restore()}function wt(e,t){let r=D.cx,v=D.H+10,H=Math.max(e.w,e.h)*.6+6,O=e.cx,j=e.cy,R=Math.atan2(j-v,O-r),m=-Math.sin(R),u=Math.cos(R),E=c.createLinearGradient(r,v,O,j);E.addColorStop(0,`rgba(120, 255, 190, 0.05)`),E.addColorStop(1,`rgba(120, 255, 190, 0.28)`),c.fillStyle=E,c.beginPath(),c.moveTo(r+m*8,v+u*8),c.lineTo(O+m*H,j+u*H),c.lineTo(O-m*H,j-u*H),c.lineTo(r-m*8,v-u*8),c.closePath(),c.fill(),c.save(),c.strokeStyle=`rgba(160, 255, 210, 0.75)`,c.lineWidth=2,c.setLineDash([10,16]),c.lineDashOffset=-(t/18)%26,c.beginPath(),c.moveTo(r,v),c.lineTo(O,j),c.stroke(),c.restore()}(function(){let t=new Map,r=!1,v=0,H=!1,O=()=>{let[R,m]=[...t.values()];return R&&m?Math.hypot(R.x-m.x,R.y-m.y):0};se.addEventListener(`pointerdown`,R=>{se.setPointerCapture(R.pointerId),t.set(R.pointerId,{x:R.clientX,y:R.clientY}),t.size===1&&(r=!1,H=!1),v=O()}),se.addEventListener(`pointermove`,R=>{let m=t.get(R.pointerId);if(!m)return;let u=R.clientX-m.x;if(t.set(R.pointerId,{x:R.clientX,y:R.clientY}),t.size===2){let E=O();v>0&&E>0&&(n.zoom=F(n.zoom*E/v,1,le)),v=E,r=!0;return}if(!(Math.abs(u)<.5&&!r)){if(r=!0,n.held){H||_(`The view follows ${n.held} while the beam holds it.`),H=!0;return}n.panTo=null,n.aim=V(n.aim-K(Math.atan(u/Ce())))}});let j=R=>{if(!t.has(R.pointerId)||(t.delete(R.pointerId),v=O(),t.size||r||R.type!==`pointerup`||n.held))return;let m=Oe.filter(u=>R.clientX>=u.x&&R.clientX<=u.x+u.w&&R.clientY>=u.y&&R.clientY<=u.y+u.h).sort((u,E)=>u.depth-E.depth)[0];m&&(n.panTo=m.bearing)};for(let R of[`pointerup`,`pointercancel`,`lostpointercapture`])se.addEventListener(R,j);se.addEventListener(`wheel`,R=>{R.preventDefault(),n.zoom=F(n.zoom*Math.exp(-R.deltaY*(R.deltaMode===1?16:1)*.002),1,le)},{passive:!1})})();let rt=d(`plot`),be=(e,t,r=rt)=>{let v=p.createElementNS(ae,e);for(let[H,O]of Object.entries(t))v.setAttribute(H,O);return r.append(v),v};function kt(){let e=z(),t=e?F((e.range+e.length)*1.35,g.warpRadius*1.5,$()*1.12):$()*1.12,r=100/t,v=(m,u)=>[Math.sin(G(m))*u*r,-Math.cos(G(m))*u*r];d(`plotScale`).textContent=`EDGE ${M(t)}`,rt.replaceChildren();let H=be(`defs`,{});for(let[m,u]of[[`tintHeld`,`0.2 0 0 0 0.05  0 0.85 0 0 0.25  0 0 0.45 0 0.1  0 0 0 1 0`],[`tintReady`,`0.2 0 0 0 0.05  0 0.7 0 0 0.25  0 0 0.85 0 0.3  0 0 0 1 0`],[`tintFar`,`0.42 0 0 0 0  0 0.48 0 0 0  0 0 0.55 0 0  0 0 0 0.85 0`]]){let E=be(`filter`,{id:m,"color-interpolation-filters":`sRGB`},H);be(`feColorMatrix`,{type:`matrix`,values:u},E)}be(`circle`,{r:104,class:`p-bg`}),$()*r<=106&&be(`circle`,{r:($()*r).toFixed(1),class:`p-range`}),be(`circle`,{r:(g.warpRadius*r).toFixed(1),class:`p-warp`+(e&&Y(e).ready?` ready`:``)});let[O,j]=v(n.aim,t);be(`line`,{x1:0,y1:0,x2:O.toFixed(1),y2:j.toFixed(1),class:`p-aim`});let R=(m,u,E,y,q,pe,ye)=>{let Se=Math.max(ye,y*1.04*r);be(`image`,l({href:`../Helm/assets/terran-escort-top.png`,x:(m-Se/2).toFixed(2),y:(u-Se/2).toFixed(2),width:Se.toFixed(2),height:Se.toFixed(2),transform:`rotate(${(90+E).toFixed(1)} ${m.toFixed(2)} ${u.toFixed(2)})`,class:q},pe?{filter:`url(#${pe})`}:{}))};R(0,0,0,J,`p-own`,null,26);for(let m of n.ships){if(m.range>t*1.04)continue;let[u,E]=v(m.bearing,m.range),y=m===e?`held`:m.range<=$()&&!m.shields?`ready`:`far`;m===e&&be(`line`,{x1:0,y1:0,x2:u.toFixed(1),y2:E.toFixed(1),class:`p-beam`}),m.shields&&be(`circle`,{cx:u.toFixed(1),cy:E.toFixed(1),r:Math.max(4.5,m.length*.65*r).toFixed(1),class:`p-shield`}),R(u,E,m.yaw,m.length,`p-ship `+y,{held:`tintHeld`,ready:`tintReady`,far:`tintFar`}[y],y===`held`?26:20),m===e&&(be(`text`,{x:(u+12).toFixed(1),y:(E-8).toFixed(1),class:`p-label`}).textContent=m.name)}}let ee=(e,t)=>{let r=d(e);r.textContent!==t&&(r.textContent=t)};function xt(){return h()?n.held?z()&&Y(z()).ready?[`WARP READY`,`ok`]:[`LOCKED`,`ok`]:N()?[`STANDBY`,`off`]:[`READY`,`busy`]:[`NO POWER`,`bad`]}function St(){let e=z();if(e){let r=Y(e);return r.ready?[`${e.name} is inside the warp field and aligned. Ready to extend the warp field around it.`,`ok`]:r.inside?[`${e.name} is inside the warp field. Turn it ${f(Math.abs(r.turn),0)}\xB0 to ${r.turn>0?`port`:`starboard`} to match our heading.`,`busy`]:[`Holding ${e.name} at ${M(e.range)}. Pull it within the ${M(g.warpRadius)} warp field: ${M(r.toGo)} to go.`,`busy`]}if(!h())return[`Not enough power to run the emitter: ${f(g.idlePower)} PU needed, ${f(g.available)} PU available.`,`bad`];let t=L();return t?t.kind!==`ship`?[`${t.object.name} \xB7 ${M(t.range)}. ${de[t.kind]} cannot be tractored; the beam holds ships only.`,`warn`]:t.range>$()?[`${t.object.name} is ${M(t.range)} away. Close to within ${M($())} to lock on.`,`warn`]:t.object.shields?[`${t.object.name} has its shields up. The beam cannot lock on a shielded ship.`,`warn`]:a(t.range)>g.available+1e-9?[`Holding ${t.object.name} at ${M(t.range)} needs ${f(a(t.range))} PU. With ${f(g.available)} PU the beam holds out to ${M(i())}.`,`warn`]:[`${t.object.name} is in beam range under the reticle. Engage the beam to lock on.`,`busy`]:[`Line the reticle up on a ship within beam range, or tap one. Next Ship swings to the ships in range.`,`off`]}function ue(){let e=z(),t=L(),r=!!e,[v,H]=xt();ee(`state`,v),d(`stateBox`).dataset.level=H,ee(`caption`,`TRACTOR EMITTER \xB7 UNSHIELDED SHIPS ONLY \xB7 RANGE ${M($()).toUpperCase()}${ge()?` (HALVED)`:``} \xB7 ALL-ROUND COVERAGE`),Et(),ee(`aimMode`,r?`FOLLOWING HELD SHIP`:`MANUAL AIM`),ee(`aimValue`,re(n.aim)),d(`aimTape`).classList.toggle(`following`,r),d(`aimMarker`).style.left=(n.aim+180)/360*100+`%`,d(`heldMarker`).hidden=!r,r&&(d(`heldMarker`).style.left=(e.bearing+180)/360*100+`%`);let O=d(`reticleChip`);if(O.hidden=!t||r,t&&!r){let E=N();ee(`reticleName`,t.object.name),ee(`reticleRange`,M(t.range)),ee(`reticleStatus`,t.kind!==`ship`?`SHIPS ONLY`:t.range>$()?`OUT OF RANGE`:t.object.shields?`SHIELDS UP`:E?`NOT ENOUGH POWER`:`LOCKABLE \xB7 ${f(a(t.range))} PU`),O.dataset.level=E?`warn`:`ok`}ee(`emitterState`,v),d(`emitterState`).dataset.level=H,ee(`powerDraw`,f(x())),ee(`powerAvailable`,f(g.available)),d(`powerAvailable`).classList.toggle(`bad`,!h()||i()<$()),d(`loadBar`).style.width=F(x()/Math.max(.1,g.maxPower)*100,0,100)+`%`,ee(`rangeLimit`,ge()?`${M($())} \xB7 HALVED`:M($())),d(`rangeLimit`).classList.toggle(`bad`,ge()),ee(`reachReading`,i()>=$()?`full range`:M(i())),d(`reachReading`).className=i()<$()?`warn`:``,ee(`moveReading`,r?`${f(n.rates.speed,0)} of ${f(g.maxSpeed,0)} m/s`:`max ${f(g.maxSpeed,0)} m/s`),ee(`turnReading`,r?`${f(Math.abs(n.rates.turn))} of ${f(g.turnRate)}\xB0/s`:`max ${f(g.turnRate)}\xB0/s`),T.position.setEnabled(r),T.heading.setEnabled(r),ee(`positionNote`,r?e.range<=C(e)+.5?`MINIMUM CLEARANCE`:e.range>=$()-.5?`BEAM LIMIT`:e.range>=i()-.5?`POWER LIMIT`:`HOLDING`:`NO LOCK`),ee(`headingNote`,r?`${f(Math.abs(V(e.yaw)),0)}\xB0`:`NO LOCK`),ee(`radialRate`,`${n.rates.radial>=.5?`+`:n.rates.radial<=-.5?`−`:``}${f(Math.abs(n.rates.radial),0)} m/s`),ee(`orbitRate`,re(n.rates.orbit).replace(`°`,`°/s`));let j=e?{object:e,kind:`ship`,range:e.range}:t;if(ee(`targetTitle`,e?`HELD SHIP`:`TARGET`),d(`targetPanel`).dataset.affiliation=j?j.kind!==`ship`?`body`:e?`friendly`:j.range<=$()&&!j.object.shields?`ready`:`far`:`none`,j){let E=j.object,y=j.kind===`ship`;ee(`targetKind`,y?e?`LOCKED`:E.shields?`SHIP · SHIELDS UP`:j.range<=$()?`SHIP · IN RANGE`:`SHIP · OUT OF RANGE`:j.kind.toUpperCase()+` · NOT TRACTORABLE`),ee(`targetName`,E.name),ee(`targetSub`,y?`${E.length} m hull \xB7 ${E.note} \xB7 shields ${E.shields?`up`:`down`}`:`${de[j.kind].slice(0,-1)} \xB7 radius ${M(E.radius)}`),ee(`targetRange`,M(j.range)),ee(`targetBearing`,re(E.bearing)),ee(`targetHeading`,y?re(V(E.yaw)):`—`);let q=y?Y(E):null;ee(`targetWarp`,q?q.ready?`READY`:q.inside?`TURN ${f(Math.abs(q.turn),0)}\xB0`:`${M(q.toGo)} OUT`:`—`),d(`targetWarp`).dataset.level=q?q.ready?`ok`:`warn`:``}else{ee(`targetKind`,`NONE`),ee(`targetName`,`Nothing under the reticle`),ee(`targetSub`,`Drag to aim, or tap a ship`);for(let E of[`targetRange`,`targetBearing`,`targetHeading`,`targetWarp`])ee(E,`—`)}let R=N();d(`engageBtn`).classList.toggle(`blocked`,!!R),d(`engageBtn`).setAttribute(`aria-disabled`,String(!!R)),d(`releaseBtn`).classList.toggle(`blocked`,!r),d(`releaseBtn`).setAttribute(`aria-disabled`,String(!r)),d(`nextBtn`).classList.toggle(`blocked`,r);let[m,u]=St();ee(`advisory`,m),d(`advisory`).dataset.level=u,kt(),d(`diagnosticsDialog`).open&&ot(),d(`menuDialog`).open&&(d(`addShip`).disabled=n.ships.length>=8)}let it=null;function Et(){let e=fe.critical(`tractor`),t=e.length?`Tractor beam: ${e.map(fe.text).join(`; `)}`:``;if(t===it)return;it=t;let r=d(`criticalBanner`);r.replaceChildren(),r.hidden=!t,t&&r.append(Object.assign(p.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${t}`)}function ot(){let e=z(),t=[[`Beam`,n.held?`Holding ${n.held}`:`Standby`],[`Beam range`,M($())+(ge()?` (halved from ${M(g.beamRange)})`:``)],[`Critical damage`,fe.critical(`tractor`).map(fe.text).join(`; `)||`none`],[`Max move speed`,f(g.maxSpeed,0)+` m/s`],[`Max turn rate`,f(g.turnRate)+`°/s`],[`Minimum clearance`,M(g.clearance)+` between hulls`],[`Power draw`,f(x())+` PU`],[`Available power`,f(g.available)+` PU`],[`Idle · max power`,`${f(g.idlePower)} PU alongside \xB7 ${f(g.maxPower)} PU at ${M($())}`],[`Reach on available power`,M(i())],[`Warp field`,`${M(g.warpRadius)} radius \xB7 heading within ${f(g.alignTolerance,0)}\xB0`],[`Aim · zoom`,`${re(n.aim)} \xB7 ${f(n.zoom)}\xD7`],...e?[[`Held ship`,`${M(e.range)} at ${re(e.bearing)} \xB7 heading ${re(V(e.yaw))}`],[`Held ship motion`,`${f(n.rates.radial,0)} m/s range \xB7 ${f(n.rates.orbit,2)}\xB0/s orbit \xB7 ${f(n.rates.turn)}\xB0/s turn`]]:[],[`Ships nearby`,n.ships.map(r=>`${r.name} ${M(r.range)}${r.shields?` (shields up)`:``}`).join(` · `)]];d(`diagnostics`).replaceChildren(...t.map(([r,v])=>{let H=p.createElement(`div`);return H.append(Object.assign(p.createElement(`dt`),{textContent:r.toUpperCase()}),Object.assign(p.createElement(`dd`),{textContent:v})),H}))}d(`diagnosticsDialog`).addEventListener(`opened`,ot);let Ee=(e,t)=>r=>r<e?t:null,Ge=A(d(`menuDialog`),{beamRange:{title:`BEAM RANGE`,unit:`m`,value:g.beamRange,decimals:0,format:M,validate:Ee(100,`Enter at least 100 m.`)},maxSpeed:{title:`MAX MOVE SPEED`,unit:`m/s`,value:g.maxSpeed,decimals:0,format:e=>te(e)+` m/s`,validate:Ee(1,`Enter at least 1 m/s.`)},turnRate:{title:`MAX TURN RATE`,unit:`°/s`,value:g.turnRate,decimals:1,format:e=>te(e)+`°/s`,validate:Ee(.1,`Enter at least 0.1°/s.`)},clearance:{title:`MINIMUM CLEARANCE`,unit:`m`,value:g.clearance,decimals:0,format:e=>te(e)+` m`,validate:Ee(0,`Clearance cannot be negative.`)},available:{title:`AVAILABLE POWER`,unit:`PU`,value:g.available,decimals:1,format:e=>f(e)+` PU`,validate:Ee(0,`Power cannot be negative.`)},idlePower:{title:`IDLE POWER`,unit:`PU`,value:g.idlePower,decimals:1,format:e=>f(e)+` PU`,validate:e=>e<0?`Power cannot be negative.`:e>=g.maxPower?`Idle must be below the max power.`:null},maxPower:{title:`MAX POWER`,unit:`PU`,value:g.maxPower,decimals:1,format:e=>f(e)+` PU`,validate:e=>e<=g.idlePower?`The max must be above the idle power.`:null},warpRadius:{title:`WARP FIELD RADIUS`,unit:`m`,value:g.warpRadius,decimals:0,format:M,validate:Ee(J/2,`Enter at least ${J/2} m.`)},alignTolerance:{title:`HEADING TOLERANCE`,unit:`°`,value:g.alignTolerance,decimals:1,format:e=>te(e)+`°`,validate:e=>e<0||e>180?`Enter 0 to 180°.`:null}},{onChange(e,t){g[e]=t;let r=z();r&&(r.range=F(r.range,C(r),$())),ue()}});function Ke(e){d(`menuMain`).hidden=e!==`main`,d(`demoControls`).hidden=e!==`demo`,d(`menuBack`).hidden=e===`main`,ee(`menuTitle`,e===`main`?`MENU`:`DEMO CONTROLS`)}d(`menuBtn`).onclick=()=>{Ke(`main`),we.openDialog(`menuDialog`)},d(`openDemoControls`).onclick=()=>{for(let e of Object.keys(Ge.values))Ge.values[e]=g[e];Ge.paint(),st(),Ke(`demo`),ue()},d(`menuBack`).onclick=()=>Ke(`main`),d(`addShip`).onclick=()=>{o(),st()};function st(){d(`shipShields`).replaceChildren(...n.ships.map(e=>{let t=p.createElement(`label`);t.className=`switch`,t.innerHTML=`<input type="checkbox"><span></span>`,t.append(e.name+` shields up`);let r=t.querySelector(`input`);return r.checked=e.shields,r.dataset.ship=e.name,r.onchange=()=>lt(e.name,r.checked),t}))}function lt(e,t){let r=n.ships.find(v=>v.name===e);r&&(r.shields=t,t&&n.held===e&&l$3(`Beam lost: ${e} raised its shields.`),ue())}d(`resetDemo`).onclick=()=>{Object.assign(g,ce),Q(),T.position.reset(),T.heading.reset(),d(`menuDialog`).close(),_(`Demo reset.`),ue()},we.wireDialogs(),d(`engageBtn`).onclick=U,d(`releaseBtn`).onclick=()=>l$3(),d(`nextBtn`).onclick=I;let dt=!0,ct=ht.now(),ze=0,Ye=0;function mt(e){let t=Math.min(250,Math.max(0,e-ct));if(ct=e,dt)for(ze+=t/1e3;ze>=ie;)s(ie),ze-=ie;et(),ut(),bt(),vt(e),Ye+=t,Ye>=100&&(Ye=0,ue()),Je(mt)}return et(),fe.page([`tractor`]),fe.onChange(ue),ue(),Je(mt),we.startClock(),we.guardTouch(),{state:()=>m(l({},n),{ships:n.ships.map(e=>m(l({},e),{minRange:C(e),warp:Y(e)})),settings:l({},g),under:L()?.object.name??null,problem:N(),sticks:{position:l({},T.position.value),heading:l({},T.heading.value)}}),step:e=>{for(let t=0;t<e-1e-9;t+=ie)s(ie);ue()},pause:e=>{dt=!e,ze=0},configure:e=>{Object.assign(g,e),ue()},aimAt:e=>{n.aim=V(e),n.panTo=null,ue()},stick:(e,t,r=0)=>T[e].set(t,r),shields:(e,t)=>lt(e,t)}})();W.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var qe=(function(){"use strict";let d=`xmps-demo-habitability`;function F(){try{let X=JSON.parse(Ae.getItem(d)||`null`);return X&&typeof X.habitable==`boolean`?X:{habitable:!0}}catch{return{habitable:!0}}}function _(X,G=``){let K=F();if(!(K.habitable===X&&(X||K.cause===G))){try{Ae.setItem(d,JSON.stringify({habitable:X,cause:G,at:Qe.now()}))}catch{}ae()}}let A=null,te=null;function ie(){let X=p.createElement(`style`);X.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,p.head.append(X),A=p.createElement(`div`),A.className=`non-habitable`,A.id=`nonHabitable`,A.setAttribute(`role`,`alertdialog`),A.setAttribute(`aria-modal`,`true`),A.setAttribute(`aria-labelledby`,`nonHabitableTitle`),A.hidden=!0,A.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,p.body.append(A)}function ae(){if(!A)return;let X=F();if(A.hidden=X.habitable,A.querySelector(`#nonHabitableCause`).textContent=X.cause?X.cause.toUpperCase():``,A.querySelectorAll(`button, a`).forEach(G=>G.remove()),te){let G=Object.assign(p.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});G.onclick=te,A.append(G)}else A.append(Object.assign(p.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));X.habitable||p.querySelectorAll(`dialog[open]`).forEach(G=>G.close())}let le=!1;function J({onRestart:X}={}){te=X||te,A||ie(),le||(le=!0,Te(`storage`,G=>{(G.key===d||G.key===null)&&ae()})),ae()}return p.currentScript?.hasAttribute(`data-watch`)&&(p.body?J():Te(`DOMContentLoaded`,()=>J())),{KEY:d,read:F,report:_,watch:J}})();return{ConsoleUI:[()=>we,d=>{we=d}],QuickSwitch:[()=>Ie,d=>{Ie=d}],FullscreenMenu:[()=>$e,d=>{$e=d}],AppShell:[()=>Be,d=>{Be=d}],DemoCombat:[()=>fe,d=>{fe=d}],TractorControl:[()=>je,d=>{je=d}],Habitability:[()=>qe,d=>{qe=d}]}}export{Kt as background,Vt as css,Ut as folder,Jt as markup,Xt as rootAttributes,Zt as run,Qt as scripts,Gt as slug,Yt as webgl};