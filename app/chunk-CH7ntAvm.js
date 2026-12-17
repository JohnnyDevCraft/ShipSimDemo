import{n as m,t as l}from"./main-6MZKFHXQ.js";var Nt=`CargoBay`;var It=`cargobay`;var qt=!1;var Bt=!1;var Pt={class:`cargo-bay`};var zt=`/* Shared/console.css */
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

/* CargoBay/styles.css */
/* Cargo Bay. The shared console look is in ../Shared/console.css; this adds the hold, the manifest views, the delivery request
   and the discrepancy log. Used in landscape. */
.mps-console.cargo-bay { --left-w: 19rem; --right-w: 21rem; }
.mps-console.cargo-bay {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

.title-pill { min-width: 11rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.topright { gap: 0.9rem; }
.ship-state { padding-right: 0.9rem; white-space: nowrap; }
.ship-state[data-level="warn"] { color: var(--amber); }
.ship-state[data-level="bad"] { color: #ff8f9b; }
.ship-state[data-level="good"] { color: var(--green); }
.ship-state[data-level="off"] { color: var(--muted); }

.col.left, .col.right { bottom: calc(calc(var(--dock-h) + 0.4rem) + var(--mps-safe-bottom, 0px)); }
.thead small { font-size: 0.6rem; letter-spacing: 0.12em; white-space: nowrap; color: var(--amber); }
.thead h2 { white-space: nowrap; font-size: 0.85rem; }
.list-head { display: flex; justify-content: space-between; align-items: baseline; padding-top: 0.2rem; }
.list-head b { font-size: 0.8rem; color: var(--cyan); font-variant-numeric: tabular-nums; }

/* Chips used everywhere */
.chip { font-style: normal; display: inline-block; padding: 0.12rem 0.45rem; border: 1px solid var(--edge-soft); border-radius: 1rem; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.1em; color: var(--muted); white-space: nowrap; }
.chip[data-level="good"] { color: var(--green); border-color: rgba(79, 224, 141, 0.45); }
.chip[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.chip[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.55); }
.chip[data-level="info"] { color: var(--cyan); border-color: var(--edge); }

/* \u2500\u2500 The hold \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.hold { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.hold-totals { flex: none; }
.type-list { flex: none; display: grid; gap: 0.45rem; max-height: 9rem; overflow: auto; }
.type-row { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.6rem; align-items: baseline; font-size: 0.8rem; }
.type-row b { font-size: 0.95rem; font-variant-numeric: tabular-nums; color: var(--text); }
.type-row .bar { grid-column: 1 / -1; }
.crate-list { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 0.45rem; padding-right: 0.15rem; }
.crate {
  flex: none; display: grid; grid-template-columns: 2.1rem 1fr; gap: 0.15rem 0.6rem; align-items: center; text-align: left;
  min-height: 3.2rem; padding: 0.45rem 0.6rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; background: rgba(9, 28, 52, 0.55); letter-spacing: 0.02em;
}
.crate[aria-selected="true"] { border-color: var(--cyan); background: rgba(20, 70, 130, 0.5); box-shadow: 0 0 0.7rem var(--glow); }
.crate svg { grid-row: span 2; width: 1.9rem; height: 1.9rem; color: var(--cyan); }
.crate b { font-size: 0.82rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.crate span { display: flex; flex-wrap: wrap; gap: 0.25rem; font-size: 0.65rem; color: var(--muted); }
.empty-note { margin: 0; padding: 0.6rem 0; font-size: 0.75rem; line-height: 1.5; color: var(--muted); }

/* \u2500\u2500 The manifests \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bay-main {
  position: fixed; z-index: 2;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  top: calc(calc(var(--top-h) + 0.6rem) + var(--mps-safe-top, 0px)); bottom: calc(calc(var(--dock-h) + 0.4rem) + var(--mps-safe-bottom, 0px));
  display: flex; flex-direction: column; gap: 0.7rem; padding: 0.9rem 1rem 1rem;
}
.main-head { display: flex; align-items: center; gap: 0.9rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.main-head .views { flex: 0 1 32rem; }
.main-head small { flex: 1; white-space: nowrap; text-align: right; color: var(--amber); font-size: 0.62rem; }
.view-body { flex: 1; min-height: 0; overflow: auto; display: grid; align-content: start; gap: 0.8rem; padding-right: 0.2rem; }
.orders-head { display: grid; grid-template-columns: 1fr auto; gap: 0.3rem 1rem; padding: 0.7rem 0.9rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(9, 28, 52, 0.45); }
.orders-head h3 { margin: 0; font-size: 1.1rem; font-weight: 500; }
.orders-head p { margin: 0; grid-column: 1 / -1; font-size: 0.78rem; color: var(--muted); }
.orders-head .route { grid-column: 1 / -1; display: flex; align-items: center; gap: 0.6rem; font-size: 0.85rem; }
.orders-head .route i { flex: 1; height: 1px; background: linear-gradient(90deg, var(--edge), var(--cyan), var(--edge)); }
.manifest-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 0.7rem; }
.mcard { display: grid; align-content: start; gap: 0.4rem; padding: 0.7rem 0.85rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(6, 20, 38, 0.7); }
.mcard[data-level="bad"] { border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 0.8rem rgba(255, 60, 60, 0.18); }
.mcard[data-level="warn"] { border-color: rgba(255, 182, 72, 0.6); box-shadow: 0 0 0.8rem rgba(255, 182, 72, 0.15); }
.mcard header { display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; }
.mcard header b { font-size: 0.9rem; font-weight: 600; }
.mcard header small { font-size: 0.6rem; font-family: ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: 0.04em; }
.lines { width: 100%; border-collapse: collapse; font-size: 0.8rem; font-variant-numeric: tabular-nums; }
.lines th { padding: 0.25rem 0.3rem; text-align: left; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.12em; color: var(--muted); border-bottom: 1px solid var(--edge-soft); }
.lines td { padding: 0.32rem 0.3rem; border-bottom: 1px solid rgba(70, 160, 240, 0.1); }
.lines th.n, .lines td.n { text-align: right; width: 4.5rem; }
.lines tr.diff td { color: var(--amber); background: rgba(255, 182, 72, 0.1); }
.lines tr.diff td:first-child { box-shadow: inset 3px 0 0 var(--amber); }
.lines tr.diff.bad td { color: #ff9ca6; background: rgba(255, 79, 79, 0.1); }
.lines tr.diff.bad td:first-child { box-shadow: inset 3px 0 0 var(--red); }
.lines td.none { color: var(--dim); }
.compare-summary { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; padding: 0.6rem 0.9rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; font-size: 0.85rem; }
.compare-summary[data-level="good"] { color: var(--green); border-color: rgba(79, 224, 141, 0.45); }
.compare-summary[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.crate-view { display: grid; gap: 0.8rem; }
.crate-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.crate-actions button { flex: 1 1 10rem; }
.side-by-side { display: grid; grid-template-columns: 3fr 2fr; align-items: start; gap: 0.7rem; }

/* \u2500\u2500 The delivery request \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* The request gives way before the log does: it scrolls on a short window, and the log keeps room for its heading and an entry. */
.request { width: 100%; flex: 0 1 auto; min-height: 0; overflow-y: auto; display: grid; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.receiver { display: grid; gap: 0.15rem; }
.receiver b { font-size: 1.05rem; font-weight: 500; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.25rem; }
.steps li { position: relative; padding-top: 1.1rem; text-align: center; font-size: 0.5rem; letter-spacing: 0.08em; color: var(--dim); }
.steps li::before { content: ''; position: absolute; top: 0.2rem; left: calc(50% - 0.35rem); width: 0.7rem; height: 0.7rem; border-radius: 50%; border: 1px solid var(--edge); background: rgba(9, 28, 52, 0.9); }
.steps li[data-done="true"] { color: var(--green); }
.steps li[data-done="true"]::before { background: var(--green); border-color: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.steps li[data-current="true"] { color: var(--cyan); }
.steps li[data-current="true"]::before { background: var(--cyan); border-color: var(--cyan); box-shadow: 0 0 0.6rem var(--cyan); }
.steps li[data-refused="true"] { color: #ff8f9b; }
.steps li[data-refused="true"]::before { background: var(--red); border-color: var(--red); box-shadow: 0 0 0.6rem var(--red); }
.answer { margin: 0; padding: 0.55rem 0.7rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; font-size: 0.75rem; line-height: 1.45; color: var(--cyan); max-height: 4.8rem; overflow: auto; }
.answer[data-level="good"] { color: var(--green); border-color: rgba(79, 224, 141, 0.45); }
.answer[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.55); }
.request-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
.request-actions #prepareBtn { grid-column: 1 / -1; }
/* Approved: the transporter is the next step, so it takes the top row and Prepare Again takes Transmit's place. */
.request-actions[data-approved="true"] #prepareBtn { grid-column: auto; order: 2; }
.request-actions[data-approved="true"] #cancelBtn { order: 3; }
.transporter-link {
  grid-column: 1 / -1; order: 1; display: flex; align-items: center; justify-content: center; min-height: 2.75rem; padding: 0.55rem 0.9rem;
  border: 1px solid rgba(79, 224, 141, 0.6); border-radius: 0.5rem; background: rgba(14, 70, 44, 0.6); box-shadow: 0 0 0.8rem rgba(79, 224, 141, 0.25);
  color: var(--green); font-size: 0.8rem; letter-spacing: 0.09em; text-align: center; text-decoration: none;
}
.transporter-link:hover { border-color: var(--green); box-shadow: 0 0 1rem rgba(79, 224, 141, 0.45); }
.log { flex: 1 0 8rem; min-height: 8rem; width: 100%; display: flex; flex-direction: column; gap: 0.5rem; padding: 0.9rem 1rem 1rem; }
.log-list { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 0.4rem; }
.log-list > * { flex: none; }
.log-entry { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 0.5rem; padding: 0.45rem 0.6rem; border: 1px solid rgba(255, 182, 72, 0.35); border-radius: 0.55rem; background: rgba(40, 26, 6, 0.35); font-size: 0.75rem; }
.log-entry b { font-weight: 600; color: var(--amber); }
.log-entry span { grid-column: 1; color: var(--muted); font-size: 0.68rem; }
.log-entry em { grid-column: 1; font-style: normal; color: var(--text); font-size: 0.7rem; }
.log-entry button { grid-row: 1 / span 3; grid-column: 2; align-self: center; min-height: 2rem; padding: 0 0.6rem; font-size: 0.65rem; }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.lfield { display: grid; gap: 0.3rem; }
.lfield input, .lfield select {
  min-height: 2.75rem; padding: 0 0.7rem; border: 1px solid var(--edge); border-radius: 0.5rem; background: rgba(9, 28, 52, 0.85);
  color: var(--text); font-size: 0.9rem; -webkit-user-select: text; user-select: text;
}
.place-list { display: grid; gap: 0.45rem; max-height: 16rem; overflow: auto; }
.place { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 0.6rem; text-align: left; padding: 0.55rem 0.8rem; }
.place[aria-pressed="true"] { border-color: var(--cyan); background: rgba(20, 70, 130, 0.55); box-shadow: 0 0 0.7rem var(--glow); }
.place b { font-size: 0.85rem; font-weight: 600; }
.place small { grid-column: 1; }
.place .chip { grid-row: 1 / span 2; grid-column: 2; align-self: center; }

.dock button[data-active="true"] .ring { border-color: var(--cyan); box-shadow: 0 0 1.1rem var(--glow); background: radial-gradient(circle, rgba(40, 110, 200, 0.7), rgba(4, 14, 28, 0.8)); }

@media (orientation: portrait) {
  .mps-console.cargo-bay { --left-w: 15rem; --right-w: 17rem; }
  .side-by-side { grid-template-columns: 1fr; }
}

/* The hold's size and troops; the transporter's critical damage (live 1.0.0-Beta10, Combat Beta9) */
.hold-capacity { border-top: 1px solid var(--edge-soft); padding-top: .3rem; }
.hold-capacity dd.bad { color: #ff8f9b; }
.troop-row { flex: none; margin: .3rem 0; padding: .3rem .5rem; border: 1px solid rgba(255, 182, 72, .5); border-radius: 4px; color: var(--amber); font-size: .78rem; font-weight: 600; letter-spacing: .04em; }
.troop-row[hidden] { display: none; }
.troop-row span { color: var(--muted); font-weight: 400; }
.crit-banner { flex: none; width: 100%; box-sizing: border-box; margin: .4rem 0; padding: .45rem .7rem; border: 1px solid var(--red); border-radius: 4px; background: rgba(255, 79, 79, .14); color: #ffb3b3; font-weight: 600; font-size: .8rem; letter-spacing: .05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
#demoControls .seg button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.45); }
.hold-demo { display: grid; grid-template-columns: 3fr 2fr; gap: 0.5rem; }
.hold-demo .seg button { font-size: 0.68rem; letter-spacing: 0.04em; padding-inline: 0.2rem; white-space: nowrap; }
`;var Ft=`<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">CARGO BAY</div>
    <div class="scan-caption" id="caption">CARGO BAY \xB7 MANIFESTS AND DELIVERY</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state" id="ordersBox" title="Cargo orders"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6Z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg><span id="ordersState">NO ORDERS</span></div>
    <div class="ship-state" id="approvalBox" title="Delivery request"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg><span id="approvalState">NO REQUEST</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: what is aboard -->
<div class="col left">
  <div id="criticalBanner" class="crit-banner" role="alert" hidden></div>
  <section class="panel hold" aria-label="Cargo aboard">
    <div class="thead"><h2>CARGO ABOARD</h2><small id="holdNote">\u2014</small></div>
    <dl class="rows hold-totals">
      <div><dt>CRATES</dt><dd id="crateCount">0</dd></div>
      <div><dt>MASS</dt><dd id="crateMass">0 KG</dd></div>
      <div><dt>INSPECTED</dt><dd id="inspectedCount">0 / 0</dd></div>
    </dl>
    <dl class="rows hold-totals hold-capacity">
      <div><dt>HOLD</dt><dd id="holdCapacity">\u2014</dd></div>
      <div><dt>ABOARD</dt><dd id="holdAboard">\u2014</dd></div>
      <div><dt>ROOM LEFT</dt><dd id="holdRoom">\u2014</dd></div>
      <div><dt>TROOPS</dt><dd id="holdTroops">\u2014</dd></div>
    </dl>
    <div id="troopRow" class="troop-row" hidden></div>
    <div class="list-head"><small>BY TYPE</small></div>
    <div id="typeList" class="type-list" role="list" aria-label="Crates aboard by type"></div>
    <div class="list-head"><small>CRATES</small><b id="crateListCount">0</b></div>
    <div id="crateList" class="crate-list" role="list" aria-label="Crates aboard"></div>
  </section>
</div>

<!-- Centre: the manifests -->
<main class="bay-main panel" aria-label="Manifests">
  <div class="main-head">
    <div class="seg views" role="tablist" aria-label="Manifest view">
      <button type="button" role="tab" data-view="expected">EXPECTED</button>
      <button type="button" role="tab" data-view="received">RECEIVED</button>
      <button type="button" role="tab" data-view="compare">COMPARE</button>
      <button type="button" role="tab" data-view="crate">CRATE</button>
    </div>
    <small id="viewNote"></small>
  </div>
  <div id="viewBody" class="view-body"></div>
</main>

<!-- Right: the delivery request and the discrepancy log -->
<div class="col right">
  <section class="panel request" aria-label="Delivery request">
    <div class="thead"><h2>DELIVERY REQUEST</h2><small id="requestNote">\u2014</small></div>
    <div class="receiver"><small>RECEIVER</small><b id="receiverName">\u2014</b></div>
    <ol class="steps" id="steps" aria-label="Request status">
      <li data-step="prepared">PREPARED</li>
      <li data-step="transmitted">TRANSMITTED</li>
      <li data-step="approved">APPROVED</li>
      <li data-step="delivered">DELIVERED</li>
    </ol>
    <dl class="rows">
      <div><dt>CRATES</dt><dd id="requestCrates">\u2014</dd></div>
      <div><dt>RECEIVED MANIFESTS</dt><dd id="requestReceived">\u2014</dd></div>
      <div><dt>INVENTORIED</dt><dd id="requestInventory">\u2014</dd></div>
      <div><dt>DISCREPANCIES LOGGED</dt><dd id="requestLog">\u2014</dd></div>
    </dl>
    <p id="answer" class="answer" role="status" aria-live="polite" hidden></p>
    <div class="request-actions" id="requestActions">
      <button type="button" id="prepareBtn" class="primary">PREPARE REQUEST</button>
      <button type="button" id="transmitBtn">TRANSMIT</button>
      <button type="button" id="cancelBtn" class="danger">CANCEL</button>
      <button type="button" id="transporterLink" class="transporter-link" hidden>SEND THE CARGO BY TRANSPORTER \u203A</button>
    </div>
  </section>
  <section class="panel log" aria-label="Discrepancy log">
    <div class="thead"><h2>DISCREPANCY LOG</h2><small id="logCount">0</small></div>
    <div id="logList" class="log-list" role="list" aria-label="Logged discrepancies"></div>
  </section>
</div>

<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Cargo bay functions">
  <button type="button" data-dock-view="expected"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6Z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg></span>EXPECTED</button>
  <button type="button" data-dock-view="received"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg></span>RECEIVED</button>
  <button type="button" data-dock-view="compare" id="compareBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h6v14H4zM14 5h6v14h-6z"/><path d="M10 12h4"/></svg></span>COMPARE</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="inspectBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 6 6"/></svg></span>INSPECT CRATE</button>
  <button type="button" id="logBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17v.5"/></svg></span>LOG DISCREPANCY</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="dockPrepare"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="M8 9l2 2 4-4M8 15h8"/></svg></span>PREPARE REQUEST</button>
  <button type="button" id="dockTransmit"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h3M17 12h3M12 4v3M12 17v3"/><circle cx="12" cy="12" r="3"/><path d="M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4"/></svg></span>TRANSMIT</button>
</nav>

<!-- Log a discrepancy of the crew's own -->
<dialog id="logDialog" class="modal" aria-labelledby="logTitle">
  <div class="mhead"><h2 id="logTitle">LOG DISCREPANCY</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <form id="logForm" class="msection" method="dialog">
    <label class="lfield"><small>CRATE</small><select id="logCrate" required></select></label>
    <label class="lfield"><small>ITEM</small><input id="logItem" list="logItems" required autocomplete="off"><datalist id="logItems"></datalist></label>
    <div class="mrow">
      <label class="lfield"><small>MANIFEST STATES</small><input id="logStated" type="number" min="0" step="1" inputmode="numeric"></label>
      <label class="lfield"><small>COUNTED</small><input id="logActual" type="number" min="0" step="1" inputmode="numeric" required></label>
    </div>
    <label class="lfield"><small>NOTE</small><input id="logNote" maxlength="240" autocomplete="off" placeholder="What the crew found"></label>
    <p class="mnote" id="logError" data-error></p>
    <div class="mrow"><button type="button" data-close>CANCEL</button><button type="submit" class="primary" id="logSave">LOG</button></div>
  </form>
</dialog>

<!-- Prepare the delivery request: who receives the cargo -->
<dialog id="prepareDialog" class="modal" aria-labelledby="prepareTitle">
  <div class="mhead"><h2 id="prepareTitle">PREPARE DELIVERY REQUEST</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="msection">
    <h3>RECEIVER</h3>
    <div id="receiverList" class="place-list" role="list" aria-label="Receivers"></div>
  </div>
  <div class="msection">
    <h3>THE REQUEST CARRIES</h3>
    <dl class="rows" id="prepareSummary"></dl>
    <p class="mnote">The receiver reviews the manifests received with the crates, your inventory and the discrepancies you logged. It approves only cargo that is aboard, consigned to it, inventoried, and whose discrepancies are logged \u2014 within 100,000 km.</p>
  </div>
  <div class="mrow"><button type="button" data-close>CANCEL</button><button type="button" class="primary" id="prepareSave">PREPARE</button></div>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Cargo orders, the communications array, the ship's position, the hold and troops, more cargo and reset</span></button>
    <a href="../Transporter/index.html"><b>Transporter Control</b><span>Beam cargo aboard, or to its receiver once approved</span></a>
    <a href="../Communications/index.html"><b>Communications</b><span>Hail your organization for a mission; delivery answers arrive here too</span></a>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>ORDERS, SHIP AND HOLD</h3>
        <label class="switch"><input type="checkbox" id="ordersActive"><span></span>Cargo orders active (Atlas Bulk Transport)</label>
        <label class="switch"><input type="checkbox" id="commsPowered"><span></span>Communications array powered</label>
        <label class="switch"><input type="checkbox" id="shipFar"><span></span>Ship far from Earth (every receiver out of reach)</label>
        <div class="hold-demo"><div class="seg" role="group" aria-label="Hold size" title="The hull's cargo hold (no limit when not set)"><button type="button" data-hold="6000">6,000 KG</button><button type="button" data-hold="12000">12,000 KG</button><button type="button" data-hold="0">NO LIMIT</button></div><div class="seg" role="group" aria-label="Troops aboard" title="Soldiers in the hold, 100 kg each with kit, no manifest"><button type="button" data-troops="0">NO TROOPS</button><button type="button" data-troops="20">20</button><button type="button" data-troops="60">60</button></div></div>
      </div>
      <div class="msection">
        <h3>CARGO</h3>
        <div class="mrow"><button type="button" id="addCrate">BEAM ANOTHER CRATE ABOARD</button></div>
        <p class="mnote">A crate that is not on the orders, brought aboard with its own manifest. Some crates hold a little more or less than their manifest says.</p>
      </div>
      <div class="msection">
        <h3>DEMO</h3>
        <div class="mrow"><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
        <p class="mnote">Reset puts the original four crates back aboard, restores the orders and clears inspections, the log and the request.</p>
      </div>
    </div>
  </div>
</dialog>`;var jt=[`Shared/console-ui.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`CargoBay/cargobay.js`];function Ht(q){var ge=q.globals.window;q.globals.self;q.globals.globalThis;q.globals.top;q.globals.parent;var c=q.globals.document,Be=q.globals.location;q.globals.history;var Te=q.globals.localStorage,Pe=q.globals.sessionStorage,xe=q.globals.setTimeout,_e=q.globals.setInterval,Le=q.globals.clearTimeout;q.globals.clearInterval;q.globals.requestAnimationFrame;q.globals.cancelAnimationFrame;var ke=q.globals.addEventListener;q.globals.removeEventListener;q.globals.dispatchEvent;q.globals.open;q.globals.Audio;q.globals.AudioContext;q.globals.webkitAudioContext;q.globals.fetch;q.globals.performance;var ze=q.globals.Date;q.globals.MPS_CLOCK;var Fe=q.globals.MPS_STATIONS,je=q.globals.MPS_DISPLAY;q.globals.module;q.globals.exports;q.globals.define;var pe,Oe,$e,De,Me,fe,Ne;q.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var pe=(function(){"use strict";let r=t=>c.getElementById(t),C=(t,i,p)=>Math.min(p,Math.max(i,t)),_=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function E(){D(),_e(D,1e3)}let Q=null;function re(t){let i=r(`notice`);i.textContent!==t&&(i.textContent=t),i.classList.add(`show`),Le(Q),Q=xe(()=>i.classList.remove(`show`),4500)}let W=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,te={LY:W,BKM:1e9,MKM:1e6,KM:1};function y(t){return t>=W*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function z(t){let i=y(t),p=t/te[i];return(p>=100?p.toLocaleString(void 0,{maximumFractionDigits:0}):p.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function U(t){let i=y(t),p=t/te[i],v={LY:p===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return p.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+v}let F=t=>NavWorld.courseLabel(t),J=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function X(t,i){let{min:p,max:v,step:h}=i,u=i.value,O=Infinity,M=-Infinity,j=!1,B=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=f=>t.querySelector(`.vs-`+f),A=f=>v===p?0:(f-p)/(v-p);function s(f){let K=h?Math.round((f-p)/h)*h+p:f;return C(+K.toFixed(6),Math.max(p,M),Math.min(v,O))}function l(){let f=A(u)*100;d(`thumb`).style.bottom=f+`%`,d(`fill`).style.height=f+`%`,d(`limit`).hidden=!(O<v),O<v&&(d(`limit`).style.height=(1-A(O))*100+`%`),d(`floor`).hidden=!(M>p),M>p&&(d(`floor`).style.height=A(M)*100+`%`),d(`value`).textContent=i.label?i.label(u):``,t.setAttribute(`aria-valuemin`,p),t.setAttribute(`aria-valuemax`,v),t.setAttribute(`aria-valuenow`,+u.toFixed(4)),t.setAttribute(`aria-valuetext`,i.format?i.format(u):String(u)),t.setAttribute(`aria-disabled`,String(j)),t.tabIndex=j?-1:0,t.querySelectorAll(`.vs-tick`).forEach(K=>K.classList.toggle(`current`,Math.abs(+K.dataset.value-u)<1e-6))}function w(f,K){if(f=s(f),f===u)return l();u=f,l(),K&&i.onInput?.(u)}function $(f){let K=d(`body`).getBoundingClientRect();w(p+C(1-(f.clientY-K.top)/K.height,0,1)*(v-p),!0)}t.addEventListener(`pointerdown`,f=>{j||(f.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(f.pointerId),B=!0,$(f))}),t.addEventListener(`pointermove`,f=>B&&$(f));for(let f of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(f,()=>B=!1);t.addEventListener(`keydown`,f=>{if(j)return;let K=i.keyStep||h,ne={ArrowUp:K,ArrowRight:K,ArrowDown:-K,ArrowLeft:-K,PageUp:K*5,PageDown:-K*5};if(f.key in ne)w(u+ne[f.key],!0);else if(f.key===`Home`)w(p,!0);else if(f.key===`End`)w(v,!0);else return;f.preventDefault()});function ee(f){d(`scale`).replaceChildren(...f.map(K=>{let ne=c.createElement(`div`);return ne.className=`vs-tick`+(K.label?` major`:``),ne.style.bottom=A(K.value)*100+`%`,ne.dataset.value=K.value,K.label&&ne.append(Object.assign(c.createElement(`b`),{textContent:K.label})),ne})),l()}return l(),{get value(){return u},set:f=>w(f,!1),setRange(f,K){p=f,v=K,u=s(u),l()},setLimit(f){f!==O&&(O=f,u=s(u),l())},setFloor(f){f!==M&&(M=f,u=s(u),l())},setDisabled(f){f!==j&&(j=f,l())},setTicks:ee}}function R(t,i){let p=String(i.value??``),v=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let h=t.querySelector(`[data-entry]`),u=t.querySelector(`.keypad-error`),O=()=>h.textContent=p||`0`;function M(d){u.textContent=``,d===`CLR`?p=``:d===`⌫`?p=v?``:p.slice(0,-1):d===`±`?i.signed&&(p=p.startsWith(`-`)?p.slice(1):`-`+p):(v&&(p=p.startsWith(`-`)&&i.signed?`-`:``),d===`.`?!p.includes(`.`)&&(i.decimals??3)>0&&(p+=p.replace(`-`,``)?`.`:`0.`):p.replace(/[-.]/g,``).length<10&&(!p.includes(`.`)||p.split(`.`)[1].length<(i.decimals??3))&&(p+=d)),v=!1,O()}let j=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...j.map(d=>{if(!d)return c.createElement(`span`);let A=Object.assign(c.createElement(`button`),{type:`button`,textContent:d});return A.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),A.onclick=()=>M(d),d===`⌫`&&(A.style.gridColumn=`span 2`),A}));function B(){let d=Number(p),A=p===``||p===`-`||!Number.isFinite(d)?`Enter a number.`:i.validate?.(d);if(A)return u.textContent=A;i.onSave(d)}t.querySelector(`[data-save]`).onclick=B,t.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))M(d.key);else if(d.key===`Backspace`)M(`⌫`);else if(d.key===`-`&&i.signed)M(`±`);else if(d.key===`Enter`)B();else return;d.preventDefault()},O(),t.querySelector(`[data-save]`).focus()}function V(t,i,p={}){t.setAttribute(`inputmode`,`none`);let v=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});v.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let h=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],u=v.querySelector(`.search-status`),O=()=>u.textContent=p.status?p.status():``;function M(l){let w=t.selectionStart??t.value.length,$=t.selectionEnd??t.value.length;t.setRangeText(l,w,$,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function j(){let l=t.selectionStart??t.value.length,w=t.selectionEnd??t.value.length;l===w&&l>0?t.setRangeText(``,l-1,w,`end`):l!==w&&t.setRangeText(``,l,w,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function B(l){if(l===`DONE`)return A();l===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):l===`⌫`?j():M(l===`SPACE`?` `:p.upper?l:l.toLowerCase())}v.querySelector(`.search-rows`).replaceChildren(...h.map(l=>{let w=Object.assign(c.createElement(`div`),{className:`search-row`});return w.replaceChildren(...[...l].map($=>{let ee=Object.assign(c.createElement(`button`),{type:`button`,textContent:$===`SPACE`?``:$});return ee.dataset.key=$,ee.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[$]||$),$===`DONE`&&(ee.className=`primary`),ee.addEventListener(`pointerdown`,f=>f.preventDefault()),ee.addEventListener(`mousedown`,f=>f.preventDefault()),ee.onclick=()=>B($),ee})),w})),i.after(v);function d(){!v.hidden||p.enabled&&!p.enabled()||(i.hidden=!0,v.hidden=!1,O())}function A(){v.hidden=!0,i.hidden=!1,t.blur(),p.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(O)),t.addEventListener(`keydown`,l=>{l.key===`Enter`&&(l.preventDefault(),A())}),{show:d,hide:A,reset:()=>{v.hidden=!0,i.hidden=!1},element:v}}function Y(t){let i=r(t);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function Z(){c.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>Y(t.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,i=>{i.target===t&&t.close()}))}function le(t,i,{onChange:p}={}){let v=Object.fromEntries(Object.entries(i).map(([B,d])=>[B,d.value])),h=t.querySelector(`.fields-view`),u=c.createElement(`div`);u.hidden=!0,h.after(u);let O=h.querySelector(`[data-error]`);function M(){u.hidden=!0,h.hidden=!1}function j(){for(let[B,d]of Object.entries(i))t.querySelector(`[data-field="${B}"] [data-value]`).textContent=d.format(v[B])}for(let[B,d]of Object.entries(i))t.querySelector(`[data-field="${B}"] [data-edit]`).onclick=()=>{O.textContent=``,h.hidden=!0,u.hidden=!1,R(u,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:v[B],onSave(A){v[B]=A,M(),j(),p?.(B,A)},onCancel:M}))};return t.addEventListener(`cancel`,B=>{u.hidden||(B.preventDefault(),M())}),t.addEventListener(`close`,M),j(),{values:v,paint:j,error:B=>O&&(O.textContent=B),closePad:M}}function k(t,i,p,v){let h=p,u=()=>t.querySelectorAll(`[${i}]`).forEach(O=>O.classList.toggle(`active`,O.getAttribute(i)===h));return t.querySelectorAll(`[${i}]`).forEach(O=>O.onclick=()=>{h=O.getAttribute(i),u(),v?.(h)}),u(),{get value(){return h}}}let se=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,m$1=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function L(t,i,p,v){let h=c.createElement(`canvas`);h.width=t*p,h.height=i*p;let u=h.getContext(`2d`);u.scale(p,p);let O=7,M=()=>((O=O*16807%2147483647)-1)/2147483646,j=u.createRadialGradient(t/2,i/2,0,t/2,i/2,Math.hypot(t,i)/2);j.addColorStop(0,`#061428`),j.addColorStop(1,`#01050c`),u.fillStyle=j,u.fillRect(0,0,t,i);for(let[A,s,l,w]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let $=u.createRadialGradient(A*t,s*i,0,A*t,s*i,l*Math.max(t,i));$.addColorStop(0,w),$.addColorStop(1,`rgba(0, 0, 0, 0)`),u.fillStyle=$,u.fillRect(0,0,t,i)}let B=Math.round(t*i/(v*v*5)),d=v/16;for(let A=0;A<B;A++){let s=M();u.fillStyle=`rgba(${200+M()*55}, ${210+M()*45}, 255, ${.15+s*s*.7})`,u.beginPath(),u.arc(M()*t,M()*i,(.3+s**3*1.2)*d,0,Math.PI*2),u.fill()}return h}function G(t){let i=10**Math.floor(Math.log10(t)),p=t/i;return(p<=1?1:p<=2?2:p<=2.5?2.5:p<=5?5:10)*i}function S(t,i,p,v){if(![...t,...i].every(Number.isFinite))return null;let h=i[0]-t[0],u=i[1]-t[1],O=0,M=1,j=[-h,h,-u,u],B=[t[0],p-t[0],t[1],v-t[1]];for(let d=0;d<4;d++){if(j[d]===0){if(B[d]<0)return null;continue}let A=B[d]/j[d];if(j[d]<0?O=Math.max(O,A):M=Math.min(M,A),O>M)return null}return[t[0]+O*h,t[1]+O*u,t[0]+M*h,t[1]+M*u]}function T(t,i,{width:p,height:v,rem:h,avoid:u=[],keepClear:O=null}){let M=(d,A=400)=>`${A} ${d*h}px system-ui, -apple-system, "Segoe UI", sans-serif`,j=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let A=d.getBoundingClientRect();return{x:A.left,y:A.top,w:A.width,h:A.height}});for(let d of i)j.push({x:d.x-h*.45,y:d.y-h*.45,w:h*.9,h:h*.9});let B=h*1.05;i.sort((d,A)=>A.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of i){t.font=M(.84,500);let A=t.measureText(d.name).width;t.font=M(.76);let s=d.detail?t.measureText(d.detail).width:0,l=Math.max(A,s),w=d.detail?B*2:B,$=d.radius+h*.55,f=[[d.x+$,d.y-B*.75],[d.x-$-l,d.y-B*.75],[d.x-l/2,d.y-$-w],[d.x-l/2,d.y+$]].find(([me,P])=>me<h*.3||P<h*.3||me+l>p-h*.3||P+w>v-h*.3||u.some(N=>me<N.x+N.w&&me+l>N.x&&P<N.y+N.h&&P+w>N.y)||O&&!d.insideHub&&Math.hypot(C(O.cx,me,me+l)-O.cx,C(O.cy,P,P+w)-O.cy)<O.r?!1:!j.some(N=>me<N.x+N.w+h*.3&&me+l+h*.3>N.x&&P<N.y+N.h+h*.2&&P+w+h*.2>N.y));if(!f)continue;let[K,ne]=f,Ae={x:K,y:ne,w:l,h:w};j.push(Ae),d.contact&&(d.contact.labelBox=Ae),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=h*.35,t.font=M(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,K,ne+B*.8),d.detail&&(t.font=M(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,K,ne+B*1.82)),t.restore()}}function H(){c.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function D(){let t=new ze,i=p=>String(p).padStart(2,`0`);r(`stardate`).textContent=`${t.getFullYear()+500}.${i(t.getMonth()+1)}.${i(t.getDate())}`,r(`clock`).textContent=`${i(t.getHours())}:${i(t.getMinutes())}:${i(t.getSeconds())}`}return{$:r,clamp:C,rem:_,say:re,units:te,unitFor:y,formatDistance:z,distanceWords:U,courseLabel:F,turnLabel:J,verticalSlider:X,keypad:R,searchKeyboard:V,openDialog:Y,wireDialogs:Z,fieldForm:le,segmented:k,angleFormat:se,numberFormat:m$1,buildStarfield:L,niceStep:G,clipSegment:S,placeLabels:T,guardTouch:H,paintClock:D,startClock:E}})();q.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Oe=(function(){"use strict";let r=`xmps-demo-habitability`;function C(){try{let z=JSON.parse(Te.getItem(r)||`null`);return z&&typeof z.habitable==`boolean`?z:{habitable:!0}}catch{return{habitable:!0}}}function _(z,U=``){let F=C();if(!(F.habitable===z&&(z||F.cause===U))){try{Te.setItem(r,JSON.stringify({habitable:z,cause:U,at:ze.now()}))}catch{}W()}}let E=null,Q=null;function re(){let z=c.createElement(`style`);z.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(z),E=c.createElement(`div`),E.className=`non-habitable`,E.id=`nonHabitable`,E.setAttribute(`role`,`alertdialog`),E.setAttribute(`aria-modal`,`true`),E.setAttribute(`aria-labelledby`,`nonHabitableTitle`),E.hidden=!0,E.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(E)}function W(){if(!E)return;let z=C();if(E.hidden=z.habitable,E.querySelector(`#nonHabitableCause`).textContent=z.cause?z.cause.toUpperCase():``,E.querySelectorAll(`button, a`).forEach(U=>U.remove()),Q){let U=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});U.onclick=Q,E.append(U)}else E.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));z.habitable||c.querySelectorAll(`dialog[open]`).forEach(U=>U.close())}let te=!1;function y({onRestart:z}={}){Q=z||Q,E||re(),te||(te=!0,ke(`storage`,U=>{(U.key===r||U.key===null)&&W()})),W()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?y():ke(`DOMContentLoaded`,()=>y())),{KEY:r,read:C,report:_,watch:y}})();q.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var $e=(function(){"use strict";let r=typeof Fe<`u`&&Fe||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],C=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,_=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,E=null,Q=r[0].key;function re(){let F=r.flatMap(J=>J.consoles.map(X=>X[0]));return Be.pathname.split(`/`).find(J=>F.includes(J))||``}function W(F,J={},X=``){let R=Object.assign(c.createElement(F),J);return X&&(R.innerHTML=X),R}function te(){let F=r.find(R=>R.key===Q),J=re();E.querySelector(`h2`).textContent=F.name.toUpperCase(),E.querySelectorAll(`.qs-tabs button`).forEach(R=>R.setAttribute(`aria-selected`,String(R.dataset.division===Q))),E.querySelector(`.qs-list`).replaceChildren(...F.consoles.map(([R,V,Y])=>{let Z=R===J?W(`div`,{className:`qs-here`},`<b>${V} <em>YOU ARE HERE</em></b><span>${Y}</span>`):W(`a`,{href:`../${R}/index.html`},`<b>${V}</b><span>${Y}</span>`);return Z.setAttribute(`role`,`listitem`),Z.dataset.console=R,R===J&&Z.setAttribute(`aria-current`,`page`),Z}))}function y(){E=W(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),E.setAttribute(`aria-labelledby`,`quickSwitchTitle`),E.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${_}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${r.map(F=>`<button type="button" role="tab" data-division="${F.key}">${F.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,E.querySelector(`.mhead button`).addEventListener(`click`,()=>E.close()),E.querySelectorAll(`.qs-tabs button`).forEach(F=>F.addEventListener(`click`,()=>{Q=F.dataset.division,te()})),E.addEventListener(`click`,F=>{F.target===E&&E.close()}),c.body.appendChild(E)}function z(F){Q=F,te(),c.getElementById(`menuDialog`)?.close(),E.open||E.showModal()}function U(){let F=c.getElementById(`menuMain`);if(!F||F.querySelector(`.qs-menu`))return;c.head.appendChild(W(`style`,{textContent:C}));let J=re(),X=W(`div`,{className:`qs-menu`});X.setAttribute(`role`,`group`),X.setAttribute(`aria-labelledby`,`quickSwitchHeading`),X.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let R of r){let V=W(`button`,{type:`button`},`<b>${R.name}</b><span>${R.consoles.length} consoles</span>`);V.dataset.division=R.key,V.setAttribute(`aria-haspopup`,`dialog`),R.consoles.some(Y=>Y[0]===J)&&V.classList.add(`qs-current`),V.addEventListener(`click`,()=>z(R.key)),X.querySelector(`.qs-divisions`).appendChild(V)}F.prepend(X),y()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,U):U(),{divisions:r,open:z}})();q.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var De=(function(){"use strict";let r=`fullscreenToggle`,C=`fullscreenNotice`,E={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},Q=`
#${C} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${C}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,re=c.documentElement,W=!1,te=0,y=()=>c.fullscreenElement||c.webkitFullscreenElement||null,z=()=>y()!==null,U=()=>(typeof re.requestFullscreen==`function`||typeof re.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),F=()=>re.requestFullscreen?re.requestFullscreen({navigationUI:`hide`}):re.webkitRequestFullscreen(),J=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),X=(S,T)=>{S&&typeof S.catch==`function`&&S.catch(T)};function R(S,T={},H=``){let D=Object.assign(c.createElement(S),T);return H&&(D.innerHTML=H),D}function V(S,T=`info`){let H=c.getElementById(C);H||(H=R(`div`,{id:C}),c.body.appendChild(H)),H.setAttribute(`role`,T===`error`?`alert`:`status`),H.dataset.kind=T,H.textContent=S,H.hidden=!1,Le(te),te=xe(()=>{H.hidden=!0},7e3)}function Y(){W&&(W=!1,V(E.refused,`error`))}function Z(){let S=c.getElementById(`menuDialog`);S?.open&&S.close()}function le(){if(Z(),!U()){V(E.unsupported,`error`);return}W=!0;try{X(F(),Y)}catch{Y()}}function k(){Z();try{X(J(),()=>{})}catch{}}function se(){let S=c.getElementById(r);if(!S)return;let[T,H]=z()?E.exit:E.enter;S.querySelector(`b`).textContent=T,S.querySelector(`span`).textContent=H}function m(){z()&&W&&V(E.on),W=!1,se()}function L(){let S=c.getElementById(`menuMain`);if(!S||c.getElementById(r))return;c.head.appendChild(R(`style`,{textContent:Q}));let T=R(`button`,{type:`button`,id:r},`<b></b><span></span>`);T.addEventListener(`click`,()=>z()?k():le());let H=S.querySelector(`:scope > .qs-menu`);H?H.after(T):S.prepend(T),se(),c.addEventListener(`fullscreenchange`,m),c.addEventListener(`webkitfullscreenchange`,m),c.addEventListener(`fullscreenerror`,Y),c.addEventListener(`webkitfullscreenerror`,Y)}return typeof je<`u`&&je.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,L):L()),{isFullscreen:z,supported:U}})();q.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Me=(function(){"use strict";let r=`mps-app-mode`,C=`mpsBackToStations`,E=new URL(`../`,Be.href),Q=new URL(`app/`,E).href,re=new Set([E.href,new URL(`index.html`,E).href]),W=m=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${m})`).matches;function te(){return W(`standalone`)||navigator.standalone===!0?!0:W(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function y(){try{return Pe.getItem(r)===`1`}catch{return!1}}function z(){try{Pe.setItem(r,`1`)}catch{}}let U=m=>m.startsWith(E.href);function F(m){if(!m.href||m.id===C)return!1;let L=m.href.split(`#`)[0];return re.has(L)?(m.href=Q,m.removeAttribute(`target`),!0):m.target===`_blank`&&U(m.href)?(m.removeAttribute(`target`),!0):!1}let J=`
#${C} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${C}:hover, #${C}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${C} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function X(){let m=c.createElement(`a`);return m.id=C,m.href=Q,m.setAttribute(`aria-label`,`Back to stations`),m.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,m}function R(m){if(m.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...m.childNodes].some(S=>S.nodeType===Node.TEXT_NODE&&S.textContent.trim()))return!0;let L=getComputedStyle(m);return(S=>S&&S!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(S))(L.backgroundColor)||L.backgroundImage!==`none`||parseFloat(L.borderTopWidth)>0||parseFloat(L.borderLeftWidth)>0}function V(m,L,G,S){if(m.left<S.left||m.top<S.top||m.right>ge.innerWidth-S.right||m.bottom>ge.innerHeight-S.bottom)return!0;let T=[m.left+2,(m.left+m.right)/2,m.right-2],H=[m.top+2,(m.top+m.bottom)/2,m.bottom-2];for(let D of T)for(let t of H)for(let i of c.elementsFromPoint(D,t)){if(i===L||L.contains(i)||G&&i.contains(G))continue;if(i===c.documentElement||i===c.body)break;let p=i.getBoundingClientRect();if(!(p.width>=ge.innerWidth*.6||p.height>=ge.innerHeight*.6)&&R(i))return!0}return!1}function Y(m){let L=[m,...m.querySelectorAll(`*`)].filter(D=>D!==m||D.childElementCount===0).filter(D=>D.matches(`img, svg, canvas`)||[...D.childNodes].some(t=>t.nodeType===Node.TEXT_NODE&&t.textContent.trim())).map(D=>D.getBoundingClientRect()).filter(D=>D.width&&D.height);if(!L.length)return m.getBoundingClientRect();let G=Math.min(...L.map(D=>D.left)),S=Math.max(...L.map(D=>D.right)),T=Math.min(...L.map(D=>D.top)),H=Math.max(...L.map(D=>D.bottom));return{left:G,right:S,top:T,bottom:H,width:S-G,height:H-T}}function Z(){let m=c.createElement(`div`);m.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,c.body.appendChild(m);let L=getComputedStyle(m),G={top:parseFloat(L.paddingTop)||0,right:parseFloat(L.paddingRight)||0,bottom:parseFloat(L.paddingBottom)||0,left:parseFloat(L.paddingLeft)||0};return m.remove(),G}function le(m){let L=m.offsetWidth,G=m.offsetHeight,S=c.querySelector(`.brand`),T=Z(),H=[];if(S){let t=Y(S),i=Math.max(T.top+8,t.top+(t.height-G)/2);H.push({left:t.right+8,top:i},{left:t.left-8-L,top:i})}H.push({left:T.left+8,top:ge.innerHeight-T.bottom-G-8},{left:T.left+8,top:T.top+8});for(let t of H){let i={left:t.left,top:t.top,right:t.left+L,bottom:t.top+G};if(m.style.left=`${t.left}px`,m.style.top=`${t.top}px`,!V(i,m,S,T))return t}let D=H[H.length-2];return m.style.left=`${D.left}px`,m.style.top=`${D.top}px`,D}function k(){z(),c.querySelectorAll(`a[href]`).forEach(F),c.addEventListener(`click`,G=>{let S=G.target instanceof Element?G.target.closest(`a[href]`):null;S&&F(S)},!0);let m=c.createElement(`style`);m.textContent=J,c.head.appendChild(m);let L=X();c.body.appendChild(L),le(L),ke(`load`,()=>le(L)),xe(()=>le(L),600),ke(`resize`,()=>le(L)),ke(`orientationchange`,()=>xe(()=>le(L),200))}let se=te()||y();return se&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,k):k()),{active:se,picker:Q}})();q.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var fe=(function(){"use strict";let r={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},C=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],_=1e4,E=`shipsim.demo.combat`,Q={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},re=()=>({critical:{},places:Object.fromEntries(Object.entries(Q).filter(([,s])=>s).map(([s])=>[s,{raised:!0,strength:_}]))}),W=[],te=C.map(s=>s.key),y=z();function z(){try{let s=JSON.parse(Te.getItem(E)||`null`);if(s&&typeof s==`object`)return{critical:s.critical||{},places:s.places||{}}}catch{}return re()}function U(){try{Te.setItem(E,JSON.stringify(y))}catch{}F()}function F(){for(let s of W)try{s(y)}catch(l){console.error(l)}j()}ge.addEventListener(`storage`,s=>{s.key===E&&(y=z(),F())});let J=s=>r[s]??s,X=s=>C.find(l=>l.key===s),R=s=>(y.critical[s]||[]).filter(l=>X(s)?.effects.includes(l)),V=(s,l)=>R(s).includes(l),Y=s=>{let l=R(s);return l.length?`CRITICAL: ${l.map(J).join(`; `)}`:``},Z=s=>s.filter(l=>R(l).length).map(l=>`CRITICAL \xB7 ${X(l).name}: ${R(l).map(J).join(`; `)}`);function le(s,l){let w=(l||[]).filter($=>X(s)?.effects.includes($));w.length?y.critical[s]=w:delete y.critical[s],U()}function k(s,l){let w=R(s);le(s,w.includes(l)?w.filter($=>$!==l):[...w,l])}function se(){y.critical={},U()}function m$2(s,l=3){let w=y.places[s];return!w||!w.raised&&w.strength>=_?null:{name:s,raised:!!w.raised,strength:w.strength,maxStrength:_,radiusKm:l}}let L=s=>{let l=`${Math.round(s.maxStrength>0?s.strength/s.maxStrength*100:0)}%`;return s.raised&&s.strength>0?`SHIELD UP ${l}`:s.raised?`SHIELD DRAINED`:`SHIELD DOWN ${l}`},G=s=>{let l=m$2(s);return!!l&&l.raised&&l.strength>0};function S(s,l,w=_){y.places[s]={raised:!!l,strength:Math.max(0,Math.min(_,w))},U()}function T(s,l=!1){s in Q||(Q[s]=!!l,l&&!(s in y.places)?(y.places[s]={raised:!0,strength:_},U()):j())}function H(){y=re(),U()}function D(s){return W.push(s),()=>W.splice(W.indexOf(s),1)}function t(s){te=s.filter(X),j()}let i=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,p=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,h=``;function u(s,l={},w=``){let $=Object.assign(c.createElement(s),l);return w&&($.innerHTML=w),$}function O(s){let l=u(`div`,{className:`dc-comp`+(R(s.key).length?` dc-hit`:``)});l.dataset.component=s.key,l.appendChild(u(`b`,{textContent:s.name.toUpperCase()}));let w=u(`div`,{className:`dc-effects`});for(let $ of s.effects){let ee=u(`button`,{type:`button`,textContent:J($)});ee.dataset.effect=$,ee.setAttribute(`aria-pressed`,String(V(s.key,$))),ee.addEventListener(`click`,()=>k(s.key,$)),w.appendChild(ee)}return l.appendChild(w),l}function M(s){let l$1=y.places[s]||{raised:!1,strength:_},w=u(`div`,{className:`dc-comp`});w.dataset.place=s,w.appendChild(u(`b`,{textContent:`${s.toUpperCase()} \xB7 ${L(m(l({},l$1),{maxStrength:_}))}`}));let $=u(`div`,{className:`dc-effects`});for(let[ee,f,K]of[[`Raise`,!0,_],[`Drain`,!0,0],[`Lower`,!1,_]]){let ne=u(`button`,{type:`button`,textContent:ee});ne.dataset.shield=ee.toLowerCase(),ne.setAttribute(`aria-pressed`,String(!!l$1.raised===f&&l$1.strength===K)),ne.addEventListener(`click`,()=>S(s,f,K)),$.appendChild(ne)}return w.appendChild($),w}function j(){if(!v)return;let s=JSON.stringify([y,te,Object.keys(Q)]);if(s===h)return;h=s;let l=v.querySelector(`.dc-list`),w=C.filter(f=>te.includes(f.key)),$=C.filter(f=>!te.includes(f.key)),ee=[...new Set([...Object.keys(Q),...Object.keys(y.places)])];l.replaceChildren(...w.map(O),...$.length?[u(`h3`,{textContent:w.length?`OTHER COMPONENTS`:`COMPONENTS`}),...$.map(O)]:[],u(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...ee.map(M))}function B(){j(),c.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function d(){let s=c.getElementById(`menuMain`);if(!s||s.querySelector(`#openCritical`))return;c.head.appendChild(u(`style`,{textContent:i})),v=u(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),v.setAttribute(`aria-labelledby`,`criticalTitle`),v.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${p}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelector(`#criticalClear`).addEventListener(`click`,se),v.querySelector(`#criticalReset`).addEventListener(`click`,()=>{y.places=re().places,U()}),v.addEventListener(`click`,$=>{$.target===v&&v.close()}),c.body.appendChild(v);let l=u(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);l.setAttribute(`aria-haspopup`,`dialog`),l.addEventListener(`click`,B);let w=s.querySelector(`.qs-menu`);w?w.after(l):s.prepend(l)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,d):d();let A={EFFECTS:r,COMPONENTS:C,PLACE_MAX:_,text:J,component:X,critical:R,has:V,banner:Y,lines:Z,set:le,toggle:k,clearCritical:se,placeShield:m$2,placeShieldText:L,shielded:G,setPlaceShield:S,registerPlace:T,reset:H,onChange:D,page:t,open:B};return ge.DemoCombat=A,A})();ge.DemoCombat!==void 0&&(fe=ge.DemoCombat),q.script(`CargoBay/cargobay.js`,{src:`cargobay.js?v=20261109`});var Ne=(function(){"use strict";let{$:r,say:C}=pe,_=`Merlin`,E=1e5,Q=2.5,re=3,W={prepared:[`REQUEST PREPARED`,`info`],transmitted:[`AWAITING APPROVAL`,`warn`],approved:[`DELIVERY APPROVED`,`good`],refused:[`REQUEST REFUSED`,`bad`],delivered:[`DELIVERED`,`good`]},te=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>`,y=(e,n)=>({item:e,quantity:n}),z=[{id:`4f2a91c0d35e4b7a9c21e08f6b14d2a7`,description:`Grain`,massKg:1800,lines:[y(`Wheat sacks`,40),y(`Barley sacks`,20)]},{id:`7c13e5b2a9f04d61b8e37c50d2a96f18`,description:`Luxury goods`,massKg:420,lines:[y(`Wine cases`,12),y(`Silk bolts`,30)]},{id:`9a8d0f47c26b4e15a3d98b71e4c05f2d`,description:`Refined ore`,massKg:2400,lines:[y(`Titanium ingots`,60)]},{id:`e61b2d93f47a4c08b5e26d19a3f87c40`,description:`Consumer goods`,massKg:650,lines:[y(`Ration packs`,200),y(`Data pads`,50)]}],U=[{id:z[0].id,description:`Grain`,massKg:1830,received:[y(`Wheat sacks`,42),y(`Barley sacks`,20)],contents:[y(`Wheat sacks`,42),y(`Barley sacks`,20)]},{id:z[1].id,description:`Luxury goods`,massKg:420,received:[y(`Wine cases`,12),y(`Silk bolts`,30)],contents:[y(`Wine cases`,10),y(`Silk bolts`,30)]},{id:z[2].id,description:`Refined ore`,massKg:2400,received:[y(`Titanium ingots`,60)],contents:[y(`Titanium ingots`,60)]},{id:`3b5c7e1a90d24f68a1c47e93b0d25a6e`,description:`Medical supplies`,massKg:310,received:[y(`Med kits`,24),y(`Hyposprays`,60)],contents:[y(`Med kits`,24),y(`Hyposprays`,58)]}],F=[{description:`Machine parts`,massKg:960,lines:[y(`Gearboxes`,8),y(`Bearings`,120)]},{description:`Water purifiers`,massKg:540,lines:[y(`Purifier units`,6),y(`Filter cartridges`,48)]},{description:`Seed stock`,massKg:280,lines:[y(`Seed drums`,16)]},{description:`Textiles`,massKg:350,lines:[y(`Cloth rolls`,40),y(`Thread spools`,200)]}],J=[{id:`SpaceStation:earth-station`,name:`Earth Orbital Station`,detail:`SPACE STATION`,km:3700,farKm:412e3},{id:`Settlement:terran-space-command`,name:`Terran Space Command`,detail:`SETTLEMENT · EARTH`,km:9800,farKm:418e3},{id:`SpaceStation:mars-station`,name:`Mars Orbital Station`,detail:`SPACE STATION`,km:783e5,farKm:779e5}],X={missionName:`Deliver cargo`,giver:`Atlas Bulk Transport`,status:`active`,pickupName:`Gliese Orbital Station`,dropOff:`SpaceStation:earth-station`,dropOffName:`Earth Orbital Station`},R=e=>JSON.parse(JSON.stringify(e)),V,Y,Z,le,k,se,m$3,L=[],G={comms:!0,far:!1},S=100,T={kg:12e3,troops:0};function H(){for(let e of L)Le(e);L=[],V=R(U),Y=new Map,Z=[],le=1,k=null,se=!0,m$3=0,G.comms=!0,G.far=!1,T.kg=12e3,T.troops=0}let D=(e,n)=>e.trim().toLowerCase()===n.trim().toLowerCase(),t=(e,n)=>e.filter(a=>D(a.item,n)).reduce((a,g)=>a+g.quantity,0),i=(...e)=>{let n=[];for(let a of e.flat())n.some(g=>D(g,a.item))||n.push(a.item);return n},p=(e,n)=>i(e,n).map(a=>({item:a,stated:t(e,a),actual:t(n,a)})).filter(a=>Math.abs(a.stated-a.actual)>1e-9),v=()=>m(l({},X),{status:se?`active`:`complete`,crates:z}),h=()=>se?v():null,u=e=>G.far?e.farKm:e.km,O=e=>{let n=J.find(a=>a.id===e);return n?u(n):Infinity};function M(){let e=h(),n=new Set((e?.crates??[]).map(x=>x.id)),a=V.map(x=>{let b=Y.get(x.id)??null;return{id:x.id,description:x.description,massKg:x.massKg,expected:n.has(x.id),inspected:!!b,received:x.received,inventory:b,findings:b?p(x.received,b):[]}}),g=[];if(e){let x=new Map(a.map(b=>[b.id,b]));for(let b of e.crates){let o=x.get(b.id);if(!o){g.push({crateId:b.id,kind:`missing`});continue}for(let I of i(b.lines,o.received))t(b.lines,I)!==t(o.received,I)&&g.push({crateId:b.id,kind:`quantity`,item:I})}for(let b of a)n.has(b.id)||g.push({crateId:b.id,kind:`unexpected`})}return{crates:a,orders:v(),differences:g,log:Z,request:k}}function j(e){let n=V.find(a=>a.id===e);if(!n)throw new Error(`Name a crate aboard (crate=id).`);return n}function B(e){let n=j(e);Y.set(n.id,R(n.contents))}function d(e,n,a,g,x){Z.push({id:le++,crateId:e.id,description:e.description,item:n.trim(),stated:a,actual:g,note:x||null})}function A(e,n,a,g,x){let b=j(e);if(!n)throw new Error(`Say which item (item=…).`);let o=Y.has(b.id)?p(b.received,Y.get(b.id)).find(oe=>D(oe.item,n)):null,I=a??o?.stated??t(b.received,n),ae=g??o?.actual;if(ae==null)throw new Error(`Say what was counted (actual=n), or inspect the crate first.`);d(b,n,I,ae,x)}function s(e){let n=j(e);if(!Y.has(n.id))throw new Error(`Inspect the crate first.`);for(let a of p(n.received,Y.get(n.id)))Z.some(g=>g.crateId===n.id&&D(g.item,a.item))||d(n,a.item,a.stated,a.actual,null)}function l$2(e){let n=Z.length;if(Z=Z.filter(a=>a.id!==e),Z.length===n)throw new Error(`No such logged discrepancy.`)}function w(e){if(k?.status===`transmitted`)throw new Error(`The request is with ${k.toName}: wait for their answer, or cancel it.`);let n=h(),a=e||n?.dropOff;if(!a)throw new Error(`Say who receives the cargo (to=Kind:key): there are no orders naming a drop-off.`);let g=n?new Set(n.crates.map(o=>o.id)):null,x=V.filter(o=>!g||g.has(o.id));if(x.length===0)throw new Error(g?`None of the cargo the orders list is aboard.`:`There is no cargo aboard to deliver.`);let b=new Set(x.map(o=>o.id));k={id:Array.from({length:32},()=>`0123456789abcdef`[Math.floor(Math.random()*16)]).join(``),to:a,toName:J.find(o=>o.id===a)?.name??a,received:x.map(o=>({id:o.id,description:o.description,massKg:o.massKg,lines:R(o.received)})),inventory:x.filter(o=>Y.has(o.id)).map(o=>({id:o.id,description:o.description,massKg:o.massKg,lines:R(Y.get(o.id))})),log:R(Z.filter(o=>b.has(o.crateId))),status:`prepared`,answer:null}}function $(){if(!k||k.status!==`prepared`&&k.status!==`refused`)throw new Error(k?`The request is already ${k.status}.`:`Prepare a delivery request first.`);if(!G.comms)throw new Error(`The communications array is offline: power it to transmit the request.`);k=m(l({},k),{status:`transmitted`,answer:null});let e=k.id;L.push(xe(()=>Ae(e),Q*1e3))}function ee(){if(!k)throw new Error(`There is no delivery request.`);k=null}let f=e=>`crate ${e.description} ${e.id.slice(0,8)}`;function K(e){if(O(e.to)>E)return`your ship is not within reach of us; come within ${E.toLocaleString(`en-US`)} km and transmit again.`;if(e.received.length===0)return`the request lists no cargo.`;let n=h();for(let a of e.received){let g=V.find(b=>b.id===a.id);if(!g)return`${f(a)} is not aboard your ship.`;if(n&&n.crates.some(b=>b.id===a.id)&&n.dropOff!==e.to)return`${f(a)} is consigned to ${n.dropOffName}, not to us.`;let x=e.inventory.find(b=>b.id===a.id);if(!x)return`${f(a)} has not been inventoried: inspect it and prepare the request again.`;if(p(x.lines,g.contents).length>0)return`your inventory of ${f(a)} does not match our scan of it.`;for(let b of p(a.lines,x.lines))if(!e.log.some(o=>o.crateId===a.id&&D(o.item,b.item)))return`the discrepancy in ${f(a)} (${b.item}: manifest ${he(b.stated)}, counted ${he(b.actual)}) is not logged.`}return null}let ne=(e,n,a)=>`${e} ${e===1?n:a??n+`s`}`;function Ae(e){if(!k||k.id!==e||k.status!==`transmitted`)return;let n=K(k);k=n?m(l({},k),{status:`refused`,answer:`${k.toName} to ${_}: we cannot accept your delivery request \u2014 ${n}`}):m(l({},k),{status:`approved`,answer:`${k.toName} to ${_}: delivery request approved \u2014 ${ne(k.received.length,`crate`)}, ${ne(k.log.length,`discrepancy`,`discrepancies`)} noted for the consignee. You are cleared to transport the cargo to us.`}),C(k.answer),ce()}function me(){if(k?.status!==`approved`)return;let e=k.id;C(`Transporting ${ne(k.received.length,`crate`)} to ${k.toName}\u2026`),r(`transporterLink`).disabled=!0,L.push(xe(()=>{if(!k||k.id!==e||k.status!==`approved`)return;let n=new Set(k.received.map(a=>a.id));V=V.filter(a=>!n.has(a.id));for(let a of n)Y.delete(a);Z=Z.filter(a=>!n.has(a.crateId)),k=m(l({},k),{status:`delivered`}),r(`transporterLink`).disabled=!1,C(`Cargo delivered to ${k.toName}.`),ce()},re*1e3))}let P={view:`expected`,selected:null,viewChosen:!1,receiver:null},N=e=>String(e??``).replace(/[&<>"']/g,n=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[n]),ue=e=>e.slice(0,8).toUpperCase(),he=e=>Number.isInteger(e)?String(e):e.toFixed(2),ve=e=>`${Math.round(e).toLocaleString(`en-US`)} KG`,de,ie=()=>de.crates,Ee=()=>ie().find(e=>e.id===P.selected)??null;function we(e){try{return e(),ce(),!0}catch(n){return C(n.message),!1}}function ce(){de=M();let e=ie();P.selected&&!e.some(n=>n.id===P.selected)&&(P.selected=null),!P.viewChosen&&!h()&&e.length>0&&P.view===`expected`&&(P.view=`received`),et(),tt(e),nt(e),rt(),at(),ct(),dt(de.log)}function Ie(e,n){e.dataset.level=n}function et(){let e=de.crates;r(`caption`).textContent=`CARGO BAY \xB7 ${e.length} CRATE${e.length===1?``:`S`} \xB7 ${ve(e.reduce((b,o)=>b+o.massKg,0))}`;let n=de.orders;r(`ordersState`).textContent=n?n.status===`active`?`ORDERS \xB7 ${n.crates.length} CRATES`:`ORDERS ${n.status.toUpperCase()}`:`NO ORDERS`,Ie(r(`ordersBox`),n?n.status===`active`?`good`:`warn`:`off`);let a=de.request,[g,x]=a?W[a.status]??[a.status.toUpperCase(),`info`]:[`NO REQUEST`,`off`];r(`approvalState`).textContent=g,Ie(r(`approvalBox`),x)}function tt(e){let n=e.filter(o=>o.inspected).length;r(`crateCount`).textContent=String(e.length),r(`crateMass`).textContent=ve(e.reduce((o,I)=>o+I.massKg,0)),r(`inspectedCount`).textContent=`${n} / ${e.length}`,r(`crateListCount`).textContent=String(e.length),r(`holdNote`).textContent=e.length===0?`HOLD EMPTY`:n===e.length?`ALL INSPECTED`:`${e.length-n} UNCHECKED`;let a=new Map;for(let o of e)a.set(o.description,(a.get(o.description)??0)+1);let g=Math.max(1,...a.values());r(`typeList`).innerHTML=a.size===0?`<p class="empty-note">No crates aboard. Beam cargo aboard from Transporter Control.</p>`:[...a.entries()].sort((o,I)=>I[1]-o[1]||o[0].localeCompare(I[0])).map(([o,I])=>`<div class="type-row" role="listitem"><span>${N(o)}</span><b>${I}</b><div class="bar"><i style="width:${I/g*100}%"></i></div></div>`).join(``);let x=!!h(),b=e.map(o=>{let I=[x?o.expected?`<i class="chip" data-level="info">ORDERED</i>`:`<i class="chip" data-level="warn">NOT ORDERED</i>`:``,o.inspected?o.findings.length?`<i class="chip" data-level="bad">${o.findings.length} FINDING${o.findings.length===1?``:`S`}</i>`:`<i class="chip" data-level="good">INSPECTED</i>`:`<i class="chip">UNCHECKED</i>`].join(``);return`<button type="button" class="crate" role="listitem" data-crate="${N(o.id)}" aria-selected="${o.id===P.selected}">${te}<b>${N(o.description)}</b><span>${ue(o.id)} \xB7 ${ve(o.massKg)} ${I}</span></button>`}).join(``);r(`crateList`).innerHTML!==b&&(r(`crateList`).innerHTML=b)}function nt(e){let n=T.kg>0,a=e.reduce((o,I)=>o+I.massKg,0)+T.troops*S;r(`holdCapacity`).textContent=n?ve(T.kg):`NO LIMIT SET`,r(`holdAboard`).textContent=ve(a);let g=n?T.kg-a:null;r(`holdRoom`).textContent=g===null?`—`:ve(Math.max(0,g)),r(`holdRoom`).classList.toggle(`bad`,g!==null&&g<=0),r(`holdTroops`).textContent=String(T.troops);let x=r(`troopRow`),b=T.troops>0?`${T.troops} TROOP${T.troops===1?``:`S`} IN THE HOLD`:``;x.dataset.text!==b&&(x.dataset.text=b,x.replaceChildren(),x.hidden=!b,b&&x.append(b,Object.assign(c.createElement(`span`),{textContent:` · soldiers, no manifest`})))}let He=``;function rt(){let e=fe.critical(`transporter`),n=e.length?`${fe.component(`transporter`).name}: ${e.map(fe.text).join(`; `)}`:``;if(n===He)return;He=n;let a=r(`criticalBanner`);a.replaceChildren(),a.hidden=!n,n&&a.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${n}`)}function Ke(e,n=`QTY`){return e.length===0?`<p class="empty-note">No lines.</p>`:`<table class="lines"><thead><tr><th>ITEM</th><th class="n">${n}</th></tr></thead><tbody>${e.map(a=>`<tr><td>${N(a.item)}</td><td class="n">${he(a.quantity)}</td></tr>`).join(``)}</tbody></table>`}function Ue(e,n,a,g){return`<table class="lines"><thead><tr><th>ITEM</th><th class="n">${a}</th><th class="n">${g}</th></tr></thead><tbody>${i(e??[],n??[]).map(b=>{let o=e?t(e,b):null,I=n?t(n,b):null;return`<tr class="${o!==null&&I!==null&&Math.abs(o-I)>1e-9?`diff`:``}"><td>${N(b)}</td><td class="n${o===null?` none`:``}">${o===null?`—`:he(o)}</td><td class="n${I===null?` none`:``}">${I===null?`—`:he(I)}</td></tr>`}).join(``)||`<tr><td colspan="3" class="none">No lines.</td></tr>`}</tbody></table>`}function Ge(){let e=de.orders;if(!e)return`<div class="orders-head"><h3>No cargo orders</h3><p>Hail your organization from Communications and ask for a cargo mission: its orders bring the expected manifest here.</p></div>`;let n=e.status===`active`?`good`:`warn`;return`<div class="orders-head"><h3>${N(e.missionName)}</h3><i class="chip" data-level="${n}">${N(e.status.toUpperCase())}</i>
      <p>Orders from ${N(e.giver)} \xB7 ${e.crates.length} crate${e.crates.length===1?``:`s`} \xB7 ${ve(e.crates.reduce((a,g)=>a+g.massKg,0))}</p>
      <div class="route"><span>${N(e.pickupName??`—`)}</span><i></i><span>${N(e.dropOffName??`—`)}</span></div></div>`}function at(){for(let a of c.querySelectorAll(`[data-view]`))a.setAttribute(`aria-selected`,String(a.dataset.view===P.view));for(let a of c.querySelectorAll(`[data-dock-view]`))a.dataset.active=String(a.dataset.dockView===P.view);let e=de.differences;r(`viewNote`).textContent=P.view===`compare`?h()?`${e.length} DIFFERENCE${e.length===1?``:`S`}`:`NO ORDERS TO COMPARE`:P.view===`crate`?Ee()?ue(Ee().id):`CHOOSE A CRATE`:``;let n=P.view===`expected`?ot():P.view===`received`?it():P.view===`compare`?st(e):lt();r(`viewBody`).innerHTML!==n&&(r(`viewBody`).innerHTML=n)}function ot(){let e=de.orders,n=new Set(ie().map(g=>g.id)),a=(e?.crates??[]).map(g=>`<article class="mcard" data-level="${n.has(g.id)?``:`warn`}"><header><b>${N(g.description)}</b><small>${ue(g.id)}</small></header>
      <div>${n.has(g.id)?`<i class="chip" data-level="good">ABOARD</i>`:`<i class="chip" data-level="warn">NOT ABOARD</i>`}</div>${Ke(g.lines)}</article>`).join(``);return`${Ge()}${a?`<div class="manifest-grid">${a}</div>`:``}`}function it(){let e=ie();return e.length===0?`<div class="orders-head"><h3>Nothing received</h3><p>Each crate brings the manifest it travels with when it is beamed aboard. Beam cargo aboard from Transporter Control.</p></div>`:`<div class="manifest-grid">${e.map(n=>`<article class="mcard"><header><b>${N(n.description)}</b><small>${ue(n.id)}</small></header>
      <div>${n.inspected?`<i class="chip" data-level="good">INSPECTED</i>`:`<i class="chip">UNCHECKED</i>`} ${h()&&!n.expected?`<i class="chip" data-level="warn">NOT ORDERED</i>`:``}</div>${Ke(n.received)}</article>`).join(``)}</div>`}function st(e){let n=h();if(!n)return`${Ge()}<div class="compare-summary">With no orders under way there is no expected manifest to compare. The received manifests are under RECEIVED.</div>`;let a=new Map(ie().map(o=>[o.id,o])),g=[...n.crates.map(o=>o.id),...ie().filter(o=>!o.expected).map(o=>o.id)];return`${e.length===0?`<div class="compare-summary" data-level="good">The expected manifest and the manifests received agree.</div>`:`<div class="compare-summary" data-level="warn">${e.length} difference${e.length===1?``:`s`}: ${[[`missing`,`not aboard`],[`unexpected`,`not ordered`],[`quantity`,`counts differ`]].map(([o,I])=>{let ae=e.filter(oe=>oe.kind===o).length;return ae?`${ae} ${I}`:``}).filter(Boolean).join(` · `)}</div>`}<div class="manifest-grid">${g.map(o=>{let I=n.crates.find(Ce=>Ce.id===o)??null,ae=a.get(o)??null,oe=e.filter(Ce=>Ce.crateId===o),mt=oe.some(Ce=>Ce.kind!==`quantity`)?`bad`:oe.length?`warn`:``,ut=ae?I?oe.length?`<i class="chip" data-level="warn">${oe.length} DIFFER${oe.length===1?`S`:``}</i>`:`<i class="chip" data-level="good">AGREES</i>`:`<i class="chip" data-level="bad">NOT ORDERED</i>`:`<i class="chip" data-level="bad">NOT ABOARD</i>`;return`<article class="mcard" data-level="${mt}" data-compare="${N(o)}"><header><b>${N((I??ae).description)}</b><small>${ue(o)}</small></header><div>${ut}</div>
        ${Ue(I?.lines??null,ae?.received??null,`EXPECTED`,`RECEIVED`)}</article>`}).join(``)}</div>`}function lt(){let e=Ee();if(!e)return`<div class="orders-head"><h3>Choose a crate</h3><p>Pick a crate under CARGO ABOARD to inspect it: open it, count what is inside and compare that with its manifest.</p></div>`;let n=de.log.filter(x=>x.crateId===e.id),a=e.findings.filter(x=>!n.some(b=>D(b.item,x.item))),g=e.inspected?e.findings.length===0?`<div class="compare-summary" data-level="good">What is inside matches the crate's manifest.</div>`:`<div class="compare-summary" data-level="warn">${e.findings.length} discrepanc${e.findings.length===1?`y`:`ies`} found${a.length?` \xB7 ${a.length} not logged`:` · all logged`}: ${e.findings.map(x=>`${N(x.item)} ${he(x.stated)} \u2192 ${he(x.actual)}`).join(` · `)}</div>`:`<div class="compare-summary">Not inspected yet. INSPECT CRATE opens it and counts what is really inside.</div>`;return`<div class="crate-view"><div class="orders-head"><h3>${N(e.description)}</h3><i class="chip" data-level="${e.inspected?e.findings.length?`bad`:`good`:``}">${e.inspected?`INSPECTED`:`UNCHECKED`}</i>
      <p>Crate ${N(e.id)} \xB7 ${ve(e.massKg)}${h()?e.expected?` · on the orders`:` · not on the orders`:``}</p></div>
      <div class="crate-actions"><button type="button" class="primary" data-action="inspect">${e.inspected?`INSPECT AGAIN`:`INSPECT CRATE`}</button>
      <button type="button" data-action="log-findings" ${a.length?``:`disabled`}>LOG ALL FINDINGS</button><button type="button" data-action="log">LOG DISCREPANCY\u2026</button></div>
      ${g}<div class="side-by-side"><article class="mcard"><header><b>MANIFEST VS INVENTORY</b></header>${Ue(e.received,e.inspected?e.inventory??[]:null,`MANIFEST`,`COUNTED`)}</article>
      <article class="mcard"><header><b>LOGGED FOR THIS CRATE</b><small>${n.length}</small></header>${n.length?n.map(We).join(``):`<p class="empty-note">Nothing logged.</p>`}</article></div></div>`}let We=e=>`<div class="log-entry" role="listitem"><b>${N(e.item)}: ${he(e.stated)} \u2192 ${he(e.actual)}</b><span>${N(e.description)} \xB7 ${ue(e.crateId)}</span>${e.note?`<em>${N(e.note)}</em>`:``}<button type="button" data-unlog="${e.id}" aria-label="Strike out">STRIKE</button></div>`;function dt(e){r(`logCount`).textContent=String(e.length);let n=e.length?e.map(We).join(``):`<p class="empty-note">No discrepancies logged. Inspect each crate and log what differs from its manifest.</p>`;r(`logList`).innerHTML!==n&&(r(`logList`).innerHTML=n)}function ct(){let e=de.request,n=h();r(`receiverName`).textContent=e?.toName??n?.dropOffName??`Choose when preparing`,r(`requestNote`).textContent=e?`REQUEST ${ue(e.id)}`:n?`FOR THE ORDERS`:`—`;let a=[`prepared`,`transmitted`,`approved`,`delivered`],g=e?e.status===`refused`?2:a.indexOf(e.status):-1;for(let ae of c.querySelectorAll(`#steps li`)){let oe=a.indexOf(ae.dataset.step);ae.dataset.done=String(g>oe||e?.status===`delivered`&&oe===g),ae.dataset.current=String(g===oe&&e?.status!==`delivered`&&e?.status!==`refused`),ae.dataset.refused=String(e?.status===`refused`&&oe===2),oe===2&&(ae.textContent=e?.status===`refused`?`REFUSED`:`APPROVED`)}r(`requestCrates`).textContent=e?String(e.received.length):`—`,r(`requestReceived`).textContent=e?`${e.received.length} OF ${e.received.length}`:`—`,r(`requestInventory`).textContent=e?`${e.inventory.length} OF ${e.received.length}`:`—`,r(`requestLog`).textContent=e?String(e.log.length):`—`;let x=r(`answer`);x.hidden=!e?.answer&&e?.status!==`transmitted`,x.textContent=e?.answer??(e?.status===`transmitted`?`Transmitted to ${e.toName}. Waiting for their answer\u2026`:``),Ie(x,e?.status===`approved`||e?.status===`delivered`?`good`:e?.status===`refused`?`bad`:`info`);let b=e?.status===`transmitted`,o=!!(e&&(e.status===`prepared`||e.status===`refused`));r(`prepareBtn`).disabled=b||ie().length===0,r(`prepareBtn`).textContent=e&&e.status!==`delivered`?`PREPARE AGAIN`:`PREPARE REQUEST`,r(`transmitBtn`).disabled=!o,r(`cancelBtn`).disabled=!e,r(`dockPrepare`).disabled=b||ie().length===0,r(`dockTransmit`).disabled=!o,r(`inspectBtn`).disabled=ie().length===0,r(`logBtn`).disabled=ie().length===0;let I=e?.status===`approved`;r(`transporterLink`).hidden=!I,r(`transmitBtn`).hidden=I,r(`requestActions`).dataset.approved=String(I)}function pt(){let e=J.map(g=>({id:g.id,name:g.name,detail:g.detail,distanceKm:u(g),orders:!1})).sort((g,x)=>g.distanceKm-x.distanceKm),n=h(),a=n&&e.find(g=>g.id===n.dropOff);return a&&(a.orders=!0,e.splice(e.indexOf(a),1),e.unshift(a)),e}function Ve(){let e=pt();(!P.receiver||!e.some(o=>o.id===P.receiver))&&(P.receiver=e[0]?.id??null),r(`receiverList`).innerHTML=e.map(o=>{let I=o.distanceKm<=E?`<i class="chip" data-level="good">IN REACH</i>`:`<i class="chip" data-level="warn">OUT OF REACH</i>`,ae=[o.orders?`DROP-OFF FOR THE ORDERS`:o.detail,pe.formatDistance(o.distanceKm)].filter(Boolean).join(` · `);return`<button type="button" class="place" data-receiver="${N(o.id)}" aria-pressed="${o.id===P.receiver}"><b>${N(o.name)}</b><small>${N(ae)}</small>${I}</button>`}).join(``);let n=h(),a=ie().filter(o=>!n||o.expected),g=new Set(a.map(o=>o.id)),x=de.log.filter(o=>g.has(o.crateId)).length,b=a.reduce((o,I)=>o+I.findings.filter(ae=>!de.log.some(oe=>oe.crateId===I.id&&D(oe.item,ae.item))).length,0);r(`prepareSummary`).innerHTML=[[`CRATES`,`${a.length}${n?` (on the orders)`:``}`],[`RECEIVED MANIFESTS`,String(a.length)],[`INVENTORIED`,`${a.filter(o=>o.inspected).length} OF ${a.length}`],[`DISCREPANCIES LOGGED`,String(x)],[`FOUND, NOT LOGGED`,String(b)]].map(([o,I])=>`<div><dt>${o}</dt><dd>${N(I)}</dd></div>`).join(``)}function Se(e){P.view=e,P.viewChosen=!0,ce()}for(let e of c.querySelectorAll(`[data-view]`))e.onclick=()=>Se(e.dataset.view);for(let e of c.querySelectorAll(`[data-dock-view]`))e.onclick=()=>Se(e.dataset.dockView);r(`crateList`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-crate]`);n&&(P.selected=n.dataset.crate,Se(`crate`))});function Ye(){let e=Ee()??ie().find(n=>!n.inspected)??ie()[0];if(!e)return C(`No crates aboard to inspect.`);P.selected=e.id,Se(`crate`),we(()=>B(e.id))&&C(`${e.description} ${ue(e.id)} inspected.`)}r(`viewBody`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-unlog]`);if(n)return void we(()=>l$2(Number(n.dataset.unlog)));let a=e.target.closest(`[data-action]`);if(!a||!Ee())return;let g=Ee();a.dataset.action===`inspect`?Ye():a.dataset.action===`log-findings`?we(()=>s(g.id))&&C(`Findings logged.`):a.dataset.action===`log`&&Qe()}),r(`logList`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-unlog]`);n&&we(()=>l$2(Number(n.dataset.unlog)))}),r(`inspectBtn`).onclick=Ye;function Qe(){let e=ie();if(e.length===0)return C(`No crates aboard.`);let n=r(`logCrate`);n.innerHTML=e.map(a=>`<option value="${N(a.id)}">${N(a.description)} \xB7 ${ue(a.id)}</option>`).join(``),n.value=P.selected??e[0].id,Xe();for(let a of[`logItem`,`logStated`,`logActual`,`logNote`])r(a).value=``;r(`logError`).textContent=``,pe.openDialog(`logDialog`)}function Xe(){let e=ie().find(n=>n.id===r(`logCrate`).value);r(`logItems`).innerHTML=i(e?.received??[],e?.inventory??[]).map(n=>`<option value="${N(n)}"></option>`).join(``)}r(`logCrate`).onchange=Xe,r(`logItem`).oninput=()=>{let e=ie().find(a=>a.id===r(`logCrate`).value),n=r(`logItem`).value;e&&n&&!r(`logStated`).value&&(r(`logStated`).value=String(t(e.received,n))),e?.inspected&&n&&!r(`logActual`).value&&(r(`logActual`).value=String(t(e.inventory??[],n)))},r(`logBtn`).onclick=Qe,r(`logForm`).onsubmit=e=>{e.preventDefault();let n=r(`logCrate`).value,a=r(`logItem`).value.trim(),g=r(`logStated`).value,x=r(`logActual`).value,b=r(`logNote`).value.trim();if(!a||x===``){r(`logError`).textContent=`Name the item and what was counted.`;return}try{A(n,a.replace(/[,;=]/g,` `),g!==``?Number(g):null,Number(x),b)}catch(o){r(`logError`).textContent=o.message;return}r(`logDialog`).close(),ce(),C(`Discrepancy logged.`)};function Je(){if(ie().length===0)return C(`There is no cargo aboard to deliver.`);Ve(),pe.openDialog(`prepareDialog`)}r(`receiverList`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-receiver]`);n&&(P.receiver=n.dataset.receiver,Ve())}),r(`prepareSave`).onclick=()=>{if(!P.receiver)return C(`Choose who receives the cargo.`);we(()=>w(P.receiver))&&(r(`prepareDialog`).close(),C(`Delivery request prepared. Transmit it to the receiver.`))},r(`prepareBtn`).onclick=Je,r(`dockPrepare`).onclick=Je;let Ze=()=>{we($)&&C(`Delivery request transmitted to ${k.toName}.`)};r(`transmitBtn`).onclick=Ze,r(`dockTransmit`).onclick=Ze,r(`cancelBtn`).onclick=()=>we(ee),r(`transporterLink`).onclick=me;function qe(e){r(`menuMain`).hidden=e!==`main`,r(`demoControls`).hidden=e!==`demo`,r(`menuBack`).hidden=e===`main`,r(`menuTitle`).textContent=e===`main`?`MENU`:`DEMO CONTROLS`}function Re(){for(let e of c.querySelectorAll(`[data-hold]`))e.setAttribute(`aria-pressed`,String(Number(e.dataset.hold)===T.kg));for(let e of c.querySelectorAll(`[data-troops]`))e.setAttribute(`aria-pressed`,String(Number(e.dataset.troops)===T.troops));r(`ordersActive`).checked=se,r(`commsPowered`).checked=G.comms,r(`shipFar`).checked=G.far}r(`menuBtn`).onclick=()=>{qe(`main`),pe.openDialog(`menuDialog`)},r(`openDemoControls`).onclick=()=>{Re(),qe(`demo`)},r(`menuBack`).onclick=()=>qe(`main`),r(`ordersActive`).onchange=e=>{se=e.target.checked,ce()},r(`commsPowered`).onchange=e=>{G.comms=e.target.checked},r(`shipFar`).onchange=e=>{G.far=e.target.checked};for(let e of c.querySelectorAll(`[data-hold]`))e.onclick=()=>{T.kg=Number(e.dataset.hold),Re(),ce()};for(let e of c.querySelectorAll(`[data-troops]`))e.onclick=()=>{T.troops=Number(e.dataset.troops),Re(),ce()};return r(`addCrate`).onclick=()=>{let e=F[m$3++%F.length],n=Array.from({length:32},()=>`0123456789abcdef`[Math.floor(Math.random()*16)]).join(``),a=R(e.lines);m$3%2===0&&(a[0].quantity-=1),V.push({id:n,description:e.description,massKg:e.massKg,received:R(e.lines),contents:a}),ce(),C(`${e.description} ${ue(n)} beamed aboard with its manifest.`)},r(`resetDemo`).onclick=()=>{H(),r(`transporterLink`).disabled=!1,Object.assign(P,{view:`expected`,selected:null,viewChosen:!1,receiver:null}),Re(),ce(),C(`Demo reset.`)},pe.wireDialogs(),pe.startClock(),H(),ce(),fe.page([`transporter`]),fe.onChange(()=>ce()),{state:()=>({ui:l({},P),bay:M()}),settings:G,hold:T,select:e=>{P.selected=e,Se(`crate`)}}})();return{ConsoleUI:[()=>pe,r=>{pe=r}],Habitability:[()=>Oe,r=>{Oe=r}],QuickSwitch:[()=>$e,r=>{$e=r}],FullscreenMenu:[()=>De,r=>{De=r}],AppShell:[()=>Me,r=>{Me=r}],DemoCombat:[()=>fe,r=>{fe=r}],CargoBay:[()=>Ne,r=>{Ne=r}]}}export{qt as background,zt as css,Nt as folder,Ft as markup,Pt as rootAttributes,Ht as run,jt as scripts,It as slug,Bt as webgl};