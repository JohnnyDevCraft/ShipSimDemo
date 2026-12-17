import{n as m,t as l}from"./main-6MZKFHXQ.js";var Dt=`DotBay`;var Ot=`dotbay`;var At=!0;var $t=!1;var Lt={class:`dotbay`};var Mt=`/* Shared/console.css */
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

/* DotBay/styles.css */
/* DOT Bay Control. The shared console look is in ../Shared/console.css; this adds the bay schematic (in the
   drawing style of Battery and Docking Control), the bay, DOT and components panels, and the dialogs. Landscape. */
:root { --left-w: 17rem; --right-w: 18rem; --advisory-h: 2.4rem; }
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.thead h2, .thead small { white-space: nowrap; }
.thead { gap: 0.6rem; }
.bay-state span { white-space: nowrap; }
[data-level="ok"]:is(.bay-state, .chip) { color: var(--green); }
[data-level="off"]:is(.bay-state, .chip), [data-level="bad"]:is(.bay-state, .chip) { color: #ff8f9b; }
[data-level="warn"].chip { color: var(--amber); }
[data-level="busy"].chip { color: var(--cyan); }

.mps-console.dotbay {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 Bay schematic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#schematic {
  position: fixed; z-index: 1;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); top: calc(calc(var(--top-h) + 0.5rem) + var(--mps-safe-top, 0px));
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(calc(100 * var(--mps-vh, 1dvh)) - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#schematic text { font-variant-numeric: tabular-nums; }
.s-label { fill: var(--muted); font-size: 17px; font-weight: 600; letter-spacing: 2.4px; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; transition: stroke 0.3s; }
.s-pipe { fill: #11304f; stroke: #4b86b8; stroke-width: 2; }
.s-channel { fill: #020a14; }
.s-stream { fill: none; stroke-width: 8; stroke-linecap: round; stroke-dasharray: 8 16; transition: opacity 0.3s; }
.s-stream.power { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
.s-stream.idle { opacity: 0; }
.feed { fill: none; stroke: #20476d; stroke-width: 14; }
.cradle { cursor: pointer; outline: none; }
/* Only the cradle takes the tap: WebKit lets a hidden label in one cradle cover its neighbour. */
.cradle text, .cradle .dot, .cradle .pad, .cradle .battery-track, .cradle .battery-fill { pointer-events: none; }
.cradle:focus-visible .cradle-shell { stroke: var(--cyan); stroke-width: 3; }
.cradle[data-selected="true"] .cradle-shell { stroke: var(--cyan); stroke-width: 3; filter: drop-shadow(0 0 8px rgba(79, 214, 255, 0.5)); }
.cradle[data-selected="true"] .s-label { fill: var(--cyan); }
.pad { fill: url(#padGlow); stroke: rgba(79, 214, 255, 0.5); stroke-width: 1.5; }
.beam { fill: url(#beamGlow); opacity: 0; pointer-events: none; }
.dot { transition: opacity 0.2s; }
.dot-body { fill: #1a4a78; stroke: #7cc8ff; stroke-width: 3; }
.visor { fill: #7ff0ff; filter: drop-shadow(0 0 4px #4fd6ff); }
.arms { stroke: #7cc8ff; stroke-width: 6; stroke-linecap: round; }
.dot-lamp { fill: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.cradle[data-state="charging"] .dot-lamp { fill: var(--amber); filter: drop-shadow(0 0 4px var(--amber)); }
.empty-label { fill: var(--cyan); font-size: 16px; font-weight: 700; letter-spacing: 2.4px; opacity: 0; }
.cradle[data-state="stranded"] .empty-label { fill: #ff8f9b; }
.battery-track { fill: rgba(90, 140, 190, 0.22); }
.battery-fill { fill: var(--green); transition: width 0.3s; }
.battery-fill[data-level="low"] { fill: var(--red); }
.cradle[data-state="charging"] .battery-fill { fill: var(--amber); }
.state-text { fill: var(--text); font-size: 16px; font-weight: 700; letter-spacing: 2px; }
.cradle[data-state="repairing"] .state-text, .cradle[data-state="beaming"] .state-text { fill: var(--cyan); }
.cradle[data-state="charging"] .state-text { fill: var(--amber); }
.cradle[data-state="ready"] .state-text { fill: var(--green); }
.cradle[data-state="stranded"] .state-text { fill: #ff8f9b; }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bay, .selected-dot, .components { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.65rem; padding: 0.9rem 1rem 1rem; }
.components { flex: 0 1 auto; min-height: 0; grid-template-rows: auto minmax(0, 1fr); }
.rows div { padding: 0.36rem 0; }
.rows dt { flex: none; }
.rows dd { min-width: 0; overflow-wrap: anywhere; text-align: right; font-size: 0.8rem; }
.group { display: grid; gap: 0.4rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.ghead { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; }
.ghead b { font-size: 1rem; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
.sub { font-size: 0.64rem; color: var(--muted); letter-spacing: 0.03em; }
.meter { position: relative; height: 0.55rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); }
.meter i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 1rem; background: linear-gradient(90deg, var(--blue-hi), var(--cyan)); box-shadow: 0 0 0.5rem var(--cyan); transition: width 0.3s; }
.meter .mark { position: absolute; top: -0.25rem; bottom: -0.25rem; width: 2px; background: var(--muted); }
.battery-bar i { background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.battery-bar i[data-level="low"] { background: var(--red); box-shadow: 0 0 0.5rem var(--red); }
/* Damaged components get a detail line (DOTs on it, time left); repaired ones are a single compact row. */
.component-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.42rem; min-height: 0; overflow: auto; scrollbar-width: none; align-content: start; }
.component-list::-webkit-scrollbar { display: none; }
.component-list li { display: grid; gap: 0.2rem; }
.component-list li[data-level="ok"] .crow.sub { display: none; }
.crow { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; font-size: 0.76rem; }
.crow b { font-size: 0.78rem; font-variant-numeric: tabular-nums; }
.crow.sub { font-size: 0.6rem; }
.cname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.component-list .bar { height: 0.32rem; }
.component-list li[data-level="ok"] { opacity: 0.6; }
.component-list li[data-level="ok"] .bar i { background: var(--green); box-shadow: none; }
.component-list li[data-level="warn"] b { color: var(--amber); }
.component-list li[data-level="warn"] .bar i { background: var(--amber); box-shadow: 0 0 0.4rem var(--amber); }
.component-list li[data-level="bad"] b { color: #ff8f9b; }
.component-list li[data-level="bad"] .bar i { background: var(--red); box-shadow: 0 0 0.4rem var(--red); }
.cdots { display: flex; gap: 0.25rem; align-items: center; }
.cdots i { display: inline-grid; place-items: center; width: 1rem; height: 1rem; border-radius: 0.25rem; font-style: normal; font-size: 0.56rem; font-weight: 700; color: #02101c; background: var(--cyan); }
.cdots i[data-state="charging"], .cdots i[data-state="ready"] { background: var(--amber); }
.cdots i[data-state="beaming"] { background: #9fd0ff; }
.cdots i[data-state="stranded"] { background: var(--red); }

/* \u2500\u2500 Advisory and bottom bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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
.dock { padding: 0.75rem 2.1rem 0; }
.dock button { min-width: 5.4rem; }
.col.left, .col.right { bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); }
.dock button[data-level="on"] { color: var(--green); }
.dock button[data-level="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[data-level="ready"] { color: var(--cyan); }
.dock button[data-level="ready"] .ring { border-color: var(--cyan); animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { box-shadow: 0 0 1.1rem var(--glow); } 50% { box-shadow: 0 0 0.3rem var(--glow); } }
.dock button[data-level="off"] { color: #ff8f9b; }
.dock button[data-level="off"] .ring { border-color: rgba(255, 90, 90, 0.7); background: radial-gradient(circle, rgba(110, 24, 30, 0.7), rgba(28, 6, 8, 0.85)); box-shadow: 0 0 1rem rgba(255, 70, 85, 0.35); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#assignDialog { width: min(50rem, 94vw); }
.assign-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; padding: 0.4rem 0 1rem; }
.assign { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.6rem; align-items: baseline; padding: 0.7rem 0.8rem; text-align: left; }
.assign span { font-size: 0.85rem; }
.assign b { font-size: 1.1rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.assign small { grid-column: 1 / -1; font-size: 0.64rem; color: var(--muted); letter-spacing: 0.03em; }
.assign[data-level="warn"] b { color: var(--amber); }
.assign[data-level="bad"] b { color: #ff8f9b; }
.assign[aria-pressed="true"] { border-color: var(--cyan); background: rgba(14, 60, 96, 0.9); box-shadow: 0 0 1rem var(--glow); }
.placeholder { grid-column: 1 / -1; margin: 0; padding: 2rem; text-align: center; border: 1px dashed var(--edge-soft); border-radius: 0.7rem; color: var(--muted); }
#diagnosticsDialog { width: min(44rem, 94vw); }
.dot-table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; font-size: 0.82rem; }
.dot-table th { text-align: left; font-size: 0.66rem; letter-spacing: 0.12em; color: var(--muted); font-weight: 600; padding: 0.4rem 0.5rem; border-bottom: 1px solid var(--edge-soft); }
.dot-table td { padding: 0.4rem 0.5rem; border-bottom: 1px solid var(--edge-soft); font-variant-numeric: tabular-nums; }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.field-select { display: grid; gap: 0.3rem; }
.seg button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.5); }

/* \u2500\u2500 Combat (Beta9): critical damage, units out of action, station drones (the live console's look) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.crits { display: flex; flex-wrap: wrap; gap: 0.25rem; min-width: 0; }
.crit { display: inline-block; max-width: 100%; padding: 0.1rem 0.4rem; border: 1px solid rgba(255, 79, 79, 0.7); border-radius: 0.3rem; background: rgba(110, 20, 28, 0.55); font-style: normal; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.04em; line-height: 1.35; color: #ffb3bb; overflow-wrap: anywhere; }
.crits[hidden] { display: none; }
.component-list li[data-critical="true"] .cname { color: #ffb3bb; }
.component-list li[data-critical="true"][data-level="ok"] { opacity: 1; }
.assign .crits { grid-column: 1 / -1; }
.bay-crits { padding-top: 0.2rem; }
.cradle[data-state="disabled"] .state-text { fill: #ff8f9b; }
.cradle[data-state="disabled"] .cradle-shell { stroke: rgba(255, 79, 79, 0.55); stroke-dasharray: 10 8; }
.cradle[data-state="disabled"] .dot-lamp { fill: var(--red); filter: drop-shadow(0 0 4px var(--red)); }
.cradle[data-state="disabled"] .job-text { fill: #ff8f9b; }
.cdots i.station-chip { width: auto; padding: 0 0.25rem; color: var(--amber); background: transparent; border: 1px solid var(--amber); }
.station-drones { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.45rem; padding: 0.8rem 1rem 0.85rem; border-color: rgba(255, 182, 72, 0.55); }
.station-drones[hidden] { display: none; }
.station-drones .chip { color: var(--amber); }
.station-drones .snote { margin: 0; font-size: 0.64rem; letter-spacing: 0.03em; color: var(--amber); }
.station-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.3rem; }
.station-list li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 0.5rem; align-items: baseline; font-size: 0.74rem; }
.station-list .sunits { font-size: 0.62rem; color: var(--muted); white-space: nowrap; }
.station-list b { font-size: 0.74rem; font-weight: 600; color: var(--amber); font-variant-numeric: tabular-nums; white-space: nowrap; }
.station-list .sidle { display: block; font-size: 0.66rem; color: var(--muted); }
`;var Nt=`<!-- The bay: four charging cradles on the bay's power bus. Each holds a DOT (Diagnostic and Operational
     Technician) charging or ready, or stands empty while its DOT is out repairing. Tap a cradle to pick its DOT. -->
<svg id="schematic" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" role="group" aria-label="The DOT bay: four charging cradles on the bay power bus. Select a cradle to pick its DOT.">
  <defs>
    <linearGradient id="padGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(79,214,255,0)"/><stop offset="1" stop-color="rgba(79,214,255,0.45)"/></linearGradient>
    <linearGradient id="beamGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(200,240,255,0)"/><stop offset=".5" stop-color="rgba(200,240,255,0.55)"/><stop offset="1" stop-color="rgba(120,210,255,0.15)"/></linearGradient>
  </defs>
  <text class="s-label" x="500" y="40" text-anchor="middle">DOT BAY \xB7 BAY POWER BUS</text>
  <rect x="40" y="58" width="920" height="40" rx="10" class="s-pipe"/>
  <rect x="40" y="68" width="920" height="20" class="s-channel"/>
  <path id="busStream" d="M44 78H956" class="s-stream power idle"/>
  <g id="cradles"></g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">DOT BAY CONTROL</div>
    <div class="scan-caption" id="caption">DIAGNOSTIC AND OPERATIONAL TECHNICIANS \xB7 REPAIRS</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state bay-state" id="stateBox" title="Bay state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 7.5v9L12 21 4 16.5v-9Z"/><circle cx="12" cy="12" r="2.5"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the bay -->
<div class="col left">
  <section class="panel bay" aria-label="DOT bay">
    <div class="thead"><h2>BAY</h2><small id="bayChip" class="chip">\u2014</small></div>
    <div class="group"><div class="ghead"><small>POWER DRAW</small><b id="powerValue">\u2014</b></div><div class="meter"><i id="powerFill"></i><span class="mark" id="idleMark"></span></div><small class="sub" id="powerNote">\u2014</small></div>
    <dl class="rows">
      <div><dt>READY</dt><dd id="readyCount">\u2014</dd></div>
      <div><dt>CHARGING</dt><dd id="chargingCount">\u2014</dd></div>
      <div><dt>DEPLOYED</dt><dd id="deployedCount">\u2014</dd></div>
      <div><dt>TRANSPORTER</dt><dd id="transporterRow">\u2014</dd></div>
    </dl>
    <div class="crits bay-crits" id="bayCritical" data-testid="bay-critical" aria-label="The bay's critical damage" hidden></div>
  </section>
  <section class="panel selected-dot" id="dotPanel" aria-label="Selected DOT">
    <div class="thead"><h2 id="dotTitle">DOT 1</h2><small id="dotState" class="chip">\u2014</small></div>
    <div class="group"><div class="ghead"><small>BATTERY</small><b id="dotBattery">\u2014</b></div><div class="bar battery-bar"><i id="dotBatteryFill"></i></div><small class="sub" id="dotBatteryNote">\u2014</small></div>
    <dl class="rows">
      <div><dt>ASSIGNED TO</dt><dd id="dotAssignment">\u2014</dd></div>
      <div><dt>LOCATION</dt><dd id="dotLocation">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: the ship's components -->
<div class="col right">
  <!-- A docked ship's station drones (Combat CL-B9-8): the station's, twice as fast, not under the crew's control \u2014 no controls here. -->
  <section class="panel station-drones" id="stationPanel" data-testid="station-drones" aria-label="Station repair drones" hidden>
    <div class="thead"><h2>STATION DRONES</h2><small id="stationChip" class="chip">\u2014</small></div>
    <p class="snote" id="stationNote">\u2014</p>
    <ul class="station-list" id="stationList"></ul>
  </section>
  <section class="panel components" aria-label="Ship components">
    <div class="thead"><h2>COMPONENTS</h2><small id="componentsChip" class="chip">\u2014</small></div>
    <ul class="component-list" id="componentList"></ul>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="DOT bay functions">
  <button type="button" id="assignBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.8-.8-2.2Z"/></svg></span><span id="assignLabel">ASSIGN DOT</span></button>
  <button type="button" id="sendBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h12M11 6l6 6-6 6"/><path d="M20 5v14"/></svg></span><span id="sendLabel">SEND NOW</span></button>
  <button type="button" id="recallBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/></svg></span>RECALL DOT</button>
  <button type="button" id="recallAllBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/><path d="M14 4h6M17 1v6"/></svg></span>RECALL ALL</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="bayBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.3 7.2a8 8 0 1 0 11.4 0"/></svg></span><span id="bayLabel">BAY ONLINE</span></button>
  <button type="button" id="diagnosticsBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Assign the selected DOT to a component -->
<dialog id="assignDialog" class="modal wide-modal" aria-labelledby="assignTitle">
  <div class="mhead"><h2 id="assignTitle">ASSIGN DOT</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <p class="mstatus" id="assignStatus"></p>
  <div class="assign-grid" id="assignGrid"></div>
  <p class="mnote">Repair time is the component's time for one DOT, divided by the DOTs working on it. A DOT repairs for about five minutes on a battery, then beams home to recharge and beams back on its own.</p>
</dialog>

<!-- Diagnostics -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <table class="dot-table"><thead><tr><th>DOT</th><th>STATE</th><th>BATTERY</th><th>ASSIGNED</th></tr></thead><tbody id="dotRows"></tbody></table>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fictional model; times and power are provisional gameplay values.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Damage a component, and the demo clock</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Four DOTs charged in the bay, four components damaged</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>DAMAGE</h3>
        <label class="field-select"><small>COMPONENT</small><select id="demoComponent" aria-label="Component"></select></label>
        <div class="field" data-field="integrity"><div><small>INTEGRITY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <button type="button" id="demoRandom" class="wide">DAMAGE AT RANDOM</button>
        <p class="mnote">Stands in for combat damage, faults and wear.</p>
      </div>
      <div class="msection">
        <h3>STATION</h3>
        <label class="switch"><input type="checkbox" id="demoStation"><span></span>Docked at Earth Orbital Station: its repair drones at work</label>
      </div>
      <div class="msection">
        <h3>DEMO CLOCK</h3>
        <div class="seg" role="group" aria-label="Demo clock"><button type="button" data-speed="1">\xD71</button><button type="button" data-speed="10">\xD710</button><button type="button" data-speed="60">\xD760</button></div>
        <p class="mnote">Repairs take minutes; speed the clock to watch DOTs run down, beam home, recharge and go back.</p>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var Bt=[`Shared/console-ui.js`,`Shared/habitability.js`,`Shared/dot-bay-report.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`DotBay/dotbay.js`];function It(q){var de=q.globals.window;q.globals.self;q.globals.globalThis;q.globals.top;q.globals.parent;var m$1=q.globals.document,Fe=q.globals.location;q.globals.history;var we=q.globals.localStorage,He=q.globals.sessionStorage,Ce=q.globals.setTimeout,Ge=q.globals.setInterval,We=q.globals.clearTimeout;q.globals.clearInterval;var Ue=q.globals.requestAnimationFrame;q.globals.cancelAnimationFrame;var ye=q.globals.addEventListener,it=q.globals.removeEventListener;q.globals.dispatchEvent;q.globals.open;q.globals.Audio;q.globals.AudioContext;q.globals.webkitAudioContext;q.globals.fetch;var Ee=q.globals.performance,ke=q.globals.Date,Ae=q.globals.MPS_CLOCK,Ye=q.globals.MPS_STATIONS,Ke=q.globals.MPS_DISPLAY,$e=q.globals.module;q.globals.exports;q.globals.define;var pe,Me,ue,Ne,Be,Ie,ce,De,Le;q.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var pe=(function(){"use strict";let a=t=>m$1.getElementById(t),E=(t,i,p)=>Math.min(p,Math.max(i,t)),te=()=>parseFloat(getComputedStyle(m$1.documentElement).fontSize)||16;function v(){L(),Ge(L,1e3)}let Y=null;function V(t){let i=a(`notice`);i.textContent!==t&&(i.textContent=t),i.classList.add(`show`),We(Y),Y=Ce(()=>i.classList.remove(`show`),4500)}let G=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,X={LY:G,BKM:1e9,MKM:1e6,KM:1};function z(t){return t>=G*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function w(t){let i=z(t),p=t/X[i];return(p>=100?p.toLocaleString(void 0,{maximumFractionDigits:0}):p.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function x(t){let i=z(t),p=t/X[i],f={LY:p===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return p.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+f}let O=t=>NavWorld.courseLabel(t),H=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function K(t,i){let{min:p,max:f,step:k}=i,u=i.value,D=Infinity,j=-Infinity,W=!1,B=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=b=>t.querySelector(`.vs-`+b),M=b=>f===p?0:(b-p)/(f-p);function l(b){let C=k?Math.round((b-p)/k)*k+p:b;return E(+C.toFixed(6),Math.max(p,j),Math.min(f,D))}function s(){let b=M(u)*100;d(`thumb`).style.bottom=b+`%`,d(`fill`).style.height=b+`%`,d(`limit`).hidden=!(D<f),D<f&&(d(`limit`).style.height=(1-M(D))*100+`%`),d(`floor`).hidden=!(j>p),j>p&&(d(`floor`).style.height=M(j)*100+`%`),d(`value`).textContent=i.label?i.label(u):``,t.setAttribute(`aria-valuemin`,p),t.setAttribute(`aria-valuemax`,f),t.setAttribute(`aria-valuenow`,+u.toFixed(4)),t.setAttribute(`aria-valuetext`,i.format?i.format(u):String(u)),t.setAttribute(`aria-disabled`,String(W)),t.tabIndex=W?-1:0,t.querySelectorAll(`.vs-tick`).forEach(C=>C.classList.toggle(`current`,Math.abs(+C.dataset.value-u)<1e-6))}function y(b,C){if(b=l(b),b===u)return s();u=b,s(),C&&i.onInput?.(u)}function I(b){let C=d(`body`).getBoundingClientRect();y(p+E(1-(b.clientY-C.top)/C.height,0,1)*(f-p),!0)}t.addEventListener(`pointerdown`,b=>{W||(b.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(b.pointerId),B=!0,I(b))}),t.addEventListener(`pointermove`,b=>B&&I(b));for(let b of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(b,()=>B=!1);t.addEventListener(`keydown`,b=>{if(W)return;let C=i.keyStep||k,ee={ArrowUp:C,ArrowRight:C,ArrowDown:-C,ArrowLeft:-C,PageUp:C*5,PageDown:-C*5};if(b.key in ee)y(u+ee[b.key],!0);else if(b.key===`Home`)y(p,!0);else if(b.key===`End`)y(f,!0);else return;b.preventDefault()});function ne(b){d(`scale`).replaceChildren(...b.map(C=>{let ee=m$1.createElement(`div`);return ee.className=`vs-tick`+(C.label?` major`:``),ee.style.bottom=M(C.value)*100+`%`,ee.dataset.value=C.value,C.label&&ee.append(Object.assign(m$1.createElement(`b`),{textContent:C.label})),ee})),s()}return s(),{get value(){return u},set:b=>y(b,!1),setRange(b,C){p=b,f=C,u=l(u),s()},setLimit(b){b!==D&&(D=b,u=l(u),s())},setFloor(b){b!==j&&(j=b,u=l(u),s())},setDisabled(b){b!==W&&(W=b,s())},setTicks:ne}}function P(t,i){let p=String(i.value??``),f=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let k=t.querySelector(`[data-entry]`),u=t.querySelector(`.keypad-error`),D=()=>k.textContent=p||`0`;function j(d){u.textContent=``,d===`CLR`?p=``:d===`⌫`?p=f?``:p.slice(0,-1):d===`±`?i.signed&&(p=p.startsWith(`-`)?p.slice(1):`-`+p):(f&&(p=p.startsWith(`-`)&&i.signed?`-`:``),d===`.`?!p.includes(`.`)&&(i.decimals??3)>0&&(p+=p.replace(`-`,``)?`.`:`0.`):p.replace(/[-.]/g,``).length<10&&(!p.includes(`.`)||p.split(`.`)[1].length<(i.decimals??3))&&(p+=d)),f=!1,D()}let W=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...W.map(d=>{if(!d)return m$1.createElement(`span`);let M=Object.assign(m$1.createElement(`button`),{type:`button`,textContent:d});return M.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),M.onclick=()=>j(d),d===`⌫`&&(M.style.gridColumn=`span 2`),M}));function B(){let d=Number(p),M=p===``||p===`-`||!Number.isFinite(d)?`Enter a number.`:i.validate?.(d);if(M)return u.textContent=M;i.onSave(d)}t.querySelector(`[data-save]`).onclick=B,t.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))j(d.key);else if(d.key===`Backspace`)j(`⌫`);else if(d.key===`-`&&i.signed)j(`±`);else if(d.key===`Enter`)B();else return;d.preventDefault()},D(),t.querySelector(`[data-save]`).focus()}function $(t,i,p={}){t.setAttribute(`inputmode`,`none`);let f=Object.assign(m$1.createElement(`div`),{className:`search-keys`,hidden:!0});f.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let k=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],u=f.querySelector(`.search-status`),D=()=>u.textContent=p.status?p.status():``;function j(s){let y=t.selectionStart??t.value.length,I=t.selectionEnd??t.value.length;t.setRangeText(s,y,I,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function W(){let s=t.selectionStart??t.value.length,y=t.selectionEnd??t.value.length;s===y&&s>0?t.setRangeText(``,s-1,y,`end`):s!==y&&t.setRangeText(``,s,y,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function B(s){if(s===`DONE`)return M();s===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?W():j(s===`SPACE`?` `:p.upper?s:s.toLowerCase())}f.querySelector(`.search-rows`).replaceChildren(...k.map(s=>{let y=Object.assign(m$1.createElement(`div`),{className:`search-row`});return y.replaceChildren(...[...s].map(I=>{let ne=Object.assign(m$1.createElement(`button`),{type:`button`,textContent:I===`SPACE`?``:I});return ne.dataset.key=I,ne.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[I]||I),I===`DONE`&&(ne.className=`primary`),ne.addEventListener(`pointerdown`,b=>b.preventDefault()),ne.addEventListener(`mousedown`,b=>b.preventDefault()),ne.onclick=()=>B(I),ne})),y})),i.after(f);function d(){!f.hidden||p.enabled&&!p.enabled()||(i.hidden=!0,f.hidden=!1,D())}function M(){f.hidden=!0,i.hidden=!1,t.blur(),p.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(D)),t.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),M())}),{show:d,hide:M,reset:()=>{f.hidden=!0,i.hidden=!1},element:f}}function J(t){let i=a(t);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function Z(){m$1.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>J(t.dataset.open)),m$1.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),m$1.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,i=>{i.target===t&&t.close()}))}function ae(t,i,{onChange:p}={}){let f=Object.fromEntries(Object.entries(i).map(([B,d])=>[B,d.value])),k=t.querySelector(`.fields-view`),u=m$1.createElement(`div`);u.hidden=!0,k.after(u);let D=k.querySelector(`[data-error]`);function j(){u.hidden=!0,k.hidden=!1}function W(){for(let[B,d]of Object.entries(i))t.querySelector(`[data-field="${B}"] [data-value]`).textContent=d.format(f[B])}for(let[B,d]of Object.entries(i))t.querySelector(`[data-field="${B}"] [data-edit]`).onclick=()=>{D.textContent=``,k.hidden=!0,u.hidden=!1,P(u,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:f[B],onSave(M){f[B]=M,j(),W(),p?.(B,M)},onCancel:j}))};return t.addEventListener(`cancel`,B=>{u.hidden||(B.preventDefault(),j())}),t.addEventListener(`close`,j),W(),{values:f,paint:W,error:B=>D&&(D.textContent=B),closePad:j}}function r(t,i,p,f){let k=p,u=()=>t.querySelectorAll(`[${i}]`).forEach(D=>D.classList.toggle(`active`,D.getAttribute(i)===k));return t.querySelectorAll(`[${i}]`).forEach(D=>D.onclick=()=>{k=D.getAttribute(i),u(),f?.(k)}),u(),{get value(){return k}}}let U=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,g=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function S(t,i,p,f){let k=m$1.createElement(`canvas`);k.width=t*p,k.height=i*p;let u=k.getContext(`2d`);u.scale(p,p);let D=7,j=()=>((D=D*16807%2147483647)-1)/2147483646,W=u.createRadialGradient(t/2,i/2,0,t/2,i/2,Math.hypot(t,i)/2);W.addColorStop(0,`#061428`),W.addColorStop(1,`#01050c`),u.fillStyle=W,u.fillRect(0,0,t,i);for(let[M,l,s,y]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let I=u.createRadialGradient(M*t,l*i,0,M*t,l*i,s*Math.max(t,i));I.addColorStop(0,y),I.addColorStop(1,`rgba(0, 0, 0, 0)`),u.fillStyle=I,u.fillRect(0,0,t,i)}let B=Math.round(t*i/(f*f*5)),d=f/16;for(let M=0;M<B;M++){let l=j();u.fillStyle=`rgba(${200+j()*55}, ${210+j()*45}, 255, ${.15+l*l*.7})`,u.beginPath(),u.arc(j()*t,j()*i,(.3+l**3*1.2)*d,0,Math.PI*2),u.fill()}return k}function _(t){let i=10**Math.floor(Math.log10(t)),p=t/i;return(p<=1?1:p<=2?2:p<=2.5?2.5:p<=5?5:10)*i}function T(t,i,p,f){if(![...t,...i].every(Number.isFinite))return null;let k=i[0]-t[0],u=i[1]-t[1],D=0,j=1,W=[-k,k,-u,u],B=[t[0],p-t[0],t[1],f-t[1]];for(let d=0;d<4;d++){if(W[d]===0){if(B[d]<0)return null;continue}let M=B[d]/W[d];if(W[d]<0?D=Math.max(D,M):j=Math.min(j,M),D>j)return null}return[t[0]+D*k,t[1]+D*u,t[0]+j*k,t[1]+j*u]}function A(t,i,{width:p,height:f,rem:k,avoid:u=[],keepClear:D=null}){let j=(d,M=400)=>`${M} ${d*k}px system-ui, -apple-system, "Segoe UI", sans-serif`,W=[...m$1.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let M=d.getBoundingClientRect();return{x:M.left,y:M.top,w:M.width,h:M.height}});for(let d of i)W.push({x:d.x-k*.45,y:d.y-k*.45,w:k*.9,h:k*.9});let B=k*1.05;i.sort((d,M)=>M.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of i){t.font=j(.84,500);let M=t.measureText(d.name).width;t.font=j(.76);let l=d.detail?t.measureText(d.detail).width:0,s=Math.max(M,l),y=d.detail?B*2:B,I=d.radius+k*.55,b=[[d.x+I,d.y-B*.75],[d.x-I-s,d.y-B*.75],[d.x-s/2,d.y-I-y],[d.x-s/2,d.y+I]].find(([se,ge])=>se<k*.3||ge<k*.3||se+s>p-k*.3||ge+y>f-k*.3||u.some(oe=>se<oe.x+oe.w&&se+s>oe.x&&ge<oe.y+oe.h&&ge+y>oe.y)||D&&!d.insideHub&&Math.hypot(E(D.cx,se,se+s)-D.cx,E(D.cy,ge,ge+y)-D.cy)<D.r?!1:!W.some(oe=>se<oe.x+oe.w+k*.3&&se+s+k*.3>oe.x&&ge<oe.y+oe.h+k*.2&&ge+y+k*.2>oe.y));if(!b)continue;let[C,ee]=b,Oe={x:C,y:ee,w:s,h:y};W.push(Oe),d.contact&&(d.contact.labelBox=Oe),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=k*.35,t.font=j(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,C,ee+B*.8),d.detail&&(t.font=j(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,C,ee+B*1.82)),t.restore()}}function N(){m$1.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function L(){let t=new ke,i=p=>String(p).padStart(2,`0`);a(`stardate`).textContent=`${t.getFullYear()+500}.${i(t.getMonth()+1)}.${i(t.getDate())}`,a(`clock`).textContent=`${i(t.getHours())}:${i(t.getMinutes())}:${i(t.getSeconds())}`}return{$:a,clamp:E,rem:te,say:V,units:X,unitFor:z,formatDistance:w,distanceWords:x,courseLabel:O,turnLabel:H,verticalSlider:K,keypad:P,searchKeyboard:$,openDialog:J,wireDialogs:Z,fieldForm:ae,segmented:r,angleFormat:U,numberFormat:g,buildStarfield:S,niceStep:_,clipSegment:T,placeLabels:A,guardTouch:N,paintClock:L,startClock:v}})();q.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Me=(function(){"use strict";let a=`xmps-demo-habitability`;function E(){try{let w=JSON.parse(we.getItem(a)||`null`);return w&&typeof w.habitable==`boolean`?w:{habitable:!0}}catch{return{habitable:!0}}}function te(w,x=``){let O=E();if(!(O.habitable===w&&(w||O.cause===x))){try{we.setItem(a,JSON.stringify({habitable:w,cause:x,at:ke.now()}))}catch{}G()}}let v=null,Y=null;function V(){let w=m$1.createElement(`style`);w.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,m$1.head.append(w),v=m$1.createElement(`div`),v.className=`non-habitable`,v.id=`nonHabitable`,v.setAttribute(`role`,`alertdialog`),v.setAttribute(`aria-modal`,`true`),v.setAttribute(`aria-labelledby`,`nonHabitableTitle`),v.hidden=!0,v.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,m$1.body.append(v)}function G(){if(!v)return;let w=E();if(v.hidden=w.habitable,v.querySelector(`#nonHabitableCause`).textContent=w.cause?w.cause.toUpperCase():``,v.querySelectorAll(`button, a`).forEach(x=>x.remove()),Y){let x=Object.assign(m$1.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});x.onclick=Y,v.append(x)}else v.append(Object.assign(m$1.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));w.habitable||m$1.querySelectorAll(`dialog[open]`).forEach(x=>x.close())}let X=!1;function z({onRestart:w}={}){Y=w||Y,v||V(),X||(X=!0,ye(`storage`,x=>{(x.key===a||x.key===null)&&G()})),G()}return m$1.currentScript?.hasAttribute(`data-watch`)&&(m$1.body?z():ye(`DOMContentLoaded`,()=>z())),{KEY:a,read:E,report:te,watch:z}})();q.script(`Shared/dot-bay-report.js`,{src:`../Shared/dot-bay-report.js?v=20261121`});var ue=(function(){"use strict";let a=`xmps-demo-dot-bay`;function v(w,x){try{we.setItem(a,JSON.stringify(l(l({version:1,at:ke.now()},w),x)))}catch{}}function Y(w){v(w,{closed:!1})}function V(w){v(w,{closed:!0})}function G(w,x=ke.now()){let O=m(l({},w),{dots:w.dots.map($=>l({},$)),components:w.components.map($=>l({},$)),continued:!0}),H=Math.max(0,(x-w.at)/1e3),K=w.batterySeconds;if(!(K>0))return O;let P=$=>$.state===`repairing`&&!$.outOfAction&&$.battery>0;for(let $ of O.components){let J=O.dots.filter(A=>P(A)&&A.location===$.key);if(!J.length||!($.seconds>0))continue;let Z=100/$.seconds,ae=J.map(A=>A.battery*K),r=Infinity,U=0,g=0,S=[...ae].sort((A,N)=>A-N);for(let A=0;A<S.length;A++){let N=S.length-A,L=Z*N*(S[A]-g);if($.integrity+U+L>=100){r=g+(100-$.integrity-U)/(Z*N);break}U+=L,g=S[A]}let _=Math.min(H,r),T=0;J.forEach((A,N)=>{let L=Math.min(_,ae[N]);T+=Z*L,A.battery=Math.max(0,A.battery-L/K)}),$.integrity=_===r?100:Math.min(100,$.integrity+T)}for(let $ of O.components){let J=O.dots.filter(Z=>P(Z)&&Z.location===$.key).length;$.left=J&&$.integrity<100&&$.seconds>0?(100-$.integrity)/(J*100/$.seconds):null}return O}function X(w=ke.now()){try{let x=JSON.parse(we.getItem(a)||`null`);return!x||x.version!==1||!Array.isArray(x.dots)||!Array.isArray(x.components)?null:x.closed||w-x.at>5e3?G(x,w):x}catch{return null}}function z(w){let x=O=>{(O.key===a||O.key===null)&&w(X())};return ye(`storage`,x),()=>it(`storage`,x)}return{KEY:a,STALE_MS:5e3,write:Y,writeClosed:V,continueReport:G,read:X,subscribe:z}})();typeof $e==`object`&&$e.exports&&($e.exports=ue),q.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ne=(function(){"use strict";let a=typeof Ye<`u`&&Ye||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],E=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,te=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,Y=a[0].key;function V(){let O=a.flatMap(H=>H.consoles.map(K=>K[0]));return Fe.pathname.split(`/`).find(H=>O.includes(H))||``}function G(O,H={},K=``){let P=Object.assign(m$1.createElement(O),H);return K&&(P.innerHTML=K),P}function X(){let O=a.find(P=>P.key===Y),H=V();v.querySelector(`h2`).textContent=O.name.toUpperCase(),v.querySelectorAll(`.qs-tabs button`).forEach(P=>P.setAttribute(`aria-selected`,String(P.dataset.division===Y))),v.querySelector(`.qs-list`).replaceChildren(...O.consoles.map(([P,$,J])=>{let Z=P===H?G(`div`,{className:`qs-here`},`<b>${$} <em>YOU ARE HERE</em></b><span>${J}</span>`):G(`a`,{href:`../${P}/index.html`},`<b>${$}</b><span>${J}</span>`);return Z.setAttribute(`role`,`listitem`),Z.dataset.console=P,P===H&&Z.setAttribute(`aria-current`,`page`),Z}))}function z(){v=G(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),v.setAttribute(`aria-labelledby`,`quickSwitchTitle`),v.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${te}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${a.map(O=>`<button type="button" role="tab" data-division="${O.key}">${O.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelectorAll(`.qs-tabs button`).forEach(O=>O.addEventListener(`click`,()=>{Y=O.dataset.division,X()})),v.addEventListener(`click`,O=>{O.target===v&&v.close()}),m$1.body.appendChild(v)}function w(O){Y=O,X(),m$1.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function x(){let O=m$1.getElementById(`menuMain`);if(!O||O.querySelector(`.qs-menu`))return;m$1.head.appendChild(G(`style`,{textContent:E}));let H=V(),K=G(`div`,{className:`qs-menu`});K.setAttribute(`role`,`group`),K.setAttribute(`aria-labelledby`,`quickSwitchHeading`),K.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let P of a){let $=G(`button`,{type:`button`},`<b>${P.name}</b><span>${P.consoles.length} consoles</span>`);$.dataset.division=P.key,$.setAttribute(`aria-haspopup`,`dialog`),P.consoles.some(J=>J[0]===H)&&$.classList.add(`qs-current`),$.addEventListener(`click`,()=>w(P.key)),K.querySelector(`.qs-divisions`).appendChild($)}O.prepend(K),z()}return m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,x):x(),{divisions:a,open:w}})();q.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Be=(function(){"use strict";let a=`fullscreenToggle`,E=`fullscreenNotice`,v={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},Y=`
#${E} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${E}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,V=m$1.documentElement,G=!1,X=0,z=()=>m$1.fullscreenElement||m$1.webkitFullscreenElement||null,w=()=>z()!==null,x=()=>(typeof V.requestFullscreen==`function`||typeof V.webkitRequestFullscreen==`function`)&&(m$1.fullscreenEnabled===!0||m$1.webkitFullscreenEnabled===!0),O=()=>V.requestFullscreen?V.requestFullscreen({navigationUI:`hide`}):V.webkitRequestFullscreen(),H=()=>m$1.exitFullscreen?m$1.exitFullscreen():m$1.webkitExitFullscreen?.(),K=(T,A)=>{T&&typeof T.catch==`function`&&T.catch(A)};function P(T,A={},N=``){let L=Object.assign(m$1.createElement(T),A);return N&&(L.innerHTML=N),L}function $(T,A=`info`){let N=m$1.getElementById(E);N||(N=P(`div`,{id:E}),m$1.body.appendChild(N)),N.setAttribute(`role`,A===`error`?`alert`:`status`),N.dataset.kind=A,N.textContent=T,N.hidden=!1,We(X),X=Ce(()=>{N.hidden=!0},7e3)}function J(){G&&(G=!1,$(v.refused,`error`))}function Z(){let T=m$1.getElementById(`menuDialog`);T?.open&&T.close()}function ae(){if(Z(),!x()){$(v.unsupported,`error`);return}G=!0;try{K(O(),J)}catch{J()}}function r(){Z();try{K(H(),()=>{})}catch{}}function U(){let T=m$1.getElementById(a);if(!T)return;let[A,N]=w()?v.exit:v.enter;T.querySelector(`b`).textContent=A,T.querySelector(`span`).textContent=N}function g(){w()&&G&&$(v.on),G=!1,U()}function S(){let T=m$1.getElementById(`menuMain`);if(!T||m$1.getElementById(a))return;m$1.head.appendChild(P(`style`,{textContent:Y}));let A=P(`button`,{type:`button`,id:a},`<b></b><span></span>`);A.addEventListener(`click`,()=>w()?r():ae());let N=T.querySelector(`:scope > .qs-menu`);N?N.after(A):T.prepend(A),U(),m$1.addEventListener(`fullscreenchange`,g),m$1.addEventListener(`webkitfullscreenchange`,g),m$1.addEventListener(`fullscreenerror`,J),m$1.addEventListener(`webkitfullscreenerror`,J)}return typeof Ke<`u`&&Ke.installed||(m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,S):S()),{isFullscreen:w,supported:x}})();q.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ie=(function(){"use strict";let a=`mps-app-mode`,E=`mpsBackToStations`,v=new URL(`../`,Fe.href),Y=new URL(`app/`,v).href,V=new Set([v.href,new URL(`index.html`,v).href]),G=g=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${g})`).matches;function X(){return G(`standalone`)||navigator.standalone===!0?!0:G(`fullscreen`)&&!m$1.fullscreenElement&&!!navigator.serviceWorker?.controller}function z(){try{return He.getItem(a)===`1`}catch{return!1}}function w(){try{He.setItem(a,`1`)}catch{}}let x=g=>g.startsWith(v.href);function O(g){if(!g.href||g.id===E)return!1;let S=g.href.split(`#`)[0];return V.has(S)?(g.href=Y,g.removeAttribute(`target`),!0):g.target===`_blank`&&x(g.href)?(g.removeAttribute(`target`),!0):!1}let H=`
#${E} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${E}:hover, #${E}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${E} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function K(){let g=m$1.createElement(`a`);return g.id=E,g.href=Y,g.setAttribute(`aria-label`,`Back to stations`),g.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,g}function P(g){if(g.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...g.childNodes].some(T=>T.nodeType===Node.TEXT_NODE&&T.textContent.trim()))return!0;let S=getComputedStyle(g);return(T=>T&&T!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(T))(S.backgroundColor)||S.backgroundImage!==`none`||parseFloat(S.borderTopWidth)>0||parseFloat(S.borderLeftWidth)>0}function $(g,S,_,T){if(g.left<T.left||g.top<T.top||g.right>de.innerWidth-T.right||g.bottom>de.innerHeight-T.bottom)return!0;let A=[g.left+2,(g.left+g.right)/2,g.right-2],N=[g.top+2,(g.top+g.bottom)/2,g.bottom-2];for(let L of A)for(let t of N)for(let i of m$1.elementsFromPoint(L,t)){if(i===S||S.contains(i)||_&&i.contains(_))continue;if(i===m$1.documentElement||i===m$1.body)break;let p=i.getBoundingClientRect();if(!(p.width>=de.innerWidth*.6||p.height>=de.innerHeight*.6)&&P(i))return!0}return!1}function J(g){let S=[g,...g.querySelectorAll(`*`)].filter(L=>L!==g||L.childElementCount===0).filter(L=>L.matches(`img, svg, canvas`)||[...L.childNodes].some(t=>t.nodeType===Node.TEXT_NODE&&t.textContent.trim())).map(L=>L.getBoundingClientRect()).filter(L=>L.width&&L.height);if(!S.length)return g.getBoundingClientRect();let _=Math.min(...S.map(L=>L.left)),T=Math.max(...S.map(L=>L.right)),A=Math.min(...S.map(L=>L.top)),N=Math.max(...S.map(L=>L.bottom));return{left:_,right:T,top:A,bottom:N,width:T-_,height:N-A}}function Z(){let g=m$1.createElement(`div`);g.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,m$1.body.appendChild(g);let S=getComputedStyle(g),_={top:parseFloat(S.paddingTop)||0,right:parseFloat(S.paddingRight)||0,bottom:parseFloat(S.paddingBottom)||0,left:parseFloat(S.paddingLeft)||0};return g.remove(),_}function ae(g){let S=g.offsetWidth,_=g.offsetHeight,T=m$1.querySelector(`.brand`),A=Z(),N=[];if(T){let t=J(T),i=Math.max(A.top+8,t.top+(t.height-_)/2);N.push({left:t.right+8,top:i},{left:t.left-8-S,top:i})}N.push({left:A.left+8,top:de.innerHeight-A.bottom-_-8},{left:A.left+8,top:A.top+8});for(let t of N){let i={left:t.left,top:t.top,right:t.left+S,bottom:t.top+_};if(g.style.left=`${t.left}px`,g.style.top=`${t.top}px`,!$(i,g,T,A))return t}let L=N[N.length-2];return g.style.left=`${L.left}px`,g.style.top=`${L.top}px`,L}function r(){w(),m$1.querySelectorAll(`a[href]`).forEach(O),m$1.addEventListener(`click`,_=>{let T=_.target instanceof Element?_.target.closest(`a[href]`):null;T&&O(T)},!0);let g=m$1.createElement(`style`);g.textContent=H,m$1.head.appendChild(g);let S=K();m$1.body.appendChild(S),ae(S),ye(`load`,()=>ae(S)),Ce(()=>ae(S),600),ye(`resize`,()=>ae(S)),ye(`orientationchange`,()=>Ce(()=>ae(S),200))}let U=X()||z();return U&&(m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,r):r()),{active:U,picker:Y}})();q.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var ce=(function(){"use strict";let a={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},E=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],te=1e4,v=`shipsim.demo.combat`,Y={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},V=()=>({critical:{},places:Object.fromEntries(Object.entries(Y).filter(([,l])=>l).map(([l])=>[l,{raised:!0,strength:te}]))}),G=[],X=E.map(l=>l.key),z=w();function w(){try{let l=JSON.parse(we.getItem(v)||`null`);if(l&&typeof l==`object`)return{critical:l.critical||{},places:l.places||{}}}catch{}return V()}function x(){try{we.setItem(v,JSON.stringify(z))}catch{}O()}function O(){for(let l of G)try{l(z)}catch(s){console.error(s)}W()}de.addEventListener(`storage`,l=>{l.key===v&&(z=w(),O())});let H=l=>a[l]??l,K=l=>E.find(s=>s.key===l),P=l=>(z.critical[l]||[]).filter(s=>K(l)?.effects.includes(s)),$=(l,s)=>P(l).includes(s),J=l=>{let s=P(l);return s.length?`CRITICAL: ${s.map(H).join(`; `)}`:``},Z=l=>l.filter(s=>P(s).length).map(s=>`CRITICAL \xB7 ${K(s).name}: ${P(s).map(H).join(`; `)}`);function ae(l,s){let y=(s||[]).filter(I=>K(l)?.effects.includes(I));y.length?z.critical[l]=y:delete z.critical[l],x()}function r(l,s){let y=P(l);ae(l,y.includes(s)?y.filter(I=>I!==s):[...y,s])}function U(){z.critical={},x()}function g(l,s=3){let y=z.places[l];return!y||!y.raised&&y.strength>=te?null:{name:l,raised:!!y.raised,strength:y.strength,maxStrength:te,radiusKm:s}}let S=l=>{let s=`${Math.round(l.maxStrength>0?l.strength/l.maxStrength*100:0)}%`;return l.raised&&l.strength>0?`SHIELD UP ${s}`:l.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},_=l=>{let s=g(l);return!!s&&s.raised&&s.strength>0};function T(l,s,y=te){z.places[l]={raised:!!s,strength:Math.max(0,Math.min(te,y))},x()}function A(l,s=!1){l in Y||(Y[l]=!!s,s&&!(l in z.places)?(z.places[l]={raised:!0,strength:te},x()):W())}function N(){z=V(),x()}function L(l){return G.push(l),()=>G.splice(G.indexOf(l),1)}function t(l){X=l.filter(K),W()}let i=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,p=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,k=``;function u(l,s={},y=``){let I=Object.assign(m$1.createElement(l),s);return y&&(I.innerHTML=y),I}function D(l){let s=u(`div`,{className:`dc-comp`+(P(l.key).length?` dc-hit`:``)});s.dataset.component=l.key,s.appendChild(u(`b`,{textContent:l.name.toUpperCase()}));let y=u(`div`,{className:`dc-effects`});for(let I of l.effects){let ne=u(`button`,{type:`button`,textContent:H(I)});ne.dataset.effect=I,ne.setAttribute(`aria-pressed`,String($(l.key,I))),ne.addEventListener(`click`,()=>r(l.key,I)),y.appendChild(ne)}return s.appendChild(y),s}function j(l$1){let s=z.places[l$1]||{raised:!1,strength:te},y=u(`div`,{className:`dc-comp`});y.dataset.place=l$1,y.appendChild(u(`b`,{textContent:`${l$1.toUpperCase()} \xB7 ${S(m(l({},s),{maxStrength:te}))}`}));let I=u(`div`,{className:`dc-effects`});for(let[ne,b,C]of[[`Raise`,!0,te],[`Drain`,!0,0],[`Lower`,!1,te]]){let ee=u(`button`,{type:`button`,textContent:ne});ee.dataset.shield=ne.toLowerCase(),ee.setAttribute(`aria-pressed`,String(!!s.raised===b&&s.strength===C)),ee.addEventListener(`click`,()=>T(l$1,b,C)),I.appendChild(ee)}return y.appendChild(I),y}function W(){if(!f)return;let l=JSON.stringify([z,X,Object.keys(Y)]);if(l===k)return;k=l;let s=f.querySelector(`.dc-list`),y=E.filter(b=>X.includes(b.key)),I=E.filter(b=>!X.includes(b.key)),ne=[...new Set([...Object.keys(Y),...Object.keys(z.places)])];s.replaceChildren(...y.map(D),...I.length?[u(`h3`,{textContent:y.length?`OTHER COMPONENTS`:`COMPONENTS`}),...I.map(D)]:[],u(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...ne.map(j))}function B(){W(),m$1.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function d(){let l=m$1.getElementById(`menuMain`);if(!l||l.querySelector(`#openCritical`))return;m$1.head.appendChild(u(`style`,{textContent:i})),f=u(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),f.setAttribute(`aria-labelledby`,`criticalTitle`),f.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${p}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelector(`#criticalClear`).addEventListener(`click`,U),f.querySelector(`#criticalReset`).addEventListener(`click`,()=>{z.places=V().places,x()}),f.addEventListener(`click`,I=>{I.target===f&&f.close()}),m$1.body.appendChild(f);let s=u(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,B);let y=l.querySelector(`.qs-menu`);y?y.after(s):l.prepend(s)}m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,d):d();let M={EFFECTS:a,COMPONENTS:E,PLACE_MAX:te,text:H,component:K,critical:P,has:$,banner:J,lines:Z,set:ae,toggle:r,clearCritical:U,placeShield:g,placeShieldText:S,shielded:_,setPlaceShield:T,registerPlace:A,reset:N,onChange:L,page:t,open:B};return de.DemoCombat=M,M})();de.DemoCombat!==void 0&&(ce=de.DemoCombat),q.script(`DotBay/dotbay.js`,{src:`dotbay.js?v=20261121`});var De=()=>typeof Ae==`object`&&!!Ae&&Ae.replaying;return(function(){"use strict";let{$:a,say:E,clamp:te}=pe,v=.1,Y=4,V=300,G=120,X=10,z=.3,w=1,x=1.5,O=7,H=[[`reactor`,`Reactor`,40],[`warp`,`Warp drive`,30],[`impulse`,`Impulse engine`,20],[`shields`,`Shield generator`,25],[`life`,`Life support`,15],[`array`,`Phaser array`,12],[`cannon`,`Phase cannon`,12],[`torpedo`,`Torpedo launcher`,15],[`sensors`,`Sensors`,10],[`comms`,`Communications`,8],[`transporter`,`Transporter`,18],[`nav`,`Navigation computer`,10]].map(([e,n,o])=>({key:e,name:n,seconds:o*60})),K={warp:40,shields:65,array:20,sensors:80},P={reactor:[`reactor`],warp:[`warp`],impulse:[`impulse`],shields:[`shields`],array:[`EBW1`],cannon:[`EPW1`,`EPW2`,`EPW3`],torpedo:[`TPD1`,`TPD2`],sensors:[`srs`,`lrs`,`targeting`],comms:[`comms`],transporter:[`transporter`],nav:[`navigation`]},$=`Earth Orbital Station`,J=2,Z=[2,1],ae=()=>({online:!0,speed:1,selected:0,stationDrones:!1,dots:Array.from({length:Y},(e,n)=>({id:n+1,state:`ready`,battery:1,assignment:``,location:`bay`,beamTo:``,beamLeft:0})),integrity:Object.fromEntries(H.map(e=>[e.key,K[e.key]??100]))}),r=ae(),U=e=>H.find(n=>n.key===e),g=e=>r.integrity[e]<99.999999999,S=e=>r.dots.filter(n=>n.assignment===e),T=()=>r.dots.filter(e=>e.state===`charging`),A=()=>r.online?w+T().length*x:0,N=e=>[...new Set((P[e]||[]).flatMap(n=>ce.critical(n)))],L=()=>ce.critical(`repair`),t=e=>L().includes(`dot-count-halved`)&&e.id>Y/2,i=e=>String(e).replace(/[&<>"]/g,n=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[n]),p=e=>e.map(n=>`<em class="crit" data-effect="${i(n)}" title="${i(ce.text(n))}">${i(ce.text(n).split(` — `)[0])}</em>`).join(``);function f(){if(!r.stationDrones)return null;let e=H.filter(n=>g(n.key)).sort((n,o)=>r.integrity[n.key]-r.integrity[o.key]).slice(0,Z.length);return{stationName:$,multiplier:J,systems:e.map((n,o)=>({key:n.key,name:n.name,units:Z[o],percentPerSecond:Z[o]*J*100/n.seconds}))}}let k=e=>f()?.systems.find(n=>n.key===e)??null,u=(e,n=S(e).length)=>{let o=n*100/U(e).seconds+(k(e)?.percentPerSecond??0);return o>0?(100-r.integrity[e])/o:null};function D(e,n){e.state=`beaming`,e.beamTo=n,e.beamLeft=X}function j(e){e.location=e.beamTo,e.beamTo=``,e.location===`bay`?e.state=e.battery>=1?`ready`:`charging`:e.state=`repairing`}function W(e){for(let n of r.dots)if(n.state===`beaming`){if(!r.online)continue;n.beamLeft-=e,n.beamLeft<=0&&j(n)}else if(n.state===`charging`){if(!r.online)continue;n.battery=Math.min(1,n.battery+e/G),n.battery>=1&&(n.state=`ready`,n.assignment||E(`DOT ${n.id} charged and ready.`))}else if(n.state===`ready`)n.assignment&&g(n.assignment)&&r.online&&!t(n)&&D(n,n.assignment);else if(n.state===`repairing`){let o=n.location;n.battery=Math.max(0,n.battery-e/V),r.integrity[o]=Math.min(100,r.integrity[o]+100/U(o).seconds*e),r.integrity[o]>99.999999&&(r.integrity[o]=100),n.battery<=0&&(r.online?(D(n,`bay`),E(`DOT ${n.id} battery empty: beaming home to recharge.`)):(n.state=`stranded`,E(`DOT ${n.id} battery empty at ${U(o).name}: the bay is offline.`)))}else n.state===`stranded`&&r.online&&D(n,`bay`);for(let n of f()?.systems??[])r.integrity[n.key]=Math.min(100,r.integrity[n.key]+n.percentPerSecond*e);for(let n of H)if(!(g(n.key)||!S(n.key).length)){for(let o of S(n.key))o.assignment=``,(o.state===`repairing`||o.state===`beaming`&&o.beamTo===n.key)&&(o.state===`beaming`&&(o.location=n.key),D(o,`bay`));E(`${n.name} repaired. Its DOTs are beaming home.`)}}let B=()=>r.dots[r.selected];function d(e){let n=B(),o=U(e);if(t(n))return E(`DOT ${n.id} is out of action: the repair bay's critical damage halves its DOT units.`);if(!g(e))return E(`${o.name} needs no repair.`);n.assignment=e,n.state===`repairing`?n.location!==e&&D(n,e):n.state===`beaming`&&n.beamTo!==`bay`?n.beamTo=e:n.state===`ready`&&r.online&&D(n,e),E(n.state===`charging`?`DOT ${n.id} assigned to ${o.name}. It deploys when charged${n.battery>=z?`, or use Send Now.`:`; Send Now from ${Math.round(z*100)}%.`}`:n.state===`beaming`&&n.beamTo===`bay`?`DOT ${n.id} assigned to ${o.name}. It goes there after recharging.`:r.online?`DOT ${n.id} beaming to ${o.name}.`:`DOT ${n.id} assigned to ${o.name}. It deploys when the bay is online.`),a(`assignDialog`).open&&a(`assignDialog`).close(),re()}let M=e=>t(e)?`DOT ${e.id} is out of action: the bay's critical damage.`:e.state!==`charging`?`Only a charging DOT can be sent early.`:e.assignment?r.online?e.battery<z?`DOT ${e.id} needs ${Math.round(z*100)}% battery to be sent (now ${Math.floor(e.battery*100)}%).`:``:`The bay is offline.`:`Assign DOT ${e.id} first.`;function l$2(){let e=B(),n=M(e);if(n)return E(n);D(e,e.assignment),E(`DOT ${e.id} sent to ${U(e.assignment).name} at ${Math.floor(e.battery*100)}% battery.`),re()}function s(e){let n=e.assignment;return e.assignment=``,e.state===`repairing`||e.state===`stranded`?r.online&&D(e,`bay`):e.state===`beaming`&&e.beamTo!==`bay`&&(e.beamTo=`bay`),n}function y(){let e=B(),n=s(e);E(n?`DOT ${e.id} recalled from ${U(n).name}.`:`DOT ${e.id} has no assignment.`),re()}function I(){let e=r.dots.filter(n=>s(n)).length;E(e?`${e} DOT${e===1?``:`s`} recalled to the bay.`:`No DOTs are assigned.`),re()}function ne(){let e=r.dots.filter(n=>t(n)&&s(n));e.length&&E(`${e.map(n=>`DOT ${n.id}`).join(` and `)} out of action: the repair bay's critical damage. Recalled.`)}function b(){r.online=!r.online,E(r.online?`DOT bay online.`:`DOT bay offline: no charging and no transporter. Deployed DOTs work until their batteries run out.`),re()}let C=(e,n,o)=>{let c=m$1.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[R,h]of Object.entries(n))c.setAttribute(R,h);return o&&(c.textContent=o),c},ee=212,se=130;r.dots.forEach((e,n)=>{let o=40+n*236,c=o+ee/2,R=C(`g`,{id:`cradle`+n,class:`cradle`,role:`button`,tabindex:`0`,"aria-label":`DOT ${e.id}`}),h=ie=>Array.from({length:6},(ve,be)=>{let F=Math.PI/3*be-Math.PI/2;return`${(c+ie*Math.cos(F)).toFixed(1)},${(268+ie*Math.sin(F)).toFixed(1)}`}).join(` `);R.append(C(`path`,{d:`M${c} 98V${se}`,class:`feed`}),C(`path`,{d:`M${c} 100V${se}`,class:`s-stream power idle feed-stream`}),C(`rect`,{x:o,y:se,width:ee,height:400,rx:18,class:`s-shell cradle-shell`}),C(`text`,{class:`s-label`,x:c,y:164,"text-anchor":`middle`},`DOT ${e.id}`),C(`ellipse`,{cx:c,cy:372,rx:78,ry:16,class:`pad`}),C(`rect`,{x:c-62,y:170,width:124,height:202,class:`beam`}));let me=C(`g`,{class:`dot`});me.append(C(`path`,{d:`M${c-58} 268H${c-38}M${c+38} 268H${c+58}`,class:`arms`}),C(`polygon`,{points:h(44),class:`dot-body`}),C(`rect`,{x:c-24,y:256,width:48,height:16,rx:8,class:`visor`}),C(`circle`,{cx:c,cy:300,r:4,class:`dot-lamp`})),R.append(me,C(`text`,{class:`empty-label`,x:c,y:262,"text-anchor":`middle`},`DEPLOYED`),C(`text`,{class:`empty-where s-caption`,x:c,y:288,"text-anchor":`middle`},``),C(`rect`,{x:o+24,y:418,width:ee-48,height:12,rx:6,class:`battery-track`}),C(`rect`,{x:o+24,y:418,width:ee-48,height:12,rx:6,class:`battery-fill`}),C(`text`,{class:`s-caption battery-text`,x:c,y:452,"text-anchor":`middle`},``),C(`text`,{class:`state-text`,x:c,y:486,"text-anchor":`middle`},``),C(`text`,{class:`s-caption job-text`,x:c,y:512,"text-anchor":`middle`},``)),R.addEventListener(`click`,()=>ge(n)),R.addEventListener(`keydown`,ie=>(ie.key===`Enter`||ie.key===` `)&&(ie.preventDefault(),ge(n))),a(`cradles`).append(R)});function ge(e){r.selected=e,re()}let oe={ready:`READY`,charging:`CHARGING`,beaming:`BEAMING`,repairing:`REPAIRING`,stranded:`STANDING BY`},xe=e=>e.state===`beaming`?e.beamTo===`bay`?`BEAMING HOME`:`BEAMING OUT`:t(e)?`OUT OF ACTION`:e.state===`ready`&&e.assignment&&!r.online?`WAITING`:oe[e.state],Re=0,Ve=Ee.now();function Xe(){let e=Ee.now(),n=Math.min(.25,(e-Ve)/1e3);Ve=e,Re-=40*n,a(`busStream`).classList.toggle(`idle`,!r.online),a(`busStream`).style.strokeDashoffset=Re,r.dots.forEach((o,c)=>{let R=a(`cradle`+c),h=o.location===`bay`&&o.state!==`beaming`,me=o.state===`beaming`?1-o.beamLeft/X:0;R.dataset.state=t(o)&&o.state!==`beaming`?`disabled`:o.state,R.dataset.selected=String(c===r.selected),R.setAttribute(`aria-pressed`,String(c===r.selected)),R.setAttribute(`aria-label`,`DOT ${o.id}, ${xe(o).toLowerCase()}, battery ${Math.round(o.battery*100)}%${o.assignment?`, assigned to `+U(o.assignment).name:``}`);let ie=h?1:o.state===`beaming`?o.beamTo===`bay`?me:1-me:0;R.querySelector(`.dot`).style.opacity=ie*(t(o)?.25:1),R.querySelector(`.beam`).style.opacity=o.state===`beaming`&&r.online?.5+.5*Math.abs(Math.sin(e/160)):0;let ve=!h&&o.state!==`beaming`;R.querySelector(`.empty-label`).style.opacity=ve?1:0,R.querySelector(`.empty-where`).textContent=ve?`AT ${U(o.location).name.toUpperCase()}`:``;let be=o.state===`charging`&&r.online;R.querySelector(`.feed-stream`).classList.toggle(`idle`,!be),R.querySelector(`.feed-stream`).style.strokeDashoffset=Re;let F=R.querySelector(`.battery-fill`);F.setAttribute(`width`,Math.max(.001,(ee-48)*o.battery)),F.dataset.level=o.battery<.2?`low`:`ok`,R.querySelector(`.battery-text`).textContent=`BATTERY ${Math.round(o.battery*100)}%`,R.querySelector(`.state-text`).textContent=xe(o),R.querySelector(`.job-text`).textContent=o.assignment?`\u2192 ${U(o.assignment).name.toUpperCase()}`:t(o)?`BAY CRITICAL DAMAGE`:`UNASSIGNED`})}let Q=(e,n)=>{let o=a(e);o.textContent!==n&&(o.textContent=n)},le=e=>{let n=Math.ceil(e),o=Math.floor(n/3600),c=Math.floor(n%3600/60),R=n%60;return o?`${o}h ${String(c).padStart(2,`0`)}m`:c?`${c}m ${String(R).padStart(2,`0`)}s`:`${R}s`},Je=e=>e>=99.999999999?`ok`:e>=50?`warn`:`bad`;function re(){let e={ready:0,charging:0,deployed:0,beaming:0};for(let F of r.dots)F.state===`beaming`&&e.beaming++,F.state===`ready`?t(F)||e.ready++:F.state===`charging`?e.charging++:(F.state===`repairing`||F.state===`stranded`)&&e.deployed++;let n=H.filter(F=>g(F.key)).length;Q(`state`,r.online?e.deployed||e.beaming?`REPAIRING`:`ONLINE`:`OFFLINE`),a(`stateBox`).dataset.level=r.online?`ok`:`off`,Q(`bayChip`,r.online?`ONLINE`:`OFFLINE`),a(`bayChip`).dataset.level=r.online?`ok`:`bad`,Q(`powerValue`,`${A().toFixed(1)} PU`),a(`powerFill`).style.width=A()/O*100+`%`,a(`idleMark`).style.left=`14.285714285714285%`,Q(`powerNote`,r.online?`Idle ${w.toFixed(1)} PU \xB7 ${x.toFixed(1)} PU per DOT charging \xB7 max ${O.toFixed(1)} PU`:`Offline: no charging, no transporter`);let o=r.dots.filter(t).length;Q(`readyCount`,String(e.ready)+(o?` \xB7 ${o} OUT OF ACTION`:``));let c=L(),R=c.join(`,`);a(`bayCritical`).dataset.key!==R&&(a(`bayCritical`).dataset.key=R,a(`bayCritical`).innerHTML=p(c),a(`bayCritical`).hidden=!c.length),Q(`chargingCount`,String(e.charging)),Q(`deployedCount`,String(e.deployed)),Q(`transporterRow`,r.online?e.beaming?`Beaming \xB7 ${e.beaming} DOT${e.beaming===1?``:`s`}`:`Ready`:`Offline`);let h=B();Q(`dotTitle`,`DOT ${h.id}`),Q(`dotState`,xe(h)),a(`dotState`).dataset.level=t(h)&&h.state!==`beaming`?`bad`:h.state===`repairing`?`busy`:h.state===`stranded`?`bad`:h.state===`charging`||h.state===`beaming`?`warn`:`ok`,Q(`dotBattery`,`${Math.round(h.battery*100)}%`),a(`dotBatteryFill`).style.width=h.battery*100+`%`,a(`dotBatteryFill`).dataset.level=h.battery<.2?`low`:`ok`,Q(`dotBatteryNote`,t(h)&&h.state!==`beaming`?`Out of action: the bay's critical damage halves its DOT units`:h.state===`repairing`?`${le(h.battery*V)} of repair left on this charge`:h.state===`charging`?r.online?`Full in ${le((1-h.battery)*G)}`:`Charging paused: bay offline`:h.state===`stranded`?`Empty: waiting for the bay to come back online`:h.state===`beaming`?`Transport \xB7 ${le(h.beamLeft)}`:`Charged`),Q(`dotAssignment`,h.assignment?U(h.assignment).name:`None`),Q(`dotLocation`,h.state===`beaming`?`In transport`:h.location===`bay`?`In the bay`:U(h.location).name),Q(`componentsChip`,n?`${n} DAMAGED`:`ALL OK`),a(`componentsChip`).dataset.level=n?`warn`:`ok`;let me=H.slice().sort((F,fe)=>r.integrity[F.key]-r.integrity[fe.key]||F.name.localeCompare(fe.name)),ie=a(`componentList`),ve=JSON.stringify(me.map(F=>[F.key,Math.floor(r.integrity[F.key]*10),S(F.key).map(fe=>fe.id+fe.state),Math.ceil(u(F.key)??-1),N(F.key),k(F.key)?.units??0]));ie.dataset.key!==ve&&(ie.dataset.key=ve,ie.innerHTML=me.map(F=>{let fe=r.integrity[F.key],dt=S(F.key),rt=u(F.key),ze=N(F.key),Se=k(F.key),ct=Se?`<i class="station-chip" data-station-slot="${F.key}" title="Station drones: ${Se.units} unit${Se.units===1?``:`s`}, ${Se.percentPerSecond.toFixed(2)}% a second \u2014 not under crew control">S${Se.units}</i>`:``,mt=ze.length?`<div class="crits" data-testid="critical-${F.key}">${p(ze)}</div>`:``;return`<li data-level="${Je(fe)}" data-slot="${F.key}" data-critical="${ze.length>0}"><div class="crow"><span class="cname">${F.name}</span><b>${Math.floor(fe)}%</b></div><div class="bar"><i style="width:${fe}%"></i></div>${mt}<div class="crow sub"><span class="cdots">${dt.map(je=>`<i data-state="${je.state}" title="DOT ${je.id}">${je.id}</i>`).join(``)+ct||(g(F.key)?`No DOTs`:`OK`)}</span><span>${rt===null?g(F.key)?`${le((100-fe)/100*F.seconds)} for one DOT`:``:`${le(rt)} left`}</span></div></li>`}).join(``)),a(`assignBtn`).disabled=!n||t(h),Q(`assignLabel`,`ASSIGN DOT ${h.id}`),a(`recallBtn`).disabled=!h.assignment&&h.state!==`stranded`;let be=M(h);a(`sendBtn`).disabled=!!be,a(`sendBtn`).dataset.level=be?``:`ready`,a(`sendBtn`).title=be,Q(`sendLabel`,h.state===`charging`&&h.assignment?`SEND NOW ${Math.floor(h.battery*100)}%`:`SEND NOW`),a(`recallAllBtn`).disabled=!r.dots.some(F=>F.assignment),a(`bayBtn`).dataset.level=r.online?`on`:`off`,a(`bayBtn`).setAttribute(`aria-pressed`,String(r.online)),Q(`bayLabel`,r.online?`BAY ONLINE`:`BAY OFFLINE`),Q(`caption`,`DIAGNOSTIC AND OPERATIONAL TECHNICIANS \xB7 REPAIRS${r.speed>1?` \xB7 DEMO CLOCK \xD7${r.speed}`:``}`),st(),lt(h,n),ot(),et(),tt(),nt()}let Qe=0,Ze=()=>({online:r.online,batterySeconds:V,dots:r.dots.map(({id:e,state:n,battery:o,assignment:c,location:R,beamTo:h,beamLeft:me},ie)=>({id:e,state:n,battery:o,assignment:c,location:R,beamTo:h,beamLeft:me,outOfAction:t(r.dots[ie])})),components:H.map(e=>({key:e.key,name:e.name,integrity:r.integrity[e.key],seconds:e.seconds,left:u(e.key)})),bayCritical:L(),stationRepair:f()});function ot(){typeof ue>`u`||Ee.now()-Qe<500||(Qe=Ee.now(),ue.write(Ze()))}function _e(){let e=typeof ue>`u`?null:ue.read();if(!e)return!1;let n=new Set(H.map(c=>c.key)),o=c=>c===`bay`||n.has(c);for(let c of e.components)n.has(c.key)&&Number.isFinite(c.integrity)&&(r.integrity[c.key]=te(c.integrity,0,100));return r.dots.forEach((c,R)=>{let h=e.dots[R];!h||![`ready`,`charging`,`beaming`,`repairing`,`stranded`].includes(h.state)||Object.assign(c,{state:h.state,battery:te(Number(h.battery)||0,0,1),assignment:n.has(h.assignment)?h.assignment:``,location:o(h.location)?h.location:`bay`,beamTo:o(h.beamTo)?h.beamTo:``,beamLeft:Math.max(0,Number(h.beamLeft)||0)})}),r.online=e.online!==!1,r.stationDrones=!!e.stationRepair,a(`componentList`).dataset.key=``,!0}ye(`pagehide`,()=>{typeof ue<`u`&&ue.writeClosed(Ze())}),ye(`pageshow`,e=>{!e.persisted||!_e()||(E(`Resumed from the last DOT Bay report.`),re())});function st(){let e=f();if(a(`stationPanel`).hidden=!e,!e)return;Q(`stationChip`,`\xD7${e.multiplier}`),Q(`stationNote`,`${e.stationName} \xB7 not under crew control`);let n=a(`stationList`),o=JSON.stringify(e.systems.map(c=>[c.key,c.units,Math.floor(r.integrity[c.key])]));n.dataset.key!==o&&(n.dataset.key=o,n.innerHTML=e.systems.map(c=>`<li data-station-slot="${c.key}"><span class="cname">${c.name}</span><span class="sunits">${c.units} unit${c.units===1?``:`s`}</span><b>${c.percentPerSecond.toFixed(2)}%/s</b></li>`).join(``)||`<li class="sidle">Standing by: nothing to repair.</li>`)}function lt(e,n){let o,c,R=r.dots.filter(h=>h.state===`stranded`);r.online?e.state===`repairing`?(o=`DOT ${e.id} repairing ${U(e.location).name} \xB7 ${le(e.battery*V)} of battery left \xB7 repair done in ${le(u(e.location))}.`,c=`busy`):e.state===`beaming`?(o=`DOT ${e.id} ${e.beamTo===`bay`?`beaming home`:`beaming to ${U(e.beamTo).name}`} \xB7 ${le(e.beamLeft)}.`,c=`busy`):t(e)?(o=`DOT ${e.id} out of action: ${ce.text(`dot-count-halved`).toLowerCase()} until the bay is fully repaired.`,c=`bad`):e.state===`charging`?(o=e.assignment?`DOT ${e.id} charging \xB7 back to ${U(e.assignment).name} in ${le((1-e.battery)*G)}${e.battery>=z?`, or Send Now`:` \xB7 Send Now from ${Math.round(z*100)}%`}.`:`DOT ${e.id} charging \xB7 full in ${le((1-e.battery)*G)}.`,c=`warn`):n?(o=`${n} component${n===1?``:`s`} damaged. Assign DOT ${e.id} to one.${f()?` Station drones from ${$} at work.`:``}`,c=`warn`):(o=`All components at full integrity. DOTs standing by.`,c=`ok`):(o=R.length?`Bay offline \xB7 ${R.length} DOT${R.length===1?``:`s`} standing by with empty batteries.`:`Bay offline: no charging and no transporter.`,c=`bad`),Q(`advisory`,o),a(`advisory`).dataset.level=c}function et(){if(!a(`assignDialog`).open)return;let e=B();Q(`assignTitle`,`ASSIGN DOT ${e.id}`),Q(`assignStatus`,e.assignment?`Now assigned to ${U(e.assignment).name}. Pick another to reassign.`:`Battery ${Math.round(e.battery*100)}% \xB7 ${xe(e).toLowerCase()}.`);let n=JSON.stringify([e.id,e.assignment,H.map(c=>[Math.floor(r.integrity[c.key]),S(c.key).length,N(c.key),k(c.key)?.units??0])]),o=a(`assignGrid`);o.dataset.key!==n&&(o.dataset.key=n,o.innerHTML=H.filter(c=>g(c.key)).sort((c,R)=>r.integrity[c.key]-r.integrity[R.key]).map(c=>{let R=S(c.key).length,h=e.assignment===c.key,me=u(c.key,h?R:R+1),ie=k(c.key),ve=ie?` \xB7 station drones \xD7${ie.units}`:``,be=N(c.key).length?`<span class="crits">${p(N(c.key))}</span>`:``;return`<button type="button" class="assign" data-component="${c.key}" aria-pressed="${h}" data-level="${Je(r.integrity[c.key])}"><span>${c.name}</span><b>${Math.floor(r.integrity[c.key])}%</b>${be}<small>${R} DOT${R===1?``:`s`} on it${ve} \xB7 ${h?``:`with this one: `}${le(me)}</small></button>`}).join(``)||`<p class="placeholder">Nothing needs repair.</p>`,o.querySelectorAll(`[data-component]`).forEach(c=>c.onclick=()=>d(c.dataset.component)))}function tt(){if(!a(`diagnosticsDialog`).open)return;a(`dotRows`).innerHTML=r.dots.map(n=>`<tr><td>DOT ${n.id}</td><td>${xe(n)}</td><td>${Math.round(n.battery*100)}%</td><td>${n.assignment?U(n.assignment).name:`—`}</td></tr>`).join(``);let e=[[`POWER`,`${A().toFixed(1)} of ${O.toFixed(1)} PU`],[`IDLE`,`${w.toFixed(1)} PU`],[`PER DOT CHARGING`,`${x.toFixed(1)} PU`],[`BATTERY`,`${le(V)} of repair`],[`CHARGE`,`${le(G)} empty to full`],[`TRANSPORT`,`${X} s each way`],[`OUT OF ACTION`,String(r.dots.filter(t).length)],[`BAY CRITICAL`,L().length?L().map(n=>i(ce.text(n))).join(`; `):`None`],[`STATION DRONES`,f()?`${$} \xD7${J} \xB7 ${f().systems.reduce((n,o)=>n+o.units,0)} units (not under crew control)`:`None`]];a(`diagnostics`).innerHTML=e.map(([n,o])=>`<div><dt>${n}</dt><dd>${o}</dd></div>`).join(``)}pe.wireDialogs(),a(`assignBtn`).onclick=()=>{a(`assignGrid`).dataset.key=``,pe.openDialog(`assignDialog`),et()},a(`sendBtn`).onclick=l$2,a(`recallBtn`).onclick=y,a(`recallAllBtn`).onclick=I,a(`bayBtn`).onclick=b,a(`diagnosticsBtn`).onclick=()=>(pe.openDialog(`diagnosticsDialog`),tt()),a(`demoComponent`).innerHTML=H.map(e=>`<option value="${e.key}">${e.name}</option>`).join(``);let Pe=pe.fieldForm(a(`menuDialog`),{integrity:{title:`INTEGRITY`,unit:`%`,decimals:0,value:100,format:e=>e+`%`,validate:e=>e>=0&&e<=100?null:`Enter 0 to 100%.`}},{onChange(e,n){let o=a(`demoComponent`).value;r.integrity[o]=n,E(`${U(o).name} at ${n}% integrity.`),re()}});a(`demoComponent`).onchange=()=>{Pe.values.integrity=Math.floor(r.integrity[a(`demoComponent`).value]),Pe.paint()},a(`demoRandom`).onclick=()=>{let e=H[Math.floor(Math.random()*H.length)];r.integrity[e.key]=Math.max(0,Math.round(r.integrity[e.key]-20-Math.random()*40)),E(`${e.name} damaged: ${r.integrity[e.key]}% integrity.`),a(`demoComponent`).value=e.key,a(`demoComponent`).onchange(),re()},a(`demoStation`).onchange=()=>{r.stationDrones=a(`demoStation`).checked,E(r.stationDrones?`Docked at ${$}: its repair drones are at work.`:`Station repair drones withdrawn.`),re()},m$1.querySelectorAll(`[data-speed]`).forEach(e=>e.onclick=()=>(r.speed=Number(e.dataset.speed),re()));function qe(e){a(`menuMain`).hidden=e!==`main`,a(`demoControls`).hidden=e!==`demo`,a(`menuBack`).hidden=e===`main`,Q(`menuTitle`,e===`main`?`MENU`:`DEMO CONTROLS`),Pe.closePad()}a(`menuBtn`).onclick=()=>(qe(`main`),pe.openDialog(`menuDialog`)),a(`openDemoControls`).onclick=()=>{a(`demoComponent`).onchange(),qe(`demo`),nt()},a(`menuBack`).onclick=()=>qe(`main`),a(`resetDemo`).onclick=()=>{r=ae(),a(`componentList`).dataset.key=``,a(`menuDialog`).close(),E(`Demo reset.`),re()};function nt(){!a(`menuDialog`).open||a(`demoControls`).hidden||(m$1.querySelectorAll(`[data-speed]`).forEach(e=>e.setAttribute(`aria-pressed`,String(Number(e.dataset.speed)===r.speed))),a(`demoStation`).checked=r.stationDrones)}ce.page([...new Set(Object.values(P).flat()),`repair`]),ce.onChange(()=>{ne(),a(`componentList`).dataset.key=``,a(`assignGrid`).dataset.key=``,re()}),_e()&&E(`Resumed from the last DOT Bay report.`),ne(),re(),Ge(()=>{for(let e=0;e<r.speed;e++)W(v);De()||re()},v*1e3);let at=()=>{Xe(),Ue(at)};Ue(at),pe.startClock(),pe.guardTouch(),de.DotBay={state:()=>structuredClone(m(l({},r),{power:A()})),step(e){for(let n=0;n<e-1e-9;n+=v)W(v);re(),Xe()},set(e){Object.assign(r,e),re()},COMPONENTS:H,BATTERY_S:V,CHARGE_S:G,BEAM_S:X,SEND_MIN:z,IDLE_PU:w,CHARGE_PU:x,MAX_PU:O}})(),de.DotBay!==void 0&&(Le=de.DotBay),{ConsoleUI:[()=>pe,a=>{pe=a}],Habitability:[()=>Me,a=>{Me=a}],DotBayReport:[()=>ue,a=>{ue=a}],QuickSwitch:[()=>Ne,a=>{Ne=a}],FullscreenMenu:[()=>Be,a=>{Be=a}],AppShell:[()=>Ie,a=>{Ie=a}],DemoCombat:[()=>ce,a=>{ce=a}],replaying:[()=>De,a=>{De=a}],DotBay:[()=>Le,a=>{Le=a}]}}export{At as background,Mt as css,Dt as folder,Nt as markup,Lt as rootAttributes,It as run,Bt as scripts,Ot as slug,$t as webgl};