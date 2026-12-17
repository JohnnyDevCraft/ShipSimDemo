import{n as m,t as l}from"./main-6MZKFHXQ.js";var ot=`LifeSupport`;var st=`lifesupport`;var lt=!0;var dt=!1;var ct={class:`life`};var pt=`/* Shared/console.css */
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

/* LifeSupport/styles.css */
/* Life Support Control. The shared console look is in ../Shared/console.css; this adds the system schematic (in
   the drawing style of Battery, Reactor and Docking Control), the atmosphere and systems panels, and the dialogs.
   Landscape only. The NON-HABITABLE notice comes from ../Shared/habitability.js. */
:root { --left-w: 17rem; --right-w: 17rem; --advisory-h: 2.4rem; --station: #c5a8f0; }
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.thead h2, .thead small { white-space: nowrap; }
.thead { gap: 0.6rem; }
.life-state span { white-space: nowrap; }
/* Levels: ok green, degraded or danger amber, lost red, station violet, busy cyan. */
[data-level="ok"]:is(.life-state, .chip, b, dd) { color: var(--green); }
[data-level="degraded"]:is(.life-state, .chip, b, dd), [data-level="danger"]:is(.life-state, .chip, b, dd) { color: var(--amber); }
[data-level="lost"]:is(.life-state, .chip, b, dd) { color: #ff8f9b; }
[data-level="station"]:is(.chip, b, dd) { color: var(--station); }
[data-level="busy"]:is(.chip, b, dd) { color: var(--cyan); }
dd[data-level="freezing"], dd[data-level="cold"] { color: #8fd0ff; }
dd[data-level="warm"] { color: var(--amber); }
dd[data-level="hot"] { color: #ff8f9b; }

.mps-console.life {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 System schematic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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
.s-value.big { font-size: 34px; }
.s-value-sm { fill: #e8fff8; font-size: 16px; font-weight: 600; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-caption.state { font-size: 15px; font-weight: 600; letter-spacing: 2px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; transition: stroke 0.4s; }
.s-backing { fill: rgba(2, 8, 18, 0.84); stroke: var(--edge-soft); stroke-width: 1.5; }
.s-divider { stroke: var(--edge-soft); stroke-width: 1.5; }
.lamp { fill: #3d4f63; }
.duct { fill: none; stroke: #1b3d60; stroke-width: 18; stroke-linejoin: round; }
.s-stream { fill: none; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 10 16; transition: opacity 0.3s; }
.s-stream.station { stroke: var(--station); filter: drop-shadow(0 0 4px var(--station)); }
.s-stream.power { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
.s-stream.air { stroke: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.s-stream.grav { stroke: #8fa8ff; filter: drop-shadow(0 0 4px #6f8fff); }
.s-stream.idle { opacity: 0; }
/* Box states light the lamp and the state caption. */
#stationBox[data-state="on"] .lamp { fill: var(--station); filter: drop-shadow(0 0 5px var(--station)); }
#stationBox[data-state="on"] .state { fill: #e0d0ff; }
#stationBox[data-state="on"] .s-shell { stroke: rgba(197, 168, 240, 0.8); }
#shipBox[data-state="on"] .lamp { fill: var(--cyan); filter: drop-shadow(0 0 5px var(--cyan)); }
#shipBox[data-state="on"] .state { fill: var(--cyan); }
#plantBox[data-state="on"] .lamp { fill: var(--green); filter: drop-shadow(0 0 5px var(--green)); }
#plantBox[data-state="on"] .state { fill: var(--green); }
#plantBox[data-state="weak"] .lamp { fill: var(--amber); filter: drop-shadow(0 0 5px var(--amber)); }
#plantBox[data-state="weak"] .state, #plantBox[data-state="weak"] #plantEffect { fill: var(--amber); }
#plantBox[data-state="standby"] .state { fill: var(--station); }
#plantBox[data-state="off"] .lamp { fill: #ff5968; }
#plantBox[data-state="off"] .state { fill: #ff8f9b; }
#plantBox[data-state="off"] .s-shell { stroke: rgba(255, 90, 100, 0.7); }
.unit-label { fill: #cfe3f5; font-size: 12px; letter-spacing: 0.6px; }
.unit-value { fill: var(--text); font-size: 13px; font-weight: 600; }
.unit-track { fill: rgba(90, 140, 190, 0.22); }
.unit-fill { fill: var(--green); transition: width 0.3s; }
.unit[data-state="on"] .lamp { fill: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.unit[data-state="weak"] .lamp { fill: var(--amber); filter: drop-shadow(0 0 4px var(--amber)); }
.unit[data-state="weak"] .unit-fill { fill: var(--amber); }
.unit[data-state="off"] .lamp { fill: #ff5968; }
.unit[data-state="off"] .unit-value { fill: #ff8f9b; }
#unit3 .unit-fill { fill: #8fa8ff; }
#cabinBox .state { fill: var(--green); }
#cabinBox[data-state="degraded"] .state, #cabinBox[data-state="danger"] .state { fill: var(--amber); }
#cabinBox[data-state="degraded"] .s-shell, #cabinBox[data-state="danger"] .s-shell { stroke: rgba(255, 182, 72, 0.8); }
#cabinBox[data-state="lost"] .state { fill: #ff8f9b; }
#cabinBox[data-state="lost"] .s-shell { stroke: var(--red); }
#cabinTempValue[data-band="cold"], #cabinTempValue[data-band="freezing"] { fill: #8fd0ff; }
#cabinTempValue[data-band="warm"] { fill: var(--amber); }
#cabinTempValue[data-band="hot"] { fill: #ff8f9b; }
#gravityBox[data-state="on"] .s-shell { stroke: rgba(143, 168, 255, 0.8); }
#gravityBox[data-state="off"] #gravityValue { fill: var(--amber); }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.atmosphere, .systems { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.rows div { padding: 0.38rem 0; }
.rows dt { flex: none; }
.rows dd { min-width: 0; overflow-wrap: anywhere; text-align: right; font-size: 0.8rem; }
.gas, .group { display: grid; gap: 0.4rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.ghead { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; }
.ghead b { font-size: 0.95rem; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
.sub { font-size: 0.64rem; color: var(--muted); letter-spacing: 0.03em; }
.meter { position: relative; height: 0.55rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); }
.meter i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 1rem; background: var(--green); box-shadow: 0 0 0.5rem var(--green); transition: width 0.3s; }
.meter .mark { position: absolute; top: -0.25rem; bottom: -0.25rem; width: 2px; background: var(--amber); }
.gas[data-level="degraded"] .meter i, .gas[data-level="danger"] .meter i { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }
.gas[data-level="lost"] .meter i { background: var(--red); box-shadow: 0 0 0.5rem var(--red); }
.gas[data-level="ok"] b { color: var(--text); }
.gas[data-level="degraded"] b, .gas[data-level="danger"] b { color: var(--amber); }
.gas[data-level="lost"] b { color: #ff8f9b; }
.effect-bar i[data-level="warn"] { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }
.effect-bar i[data-level="bad"] { background: var(--red); box-shadow: 0 0 0.5rem var(--red); }
.grav-bar i { background: linear-gradient(90deg, #4a6cff, #8fb0ff); box-shadow: 0 0 0.5rem #6f8fff; }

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
.advisory[data-level="busy"] { color: var(--station); border-color: rgba(197, 168, 240, 0.5); }
.dock button { min-width: 6rem; }
.dock button[data-level="on"] { color: var(--green); }
.dock button[data-level="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[data-level="off"] { color: #ff8f9b; }
.dock button[data-level="off"] .ring { border-color: rgba(255, 90, 90, 0.7); background: radial-gradient(circle, rgba(110, 24, 30, 0.7), rgba(28, 6, 8, 0.85)); box-shadow: 0 0 1rem rgba(255, 70, 85, 0.35); }
.dock button[data-level="station"] { color: var(--station); }
.dock button[data-level="station"] .ring { border-color: var(--station); box-shadow: 0 0 1rem rgba(197, 168, 240, 0.4); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.thermo { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1rem; padding: 0.6rem 0 1rem; text-align: center; }
.thermo b { display: block; font-size: 2.4rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; }
#diagnosticsDialog { width: min(44rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.seg button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.5); }

/* Critical damage (Combat, Beta9): the banner at the top of the Systems panel (the live console's). */
.crit-banner { margin: 0.4rem 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: rgba(255, 79, 79, 0.14); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
`;var mt=`<!-- The life support system: what feeds it (the station over the umbilical, or ship power) on the left, the plant
     in the middle, and what it supplies (the cabin's air and temperature, and gravity) on the right. -->
<svg id="schematic" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The station feed and ship power supply the life support plant, which supplies the cabin air and gravity">
  <!-- Ducts and their streams -->
  <path d="M260 175H310V255H355" class="duct"/>
  <path id="stationStream" d="M260 175H310V255H355" class="s-stream station idle"/>
  <path d="M260 480H310V420H355" class="duct"/>
  <path id="shipStream" d="M260 480H310V420H355" class="s-stream power idle"/>
  <path d="M645 255H692V215H740" class="duct"/>
  <path id="airStream" d="M645 255H692V215H740" class="s-stream air idle"/>
  <path d="M645 445H692V500H740" class="duct"/>
  <path id="gravityStream" d="M645 445H692V500H740" class="s-stream grav idle"/>

  <!-- Station feed -->
  <g id="stationBox" class="box">
    <text class="s-label" x="140" y="58" text-anchor="middle">STATION FEED</text>
    <rect x="20" y="70" width="240" height="210" rx="18" class="s-shell"/>
    <circle cx="52" cy="104" r="9" class="lamp"/>
    <text id="feedState" class="s-caption state" x="70" y="110">\u2014</text>
    <text class="s-caption" x="140" y="140" text-anchor="middle">OVER THE UMBILICAL</text>
    <line x1="40" y1="156" x2="240" y2="156" class="s-divider"/>
    <text class="s-caption" x="44" y="186">AIR</text><text id="feedAir" class="s-value-sm" x="236" y="186" text-anchor="end">\u2014</text>
    <text class="s-caption" x="44" y="220">HEAT</text><text id="feedHeat" class="s-value-sm" x="236" y="220" text-anchor="end">\u2014</text>
    <text class="s-caption" x="44" y="254">POWER</text><text id="feedPower" class="s-value-sm" x="236" y="254" text-anchor="end">\u2014</text>
  </g>
  <!-- Ship power -->
  <g id="shipBox" class="box">
    <text class="s-label" x="140" y="388" text-anchor="middle">SHIP POWER</text>
    <rect x="20" y="400" width="240" height="160" rx="18" class="s-shell"/>
    <circle cx="52" cy="434" r="9" class="lamp"/>
    <text id="shipState" class="s-caption state" x="70" y="440">\u2014</text>
    <text class="s-caption" x="140" y="478" text-anchor="middle">FROM THE SHIP BUS</text>
    <text id="shipPower" class="s-value big" x="140" y="530" text-anchor="middle">\u2014</text>
  </g>
  <!-- The plant -->
  <g id="plantBox" class="box">
    <text class="s-label" x="500" y="128" text-anchor="middle">LIFE SUPPORT PLANT</text>
    <rect x="355" y="140" width="290" height="400" rx="18" class="s-shell"/>
    <circle cx="387" cy="174" r="9" class="lamp"/>
    <text id="plantState" class="s-caption state" x="405" y="180">\u2014</text>
    <text class="s-caption" x="500" y="216" text-anchor="middle">EFFECTIVENESS</text>
    <text id="plantEffect" class="s-value big" x="500" y="252" text-anchor="middle">\u2014</text>
    <line x1="375" y1="272" x2="625" y2="272" class="s-divider"/>
    <g id="plantUnits"></g>
  </g>
  <!-- Cabin -->
  <g id="cabinBox" class="box">
    <text class="s-label" x="860" y="58" text-anchor="middle">CABIN</text>
    <rect x="740" y="70" width="240" height="300" rx="18" class="s-shell"/>
    <text class="s-caption" x="860" y="104" text-anchor="middle">AMBIENT TEMPERATURE</text>
    <text id="cabinTempValue" class="s-value big" x="860" y="144" text-anchor="middle">\u2014</text>
    <line x1="760" y1="166" x2="960" y2="166" class="s-divider"/>
    <text class="s-caption" x="764" y="200">OXYGEN</text><text id="cabinO2" class="s-value-sm" x="956" y="200" text-anchor="end">\u2014</text>
    <text class="s-caption" x="764" y="236">CO\u2082</text><text id="cabinCO2" class="s-value-sm" x="956" y="236" text-anchor="end">\u2014</text>
    <text class="s-caption" x="764" y="272">CO</text><text id="cabinCO" class="s-value-sm" x="956" y="272" text-anchor="end">\u2014</text>
    <line x1="760" y1="294" x2="960" y2="294" class="s-divider"/>
    <text id="cabinState" class="s-caption state" x="860" y="336" text-anchor="middle">\u2014</text>
  </g>
  <!-- Gravity -->
  <g id="gravityBox" class="box">
    <text class="s-label" x="860" y="428" text-anchor="middle">GRAVITY</text>
    <rect x="740" y="440" width="240" height="120" rx="18" class="s-shell"/>
    <text id="gravityValue" class="s-value big" x="860" y="500" text-anchor="middle">\u2014</text>
    <text id="gravityState" class="s-caption" x="860" y="534" text-anchor="middle">\u2014</text>
  </g>
  <text id="outside" class="s-caption" x="500" y="600" text-anchor="middle">OUTSIDE \xB7 SPACE</text>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">LIFE SUPPORT CONTROL</div>
    <div class="scan-caption" id="caption">ATMOSPHERE \xB7 TEMPERATURE \xB7 GRAVITY</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state life-state" id="stateBox" title="Habitability"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.4-7-10.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 16.6 12 21 12 21Z"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the air -->
<div class="col left">
  <section class="panel atmosphere" aria-label="Atmosphere">
    <div class="thead"><h2>ATMOSPHERE</h2><small id="habitability" class="chip">\u2014</small></div>
    <div class="gas" id="gasO2"><div class="ghead"><small>OXYGEN</small><b data-value>\u2014</b></div><div class="meter"><i data-fill></i><span class="mark" data-mark></span></div><small class="sub" data-note>\u2014</small></div>
    <div class="gas" id="gasCO2"><div class="ghead"><small>CARBON DIOXIDE</small><b data-value>\u2014</b></div><div class="meter"><i data-fill></i><span class="mark" data-mark></span></div><small class="sub" data-note>\u2014</small></div>
    <div class="gas" id="gasCO"><div class="ghead"><small>CARBON MONOXIDE</small><b data-value>\u2014</b></div><div class="meter"><i data-fill></i><span class="mark" data-mark></span></div><small class="sub" data-note>\u2014</small></div>
    <dl class="rows">
      <div><dt>NON-HABITABLE IN</dt><dd id="timeLeft">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: the systems -->
<div class="col right">
  <section class="panel systems" aria-label="Life support systems">
    <div class="thead"><h2>SYSTEMS</h2><small id="sourceChip" class="chip">\u2014</small></div>
    <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
    <dl class="rows">
      <div><dt>SOURCE</dt><dd id="sourceRow">\u2014</dd></div>
      <div><dt>POWER DRAW</dt><dd id="drawRow">\u2014</dd></div>
      <div><dt>SHIP PLANT</dt><dd id="plantRow">\u2014</dd></div>
    </dl>
    <div class="group"><div class="ghead"><small>EFFECTIVENESS</small><b id="effectRow">\u2014</b></div><div class="bar effect-bar"><i id="effectFill"></i></div><small class="sub" id="effectNote">\u2014</small></div>
    <div class="group"><div class="ghead"><small>GRAVITY</small><b id="gravityRow">\u2014</b></div><div class="bar grav-bar"><i id="gravityFill"></i></div><small class="sub" id="gravityNote">\u2014</small></div>
    <dl class="rows">
      <div><dt>CABIN</dt><dd id="cabinTemp">\u2014</dd></div>
      <div><dt>THERMOSTAT</dt><dd id="setpointRow">\u2014</dd></div>
      <div><dt>OUTSIDE</dt><dd id="outsideRow">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Life support functions">
  <button type="button" id="lifeBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.4-7-10.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 16.6 12 21 12 21Z"/></svg></span><span id="lifeLabel">LIFE SUPPORT ON</span></button>
  <button type="button" id="gravityBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13M7 11l5 5 5-5"/><path d="M4 20h16"/></svg></span><span id="gravityLabel">GRAVITY ON</span></button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="thermostatBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0Z"/><path d="M12 17v-6"/></svg></span>THERMOSTAT</button>
  <button type="button" id="diagnosticsBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Thermostat -->
<dialog id="thermostatDialog" class="modal narrow" aria-labelledby="thermostatTitle">
  <div class="mhead"><h2 id="thermostatTitle">THERMOSTAT</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="thermo">
    <button type="button" id="setDown" class="icon-btn" aria-label="One degree cooler"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button>
    <div><b id="setpointValue">21 \xB0C</b><small>CABIN SETPOINT</small></div>
    <button type="button" id="setUp" class="icon-btn" aria-label="One degree warmer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button>
  </div>
  <p class="mnote">The cabin temperature the thermal regulator holds, from 16 to 26 \xB0C.</p>
</dialog>

<!-- Diagnostics -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fictional model; rates and limits are provisional gameplay values.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Station feed over the umbilical, damage to the plant, and the demo clock</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Docked with the umbilical connected, the plant on and undamaged, air and temperatures normal</span></button>
    <a href="../Docking/index.html" target="_blank" rel="noopener"><b>Docking Control</b><span>Where the umbilical is run out and retracted</span></a>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>STATION</h3>
        <label class="switch"><input type="checkbox" id="demoFeed"><span></span>Docked, umbilical connected</label>
        <p class="mnote">Stands in for Docking Control. While connected, the station feeds air, heat and gravity over the umbilical and the ship's plant is redundant.</p>
      </div>
      <div class="msection">
        <h3>SHIP PLANT</h3>
        <div class="field" data-field="damage"><div><small>DAMAGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <p class="mnote">Damage lowers the plant's effectiveness. Below 80% it cannot keep up with the crew and the air slowly gets worse.</p>
      </div>
      <div class="msection">
        <h3>DEMO CLOCK</h3>
        <div class="seg" role="group" aria-label="Demo clock"><button type="button" data-speed="1">\xD71</button><button type="button" data-speed="10">\xD710</button><button type="button" data-speed="60">\xD760</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var ut=[`Shared/console-ui.js`,`Shared/habitability.js`,`LifeSupport/lifesupport.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function ft(A){var ie=A.globals.window;A.globals.self;A.globals.globalThis;A.globals.top;A.globals.parent;var l$1=A.globals.document,Le=A.globals.location;A.globals.history;var ge=A.globals.localStorage,Me=A.globals.sessionStorage,he=A.globals.setTimeout,Be=A.globals.setInterval,Ne=A.globals.clearTimeout;A.globals.clearInterval;var De=A.globals.requestAnimationFrame;A.globals.cancelAnimationFrame;var ue=A.globals.addEventListener;A.globals.removeEventListener;A.globals.dispatchEvent;A.globals.open;A.globals.Audio;A.globals.AudioContext;A.globals.webkitAudioContext;A.globals.fetch;var Re=A.globals.performance,Ie=A.globals.Date,we=A.globals.MPS_CLOCK,Pe=A.globals.MPS_STATIONS,Fe=A.globals.MPS_DISPLAY;A.globals.module;A.globals.exports;A.globals.define;var oe,ce,be,ke,Se,Ce,Ee,me;A.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var oe=(function(){"use strict";let r=e=>l$1.getElementById(e),M=(e,n,d)=>Math.min(d,Math.max(n,e)),Y=()=>parseFloat(getComputedStyle(l$1.documentElement).fontSize)||16;function v(){B(),Be(B,1e3)}let U=null;function $(e){let n=r(`notice`);n.textContent!==e&&(n.textContent=e),n.classList.add(`show`),Ne(U),U=he(()=>n.classList.remove(`show`),4500)}let H=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,X={LY:H,BKM:1e9,MKM:1e6,KM:1};function F(e){return e>=H*.01?`LY`:e>=1e9?`BKM`:e>=1e6?`MKM`:`KM`}function I(e){let n=F(e),d=e/X[n];return(d>=100?d.toLocaleString(void 0,{maximumFractionDigits:0}):d.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:n===`LY`?3:1}))+` `+n}function z(e){let n=F(e),d=e/X[n],f={LY:d===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[n];return d.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:n===`LY`?3:1})+` `+f}let N=e=>NavWorld.courseLabel(e),V=e=>NavWorld.turnLabel(Math.abs(e)<.05?0:e);function G(e,n){let{min:d,max:f,step:y}=n,p=n.value,E=Infinity,x=-Infinity,P=!1,O=!1;e.tabIndex=0,e.setAttribute(`role`,`slider`),e.setAttribute(`aria-orientation`,`vertical`),e.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let o=m=>e.querySelector(`.vs-`+m),w=m=>f===d?0:(m-d)/(f-d);function i(m){let S=y?Math.round((m-d)/y)*y+d:m;return M(+S.toFixed(6),Math.max(d,x),Math.min(f,E))}function a(){let m=w(p)*100;o(`thumb`).style.bottom=m+`%`,o(`fill`).style.height=m+`%`,o(`limit`).hidden=!(E<f),E<f&&(o(`limit`).style.height=(1-w(E))*100+`%`),o(`floor`).hidden=!(x>d),x>d&&(o(`floor`).style.height=w(x)*100+`%`),o(`value`).textContent=n.label?n.label(p):``,e.setAttribute(`aria-valuemin`,d),e.setAttribute(`aria-valuemax`,f),e.setAttribute(`aria-valuenow`,+p.toFixed(4)),e.setAttribute(`aria-valuetext`,n.format?n.format(p):String(p)),e.setAttribute(`aria-disabled`,String(P)),e.tabIndex=P?-1:0,e.querySelectorAll(`.vs-tick`).forEach(S=>S.classList.toggle(`current`,Math.abs(+S.dataset.value-p)<1e-6))}function u(m,S){if(m=i(m),m===p)return a();p=m,a(),S&&n.onInput?.(p)}function k(m){let S=o(`body`).getBoundingClientRect();u(d+M(1-(m.clientY-S.top)/S.height,0,1)*(f-d),!0)}e.addEventListener(`pointerdown`,m=>{P||(m.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(m.pointerId),O=!0,k(m))}),e.addEventListener(`pointermove`,m=>O&&k(m));for(let m of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(m,()=>O=!1);e.addEventListener(`keydown`,m=>{if(P)return;let S=n.keyStep||y,K={ArrowUp:S,ArrowRight:S,ArrowDown:-S,ArrowLeft:-S,PageUp:S*5,PageDown:-S*5};if(m.key in K)u(p+K[m.key],!0);else if(m.key===`Home`)u(d,!0);else if(m.key===`End`)u(f,!0);else return;m.preventDefault()});function q(m){o(`scale`).replaceChildren(...m.map(S=>{let K=l$1.createElement(`div`);return K.className=`vs-tick`+(S.label?` major`:``),K.style.bottom=w(S.value)*100+`%`,K.dataset.value=S.value,S.label&&K.append(Object.assign(l$1.createElement(`b`),{textContent:S.label})),K})),a()}return a(),{get value(){return p},set:m=>u(m,!1),setRange(m,S){d=m,f=S,p=i(p),a()},setLimit(m){m!==E&&(E=m,p=i(p),a())},setFloor(m){m!==x&&(x=m,p=i(p),a())},setDisabled(m){m!==P&&(P=m,a())},setTicks:q}}function L(e,n){let d=String(n.value??``),f=!0;e.innerHTML=`<div class="keypad"><div class="keypad-label">${n.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${n.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${n.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=e.querySelector(`[data-entry]`),p=e.querySelector(`.keypad-error`),E=()=>y.textContent=d||`0`;function x(o){p.textContent=``,o===`CLR`?d=``:o===`⌫`?d=f?``:d.slice(0,-1):o===`±`?n.signed&&(d=d.startsWith(`-`)?d.slice(1):`-`+d):(f&&(d=d.startsWith(`-`)&&n.signed?`-`:``),o===`.`?!d.includes(`.`)&&(n.decimals??3)>0&&(d+=d.replace(`-`,``)?`.`:`0.`):d.replace(/[-.]/g,``).length<10&&(!d.includes(`.`)||d.split(`.`)[1].length<(n.decimals??3))&&(d+=o)),f=!1,E()}let P=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,n.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];e.querySelector(`.keypad-keys`).replaceChildren(...P.map(o=>{if(!o)return l$1.createElement(`span`);let w=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:o});return w.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[o]||o),w.onclick=()=>x(o),o===`⌫`&&(w.style.gridColumn=`span 2`),w}));function O(){let o=Number(d),w=d===``||d===`-`||!Number.isFinite(o)?`Enter a number.`:n.validate?.(o);if(w)return p.textContent=w;n.onSave(o)}e.querySelector(`[data-save]`).onclick=O,e.querySelector(`[data-cancel]`).onclick=()=>n.onCancel(),e.onkeydown=o=>{if(/^[0-9.]$/.test(o.key))x(o.key);else if(o.key===`Backspace`)x(`⌫`);else if(o.key===`-`&&n.signed)x(`±`);else if(o.key===`Enter`)O();else return;o.preventDefault()},E(),e.querySelector(`[data-save]`).focus()}function J(e,n,d={}){e.setAttribute(`inputmode`,`none`);let f=Object.assign(l$1.createElement(`div`),{className:`search-keys`,hidden:!0});f.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=f.querySelector(`.search-status`),E=()=>p.textContent=d.status?d.status():``;function x(a){let u=e.selectionStart??e.value.length,k=e.selectionEnd??e.value.length;e.setRangeText(a,u,k,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function P(){let a=e.selectionStart??e.value.length,u=e.selectionEnd??e.value.length;a===u&&a>0?e.setRangeText(``,a-1,u,`end`):a!==u&&e.setRangeText(``,a,u,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function O(a){if(a===`DONE`)return w();a===`CLEAR`?(e.value=``,e.dispatchEvent(new Event(`input`,{bubbles:!0}))):a===`⌫`?P():x(a===`SPACE`?` `:d.upper?a:a.toLowerCase())}f.querySelector(`.search-rows`).replaceChildren(...y.map(a=>{let u=Object.assign(l$1.createElement(`div`),{className:`search-row`});return u.replaceChildren(...[...a].map(k=>{let q=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:k===`SPACE`?``:k});return q.dataset.key=k,q.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[k]||k),k===`DONE`&&(q.className=`primary`),q.addEventListener(`pointerdown`,m=>m.preventDefault()),q.addEventListener(`mousedown`,m=>m.preventDefault()),q.onclick=()=>O(k),q})),u})),n.after(f);function o(){!f.hidden||d.enabled&&!d.enabled()||(n.hidden=!0,f.hidden=!1,E())}function w(){f.hidden=!0,n.hidden=!1,e.blur(),d.onDone?.()}return e.addEventListener(`focus`,o),e.addEventListener(`click`,o),e.addEventListener(`input`,()=>queueMicrotask(E)),e.addEventListener(`keydown`,a=>{a.key===`Enter`&&(a.preventDefault(),w())}),{show:o,hide:w,reset:()=>{f.hidden=!0,n.hidden=!1},element:f}}function Q(e){let n=r(e);n.open||n.showModal(),n.dispatchEvent(new Event(`opened`))}function te(){l$1.querySelectorAll(`[data-open]`).forEach(e=>e.onclick=()=>Q(e.dataset.open)),l$1.querySelectorAll(`dialog [data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),l$1.querySelectorAll(`dialog.modal`).forEach(e=>e.addEventListener(`click`,n=>{n.target===e&&e.close()}))}function ae(e,n,{onChange:d}={}){let f=Object.fromEntries(Object.entries(n).map(([O,o])=>[O,o.value])),y=e.querySelector(`.fields-view`),p=l$1.createElement(`div`);p.hidden=!0,y.after(p);let E=y.querySelector(`[data-error]`);function x(){p.hidden=!0,y.hidden=!1}function P(){for(let[O,o]of Object.entries(n))e.querySelector(`[data-field="${O}"] [data-value]`).textContent=o.format(f[O])}for(let[O,o]of Object.entries(n))e.querySelector(`[data-field="${O}"] [data-edit]`).onclick=()=>{E.textContent=``,y.hidden=!0,p.hidden=!1,L(p,m(l({},o),{unit:typeof o.unit==`function`?o.unit():o.unit,value:f[O],onSave(w){f[O]=w,x(),P(),d?.(O,w)},onCancel:x}))};return e.addEventListener(`cancel`,O=>{p.hidden||(O.preventDefault(),x())}),e.addEventListener(`close`,x),P(),{values:f,paint:P,error:O=>E&&(E.textContent=O),closePad:x}}function t(e,n,d,f){let y=d,p=()=>e.querySelectorAll(`[${n}]`).forEach(E=>E.classList.toggle(`active`,E.getAttribute(n)===y));return e.querySelectorAll(`[${n}]`).forEach(E=>E.onclick=()=>{y=E.getAttribute(n),p(),f?.(y)}),p(),{get value(){return y}}}let _=e=>(e<0?`−`:``)+Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,c=e=>e.toLocaleString(void 0,{maximumFractionDigits:4});function T(e,n,d,f){let y=l$1.createElement(`canvas`);y.width=e*d,y.height=n*d;let p=y.getContext(`2d`);p.scale(d,d);let E=7,x=()=>((E=E*16807%2147483647)-1)/2147483646,P=p.createRadialGradient(e/2,n/2,0,e/2,n/2,Math.hypot(e,n)/2);P.addColorStop(0,`#061428`),P.addColorStop(1,`#01050c`),p.fillStyle=P,p.fillRect(0,0,e,n);for(let[w,i,a,u]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let k=p.createRadialGradient(w*e,i*n,0,w*e,i*n,a*Math.max(e,n));k.addColorStop(0,u),k.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=k,p.fillRect(0,0,e,n)}let O=Math.round(e*n/(f*f*5)),o=f/16;for(let w=0;w<O;w++){let i=x();p.fillStyle=`rgba(${200+x()*55}, ${210+x()*45}, 255, ${.15+i*i*.7})`,p.beginPath(),p.arc(x()*e,x()*n,(.3+i**3*1.2)*o,0,Math.PI*2),p.fill()}return y}function Z(e){let n=10**Math.floor(Math.log10(e)),d=e/n;return(d<=1?1:d<=2?2:d<=2.5?2.5:d<=5?5:10)*n}function b(e,n,d,f){if(![...e,...n].every(Number.isFinite))return null;let y=n[0]-e[0],p=n[1]-e[1],E=0,x=1,P=[-y,y,-p,p],O=[e[0],d-e[0],e[1],f-e[1]];for(let o=0;o<4;o++){if(P[o]===0){if(O[o]<0)return null;continue}let w=O[o]/P[o];if(P[o]<0?E=Math.max(E,w):x=Math.min(x,w),E>x)return null}return[e[0]+E*y,e[1]+E*p,e[0]+x*y,e[1]+x*p]}function D(e,n,{width:d,height:f,rem:y,avoid:p=[],keepClear:E=null}){let x=(o,w=400)=>`${w} ${o*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,P=[...l$1.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(o=>{let w=o.getBoundingClientRect();return{x:w.left,y:w.top,w:w.width,h:w.height}});for(let o of n)P.push({x:o.x-y*.45,y:o.y-y*.45,w:y*.9,h:y*.9});let O=y*1.05;n.sort((o,w)=>w.priority-o.priority),e.textAlign=`left`,e.textBaseline=`alphabetic`;for(let o of n){e.font=x(.84,500);let w=e.measureText(o.name).width;e.font=x(.76);let i=o.detail?e.measureText(o.detail).width:0,a=Math.max(w,i),u=o.detail?O*2:O,k=o.radius+y*.55,m=[[o.x+k,o.y-O*.75],[o.x-k-a,o.y-O*.75],[o.x-a/2,o.y-k-u],[o.x-a/2,o.y+k]].find(([se,le])=>se<y*.3||le<y*.3||se+a>d-y*.3||le+u>f-y*.3||p.some(ne=>se<ne.x+ne.w&&se+a>ne.x&&le<ne.y+ne.h&&le+u>ne.y)||E&&!o.insideHub&&Math.hypot(M(E.cx,se,se+a)-E.cx,M(E.cy,le,le+u)-E.cy)<E.r?!1:!P.some(ne=>se<ne.x+ne.w+y*.3&&se+a+y*.3>ne.x&&le<ne.y+ne.h+y*.2&&le+u+y*.2>ne.y));if(!m)continue;let[S,K]=m,fe={x:S,y:K,w:a,h:u};P.push(fe),o.contact&&(o.contact.labelBox=fe),e.save(),e.shadowColor=`rgba(0, 0, 0, 0.9)`,e.shadowBlur=y*.35,e.font=x(.84,500),e.fillStyle=`#eef7ff`,e.fillText(o.name,S,K+O*.8),o.detail&&(e.font=x(.76),e.fillStyle=`#9fbad1`,e.fillText(o.detail,S,K+O*1.82)),e.restore()}}function R(){l$1.addEventListener(`contextmenu`,e=>{e.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&e.preventDefault()})}function B(){let e=new Ie,n=d=>String(d).padStart(2,`0`);r(`stardate`).textContent=`${e.getFullYear()+500}.${n(e.getMonth()+1)}.${n(e.getDate())}`,r(`clock`).textContent=`${n(e.getHours())}:${n(e.getMinutes())}:${n(e.getSeconds())}`}return{$:r,clamp:M,rem:Y,say:$,units:X,unitFor:F,formatDistance:I,distanceWords:z,courseLabel:N,turnLabel:V,verticalSlider:G,keypad:L,searchKeyboard:J,openDialog:Q,wireDialogs:te,fieldForm:ae,segmented:t,angleFormat:_,numberFormat:c,buildStarfield:T,niceStep:Z,clipSegment:b,placeLabels:D,guardTouch:R,paintClock:B,startClock:v}})();A.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`});var ce=(function(){"use strict";let r=`xmps-demo-habitability`;function M(){try{let I=JSON.parse(ge.getItem(r)||`null`);return I&&typeof I.habitable==`boolean`?I:{habitable:!0}}catch{return{habitable:!0}}}function Y(I,z=``){let N=M();if(!(N.habitable===I&&(I||N.cause===z))){try{ge.setItem(r,JSON.stringify({habitable:I,cause:z,at:Ie.now()}))}catch{}H()}}let v=null,U=null;function $(){let I=l$1.createElement(`style`);I.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,l$1.head.append(I),v=l$1.createElement(`div`),v.className=`non-habitable`,v.id=`nonHabitable`,v.setAttribute(`role`,`alertdialog`),v.setAttribute(`aria-modal`,`true`),v.setAttribute(`aria-labelledby`,`nonHabitableTitle`),v.hidden=!0,v.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,l$1.body.append(v)}function H(){if(!v)return;let I=M();if(v.hidden=I.habitable,v.querySelector(`#nonHabitableCause`).textContent=I.cause?I.cause.toUpperCase():``,v.querySelectorAll(`button, a`).forEach(z=>z.remove()),U){let z=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});z.onclick=U,v.append(z)}else v.append(Object.assign(l$1.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));I.habitable||l$1.querySelectorAll(`dialog[open]`).forEach(z=>z.close())}let X=!1;function F({onRestart:I}={}){U=I||U,v||$(),X||(X=!0,ue(`storage`,z=>{(z.key===r||z.key===null)&&H()})),H()}return l$1.currentScript?.hasAttribute(`data-watch`)&&(l$1.body?F():ue(`DOMContentLoaded`,()=>F())),{KEY:r,read:M,report:Y,watch:F}})();A.script(`LifeSupport/lifesupport.js`,{src:`lifesupport.js?v=20261109`});var be=()=>typeof we==`object`&&!!we&&we.replaying;(function(){"use strict";let{$:r,say:M,clamp:Y,numberFormat:v}=oe,U=.1,$={o2:{name:`Oxygen`,nominal:21,worse:-1,degraded:19.5,danger:16,lethal:10,scale:[0,25],unit:`%`,digits:1,cause:`Oxygen exhausted`},co2:{name:`Carbon dioxide`,nominal:.4,worse:1,degraded:1,danger:3,lethal:8,scale:[0,10],unit:`%`,digits:2,cause:`Carbon dioxide poisoning`},co:{name:`Carbon monoxide`,nominal:2,worse:1,degraded:35,danger:200,lethal:800,scale:[0,1e3],unit:`ppm`,digits:0,cause:`Carbon monoxide poisoning`}},H=600,X=Object.fromEntries(Object.entries($).map(([s,h])=>[s,Math.abs(h.lethal-h.nominal)/H])),F=1.25,I=2,z=.08,N=.04,V=-20,G=-270,L=12,J=.2,Q=2,te=3,ae=()=>({station:!0,plantOn:!0,gravityOn:!0,damage:0,setpoint:21,speed:1,o2:$.o2.nominal,co2:$.co2.nominal,co:$.co.nominal,g:1,cabin:21,lost:!1,cause:``,time:0}),t=ae(),_=()=>Y((100-t.damage)/100,0,1),c=()=>t.station?I:t.plantOn?F*_():0,T=()=>t.station?1:t.plantOn?_():0,Z=()=>t.station?L:G,b=()=>t.cabin,D=()=>(t.plantOn?Q:0)+(t.gravityOn?te:0),R=(s,h=t[s])=>{let g=$[s],C=j=>g.worse<0?h<j:h>j;return C(g.lethal)?`lost`:C(g.danger)?`danger`:C(g.degraded)?`degraded`:`ok`},B={ok:0,degraded:1,danger:2,lost:3},e=()=>t.lost?`lost`:Object.keys($).map(s=>R(s)).reduce((s,h)=>B[h]>B[s]?h:s,`ok`);function n(){let s=1-c();return s<=0?null:Math.min(...Object.entries($).map(([h,g])=>Math.abs(g.lethal-t[h])/(X[h]*s)))}function d(s){if(t.lost)return;t.time+=s;let h=1-c();for(let[ee,de]of Object.entries($)){let re=de.worse*X[ee]*h*s;t[ee]=h>0?t[ee]+re:de.worse<0?Math.min(de.nominal,t[ee]+re):Math.max(de.nominal,t[ee]+re)}let g=z*T(),C=Z(),j=t.cabin;j-=N*Math.min(1,Math.max(0,j-C)/30)*s,j<t.setpoint?j=Math.min(t.setpoint,j+g*s):j>t.setpoint&&(j=Math.max(t.setpoint,j-g*s)),t.cabin=Math.max(C,j),t.g=t.gravityOn?Math.min(1,t.g+J*s):Math.max(0,t.g-J*s);let W=Object.entries($).find(([ee])=>R(ee)===`lost`);(W||b()<=V)&&f(W?W[1].cause:`Cabin frozen`)}function f(s){t.lost=!0,t.cause=s,ce.report(!1,s),S()}function y(){t.lost||(t.plantOn=!t.plantOn,t.plantOn?M(t.station?`Ship life support on. Redundant while the station feeds us.`:`Ship life support on.`):M(t.station?`Ship life support off. The station is feeding us over the umbilical.`:`Ship life support OFF. Nothing is supplying the air.`),S())}function p(){t.lost||(t.gravityOn=!t.gravityOn,M(t.gravityOn?`Gravity on. Ramping to 1 g.`:`Gravity off. Ramping to zero g.`),S())}function E(s){t.setpoint=Y(Math.round(s),16,26),S()}let x=(s,h,g)=>{let C=l$1.createElementNS(`http://www.w3.org/2000/svg`,s);for(let[j,W]of Object.entries(h))C.setAttribute(j,W);return g&&(C.textContent=g),C},P=[`O₂ GENERATOR`,`CO₂ SCRUBBER`,`THERMAL REGULATOR`,`GRAVITY GENERATOR`];P.forEach((s,h)=>{let g=292+h*60,C=x(`g`,{class:`unit`,id:`unit`+h});C.append(x(`rect`,{x:371,y:g,width:258,height:48,rx:9,class:`s-backing`}),x(`circle`,{cx:389,cy:g+17,r:6,class:`lamp`}),x(`text`,{class:`unit-label`,x:403,y:g+22},s),x(`text`,{class:`unit-value`,x:619,y:g+22,"text-anchor":`end`},`—`),x(`rect`,{x:383,y:g+32,width:234,height:6,rx:3,class:`unit-track`}),x(`rect`,{x:383,y:g+32,width:234,height:6,rx:3,class:`unit-fill`})),r(`plantUnits`).append(C)});let O=s=>s<5?`freezing`:s<17?`cold`:s<=25?`ok`:s<=30?`warm`:`hot`,o={stationStream:0,shipStream:0,airStream:0,gravityStream:0},w=Re.now();function i(){let s=Re.now(),h=Math.min(.25,(s-w)/1e3),g=!t.lost,C=_();w=s;let j={stationStream:g&&t.station,shipStream:g&&!t.station&&D()>0,airStream:g&&c()>0,gravityStream:g&&t.gravityOn};for(let[re,pe]of Object.entries(j))r(re).classList.toggle(`idle`,!pe),o[re]-=(pe?50:0)*h,r(re).style.strokeDashoffset=o[re];let W=(re,pe)=>r(re).textContent!==pe&&(r(re).textContent=pe);r(`stationBox`).dataset.state=t.station?`on`:`off`,W(`feedState`,t.station?`CONNECTED`:`NOT CONNECTED`),W(`feedAir`,t.station?`SUPPLYING`:`—`),W(`feedHeat`,t.station?`SUPPLYING`:`—`),W(`feedPower`,t.station?`${D().toFixed(1)} PU`:`—`);let ee=t.station?0:D();r(`shipBox`).dataset.state=ee>0?`on`:`off`,W(`shipState`,t.station?`STATION SUPPLYING`:ee>0?`SUPPLYING`:`NOTHING DRAWN`),W(`shipPower`,`${ee.toFixed(1)} PU`),r(`plantBox`).dataset.state=t.plantOn?C<.8?`weak`:`on`:t.station?`standby`:`off`,W(`plantState`,t.station?t.plantOn?`ON · REDUNDANT`:`STANDBY`:t.plantOn?`ON`:`OFF`),W(`plantEffect`,`${(C*100).toFixed(0)}%`),P.forEach((re,pe)=>{let Ae=r(`unit`+pe),ve=pe===3,je=ve?t.gravityOn:t.plantOn;Ae.dataset.state=je?!ve&&C<.8?`weak`:`on`:`off`,Ae.querySelector(`.unit-value`).textContent=ve?t.gravityOn?`${te.toFixed(1)} PU`:`OFF`:t.plantOn?`${(C*100).toFixed(0)}%`:`OFF`,Ae.querySelector(`.unit-fill`).setAttribute(`width`,234*(ve?t.g:t.plantOn?C:0))});let de=e();r(`cabinBox`).dataset.state=de,W(`cabinTempValue`,`${t.cabin.toFixed(1)} \xB0C`),r(`cabinTempValue`).dataset.band=O(t.cabin),W(`cabinO2`,q(`o2`)),W(`cabinCO2`,q(`co2`)),W(`cabinCO`,q(`co`)),W(`cabinState`,k[de]),r(`gravityBox`).dataset.state=t.gravityOn?`on`:`off`,W(`gravityValue`,`${t.g.toFixed(2)} g`),W(`gravityState`,t.gravityOn?t.g>=.999?`PLATING ON`:`RAMPING UP`:t.g>.001?`RAMPING DOWN`:`ZERO G`),W(`outside`,t.station?`OUTSIDE \xB7 STATION BAY \xB7 ${L} \xB0C`:`OUTSIDE \xB7 SPACE \xB7 ${G} \xB0C`)}let a=(s,h)=>{let g=r(s);g.textContent!==h&&(g.textContent=h)},u=s=>{let h=Math.ceil(s),g=Math.floor(h/3600),C=Math.floor(h%3600/60),j=h%60;return g?`${g}h ${String(C).padStart(2,`0`)}m`:C?`${C}m ${String(j).padStart(2,`0`)}s`:`${j}s`},k={ok:`HABITABLE`,degraded:`DEGRADED`,danger:`DANGEROUS`,lost:`NON-HABITABLE`},q=(s,h=t[s])=>`${h.toFixed($[s].digits)}${$[s].unit===`%`?`%`:` ppm`}`;function m$1(s,h){let g=$[s],C=r(h),[j,W]=g.scale,ee=re=>Y((re-j)/(W-j),0,1)*100;C.querySelector(`[data-value]`).textContent=t.lost?`—`:q(s),C.querySelector(`[data-fill]`).style.width=ee(t[s])+`%`,C.querySelector(`[data-mark]`).style.left=ee(g.danger)+`%`;let de=t.lost?`lost`:R(s);C.dataset.level=de,C.querySelector(`[data-note]`).textContent=`Normal ${q(s,g.nominal)} \xB7 danger ${g.worse<0?`below`:`above`} ${q(s,g.danger)}`}function S(){let s=e(),h=n();a(`state`,k[s]),r(`stateBox`).dataset.level=s,a(`habitability`,k[s]),r(`habitability`).dataset.level=s,m$1(`o2`,`gasO2`),m$1(`co2`,`gasCO2`),m$1(`co`,`gasCO`),a(`timeLeft`,t.lost?`NON-HABITABLE`:h===null?`Air holding`:u(h)),r(`timeLeft`).dataset.level=t.lost?`lost`:h===null?`ok`:h<180?`lost`:`danger`,a(`sourceChip`,t.lost?`NON-HABITABLE`:t.station?`STATION`:t.plantOn?`SHIP`:`NONE`),r(`sourceChip`).dataset.level=t.lost?`lost`:t.station?`station`:t.plantOn?`ok`:`lost`,a(`sourceRow`,t.station?`Station · over the umbilical`:t.plantOn?`Ship plant`:`Nothing`),a(`drawRow`,`${D().toFixed(1)} PU \xB7 ${t.station?`station`:`ship bus`}`),a(`plantRow`,t.station?t.plantOn?`On · redundant`:`Standby`:t.plantOn?`On`:`OFF`),r(`plantRow`).dataset.level=!t.station&&!t.plantOn?`lost`:``;let g=_();a(`effectRow`,`${(g*100).toFixed(0)}%`),r(`effectRow`).dataset.level=g<.8?g<.5?`lost`:`danger`:`ok`,r(`effectFill`).style.width=g*100+`%`,r(`effectFill`).dataset.level=g<.8?g<.5?`bad`:`warn`:`ok`,a(`effectNote`,t.damage?`${t.damage.toFixed(0)}% damage \xB7 ${g<.8?`cannot keep up with the crew`:`keeping up with the crew`}`:`Undamaged`),a(`gravityRow`,`${t.gravityOn?`ON`:`OFF`} \xB7 ${t.g.toFixed(2)} g`),r(`gravityRow`).dataset.level=t.gravityOn?t.g>=.999?`ok`:`busy`:`danger`,r(`gravityFill`).style.width=t.g*100+`%`,a(`gravityNote`,t.gravityOn?t.station?`Plating powered by the station`:`Plating powered by the ship`:`Zero g: secure loose equipment`),a(`cabinTemp`,`${b().toFixed(1)} \xB0C`),r(`cabinTemp`).dataset.level=O(b()),a(`setpointRow`,`${t.setpoint} \xB0C`),a(`outsideRow`,t.station?`Station bay \xB7 ${L} \xB0C`:`Space \xB7 ${G} \xB0C`),a(`setpointValue`,`${t.setpoint} \xB0C`),r(`setDown`).disabled=t.setpoint<=16,r(`setUp`).disabled=t.setpoint>=26;let C=r(`lifeBtn`);C.dataset.level=t.plantOn?`on`:t.station?`station`:`off`,C.setAttribute(`aria-pressed`,String(t.plantOn)),a(`lifeLabel`,t.plantOn?`LIFE SUPPORT ON`:`LIFE SUPPORT OFF`),r(`gravityBtn`).dataset.level=t.gravityOn?`on`:`off`,r(`gravityBtn`).setAttribute(`aria-pressed`,String(t.gravityOn)),a(`gravityLabel`,t.gravityOn?`GRAVITY ON`:`GRAVITY OFF`);for(let j of[`lifeBtn`,`gravityBtn`,`thermostatBtn`,`diagnosticsBtn`])r(j).disabled=t.lost;a(`caption`,t.lost?`NON-HABITABLE`:`ATMOSPHERE \xB7 TEMPERATURE \xB7 GRAVITY${t.speed>1?` \xB7 DEMO CLOCK \xD7${t.speed}`:``}`),le(),ne(s,h),qe(),ze()}let K=()=>typeof me>`u`?null:me,fe=()=>K()?.critical(`life-support`)??[],se=``;function le(){let s=fe(),h=s.length?[{name:`Life Support`,effects:s}]:[],g=JSON.stringify(h);if(g===se)return;se=g;let C=r(`criticalBanner`);C.replaceChildren(...h.map(j=>{let W=l$1.createElement(`div`),ee=l$1.createElement(`b`);return ee.textContent=`CRITICAL`,W.append(ee,` \xB7 ${j.name}: ${j.effects.map(K().text).join(`; `)}`),W})),C.hidden=!h.length}function ne(s,h){let g,C,j=_();t.lost?(g=`Non-habitable \xB7 ${t.cause.toLowerCase()}.`,C=`bad`):!t.station&&!t.plantOn?(g=`LIFE SUPPORT OFF with no station feed \xB7 non-habitable in ${u(h)}. Turn it on.`,C=`bad`):!t.station&&j<.8?(g=`The plant at ${(j*100).toFixed(0)}% cannot keep up \xB7 non-habitable in ${u(h)}.`,C=s===`ok`?`warn`:`bad`):s!==`ok`?(g=`Recovering \xB7 oxygen ${q(`o2`)} \xB7 carbon dioxide ${q(`co2`)}.`,C=`busy`):t.gravityOn?b()<17?(g=`Cabin cold \xB7 ${b().toFixed(1)} \xB0C and warming.`,C=`warn`):t.station?(g=t.plantOn?`The station feeds life support over the umbilical; the ship plant is redundant.`:`Life support provided by the station over the umbilical.`,C=`busy`):(g=`Life support normal \xB7 oxygen ${q(`o2`)} \xB7 cabin ${b().toFixed(1)} \xB0C.`,C=`ok`):(g=`Gravity off \xB7 ${t.g.toFixed(2)} g.`,C=`warn`),a(`advisory`,g),r(`advisory`).dataset.level=C}function qe(){if(!r(`diagnosticsDialog`).open)return;let s=[[`SUPPLY OF CREW NEED`,`${(c()*100).toFixed(0)}%`],[`PLANT CAPACITY`,`${(F*_()*100).toFixed(0)}% of need`],[`OXYGEN`,q(`o2`)],[`CARBON DIOXIDE`,q(`co2`)],[`CARBON MONOXIDE`,q(`co`)],[`CABIN`,`${t.cabin.toFixed(1)} \xB0C \xB7 setpoint ${t.setpoint} \xB0C`],[`HEATING`,`${(z*T()).toFixed(3)} \xB0C/s`],[`GRAVITY`,`${t.g.toFixed(2)} g`],[`CRITICAL DAMAGE`,fe().map(h=>K().text(h)).join(`; `)||`None`],[`POWER DRAW`,`${D().toFixed(1)} PU from the ${t.station?`station`:`ship bus`}`],[`TIME ON THIS CLOCK`,u(t.time)]];r(`diagnostics`).innerHTML=s.map(([h,g])=>`<div><dt>${h}</dt><dd>${g}</dd></div>`).join(``)}oe.wireDialogs(),r(`lifeBtn`).onclick=y,r(`gravityBtn`).onclick=p,r(`thermostatBtn`).onclick=()=>oe.openDialog(`thermostatDialog`),r(`setDown`).onclick=()=>E(t.setpoint-1),r(`setUp`).onclick=()=>E(t.setpoint+1),r(`diagnosticsBtn`).onclick=()=>(oe.openDialog(`diagnosticsDialog`),qe());let Te=oe.fieldForm(r(`menuDialog`),{damage:{title:`PLANT DAMAGE`,unit:`%`,decimals:0,value:0,format:s=>s+`%`,validate:s=>s>=0&&s<=100?null:`Enter 0 to 100%.`}},{onChange(s,h){t.damage=h,S()}});function Oe(s){r(`menuMain`).hidden=s!==`main`,r(`demoControls`).hidden=s!==`demo`,r(`menuBack`).hidden=s===`main`,a(`menuTitle`,s===`main`?`MENU`:`DEMO CONTROLS`),Te.closePad()}r(`menuBtn`).onclick=()=>(Oe(`main`),oe.openDialog(`menuDialog`)),r(`openDemoControls`).onclick=()=>{Te.values.damage=t.damage,Te.paint(),Oe(`demo`),ze()},r(`menuBack`).onclick=()=>Oe(`main`);function $e(){t=ae(),ce.report(!0),r(`menuDialog`).open&&r(`menuDialog`).close(),M(`Demo reset.`),S()}r(`resetDemo`).onclick=$e,r(`demoFeed`).onchange=()=>{t.station=r(`demoFeed`).checked,t.station?M(`Umbilical connected: the station feeds air, heat and gravity.`):M(t.plantOn?`Station feed lost. The ship plant carries life support.`:`Station feed lost and ship life support is OFF.`),S()},l$1.querySelectorAll(`[data-speed]`).forEach(s=>s.onclick=()=>(t.speed=Number(s.dataset.speed),S()));function ze(){!r(`menuDialog`).open||r(`demoControls`).hidden||(r(`demoFeed`).checked=t.station,l$1.querySelectorAll(`[data-speed]`).forEach(s=>s.setAttribute(`aria-pressed`,String(Number(s.dataset.speed)===t.speed))))}ce.read().habitable||(t.lost=!0,t.cause=ce.read().cause||`Lost`),ce.watch({onRestart:$e}),S(),Be(()=>(d(U*t.speed),be()||S()),U*1e3);let He=()=>{i(),De(He)};De(He),l$1.addEventListener(`DOMContentLoaded`,()=>{K()?.page([]),K()?.onChange(S)}),oe.startClock(),oe.guardTouch(),ie.LifeSupport={state:()=>structuredClone(m(l({},t),{habitability:e(),secondsLeft:n(),supply:c(),draw:D()})),step(s){for(let h=0;h<s-1e-9&&!t.lost;h+=U)d(U);S(),i()},set(s){Object.assign(t,s),S()},GASES:$,OUTAGE_S:H}})(),ie.LifeSupport!==void 0&&(ke=ie.LifeSupport),A.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Se=(function(){"use strict";let r=typeof Pe<`u`&&Pe||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],M=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,Y=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,U=r[0].key;function $(){let N=r.flatMap(V=>V.consoles.map(G=>G[0]));return Le.pathname.split(`/`).find(V=>N.includes(V))||``}function H(N,V={},G=``){let L=Object.assign(l$1.createElement(N),V);return G&&(L.innerHTML=G),L}function X(){let N=r.find(L=>L.key===U),V=$();v.querySelector(`h2`).textContent=N.name.toUpperCase(),v.querySelectorAll(`.qs-tabs button`).forEach(L=>L.setAttribute(`aria-selected`,String(L.dataset.division===U))),v.querySelector(`.qs-list`).replaceChildren(...N.consoles.map(([L,J,Q])=>{let te=L===V?H(`div`,{className:`qs-here`},`<b>${J} <em>YOU ARE HERE</em></b><span>${Q}</span>`):H(`a`,{href:`../${L}/index.html`},`<b>${J}</b><span>${Q}</span>`);return te.setAttribute(`role`,`listitem`),te.dataset.console=L,L===V&&te.setAttribute(`aria-current`,`page`),te}))}function F(){v=H(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),v.setAttribute(`aria-labelledby`,`quickSwitchTitle`),v.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${Y}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${r.map(N=>`<button type="button" role="tab" data-division="${N.key}">${N.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelectorAll(`.qs-tabs button`).forEach(N=>N.addEventListener(`click`,()=>{U=N.dataset.division,X()})),v.addEventListener(`click`,N=>{N.target===v&&v.close()}),l$1.body.appendChild(v)}function I(N){U=N,X(),l$1.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function z(){let N=l$1.getElementById(`menuMain`);if(!N||N.querySelector(`.qs-menu`))return;l$1.head.appendChild(H(`style`,{textContent:M}));let V=$(),G=H(`div`,{className:`qs-menu`});G.setAttribute(`role`,`group`),G.setAttribute(`aria-labelledby`,`quickSwitchHeading`),G.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let L of r){let J=H(`button`,{type:`button`},`<b>${L.name}</b><span>${L.consoles.length} consoles</span>`);J.dataset.division=L.key,J.setAttribute(`aria-haspopup`,`dialog`),L.consoles.some(Q=>Q[0]===V)&&J.classList.add(`qs-current`),J.addEventListener(`click`,()=>I(L.key)),G.querySelector(`.qs-divisions`).appendChild(J)}N.prepend(G),F()}return l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,z):z(),{divisions:r,open:I}})();A.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Ce=(function(){"use strict";let r=`fullscreenToggle`,M=`fullscreenNotice`,v={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},U=`
#${M} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${M}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,$=l$1.documentElement,H=!1,X=0,F=()=>l$1.fullscreenElement||l$1.webkitFullscreenElement||null,I=()=>F()!==null,z=()=>(typeof $.requestFullscreen==`function`||typeof $.webkitRequestFullscreen==`function`)&&(l$1.fullscreenEnabled===!0||l$1.webkitFullscreenEnabled===!0),N=()=>$.requestFullscreen?$.requestFullscreen({navigationUI:`hide`}):$.webkitRequestFullscreen(),V=()=>l$1.exitFullscreen?l$1.exitFullscreen():l$1.webkitExitFullscreen?.(),G=(b,D)=>{b&&typeof b.catch==`function`&&b.catch(D)};function L(b,D={},R=``){let B=Object.assign(l$1.createElement(b),D);return R&&(B.innerHTML=R),B}function J(b,D=`info`){let R=l$1.getElementById(M);R||(R=L(`div`,{id:M}),l$1.body.appendChild(R)),R.setAttribute(`role`,D===`error`?`alert`:`status`),R.dataset.kind=D,R.textContent=b,R.hidden=!1,Ne(X),X=he(()=>{R.hidden=!0},7e3)}function Q(){H&&(H=!1,J(v.refused,`error`))}function te(){let b=l$1.getElementById(`menuDialog`);b?.open&&b.close()}function ae(){if(te(),!z()){J(v.unsupported,`error`);return}H=!0;try{G(N(),Q)}catch{Q()}}function t(){te();try{G(V(),()=>{})}catch{}}function _(){let b=l$1.getElementById(r);if(!b)return;let[D,R]=I()?v.exit:v.enter;b.querySelector(`b`).textContent=D,b.querySelector(`span`).textContent=R}function c(){I()&&H&&J(v.on),H=!1,_()}function T(){let b=l$1.getElementById(`menuMain`);if(!b||l$1.getElementById(r))return;l$1.head.appendChild(L(`style`,{textContent:U}));let D=L(`button`,{type:`button`,id:r},`<b></b><span></span>`);D.addEventListener(`click`,()=>I()?t():ae());let R=b.querySelector(`:scope > .qs-menu`);R?R.after(D):b.prepend(D),_(),l$1.addEventListener(`fullscreenchange`,c),l$1.addEventListener(`webkitfullscreenchange`,c),l$1.addEventListener(`fullscreenerror`,Q),l$1.addEventListener(`webkitfullscreenerror`,Q)}return typeof Fe<`u`&&Fe.installed||(l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,T):T()),{isFullscreen:I,supported:z}})();A.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ee=(function(){"use strict";let r=`mps-app-mode`,M=`mpsBackToStations`,v=new URL(`../`,Le.href),U=new URL(`app/`,v).href,$=new Set([v.href,new URL(`index.html`,v).href]),H=c=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${c})`).matches;function X(){return H(`standalone`)||navigator.standalone===!0?!0:H(`fullscreen`)&&!l$1.fullscreenElement&&!!navigator.serviceWorker?.controller}function F(){try{return Me.getItem(r)===`1`}catch{return!1}}function I(){try{Me.setItem(r,`1`)}catch{}}let z=c=>c.startsWith(v.href);function N(c){if(!c.href||c.id===M)return!1;let T=c.href.split(`#`)[0];return $.has(T)?(c.href=U,c.removeAttribute(`target`),!0):c.target===`_blank`&&z(c.href)?(c.removeAttribute(`target`),!0):!1}let V=`
#${M} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${M}:hover, #${M}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${M} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function G(){let c=l$1.createElement(`a`);return c.id=M,c.href=U,c.setAttribute(`aria-label`,`Back to stations`),c.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,c}function L(c){if(c.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...c.childNodes].some(b=>b.nodeType===Node.TEXT_NODE&&b.textContent.trim()))return!0;let T=getComputedStyle(c);return(b=>b&&b!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(b))(T.backgroundColor)||T.backgroundImage!==`none`||parseFloat(T.borderTopWidth)>0||parseFloat(T.borderLeftWidth)>0}function J(c,T,Z,b){if(c.left<b.left||c.top<b.top||c.right>ie.innerWidth-b.right||c.bottom>ie.innerHeight-b.bottom)return!0;let D=[c.left+2,(c.left+c.right)/2,c.right-2],R=[c.top+2,(c.top+c.bottom)/2,c.bottom-2];for(let B of D)for(let e of R)for(let n of l$1.elementsFromPoint(B,e)){if(n===T||T.contains(n)||Z&&n.contains(Z))continue;if(n===l$1.documentElement||n===l$1.body)break;let d=n.getBoundingClientRect();if(!(d.width>=ie.innerWidth*.6||d.height>=ie.innerHeight*.6)&&L(n))return!0}return!1}function Q(c){let T=[c,...c.querySelectorAll(`*`)].filter(B=>B!==c||B.childElementCount===0).filter(B=>B.matches(`img, svg, canvas`)||[...B.childNodes].some(e=>e.nodeType===Node.TEXT_NODE&&e.textContent.trim())).map(B=>B.getBoundingClientRect()).filter(B=>B.width&&B.height);if(!T.length)return c.getBoundingClientRect();let Z=Math.min(...T.map(B=>B.left)),b=Math.max(...T.map(B=>B.right)),D=Math.min(...T.map(B=>B.top)),R=Math.max(...T.map(B=>B.bottom));return{left:Z,right:b,top:D,bottom:R,width:b-Z,height:R-D}}function te(){let c=l$1.createElement(`div`);c.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,l$1.body.appendChild(c);let T=getComputedStyle(c),Z={top:parseFloat(T.paddingTop)||0,right:parseFloat(T.paddingRight)||0,bottom:parseFloat(T.paddingBottom)||0,left:parseFloat(T.paddingLeft)||0};return c.remove(),Z}function ae(c){let T=c.offsetWidth,Z=c.offsetHeight,b=l$1.querySelector(`.brand`),D=te(),R=[];if(b){let e=Q(b),n=Math.max(D.top+8,e.top+(e.height-Z)/2);R.push({left:e.right+8,top:n},{left:e.left-8-T,top:n})}R.push({left:D.left+8,top:ie.innerHeight-D.bottom-Z-8},{left:D.left+8,top:D.top+8});for(let e of R){let n={left:e.left,top:e.top,right:e.left+T,bottom:e.top+Z};if(c.style.left=`${e.left}px`,c.style.top=`${e.top}px`,!J(n,c,b,D))return e}let B=R[R.length-2];return c.style.left=`${B.left}px`,c.style.top=`${B.top}px`,B}function t(){I(),l$1.querySelectorAll(`a[href]`).forEach(N),l$1.addEventListener(`click`,Z=>{let b=Z.target instanceof Element?Z.target.closest(`a[href]`):null;b&&N(b)},!0);let c=l$1.createElement(`style`);c.textContent=V,l$1.head.appendChild(c);let T=G();l$1.body.appendChild(T),ae(T),ue(`load`,()=>ae(T)),he(()=>ae(T),600),ue(`resize`,()=>ae(T)),ue(`orientationchange`,()=>he(()=>ae(T),200))}let _=X()||F();return _&&(l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,t):t()),{active:_,picker:U}})();A.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var me=(function(){"use strict";let r={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},M=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],Y=1e4,v=`shipsim.demo.combat`,U={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},$=()=>({critical:{},places:Object.fromEntries(Object.entries(U).filter(([,i])=>i).map(([i])=>[i,{raised:!0,strength:Y}]))}),H=[],X=M.map(i=>i.key),F=I();function I(){try{let i=JSON.parse(ge.getItem(v)||`null`);if(i&&typeof i==`object`)return{critical:i.critical||{},places:i.places||{}}}catch{}return $()}function z(){try{ge.setItem(v,JSON.stringify(F))}catch{}N()}function N(){for(let i of H)try{i(F)}catch(a){console.error(a)}P()}ie.addEventListener(`storage`,i=>{i.key===v&&(F=I(),N())});let V=i=>r[i]??i,G=i=>M.find(a=>a.key===i),L=i=>(F.critical[i]||[]).filter(a=>G(i)?.effects.includes(a)),J=(i,a)=>L(i).includes(a),Q=i=>{let a=L(i);return a.length?`CRITICAL: ${a.map(V).join(`; `)}`:``},te=i=>i.filter(a=>L(a).length).map(a=>`CRITICAL \xB7 ${G(a).name}: ${L(a).map(V).join(`; `)}`);function ae(i,a){let u=(a||[]).filter(k=>G(i)?.effects.includes(k));u.length?F.critical[i]=u:delete F.critical[i],z()}function t(i,a){let u=L(i);ae(i,u.includes(a)?u.filter(k=>k!==a):[...u,a])}function _(){F.critical={},z()}function c(i,a=3){let u=F.places[i];return!u||!u.raised&&u.strength>=Y?null:{name:i,raised:!!u.raised,strength:u.strength,maxStrength:Y,radiusKm:a}}let T=i=>{let a=`${Math.round(i.maxStrength>0?i.strength/i.maxStrength*100:0)}%`;return i.raised&&i.strength>0?`SHIELD UP ${a}`:i.raised?`SHIELD DRAINED`:`SHIELD DOWN ${a}`},Z=i=>{let a=c(i);return!!a&&a.raised&&a.strength>0};function b(i,a,u=Y){F.places[i]={raised:!!a,strength:Math.max(0,Math.min(Y,u))},z()}function D(i,a=!1){i in U||(U[i]=!!a,a&&!(i in F.places)?(F.places[i]={raised:!0,strength:Y},z()):P())}function R(){F=$(),z()}function B(i){return H.push(i),()=>H.splice(H.indexOf(i),1)}function e(i){X=i.filter(G),P()}let n=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,d=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,y=``;function p(i,a={},u=``){let k=Object.assign(l$1.createElement(i),a);return u&&(k.innerHTML=u),k}function E(i){let a=p(`div`,{className:`dc-comp`+(L(i.key).length?` dc-hit`:``)});a.dataset.component=i.key,a.appendChild(p(`b`,{textContent:i.name.toUpperCase()}));let u=p(`div`,{className:`dc-effects`});for(let k of i.effects){let q=p(`button`,{type:`button`,textContent:V(k)});q.dataset.effect=k,q.setAttribute(`aria-pressed`,String(J(i.key,k))),q.addEventListener(`click`,()=>t(i.key,k)),u.appendChild(q)}return a.appendChild(u),a}function x(i){let a=F.places[i]||{raised:!1,strength:Y},u=p(`div`,{className:`dc-comp`});u.dataset.place=i,u.appendChild(p(`b`,{textContent:`${i.toUpperCase()} \xB7 ${T(m(l({},a),{maxStrength:Y}))}`}));let k=p(`div`,{className:`dc-effects`});for(let[q,m,S]of[[`Raise`,!0,Y],[`Drain`,!0,0],[`Lower`,!1,Y]]){let K=p(`button`,{type:`button`,textContent:q});K.dataset.shield=q.toLowerCase(),K.setAttribute(`aria-pressed`,String(!!a.raised===m&&a.strength===S)),K.addEventListener(`click`,()=>b(i,m,S)),k.appendChild(K)}return u.appendChild(k),u}function P(){if(!f)return;let i=JSON.stringify([F,X,Object.keys(U)]);if(i===y)return;y=i;let a=f.querySelector(`.dc-list`),u=M.filter(m=>X.includes(m.key)),k=M.filter(m=>!X.includes(m.key)),q=[...new Set([...Object.keys(U),...Object.keys(F.places)])];a.replaceChildren(...u.map(E),...k.length?[p(`h3`,{textContent:u.length?`OTHER COMPONENTS`:`COMPONENTS`}),...k.map(E)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...q.map(x))}function O(){P(),l$1.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function o(){let i=l$1.getElementById(`menuMain`);if(!i||i.querySelector(`#openCritical`))return;l$1.head.appendChild(p(`style`,{textContent:n})),f=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),f.setAttribute(`aria-labelledby`,`criticalTitle`),f.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${d}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelector(`#criticalClear`).addEventListener(`click`,_),f.querySelector(`#criticalReset`).addEventListener(`click`,()=>{F.places=$().places,z()}),f.addEventListener(`click`,k=>{k.target===f&&f.close()}),l$1.body.appendChild(f);let a=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);a.setAttribute(`aria-haspopup`,`dialog`),a.addEventListener(`click`,O);let u=i.querySelector(`.qs-menu`);u?u.after(a):i.prepend(a)}l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,o):o();let w={EFFECTS:r,COMPONENTS:M,PLACE_MAX:Y,text:V,component:G,critical:L,has:J,banner:Q,lines:te,set:ae,toggle:t,clearCritical:_,placeShield:c,placeShieldText:T,shielded:Z,setPlaceShield:b,registerPlace:D,reset:R,onChange:B,page:e,open:O};return ie.DemoCombat=w,w})();return ie.DemoCombat!==void 0&&(me=ie.DemoCombat),{ConsoleUI:[()=>oe,r=>{oe=r}],Habitability:[()=>ce,r=>{ce=r}],replaying:[()=>be,r=>{be=r}],LifeSupport:[()=>ke,r=>{ke=r}],QuickSwitch:[()=>Se,r=>{Se=r}],FullscreenMenu:[()=>Ce,r=>{Ce=r}],AppShell:[()=>Ee,r=>{Ee=r}],DemoCombat:[()=>me,r=>{me=r}]}}export{lt as background,pt as css,ot as folder,mt as markup,ct as rootAttributes,ft as run,ut as scripts,st as slug,dt as webgl};