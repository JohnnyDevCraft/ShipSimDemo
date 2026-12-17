import{n as m,t as l}from"./main-6MZKFHXQ.js";var $e=`Battery`;var ze=`battery`;var He=!1;var je=!1;var We={class:`battery`};var Ge=`/* Shared/console.css */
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

/* Battery/styles.css */
/* Battery Control. The shared console look is in ../Shared/console.css; this adds the power schematic (in the
   same drawing style as Reactor Control's), the battery and monitor panels, and the dialogs. Used in landscape. */
:root { --left-w: 17rem; --right-w: 17rem; --advisory-h: 2.6rem; }
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.battery-state[data-level="ok"] { color: var(--green); }
.battery-state[data-level="busy"] { color: #9fd0ff; }
.battery-state[data-level="warn"] { color: var(--amber); }
.battery-state[data-level="bad"] { color: var(--red); }
.battery-state[data-level="off"] { color: var(--muted); }
.battery-state span { white-space: nowrap; }
.thead h2, .thead small { white-space: nowrap; }

.mps-console.battery {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 Schematic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#schematic {
  position: fixed; z-index: 1;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); top: calc(calc(var(--top-h) + 0.5rem) + var(--mps-safe-top, 0px));
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(calc(100 * var(--mps-vh, 1dvh)) - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#schematic text { font-variant-numeric: tabular-nums; }
.s-label { fill: var(--muted); font-size: 17px; font-weight: 600; letter-spacing: 2.4px; }
.s-value { fill: var(--text); font-size: 22px; font-weight: 600; }
.s-value.big { font-size: 30px; }
.s-value.bad { fill: #ff8f9b; }
.s-value-sm { fill: #e8fff8; font-size: 16px; font-weight: 600; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-caption.state { font-size: 15px; font-weight: 600; letter-spacing: 2px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; }
.s-glass { fill: none; stroke: rgba(150, 210, 255, 0.35); stroke-width: 1.5; }
.s-backing { fill: rgba(2, 8, 18, 0.84); }
.s-divider { stroke: var(--edge-soft); stroke-width: 1.5; }
.s-pipe { fill: url(#pipeShell); stroke: #4b86b8; stroke-width: 2; }
.s-channel { fill: #020a14; }
.s-cable { fill: none; stroke: #2b5880; stroke-width: 16; stroke-linejoin: round; }
.s-busbar { fill: none; stroke: #4b86b8; stroke-width: 10; stroke-linecap: round; }
.s-umbilical { fill: none; stroke: #4e6f8f; stroke-width: 14; stroke-linejoin: round; }
.s-umbilical[data-state="detached"] { stroke: #2a3c4f; stroke-dasharray: 10 12; }
.s-stream { fill: none; stroke-width: 12; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 8 18; transition: opacity 0.3s; }
.s-stream.thin { stroke-width: 7; }
.s-stream.power { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
.s-stream.station { stroke: #c5a8f0; filter: drop-shadow(0 0 4px #c5a8f0); }
.s-stream.bus { stroke: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.s-stream.idle { opacity: 0; }
.s-core-value { fill: #fff; font-size: 38px; font-weight: 700; }
.box .lamp { fill: #3d4f63; }
#reactorBox[data-on="true"] .lamp { fill: var(--green); filter: drop-shadow(0 0 5px var(--green)); }
#reactorBox[data-on="true"] .state { fill: var(--green); }
#reactorBox[data-on="false"] .state { fill: #ff8f9b; }
#stationBox[data-state="power"] .lamp { fill: #c5a8f0; filter: drop-shadow(0 0 5px #c5a8f0); }
#stationBox[data-state="power"] .state { fill: #e0d0ff; }
#stationBox[data-state="docked"] .lamp { fill: var(--amber); }
.terminal { fill: #4b86b8; }
#cellFill { fill: url(#cellCharge); transition: y 0.3s, height 0.3s; filter: drop-shadow(0 0 10px rgba(79, 224, 141, 0.5)); }
#cellFill[data-level="low"] { fill: url(#cellLow); filter: drop-shadow(0 0 10px rgba(255, 182, 72, 0.5)); }
#cellFill[data-level="reserve"] { fill: url(#cellReserve); filter: drop-shadow(0 0 10px rgba(255, 80, 80, 0.5)); }
.cell-divider { stroke: rgba(2, 8, 18, 0.55); stroke-width: 2; }
.reserve-line { stroke: var(--amber); stroke-width: 2; stroke-dasharray: 8 6; }
.reserve-label { fill: var(--amber); font-size: 11px; }
.breaker-box { fill: rgba(2, 8, 18, 0.92); stroke: var(--edge); stroke-width: 2; }
.breaker-pin { fill: #9cc8ff; }
.breaker .lever { stroke: var(--green); stroke-width: 4; stroke-linecap: round; transform-box: fill-box; transform-origin: left center; transition: transform 0.25s, stroke 0.25s; }
.breaker[data-closed="false"] .lever { stroke: #ff8f9b; transform: rotate(-38deg); }
.breaker[data-closed="false"] .breaker-box { stroke: rgba(255, 90, 90, 0.7); }

/* What the battery needs, under the schematic */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--green);
}
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.25); }
.advisory[data-level="busy"] { color: var(--cyan); border-color: rgba(79, 214, 255, 0.5); }
.advisory[data-level="off"] { color: var(--muted); }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.battery-panel { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.9rem 1rem 1rem; }
.chip[data-level="ok"] { color: var(--green); }
.chip[data-level="busy"] { color: var(--cyan); }
.chip[data-level="warn"] { color: var(--amber); }
.chip[data-level="bad"] { color: #ff8f9b; }
.level { flex: 1; min-height: 8rem; display: grid; grid-template-columns: 4.2rem 1fr; gap: 1rem; align-items: stretch; }
.level-gauge { position: relative; border: 1px solid var(--edge); border-radius: 1rem; background: linear-gradient(180deg, rgba(10, 35, 66, 0.75), rgba(3, 12, 24, 0.85)); overflow: hidden; box-shadow: inset 0 0 1rem rgba(40, 140, 255, 0.18); }
.level-gauge i { position: absolute; left: 0; right: 0; bottom: 0; height: 0; background: linear-gradient(0deg, #1f8f5a, #7ff0b4); box-shadow: 0 0 1rem rgba(79, 224, 141, 0.6); transition: height 0.3s; }
.level-gauge i[data-level="low"] { background: linear-gradient(0deg, #b8761c, #ffd36b); box-shadow: 0 0 1rem rgba(255, 182, 72, 0.6); }
.level-gauge i[data-level="reserve"] { background: linear-gradient(0deg, #a02828, #ff7a7a); box-shadow: 0 0 1rem rgba(255, 80, 80, 0.6); }
.reserve-mark { position: absolute; left: 0; right: 0; bottom: 0; height: 20%; border-top: 2px dashed var(--amber); background: repeating-linear-gradient(135deg, rgba(255, 182, 72, 0.18) 0 0.3rem, transparent 0.3rem 0.6rem); }
.level-read { display: flex; flex-direction: column; justify-content: center; gap: 0.3rem; }
.level-read b { font-size: 2.3rem; font-weight: 500; line-height: 1; color: var(--text); font-variant-numeric: tabular-nums; }
.level-read small { font-size: 0.7rem; }
.rows .sub dt { padding-left: 0.8rem; font-size: 0.66rem; }
.rows .sub dd { font-size: 0.78rem; color: var(--muted); }
.monitor-panel { width: 100%; flex: none; display: grid; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.monitor-panel dd { display: flex; align-items: center; gap: 0.45rem; justify-content: flex-end; }
.monitor-panel dd.good { color: var(--green); }
.monitor-panel dd.bad { color: #ff8f9b; }
.light { width: 0.6rem; height: 0.6rem; border-radius: 50%; background: #3d4f63; }
.light[data-state="on"] { background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.light[data-state="busy"] { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button { min-width: 6.4rem; }
.dock button.active { color: var(--green); }
.dock button.active .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[aria-pressed="false"] { color: #ff8f9b; }
.dock button[aria-pressed="false"] .ring { border-color: rgba(255, 90, 90, 0.6); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#diagnosticsDialog { width: min(50rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div { padding: 0.5rem 0; }
.diag-rows dd { max-width: 60%; }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field b, .msection .field b { font-size: 1.1rem; }

/* Critical damage (Combat, Beta9): the banner over the battery panel (the live console's). */
.crit-banner { flex: none; pointer-events: auto; margin: 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel-solid); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
.crit-banner div + div { margin-top: 0.2rem; }
.dock button:disabled { opacity: 0.4; cursor: not-allowed; }
`;var Ye=`<!-- The power schematic fills the space between the side panels. -->
<svg id="schematic" viewBox="0 0 1000 860" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The reactor feeds the ship bus; its surplus and station power charge the backup battery through the recharge breaker; the battery supplies the bus through the bus power breaker">
  <defs>
    <linearGradient id="pipeShell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5a82"/><stop offset=".45" stop-color="#0e2742"/><stop offset="1" stop-color="#173a5c"/></linearGradient>
    <linearGradient id="cellCharge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ff0b4"/><stop offset="1" stop-color="#1f8f5a"/></linearGradient>
    <linearGradient id="cellLow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset="1" stop-color="#b8761c"/></linearGradient>
    <linearGradient id="cellReserve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a7a"/><stop offset="1" stop-color="#a02828"/></linearGradient>
    <pattern id="reserveHatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="none"/><rect width="5" height="14" fill="rgba(255, 182, 72, 0.18)"/></pattern>
    <clipPath id="cellClip"><rect x="412" y="260" width="176" height="400" rx="14"/></clipPath>
  </defs>

  <!-- Reactor -->
  <g id="reactorBox" class="box" data-on="true">
    <text class="s-label" x="155" y="58" text-anchor="middle">REACTOR</text>
    <rect x="30" y="70" width="250" height="150" rx="18" class="s-shell"/>
    <circle cx="70" cy="110" r="9" class="lamp"/>
    <text id="reactorState" class="s-caption state" x="90" y="116">ONLINE</text>
    <text class="s-caption" x="155" y="160" text-anchor="middle">OUTPUT</text>
    <text id="reactorOut" class="s-value big" x="155" y="196" text-anchor="middle">\u2014</text>
  </g>

  <!-- Reactor straight to the bus -->
  <g>
    <rect x="280" y="120" width="440" height="50" rx="10" class="s-pipe"/>
    <rect x="280" y="131" width="440" height="28" class="s-channel"/>
    <path id="directStream" d="M282 145H718" class="s-stream power"/>
    <rect x="420" y="131" width="160" height="28" rx="7" class="s-backing"/>
    <text id="directFlow" class="s-value" x="500" y="153" text-anchor="middle">\u2014</text>
    <text class="s-caption" x="500" y="108" text-anchor="middle">REACTOR TO BUS</text>
  </g>

  <!-- Ship bus -->
  <g id="busBox" class="box">
    <text class="s-label" x="845" y="58" text-anchor="middle">SHIP BUS</text>
    <rect x="720" y="70" width="250" height="200" rx="18" class="s-shell"/>
    <text class="s-caption" x="745" y="112">LOAD</text><text id="busLoad" class="s-value" x="945" y="114" text-anchor="end">\u2014</text>
    <line x1="740" y1="132" x2="950" y2="132" class="s-divider"/>
    <text class="s-caption" x="745" y="166">SUPPLIED</text><text id="busSupply" class="s-value" x="945" y="168" text-anchor="end">\u2014</text>
    <line x1="740" y1="186" x2="950" y2="186" class="s-divider"/>
    <text class="s-caption" x="745" y="220">UNMET</text><text id="busUnmet" class="s-value" x="945" y="222" text-anchor="end">\u2014</text>
    <text class="s-caption" x="845" y="254" text-anchor="middle">PU</text>
  </g>

  <!-- Reactor surplus down to the charge bus bar -->
  <g>
    <path d="M155 220V420H330" class="s-cable"/>
    <path id="surplusStream" d="M155 222V420H328" class="s-stream power thin"/>
    <rect x="166" y="380" width="150" height="28" rx="7" class="s-backing"/>
    <text id="surplusFlow" class="s-value-sm" x="241" y="400" text-anchor="middle">\u2014</text>
    <text class="s-caption" x="241" y="368" text-anchor="middle">REACTOR SURPLUS</text>
  </g>

  <!-- Station -->
  <g id="stationBox" class="box" data-state="away">
    <text class="s-label" x="155" y="638" text-anchor="middle">STATION</text>
    <rect x="30" y="650" width="250" height="170" rx="18" class="s-shell"/>
    <circle cx="70" cy="690" r="9" class="lamp"/>
    <text id="stationDock" class="s-caption state" x="90" y="696">UNDOCKED</text>
    <text id="stationUmbilical" class="s-caption" x="155" y="744" text-anchor="middle">UMBILICAL DETACHED</text>
    <text id="stationSync" class="s-caption" x="155" y="782" text-anchor="middle">POWER SYNC OFF</text>
  </g>

  <!-- Station umbilical up to the charge bus bar -->
  <g>
    <path id="umbilicalLine" d="M280 735H330V640" class="s-umbilical" data-state="detached"/>
    <path id="stationStream" d="M282 735H330V642" class="s-stream station thin"/>
    <rect x="164" y="574" width="150" height="28" rx="7" class="s-backing"/>
    <text id="stationFlow" class="s-value-sm" x="239" y="594" text-anchor="middle">\u2014</text>
    <text class="s-caption" x="239" y="562" text-anchor="middle">STATION CHARGE</text>
  </g>

  <!-- Charge bus bar, the recharge breaker and the feed into the battery -->
  <g>
    <path d="M330 410V650" class="s-busbar"/>
    <path d="M330 530H430" class="s-cable"/>
    <path id="chargeStream" d="M332 530H428" class="s-stream power thin"/>
    <g id="chargeBreaker" class="breaker" data-closed="true" transform="translate(380 530)">
      <rect x="-26" y="-20" width="52" height="40" rx="8" class="breaker-box"/>
      <circle cx="-13" cy="0" r="4" class="breaker-pin"/><circle cx="13" cy="0" r="4" class="breaker-pin"/>
      <line class="lever" x1="-13" y1="0" x2="13" y2="0"/>
    </g>
    <text class="s-caption" x="380" y="578" text-anchor="middle">RECHARGE</text>
  </g>

  <!-- Backup battery -->
  <g id="cell" transform="translate(30 0)">
    <text class="s-label" x="500" y="214" text-anchor="middle">BACKUP BATTERY</text>
    <rect x="440" y="226" width="40" height="16" rx="4" class="terminal"/><rect x="520" y="226" width="40" height="16" rx="4" class="terminal"/>
    <rect x="400" y="240" width="200" height="440" rx="24" class="s-shell"/>
    <g clip-path="url(#cellClip)">
      <rect x="412" y="580" width="176" height="80" fill="url(#reserveHatch)"/>
      <rect id="cellFill" x="412" y="260" width="176" height="400" data-level="ok"/>
    </g>
    <path d="M412 340H588M412 420H588M412 500H588" class="cell-divider"/>
    <path d="M404 580H596" class="reserve-line"/>
    <text class="s-caption reserve-label" x="500" y="572" text-anchor="middle">RESERVE</text>
    <rect x="412" y="260" width="176" height="400" rx="14" class="s-glass"/>
    <rect x="426" y="400" width="148" height="104" rx="10" class="s-backing"/>
    <text id="cellPercent" class="s-core-value" x="500" y="444" text-anchor="middle">\u2014</text>
    <text id="cellEnergy" class="s-value-sm" x="500" y="470" text-anchor="middle">\u2014</text>
    <text id="cellState" class="s-caption" x="500" y="493" text-anchor="middle">\u2014</text>
  </g>

  <!-- Battery to the bus, through the bus power breaker -->
  <g>
    <rect x="630" y="436" width="215" height="48" rx="10" class="s-pipe"/>
    <rect x="630" y="446" width="215" height="28" class="s-channel"/>
    <rect x="821" y="270" width="48" height="214" rx="10" class="s-pipe"/>
    <rect x="831" y="270" width="28" height="204" class="s-channel"/>
    <path id="busStream" d="M632 460H845V272" class="s-stream bus"/>
    <g id="busBreaker" class="breaker" data-closed="true" transform="translate(682 460)">
      <rect x="-26" y="-20" width="52" height="40" rx="8" class="breaker-box"/>
      <circle cx="-13" cy="0" r="4" class="breaker-pin"/><circle cx="13" cy="0" r="4" class="breaker-pin"/>
      <line class="lever" x1="-13" y1="0" x2="13" y2="0"/>
    </g>
    <text class="s-caption" x="682" y="512" text-anchor="middle">BUS POWER</text>
    <rect x="718" y="446" width="100" height="28" rx="7" class="s-backing"/>
    <text id="busFlow" class="s-value-sm" x="768" y="466" text-anchor="middle">\u2014</text>
    <text class="s-caption" x="740" y="424" text-anchor="middle">BATTERY TO BUS</text>
  </g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">BATTERY CONTROL</div>
    <div class="scan-caption">BACKUP BATTERY \xB7 10,000 PU\xB7s \xB7 POWER SYNC MONITOR \xB7 POWER IN PU</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state battery-state" id="stateBox" title="Battery state"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3"/><path d="m11 9-2.5 3.5h4L10 16"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the battery -->
<div class="col left">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel battery-panel" aria-label="Battery state">
    <div class="thead"><h2>BATTERY</h2><small id="batteryState" class="chip">\u2014</small></div>
    <div class="level">
      <div class="level-gauge" aria-hidden="true"><i id="levelFill"></i><b class="reserve-mark"></b></div>
      <div class="level-read"><b id="batteryPercent">\u2014</b><small id="batteryEnergy">\u2014</small></div>
    </div>
    <dl class="rows">
      <div><dt>RESERVE</dt><dd id="batteryReserve">\u2014</dd></div>
      <div><dt>CHARGING IN</dt><dd id="chargingIn">\u2014</dd></div>
      <div class="sub"><dt>FROM REACTOR</dt><dd id="fromReactor">\u2014</dd></div>
      <div class="sub"><dt>FROM STATION</dt><dd id="fromStation">\u2014</dd></div>
      <div><dt>OUT TO BUS</dt><dd id="outToBus">\u2014</dd></div>
      <div><dt>NET</dt><dd id="netRate">\u2014</dd></div>
      <div><dt id="timeLabel">TIME</dt><dd id="timeValue">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: what the battery depends on, monitored here -->
<div class="col right">
  <section class="panel monitor-panel" aria-label="Power sync">
    <div class="thead"><h2>POWER SYNC</h2><small>MONITOR</small></div>
    <dl class="rows">
      <div><dt>DOCKING</dt><dd id="dockState">\u2014</dd></div>
      <div><dt>UMBILICAL</dt><dd id="umbilicalState">\u2014</dd></div>
      <div><dt>POWER SYNC</dt><dd><i id="syncLight" class="light" aria-hidden="true"></i><span id="syncState">\u2014</span></dd></div>
      <div><dt>STATION CHARGE</dt><dd id="stationCharge">\u2014</dd></div>
      <div><dt>CHARGE STAGE</dt><dd id="chargeStage">\u2014</dd></div>
    </dl>
    <p class="mnote">Power sync is set up with the station when docked. This console shows it but cannot turn it on or off.</p>
  </section>
  <section class="panel monitor-panel" aria-label="Reactor">
    <div class="thead"><h2>REACTOR</h2><small>MONITOR</small></div>
    <dl class="rows">
      <div><dt>STATE</dt><dd id="reactorStatus">\u2014</dd></div>
      <div><dt>OUTPUT</dt><dd id="reactorOutput">\u2014</dd></div>
      <div><dt>SHIP LOAD</dt><dd id="shipLoad">\u2014</dd></div>
      <div><dt>SURPLUS</dt><dd id="surplus">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Battery functions">
  <button type="button" id="rechargeBtn" aria-pressed="true"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3"/><path d="M11 9.5v5M8.5 12h5"/></svg></span><span id="rechargeBtnLabel">RECHARGE ON</span></button>
  <button type="button" id="busBtn" aria-pressed="true"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="8" width="11" height="8" rx="1.5"/><path d="M13.5 12H21M18 9l3 3-3 3"/></svg></span><span id="busBtnLabel">BUS POWER ON</span></button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Diagnostics: every reading in one place -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fictional discovery model; values are provisional.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>The reactor, ship load, battery charge, docking and power sync</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Undocked, reactor online, battery at 86%</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>REACTOR AND SHIP</h3>
        <label class="switch"><input type="checkbox" id="demoReactor"><span></span>Reactor online</label>
        <div class="field-grid">
          <div class="field" data-field="reactorOutput"><div><small>REACTOR OUTPUT</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="load"><div><small>SHIP LOAD</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <div class="field" data-field="battery"><div><small>BATTERY CHARGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
      </div>
      <div class="msection">
        <h3>STATION</h3>
        <p class="mstatus" id="demoStation"></p>
        <div class="mrow"><button type="button" id="demoDock">DOCK</button><button type="button" id="demoUndock">UNDOCK</button></div>
        <button type="button" id="demoSync" class="wide">START POWER SYNC</button>
        <p class="mnote">Stand-ins for the station link. The umbilical attaches ten seconds after docking; power sync needs it, and disconnecting takes ten seconds. Stop power sync before undocking.</p>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var Ke=[`Shared/console-ui.js`,`Battery/battery.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function Ve(R){var ee=R.globals.window;R.globals.self;R.globals.globalThis;R.globals.top;R.globals.parent;var c=R.globals.document,le=R.globals.location;R.globals.history;var oe=R.globals.localStorage,he=R.globals.sessionStorage,ie=R.globals.setTimeout,ge=R.globals.setInterval,fe=R.globals.clearTimeout;R.globals.clearInterval;var be=R.globals.requestAnimationFrame;R.globals.cancelAnimationFrame;var ae=R.globals.addEventListener;R.globals.removeEventListener;R.globals.dispatchEvent;R.globals.open;R.globals.Audio;R.globals.AudioContext;R.globals.webkitAudioContext;R.globals.fetch;var we=R.globals.performance,ve=R.globals.Date;R.globals.MPS_CLOCK;var ye=R.globals.MPS_STATIONS,xe=R.globals.MPS_DISPLAY;R.globals.module;R.globals.exports;R.globals.define;var te,de,ce,ue,me,pe,ne;R.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var te=(function(){"use strict";let l$1=e=>c.getElementById(e),L=(e,a,u)=>Math.min(u,Math.max(a,e)),j=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function f(){D(),ge(D,1e3)}let T=null;function q(e){let a=l$1(`notice`);a.textContent!==e&&(a.textContent=e),a.classList.add(`show`),fe(T),T=ie(()=>a.classList.remove(`show`),4500)}let B=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,W={LY:B,BKM:1e9,MKM:1e6,KM:1};function I(e){return e>=B*.01?`LY`:e>=1e9?`BKM`:e>=1e6?`MKM`:`KM`}function M(e){let a=I(e),u=e/W[a];return(u>=100?u.toLocaleString(void 0,{maximumFractionDigits:0}):u.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:a===`LY`?3:1}))+` `+a}function U(e){let a=I(e),u=e/W[a],g={LY:u===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[a];return u.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:a===`LY`?3:1})+` `+g}let E=e=>NavWorld.courseLabel(e),b=e=>NavWorld.turnLabel(Math.abs(e)<.05?0:e);function t(e,a){let{min:u,max:g,step:v}=a,p=a.value,C=Infinity,O=-Infinity,N=!1,A=!1;e.tabIndex=0,e.setAttribute(`role`,`slider`),e.setAttribute(`aria-orientation`,`vertical`),e.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let r=m=>e.querySelector(`.vs-`+m),w=m=>g===u?0:(m-u)/(g-u);function o(m){let k=v?Math.round((m-u)/v)*v+u:m;return L(+k.toFixed(6),Math.max(u,O),Math.min(g,C))}function i(){let m=w(p)*100;r(`thumb`).style.bottom=m+`%`,r(`fill`).style.height=m+`%`,r(`limit`).hidden=!(C<g),C<g&&(r(`limit`).style.height=(1-w(C))*100+`%`),r(`floor`).hidden=!(O>u),O>u&&(r(`floor`).style.height=w(O)*100+`%`),r(`value`).textContent=a.label?a.label(p):``,e.setAttribute(`aria-valuemin`,u),e.setAttribute(`aria-valuemax`,g),e.setAttribute(`aria-valuenow`,+p.toFixed(4)),e.setAttribute(`aria-valuetext`,a.format?a.format(p):String(p)),e.setAttribute(`aria-disabled`,String(N)),e.tabIndex=N?-1:0,e.querySelectorAll(`.vs-tick`).forEach(k=>k.classList.toggle(`current`,Math.abs(+k.dataset.value-p)<1e-6))}function n(m,k){if(m=o(m),m===p)return i();p=m,i(),k&&a.onInput?.(p)}function d(m){let k=r(`body`).getBoundingClientRect();n(u+L(1-(m.clientY-k.top)/k.height,0,1)*(g-u),!0)}e.addEventListener(`pointerdown`,m=>{N||(m.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(m.pointerId),A=!0,d(m))}),e.addEventListener(`pointermove`,m=>A&&d(m));for(let m of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(m,()=>A=!1);e.addEventListener(`keydown`,m=>{if(N)return;let k=a.keyStep||v,z={ArrowUp:k,ArrowRight:k,ArrowDown:-k,ArrowLeft:-k,PageUp:k*5,PageDown:-k*5};if(m.key in z)n(p+z[m.key],!0);else if(m.key===`Home`)n(u,!0);else if(m.key===`End`)n(g,!0);else return;m.preventDefault()});function S(m){r(`scale`).replaceChildren(...m.map(k=>{let z=c.createElement(`div`);return z.className=`vs-tick`+(k.label?` major`:``),z.style.bottom=w(k.value)*100+`%`,z.dataset.value=k.value,k.label&&z.append(Object.assign(c.createElement(`b`),{textContent:k.label})),z})),i()}return i(),{get value(){return p},set:m=>n(m,!1),setRange(m,k){u=m,g=k,p=o(p),i()},setLimit(m){m!==C&&(C=m,p=o(p),i())},setFloor(m){m!==O&&(O=m,p=o(p),i())},setDisabled(m){m!==N&&(N=m,i())},setTicks:S}}function s(e,a){let u=String(a.value??``),g=!0;e.innerHTML=`<div class="keypad"><div class="keypad-label">${a.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${a.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${a.saveLabel||`SAVE VALUE`}</button></div></div>`;let v=e.querySelector(`[data-entry]`),p=e.querySelector(`.keypad-error`),C=()=>v.textContent=u||`0`;function O(r){p.textContent=``,r===`CLR`?u=``:r===`⌫`?u=g?``:u.slice(0,-1):r===`±`?a.signed&&(u=u.startsWith(`-`)?u.slice(1):`-`+u):(g&&(u=u.startsWith(`-`)&&a.signed?`-`:``),r===`.`?!u.includes(`.`)&&(a.decimals??3)>0&&(u+=u.replace(`-`,``)?`.`:`0.`):u.replace(/[-.]/g,``).length<10&&(!u.includes(`.`)||u.split(`.`)[1].length<(a.decimals??3))&&(u+=r)),g=!1,C()}let N=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,a.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];e.querySelector(`.keypad-keys`).replaceChildren(...N.map(r=>{if(!r)return c.createElement(`span`);let w=Object.assign(c.createElement(`button`),{type:`button`,textContent:r});return w.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[r]||r),w.onclick=()=>O(r),r===`⌫`&&(w.style.gridColumn=`span 2`),w}));function A(){let r=Number(u),w=u===``||u===`-`||!Number.isFinite(r)?`Enter a number.`:a.validate?.(r);if(w)return p.textContent=w;a.onSave(r)}e.querySelector(`[data-save]`).onclick=A,e.querySelector(`[data-cancel]`).onclick=()=>a.onCancel(),e.onkeydown=r=>{if(/^[0-9.]$/.test(r.key))O(r.key);else if(r.key===`Backspace`)O(`⌫`);else if(r.key===`-`&&a.signed)O(`±`);else if(r.key===`Enter`)A();else return;r.preventDefault()},C(),e.querySelector(`[data-save]`).focus()}function $(e,a,u={}){e.setAttribute(`inputmode`,`none`);let g=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});g.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let v=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=g.querySelector(`.search-status`),C=()=>p.textContent=u.status?u.status():``;function O(i){let n=e.selectionStart??e.value.length,d=e.selectionEnd??e.value.length;e.setRangeText(i,n,d,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function N(){let i=e.selectionStart??e.value.length,n=e.selectionEnd??e.value.length;i===n&&i>0?e.setRangeText(``,i-1,n,`end`):i!==n&&e.setRangeText(``,i,n,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function A(i){if(i===`DONE`)return w();i===`CLEAR`?(e.value=``,e.dispatchEvent(new Event(`input`,{bubbles:!0}))):i===`⌫`?N():O(i===`SPACE`?` `:u.upper?i:i.toLowerCase())}g.querySelector(`.search-rows`).replaceChildren(...v.map(i=>{let n=Object.assign(c.createElement(`div`),{className:`search-row`});return n.replaceChildren(...[...i].map(d=>{let S=Object.assign(c.createElement(`button`),{type:`button`,textContent:d===`SPACE`?``:d});return S.dataset.key=d,S.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[d]||d),d===`DONE`&&(S.className=`primary`),S.addEventListener(`pointerdown`,m=>m.preventDefault()),S.addEventListener(`mousedown`,m=>m.preventDefault()),S.onclick=()=>A(d),S})),n})),a.after(g);function r(){!g.hidden||u.enabled&&!u.enabled()||(a.hidden=!0,g.hidden=!1,C())}function w(){g.hidden=!0,a.hidden=!1,e.blur(),u.onDone?.()}return e.addEventListener(`focus`,r),e.addEventListener(`click`,r),e.addEventListener(`input`,()=>queueMicrotask(C)),e.addEventListener(`keydown`,i=>{i.key===`Enter`&&(i.preventDefault(),w())}),{show:r,hide:w,reset:()=>{g.hidden=!0,a.hidden=!1},element:g}}function G(e){let a=l$1(e);a.open||a.showModal(),a.dispatchEvent(new Event(`opened`))}function Y(){c.querySelectorAll(`[data-open]`).forEach(e=>e.onclick=()=>G(e.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(e=>e.addEventListener(`click`,a=>{a.target===e&&e.close()}))}function X(e,a,{onChange:u}={}){let g=Object.fromEntries(Object.entries(a).map(([A,r])=>[A,r.value])),v=e.querySelector(`.fields-view`),p=c.createElement(`div`);p.hidden=!0,v.after(p);let C=v.querySelector(`[data-error]`);function O(){p.hidden=!0,v.hidden=!1}function N(){for(let[A,r]of Object.entries(a))e.querySelector(`[data-field="${A}"] [data-value]`).textContent=r.format(g[A])}for(let[A,r]of Object.entries(a))e.querySelector(`[data-field="${A}"] [data-edit]`).onclick=()=>{C.textContent=``,v.hidden=!0,p.hidden=!1,s(p,m(l({},r),{unit:typeof r.unit==`function`?r.unit():r.unit,value:g[A],onSave(w){g[A]=w,O(),N(),u?.(A,w)},onCancel:O}))};return e.addEventListener(`cancel`,A=>{p.hidden||(A.preventDefault(),O())}),e.addEventListener(`close`,O),N(),{values:g,paint:N,error:A=>C&&(C.textContent=A),closePad:O}}function K(e,a,u,g){let v=u,p=()=>e.querySelectorAll(`[${a}]`).forEach(C=>C.classList.toggle(`active`,C.getAttribute(a)===v));return e.querySelectorAll(`[${a}]`).forEach(C=>C.onclick=()=>{v=C.getAttribute(a),p(),g?.(v)}),p(),{get value(){return v}}}let J=e=>(e<0?`−`:``)+Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,h=e=>e.toLocaleString(void 0,{maximumFractionDigits:4});function y(e,a,u,g){let v=c.createElement(`canvas`);v.width=e*u,v.height=a*u;let p=v.getContext(`2d`);p.scale(u,u);let C=7,O=()=>((C=C*16807%2147483647)-1)/2147483646,N=p.createRadialGradient(e/2,a/2,0,e/2,a/2,Math.hypot(e,a)/2);N.addColorStop(0,`#061428`),N.addColorStop(1,`#01050c`),p.fillStyle=N,p.fillRect(0,0,e,a);for(let[w,o,i,n]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let d=p.createRadialGradient(w*e,o*a,0,w*e,o*a,i*Math.max(e,a));d.addColorStop(0,n),d.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=d,p.fillRect(0,0,e,a)}let A=Math.round(e*a/(g*g*5)),r=g/16;for(let w=0;w<A;w++){let o=O();p.fillStyle=`rgba(${200+O()*55}, ${210+O()*45}, 255, ${.15+o*o*.7})`,p.beginPath(),p.arc(O()*e,O()*a,(.3+o**3*1.2)*r,0,Math.PI*2),p.fill()}return v}function H(e){let a=10**Math.floor(Math.log10(e)),u=e/a;return(u<=1?1:u<=2?2:u<=2.5?2.5:u<=5?5:10)*a}function x(e,a,u,g){if(![...e,...a].every(Number.isFinite))return null;let v=a[0]-e[0],p=a[1]-e[1],C=0,O=1,N=[-v,v,-p,p],A=[e[0],u-e[0],e[1],g-e[1]];for(let r=0;r<4;r++){if(N[r]===0){if(A[r]<0)return null;continue}let w=A[r]/N[r];if(N[r]<0?C=Math.max(C,w):O=Math.min(O,w),C>O)return null}return[e[0]+C*v,e[1]+C*p,e[0]+O*v,e[1]+O*p]}function F(e,a,{width:u,height:g,rem:v,avoid:p=[],keepClear:C=null}){let O=(r,w=400)=>`${w} ${r*v}px system-ui, -apple-system, "Segoe UI", sans-serif`,N=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(r=>{let w=r.getBoundingClientRect();return{x:w.left,y:w.top,w:w.width,h:w.height}});for(let r of a)N.push({x:r.x-v*.45,y:r.y-v*.45,w:v*.9,h:v*.9});let A=v*1.05;a.sort((r,w)=>w.priority-r.priority),e.textAlign=`left`,e.textBaseline=`alphabetic`;for(let r of a){e.font=O(.84,500);let w=e.measureText(r.name).width;e.font=O(.76);let o=r.detail?e.measureText(r.detail).width:0,i=Math.max(w,o),n=r.detail?A*2:A,d=r.radius+v*.55,m=[[r.x+d,r.y-A*.75],[r.x-d-i,r.y-A*.75],[r.x-i/2,r.y-d-n],[r.x-i/2,r.y+d]].find(([V,Z])=>V<v*.3||Z<v*.3||V+i>u-v*.3||Z+n>g-v*.3||p.some(_=>V<_.x+_.w&&V+i>_.x&&Z<_.y+_.h&&Z+n>_.y)||C&&!r.insideHub&&Math.hypot(L(C.cx,V,V+i)-C.cx,L(C.cy,Z,Z+n)-C.cy)<C.r?!1:!N.some(_=>V<_.x+_.w+v*.3&&V+i+v*.3>_.x&&Z<_.y+_.h+v*.2&&Z+n+v*.2>_.y));if(!m)continue;let[k,z]=m,Q={x:k,y:z,w:i,h:n};N.push(Q),r.contact&&(r.contact.labelBox=Q),e.save(),e.shadowColor=`rgba(0, 0, 0, 0.9)`,e.shadowBlur=v*.35,e.font=O(.84,500),e.fillStyle=`#eef7ff`,e.fillText(r.name,k,z+A*.8),r.detail&&(e.font=O(.76),e.fillStyle=`#9fbad1`,e.fillText(r.detail,k,z+A*1.82)),e.restore()}}function P(){c.addEventListener(`contextmenu`,e=>{e.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&e.preventDefault()})}function D(){let e=new ve,a=u=>String(u).padStart(2,`0`);l$1(`stardate`).textContent=`${e.getFullYear()+500}.${a(e.getMonth()+1)}.${a(e.getDate())}`,l$1(`clock`).textContent=`${a(e.getHours())}:${a(e.getMinutes())}:${a(e.getSeconds())}`}return{$:l$1,clamp:L,rem:j,say:q,units:W,unitFor:I,formatDistance:M,distanceWords:U,courseLabel:E,turnLabel:b,verticalSlider:t,keypad:s,searchKeyboard:$,openDialog:G,wireDialogs:Y,fieldForm:X,segmented:K,angleFormat:J,numberFormat:h,buildStarfield:y,niceStep:H,clipSegment:x,placeLabels:F,guardTouch:P,paintClock:D,startClock:f}})();R.script(`Battery/battery.js`,{src:`battery.js?v=20261109`});var de=(function(){"use strict";let{$:l$2,say:L,fieldForm:j,numberFormat:f}=te,T=1e4,q=2e3,B=.1,W=10,I=10,M=[0,8e3,9e3,9500,9700,1e4],U=300,E=(n,d=1)=>n.toLocaleString(void 0,{minimumFractionDigits:d,maximumFractionDigits:d}),b=n=>E(n)+` PU`,t={battery:8600,recharge:!0,busPower:!0,reactorOnline:!0,reactorOutput:67.6,load:86,docked:!1,attached:!1,attachRemaining:0,sync:`off`,syncRemaining:0},s={},$=()=>typeof ne>`u`?null:ne,G=()=>$()?.critical(`battery`)??[],Y=n=>G().includes(n),X=n=>$()?.text(n)??n,K=()=>t.attached&&(t.sync===`on`||t.sync===`disconnecting`),J=n=>M.findIndex(d=>n<d),h=n=>{let d=J(n);return d<1?0:(M[d]-M[d-1])/U};function y(){t.docked&&!t.attached&&t.attachRemaining>0&&(t.attachRemaining=Math.max(0,t.attachRemaining-B),t.attachRemaining<.001&&(t.attachRemaining=0,t.attached=!0)),t.sync===`disconnecting`&&(t.syncRemaining=Math.max(0,t.syncRemaining-B),t.syncRemaining<.001&&(t.syncRemaining=0,t.sync=`off`));let n=t.reactorOnline?Math.max(0,t.reactorOutput):0,d=Math.min(n,t.load),S=Math.max(0,n-t.load),m=Math.max(0,t.load-n),k=Math.max(0,T-t.battery)/B,z=t.recharge&&!Y(`cannot-recharge`),Q=z&&K()?Math.min(h(t.battery),k):0;k-=Q;let V=z?Math.min(S,Math.max(0,k)):0;t.battery=Math.min(T,t.battery+(Q+V)*B);let Z=t.busPower&&!Y(`cannot-supply`)?Math.min(m,Math.max(0,t.battery-q)/B):0;t.battery=Math.max(0,t.battery-Z*B);let _=Math.max(0,m-Z);s={reactor:n,direct:d,surplus:S,shortfall:m,fromStation:Q,fromReactor:V,charging:Q+V,toBus:Z,unmet:_,spare:S-V,net:Q+V-Z}}function H(){return t.battery<=.5?[`EMPTY`,`bad`]:s.toBus>.05&&s.net<-.05?[`SUPPORTING BUS`,`busy`]:s.charging>.05?[`CHARGING`,`ok`]:t.battery>=T-.5?[`FULL`,`ok`]:t.battery<=2000.5&&s.shortfall>0?[`AT RESERVE`,`warn`]:[`STANDBY`,`off`]}let x=n=>{if(!Number.isFinite(n))return`—`;let d=Math.round(n),S=Math.floor(d/3600),m=Math.floor(d%3600/60),k=d%60;return S?`${S} h ${String(m).padStart(2,`0`)} min`:m?`${m} min ${String(k).padStart(2,`0`)} s`:`${k} s`};function F(){return s.net>.05?[`TIME TO FULL`,x((T-t.battery)/s.net)]:s.net<-.05?[`TIME TO RESERVE`,x((t.battery-q)/-s.net)]:[`TIME`,t.battery>=T-.5?`Full`:`Holding`]}function P(){return t.docked?t.attached?t.sync===`on`?`On`:t.sync===`disconnecting`?`Disconnecting \xB7 ${Math.ceil(t.syncRemaining)} s`:`Off`:`Umbilical attaching \xB7 ${Math.ceil(t.attachRemaining)} s`:`Not docked`}function D(){return s.unmet>.05?Y(`cannot-supply`)?[`Ship load not met: ${b(s.unmet)} short. ${X(`cannot-supply`)} until it is fully repaired.`,`bad`]:t.busPower?t.battery<=2000.5?[`Ship load not met: ${b(s.unmet)} short. The battery is at its ${f(q)} PU\xB7s reserve, kept for reactor startup and shutdown.`,`bad`]:[`Ship load not met: ${b(s.unmet)} short.`,`bad`]:[`Ship load not met: ${b(s.unmet)} short. Bus power from the battery is off.`,`bad`]:Y(`cannot-recharge`)&&(s.surplus>.05||K())&&t.battery<T-.5?[`${X(`cannot-recharge`)} until it is fully repaired: nothing charges it.`,`warn`]:!t.recharge&&(s.surplus>.05||K())&&t.battery<T-.5?[`Recharge is off: ${s.surplus>.05?b(s.surplus)+` of reactor surplus`:`station power`} is not charging the battery.`,`warn`]:s.fromStation>.05?[`Charging from station power: stage ${J(t.battery)} of 5, to ${M[J(t.battery)]/100}%.`,`ok`]:s.toBus>.05?[`The battery is supporting the bus with ${b(s.toBus)} \xB7 ${F()[1]} to reserve.`,`busy`]:s.fromReactor>.05?[`Charging from reactor surplus: ${b(s.fromReactor)}.`,`ok`]:t.battery>=T-.5?[`Battery full.`,`ok`]:!t.reactorOnline&&!K()?[`Reactor offline and no station power: nothing can charge the battery.`,`warn`]:[`Battery on standby.`,`off`]}let e=(n,d)=>{let S=l$2(n);S.textContent!==d&&(S.textContent=d)},a={direct:0,surplus:0,station:0,charge:0,bus:0};function u(){let n=t.battery/T,[d]=H();l$2(`cellFill`).setAttribute(`height`,String(400*n)),l$2(`cellFill`).setAttribute(`y`,String(260+400*(1-n))),l$2(`cellFill`).dataset.level=n<=.201?`reserve`:n<.4?`low`:`ok`,e(`cellPercent`,E(n*100)+`%`),e(`cellEnergy`,f(Math.round(t.battery))+` PU·s`),e(`cellState`,d),l$2(`reactorBox`).dataset.on=String(t.reactorOnline),e(`reactorState`,t.reactorOnline?`ONLINE`:`OFFLINE`),e(`reactorOut`,t.reactorOnline?b(s.reactor):`0.0 PU`),l$2(`stationBox`).dataset.state=K()?`power`:t.docked?`docked`:`away`,e(`stationDock`,t.docked?`DOCKED`:`UNDOCKED`),e(`stationUmbilical`,t.attached?`UMBILICAL ATTACHED`:t.docked?`ATTACHING \xB7 ${Math.ceil(t.attachRemaining)} s`:`UMBILICAL DETACHED`),e(`stationSync`,`POWER SYNC ${t.sync===`disconnecting`?`DISCONNECTING`:t.sync.toUpperCase()}`),l$2(`umbilicalLine`).dataset.state=t.attached?`attached`:`detached`,e(`busLoad`,E(t.load)),e(`busSupply`,E(s.direct+s.toBus)),e(`busUnmet`,E(s.unmet)),l$2(`busUnmet`).classList.toggle(`bad`,s.unmet>.05),e(`directFlow`,b(s.direct)),e(`surplusFlow`,b(s.fromReactor)),e(`stationFlow`,b(s.fromStation)),e(`busFlow`,b(s.toBus)),l$2(`chargeBreaker`).dataset.closed=String(t.recharge),l$2(`busBreaker`).dataset.closed=String(t.busPower),Object.assign(a,{direct:s.direct,surplus:s.fromReactor,station:s.fromStation,charge:s.charging,bus:s.toBus});for(let[S,m]of Object.entries(a))l$2(S+`Stream`).classList.toggle(`idle`,m<.05)}let g={direct:0,surplus:0,station:0,charge:0,bus:0},v=we.now();function p(n){let d=Math.min(.1,(n-v)/1e3);v=n;for(let S of Object.keys(g))g[S]-=d*Math.min(120,8+a[S]*1.2)*(a[S]>.05?1:0),l$2(S+`Stream`).style.strokeDashoffset=g[S];be(p)}function C(){let[n,d]=H(),[S,m]=F();e(`batteryPercent`,E(t.battery/T*100)+`%`),e(`batteryState`,n),l$2(`batteryState`).dataset.level=d,l$2(`levelFill`).style.height=t.battery/T*100+`%`,l$2(`levelFill`).dataset.level=t.battery<=2000.5?`reserve`:t.battery<4e3?`low`:`ok`,e(`batteryEnergy`,`${f(Math.round(t.battery))} / ${f(T)} PU\xB7s`),e(`batteryReserve`,`${f(q)} PU\xB7s \xB7 ${q/T*100}%`),e(`chargingIn`,b(s.charging)),e(`fromReactor`,b(s.fromReactor)),e(`fromStation`,b(s.fromStation)),e(`outToBus`,b(s.toBus)),e(`netRate`,(s.net>.05?`+`:s.net<-.05?`−`:``)+b(Math.abs(s.net))),e(`timeLabel`,S),e(`timeValue`,m),e(`dockState`,t.docked?`Docked`:`Undocked`),e(`umbilicalState`,t.attached?`Attached`:t.docked?`Attaching \xB7 ${Math.ceil(t.attachRemaining)} s`:`Detached`),e(`syncState`,P()),l$2(`syncLight`).dataset.state=t.sync===`on`&&t.attached?`on`:t.sync===`disconnecting`?`busy`:`off`,e(`stationCharge`,s.fromStation>.05?`Yes \xB7 ${b(s.fromStation)}`:K()?t.recharge?t.battery>=T-.5?`No · battery full`:`No`:`No · recharge off`:`No`),l$2(`stationCharge`).classList.toggle(`good`,s.fromStation>.05),e(`chargeStage`,K()&&t.battery<T-.5?`Stage ${J(t.battery)} of 5 \xB7 to ${M[J(t.battery)]/100}% \xB7 ${E(h(t.battery))} PU/s`:`—`),e(`reactorStatus`,t.reactorOnline?`Online`:`Offline`),l$2(`reactorStatus`).classList.toggle(`bad`,!t.reactorOnline),e(`reactorOutput`,b(s.reactor)),e(`shipLoad`,b(t.load)),e(`surplus`,s.surplus>.05?b(s.surplus):s.shortfall>.05?`−`+b(s.shortfall):`0.0 PU`),e(`state`,n),l$2(`stateBox`).dataset.level=d;let[k,z]=D();e(`advisory`,k),l$2(`advisory`).dataset.level=z;for(let[Q,V,Z]of[[`rechargeBtn`,t.recharge,`RECHARGE`],[`busBtn`,t.busPower,`BUS POWER`]])l$2(Q).classList.toggle(`active`,V),l$2(Q).setAttribute(`aria-pressed`,String(V)),e(Q+`Label`,`${Z} ${V?`ON`:`OFF`}`)}function O(){if(!l$2(`diagnosticsDialog`).open)return;let n=[[`BATTERY`,`${E(t.battery/T*100)}% \xB7 ${f(Math.round(t.battery))} PU\xB7s`],[`RESERVE`,`${f(q)} PU\xB7s (kept for reactor startup and shutdown)`],[`RECHARGE`,t.recharge?`Enabled`:`Disabled`],[`BUS POWER`,t.busPower?`Enabled`:`Disabled`],[`REACTOR`,t.reactorOnline?`Online \xB7 ${b(s.reactor)}`:`Offline`],[`SHIP LOAD`,b(t.load)],[`REACTOR TO BUS`,b(s.direct)],[`REACTOR SURPLUS`,b(s.surplus)],[`CHARGE FROM REACTOR`,b(s.fromReactor)],[`CHARGE FROM STATION`,b(s.fromStation)],[`BATTERY TO BUS`,b(s.toBus)],[`UNMET LOAD`,b(s.unmet)],[`UNUSED SURPLUS`,b(s.spare)],[`DOCKING`,t.docked?`Docked`:`Undocked`],[`UMBILICAL`,t.attached?`Attached`:`Detached`],[`POWER SYNC`,P()]],d=l$2(`diagnostics`);d.children.length!==n.length&&d.replaceChildren(...n.map(()=>Object.assign(c.createElement(`div`),{innerHTML:`<dt></dt><dd></dd>`}))),n.forEach(([S,m],k)=>{d.children[k].firstChild.textContent=S,d.children[k].lastChild.textContent=m})}let N=``;function A(){let n=G(),d=n.length?[`${$().component(`battery`).name}: ${n.map(X).join(`; `)}`]:[],S=d.join(`
`);if(S!==N){N=S;let k=l$2(`criticalBanner`);k.hidden=!d.length,k.replaceChildren(...d.map(z=>{let Q=c.createElement(`div`);return Q.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${z}`),Q}))}let m=Y(`cannot-recharge`);l$2(`rechargeBtn`).disabled=m,l$2(`rechargeBtn`).title=m?X(`cannot-recharge`)+` until it is fully repaired.`:``}function r(){u(),C(),A(),O(),i()}te.wireDialogs(),l$2(`rechargeBtn`).onclick=()=>{t.recharge=!t.recharge,L(t.recharge?`Recharge enabled: the battery takes charge from reactor surplus and station power.`:`Recharge disabled: the battery takes no charge.`),y(),r()},l$2(`busBtn`).onclick=()=>{t.busPower=!t.busPower,L(t.busPower?`Bus power enabled: the battery covers any shortfall, down to its reserve.`:`Bus power disabled: the battery does not supply the bus.`),y(),r()},l$2(`diagnosticsDialog`).addEventListener(`opened`,O);let w=j(l$2(`menuDialog`),{reactorOutput:{title:`REACTOR OUTPUT TO THE BUS`,unit:`PU`,decimals:1,value:t.reactorOutput,format:n=>b(n),validate:n=>n>=0&&n<=1e3?null:`Enter 0 to 1,000 PU.`},load:{title:`SHIP LOAD`,unit:`PU`,decimals:1,value:t.load,format:n=>b(n),validate:n=>n>=0&&n<=1e3?null:`Enter 0 to 1,000 PU.`},battery:{title:`BATTERY CHARGE`,unit:`%`,decimals:1,value:t.battery/100,format:n=>E(n)+`%`,validate:n=>n>=0&&n<=100?null:`Enter 0 to 100%.`}},{onChange(n,d){n===`battery`?t.battery=d*100:t[n]=d,y(),r()}});function o(n){l$2(`menuMain`).hidden=n!==`main`,l$2(`demoControls`).hidden=n!==`demo`,l$2(`menuBack`).hidden=n===`main`,l$2(`menuTitle`).textContent=n===`main`?`MENU`:`DEMO CONTROLS`,w.closePad()}l$2(`menuBtn`).onclick=()=>(o(`main`),te.openDialog(`menuDialog`)),l$2(`openDemoControls`).onclick=()=>{Object.assign(w.values,{reactorOutput:t.reactorOutput,load:t.load,battery:+(t.battery/100).toFixed(1)}),w.paint(),o(`demo`),i()},l$2(`menuBack`).onclick=()=>o(`main`);function i(){l$2(`menuDialog`).open&&(l$2(`demoReactor`).checked=t.reactorOnline,l$2(`demoDock`).disabled=t.docked,l$2(`demoUndock`).disabled=!t.docked,l$2(`demoUndock`).title=t.sync!==`off`?`Stop power sync before undocking.`:``,l$2(`demoSync`).disabled=!t.attached||t.sync===`disconnecting`,e(`demoSync`,t.sync===`on`?`STOP POWER SYNC`:t.sync===`disconnecting`?`DISCONNECTING \xB7 ${Math.ceil(t.syncRemaining)} s`:`START POWER SYNC`),e(`demoStation`,`${t.docked?`Docked`:`Undocked`} \xB7 umbilical ${t.attached?`attached`:t.docked?`attaching`:`detached`} \xB7 power sync ${t.sync}`))}return l$2(`demoReactor`).onchange=()=>{t.reactorOnline=l$2(`demoReactor`).checked,L(t.reactorOnline?`Reactor online.`:`Reactor offline.`),y(),r()},l$2(`demoDock`).onclick=()=>{t.docked=!0,t.attachRemaining=W,L(`Docked. The umbilical attaches in ten seconds.`),r()},l$2(`demoUndock`).onclick=()=>{if(t.sync!==`off`)return L(`Stop power sync before undocking.`);Object.assign(t,{docked:!1,attached:!1,attachRemaining:0}),L(`Umbilical detached. Undocked.`),y(),r()},l$2(`demoSync`).onclick=()=>{t.attached&&(t.sync===`off`?(t.sync=`on`,L(`Power sync on: station power is available.`)):t.sync===`on`&&(t.sync=`disconnecting`,t.syncRemaining=I,L(`Power sync disconnecting.`)),y(),r())},l$2(`resetDemo`).onclick=()=>le.reload(),y(),r(),ge(()=>(y(),r()),B*1e3),be(p),c.addEventListener(`DOMContentLoaded`,()=>{$()?.page([`battery`]),$()?.onChange(()=>(y(),r())),r()}),te.startClock(),te.guardTouch(),{state:()=>m(l({},t),{readings:l({},s),stationPower:K(),critical:G()}),step:n=>{for(let d=0;d<n;d++)y();r()}}})();R.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var ce=(function(){"use strict";let l=`xmps-demo-habitability`;function L(){try{let M=JSON.parse(oe.getItem(l)||`null`);return M&&typeof M.habitable==`boolean`?M:{habitable:!0}}catch{return{habitable:!0}}}function j(M,U=``){let E=L();if(!(E.habitable===M&&(M||E.cause===U))){try{oe.setItem(l,JSON.stringify({habitable:M,cause:U,at:ve.now()}))}catch{}B()}}let f=null,T=null;function q(){let M=c.createElement(`style`);M.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(M),f=c.createElement(`div`),f.className=`non-habitable`,f.id=`nonHabitable`,f.setAttribute(`role`,`alertdialog`),f.setAttribute(`aria-modal`,`true`),f.setAttribute(`aria-labelledby`,`nonHabitableTitle`),f.hidden=!0,f.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(f)}function B(){if(!f)return;let M=L();if(f.hidden=M.habitable,f.querySelector(`#nonHabitableCause`).textContent=M.cause?M.cause.toUpperCase():``,f.querySelectorAll(`button, a`).forEach(U=>U.remove()),T){let U=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});U.onclick=T,f.append(U)}else f.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));M.habitable||c.querySelectorAll(`dialog[open]`).forEach(U=>U.close())}let W=!1;function I({onRestart:M}={}){T=M||T,f||q(),W||(W=!0,ae(`storage`,U=>{(U.key===l||U.key===null)&&B()})),B()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?I():ae(`DOMContentLoaded`,()=>I())),{KEY:l,read:L,report:j,watch:I}})();R.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var ue=(function(){"use strict";let l=typeof ye<`u`&&ye||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],L=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,j=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,T=l[0].key;function q(){let E=l.flatMap(b=>b.consoles.map(t=>t[0]));return le.pathname.split(`/`).find(b=>E.includes(b))||``}function B(E,b={},t=``){let s=Object.assign(c.createElement(E),b);return t&&(s.innerHTML=t),s}function W(){let E=l.find(s=>s.key===T),b=q();f.querySelector(`h2`).textContent=E.name.toUpperCase(),f.querySelectorAll(`.qs-tabs button`).forEach(s=>s.setAttribute(`aria-selected`,String(s.dataset.division===T))),f.querySelector(`.qs-list`).replaceChildren(...E.consoles.map(([s,$,G])=>{let Y=s===b?B(`div`,{className:`qs-here`},`<b>${$} <em>YOU ARE HERE</em></b><span>${G}</span>`):B(`a`,{href:`../${s}/index.html`},`<b>${$}</b><span>${G}</span>`);return Y.setAttribute(`role`,`listitem`),Y.dataset.console=s,s===b&&Y.setAttribute(`aria-current`,`page`),Y}))}function I(){f=B(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),f.setAttribute(`aria-labelledby`,`quickSwitchTitle`),f.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${j}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${l.map(E=>`<button type="button" role="tab" data-division="${E.key}">${E.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelectorAll(`.qs-tabs button`).forEach(E=>E.addEventListener(`click`,()=>{T=E.dataset.division,W()})),f.addEventListener(`click`,E=>{E.target===f&&f.close()}),c.body.appendChild(f)}function M(E){T=E,W(),c.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function U(){let E=c.getElementById(`menuMain`);if(!E||E.querySelector(`.qs-menu`))return;c.head.appendChild(B(`style`,{textContent:L}));let b=q(),t=B(`div`,{className:`qs-menu`});t.setAttribute(`role`,`group`),t.setAttribute(`aria-labelledby`,`quickSwitchHeading`),t.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let s of l){let $=B(`button`,{type:`button`},`<b>${s.name}</b><span>${s.consoles.length} consoles</span>`);$.dataset.division=s.key,$.setAttribute(`aria-haspopup`,`dialog`),s.consoles.some(G=>G[0]===b)&&$.classList.add(`qs-current`),$.addEventListener(`click`,()=>M(s.key)),t.querySelector(`.qs-divisions`).appendChild($)}E.prepend(t),I()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,U):U(),{divisions:l,open:M}})();R.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var me=(function(){"use strict";let l=`fullscreenToggle`,L=`fullscreenNotice`,f={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},T=`
#${L} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${L}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,q=c.documentElement,B=!1,W=0,I=()=>c.fullscreenElement||c.webkitFullscreenElement||null,M=()=>I()!==null,U=()=>(typeof q.requestFullscreen==`function`||typeof q.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),E=()=>q.requestFullscreen?q.requestFullscreen({navigationUI:`hide`}):q.webkitRequestFullscreen(),b=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),t=(x,F)=>{x&&typeof x.catch==`function`&&x.catch(F)};function s(x,F={},P=``){let D=Object.assign(c.createElement(x),F);return P&&(D.innerHTML=P),D}function $(x,F=`info`){let P=c.getElementById(L);P||(P=s(`div`,{id:L}),c.body.appendChild(P)),P.setAttribute(`role`,F===`error`?`alert`:`status`),P.dataset.kind=F,P.textContent=x,P.hidden=!1,fe(W),W=ie(()=>{P.hidden=!0},7e3)}function G(){B&&(B=!1,$(f.refused,`error`))}function Y(){let x=c.getElementById(`menuDialog`);x?.open&&x.close()}function X(){if(Y(),!U()){$(f.unsupported,`error`);return}B=!0;try{t(E(),G)}catch{G()}}function K(){Y();try{t(b(),()=>{})}catch{}}function J(){let x=c.getElementById(l);if(!x)return;let[F,P]=M()?f.exit:f.enter;x.querySelector(`b`).textContent=F,x.querySelector(`span`).textContent=P}function h(){M()&&B&&$(f.on),B=!1,J()}function y(){let x=c.getElementById(`menuMain`);if(!x||c.getElementById(l))return;c.head.appendChild(s(`style`,{textContent:T}));let F=s(`button`,{type:`button`,id:l},`<b></b><span></span>`);F.addEventListener(`click`,()=>M()?K():X());let P=x.querySelector(`:scope > .qs-menu`);P?P.after(F):x.prepend(F),J(),c.addEventListener(`fullscreenchange`,h),c.addEventListener(`webkitfullscreenchange`,h),c.addEventListener(`fullscreenerror`,G),c.addEventListener(`webkitfullscreenerror`,G)}return typeof xe<`u`&&xe.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,y):y()),{isFullscreen:M,supported:U}})();R.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var pe=(function(){"use strict";let l=`mps-app-mode`,L=`mpsBackToStations`,f=new URL(`../`,le.href),T=new URL(`app/`,f).href,q=new Set([f.href,new URL(`index.html`,f).href]),B=h=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${h})`).matches;function W(){return B(`standalone`)||navigator.standalone===!0?!0:B(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function I(){try{return he.getItem(l)===`1`}catch{return!1}}function M(){try{he.setItem(l,`1`)}catch{}}let U=h=>h.startsWith(f.href);function E(h){if(!h.href||h.id===L)return!1;let y=h.href.split(`#`)[0];return q.has(y)?(h.href=T,h.removeAttribute(`target`),!0):h.target===`_blank`&&U(h.href)?(h.removeAttribute(`target`),!0):!1}let b=`
#${L} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${L}:hover, #${L}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${L} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function t(){let h=c.createElement(`a`);return h.id=L,h.href=T,h.setAttribute(`aria-label`,`Back to stations`),h.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,h}function s(h){if(h.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...h.childNodes].some(x=>x.nodeType===Node.TEXT_NODE&&x.textContent.trim()))return!0;let y=getComputedStyle(h);return(x=>x&&x!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(x))(y.backgroundColor)||y.backgroundImage!==`none`||parseFloat(y.borderTopWidth)>0||parseFloat(y.borderLeftWidth)>0}function $(h,y,H,x){if(h.left<x.left||h.top<x.top||h.right>ee.innerWidth-x.right||h.bottom>ee.innerHeight-x.bottom)return!0;let F=[h.left+2,(h.left+h.right)/2,h.right-2],P=[h.top+2,(h.top+h.bottom)/2,h.bottom-2];for(let D of F)for(let e of P)for(let a of c.elementsFromPoint(D,e)){if(a===y||y.contains(a)||H&&a.contains(H))continue;if(a===c.documentElement||a===c.body)break;let u=a.getBoundingClientRect();if(!(u.width>=ee.innerWidth*.6||u.height>=ee.innerHeight*.6)&&s(a))return!0}return!1}function G(h){let y=[h,...h.querySelectorAll(`*`)].filter(D=>D!==h||D.childElementCount===0).filter(D=>D.matches(`img, svg, canvas`)||[...D.childNodes].some(e=>e.nodeType===Node.TEXT_NODE&&e.textContent.trim())).map(D=>D.getBoundingClientRect()).filter(D=>D.width&&D.height);if(!y.length)return h.getBoundingClientRect();let H=Math.min(...y.map(D=>D.left)),x=Math.max(...y.map(D=>D.right)),F=Math.min(...y.map(D=>D.top)),P=Math.max(...y.map(D=>D.bottom));return{left:H,right:x,top:F,bottom:P,width:x-H,height:P-F}}function Y(){let h=c.createElement(`div`);h.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,c.body.appendChild(h);let y=getComputedStyle(h),H={top:parseFloat(y.paddingTop)||0,right:parseFloat(y.paddingRight)||0,bottom:parseFloat(y.paddingBottom)||0,left:parseFloat(y.paddingLeft)||0};return h.remove(),H}function X(h){let y=h.offsetWidth,H=h.offsetHeight,x=c.querySelector(`.brand`),F=Y(),P=[];if(x){let e=G(x),a=Math.max(F.top+8,e.top+(e.height-H)/2);P.push({left:e.right+8,top:a},{left:e.left-8-y,top:a})}P.push({left:F.left+8,top:ee.innerHeight-F.bottom-H-8},{left:F.left+8,top:F.top+8});for(let e of P){let a={left:e.left,top:e.top,right:e.left+y,bottom:e.top+H};if(h.style.left=`${e.left}px`,h.style.top=`${e.top}px`,!$(a,h,x,F))return e}let D=P[P.length-2];return h.style.left=`${D.left}px`,h.style.top=`${D.top}px`,D}function K(){M(),c.querySelectorAll(`a[href]`).forEach(E),c.addEventListener(`click`,H=>{let x=H.target instanceof Element?H.target.closest(`a[href]`):null;x&&E(x)},!0);let h=c.createElement(`style`);h.textContent=b,c.head.appendChild(h);let y=t();c.body.appendChild(y),X(y),ae(`load`,()=>X(y)),ie(()=>X(y),600),ae(`resize`,()=>X(y)),ae(`orientationchange`,()=>ie(()=>X(y),200))}let J=W()||I();return J&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,K):K()),{active:J,picker:T}})();R.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var ne=(function(){"use strict";let l$3={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},L=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],j=1e4,f=`shipsim.demo.combat`,T={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},q=()=>({critical:{},places:Object.fromEntries(Object.entries(T).filter(([,o])=>o).map(([o])=>[o,{raised:!0,strength:j}]))}),B=[],W=L.map(o=>o.key),I=M();function M(){try{let o=JSON.parse(oe.getItem(f)||`null`);if(o&&typeof o==`object`)return{critical:o.critical||{},places:o.places||{}}}catch{}return q()}function U(){try{oe.setItem(f,JSON.stringify(I))}catch{}E()}function E(){for(let o of B)try{o(I)}catch(i){console.error(i)}N()}ee.addEventListener(`storage`,o=>{o.key===f&&(I=M(),E())});let b=o=>l$3[o]??o,t=o=>L.find(i=>i.key===o),s=o=>(I.critical[o]||[]).filter(i=>t(o)?.effects.includes(i)),$=(o,i)=>s(o).includes(i),G=o=>{let i=s(o);return i.length?`CRITICAL: ${i.map(b).join(`; `)}`:``},Y=o=>o.filter(i=>s(i).length).map(i=>`CRITICAL \xB7 ${t(i).name}: ${s(i).map(b).join(`; `)}`);function X(o,i){let n=(i||[]).filter(d=>t(o)?.effects.includes(d));n.length?I.critical[o]=n:delete I.critical[o],U()}function K(o,i){let n=s(o);X(o,n.includes(i)?n.filter(d=>d!==i):[...n,i])}function J(){I.critical={},U()}function h(o,i=3){let n=I.places[o];return!n||!n.raised&&n.strength>=j?null:{name:o,raised:!!n.raised,strength:n.strength,maxStrength:j,radiusKm:i}}let y=o=>{let i=`${Math.round(o.maxStrength>0?o.strength/o.maxStrength*100:0)}%`;return o.raised&&o.strength>0?`SHIELD UP ${i}`:o.raised?`SHIELD DRAINED`:`SHIELD DOWN ${i}`},H=o=>{let i=h(o);return!!i&&i.raised&&i.strength>0};function x(o,i,n=j){I.places[o]={raised:!!i,strength:Math.max(0,Math.min(j,n))},U()}function F(o,i=!1){o in T||(T[o]=!!i,i&&!(o in I.places)?(I.places[o]={raised:!0,strength:j},U()):N())}function P(){I=q(),U()}function D(o){return B.push(o),()=>B.splice(B.indexOf(o),1)}function e(o){W=o.filter(t),N()}let a=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,u=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,g=null,v=``;function p(o,i={},n=``){let d=Object.assign(c.createElement(o),i);return n&&(d.innerHTML=n),d}function C(o){let i=p(`div`,{className:`dc-comp`+(s(o.key).length?` dc-hit`:``)});i.dataset.component=o.key,i.appendChild(p(`b`,{textContent:o.name.toUpperCase()}));let n=p(`div`,{className:`dc-effects`});for(let d of o.effects){let S=p(`button`,{type:`button`,textContent:b(d)});S.dataset.effect=d,S.setAttribute(`aria-pressed`,String($(o.key,d))),S.addEventListener(`click`,()=>K(o.key,d)),n.appendChild(S)}return i.appendChild(n),i}function O(o){let i=I.places[o]||{raised:!1,strength:j},n=p(`div`,{className:`dc-comp`});n.dataset.place=o,n.appendChild(p(`b`,{textContent:`${o.toUpperCase()} \xB7 ${y(m(l({},i),{maxStrength:j}))}`}));let d=p(`div`,{className:`dc-effects`});for(let[S,m,k]of[[`Raise`,!0,j],[`Drain`,!0,0],[`Lower`,!1,j]]){let z=p(`button`,{type:`button`,textContent:S});z.dataset.shield=S.toLowerCase(),z.setAttribute(`aria-pressed`,String(!!i.raised===m&&i.strength===k)),z.addEventListener(`click`,()=>x(o,m,k)),d.appendChild(z)}return n.appendChild(d),n}function N(){if(!g)return;let o=JSON.stringify([I,W,Object.keys(T)]);if(o===v)return;v=o;let i=g.querySelector(`.dc-list`),n=L.filter(m=>W.includes(m.key)),d=L.filter(m=>!W.includes(m.key)),S=[...new Set([...Object.keys(T),...Object.keys(I.places)])];i.replaceChildren(...n.map(C),...d.length?[p(`h3`,{textContent:n.length?`OTHER COMPONENTS`:`COMPONENTS`}),...d.map(C)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...S.map(O))}function A(){N(),c.getElementById(`menuDialog`)?.close(),g.open||g.showModal()}function r(){let o=c.getElementById(`menuMain`);if(!o||o.querySelector(`#openCritical`))return;c.head.appendChild(p(`style`,{textContent:a})),g=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),g.setAttribute(`aria-labelledby`,`criticalTitle`),g.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${u}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,g.querySelector(`.mhead button`).addEventListener(`click`,()=>g.close()),g.querySelector(`#criticalClear`).addEventListener(`click`,J),g.querySelector(`#criticalReset`).addEventListener(`click`,()=>{I.places=q().places,U()}),g.addEventListener(`click`,d=>{d.target===g&&g.close()}),c.body.appendChild(g);let i=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);i.setAttribute(`aria-haspopup`,`dialog`),i.addEventListener(`click`,A);let n=o.querySelector(`.qs-menu`);n?n.after(i):o.prepend(i)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,r):r();let w={EFFECTS:l$3,COMPONENTS:L,PLACE_MAX:j,text:b,component:t,critical:s,has:$,banner:G,lines:Y,set:X,toggle:K,clearCritical:J,placeShield:h,placeShieldText:y,shielded:H,setPlaceShield:x,registerPlace:F,reset:P,onChange:D,page:e,open:A};return ee.DemoCombat=w,w})();return ee.DemoCombat!==void 0&&(ne=ee.DemoCombat),{ConsoleUI:[()=>te,l=>{te=l}],BatteryControl:[()=>de,l=>{de=l}],Habitability:[()=>ce,l=>{ce=l}],QuickSwitch:[()=>ue,l=>{ue=l}],FullscreenMenu:[()=>me,l=>{me=l}],AppShell:[()=>pe,l=>{pe=l}],DemoCombat:[()=>ne,l=>{ne=l}]}}export{He as background,Ge as css,$e as folder,Ye as markup,We as rootAttributes,Ve as run,Ke as scripts,ze as slug,je as webgl};