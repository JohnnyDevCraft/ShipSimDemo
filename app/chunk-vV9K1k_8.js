import{n as m,t as l}from"./main-6MZKFHXQ.js";var wa=`TorpedoAssembly`;var xa=`torpedoassembly`;var Sa=!1;var ka=!1;var Ea={class:`assembly`};var Aa=`/* Shared/console.css */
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

/* TorpedoAssembly/styles.css */
/* Torpedo Assembly Control. The shared console look is in ../Shared/console.css; this adds the head gallery,
   the configuration page, the magazine and the ready rack. The console is used in landscape. */
:root { --left-w: 16rem; --right-w: 19rem; --advisory-h: 2.6rem; --warhead: #ff8a5c; --probe: #6fd3ff; --beacon: #7ff0b4; --hull: #9cc3e6; }
.art-defs { position: absolute; width: 0; height: 0; overflow: hidden; }

.mps-console.assembly {
  background:
    radial-gradient(ellipse at 50% 58%, rgba(30, 90, 160, 0.2), transparent 58%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}
textarea { font: inherit; color: inherit; -webkit-user-select: text; user-select: text; }

/* Top bar */
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.bay-state[data-level="warn"] { color: var(--amber); }
.bay-state[data-level="bad"] { color: var(--red); }
.bay-state[data-level="busy"] { color: #9fd0ff; text-shadow: 0 0 0.5rem var(--blue-hi); }

/* \u2500\u2500 Left: magazine and bay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.magazine { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.6rem; padding: 0.9rem 1rem 1rem; }
.stock { flex: 1; display: flex; flex-direction: column; justify-content: space-around; gap: 0.7rem; }
.stock-row { display: grid; gap: 0.45rem; }
.stock-top { display: flex; justify-content: space-between; align-items: baseline; }
.stock-top b { font-size: 1.55rem; font-weight: 500; line-height: 1; font-variant-numeric: tabular-nums; color: var(--tone, var(--hull)); text-shadow: 0 0 0.6rem color-mix(in srgb, var(--tone, var(--hull)) 50%, transparent); }
.stock-row.out .stock-top b { color: var(--red); text-shadow: none; }
.stock-row[data-key="Hulls"] { --tone: var(--hull); }
.stock-row[data-key="Warhead"] { --tone: var(--warhead); }
.stock-row[data-key="Probe"] { --tone: var(--probe); }
.stock-row[data-key="Beacon"] { --tone: var(--beacon); }
.pips { display: grid; grid-template-columns: repeat(12, 1fr); gap: 0.22rem; }
.pips i { height: 0.7rem; border-radius: 0.2rem; border: 1px solid color-mix(in srgb, var(--tone) 45%, transparent); }
.pips i.full { background: var(--tone); border-color: var(--tone); box-shadow: 0 0 0.4rem color-mix(in srgb, var(--tone) 60%, transparent); }
.pips i.loading { background: linear-gradient(90deg, var(--tone) var(--p, 0%), transparent var(--p, 0%)); border-color: var(--tone); animation: loading 0.9s ease-in-out infinite alternate; }
@keyframes loading { to { box-shadow: 0 0 0.5rem var(--tone); } }
#magazineNote.live { color: var(--cyan); }
.bay { width: 100%; flex: none; display: grid; gap: 0.55rem; padding: 0.9rem 1rem 1rem; }
.speed { display: flex; justify-content: space-between; align-items: baseline; }
.speed b { font-size: 1.35rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; }
.speed b.bad, .count b.bad { color: var(--red); }
.thead small, .thead h2 { white-space: nowrap; }

/* \u2500\u2500 Stage \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#stage {
  position: fixed; z-index: 1; overflow: hidden; container-type: size;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  top: calc(calc(var(--top-h) + 0.6rem) + var(--mps-safe-top, 0px)); bottom: calc(calc(var(--dock-h) + var(--advisory-h) + 1.1rem) + var(--mps-safe-bottom, 0px));
}
.track { display: flex; width: 200%; height: 100%; transition: transform 0.55s cubic-bezier(0.25, 0.8, 0.25, 1); }
.track[data-page="configure"] { transform: translateX(-50%); }
.page { width: 50%; height: 100%; flex: none; min-height: 0; }

/* Gallery: one unit (--u) is 100 drawing units, the width of the hull body and of a head. */
.gallery {
  --u: min(calc((100cqh - 6.4rem) / 4.75), calc(100cqw / 5.7));
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; touch-action: pan-y;
}
.page-title { display: flex; align-items: baseline; gap: 0.9rem; }
.page-title small { color: var(--cyan); font-weight: 600; letter-spacing: 0.18em; }
.page-title span { font-size: 0.78rem; color: var(--muted); }
.carousel { position: relative; width: 100%; height: calc(var(--u) * 1.54); flex: none; outline: none; }
.carousel:focus-visible { outline: 2px solid var(--cyan); outline-offset: 0.3rem; border-radius: 1rem; }
.heads { position: absolute; inset: 0; }
.head-slide {
  position: absolute; left: 50%; bottom: 0; width: calc(var(--u) * 1.2); height: calc(var(--u) * 1.54); margin-left: calc(var(--u) * -0.6);
  min-height: 0; padding: 0; border: 0; border-radius: 0; background: none; cursor: pointer;
  transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.5s, filter 0.5s;
}
.head-slide:hover:not(:disabled) { box-shadow: none; }
.head-slide svg { width: 100%; height: 100%; display: block; overflow: visible; }
.head-slide[data-pos="0"] { z-index: 2; filter: drop-shadow(0 0 0.9rem rgba(79, 214, 255, 0.35)); }
.head-slide[data-pos="-1"], .head-slide[data-pos="1"] { z-index: 1; opacity: 0.55; filter: saturate(0.7); }
.head-slide[data-pos="-1"] { transform: translate(calc(-1 * min(30cqw, var(--u) * 2.6)), -6%) scale(0.66); }
.head-slide[data-pos="1"] { transform: translate(min(30cqw, var(--u) * 2.6), -6%) scale(0.66); }
.head-slide[data-pos="-1"]:hover, .head-slide[data-pos="1"]:hover { opacity: 0.8; }
.head-slide.wrap { transition: none; opacity: 0; }
.turn { position: absolute; top: 50%; transform: translateY(-50%); z-index: 3; width: 2.9rem; min-height: 2.9rem; padding: 0; display: grid; place-items: center; border-radius: 50%; background: rgba(4, 14, 28, 0.75); }
.turn svg { width: 1.3rem; height: 1.3rem; }
.turn.prev { left: 0.2rem; }
.turn.next { right: 0.2rem; }

.mount { width: 100%; display: grid; grid-template-columns: 1fr calc(var(--u) * 1.8) 1fr; align-items: center; gap: 0.8rem; }
.hull { width: calc(var(--u) * 1.8); height: calc(var(--u) * 3); display: block; overflow: visible; }
.hull.mated .collar { animation: mate 0.7s ease-out; }
@keyframes mate { 0% { fill: #e8fbff; filter: drop-shadow(0 0 6px #4fd6ff); } 100% { fill: #24476a; filter: none; } }
.info { align-self: stretch; display: flex; flex-direction: column; justify-content: center; gap: 0.5rem; min-width: 0; padding: 0.9rem 1rem; border: 1px solid var(--edge-soft); border-radius: 0.9rem; background: rgba(5, 16, 31, 0.6); }
.info h3 { margin: 0; font-size: 1.35rem; font-weight: 500; letter-spacing: 0.12em; }
.info p { margin: 0; font-size: 0.78rem; line-height: 1.45; color: var(--muted); }
.count { display: flex; align-items: baseline; gap: 0.6rem; margin-top: 0.2rem; }
.count b { font-size: 1.9rem; font-weight: 500; line-height: 1; color: var(--cyan); font-variant-numeric: tabular-nums; }
.count span { font-size: 0.62rem; letter-spacing: 0.12em; color: var(--muted); }
.config-info .rows dd { max-width: 60%; }
.config-info button { margin-top: 0.3rem; white-space: nowrap; }
.dots { display: flex; gap: 0.5rem; }
.dots i { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: rgba(150, 190, 220, 0.3); transition: background 0.3s, box-shadow 0.3s; }
.dots i.on { background: var(--cyan); box-shadow: 0 0 0.5rem var(--cyan); }

/* Drawings */
.hull-art .collar { fill: #24476a; stroke: #7fb6e4; stroke-width: 1.5; }
.hull-art .contact { fill: #4fd6ff; stroke: none; filter: drop-shadow(0 0 2px #4fd6ff); }
.hull-art .fin { stroke: #5d8fbb; stroke-width: 1.2; }
.hull-art .seam { stroke: rgba(4, 14, 28, 0.7); stroke-width: 1.5; }
.hull-art .stripe { fill: #ffb648; stroke: none; opacity: 0.85; }
.hull-art .hull-mark { fill: rgba(4, 14, 28, 0.75); stroke: none; font: 600 11px system-ui, sans-serif; letter-spacing: 2px; }
.hull-art .nozzle { stroke: none; }
.head .edge { stroke: rgba(0, 0, 0, 0.45); stroke-width: 1.5; }
.head .sheen { stroke: rgba(255, 255, 255, 0.45); stroke-width: 3; }
.warhead-head .arm-ring { stroke: #ffd36b; stroke-width: 4; filter: drop-shadow(0 0 4px #ffb648); }
.warhead-head .tip { fill: #ffe0b0; stroke: none; filter: drop-shadow(0 0 3px #ffb648); }
.probe-head .antenna, .beacon-head .antenna { stroke: #9cc3e6; stroke-width: 2.5; }
.probe-head .antenna-tip { fill: #6fd3ff; stroke: none; filter: drop-shadow(0 0 3px #6fd3ff); }
.probe-head .lens { fill: #05182a; stroke: #6fd3ff; stroke-width: 2; }
.probe-head .lens.on { fill: #bff1ff; filter: drop-shadow(0 0 5px #4fd6ff); }
.probe-head .band { fill: rgba(4, 14, 28, 0.55); stroke: none; }
.beacon-head .antenna-tip { fill: currentColor; stroke: none; filter: drop-shadow(0 0 3px currentColor); }
.beacon-head .lamp { stroke: none; filter: drop-shadow(0 0 6px currentColor); animation: beacon 1.6s ease-in-out infinite; }
.beacon-head .lamp-glow { stroke: none; mix-blend-mode: screen; opacity: 0.55; animation: beacon 1.6s ease-in-out infinite; }
.beacon-head .grille { stroke: rgba(4, 14, 28, 0.55); stroke-width: 3; }
@keyframes beacon { 50% { opacity: 0.35; } }
@media (prefers-reduced-motion: reduce) { .beacon-head .lamp, .beacon-head .lamp-glow { animation: none; } }

/* \u2500\u2500 Configuration page \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.configure { display: flex; flex-direction: column; gap: 0.8rem; padding: 0 0.2rem; }
.config-head { flex: none; display: flex; align-items: center; gap: 1rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.config-head h2 { flex: 1; margin: 0; font-size: 1.05rem; font-weight: 500; letter-spacing: 0.16em; }
.back { display: flex; align-items: center; gap: 0.35rem; padding: 0.4rem 0.9rem 0.4rem 0.5rem; }
.back svg { width: 1.1rem; height: 1.1rem; }
.config-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(8.5rem, 24%) 1fr; gap: 1.2rem; }
.preview { margin: 0; min-height: 0; display: flex; flex-direction: column; gap: 0.6rem; transition: transform 0.45s cubic-bezier(0.5, 0, 0.75, 0), opacity 0.45s; }
.preview svg { flex: 1; min-height: 0; width: 100%; overflow: visible; }
.preview .rows { flex: none; }
.rows.stacked div { display: grid; gap: 0.1rem; padding: 0.35rem 0; }
.rows.stacked dt { font-size: 0.6rem; }
.rows.stacked dd { text-align: left; color: var(--cyan); }
.preview.sent { transform: translateX(150%) scale(0.6); opacity: 0; }
.form { min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; align-content: start; }
.form.warhead { grid-template-columns: minmax(7rem, 9rem) 1fr; align-content: stretch; }
.form-col { min-width: 0; display: flex; flex-direction: column; gap: 0.8rem; }
.cgroup { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.4rem; }
.cgroup > small, .control small { font-size: 0.62rem; letter-spacing: 0.14em; white-space: nowrap; }
/* A long group title or the telemetry note runs on past the column as before, but no longer widens the column, so the
   interval chips stay in it (the probe's second column is fuller since the scan range and engage-after fields). */
.cgroup > small, #intervalNote { width: 0; min-width: 100%; white-space: nowrap; }
.option { display: grid; gap: 0.5rem; padding-left: 0.8rem; border-left: 2px solid var(--edge-soft); }
.option .mnote { font-size: 0.7rem; }
.pair { display: grid; grid-template-columns: 1fr auto; gap: 0.5rem; align-items: stretch; }
.pair.even { grid-template-columns: 1fr 1fr; }
.pair .seg button { padding-inline: 0.7rem; }
.seg button { min-height: 2.6rem; }
.seg.units button { font-size: 0.72rem; }
.cfield { display: grid; gap: 0.15rem; justify-items: start; min-height: 3.1rem; padding: 0.4rem 0.8rem; text-align: left; letter-spacing: 0.02em; background: rgba(9, 28, 52, 0.55); border-color: var(--edge-soft); }
.cfield small { max-width: 100%; font-size: 0.58rem; letter-spacing: 0.14em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cfield b { font-size: 1.05rem; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--cyan); overflow-wrap: anywhere; }
.cfield.message { min-height: 5.2rem; align-content: start; }
.cfield.message b { font-size: 0.9rem; line-height: 1.35; color: var(--text); }
.cfield.message b.placeholder { color: var(--amber); }
.switch { min-height: 2.4rem; }
.chips { display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; }
.chips button { display: flex; align-items: center; gap: 0.5rem; min-height: 2.4rem; padding: 0.3rem 0.6rem; font-size: 0.72rem; letter-spacing: 0.06em; text-align: left; }
.chips button i { flex: none; width: 0.6rem; height: 0.6rem; border-radius: 50%; border: 1px solid var(--probe); }
.chips button[aria-pressed="true"] { border-color: var(--probe); background: rgba(30, 110, 200, 0.35); }
.chips button[aria-pressed="true"] i { background: var(--probe); box-shadow: 0 0 0.5rem var(--probe); }
.chips button.full { opacity: 0.45; }

/* Warhead: the yield slider beside the damage readouts */
.yield-control { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr; justify-items: start; gap: 0.15rem; }
.yield-control b { font-size: 1.55rem; font-weight: 500; color: var(--warhead); font-variant-numeric: tabular-nums; line-height: 1.15; }
.yield-control em { font-style: normal; font-size: 0.7rem; color: var(--muted); margin-bottom: 0.4rem; }
.yield-control .vslider { width: 100%; height: 100%; min-height: 8rem; }
.readouts { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.readout { display: grid; gap: 0.15rem; padding: 0.7rem 0.9rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(9, 28, 52, 0.45); }
.readout small { font-size: 0.6rem; }
.readout b { font-size: 1.7rem; font-weight: 500; color: var(--warhead); font-variant-numeric: tabular-nums; }
.readout em { font-style: normal; font-size: 0.7rem; color: var(--muted); }

/* \u2500\u2500 Right: ready rack \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.rack { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.rack-list { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 0.5rem; overflow-y: auto; scrollbar-width: none; }
.rack-list::-webkit-scrollbar { display: none; }
.rack-list > * { flex: none; }
.slot { display: grid; grid-template-columns: 3.6rem 1fr; align-items: center; gap: 0.7rem; min-height: 4.1rem; padding: 0.45rem 0.7rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(9, 28, 52, 0.5); text-align: left; letter-spacing: 0.02em; }
.slot > div { min-width: 0; display: grid; gap: 0.15rem; }
.slot b { display: flex; justify-content: space-between; gap: 0.5rem; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.08em; }
.slot b em { font-style: normal; font-size: 0.6rem; font-weight: 500; letter-spacing: 0.12em; color: var(--green); }
.slot span { font-size: 0.68rem; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.slot.ready { border-left: 3px solid var(--tone); }
.slot[data-type="Warhead"] { --tone: var(--warhead); }
.slot[data-type="Probe"] { --tone: var(--probe); }
.slot[data-type="Beacon"] { --tone: var(--beacon); }
.slot.assembling { border-color: rgba(79, 214, 255, 0.55); border-style: dashed; }
.slot.assembling b em { color: var(--cyan); font-size: 0.8rem; font-variant-numeric: tabular-nums; }
.slot.assembling .bar { margin-top: 0.2rem; }
.slot.assembling .mini { opacity: 0.6; }
.slot.paused b em, .slot.paused span { color: var(--red); }
.slot.arrived { animation: arrive 0.6s ease-out; }
@keyframes arrive { from { transform: translateX(-30%); opacity: 0; } }
.slot.empty { display: flex; justify-content: center; border-style: dashed; color: var(--dim); font-size: 0.65rem; letter-spacing: 0.16em; background: transparent; }
.mini { width: 100%; height: auto; display: block; }
.mini-hull { fill: #4d769c; stroke: #9cc3e6; stroke-width: 1; }
.mini-fin { fill: #2b5070; stroke: #6f9dc6; stroke-width: 1; }
.mini-head { fill: var(--tone); stroke: none; }
.mini-joint { stroke: rgba(4, 14, 28, 0.8); stroke-width: 1.5; }
.mini-warhead { --tone: var(--warhead); }
.mini-probe { --tone: var(--probe); }
.mini-beacon { --tone: var(--beacon); }

/* What the bay is doing, under the stage */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--green);
}
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); }
.advisory[data-level="busy"] { color: var(--cyan); border-color: rgba(79, 214, 255, 0.5); }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button.active { color: var(--cyan); }
.dock button.active .ring { border-color: var(--cyan); background: radial-gradient(circle, rgba(40, 120, 230, 0.75), rgba(8, 30, 60, 0.85)); box-shadow: 0 0 1.1rem var(--glow), inset 0 0 0.8rem rgba(79, 214, 255, 0.35); }
.dock button.blocked { opacity: 0.4; cursor: not-allowed; }
.dock button.blocked:hover .ring { border-color: var(--edge); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
#refillBtn.refilling { color: var(--cyan); }
#refillBtn.refilling .ring { border-color: var(--cyan); background: radial-gradient(circle, rgba(40, 120, 230, 0.75), rgba(8, 30, 60, 0.85)); animation: ready 1.2s ease-in-out infinite; }
#assembleBtn.ready { color: var(--cyan); }
#assembleBtn.ready .ring { border-color: var(--cyan); background: radial-gradient(circle, rgba(40, 120, 230, 0.75), rgba(8, 30, 60, 0.85)); animation: ready 1.8s ease-in-out infinite; }
@keyframes ready { 50% { box-shadow: 0 0 1.6rem rgba(79, 214, 255, 0.75), inset 0 0 0.8rem rgba(79, 214, 255, 0.35); } }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#detailsDialog { width: min(40rem, 94vw); }
.ready-tag { color: var(--green); }
.details { display: grid; grid-template-columns: 6.5rem 1fr; gap: 1.3rem; align-items: start; margin-bottom: 0.8rem; }
.details svg { width: 100%; height: auto; overflow: visible; }
.details .rows dd { max-width: 65%; overflow-wrap: anywhere; }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field b { font-size: 1.1rem; }
.message-dialog { width: min(46rem, 96vw); display: none; flex-direction: column; gap: 0.7rem; }
.message-dialog[open] { display: flex; }
.message-dialog textarea { min-height: 5.5rem; padding: 0.7rem 0.9rem; border: 1px solid var(--edge); border-radius: 0.6rem; background: #01060d; font-size: 1.05rem; line-height: 1.4; letter-spacing: 0.04em; resize: none; color: var(--amber); }
.message-dialog textarea::placeholder { color: var(--dim); }
.message-dialog .search-keys { flex: none; }

/* Telemetry Transmission Interval (Science Console spec A.7): quick chips under the keypad field */
.ipair { display: grid; grid-template-columns: minmax(6.5rem, 0.9fr) minmax(0, 1.6fr); gap: 0.4rem; align-items: stretch; }
.ichips { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.25rem; }
.ichips button { min-height: 2rem; padding: 0.1rem; font-size: 0.62rem; letter-spacing: 0.02em; }
.ichips button[aria-pressed="true"] { border-color: var(--probe); background: rgba(30, 110, 200, 0.35); }
#intervalNote { font-size: 0.64rem; line-height: 1.35; }

/* The ship's launchers (live 1.0.0-Beta10): the magazine, rack and next round below are the chosen launcher's. */
.launcher-seg { flex: none; }
.launcher-seg button { min-height: 2.3rem; font-size: 0.72rem; letter-spacing: 0.1em; }
/* Critical damage to the chosen launcher (live Combat, Beta9). */
.critical-note { flex: none; margin: 0; padding: 0.4rem 0.6rem; border: 1px solid rgba(255, 90, 90, 0.55); border-radius: 0.55rem; background: rgba(70, 12, 12, 0.6);
  color: #ff8f8f; font-size: 0.68rem; line-height: 1.35; letter-spacing: 0.04em; }
#ratingsRows dd { max-width: 60%; text-align: right; }
`;var Ma=`<!-- Paint shared by every torpedo drawing on the page -->
<svg class="art-defs" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="hullMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14283d"/><stop offset=".3" stop-color="#4d769c"/><stop offset=".5" stop-color="#a8cdea"/><stop offset=".68" stop-color="#4a7399"/><stop offset="1" stop-color="#0f2134"/></linearGradient>
    <linearGradient id="finMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b6488"/><stop offset="1" stop-color="#132a42"/></linearGradient>
    <linearGradient id="warheadShell" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a0b10"/><stop offset=".32" stop-color="#b23a2c"/><stop offset=".5" stop-color="#ff9a62"/><stop offset=".7" stop-color="#9c2f22"/><stop offset="1" stop-color="#2e080c"/></linearGradient>
    <linearGradient id="probeShell" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c2238"/><stop offset=".34" stop-color="#2f78ad"/><stop offset=".5" stop-color="#a6e6ff"/><stop offset=".68" stop-color="#2a6a99"/><stop offset="1" stop-color="#0a1c2f"/></linearGradient>
    <linearGradient id="beaconShell" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a281f"/><stop offset=".34" stop-color="#25876a"/><stop offset=".5" stop-color="#a2f6d4"/><stop offset=".68" stop-color="#1f7357"/><stop offset="1" stop-color="#08221a"/></linearGradient>
    <radialGradient id="nozzleGlow"><stop offset="0" stop-color="#e8fbff"/><stop offset=".45" stop-color="#4fd6ff"/><stop offset="1" stop-color="#1a6fe6" stop-opacity="0"/></radialGradient>
    <radialGradient id="lampGlow"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <pattern id="hazard" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#1a0c06"/><rect width="6" height="12" fill="#ffb648"/></pattern>
  </defs>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">TORPEDO ASSEMBLY</div>
    <div class="scan-caption">ORDNANCE ASSEMBLY BAY \xB7 ONE ASSEMBLY PER CYCLE \xB7 POWER IN PU</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state bay-state" id="stateBox" title="Assembly bay state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c2.2 1.8 3 4 3 6.5v9H9V9c0-2.5.8-4.7 3-6.5Z"/><path d="M9 14l-3 4v2h3M15 14l3 4v2h-3M10.5 20.5h3"/></svg><span id="state">BAY READY</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: what the magazine holds and how fast the bay can work -->
<div class="col left">
  <section class="panel magazine" aria-label="Magazine">
    <div class="thead"><h2>MAGAZINE</h2><small id="magazineNote">IN STOCK</small></div>
    <div class="seg launcher-seg" id="launcherSeg" role="group" aria-label="Torpedo launcher"></div>
    <p id="launcherCritical" class="critical-note" data-testid="launcher-critical" role="status" hidden></p>
    <div id="stock" class="stock"></div>
  </section>
  <section class="panel bay" aria-label="Assembly bay power">
    <div class="thead"><h2>ASSEMBLY BAY</h2><small id="bayNote"></small></div>
    <div class="speed"><small>ASSEMBLY SPEED</small><b id="speedValue">\u2014</b></div>
    <div class="bar"><i id="speedBar"></i></div>
    <dl class="rows">
      <div><dt>AVAILABLE POWER</dt><dd id="availablePower">\u2014</dd></div>
      <div><dt>ASSEMBLY</dt><dd id="assemblyPower">\u2014</dd></div>
      <div><dt>LOADING</dt><dd id="loadingPower">\u2014</dd></div>
      <div><dt>CYCLE TIME</dt><dd id="cycleTime">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Centre: the head gallery and, one slide over, the head's configuration -->
<main id="stage" aria-label="Assembly stage">
  <div class="track" id="track">
    <section class="page gallery" id="galleryPage" aria-label="Choose a head">
      <div class="page-title"><small>CHOOSE A HEAD</small><span>Swipe or tap to fit a head to the hull</span></div>
      <div class="carousel" id="carousel" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Torpedo heads">
        <button type="button" class="turn prev" id="prevHead" aria-label="Previous head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button>
        <div class="heads" id="heads"></div>
        <button type="button" class="turn next" id="nextHead" aria-label="Next head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button>
      </div>
      <div class="mount">
        <div class="info head-info">
          <small>HEAD</small>
          <h3 id="headName">WARHEAD</h3>
          <p id="headBlurb"></p>
          <div class="count"><b id="headStock">0</b><span id="headStockLabel">HEADS IN MAGAZINE</span></div>
        </div>
        <svg class="hull" id="hullArt" viewBox="-40 0 180 300" aria-hidden="true"></svg>
        <div class="info config-info">
          <small>CONFIGURATION</small>
          <dl class="rows" id="configSummary"></dl>
          <button type="button" class="primary" id="configureHead">CONFIGURE \u203A</button>
        </div>
      </div>
      <div class="dots" id="dots" aria-hidden="true"></div>
    </section>

    <section class="page configure" id="configPage" aria-label="Configure the head" inert>
      <div class="config-head">
        <button type="button" id="backToHeads" class="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>HEADS</button>
        <h2 id="configTitle">CONFIGURE WARHEAD</h2>
        <small id="configStock"></small>
      </div>
      <div class="config-body">
        <figure class="preview" id="preview">
          <svg id="previewArt" viewBox="-40 -24 180 454" role="img" aria-label="The torpedo as configured"></svg>
          <dl class="rows stacked" id="previewRows"></dl>
        </figure>

        <!-- Warhead -->
        <div class="form warhead" data-form="Warhead">
          <div class="control yield-control">
            <small>YIELD</small><b id="yieldValue">50%</b><em>of maximum</em>
            <div id="yieldSlider" class="vslider range-slider" aria-label="Warhead yield"></div>
          </div>
          <div class="form-col">
            <div class="readouts">
              <div class="readout"><small>WED \xB7 ENERGY</small><b id="wedValue">\u2014</b><em id="wedMax"></em></div>
              <div class="readout"><small>WKD \xB7 KINETIC</small><b id="wkdValue">\u2014</b><em id="wkdMax"></em></div>
            </div>
            <div class="cgroup"><small>DETONATION</small>
              <div class="seg" data-seg="warhead.trigger"><button type="button" data-val="Impact">IMPACT</button><button type="button" data-val="Proximity">PROXIMITY</button></div>
            </div>
            <button type="button" class="cfield" data-num="warhead.proximity" data-when="warhead.proximityTrigger"><small>DETONATION PROXIMITY</small><b data-show="warhead.proximity"></b></button>
            <p class="mnote" id="triggerNote"></p>
          </div>
        </div>

        <!-- Probe -->
        <div class="form probe" data-form="Probe" hidden>
          <div class="form-col">
            <div class="cgroup"><small>SENSORS \xB7 <span id="sensorCount">0</span> / 3</small><div class="chips" id="sensorChips"></div></div>
            <div class="cgroup"><small>TRANSMITTER</small>
              <div class="pair">
                <button type="button" class="cfield" data-num="probe.frequency"><small>FREQUENCY</small><b data-show="probe.frequency"></b></button>
                <div class="seg" data-seg="probe.medium"><button type="button" data-val="RF">RF</button><button type="button" data-val="SSC">SSC</button></div>
              </div>
            </div>
            <div class="cgroup"><small>TELEMETRY TRANSMISSION INTERVAL (ms)</small>
              <div class="ipair"><button type="button" class="cfield" data-num="probe.telemetryIntervalMs"><small>INTERVAL</small><b data-show="probe.telemetryIntervalMs"></b></button><div class="ichips" id="intervalChips" aria-label="Quick intervals"></div></div>
              <p class="mnote" id="intervalNote"></p>
            </div>
            <div class="cgroup"><small>BATTERY \xB7 PU</small>
              <div class="seg" data-seg="probe.battery"><button type="button" data-val="10000">10,000</button><button type="button" data-val="20000">20,000</button><button type="button" data-val="30000">30,000</button></div>
            </div>
          </div>
          <div class="form-col">
            <button type="button" class="cfield" data-num="probe.scanRangeKm"><small>SCAN RANGE</small><b data-show="probe.scanRangeKm"></b></button>
            <label class="switch"><input type="checkbox" data-check="probe.warpEnabled"><span></span>Warp field generator</label>
            <div class="option" data-when="probe.warpEnabled">
              <div class="pair even">
                <button type="button" class="cfield" data-num="probe.warpFactor"><small>WARP FACTOR</small><b data-show="probe.warpFactor"></b></button>
                <button type="button" class="cfield" data-num="probe.warpDistance"><small>DISTANCE</small><b data-show="probe.warpDistance"></b></button>
              </div>
              <div class="seg units" data-seg="probe.warpDistanceUnit"><button type="button" data-val="M">M</button><button type="button" data-val="KM">KM</button><button type="button" data-val="MKM">MKM</button><button type="button" data-val="BKM">BKM</button><button type="button" data-val="LY">LY</button></div>
              <button type="button" class="cfield" data-num="probe.warpAfterSeconds" title="Engages warp this long after launch on the current course; exits after the distance."><small>ENGAGE AFTER LAUNCH</small><b data-show="probe.warpAfterSeconds"></b></button>
            </div>
            <label class="switch"><input type="checkbox" data-check="probe.selfDestructEnabled"><span></span>Self-destruct timer</label>
            <div class="option" data-when="probe.selfDestructEnabled">
              <button type="button" class="cfield" data-num="probe.selfDestruct"><small>DESTRUCT AFTER LAUNCH</small><b data-show="probe.selfDestruct"></b></button>
              <div class="seg" data-seg="probe.selfDestructUnit"><button type="button" data-val="seconds">SEC</button><button type="button" data-val="minutes">MIN</button><button type="button" data-val="hours">HR</button></div>
            </div>
            <p class="mnote" data-when="probe.selfDestructOff">A self-destruct timer destroys the probe to prevent capture. Battery life is shown separately.</p>
          </div>
        </div>

        <!-- Beacon -->
        <div class="form beacon" data-form="Beacon" hidden>
          <div class="form-col">
            <div class="cgroup"><small>BEACON TYPE</small>
              <div class="seg" data-seg="beacon.kind"><button type="button" data-val="Warning">WARNING</button><button type="button" data-val="Comms">COMMS RELAY</button></div>
            </div>
            <div class="cgroup" data-when="beacon.warning"><small>TRANSMISSION MEDIUM</small>
              <div class="seg" data-seg="beacon.medium"><button type="button" data-val="RF">RF</button><button type="button" data-val="SSC">SSC</button></div>
            </div>
            <button type="button" class="cfield message" data-when="beacon.warning" id="messageField"><small>WARNING MESSAGE</small><b id="messageValue"></b></button>
            <div class="cgroup" data-when="beacon.comms"><small>RECEIVE</small>
              <div class="pair">
                <button type="button" class="cfield" data-num="beacon.receiveFrequency"><small>FREQUENCY</small><b data-show="beacon.receiveFrequency"></b></button>
                <div class="seg" data-seg="beacon.receiveMedium"><button type="button" data-val="RF">RF</button><button type="button" data-val="SSC">SSC</button></div>
              </div>
            </div>
            <div class="cgroup" data-when="beacon.comms"><small>SEND</small>
              <div class="pair">
                <button type="button" class="cfield" data-num="beacon.sendFrequency"><small>FREQUENCY</small><b data-show="beacon.sendFrequency"></b></button>
                <div class="seg" data-seg="beacon.sendMedium"><button type="button" data-val="RF">RF</button><button type="button" data-val="SSC">SSC</button></div>
              </div>
            </div>
          </div>
          <div class="form-col">
            <p class="mnote" data-when="beacon.warning">Unicast warning buoy: it repeats the message to passing ships. SSC means subspace channel.</p>
            <div class="cgroup" data-when="beacon.comms"><small>DESTINATION \xB7 GALACTIC LY</small>
              <div class="pair even">
                <button type="button" class="cfield" data-num="beacon.x"><small>X</small><b data-show="beacon.x"></b></button>
                <button type="button" class="cfield" data-num="beacon.y"><small>Y</small><b data-show="beacon.y"></b></button>
              </div>
            </div>
            <p class="mnote" data-when="beacon.comms" id="relayNote"></p>
            <div class="cgroup"><small>BATTERY \xB7 PU</small>
              <div class="seg" data-seg="beacon.battery"><button type="button" data-val="10000">10,000</button><button type="button" data-val="20000">20,000</button><button type="button" data-val="30000">30,000</button></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</main>

<!-- Right: torpedoes waiting for the launcher -->
<div class="col right">
  <section class="panel rack" aria-label="Ready for launch">
    <div class="thead"><h2>READY FOR LAUNCH</h2><small id="rackCount">0 / 6</small></div>
    <div id="rack" class="rack-list" aria-live="polite"></div>
    <p class="mnote">Tap a torpedo for its details. Tube loading is controlled by Torpedo Launch Control.</p>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Assembly functions">
  <button type="button" data-type="Warhead"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21v-8c0-4 2-7.5 5-10.5 3 3 5 6.5 5 10.5v8Z"/><path d="M7 16h10"/></svg></span>WARHEAD</button>
  <button type="button" data-type="Probe"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21v-8a6 6 0 0 1 12 0v8Z"/><path d="M9 7.5 6.5 3M15 7.5 17.5 3"/><circle cx="12" cy="13" r="1.6"/></svg></span>PROBE</button>
  <button type="button" data-type="Beacon"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21v-9h12v9Z"/><path d="M8.5 12a3.5 3.5 0 0 1 7 0"/><path d="M12 6V3M6.5 6.5 5 5M17.5 6.5 19 5"/></svg></span>BEACON</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="refillBtn" aria-pressed="false"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10"/><path d="m8 9 4 4 4-4"/><path d="M4 14v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/></svg></span><span id="refillLabel">REFILL</span></button>
  <button type="button" id="configureBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true" data-icon="configure"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" data-icon="heads" hidden><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg></span><span id="configureLabel">CONFIGURE</span></button>
  <button type="button" id="assembleBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><path d="M12 8.5v7M8.5 12h7"/></svg></span>ASSEMBLE</button>
</nav>

<!-- Details of a torpedo in the ready rack -->
<dialog id="detailsDialog" class="modal" aria-labelledby="detailsTitle">
  <div class="mhead"><h2 id="detailsTitle">TORPEDO</h2><small class="ready-tag">READY FOR LAUNCH</small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="details">
    <svg id="detailsArt" viewBox="-40 -24 180 454" aria-hidden="true"></svg>
    <dl class="rows" id="detailsRows"></dl>
  </div>
  <p class="mnote" id="detailsNote"></p>
</dialog>

<!-- Keypad for a number in the configuration -->
<dialog id="keypadDialog" class="modal narrow" aria-label="Enter a value"><div id="keypadHost"></div></dialog>

<!-- Keyboard for the warning beacon's message -->
<dialog id="messageDialog" class="modal message-dialog" aria-labelledby="messageTitle">
  <div class="mhead"><h2 id="messageTitle">WARNING MESSAGE</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <textarea id="messageInput" rows="3" maxlength="240" aria-label="Warning message" placeholder="DESCRIBE THE HAZARD FOR PASSING SHIPS"></textarea>
  <p class="mnote" id="messageHint">The beacon repeats this message to every ship that passes.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" data-menu="ratings"><b>Launcher ratings</b><span>The selected launcher's design: rack, torpedo speed and range, warhead damage, battery and power</span></button>
    <button type="button" data-menu="magazine"><b>Magazine and rack</b><span>Stock, docking at a station, ready capacity and handing a torpedo to the launcher</span></button>
    <button type="button" data-menu="power"><b>Bay power and damage</b><span>Available power, the bay's power range, cycle times and warhead damage maxima</span></button>
    <button type="button" data-menu="rates"><b>Power draw rates</b><span>Probe warp, sensors and transmitters, beacons</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Empty rack, full magazine and the default settings</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection" data-view="ratings">
        <dl class="rows" id="ratingsRows"></dl>
        <p class="mnote">Values from the selected launcher's design. Critical damage stays until the launcher is fully repaired (Menu \u2192 Critical damage).</p>
      </div>
      <div class="msection" data-view="magazine">
        <h3 id="magazineTitle">MAGAZINE</h3>
        <div class="field-grid">
          <div class="field" data-field="Hulls"><div><small>TORPEDO HULLS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="Warhead"><div><small>WARHEAD HEADS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="Probe"><div><small>PROBE HEADS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="Beacon"><div><small>BEACON HEADS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection" data-view="magazine">
        <h3>STATION</h3>
        <p class="mstatus" id="dockStatus">Not docked</p>
        <div class="mrow"><button type="button" id="dock">DOCK</button><button type="button" id="undock">UNDOCK</button></div>
        <p class="mnote">Docking attaches the station umbilical, which the Refill command needs. Undocking detaches it and halts a refill.</p>
      </div>
      <div class="msection" data-view="magazine">
        <h3>READY RACK</h3>
        <div class="field" data-field="rtlMax"><div><small>READY CAPACITY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <button type="button" id="takeNext" class="wide">TAKE NEXT FOR LAUNCHER</button>
        <p class="mnote">Stands in for Torpedo Launch Control taking the oldest ready torpedo into a tube.</p>
        <button type="button" id="launchProbe" class="wide">LAUNCH NEXT AS PROBE</button>
        <p class="mnote">Stands in for Torpedo Launch: the oldest ready probe flies with its configuration fixed, and Science \u2192 Telemetry receives it.</p>
      </div>
      <div class="msection" data-view="power">
        <h3>BAY POWER</h3>
        <div class="field" data-field="availablePower"><div><small>AVAILABLE POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <div class="field-grid">
          <div class="field" data-field="minPower"><div><small>MINIMUM POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxPower"><div><small>MAXIMUM POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="slowMs"><div><small>MINIMUM-SPEED TIME</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="fastMs"><div><small>FULL-SPEED TIME</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">Power is split evenly between assembly and loading. The cycle runs from the minimum-speed time at minimum power to the full-speed time at maximum power; below minimum power, assembly pauses.</p>
      </div>
      <div class="msection" data-view="power">
        <h3>WARHEAD DAMAGE</h3>
        <div class="field-grid">
          <div class="field" data-field="maxWed"><div><small>MAX WED</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxWkd"><div><small>MAX WKD</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">Damage maxima apply to torpedoes assembled from now on.</p>
      </div>
      <div class="msection" data-view="rates">
        <h3>PROBE WARP</h3>
        <div class="field-grid">
          <div class="field" data-field="minWarpDraw"><div><small>DRAW AT WARP 1</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxWarpDraw"><div><small>DRAW AT WARP 6</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection" data-view="rates">
        <h3>PROBE SENSORS</h3>
        <div class="field-grid" id="sensorDrawFields"></div>
      </div>
      <div class="msection" data-view="rates">
        <h3>TRANSMITTERS</h3>
        <div class="field-grid">
          <div class="field" data-field="sscDraw"><div><small>SSC DRAW</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="rfDraw"><div><small>RF DRAW</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">Probe transmitters and beacons draw at these rates; a beacon uses its warning medium or its send medium. Rates are saved into each torpedo when assembly starts.</p>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var Ca=[`Shared/console-ui.js`,`Shared/science-sim.js`,`TorpedoAssembly/assembly.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function Ta(G){var Ce=G.globals.window;G.globals.self;G.globals.globalThis;G.globals.top;G.globals.parent;var h=G.globals.document,Ct=G.globals.location;G.globals.history;var Le=G.globals.localStorage,Be=G.globals.sessionStorage,Fe=G.globals.setTimeout,Ut=G.globals.setInterval,jt=G.globals.clearTimeout;G.globals.clearInterval;G.globals.requestAnimationFrame;G.globals.cancelAnimationFrame;var ze=G.globals.addEventListener;G.globals.removeEventListener;G.globals.dispatchEvent;G.globals.open;G.globals.Audio;G.globals.AudioContext;G.globals.webkitAudioContext;G.globals.fetch;var Yt=G.globals.performance,Tt=G.globals.Date;G.globals.MPS_CLOCK;var Gt=G.globals.MPS_STATIONS,Kt=G.globals.MPS_DISPLAY;G.globals.module;G.globals.exports;G.globals.define;var Ae,Ze,Dt,Rt,Lt,Pt,It,ut;G.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=5`});var Ae=(function(){"use strict";let l$1=r=>h.getElementById(r),z=(r,c,y)=>Math.min(y,Math.max(c,r)),de=()=>parseFloat(getComputedStyle(h.documentElement).fontSize)||16;function R(){P(),Ut(P,1e3)}let f=null;function ae(r){let c=l$1(`notice`);c.textContent!==r&&(c.textContent=r),c.classList.add(`show`),jt(f),f=Fe(()=>c.classList.remove(`show`),4500)}let _=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,pe={LY:_,BKM:1e9,MKM:1e6,KM:1};function $(r){return r>=_*.01?`LY`:r>=1e9?`BKM`:r>=1e6?`MKM`:`KM`}function B(r){let c=$(r),y=r/pe[c];return(y>=100?y.toLocaleString(void 0,{maximumFractionDigits:0}):y.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:c===`LY`?3:1}))+` `+c}function X(r){let c=$(r),y=r/pe[c],k={LY:y===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[c];return y.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:c===`LY`?3:1})+` `+k}let V=r=>NavWorld.courseLabel(r),oe=r=>NavWorld.turnLabel(Math.abs(r)<.05?0:r);function te(r,c){let{min:y,max:k,step:x}=c,d=c.value,W=Infinity,D=-Infinity,j=!1,N=!1;r.tabIndex=0,r.setAttribute(`role`,`slider`),r.setAttribute(`aria-orientation`,`vertical`),r.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let v=S=>r.querySelector(`.vs-`+S),O=S=>k===y?0:(S-y)/(k-y);function g(S){let H=x?Math.round((S-y)/x)*x+y:S;return z(+H.toFixed(6),Math.max(y,D),Math.min(k,W))}function u(){let S=O(d)*100;v(`thumb`).style.bottom=S+`%`,v(`fill`).style.height=S+`%`,v(`limit`).hidden=!(W<k),W<k&&(v(`limit`).style.height=(1-O(W))*100+`%`),v(`floor`).hidden=!(D>y),D>y&&(v(`floor`).style.height=O(D)*100+`%`),v(`value`).textContent=c.label?c.label(d):``,r.setAttribute(`aria-valuemin`,y),r.setAttribute(`aria-valuemax`,k),r.setAttribute(`aria-valuenow`,+d.toFixed(4)),r.setAttribute(`aria-valuetext`,c.format?c.format(d):String(d)),r.setAttribute(`aria-disabled`,String(j)),r.tabIndex=j?-1:0,r.querySelectorAll(`.vs-tick`).forEach(H=>H.classList.toggle(`current`,Math.abs(+H.dataset.value-d)<1e-6))}function M(S,H){if(S=g(S),S===d)return u();d=S,u(),H&&c.onInput?.(d)}function L(S){let H=v(`body`).getBoundingClientRect();M(y+z(1-(S.clientY-H.top)/H.height,0,1)*(k-y),!0)}r.addEventListener(`pointerdown`,S=>{j||(S.preventDefault(),r.focus({preventScroll:!0}),r.setPointerCapture(S.pointerId),N=!0,L(S))}),r.addEventListener(`pointermove`,S=>N&&L(S));for(let S of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(S,()=>N=!1);r.addEventListener(`keydown`,S=>{if(j)return;let H=c.keyStep||x,me={ArrowUp:H,ArrowRight:H,ArrowDown:-H,ArrowLeft:-H,PageUp:H*5,PageDown:-H*5};if(S.key in me)M(d+me[S.key],!0);else if(S.key===`Home`)M(y,!0);else if(S.key===`End`)M(k,!0);else return;S.preventDefault()});function K(S){v(`scale`).replaceChildren(...S.map(H=>{let me=h.createElement(`div`);return me.className=`vs-tick`+(H.label?` major`:``),me.style.bottom=O(H.value)*100+`%`,me.dataset.value=H.value,H.label&&me.append(Object.assign(h.createElement(`b`),{textContent:H.label})),me})),u()}return u(),{get value(){return d},set:S=>M(S,!1),setRange(S,H){y=S,k=H,d=g(d),u()},setLimit(S){S!==W&&(W=S,d=g(d),u())},setFloor(S){S!==D&&(D=S,d=g(d),u())},setDisabled(S){S!==j&&(j=S,u())},setTicks:K}}function q(r,c){let y=String(c.value??``),k=!0;r.innerHTML=`<div class="keypad"><div class="keypad-label">${c.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${c.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${c.saveLabel||`SAVE VALUE`}</button></div></div>`;let x=r.querySelector(`[data-entry]`),d=r.querySelector(`.keypad-error`),W=()=>x.textContent=y||`0`;function D(v){d.textContent=``,v===`CLR`?y=``:v===`⌫`?y=k?``:y.slice(0,-1):v===`±`?c.signed&&(y=y.startsWith(`-`)?y.slice(1):`-`+y):(k&&(y=y.startsWith(`-`)&&c.signed?`-`:``),v===`.`?!y.includes(`.`)&&(c.decimals??3)>0&&(y+=y.replace(`-`,``)?`.`:`0.`):y.replace(/[-.]/g,``).length<10&&(!y.includes(`.`)||y.split(`.`)[1].length<(c.decimals??3))&&(y+=v)),k=!1,W()}let j=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,c.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];r.querySelector(`.keypad-keys`).replaceChildren(...j.map(v=>{if(!v)return h.createElement(`span`);let O=Object.assign(h.createElement(`button`),{type:`button`,textContent:v});return O.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[v]||v),O.onclick=()=>D(v),v===`⌫`&&(O.style.gridColumn=`span 2`),O}));function N(){let v=Number(y),O=y===``||y===`-`||!Number.isFinite(v)?`Enter a number.`:c.validate?.(v);if(O)return d.textContent=O;c.onSave(v)}r.querySelector(`[data-save]`).onclick=N,r.querySelector(`[data-cancel]`).onclick=()=>c.onCancel(),r.onkeydown=v=>{if(/^[0-9.]$/.test(v.key))D(v.key);else if(v.key===`Backspace`)D(`⌫`);else if(v.key===`-`&&c.signed)D(`±`);else if(v.key===`Enter`)N();else return;v.preventDefault()},W(),r.querySelector(`[data-save]`).focus()}function re(r,c,y={}){r.setAttribute(`inputmode`,`none`);let k=Object.assign(h.createElement(`div`),{className:`search-keys`,hidden:!0});k.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let x=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],d=k.querySelector(`.search-status`),W=()=>d.textContent=y.status?y.status():``;function D(u){let M=r.selectionStart??r.value.length,L=r.selectionEnd??r.value.length;r.setRangeText(u,M,L,`end`),r.dispatchEvent(new Event(`input`,{bubbles:!0}))}function j(){let u=r.selectionStart??r.value.length,M=r.selectionEnd??r.value.length;u===M&&u>0?r.setRangeText(``,u-1,M,`end`):u!==M&&r.setRangeText(``,u,M,`end`),r.dispatchEvent(new Event(`input`,{bubbles:!0}))}function N(u){if(u===`DONE`)return O();u===`CLEAR`?(r.value=``,r.dispatchEvent(new Event(`input`,{bubbles:!0}))):u===`⌫`?j():D(u===`SPACE`?` `:y.upper?u:u.toLowerCase())}k.querySelector(`.search-rows`).replaceChildren(...x.map(u=>{let M=Object.assign(h.createElement(`div`),{className:`search-row`});return M.replaceChildren(...[...u].map(L=>{let K=Object.assign(h.createElement(`button`),{type:`button`,textContent:L===`SPACE`?``:L});return K.dataset.key=L,K.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[L]||L),L===`DONE`&&(K.className=`primary`),K.addEventListener(`pointerdown`,S=>S.preventDefault()),K.addEventListener(`mousedown`,S=>S.preventDefault()),K.onclick=()=>N(L),K})),M})),c.after(k);function v(){!k.hidden||y.enabled&&!y.enabled()||(c.hidden=!0,k.hidden=!1,W())}function O(){k.hidden=!0,c.hidden=!1,r.blur(),y.onDone?.()}return r.addEventListener(`focus`,v),r.addEventListener(`click`,v),r.addEventListener(`input`,()=>queueMicrotask(W)),r.addEventListener(`keydown`,u=>{u.key===`Enter`&&(u.preventDefault(),O())}),{show:v,hide:O,reset:()=>{k.hidden=!0,c.hidden=!1},element:k}}function ge(r){let c=l$1(r);c.open||c.showModal(),c.dispatchEvent(new Event(`opened`))}function ye(){h.querySelectorAll(`[data-open]`).forEach(r=>r.onclick=()=>ge(r.dataset.open)),h.querySelectorAll(`dialog [data-close]`).forEach(r=>r.onclick=()=>r.closest(`dialog`).close()),h.querySelectorAll(`dialog.modal`).forEach(r=>r.addEventListener(`click`,c=>{c.target===r&&r.close()}))}function he(r,c,{onChange:y}={}){let k=Object.fromEntries(Object.entries(c).map(([N,v])=>[N,v.value])),x=r.querySelector(`.fields-view`),d=h.createElement(`div`);d.hidden=!0,x.after(d);let W=x.querySelector(`[data-error]`);function D(){d.hidden=!0,x.hidden=!1}function j(){for(let[N,v]of Object.entries(c))r.querySelector(`[data-field="${N}"] [data-value]`).textContent=v.format(k[N])}for(let[N,v]of Object.entries(c))r.querySelector(`[data-field="${N}"] [data-edit]`).onclick=()=>{W.textContent=``,x.hidden=!0,d.hidden=!1,q(d,m(l({},v),{unit:typeof v.unit==`function`?v.unit():v.unit,value:k[N],onSave(O){k[N]=O,D(),j(),y?.(N,O)},onCancel:D}))};return r.addEventListener(`cancel`,N=>{d.hidden||(N.preventDefault(),D())}),r.addEventListener(`close`,D),j(),{values:k,paint:j,error:N=>W&&(W.textContent=N),closePad:D}}function xe(r,c,y,k){let x=y,d=()=>r.querySelectorAll(`[${c}]`).forEach(W=>W.classList.toggle(`active`,W.getAttribute(c)===x));return r.querySelectorAll(`[${c}]`).forEach(W=>W.onclick=()=>{x=W.getAttribute(c),d(),k?.(x)}),d(),{get value(){return x}}}let Se=r=>(r<0?`−`:``)+Math.abs(r).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,E=r=>r.toLocaleString(void 0,{maximumFractionDigits:4});function U(r,c,y,k){let x=h.createElement(`canvas`);x.width=r*y,x.height=c*y;let d=x.getContext(`2d`);d.scale(y,y);let W=7,D=()=>((W=W*16807%2147483647)-1)/2147483646,j=d.createRadialGradient(r/2,c/2,0,r/2,c/2,Math.hypot(r,c)/2);j.addColorStop(0,`#061428`),j.addColorStop(1,`#01050c`),d.fillStyle=j,d.fillRect(0,0,r,c);for(let[O,g,u,M]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let L=d.createRadialGradient(O*r,g*c,0,O*r,g*c,u*Math.max(r,c));L.addColorStop(0,M),L.addColorStop(1,`rgba(0, 0, 0, 0)`),d.fillStyle=L,d.fillRect(0,0,r,c)}let N=Math.round(r*c/(k*k*5)),v=k/16;for(let O=0;O<N;O++){let g=D();d.fillStyle=`rgba(${200+D()*55}, ${210+D()*45}, 255, ${.15+g*g*.7})`,d.beginPath(),d.arc(D()*r,D()*c,(.3+g**3*1.2)*v,0,Math.PI*2),d.fill()}return x}function ce(r){let c=10**Math.floor(Math.log10(r)),y=r/c;return(y<=1?1:y<=2?2:y<=2.5?2.5:y<=5?5:10)*c}function C(r,c,y,k){if(![...r,...c].every(Number.isFinite))return null;let x=c[0]-r[0],d=c[1]-r[1],W=0,D=1,j=[-x,x,-d,d],N=[r[0],y-r[0],r[1],k-r[1]];for(let v=0;v<4;v++){if(j[v]===0){if(N[v]<0)return null;continue}let O=N[v]/j[v];if(j[v]<0?W=Math.max(W,O):D=Math.min(D,O),W>D)return null}return[r[0]+W*x,r[1]+W*d,r[0]+D*x,r[1]+D*d]}function b(r,c,{width:y,height:k,rem:x,avoid:d=[],keepClear:W=null}){let D=(v,O=400)=>`${O} ${v*x}px system-ui, -apple-system, "Segoe UI", sans-serif`,j=[...h.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(v=>{let O=v.getBoundingClientRect();return{x:O.left,y:O.top,w:O.width,h:O.height}});for(let v of c)j.push({x:v.x-x*.45,y:v.y-x*.45,w:x*.9,h:x*.9});let N=x*1.05;c.sort((v,O)=>O.priority-v.priority),r.textAlign=`left`,r.textBaseline=`alphabetic`;for(let v of c){r.font=D(.84,500);let O=r.measureText(v.name).width;r.font=D(.76);let g=v.detail?r.measureText(v.detail).width:0,u=Math.max(O,g),M=v.detail?N*2:N,L=v.radius+x*.55,S=[[v.x+L,v.y-N*.75],[v.x-L-u,v.y-N*.75],[v.x-u/2,v.y-L-M],[v.x-u/2,v.y+L]].find(([ve,we])=>ve<x*.3||we<x*.3||ve+u>y-x*.3||we+M>k-x*.3||d.some(se=>ve<se.x+se.w&&ve+u>se.x&&we<se.y+se.h&&we+M>se.y)||W&&!v.insideHub&&Math.hypot(z(W.cx,ve,ve+u)-W.cx,z(W.cy,we,we+M)-W.cy)<W.r?!1:!j.some(se=>ve<se.x+se.w+x*.3&&ve+u+x*.3>se.x&&we<se.y+se.h+x*.2&&we+M+x*.2>se.y));if(!S)continue;let[H,me]=S,ke={x:H,y:me,w:u,h:M};j.push(ke),v.contact&&(v.contact.labelBox=ke),r.save(),r.shadowColor=`rgba(0, 0, 0, 0.9)`,r.shadowBlur=x*.35,r.font=D(.84,500),r.fillStyle=`#eef7ff`,r.fillText(v.name,H,me+N*.8),v.detail&&(r.font=D(.76),r.fillStyle=`#9fbad1`,r.fillText(v.detail,H,me+N*1.82)),r.restore()}}function Z(){h.addEventListener(`contextmenu`,r=>{r.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&r.preventDefault()})}function P(){let r=new Tt,c=y=>String(y).padStart(2,`0`);l$1(`stardate`).textContent=`${r.getFullYear()+500}.${c(r.getMonth()+1)}.${c(r.getDate())}`,l$1(`clock`).textContent=`${c(r.getHours())}:${c(r.getMinutes())}:${c(r.getSeconds())}`}return{$:l$1,clamp:z,rem:de,say:ae,units:pe,unitFor:$,formatDistance:B,distanceWords:X,courseLabel:V,turnLabel:oe,verticalSlider:te,keypad:q,searchKeyboard:re,openDialog:ge,wireDialogs:ye,fieldForm:he,segmented:xe,angleFormat:Se,numberFormat:E,buildStarfield:U,niceStep:ce,clipSegment:C,placeLabels:b,guardTouch:Z,paintClock:P,startClock:R}})();G.script(`Shared/science-sim.js`,{src:`../Shared/science-sim.js?v=2`});var Ze=(function(){"use strict";let de=299792.458,R=9460730472580.8,f={power:`xmps-demo-science-power`,ew:`xmps-demo-ew`,probes:`xmps-demo-probes`},ae=[100,999.9],_=[0,100],pe={TSC:{key:`TSC`,name:`Terran Space Command`,short:`TSC`},ATLAS:{key:`ATLAS`,name:`Atlas Bulk Transport`,short:`ATLAS`},RMS:{key:`RMS`,name:`Red Meridian Syndicate`,short:`RED MERIDIAN`},ASH:{key:`ASH`,name:`Ash Corsairs`,short:`ASH CORSAIRS`}},$=(t,n)=>({x:t*Math.sin(n*Math.PI/180),y:t*Math.cos(n*Math.PI/180)}),B={escort:m(l({key:`escort`,name:`TNS Cooper`,registry:`TN-02`,design:`Escort Class`,org:`TSC`},$(0,0)),{playable:!0}),cinder:m(l({key:`cinder`,name:`Cinder Vale`,registry:`RMS-117`,design:`Pirate Raider`,org:`RMS`},$(42e3,35)),{playable:!0}),merlin:m(l({key:`merlin`,name:`TCS Merlin`,registry:`ATL-003`,design:`Atlas Class`,org:`ATLAS`},$(68e3,302)),{playable:!1}),riddox:m(l({key:`riddox`,name:`Riddox`,registry:`MLX473AC`,design:`Pirate Raider`,org:`ASH`},$(26e4,141)),{playable:!1})},X={system:`Reactor`,component:{slot:`reactor-1`,name:`Reactor`},control:{key:`flow`,name:`Fuel flow`,unit:`%`,min:0,max:100,presets:{MIN:0,MAX:100}},lockable:!0,lockDurations:[30,60,120,300],requires:[`reactor running`]},V=[`Reactor`,`Shields`,`Impulse engine`,`Weapons`,`Life support`],oe={escort:[X],cinder:[X],merlin:[],riddox:[X]},te={library:{key:`library`,name:`Library computer`,area:`library`,range:0},hacking:{key:`hacking`,name:`Signal operations module`,area:`ew`,range:1e5},telemetry:{key:`telemetry`,name:`Telemetry receiver`,area:`telemetry`,range:R},scanner:{key:`scanner`,name:`Advanced science scanner`,area:`scanner`,range:1e6}},q=(t,n={})=>l({id:t+`-`+Math.random().toString(36).slice(2,7),type:t,range:te[t].range,relay:!0,lowPower:!1,damaged:!1},n),re=()=>({escort:{slots:3,org:`TSC`,fit:[q(`library`,{id:`escort-library`}),q(`hacking`,{id:`escort-hacking`}),q(`telemetry`,{id:`escort-telemetry`})]},cinder:{slots:2,org:`RMS`,fit:[q(`library`,{id:`cinder-library`}),q(`hacking`,{id:`cinder-hacking`})]}}),ge=()=>({v:1,timing:1,tolerance:1.5,holdMs:1500,sessions:[],misses:[],jams:[],recoveries:[],sims:[],seq:1}),ye=()=>({v:1,probes:[],next:1}),he={};function xe(t,n){try{let i=Le.getItem(t);if(i)return JSON.parse(i)}catch{if(he[t])return structuredClone(he[t])}return n()}function Se(t,n){he[t]=structuredClone(n);try{Le.setItem(t,JSON.stringify(n))}catch{}E.forEach(i=>i(t))}let E=new Set;ze(`storage`,t=>{(Object.values(f).includes(t.key)||t.key===null)&&E.forEach(n=>n(t.key))});let U=t=>(E.add(t),()=>E.delete(t)),ce=()=>xe(f.power,re),C=()=>xe(f.ew,ge),b=()=>xe(f.probes,ye);function Z(t,n,i){let o=xe(t,n),p=i(o);return Se(t,o),p}let P=t=>Z(f.ew,ge,t),r=t=>Z(f.power,re,t),c=t=>Z(f.probes,ye,t);function y(){for(let t of Object.values(f)){delete he[t];try{Le.removeItem(t)}catch{}}E.forEach(t=>t(null))}let k=0,x=()=>Tt.now()+k,d=t=>k+=t,W=()=>C().timing||1;function D(t){let n=2166136261;for(let i=0;i<t.length;i++)n=Math.imul(n^t.charCodeAt(i),16777619);return n^=n>>>13,n=Math.imul(n,1540483477),(n^n>>>15)>>>0}let j=t=>D(t)/4294967296,N=(t,n,i)=>t+(i===void 0?Math.random():j(i))*(n-t);function v(){try{let t=Be.getItem(`xmps-sci-officer`);if(!t){let n=(+Le.getItem(`xmps-demo-sci-officers`)||0)+1;Le.setItem(`xmps-demo-sci-officers`,String(n)),t=`SCI-`+n,Be.setItem(`xmps-sci-officer`,t)}return t}catch{return v.fallback||=`SCI-`+(1+Math.floor(Math.random()*90))}}function O(t){try{return t&&Be.setItem(`xmps-sci-aboard`,t),Be.getItem(`xmps-sci-aboard`)||`escort`}catch{return t&&(O.value=t),O.value||`escort`}}let g=[[`Captain`,`CPT-1`],[`Helm`,`HELM-1`],[`Tactical`,`TAC-1`],[`Engineering`,`ENG-1`]],u=t=>B[t]?.playable?[...g,[`Science`,v()]].map(([n,i])=>({position:n,name:i})):[];function M(t,n){let i=B[t],o=B[n],p=o.x-i.x,A=o.y-i.y;return{km:Math.hypot(p,A),bearing:(Math.atan2(p,A)*180/Math.PI+360)%360}}let L=t=>ce()[t]||{slots:0,org:B[t]?.org,fit:[]},K=t=>L(t).org||B[t].org;function S(t){return t.damaged===`destroyed`?{online:!1,reason:`DESTROYED`}:t.relay?t.lowPower?{online:!1,reason:`INSUFFICIENT POWER`}:{online:!0,reason:t.damaged?`DAMAGED`:`ONLINE`,critical:!!t.damaged}:{online:!1,reason:`RELAY OPEN`}}function H(t,n){let i=L(t).fit.filter(I=>I.type===n);if(!i.length)return{fitted:!1,online:!1,reason:`NOT FITTED`,range:0};let o=i.map(I=>l({c:I},S(I))),p=o.filter(I=>I.online);if(!p.length)return{fitted:!0,online:!1,reason:o[0].reason,range:0,components:i};let A=p.reduce((I,T)=>me(T)>me(I)?T:I);return{fitted:!0,online:!0,reason:A.reason,critical:A.critical,range:me(A),components:i}}let me=t=>t.critical?t.c.range/2:t.c.range;function ke(t,n){r(i=>{i[t]||={slots:2,org:B[t].org,fit:[]},n(i[t]),i[t].fit=i[t].fit.slice(0,i[t].slots)})}let ve=t=>Math.floor(t/3e4),we=t=>t*3e4,se=t=>(t+1)*3e4;function We(t,n){let i=D(`${t}:${n}`),o=D(`amp:${t}:${n}`);return{ship:t,window:n,id:`IF-`+(i>>>8&4095).toString(16).toUpperCase().padStart(3,`0`),freq:Math.round((150+i%8e3/8e3*800)*10)/10,amp:Math.round((12+o%800/800*80)*10)/10,start:we(n),end:se(n)}}function Qe(t,n){let i=Math.floor(n/4e3),o=D(`lock:${t}`),p=D(`drift:${t}:${i}`);return{freq:Math.round(Math.min(980,Math.max(120,200+o%6e3/6e3*600+(p%1e3/1e3-.5)*60))*10)/10,amp:Math.round(Math.min(95,Math.max(10,20+(o>>>12)%600/10+((p>>>10)%1e3/1e3-.5)*12))*10)/10}}function pt(t,n,i=C().tolerance){let o=Math.abs(t.freq-n.freq)/(ae[1]-ae[0])*100,p=Math.abs(t.amp-n.amp)/(_[1]-_[0])*100;return{freq:o<=i,amp:p<=i,both:o<=i&&p<=i,freqError:o,ampError:p}}let ft=[`scan`,`target`,`analyze`,`match`,`loading`,`systems`,`access`,`command`,`transmit`,`executed`,`terminated`,`closed`];function gt(t,n){if(n.connectedAt===void 0||n.connectedAt===null)return null;let i=n.transmitAt!=null?n.transmitAt+n.transmitMs:Infinity;return t.jams.filter(o=>o.ship===n.target&&o.window===n.window&&o.at>=n.connectedAt&&o.at<=i).sort((o,p)=>o.at-p.at)[0]||null}function Ee(t,n=x(),i=C()){if(t.closedAt!=null&&t.closedAt<=n)return{stage:`closed`,at:t.closedAt};let o=gt(i,t);if(o&&o.at<=n)return{stage:`terminated`,at:o.at,jam:o};if(t.transmitAt!=null){let p=t.transmitAt+t.transmitMs;return n>=p?{stage:`executed`,at:p}:{stage:`transmit`,progress:(n-t.transmitAt)/t.transmitMs,left:p-n}}if(t.accessAt!=null){let p=t.accessAt+t.accessMs;return n>=p?{stage:`command`,since:p}:{stage:`access`,progress:(n-t.accessAt)/t.accessMs,left:p-n}}if(t.connectedAt!=null){let p=t.connectedAt+t.loadMs;return n>=p?{stage:`systems`,since:p}:{stage:`loading`,progress:(n-t.connectedAt)/t.loadMs,left:p-n,elapsed:n-t.connectedAt}}if(t.analyzeAt!=null){let p=t.analyzeAt+t.analyzeMs;return n>=p?{stage:`match`,since:p}:{stage:`analyze`,progress:(n-t.analyzeAt)/t.analyzeMs,left:p-n}}return t.target?{stage:`target`}:t.scanAt!=null&&n<t.scanAt+t.scanMs?{stage:`scan`,progress:(n-t.scanAt)/t.scanMs}:{stage:`target`}}let $e=t=>[`loading`,`systems`,`access`,`command`,`transmit`].includes(t);function qe(t){return P(n=>{let i=l({id:`S`+n.seq+++`-`+Math.random().toString(36).slice(2,6),createdAt:x()},t);return n.sessions.push(i),Ue(n),i})}function Ie(t,n){return P(i=>{let o=i.sessions.find(p=>p.id===t);return o&&n(o,i),o})}let Je={load:[5e3,1e4],access:[5e3,1e4],transmit:[5e3,15e3]},He=(t,n)=>Math.round(N(Je[t][0],Je[t][1],n)/W());function Ue(t){let n=x(),i=n-10*6e4;t.sessions=t.sessions.filter(o=>{let p=Ee(o,n,t);return![`executed`,`terminated`,`closed`].includes(p.stage)||(p.at??n)>i||tt(o,t,n)}),t.misses=t.misses.filter(o=>o.at>i),t.jams=t.jams.filter(o=>o.at>i)}let _e=15e4;function et(t,n,i){let o=Ee(t,i,n);if(o.stage!==`executed`)return null;let p=t.command,A=o.at,I=null;if(p.lock){let T=!H(t.target,`hacking`).fitted;I=A+Math.min(p.lockMs,T?_e/(t.timing||1):Infinity)}return m(l({id:t.id,ship:t.target,from:t.from,by:t.officer,at:A},p),{expiresAt:I})}function tt(t,n,i){let o=et(t,n,i);return!!(o&&o.lock&&o.expiresAt>i)}function at(t,n=x(),i=C()){return i.sessions.filter(o=>o.target===t).map(o=>et(o,i,n)).filter(Boolean).sort((o,p)=>o.at-p.at)}function je(t,n=x(),i=C()){return at(t,n,i).filter(o=>o.lock).map(o=>{let p=i.recoveries.find(T=>T.lockId===o.id&&T.doneAt!=null&&T.doneAt<=n),A=i.sessions.find(T=>T.id===o.id),I=Ee(A,n,i);return m(l({},o),{recovered:p?.doneAt??null,expired:o.expiresAt<=n,remaining:Math.max(0,o.expiresAt-n),connection:I.stage,frequency:A.freqId,window:A.window})}).filter(o=>!o.recovered&&!o.expired)}function Nt(t,n,i=x()){let o=je(t,i).filter(p=>p.control===n).sort((p,A)=>A.at-p.at)[0];return o?{value:o.value,remaining:o.remaining,id:o.id,frequency:o.frequency}:null}function Ye(t,n){P(i=>{i.misses.some(o=>o.session===t.id&&o.window===n)||i.misses.push({ship:t.target,window:n,at:se(n),session:t.id,sim:!!t.sim})})}function ht(t,n,i){return P(o=>{let p=x(),A=o.sessions.filter(I=>I.target===t&&I.window===n&&$e(Ee(I,p,o).stage));return o.jams.push({ship:t,window:n,at:p,by:i}),A.length})}function nt(t,n=x(),i=C()){let o=ve(n),p=[];for(let A=o;A>o-10;A--){let I=We(t,A),T=i.sessions.filter(ee=>ee.target===t&&ee.window===A),fe=T.filter(ee=>$e(Ee(ee,n,i).stage)).length,be=i.jams.find(ee=>ee.ship===t&&ee.window===A),le=i.misses.filter(ee=>ee.ship===t&&ee.window===A&&ee.at<=n).length,ne=be?`JAMMED`:A===o?`ACTIVE`:T.length||le?`RETIRED`:`QUIET`;p.push(m(l({},I),{active:fe,connections:T.length,misses:le,status:ne,jammedAt:be?.at??null}))}return p}let bt=(t,n=x())=>C().misses.filter(i=>i.ship===t&&i.at<=n).sort((i,o)=>o.at-i.at)[0]||null;function vt(t,n){return P(i=>{let o=i.recoveries.find(p=>p.lockId===t&&p.doneAt==null);return o?o.by=n:(o={lockId:t,by:n,startedAt:x(),needMs:Math.round(N(3e4,6e4)/W()),progressMs:0,doneAt:null},i.recoveries.push(o)),o})}function yt(t,n,i){P(o=>{let p=o.recoveries.find(A=>A.lockId===t&&A.doneAt==null);p&&(p.progressMs=n,i&&(p.doneAt=x()))})}let rt=t=>C().recoveries.find(n=>n.lockId===t&&n.doneAt==null)||null;function it(t,n={}){return P(i=>{let o=i.sims.filter(A=>A.kind===t).length+1,p=l({id:`SIM-${t===`attacker`?`A`:`D`}${o}-${Math.random().toString(36).slice(2,5)}`,kind:t,owner:v(),createdAt:x()},n);if(p.name=`SIM ${t===`attacker`?`ATTACKER`:`DEFENDER`} ${o}`,t===`attacker`){let A={id:`S`+i.seq+++`-`+p.id,sim:!0,simId:p.id,officer:p.name,from:n.from||`cinder`,target:n.target||`escort`,createdAt:x(),analyzeAt:n.startAt??x(),analyzeMs:Math.round(3e3/(i.timing||1)),timing:i.timing||1,attempt:0,matchFrom:null,plan:n.plan||null};i.sessions.push(A),p.session=A.id}return i.sims.push(p),p})}function wt(){let t=v(),n=x(),o=C().sims.filter(p=>p.owner===t&&!p.done);if(o.length)for(let p of o)(p.kind===`attacker`?xt:St)(p,n)}function xt(t,n){let i=C(),o=i.sessions.find(I=>I.id===t.session);if(!o)return ot(t.id);let p=Ee(o,n,i),A=o.timing||1;if(p.stage===`match`){let I=o.matchFrom??o.analyzeAt+o.analyzeMs,T=ve(I),be=I+(o.plan?.matchMs??N(4e3,2e4,`${o.id}:${o.attempt}`))/A;if(be<se(T)&&n>=be){let le=We(o.target,T);Ie(o.id,ne=>Object.assign(ne,{connectedAt:be,window:T,freqId:le.id,loadMs:He(`load`,`${ne.id}:load`)}))}else be>=se(T)&&n>=se(T)&&(Ye(o,T),Ie(o.id,le=>Object.assign(le,{attempt:le.attempt+1,matchFrom:se(T)})))}else if(p.stage===`systems`)Ie(o.id,I=>Object.assign(I,{system:`Reactor`,accessAt:I.connectedAt+I.loadMs,accessMs:He(`access`,`${I.id}:access`)}));else if(p.stage===`command`){let I=Math.round(N(10,35,`${o.id}:value`));Ie(o.id,T=>Object.assign(T,{command:{system:`Reactor`,component:`Reactor`,slot:`reactor-1`,control:`flow`,controlName:`Fuel flow`,unit:`%`,value:I,lock:!0,lockMs:12e4/A,lockSeconds:120},transmitAt:T.accessAt+T.accessMs+3e3/A,transmitMs:He(`transmit`,`${T.id}:transmit`)}))}else[`executed`,`terminated`,`closed`].includes(p.stage)&&ot(t.id)}function St(t,n){let i=C(),o=i.timing||1;if(t.working){if(n<t.working.at)return;let A=nt(t.ship,n,i).find(I=>I.window===t.working.window);return A&&A.active>0&&A.status!==`JAMMED`&&ht(t.ship,t.working.window,t.name),Ge(t.id,I=>(I.working=null,I.restAt=n+2e3))}if(t.restAt&&n<t.restAt)return;let p=nt(t.ship,n,i).filter(A=>A.active>0&&A.status!==`JAMMED`).sort((A,I)=>I.active-A.active)[0];p&&Ge(t.id,A=>A.working={window:p.window,id:p.id,at:n+N(6e3,15e3)/o})}let Ge=(t,n)=>P(i=>{let o=i.sims.find(p=>p.id===t);o&&n(o)}),ot=t=>Ge(t,n=>n.done=!0);function Ot(t){let n=x();if(t===`three-on-one`)for(let[i,o]of[[0,{matchMs:5e3}],[1,{matchMs:6e3}],[2,{matchMs:7e3}]]){let p=we(ve(n))+i*3e4+500;it(`attacker`,{from:`cinder`,target:`escort`,startAt:Math.max(n,p),plan:o})}else if(t===`shared`){let i=ve(n+3500)===ve(n)&&se(ve(n))-n>16e3?n:se(ve(n))+200;for(let o of[4e3,6500,9e3])it(`attacker`,{from:`cinder`,target:`escort`,startAt:i,plan:{matchMs:o}})}}function kt(t=x()){let n=C();return n.sessions.map(i=>l({id:i.id,officer:i.officer,sim:!!i.sim,from:i.from,target:i.target,frequency:i.freqId||null},Ee(i,t,n))).concat(n.sims.filter(i=>i.kind===`defender`).map(i=>({id:i.id,officer:i.name,sim:!0,from:i.ship,target:i.ship,frequency:i.working?.id||null,stage:i.done?`closed`:i.working?`investigating`:`watching`})))}let st=500,Pe=30,Ne=1e3,Te=t=>de*Math.pow(8766e5,(t-1)/8);function Oe(t,n){let i=Math.max(0,(n-t.launchedAt)*(t.timing||1)/1e3),o=t.warp,p,A,I;if(!o?.enabled||i<Pe)p=st*i,A=`FLYING`,I=st;else{let Re=Te(o.factor),dt=Math.min(i-Pe,o.distanceKm/Re);p=st*Pe+Re*dt,A=i-Pe<o.distanceKm/Re?`AT WARP`:`HOLDING`,I=A===`AT WARP`?Re:0}let T=t.draws.sensors+t.draws.transmitter*(1e3/t.intervalMs),fe=o?.enabled?Math.max(0,Math.min(i-Pe,o.distanceKm/Te(o.factor))):0,be=T*i+t.draws.warp*fe,le=Math.max(0,t.battery-be),ne=t.selfDestructS&&i>=t.selfDestructS,ee=le<=0,De=ne?`DESTROYED`:ee?`SPENT`:A,ie=$(p,t.bearing);return{e:i,km:p,bearing:t.bearing,x:ie.x,y:ie.y,phase:A,status:De,speed:I,battery:le,draw:T+(A===`AT WARP`?t.draws.warp:0),alive:!ne&&!ee}}function Ke(t){let n=H(t,`telemetry`);return{online:n.online,fitted:n.fitted,range:n.range,reason:n.reason}}let Et=(t,n)=>(t.lost||[]).some(([i,o])=>n>=i&&(o==null||n<o));function Wt(t,n){return t.launchedAt+n*t.intervalMs}function lt(t,n){let i=Wt(t,n),o=Oe(t,i),p=t.medium===`RF`?o.km/de*1e3/(t.timing||1):0;return{sent:i,arrives:i+p,delay:p,flight:o}}function At(t,n,i){let o=lt(t,n);return o.flight.alive&&i.online&&o.flight.km<=i.range&&!Et(t,o.sent)?o:null}function Mt(t,n=x(),i=60){let o=Ke(t.ship),p=Math.floor((n-t.launchedAt)/t.intervalMs);if(p<0)return{latest:null,history:[],rx:o};let A=0,I=p;if(lt(t,0).arrives>n)return{latest:null,history:[],rx:o,pending:!0};for(;A<I;){let fe=Math.ceil((A+I)/2);lt(t,fe).arrives<=n?A=fe:I=fe-1}let T=[];for(let fe=A,be=0;fe>=0&&T.length<i&&be<4e3;fe--,be++){let le=At(t,fe,o);le&&T.push(m(l({k:fe},le),{readings:Bt(t,fe,le)}))}return{latest:T[0]||null,history:T,rx:o,newestArrived:A}}let $t=[m(l({name:`Earth`,kind:`Planet`},$(36e3,214)),{radius:6371,atmosphere:!0}),m(l({name:`Moon`,kind:`Moon`},$(372e3,188)),{radius:1737}),m(l({name:`Earth Orbital Station`,kind:`Station`},$(1800,206)),{radius:1}),m(l({name:`TNS Cooper`,kind:`Ship · TSC`},$(0,0)),{radius:.2}),m(l({name:`Cinder Vale`,kind:`Ship · Red Meridian`},$(42e3,35)),{radius:.2,warp:!0}),m(l({name:`TCS Merlin`,kind:`Ship · Atlas`},$(68e3,302)),{radius:.3})];function Bt(t,n,i){let o=i.flight,p=Math.floor(i.sent/Ne)*Ne,A=i.sent-p,I=p/1e3,T=(ne,ee=0)=>Math.sin(I/ne*Math.PI*2+ee+j(t.id)*6),fe=$t.map(ne=>m(l({},ne),{km:Math.hypot(ne.x-o.x,ne.y-o.y)-(ne.radius||0)})).sort((ne,ee)=>ne.km-ee.km),be=fe.find(ne=>ne.name===`Earth`),le={sampleAge:A};for(let ne of t.sensors)if(ne===`Scan`&&(le.Scan=fe.filter(ee=>ee.km<=2e6).map(ee=>({name:ee.name,kind:ee.kind,km:Math.max(0,ee.km),bearing:(Math.atan2(ee.x-o.x,ee.y-o.y)*180/Math.PI+360)%360}))),ne===`Radiation`&&(le.Radiation={dose:+(.42+.06*T(23)+(be.km<6e4?.9:0)).toFixed(3),bands:{Gamma:+(12+3*T(17)).toFixed(1),"X-ray":+(31+6*T(29,1)).toFixed(1),UV:+(48+9*T(41,2)).toFixed(1)}}),ne===`Weather`&&(le.Weather=be.km<5e4?{pressure:+(101.2+.4*T(31)).toFixed(1),temperature:+(14.6+1.8*T(47,1)).toFixed(1),wind:Math.round(22+9*T(13,2)),cloud:Math.round(62+12*T(59)),storms:Math.max(0,Math.round(2+2*T(71,3)))}:null),ne===`Molecular`&&(le.Molecular=be.km<5e4?[[`N₂`,780840],[`O₂`,209460],[`Ar`,9340],[`CO₂`,Math.round(421+4*T(19))],[`H₂O`,Math.round(4100+900*T(37))]]:[[`H₂`,Math.round(840+60*T(17))],[`He`,Math.round(140+15*T(23))],[`H₂O`,Math.round(6+2*T(29))],[`CO`,Math.round(2+T(31))]]),ne===`Bio`&&(le.Bio=be.km<5e4?[{cls:`Humanoid`,count:`8.1 billion`,confidence:99},{cls:`Animal`,count:`Abundant`,confidence:97},{cls:`Plant`,count:`Abundant`,confidence:98}]:[]),ne===`Atomic particle`&&(le[`Atomic particle`]=[[`H`,+(73.9+.8*T(43)).toFixed(1)],[`He`,+(24+.6*T(37,1)).toFixed(1)],[`O`,+(1.04+.05*T(31)).toFixed(2)],[`C`,+(.46+.03*T(29)).toFixed(2)],[`Fe`,+(.16+.02*T(23)).toFixed(2)]]),ne===`Subatomic particle`){let ee=fe.filter(De=>De.warp&&De.km<15e4);le[`Subatomic particle`]={flux:Math.round(3200+400*T(11)+(ee.length?2600:0)),signatures:ee.map(De=>`Warp signature \xB7 ${De.name} \xB7 ${Math.round(De.km).toLocaleString()} km`)}}return le}function Ve(t){return c(n=>{let i=l({id:`PRB-`+String(n.next++).padStart(2,`0`),ship:t.ship||`escort`,launchedAt:x(),timing:W(),bearing:Math.round(N(0,360)),lost:[]},t);return n.probes.push(i),i})}function Ft(t,n){c(i=>{let o=i.probes.find(A=>A.id===t);if(!o)return;let p=(o.lost||[]).find(A=>A[1]==null);n&&!p&&(o.lost||=[]).push([x(),null]),!n&&p&&(p[1]=x())})}return{WINDOW_MS:3e4,LIGHT_KMS:de,LY_KM:R,FREQ_BAND:ae,AMP_BAND:_,ORGS:pe,SHIPS:B,SYSTEMS:V,CAPABILITIES:oe,TYPES:te,KEYS:f,STAGES:ft,LOCK_CAP_MS:_e,now:x,advance:d,timing:W,draw:N,drawMs:He,seeded:j,officer:v,aboard:O,crew:u,between:M,onChange:U,reset:y,power:ce,ew:C,fitOf:L,orgOf:K,status:H,setFit:ke,updateEw:P,updatePower:r,component:q,windowAt:ve,windowStart:we,windowEnd:se,pattern:We,lockSignature:Qe,matches:pt,newSession:qe,patchSession:Ie,stageOf:Ee,isConnected:$e,recordMiss:Ye,jam:ht,history:nt,latestMiss:bt,commands:at,locks:je,lockOn:Nt,startRecovery:vt,saveRecovery:yt,recoveryOf:rt,addSim:it,driveSims:wt,scenario:Ot,board:kt,probes:t=>b().probes.filter(n=>!t||n.ship===t),launchProbe:Ve,probeFlight:Oe,telemetry:Mt,setProbeLink:Ft,receiver:Ke,warpSpeedKms:Te}})();G.script(`TorpedoAssembly/assembly.js`,{src:`assembly.js?v=20261109`});var Dt=(function(){"use strict";let{$:l$2,say:z,verticalSlider:de,fieldForm:R,numberFormat:f}=Ae,ae=9460730472580.8,_=299792.458,pe=30,$=3,B=2,X=1e7,V=3600,oe=100,te=6e4,q=[100,250,500,1e3,5e3],re=[`Warhead`,`Probe`,`Beacon`],ge=[`Subatomic particle`,`Atomic particle`,`Molecular`,`Bio`,`Weather`,`Radiation`,`Scan`],ye={"Subatomic particle":`Subatomic`,"Atomic particle":`Atomic`},he={M:.001,KM:1,MKM:1e6,BKM:1e9,LY:ae},xe={seconds:1,minutes:60,hours:3600},Se=[1e4,2e4,3e4],E=[{id:`TPD1`,label:`FWD`,design:`Terran Torpedo Launcher Mark I`,arc:30,speedKms:10,lifetimeS:60,full:{Hulls:12,Warhead:8,Probe:3,Beacon:3}},{id:`TPD2`,label:`AFT`,design:`Terran Torpedo Launcher Mark I`,arc:30,speedKms:10,lifetimeS:60,full:{Hulls:6,Warhead:4,Probe:2,Beacon:2}}],U={Hulls:3e4,Warhead:15e3,Probe:15e3,Beacon:15e3},ce={Warhead:`Explosive payload. Energy and kinetic damage scale with the yield; it detonates on impact or within a set distance of the target.`,Probe:`Sensor package with its own transmitter and battery. An optional warp field generator carries it beyond the launch course.`,Beacon:`Unmanned transmitter: a warning buoy that repeats a hazard message, or a silent relay that forwards messages toward a destination.`},b=structuredClone({minPower:10,maxPower:24,availablePower:20,slowMs:3e4,fastMs:1e4,maxWed:30,maxWkd:150,rtlMax:6,minWarpDraw:20,maxWarpDraw:40,sscDraw:1,rfDraw:.1,sensorDraw:{"Subatomic particle":1,"Atomic particle":1,Molecular:1,Bio:.5,Weather:.5,Radiation:.1,Scan:1}}),Z=()=>({type:`Warhead`,warhead:{yield:50,trigger:`Impact`,proximity:25},probe:{sensors:[],frequency:0,medium:`SSC`,battery:1e4,telemetryIntervalMs:1e3,scanRangeKm:X,warpEnabled:!1,warpFactor:1,warpDistanceLy:1,warpDistanceUnit:`LY`,warpAfterSeconds:pe,selfDestructEnabled:!1,selfDestructSeconds:3600,selfDestructUnit:`seconds`},beacon:{kind:`Warning`,medium:`SSC`,message:``,receiveFrequency:0,receiveMedium:`SSC`,sendFrequency:0,sendMedium:`SSC`,x:0,y:0,battery:1e4}}),P=Object.fromEntries(E.map(e=>[e.id,{stock:l({},e.full),ready:[],pending:null,progress:0,config:Z()}])),r=E[0].id,{stock:c,ready:y,pending:k,progress:x,config:d}=P[r],W=1,D=`gallery`,j=(e=r)=>E.find(a=>a.id===e),N=(e=r)=>j(e).full;function v(){Object.assign(P[r],{stock:c,ready:y,pending:k,progress:x,config:d})}function O(){({stock:c,ready:y,pending:k,progress:x,config:d}=P[r])}let g=!1,u=!1,M=r,L={Hulls:0,Warhead:0,Probe:0,Beacon:0},K=e=>typeof e==`number`&&Number.isFinite(e)&&e>=0,S=(e,a=1)=>e.toLocaleString(void 0,{minimumFractionDigits:a,maximumFractionDigits:a}),H=e=>e.toLowerCase();function me(){let{minPower:e,maxPower:a,availablePower:s}=b;return a===e?1:Math.min(1,(s-e)/(a-e))}function ke(){let{minPower:e,maxPower:a,availablePower:s,slowMs:m,fastMs:w}=b;return![e,a,s,m,w].every(K)||e<=0||a<e||w<=0||m<w||s<e?null:m+(w-m)*me()}let ve=()=>Math.max(0,Math.min(b.availablePower||0,b.maxPower||0))/2,we=e=>e===`SSC`?b.sscDraw:b.rfDraw,se=e=>1e3/(e.telemetryIntervalMs||1e3),We=e=>we(e.medium)*se(e),Qe=e=>{let a=se(e);return`${f(+a.toPrecision(3))} transmission${a===1?``:`s`}/s`},pt=e=>e.sensors.reduce((a,s)=>a+b.sensorDraw[s],0),ft=e=>e.warpEnabled?b.minWarpDraw+(b.maxWarpDraw-b.minWarpDraw)*(e.warpFactor-1)/5:0,gt=e=>_*Math.pow(8766e5,(e-1)/8),Ee=e=>we(e.kind===`Warning`?e.medium:e.sendMedium),$e=e=>e.sensorPowerDraw!==void 0?{sensors:e.sensorPowerDraw,transmitter:e.transmitterPowerDraw,warp:e.warpPowerDraw}:{sensors:pt(e),transmitter:We(e),warp:ft(e)};function qe(e,a){return!K(e)||!K(a)?NaN:a===0?Infinity:Math.floor(e/a)}let Ie=e=>e.warpDelaySeconds??e.warpAfterSeconds??pe;function Je(e){let a=$e(e),s=a.sensors+a.transmitter,m=a.warp,w=Ie(e);if(!e.warpEnabled)return qe(e.battery,s);if(!K(s)||!K(m)||!(e.warpDistanceLy>0))return NaN;if(s>0&&e.battery<=s*w)return qe(e.battery,s);let Q=e.battery-s*w,Y=e.warpDistanceLy*ae/gt(e.warpFactor),ue=s+m;return ue>0&&Q<=Y*ue?Math.floor(w+Q/ue):s===0?Infinity:Math.floor(w+Y+(Q-Y*ue)/s)}function He(e){let a=$e(e),s=a.sensors+a.transmitter,m=Ie(e),w=Math.max(0,e.battery-s*m),Q=s+a.warp;return w===0?0:Q===0?Infinity:w/Q*gt(e.warpFactor)}function Ue(e){if(Number.isNaN(e))return`Unavailable`;if(e===Infinity)return`Unlimited`;let a=[[Math.floor(e/86400),`d`],[Math.floor(e%86400/3600),`h`],[Math.floor(e%3600/60),`min`],[e%60,`s`]],s=a.findIndex(([m])=>m>0);return s<0?`0 s`:a.slice(s).map(([m,w])=>`${m} ${w}`).join(` `)}let _e=(e,a)=>e===Infinity?`Unlimited`:new Intl.NumberFormat(void 0,{maximumSignificantDigits:6}).format(e/he[a])+` `+a,et=e=>+(e.warpDistanceLy*ae/he[e.warpDistanceUnit]).toPrecision(12),tt=e=>+(e.selfDestructSeconds/xe[e.selfDestructUnit]).toPrecision(12),at={seconds:`s`,minutes:`min`,hours:`h`},je=e=>e>=3600?S(e/3600,2)+` h`:e>=60?S(e/60,1)+` min`:f(+e.toFixed(1))+` s`;function Nt(){if(d.type===`Warhead`){let e=d.warhead;if(!(K(e.yield)&&e.yield<=100))return`Set a yield from 0 to 100%.`;if(!K(b.maxWed)||!K(b.maxWkd))return`The warhead damage maxima are not set.`;if(e.trigger===`Proximity`&&!(e.proximity>0))return`Set a detonation proximity above 0 m.`}else if(d.type===`Probe`){let e=d.probe;if(e.sensors.length>$)return`A probe carries at most three sensors.`;if(!e.sensors.every(a=>K(b.sensorDraw[a])))return`A sensor has no power draw set.`;if(!(K(we(e.medium))&&we(e.medium)<=B))return`The probe transmitter would draw more than 2 PU per second.`;if(!K(e.frequency))return`Set the probe transmitter frequency.`;if(!(e.telemetryIntervalMs>=oe&&e.telemetryIntervalMs<=te))return`Set a telemetry transmission interval from 100 to 60,000 ms.`;if(!(e.scanRangeKm>0&&e.scanRangeKm<=X))return`Set a probe scan range up to 10,000,000 km.`;if(!Se.includes(e.battery))return`Choose a probe battery.`;if(e.selfDestructEnabled&&!(e.selfDestructSeconds>0))return`Set a self-destruct time above zero.`;if(e.warpEnabled){if(!(K(b.minWarpDraw)&&K(b.maxWarpDraw)&&b.maxWarpDraw>=b.minWarpDraw))return`The probe warp power draws are not set.`;if(!(e.warpFactor>=1&&e.warpFactor<=6))return`Set a warp factor from 1 to 6.`;if(!(e.warpDistanceLy>0))return`Set a warp travel distance above zero.`;if(!(e.warpAfterSeconds>=0&&e.warpAfterSeconds<=V))return`Set the warp to engage within an hour of launch.`}}else{let e=d.beacon;if(!(K(Ee(e))&&Ee(e)<=B))return`The beacon would draw more than 2 PU per second.`;if(!Se.includes(e.battery))return`Choose a beacon battery.`;if(e.kind===`Warning`&&!e.message.trim())return`Write the warning message.`;if(e.kind===`Comms`&&!(K(e.receiveFrequency)&&K(e.sendFrequency)))return`Set the receive and send frequencies.`;if(e.kind===`Comms`&&!(Number.isFinite(e.x)&&Number.isFinite(e.y)))return`Set the relay destination.`}return null}function Ye(){return k?`Assembling #${k.id}. One assembly at a time; its ready slot is reserved.`:y.length>=b.rtlMax?`Ready rack full. A launcher must take a torpedo before another can be assembled.`:ke()===null?b.availablePower<b.minPower?`Assembly bay offline: available power is below the bay minimum.`:`Assembly bay offline: check the bay power settings.`:c.Hulls<=0?`No torpedo hulls in the magazine.`:c[d.type]<=0?`No ${H(d.type)} heads in the magazine.`:Nt()}function ht(){let e=W++,a=d.type,s={id:e,type:a,launcher:r,yield:null,wed:0,wkd:0,trigger:null,proximity:null};if(a===`Warhead`){let m$1=d.warhead;return m(l({},s),{yield:m$1.yield,wed:b.maxWed*m$1.yield/100,wkd:b.maxWkd*m$1.yield/100,trigger:m$1.trigger,proximity:m$1.trigger===`Proximity`?m$1.proximity:null})}if(a===`Probe`){let m$2=d.probe;return m(l({},s),{probe:m(l({},m$2),{sensors:[...m$2.sensors],sensorPowerDraw:pt(m$2),transmitterPowerDraw:We(m$2),warpPowerDraw:ft(m$2),warpDelaySeconds:m$2.warpAfterSeconds})})}return m(l({},s),{beacon:m(l({},d.beacon),{message:d.beacon.message.trim(),powerDraw:Ee(d.beacon)})})}function nt(){let e=Ye();if(e)return z(e),!1;let a=ht();return c.Hulls--,c[a.type]--,k=a,x=0,z(`Assembling #${a.id}: ${H(a.type)} head into a hull.`),!0}function bt(e){let a=ke();if(a!==null){v();for(let[s,m]of Object.entries(P))m.pending&&(m.progress=Math.min(100,m.progress+e/a*100),!(m.progress<100)&&(m.ready.push(m.pending),z(`Torpedo #${m.pending.id} (${H(m.pending.type)}) ready for launch${s===r?``:` in `+j(s).label}.`),m.pending=null,m.progress=0));O()}}let vt=(e=r)=>Object.entries(N(e)).every(([a,s])=>P[e].stock[a]>=s);function yt(){return g?vt()?`The magazine is full.`:null:`Refill needs the ship docked at a station with the umbilical attached.`}function rt(e){u=!1;for(let a of Object.keys(L))L[a]=0;e&&z(e)}function it(){if(u)return rt(`Refill halted.`);let e=yt();if(e)return z(e);u=!0,M=r,z(`Refilling from the station: a hull every 30 seconds and each kind of head every 15 seconds.`)}function wt(e){if(!u)return;let a=P[M].stock,s=N(M);for(let[m,w]of Object.entries(U)){for(a[m]<s[m]&&(L[m]+=e);L[m]>=w&&a[m]<s[m];)a[m]++,L[m]-=w;a[m]>=s[m]&&(L[m]=0)}vt(M)&&rt(`Refill complete: the magazine is full.`)}function xt(e,a={}){if(e===`Warhead`)return`<g class="head warhead-head">
        <path d="M0 130V78C0 42 20 12 50-16C80 12 100 42 100 78V130Z" fill="url(#warheadShell)"/>
        <rect x="0" y="100" width="100" height="16" fill="url(#hazard)" opacity=".9"/>
        <path d="M0 100H100M0 116H100" class="edge"/>
        <path d="M2 78H98" class="arm-ring" style="opacity:${(a.yield===void 0?.6:.15+.85*a.yield/100).toFixed(2)}"/>
        <path d="M28 40C34 22 41 8 50-6" class="sheen"/>
        <circle cx="50" cy="-10" r="4" class="tip"/>
      </g>`;if(e===`Probe`){let m=a.sensors??3,w=(Q,Y,ue)=>`<circle cx="${Q}" cy="${Y}" r="9" class="lens${ue<m?` on`:``}"/>`;return`<g class="head probe-head">
        <path d="M30 26 12-12M70 26 88-12" class="antenna"/><circle cx="12" cy="-14" r="3.5" class="antenna-tip"/><circle cx="88" cy="-14" r="3.5" class="antenna-tip"/>
        <path d="M0 130V66A50 50 0 0 1 100 66V130Z" fill="url(#probeShell)"/>
        ${w(24,76,0)}${w(50,64,1)}${w(76,76,2)}
        <rect x="0" y="102" width="100" height="10" class="band"/>
        <path d="M30 34C38 24 44 20 50 18" class="sheen"/>
      </g>`}let s=a.kind===`Comms`?`#7ff0b4`:`#ffb648`;return`<g class="head beacon-head" style="color:${s}">
      <path d="M50 18V-10" class="antenna"/><circle cx="50" cy="-13" r="4" class="antenna-tip"/>
      <circle cx="50" cy="34" r="34" fill="url(#lampGlow)" class="lamp-glow" style="color:${s}"/>
      <path d="M24 42A26 26 0 0 1 76 42Z" class="lamp" style="fill:${s}"/>
      <path d="M0 130V54Q0 42 12 42H88Q100 42 100 54V130Z" fill="url(#beaconShell)"/>
      <path d="M0 70H100M0 82H100" class="edge"/>
      <path d="M22 96V118M34 96V118M46 96V118M58 96V118M70 96V118M82 96V118" class="grille"/>
    </g>`}let St=`<g class="hull-art">
    <path d="M6 192-34 250V272L6 252Z" fill="url(#finMetal)" class="fin"/>
    <path d="M94 192 134 250V272L94 252Z" fill="url(#finMetal)" class="fin"/>
    <rect x="4" y="10" width="92" height="240" rx="4" fill="url(#hullMetal)"/>
    <path d="M4 248H96L80 284H20Z" fill="url(#hullMetal)" opacity=".8"/>
    <rect x="45" y="196" width="10" height="84" rx="2" fill="url(#finMetal)" class="fin"/>
    <ellipse cx="50" cy="290" rx="24" ry="9" fill="url(#nozzleGlow)" class="nozzle"/>
    <path d="M4 92H96M4 172H96" class="seam"/>
    <rect x="14" y="108" width="12" height="48" rx="2" class="stripe"/>
    <text x="64" y="132" class="hull-mark" transform="rotate(-90 64 132)" text-anchor="middle">XMPS \xB7 MK IV</text>
    <rect x="0" y="0" width="100" height="14" rx="3" class="collar"/>
    <circle cx="22" cy="7" r="2.6" class="contact"/><circle cx="50" cy="7" r="2.6" class="contact"/><circle cx="78" cy="7" r="2.6" class="contact"/>
  </g>`,Ge=(e,a)=>`${xt(e,a)}<g transform="translate(0 130)">${St}</g>`,ot=e=>`<svg viewBox="0 0 132 36" class="mini mini-${H(e)}" aria-hidden="true"><path d="M14 18 4 6H12L26 14ZM14 18 4 30H12L26 22Z" class="mini-fin"/><rect x="10" y="10" width="78" height="16" rx="3" class="mini-hull"/><path d="M88 10H104C116 10 124 14 128 18C124 22 116 26 104 26H88Z" class="mini-head"/><path d="M88 10V26" class="mini-joint"/></svg>`,Ot=e=>e.type===`Warhead`?{yield:e.yield}:e.type===`Probe`?{sensors:e.probe.sensors.length}:{kind:e.beacon.kind};l$2(`hullArt`).innerHTML=St,l$2(`heads`).replaceChildren(...re.map(e=>{let a=Object.assign(h.createElement(`button`),{type:`button`,className:`head-slide`});return a.dataset.type=e,a.setAttribute(`aria-label`,e),a.innerHTML=`<svg viewBox="-10 -24 120 154" aria-hidden="true">${xt(e)}</svg>`,a.onclick=()=>a.dataset.pos===`0`?Te(`configure`):Pe(e),a})),l$2(`dots`).replaceChildren(...re.map(e=>Object.assign(h.createElement(`i`),{title:e})));let kt={};function st(){let e=re.indexOf(d.type);h.querySelectorAll(`.head-slide`).forEach((a,s)=>{let m=(s-e+4)%3-1,w=kt[a.dataset.type];w!==void 0&&Math.abs(w-m)===2?(a.classList.add(`wrap`),a.dataset.pos=m,a.offsetWidth,a.classList.remove(`wrap`)):a.dataset.pos=m,a.setAttribute(`aria-current`,String(m===0)),a.tabIndex=-1,kt[a.dataset.type]=m}),[...l$2(`dots`).children].forEach((a,s)=>a.classList.toggle(`on`,s===e))}function Pe(e){e!==d.type&&(d.type=e,l$2(`hullArt`).classList.remove(`mated`),l$2(`hullArt`).getBoundingClientRect(),l$2(`hullArt`).classList.add(`mated`),ie())}let Ne=e=>Pe(re[(re.indexOf(d.type)+e+3)%3]);l$2(`prevHead`).onclick=()=>Ne(-1),l$2(`nextHead`).onclick=()=>Ne(1),l$2(`carousel`).addEventListener(`keydown`,e=>{if(e.key===`ArrowLeft`)Ne(-1);else if(e.key===`ArrowRight`)Ne(1);else if(e.key===`Enter`&&e.target===l$2(`carousel`))Te(`configure`);else return;e.preventDefault()}),(function(){let a=l$2(`galleryPage`),s=null,m=!1;a.addEventListener(`pointerdown`,w=>{w.pointerType===`mouse`&&w.button!==0||(s={x:w.clientX,y:w.clientY},m=!1)}),a.addEventListener(`pointermove`,w=>{if(!s||m)return;let Q=w.clientX-s.x,Y=w.clientY-s.y;Math.abs(Q)>48&&Math.abs(Q)>Math.abs(Y)*1.4&&(m=!0,Ne(Q<0?1:-1))});for(let w of[`pointerup`,`pointercancel`])a.addEventListener(w,()=>s=null);a.addEventListener(`click`,w=>{m&&(m=!1,w.stopPropagation(),w.preventDefault())},!0)})();function Te(e){D=e,l$2(`track`).dataset.page=e,l$2(`galleryPage`).inert=e!==`gallery`,l$2(`configPage`).inert=e!==`configure`,ie()}l$2(`configureHead`).onclick=()=>Te(`configure`),l$2(`backToHeads`).onclick=()=>Te(`gallery`),l$2(`configureBtn`).onclick=()=>Te(D===`gallery`?`configure`:`gallery`),h.querySelectorAll(`.dock [data-type]`).forEach(e=>e.onclick=()=>Pe(e.dataset.type));let Oe=e=>e.split(`.`).reduce((a,s)=>a[s],d);function Ke(e,a){let s=e.split(`.`),m=s.pop();s.reduce((w,Q)=>w[Q],d)[m]=a}let Et={"warhead.proximity":{title:`DETONATION PROXIMITY`,unit:`m`,decimals:1,validate:e=>e>0?null:`Enter a distance above 0 m.`,show:e=>f(e)+` m`},"probe.frequency":{title:`PROBE TRANSMITTER FREQUENCY`,decimals:3,show:e=>f(e)},"probe.telemetryIntervalMs":{title:`TELEMETRY TRANSMISSION INTERVAL`,unit:`ms`,decimals:0,validate:e=>Number.isInteger(e)&&e>=oe&&e<=te?null:`Enter a whole number of milliseconds from 100 to 60,000.`,show:e=>f(e)+` ms`},"probe.scanRangeKm":{title:`PROBE SCAN RANGE`,unit:`km`,decimals:0,validate:e=>e>0&&e<=X?null:`Enter a range above 0, up to 10,000,000 km.`,show:e=>f(e)+` km`},"probe.warpAfterSeconds":{title:`ENGAGE WARP AFTER LAUNCH`,unit:`s`,decimals:1,validate:e=>e>=0&&e<=V?null:`Enter 0 to 3,600 seconds.`,show:e=>je(e)},"probe.warpFactor":{title:`PROBE WARP FACTOR`,decimals:1,validate:e=>e>=1&&e<=6?null:`Enter a warp factor from 1 to 6.`,show:e=>`Warp `+S(e)},"probe.warpDistance":{title:`WARP TRAVEL DISTANCE`,decimals:3,unit:()=>d.probe.warpDistanceUnit,read:()=>et(d.probe),write:e=>d.probe.warpDistanceLy=e*he[d.probe.warpDistanceUnit]/ae,validate:e=>e>0?null:`Enter a distance above zero.`,show:()=>f(et(d.probe))+` `+d.probe.warpDistanceUnit},"probe.selfDestruct":{title:`SELF-DESTRUCT AFTER LAUNCH`,decimals:2,unit:()=>d.probe.selfDestructUnit,read:()=>tt(d.probe),write:e=>d.probe.selfDestructSeconds=e*xe[d.probe.selfDestructUnit],validate:e=>e>0?null:`Enter a time above zero.`,show:()=>f(tt(d.probe))+` `+at[d.probe.selfDestructUnit]},"beacon.receiveFrequency":{title:`RECEIVE FREQUENCY`,decimals:3,show:e=>f(e)},"beacon.sendFrequency":{title:`SEND FREQUENCY`,decimals:3,show:e=>f(e)},"beacon.x":{title:`DESTINATION GALACTIC X`,unit:`LY`,decimals:3,signed:!0,show:e=>f(e)+` LY`},"beacon.y":{title:`DESTINATION GALACTIC Y`,unit:`LY`,decimals:3,signed:!0,show:e=>f(e)+` LY`}};function Wt(e){let a=Et[e];Ae.openDialog(`keypadDialog`),Ae.keypad(l$2(`keypadHost`),m(l({},a),{unit:typeof a.unit==`function`?a.unit():a.unit,value:a.read?a.read():Oe(e),validate:a.validate||(s=>a.signed||s>=0?null:`Enter zero or more.`),onSave(s){a.write?a.write(s):Ke(e,s),l$2(`keypadDialog`).close(),ie()},onCancel:()=>l$2(`keypadDialog`).close()}))}h.querySelectorAll(`[data-num]`).forEach(e=>e.onclick=()=>Wt(e.dataset.num)),h.querySelectorAll(`[data-seg]`).forEach(e=>e.querySelectorAll(`[data-val]`).forEach(a=>a.onclick=()=>{let s=Oe(e.dataset.seg),m=a.dataset.val;Ke(e.dataset.seg,typeof s==`number`?Number(m):m),ie()})),h.querySelectorAll(`[data-check]`).forEach(e=>e.onchange=()=>{Ke(e.dataset.check,e.checked),ie()}),l$2(`sensorChips`).replaceChildren(...ge.map(e=>{let a=Object.assign(h.createElement(`button`),{type:`button`,title:e});return a.dataset.sensor=e,a.setAttribute(`aria-label`,e+` sensor`),a.innerHTML=`<i aria-hidden="true"></i>${ye[e]||e}`,a.onclick=()=>{let s=d.probe,m=s.sensors.includes(e);if(!m&&s.sensors.length>=$)return z(`A probe carries at most three sensors. Remove one first.`);s.sensors=m?s.sensors.filter(w=>w!==e):[...s.sensors,e],ie()},a})),l$2(`intervalChips`).replaceChildren(...q.map(e=>{let a=Object.assign(h.createElement(`button`),{type:`button`,textContent:f(e)});return a.dataset.ms=e,a.setAttribute(`aria-label`,`${e} milliseconds`),a.onclick=()=>{d.probe.telemetryIntervalMs=e,ie()},a}));let lt={"warhead.proximityTrigger":()=>d.warhead.trigger===`Proximity`,"probe.warpEnabled":()=>d.probe.warpEnabled,"probe.selfDestructEnabled":()=>d.probe.selfDestructEnabled,"probe.selfDestructOff":()=>!d.probe.selfDestructEnabled,"beacon.warning":()=>d.beacon.kind===`Warning`,"beacon.comms":()=>d.beacon.kind===`Comms`},At=de(l$2(`yieldSlider`),{min:0,max:100,step:1,keyStep:1,value:d.warhead.yield,format:e=>e+`% yield`,onInput:e=>{d.warhead.yield=e,ie()}});At.setTicks([0,25,50,75,100].map(e=>({value:e,label:e+`%`})));let Mt=Ae.searchKeyboard(l$2(`messageInput`),l$2(`messageHint`),{upper:!0,status:()=>`${l$2(`messageInput`).value.length} / 240 CHARACTERS`,onDone:()=>{d.beacon.message=l$2(`messageInput`).value.trim(),l$2(`messageDialog`).close(),ie()}});l$2(`messageField`).onclick=()=>{l$2(`messageInput`).value=d.beacon.message,Mt.reset(),Ae.openDialog(`messageDialog`),Mt.show(),l$2(`messageInput`).focus({preventScroll:!0})},l$2(`messageDialog`).addEventListener(`close`,()=>{d.beacon.message=l$2(`messageInput`).value.trim(),ie()});function $t(e){if(e.type===`Warhead`)return[`${e.yield}% YIELD \xB7 ${e.trigger===`Proximity`?`PROXIMITY `+f(e.proximity)+` m`:`IMPACT`}`,`WED ${S(e.wed)} \xB7 WKD ${S(e.wkd)}`];if(e.type===`Probe`){let s=e.probe;return[`${s.sensors.length?s.sensors.map(m=>(ye[m]||m).toUpperCase()).join(` · `):`NO SENSORS`} \xB7 SCAN ${f(s.scanRangeKm)} km`,`${s.medium} \xB7 ${f(s.telemetryIntervalMs)} ms \xB7 ${f(s.battery)} PU${s.warpEnabled?` · WARP `+S(s.warpFactor):``}`]}let a=e.beacon;return a.kind===`Warning`?[`WARNING \xB7 ${a.medium}`,`\u201C${a.message}\u201D`]:[`COMMS RELAY \xB7 ${a.receiveMedium} \u2192 ${a.sendMedium}`,`TO ${f(a.x)}, ${f(a.y)} LY`]}function Bt(e){if(e.type===`Warhead`)return[[`YIELD`,e.yield+`%`],[`DETONATION`,e.trigger===`Proximity`?`Proximity \xB7 ${f(e.proximity)} m`:`Impact`],[`WED · ENERGY DAMAGE`,S(e.wed)],[`WKD · KINETIC DAMAGE`,S(e.wkd)]];if(e.type===`Probe`){let w=e.probe;return[[`SENSORS`,w.sensors.join(`, `)||`None`],[`SCAN RANGE`,f(w.scanRangeKm)+` km`],[`TRANSMITTER`,`${w.medium} \xB7 ${f(w.frequency)}`],[`TELEMETRY INTERVAL`,`${f(w.telemetryIntervalMs)} ms \xB7 ${Qe(w)}`],[`BATTERY`,f(w.battery)+` PU`],[`DRAW`,`${f(w.sensorPowerDraw+w.transmitterPowerDraw)} PU/s${w.warpEnabled?` · warp `+f(w.warpPowerDraw)+` PU/s`:``}`],[`TIME TO EMPTY`,Ue(Je(w))],[`WARP`,w.warpEnabled?`Warp ${S(w.warpFactor)} \xB7 ${_e(w.warpDistanceLy*ae,w.warpDistanceUnit)}, after ${je(w.warpDelaySeconds)} on the current course`:`No warp field generator`],[`SELF-DESTRUCT`,w.selfDestructEnabled?`${f(tt(w))} ${at[w.selfDestructUnit]} after launch`:`Off`]]}let a=e.beacon,s=Ue(qe(a.battery,a.powerDraw)),m=[[`BATTERY`,f(a.battery)+` PU`],[`DRAW`,f(a.powerDraw)+` PU/s`],[`LIFETIME`,s]];return a.kind===`Warning`?[[`TYPE`,`Warning buoy · unicast`],[`MEDIUM`,a.medium],[`MESSAGE`,a.message],...m]:[[`TYPE`,`Comms relay · silent`],[`RECEIVE`,`${a.receiveMedium} \xB7 ${f(a.receiveFrequency)}`],[`SEND`,`${a.sendMedium} \xB7 ${f(a.sendFrequency)}`],[`DESTINATION`,`${f(a.x)}, ${f(a.y)} LY \xB7 30\xB0 cone`],[`REACH`,a.sendMedium===`SSC`?`10 LY · near-instant`:`Unlimited · light speed`],...m]}function Ve(e,a){e.children.length!==a.length&&e.replaceChildren(...a.map(()=>Object.assign(h.createElement(`div`),{innerHTML:`<dt></dt><dd></dd>`}))),a.forEach(([s,m],w)=>{let Q=e.children[w];Q.firstChild.textContent!==s&&(Q.firstChild.textContent=s),Q.lastChild.textContent!==m&&(Q.lastChild.textContent=m)})}function Ft(e){let a=y.find(m=>m.id===e);if(!a)return;l$2(`detailsTitle`).textContent=`TORPEDO #${a.id} \xB7 ${a.type.toUpperCase()}`,l$2(`detailsArt`).innerHTML=Ge(a.type,Ot(a)),Ve(l$2(`detailsRows`),Bt(a));let s=y.indexOf(a)+1;l$2(`detailsNote`).textContent=s===1?`Next in line for the launcher.`:`Number ${s} in line for the launcher.`,Ae.openDialog(`detailsDialog`)}let zt=``;function t(){let e=JSON.stringify([y.map(s=>s.id),k?.id,b.rtlMax]);if(e!==zt){zt=e;let s=y.map(m=>{let w=Object.assign(h.createElement(`button`),{type:`button`,className:`slot ready`});w.dataset.id=m.id,w.dataset.type=m.type;let[Q,Y]=$t(m);w.innerHTML=`${ot(m.type)}<div><b>#${m.id} ${m.type.toUpperCase()}<em>READY</em></b><span></span><span></span></div>`;let ue=w.querySelectorAll(`span`);return ue[0].textContent=Q,ue[1].textContent=Y,w.setAttribute(`aria-label`,`Torpedo ${m.id}, ${m.type}, ready. Show details.`),w.onclick=()=>Ft(m.id),w});if(k){let m=Object.assign(h.createElement(`div`),{className:`slot assembling`});m.dataset.type=k.type,m.innerHTML=`${ot(k.type)}<div><b>#${k.id} ${k.type.toUpperCase()}<em data-progress-value></em></b><span data-progress-note></span><div class="bar"><i data-progress></i></div></div>`,s.push(m)}for(let m=s.length;m<b.rtlMax;m++)s.push(Object.assign(h.createElement(`div`),{className:`slot empty`,textContent:`EMPTY SLOT`}));l$2(`rack`).replaceChildren(...s)}let a=l$2(`rack`).querySelector(`.assembling`);if(a){let s=ke()===null;a.classList.toggle(`paused`,s),a.querySelector(`[data-progress]`).style.width=x+`%`,a.querySelector(`[data-progress-value]`).textContent=Math.floor(x)+`%`,a.querySelector(`[data-progress-note]`).textContent=s?`PAUSED · NOT ENOUGH POWER`:`ASSEMBLING \xB7 ${Math.ceil((100-x)/100*(ke()/1e3))} s LEFT`}l$2(`rackCount`).textContent=`${y.length} / ${b.rtlMax} READY`}let n=(e,a)=>{let s=l$2(e);s.textContent!==a&&(s.textContent=a)};function i(){l$2(`stock`).children.length||l$2(`stock`).replaceChildren(...[[`Hulls`,`TORPEDO HULLS`],[`Warhead`,`WARHEAD HEADS`],[`Probe`,`PROBE HEADS`],[`Beacon`,`BEACON HEADS`]].map(([a,s])=>{let m=Object.assign(h.createElement(`div`),{className:`stock-row`});return m.dataset.key=a,m.innerHTML=`<div class="stock-top"><small>${s}</small><b></b></div><div class="pips"></div>`,m}));for(let a of l$2(`stock`).children){let s=N(),m=u&&M===r,w=a.dataset.key,Q=c[w],Y=Math.max(s[w],Q);a.classList.toggle(`refilling`,m&&Q<s[w]),a.querySelector(`b`).textContent=Q,a.classList.toggle(`out`,Q===0);let ue=a.querySelector(`.pips`);ue.children.length!==Y&&ue.replaceChildren(...Array.from({length:Y},()=>h.createElement(`i`))),[...ue.children].forEach((Me,mt)=>{Me.classList.toggle(`full`,mt<Q);let ea=m&&mt===Q&&Q<s[w];Me.classList.toggle(`loading`,ea),ea&&Me.style.setProperty(`--p`,(L[w]/U[w]*100).toFixed(1)+`%`)})}}function o(){let e=ke(),a=e===null;n(`speedValue`,a?`OFFLINE`:Math.round(me()*100)+`%`),l$2(`speedValue`).classList.toggle(`bad`,a),l$2(`speedBar`).style.width=(a?0:me()*100)+`%`,n(`availablePower`,`${S(b.availablePower)} PU`),n(`assemblyPower`,`${S(ve())} PU`),n(`loadingPower`,`${S(ve())} PU`),n(`cycleTime`,a?`OFFLINE`:`${S(e/1e3)} s`),n(`bayNote`,`${f(b.minPower)}\u2013${f(b.maxPower)} PU`)}function p(){let e=d.type;st(),n(`headName`,e.toUpperCase()),n(`headBlurb`,ce[e]),n(`headStock`,String(c[e])),l$2(`headStock`).classList.toggle(`bad`,c[e]===0),Ve(l$2(`configSummary`),A().slice(0,3))}function A(){if(d.type===`Warhead`){let a=d.warhead;return[[`YIELD`,a.yield+`%`],[`DETONATION`,a.trigger===`Proximity`?`Proximity ${f(a.proximity)} m`:`Impact`],[`WED · WKD`,`${S(b.maxWed*a.yield/100)} \xB7 ${S(b.maxWkd*a.yield/100)}`]]}if(d.type===`Probe`){let a=d.probe,s=$e(a);return[[`SENSORS`,a.sensors.length?`${a.sensors.length} of 3`:`None`],[`TELEMETRY`,`${f(a.telemetryIntervalMs)} ms \xB7 ${Qe(a)}`],[`DRAW`,`${f(s.sensors+s.transmitter)} PU/s`],[`TIME TO EMPTY`,Ue(Je(a))],[`WARP`,a.warpEnabled?`Warp ${S(a.warpFactor)} \xB7 ${f(s.warp)} PU/s \xB7 after ${je(a.warpAfterSeconds)}`:`Off`],[`MAX DISTANCE`,a.warpEnabled?_e(He(a),a.warpDistanceUnit):`—`]]}let e=d.beacon;return[[`TYPE`,e.kind===`Warning`?`Warning buoy`:`Comms relay`],[`DRAW`,`${f(Ee(e))} PU/s \xB7 max 2`],[`LIFETIME`,Ue(qe(e.battery,Ee(e)))]]}function I(){let e=d.type;n(`configTitle`,`CONFIGURE `+e.toUpperCase()),n(`configStock`,`${c[e]} ${e.toUpperCase()} HEADS \xB7 ${c.Hulls} HULLS`),h.querySelectorAll(`[data-form]`).forEach(Y=>Y.hidden=Y.dataset.form!==e);let a=e===`Warhead`?{yield:d.warhead.yield}:e===`Probe`?{sensors:d.probe.sensors.length}:{kind:d.beacon.kind},s=e+JSON.stringify(a);l$2(`previewArt`).dataset.key!==s&&(l$2(`previewArt`).dataset.key=s,l$2(`previewArt`).innerHTML=Ge(e,a)),Ve(l$2(`previewRows`),A()),h.querySelectorAll(`[data-show]`).forEach(Y=>{let ue=Et[Y.dataset.show],Me=ue.read?ue.read():Oe(Y.dataset.show),mt=ue.show(Me);Y.textContent!==mt&&(Y.textContent=mt)}),h.querySelectorAll(`[data-seg]`).forEach(Y=>{let ue=String(Oe(Y.dataset.seg));Y.querySelectorAll(`[data-val]`).forEach(Me=>Me.classList.toggle(`active`,Me.dataset.val===ue))}),h.querySelectorAll(`[data-check]`).forEach(Y=>Y.checked=!!Oe(Y.dataset.check)),h.querySelectorAll(`[data-when]`).forEach(Y=>Y.hidden=!lt[Y.dataset.when]());let m=d.warhead;At.set(m.yield),n(`yieldValue`,m.yield+`%`),n(`wedValue`,S(b.maxWed*m.yield/100)),n(`wkdValue`,S(b.maxWkd*m.yield/100)),n(`wedMax`,`max `+f(b.maxWed)),n(`wkdMax`,`max `+f(b.maxWkd)),n(`triggerNote`,m.trigger===`Proximity`?`Detonates within this distance of the target.`:`Detonates on impact with the target.`);let w=d.probe;n(`sensorCount`,String(w.sensors.length)),l$2(`intervalChips`).querySelectorAll(`button`).forEach(Y=>Y.setAttribute(`aria-pressed`,String(+Y.dataset.ms===w.telemetryIntervalMs))),n(`intervalNote`,`${Qe(w)} \xB7 transmitter ${f(+We(w).toPrecision(3))} PU/s \xB7 ${w.medium===`RF`?`RF: light-speed delay`:`SSC: no delay`}`),l$2(`sensorChips`).querySelectorAll(`button`).forEach(Y=>{let ue=w.sensors.includes(Y.dataset.sensor);Y.setAttribute(`aria-pressed`,String(ue)),Y.classList.toggle(`full`,!ue&&w.sensors.length>=$)});let Q=d.beacon;n(`messageValue`,Q.message||`Tap to write the warning`),l$2(`messageValue`).classList.toggle(`placeholder`,!Q.message),n(`relayNote`,`Silent relay: it never advertises its frequencies, and forwards what it receives toward the destination in a 30\xB0 cone. ${Q.sendMedium===`SSC`?`SSC reaches 10 light years almost at once.`:`RF has unlimited directional range at light speed.`}`)}function T(){let e=Ye(),a=k?ke()===null?`PAUSED`:`ASSEMBLING`:ke()===null?`BAY OFFLINE`:y.length>=b.rtlMax?`RACK FULL`:c.Hulls<=0?`NO HULLS`:`BAY READY`;n(`state`,a),l$2(`stateBox`).dataset.level=a===`BAY OFFLINE`||a===`PAUSED`?`bad`:a===`BAY READY`?`ok`:a===`ASSEMBLING`?`busy`:`warn`;let s,m=`ok`;k?(s=ke()===null?`Assembly of #${k.id} paused: available power is below the bay minimum.`:`Assembling #${k.id} ${H(k.type)} \xB7 ${Math.floor(x)}%. Changes to the configuration apply to the next torpedo.`,m=ke()===null?`bad`:`busy`):e?(s=e,m=ke()===null?`bad`:`warn`):s=D===`gallery`?`Ready to assemble a ${H(d.type)} torpedo: one hull and one ${H(d.type)} head. Configure it, or assemble as set.`:`Ready to assemble. The configuration stays selected for the next torpedo.`,n(`advisory`,s),l$2(`advisory`).dataset.level=m;let w=l$2(`assembleBtn`);w.classList.toggle(`blocked`,!!e),w.classList.toggle(`ready`,!e&&D===`configure`),w.setAttribute(`aria-disabled`,String(!!e)),w.title=e||`Assemble one ${H(d.type)} torpedo`,h.querySelectorAll(`.dock [data-type]`).forEach(Me=>{Me.classList.toggle(`active`,Me.dataset.type===d.type),Me.setAttribute(`aria-pressed`,String(Me.dataset.type===d.type))}),n(`configureLabel`,D===`gallery`?`CONFIGURE`:`HEADS`);let Q=u?null:yt(),Y=l$2(`refillBtn`);Y.classList.toggle(`refilling`,u),Y.classList.toggle(`blocked`,!!Q),Y.setAttribute(`aria-disabled`,String(!!Q)),Y.setAttribute(`aria-pressed`,String(u)),Y.title=u?`Halt the refill`:Q||`Refill the magazine from the station`,n(`refillLabel`,u?`REFILLING`:`REFILL`);let ue=u&&M===r;n(`magazineNote`,`${j().label} \xB7 ${ue?`REFILLING`:g?`DOCKED`:`IN STOCK`}`),l$2(`magazineNote`).classList.toggle(`live`,ue),l$2(`configureBtn`).querySelector(`[data-icon="configure"]`).hidden=D!==`gallery`,l$2(`configureBtn`).querySelector(`[data-icon="heads"]`).hidden=D===`gallery`}let fe=()=>Ce.DemoCombat||null,be=e=>fe()?.critical(e)??[],le=e=>fe()?.text(e)??e;l$2(`launcherSeg`).replaceChildren(...E.map(e=>{let a=Object.assign(h.createElement(`button`),{type:`button`,textContent:e.label,title:`${e.design} \xB7 ${e.id}`});return a.dataset.slot=e.id,a.onclick=()=>ne(e.id),a}));function ne(e){e!==r&&(v(),r=e,O(),z(`${j().label} launcher: its magazine, rack and next round.`),ie())}function ee(){l$2(`launcherSeg`).querySelectorAll(`button`).forEach(a=>{a.classList.toggle(`active`,a.dataset.slot===r),a.setAttribute(`aria-pressed`,String(a.dataset.slot===r))});let e=be(r);n(`launcherCritical`,e.length?`CRITICAL · `+e.map(le).join(`; `):``),l$2(`launcherCritical`).hidden=!e.length}function De(){if(!l$2(`menuDialog`).open||l$2(`demoControls`).hidden||h.querySelector(`#demoControls [data-view="ratings"]`).hidden)return;let e=j(),a=e.speedKms*e.lifetimeS,s=be(r).includes(`range-halved`),m=be(r);Ve(l$2(`ratingsRows`),[[`LAUNCHER`,`${e.design} \xB7 ${e.label}`],[`FIRING ARC`,`\xB1${f(e.arc)}\xB0`],[`READY RACK`,f(b.rtlMax)+` rounds`],[`MAGAZINE`,`${f(e.full.Hulls)} hulls \xB7 ${f(e.full.Warhead)} warheads \xB7 ${f(e.full.Probe)} probes \xB7 ${f(e.full.Beacon)} beacons`],[`TORPEDO SPEED`,`${f(e.speedKms)} km/s`],[`LIFETIME`,f(e.lifetimeS)+` s`],[`WARHEAD RANGE`,s?`${f(a/2)} km (halved from ${f(a)})`:f(a)+` km`],[`CRITICAL`,m.length?m.map(le).join(`; `):`None`],[`WED · WKD AT FULL YIELD`,`${f(b.maxWed)} \xB7 ${f(b.maxWkd)}`],[`TORPEDO BATTERY`,Se.map(f).join(` · `)+` PU, chosen per torpedo`],[`POWER`,`${f(b.minPower)} PU minimum \xB7 ${f(b.maxPower)} PU full speed`]])}function ie(){ee(),i(),o(),p(),I(),t(),T(),Jt(),De()}l$2(`assembleBtn`).onclick=()=>{if(!nt())return ie();D===`configure`&&(l$2(`preview`).classList.add(`sent`),Fe(()=>{Te(`gallery`),l$2(`preview`).classList.remove(`sent`)},450)),ie(),l$2(`rack`).querySelector(`.assembling`)?.classList.add(`arrived`)},l$2(`sensorDrawFields`).replaceChildren(...ge.map(e=>{let a=Object.assign(h.createElement(`div`),{className:`field`});return a.dataset.field=`sensor:`+e,a.innerHTML=`<div><small>${e.toUpperCase()}</small><b data-value></b></div><button type="button" data-edit>SET</button>`,a}));let Re={decimals:0,format:e=>f(e),validate:e=>e>=0&&Number.isInteger(e)?null:`Enter a whole number, zero or more.`},dt=(e,a={})=>l({title:e,unit:`PU`,decimals:1,format:s=>f(s)+` PU`,validate:s=>s>=0?null:`Enter zero or more.`},a),ct=e=>({title:e,unit:`PU/s`,decimals:2,format:a=>f(a)+` PU/s`,validate:a=>a>=0?null:`Enter zero or more.`}),Vt=e=>({title:e,unit:`ms`,decimals:0,format:a=>f(a)+` ms`}),Xt=()=>y.length+(k?1:0),Zt=l({Hulls:m(l({},Re),{title:`TORPEDO HULLS`,value:c.Hulls}),Warhead:m(l({},Re),{title:`WARHEAD HEADS`,value:c.Warhead}),Probe:m(l({},Re),{title:`PROBE HEADS`,value:c.Probe}),Beacon:m(l({},Re),{title:`BEACON HEADS`,value:c.Beacon}),rtlMax:m(l({},Re),{title:`READY CAPACITY`,value:b.rtlMax,validate:e=>Number.isInteger(e)&&e>=Xt()?e>24?`The rack holds at most 24.`:null:`Enter a whole number, at least ${Xt()} (the torpedoes ready or in assembly).`}),availablePower:dt(`AVAILABLE POWER`,{value:b.availablePower}),minPower:dt(`MINIMUM POWER`,{value:b.minPower,validate:e=>e>0&&e<=b.maxPower?null:`Enter more than 0, up to the maximum (${f(b.maxPower)} PU).`}),maxPower:dt(`MAXIMUM POWER`,{value:b.maxPower,validate:e=>e>=b.minPower?null:`Enter at least the minimum (${f(b.minPower)} PU).`}),slowMs:m(l({},Vt(`MINIMUM-SPEED TIME`)),{value:b.slowMs,validate:e=>e>=b.fastMs?null:`Enter at least the full-speed time (${f(b.fastMs)} ms).`}),fastMs:m(l({},Vt(`FULL-SPEED TIME`)),{value:b.fastMs,validate:e=>e>0&&e<=b.slowMs?null:`Enter more than 0, up to the minimum-speed time (${f(b.slowMs)} ms).`}),maxWed:{title:`MAX WED`,decimals:1,value:b.maxWed,format:e=>f(e),validate:e=>e>=0?null:`Enter zero or more.`},maxWkd:{title:`MAX WKD`,decimals:1,value:b.maxWkd,format:e=>f(e),validate:e=>e>=0?null:`Enter zero or more.`},minWarpDraw:m(l({},ct(`PROBE WARP DRAW AT WARP 1`)),{value:b.minWarpDraw,validate:e=>e>=0&&e<=b.maxWarpDraw?null:`Enter zero up to the warp 6 draw (${f(b.maxWarpDraw)} PU/s).`}),maxWarpDraw:m(l({},ct(`PROBE WARP DRAW AT WARP 6`)),{value:b.maxWarpDraw,validate:e=>e>=b.minWarpDraw?null:`Enter at least the warp 1 draw (${f(b.minWarpDraw)} PU/s).`}),sscDraw:m(l({},ct(`SSC TRANSMITTER DRAW`)),{value:b.sscDraw,validate:e=>e>=0&&e<=B?null:`Enter 0 to 2 PU/s.`}),rfDraw:m(l({},ct(`RF TRANSMITTER DRAW`)),{value:b.rfDraw,validate:e=>e>=0&&e<=B?null:`Enter 0 to 2 PU/s.`})},Object.fromEntries(ge.map(e=>[`sensor:`+e,m(l({},ct(e.toUpperCase()+` SENSOR DRAW`)),{value:b.sensorDraw[e]})])));function Qt(e){for(let a of[`Hulls`,`Warhead`,`Probe`,`Beacon`])e[a]=c[a];for(let a of Object.keys(Zt))a.startsWith(`sensor:`)?e[a]=b.sensorDraw[a.slice(7)]:a in b&&(e[a]=b[a])}let Xe=R(l$2(`menuDialog`),Zt,{onChange(e,a){e in c?c[e]=a:e.startsWith(`sensor:`)?b.sensorDraw[e.slice(7)]=a:b[e]=a,ie()}});function qt(e){l$2(`menuMain`).hidden=e!==`main`,l$2(`demoControls`).hidden=e===`main`,l$2(`menuBack`).hidden=e===`main`,h.querySelectorAll(`#demoControls [data-view]`).forEach(a=>a.hidden=a.dataset.view!==e),l$2(`menuTitle`).textContent={main:`MENU`,ratings:`LAUNCHER RATINGS`,magazine:`MAGAZINE AND RACK`,power:`BAY POWER AND DAMAGE`,rates:`POWER DRAW RATES`}[e],Xe.error(``),Xe.closePad()}l$2(`menuBtn`).onclick=()=>{qt(`main`),Ae.openDialog(`menuDialog`)},h.querySelectorAll(`[data-menu]`).forEach(e=>e.onclick=()=>{Qt(Xe.values),Xe.paint(),qt(e.dataset.menu),Jt(),De()}),l$2(`menuBack`).onclick=()=>qt(`main`);function Jt(){l$2(`menuDialog`).open&&(Qt(Xe.values),Xe.paint(),l$2(`takeNext`).disabled=!y.length,l$2(`launchProbe`).disabled=!y.some(e=>e.type===`Probe`),l$2(`dock`).disabled=g,l$2(`undock`).disabled=!g,n(`dockStatus`,g?u?`Docked \xB7 umbilical attached \xB7 refilling ${j(M).label}`:`Docked · umbilical attached`:`Not docked`),n(`magazineTitle`,`MAGAZINE \xB7 ${j().label}`))}l$2(`dock`).onclick=()=>{g=!0,z(`Docked at the station. Umbilical attached: the magazine can be refilled.`),ie()},l$2(`undock`).onclick=()=>{let e=u;rt(),g=!1,z(e?`Umbilical detached and undocked. Refill halted.`:`Umbilical detached. Undocked.`),ie()},l$2(`refillBtn`).onclick=()=>{it(),ie()},l$2(`takeNext`).onclick=()=>{let e=y.shift();e&&z(`Torpedo #${e.id} taken by the launcher.`),ie()},l$2(`launchProbe`).onclick=()=>{let e=y.findIndex(m=>m.type===`Probe`);if(e<0)return z(`No probe in the ready rack. Assemble one first.`);let[a]=y.splice(e,1),s=a.probe;typeof Ze<`u`&&Ze.launchProbe({ship:`escort`,round:a.id,sensors:[...s.sensors],medium:s.medium,frequency:s.frequency,intervalMs:s.telemetryIntervalMs,battery:s.battery,draws:{sensors:s.sensorPowerDraw,transmitter:we(s.medium),warp:s.warpPowerDraw},warp:{enabled:s.warpEnabled,factor:s.warpFactor,distanceKm:s.warpDistanceLy*ae,afterS:s.warpDelaySeconds},scanRangeKm:s.scanRangeKm,launcher:r,selfDestructS:s.selfDestructEnabled?s.selfDestructSeconds:null}),z(`Probe #${a.id} launched: ${f(s.telemetryIntervalMs)} ms telemetry over ${s.medium}. Open Science \u2192 Telemetry.`),ie()},l$2(`resetDemo`).onclick=()=>Ct.reload();let _t=()=>{fe()?.page(E.map(e=>e.id)),fe()?.onChange(()=>ie()),ie()};h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,_t):Fe(_t),Ae.wireDialogs(),l$2(`track`).dataset.page=D,ie();let Ht=Yt.now();return Ut(()=>{let e=Yt.now(),a=u;bt(e-Ht),wt(e-Ht),Ht=e,a?ie():(t(),T())},100),Ae.startClock(),Ae.guardTouch(),{state:()=>(v(),structuredClone({page:D,config:d,settings:b,stock:c,ready:y,pending:k,progress:x,cycleMs:ke(),blocker:Ye(),docked:g,refilling:u,refillElapsed:L,launcher:r,refillTarget:M,launchers:P})),chooseLauncher:ne,advance:e=>{bt(e),wt(e),ie()}}})();G.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Rt=(function(){"use strict";let l=`xmps-demo-habitability`;function z(){try{let B=JSON.parse(Le.getItem(l)||`null`);return B&&typeof B.habitable==`boolean`?B:{habitable:!0}}catch{return{habitable:!0}}}function de(B,X=``){let V=z();if(!(V.habitable===B&&(B||V.cause===X))){try{Le.setItem(l,JSON.stringify({habitable:B,cause:X,at:Tt.now()}))}catch{}_()}}let R=null,f=null;function ae(){let B=h.createElement(`style`);B.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,h.head.append(B),R=h.createElement(`div`),R.className=`non-habitable`,R.id=`nonHabitable`,R.setAttribute(`role`,`alertdialog`),R.setAttribute(`aria-modal`,`true`),R.setAttribute(`aria-labelledby`,`nonHabitableTitle`),R.hidden=!0,R.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,h.body.append(R)}function _(){if(!R)return;let B=z();if(R.hidden=B.habitable,R.querySelector(`#nonHabitableCause`).textContent=B.cause?B.cause.toUpperCase():``,R.querySelectorAll(`button, a`).forEach(X=>X.remove()),f){let X=Object.assign(h.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});X.onclick=f,R.append(X)}else R.append(Object.assign(h.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));B.habitable||h.querySelectorAll(`dialog[open]`).forEach(X=>X.close())}let pe=!1;function $({onRestart:B}={}){f=B||f,R||ae(),pe||(pe=!0,ze(`storage`,X=>{(X.key===l||X.key===null)&&_()})),_()}return h.currentScript?.hasAttribute(`data-watch`)&&(h.body?$():ze(`DOMContentLoaded`,()=>$())),{KEY:l,read:z,report:de,watch:$}})();G.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Lt=(function(){"use strict";let l=typeof Gt<`u`&&Gt||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],z=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,de=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,R=null,f=l[0].key;function ae(){let V=l.flatMap(oe=>oe.consoles.map(te=>te[0]));return Ct.pathname.split(`/`).find(oe=>V.includes(oe))||``}function _(V,oe={},te=``){let q=Object.assign(h.createElement(V),oe);return te&&(q.innerHTML=te),q}function pe(){let V=l.find(q=>q.key===f),oe=ae();R.querySelector(`h2`).textContent=V.name.toUpperCase(),R.querySelectorAll(`.qs-tabs button`).forEach(q=>q.setAttribute(`aria-selected`,String(q.dataset.division===f))),R.querySelector(`.qs-list`).replaceChildren(...V.consoles.map(([q,re,ge])=>{let ye=q===oe?_(`div`,{className:`qs-here`},`<b>${re} <em>YOU ARE HERE</em></b><span>${ge}</span>`):_(`a`,{href:`../${q}/index.html`},`<b>${re}</b><span>${ge}</span>`);return ye.setAttribute(`role`,`listitem`),ye.dataset.console=q,q===oe&&ye.setAttribute(`aria-current`,`page`),ye}))}function $(){R=_(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),R.setAttribute(`aria-labelledby`,`quickSwitchTitle`),R.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${de}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${l.map(V=>`<button type="button" role="tab" data-division="${V.key}">${V.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,R.querySelector(`.mhead button`).addEventListener(`click`,()=>R.close()),R.querySelectorAll(`.qs-tabs button`).forEach(V=>V.addEventListener(`click`,()=>{f=V.dataset.division,pe()})),R.addEventListener(`click`,V=>{V.target===R&&R.close()}),h.body.appendChild(R)}function B(V){f=V,pe(),h.getElementById(`menuDialog`)?.close(),R.open||R.showModal()}function X(){let V=h.getElementById(`menuMain`);if(!V||V.querySelector(`.qs-menu`))return;h.head.appendChild(_(`style`,{textContent:z}));let oe=ae(),te=_(`div`,{className:`qs-menu`});te.setAttribute(`role`,`group`),te.setAttribute(`aria-labelledby`,`quickSwitchHeading`),te.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let q of l){let re=_(`button`,{type:`button`},`<b>${q.name}</b><span>${q.consoles.length} consoles</span>`);re.dataset.division=q.key,re.setAttribute(`aria-haspopup`,`dialog`),q.consoles.some(ge=>ge[0]===oe)&&re.classList.add(`qs-current`),re.addEventListener(`click`,()=>B(q.key)),te.querySelector(`.qs-divisions`).appendChild(re)}V.prepend(te),$()}return h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,X):X(),{divisions:l,open:B}})();G.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Pt=(function(){"use strict";let l=`fullscreenToggle`,z=`fullscreenNotice`,R={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},f=`
#${z} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${z}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,ae=h.documentElement,_=!1,pe=0,$=()=>h.fullscreenElement||h.webkitFullscreenElement||null,B=()=>$()!==null,X=()=>(typeof ae.requestFullscreen==`function`||typeof ae.webkitRequestFullscreen==`function`)&&(h.fullscreenEnabled===!0||h.webkitFullscreenEnabled===!0),V=()=>ae.requestFullscreen?ae.requestFullscreen({navigationUI:`hide`}):ae.webkitRequestFullscreen(),oe=()=>h.exitFullscreen?h.exitFullscreen():h.webkitExitFullscreen?.(),te=(C,b)=>{C&&typeof C.catch==`function`&&C.catch(b)};function q(C,b={},Z=``){let P=Object.assign(h.createElement(C),b);return Z&&(P.innerHTML=Z),P}function re(C,b=`info`){let Z=h.getElementById(z);Z||(Z=q(`div`,{id:z}),h.body.appendChild(Z)),Z.setAttribute(`role`,b===`error`?`alert`:`status`),Z.dataset.kind=b,Z.textContent=C,Z.hidden=!1,jt(pe),pe=Fe(()=>{Z.hidden=!0},7e3)}function ge(){_&&(_=!1,re(R.refused,`error`))}function ye(){let C=h.getElementById(`menuDialog`);C?.open&&C.close()}function he(){if(ye(),!X()){re(R.unsupported,`error`);return}_=!0;try{te(V(),ge)}catch{ge()}}function xe(){ye();try{te(oe(),()=>{})}catch{}}function Se(){let C=h.getElementById(l);if(!C)return;let[b,Z]=B()?R.exit:R.enter;C.querySelector(`b`).textContent=b,C.querySelector(`span`).textContent=Z}function E(){B()&&_&&re(R.on),_=!1,Se()}function U(){let C=h.getElementById(`menuMain`);if(!C||h.getElementById(l))return;h.head.appendChild(q(`style`,{textContent:f}));let b=q(`button`,{type:`button`,id:l},`<b></b><span></span>`);b.addEventListener(`click`,()=>B()?xe():he());let Z=C.querySelector(`:scope > .qs-menu`);Z?Z.after(b):C.prepend(b),Se(),h.addEventListener(`fullscreenchange`,E),h.addEventListener(`webkitfullscreenchange`,E),h.addEventListener(`fullscreenerror`,ge),h.addEventListener(`webkitfullscreenerror`,ge)}return typeof Kt<`u`&&Kt.installed||(h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,U):U()),{isFullscreen:B,supported:X}})();G.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var It=(function(){"use strict";let l=`mps-app-mode`,z=`mpsBackToStations`,R=new URL(`../`,Ct.href),f=new URL(`app/`,R).href,ae=new Set([R.href,new URL(`index.html`,R).href]),_=E=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${E})`).matches;function pe(){return _(`standalone`)||navigator.standalone===!0?!0:_(`fullscreen`)&&!h.fullscreenElement&&!!navigator.serviceWorker?.controller}function $(){try{return Be.getItem(l)===`1`}catch{return!1}}function B(){try{Be.setItem(l,`1`)}catch{}}let X=E=>E.startsWith(R.href);function V(E){if(!E.href||E.id===z)return!1;let U=E.href.split(`#`)[0];return ae.has(U)?(E.href=f,E.removeAttribute(`target`),!0):E.target===`_blank`&&X(E.href)?(E.removeAttribute(`target`),!0):!1}let oe=`
#${z} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${z}:hover, #${z}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${z} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function te(){let E=h.createElement(`a`);return E.id=z,E.href=f,E.setAttribute(`aria-label`,`Back to stations`),E.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,E}function q(E){if(E.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...E.childNodes].some(C=>C.nodeType===Node.TEXT_NODE&&C.textContent.trim()))return!0;let U=getComputedStyle(E);return(C=>C&&C!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(C))(U.backgroundColor)||U.backgroundImage!==`none`||parseFloat(U.borderTopWidth)>0||parseFloat(U.borderLeftWidth)>0}function re(E,U,ce,C){if(E.left<C.left||E.top<C.top||E.right>Ce.innerWidth-C.right||E.bottom>Ce.innerHeight-C.bottom)return!0;let b=[E.left+2,(E.left+E.right)/2,E.right-2],Z=[E.top+2,(E.top+E.bottom)/2,E.bottom-2];for(let P of b)for(let r of Z)for(let c of h.elementsFromPoint(P,r)){if(c===U||U.contains(c)||ce&&c.contains(ce))continue;if(c===h.documentElement||c===h.body)break;let y=c.getBoundingClientRect();if(!(y.width>=Ce.innerWidth*.6||y.height>=Ce.innerHeight*.6)&&q(c))return!0}return!1}function ge(E){let U=[E,...E.querySelectorAll(`*`)].filter(P=>P!==E||P.childElementCount===0).filter(P=>P.matches(`img, svg, canvas`)||[...P.childNodes].some(r=>r.nodeType===Node.TEXT_NODE&&r.textContent.trim())).map(P=>P.getBoundingClientRect()).filter(P=>P.width&&P.height);if(!U.length)return E.getBoundingClientRect();let ce=Math.min(...U.map(P=>P.left)),C=Math.max(...U.map(P=>P.right)),b=Math.min(...U.map(P=>P.top)),Z=Math.max(...U.map(P=>P.bottom));return{left:ce,right:C,top:b,bottom:Z,width:C-ce,height:Z-b}}function ye(){let E=h.createElement(`div`);E.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,h.body.appendChild(E);let U=getComputedStyle(E),ce={top:parseFloat(U.paddingTop)||0,right:parseFloat(U.paddingRight)||0,bottom:parseFloat(U.paddingBottom)||0,left:parseFloat(U.paddingLeft)||0};return E.remove(),ce}function he(E){let U=E.offsetWidth,ce=E.offsetHeight,C=h.querySelector(`.brand`),b=ye(),Z=[];if(C){let r=ge(C),c=Math.max(b.top+8,r.top+(r.height-ce)/2);Z.push({left:r.right+8,top:c},{left:r.left-8-U,top:c})}Z.push({left:b.left+8,top:Ce.innerHeight-b.bottom-ce-8},{left:b.left+8,top:b.top+8});for(let r of Z){let c={left:r.left,top:r.top,right:r.left+U,bottom:r.top+ce};if(E.style.left=`${r.left}px`,E.style.top=`${r.top}px`,!re(c,E,C,b))return r}let P=Z[Z.length-2];return E.style.left=`${P.left}px`,E.style.top=`${P.top}px`,P}function xe(){B(),h.querySelectorAll(`a[href]`).forEach(V),h.addEventListener(`click`,ce=>{let C=ce.target instanceof Element?ce.target.closest(`a[href]`):null;C&&V(C)},!0);let E=h.createElement(`style`);E.textContent=oe,h.head.appendChild(E);let U=te();h.body.appendChild(U),he(U),ze(`load`,()=>he(U)),Fe(()=>he(U),600),ze(`resize`,()=>he(U)),ze(`orientationchange`,()=>Fe(()=>he(U),200))}let Se=pe()||$();return Se&&(h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,xe):xe()),{active:Se,picker:f}})();G.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var ut=(function(){"use strict";let l$3={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},z=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],de=1e4,R=`shipsim.demo.combat`,f={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},ae=()=>({critical:{},places:Object.fromEntries(Object.entries(f).filter(([,g])=>g).map(([g])=>[g,{raised:!0,strength:de}]))}),_=[],pe=z.map(g=>g.key),$=B();function B(){try{let g=JSON.parse(Le.getItem(R)||`null`);if(g&&typeof g==`object`)return{critical:g.critical||{},places:g.places||{}}}catch{}return ae()}function X(){try{Le.setItem(R,JSON.stringify($))}catch{}V()}function V(){for(let g of _)try{g($)}catch(u){console.error(u)}j()}Ce.addEventListener(`storage`,g=>{g.key===R&&($=B(),V())});let oe=g=>l$3[g]??g,te=g=>z.find(u=>u.key===g),q=g=>($.critical[g]||[]).filter(u=>te(g)?.effects.includes(u)),re=(g,u)=>q(g).includes(u),ge=g=>{let u=q(g);return u.length?`CRITICAL: ${u.map(oe).join(`; `)}`:``},ye=g=>g.filter(u=>q(u).length).map(u=>`CRITICAL \xB7 ${te(u).name}: ${q(u).map(oe).join(`; `)}`);function he(g,u){let M=(u||[]).filter(L=>te(g)?.effects.includes(L));M.length?$.critical[g]=M:delete $.critical[g],X()}function xe(g,u){let M=q(g);he(g,M.includes(u)?M.filter(L=>L!==u):[...M,u])}function Se(){$.critical={},X()}function E(g,u=3){let M=$.places[g];return!M||!M.raised&&M.strength>=de?null:{name:g,raised:!!M.raised,strength:M.strength,maxStrength:de,radiusKm:u}}let U=g=>{let u=`${Math.round(g.maxStrength>0?g.strength/g.maxStrength*100:0)}%`;return g.raised&&g.strength>0?`SHIELD UP ${u}`:g.raised?`SHIELD DRAINED`:`SHIELD DOWN ${u}`},ce=g=>{let u=E(g);return!!u&&u.raised&&u.strength>0};function C(g,u,M=de){$.places[g]={raised:!!u,strength:Math.max(0,Math.min(de,M))},X()}function b(g,u=!1){g in f||(f[g]=!!u,u&&!(g in $.places)?($.places[g]={raised:!0,strength:de},X()):j())}function Z(){$=ae(),X()}function P(g){return _.push(g),()=>_.splice(_.indexOf(g),1)}function r(g){pe=g.filter(te),j()}let c=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,y=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,k=null,x=``;function d(g,u={},M=``){let L=Object.assign(h.createElement(g),u);return M&&(L.innerHTML=M),L}function W(g){let u=d(`div`,{className:`dc-comp`+(q(g.key).length?` dc-hit`:``)});u.dataset.component=g.key,u.appendChild(d(`b`,{textContent:g.name.toUpperCase()}));let M=d(`div`,{className:`dc-effects`});for(let L of g.effects){let K=d(`button`,{type:`button`,textContent:oe(L)});K.dataset.effect=L,K.setAttribute(`aria-pressed`,String(re(g.key,L))),K.addEventListener(`click`,()=>xe(g.key,L)),M.appendChild(K)}return u.appendChild(M),u}function D(g){let u=$.places[g]||{raised:!1,strength:de},M=d(`div`,{className:`dc-comp`});M.dataset.place=g,M.appendChild(d(`b`,{textContent:`${g.toUpperCase()} \xB7 ${U(m(l({},u),{maxStrength:de}))}`}));let L=d(`div`,{className:`dc-effects`});for(let[K,S,H]of[[`Raise`,!0,de],[`Drain`,!0,0],[`Lower`,!1,de]]){let me=d(`button`,{type:`button`,textContent:K});me.dataset.shield=K.toLowerCase(),me.setAttribute(`aria-pressed`,String(!!u.raised===S&&u.strength===H)),me.addEventListener(`click`,()=>C(g,S,H)),L.appendChild(me)}return M.appendChild(L),M}function j(){if(!k)return;let g=JSON.stringify([$,pe,Object.keys(f)]);if(g===x)return;x=g;let u=k.querySelector(`.dc-list`),M=z.filter(S=>pe.includes(S.key)),L=z.filter(S=>!pe.includes(S.key)),K=[...new Set([...Object.keys(f),...Object.keys($.places)])];u.replaceChildren(...M.map(W),...L.length?[d(`h3`,{textContent:M.length?`OTHER COMPONENTS`:`COMPONENTS`}),...L.map(W)]:[],d(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...K.map(D))}function N(){j(),h.getElementById(`menuDialog`)?.close(),k.open||k.showModal()}function v(){let g=h.getElementById(`menuMain`);if(!g||g.querySelector(`#openCritical`))return;h.head.appendChild(d(`style`,{textContent:c})),k=d(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),k.setAttribute(`aria-labelledby`,`criticalTitle`),k.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${y}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,k.querySelector(`.mhead button`).addEventListener(`click`,()=>k.close()),k.querySelector(`#criticalClear`).addEventListener(`click`,Se),k.querySelector(`#criticalReset`).addEventListener(`click`,()=>{$.places=ae().places,X()}),k.addEventListener(`click`,L=>{L.target===k&&k.close()}),h.body.appendChild(k);let u=d(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);u.setAttribute(`aria-haspopup`,`dialog`),u.addEventListener(`click`,N);let M=g.querySelector(`.qs-menu`);M?M.after(u):g.prepend(u)}h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,v):v();let O={EFFECTS:l$3,COMPONENTS:z,PLACE_MAX:de,text:oe,component:te,critical:q,has:re,banner:ge,lines:ye,set:he,toggle:xe,clearCritical:Se,placeShield:E,placeShieldText:U,shielded:ce,setPlaceShield:C,registerPlace:b,reset:Z,onChange:P,page:r,open:N};return Ce.DemoCombat=O,O})();return Ce.DemoCombat!==void 0&&(ut=Ce.DemoCombat),{ConsoleUI:[()=>Ae,l=>{Ae=l}],ScienceSim:[()=>Ze,l=>{Ze=l}],TorpedoAssembly:[()=>Dt,l=>{Dt=l}],Habitability:[()=>Rt,l=>{Rt=l}],QuickSwitch:[()=>Lt,l=>{Lt=l}],FullscreenMenu:[()=>Pt,l=>{Pt=l}],AppShell:[()=>It,l=>{It=l}],DemoCombat:[()=>ut,l=>{ut=l}]}}export{Sa as background,Aa as css,wa as folder,Ma as markup,Ea as rootAttributes,Ta as run,Ca as scripts,xa as slug,ka as webgl};