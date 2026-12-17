import{n as m,t as l}from"./main-6MZKFHXQ.js";var mt=`Command`;var pt=`command`;var ut=!1;var gt=!1;var ht={class:`command`};var bt=`/* Shared/console.css */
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

/* Command/styles.css */
/* Command Control. The shared console look is in ../Shared/console.css; this lays it out for a phone held upright
   (iPhone or Android): a top bar, the ship status strip, one tab at a time, and a tab bar at the bottom within the
   safe areas. On a wider screen the console stays phone-sized in the middle. */
:root {
  --shell-w: 30rem;
  --top-h: 3.6rem;
  font-size: clamp(13px, min(4vw, calc(2.15 * var(--mps-vh, 1dvh))), 18px);
}
@supports not (height: 1dvh) { :root { font-size: clamp(13px, min(4vw, calc(2.15 * var(--mps-vh, 1vh))), 18px); } }
html, .mps-console { height: 100%; overscroll-behavior: none; }
.mps-console.command {
  background:
    radial-gradient(ellipse at 50% 30%, rgba(30, 90, 160, 0.2), transparent 65%),
    linear-gradient(rgba(80, 160, 235, 0.05) 1px, transparent 1px) 0 0 / 2.4rem 2.4rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.05) 1px, transparent 1px) 0 0 / 2.4rem 2.4rem,
    var(--bg);
}
.shell {
  height: calc(100 * var(--mps-vh, 1vh)); height: calc(100 * var(--mps-vh, 1dvh)); max-width: var(--shell-w); margin: 0 auto;
  display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto;
  padding: var(--mps-safe-top, 0px) var(--mps-safe-right, 0px) 0 var(--mps-safe-left, 0px);
}
@media (min-width: 34rem) { .shell { border-left: 1px solid var(--edge-soft); border-right: 1px solid var(--edge-soft); background: rgba(2, 8, 18, 0.5); } }

/* \u2500\u2500 Top bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.ctop { position: relative; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.6rem; min-height: var(--top-h); padding: 0.35rem 0.75rem; background: linear-gradient(180deg, rgba(2, 8, 18, 0.92), rgba(2, 8, 18, 0.6)); }
.ctop::after { content: ''; position: absolute; left: 0.75rem; right: 0.75rem; bottom: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--edge) 12%, var(--edge) 88%, transparent); }
.ctop .brand img { width: 2.3rem; height: 2.3rem; }
.ctitle { display: grid; justify-items: center; gap: 0.2rem; min-width: 0; }
.title-pill { max-width: 100%; padding: 0.35rem 1rem; border: 1px solid #63b4ff; border-radius: 0.6rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.8rem rgba(40, 130, 255, 0.5); font-size: 0.8rem; font-weight: 600; letter-spacing: 0.16em; white-space: nowrap; }
.ctop .scan-caption { font-size: 0.6rem; }
.ctop .scan-caption b { font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.ctop #menuBtn { width: max(2.6rem, 44px); min-height: max(2.6rem, 44px); }
.ctop #menuBtn svg { width: 1.6rem; height: 1.6rem; }

/* \u2500\u2500 Status strip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.status-strip {
  position: relative; display: grid; grid-template-columns: auto auto minmax(0, 1fr); gap: 0.4rem 1rem; align-items: center;
  margin: 0.55rem 0.75rem 0; padding: 0.5rem 1.6rem 0.5rem 0.85rem; min-height: 0; text-align: left;
  border-radius: 0.8rem; background: var(--panel); letter-spacing: normal;
}
.status-strip .cell { display: grid; gap: 0.1rem; min-width: 0; }
.status-strip small { font-size: 0.56rem; }
.status-strip b { font-size: 1.05rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.status-strip .worst b { overflow: hidden; text-overflow: ellipsis; font-size: 0.85rem; line-height: 1.3; }
.status-strip[data-level="ok"] { border-color: rgba(79, 224, 141, 0.5); }
.status-strip[data-level="ok"] b { color: var(--green); }
.status-strip[data-level="warn"] { border-color: rgba(255, 182, 72, 0.6); }
.status-strip[data-level="warn"] .cell:not(:nth-child(2)) b { color: var(--amber); }
.status-strip[data-level="bad"] { border-color: rgba(255, 79, 79, 0.7); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.22); }
.status-strip[data-level="bad"] .cell:not(:nth-child(2)) b { color: #ff8f9b; }
.status-strip .cell:nth-child(2) b { color: var(--cyan); }
.source-light { position: absolute; right: 0.7rem; top: 50%; width: 0.5rem; height: 0.5rem; margin-top: -0.25rem; border-radius: 50%; background: var(--dim); }
.source-light[data-level="live"] { background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.source-light[data-level="stand-in"] { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }

/* \u2500\u2500 Tabs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.tabs { min-height: 0; overflow: hidden; }
.tab { height: 100%; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; scrollbar-width: none; display: flex; flex-direction: column; gap: 0.6rem; padding: 0.6rem 0.75rem 0.75rem; }
.tab::-webkit-scrollbar { display: none; }
.tab .panel { flex: none; display: grid; gap: 0.6rem; padding: 0.75rem 0.85rem 0.85rem; border-radius: 0.9rem; }
.thead { gap: 0.6rem; padding-bottom: 0.45rem; }
.thead h2 { font-size: 0.78rem; white-space: nowrap; }
.chip { font-size: 0.6rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.chip[data-level="ok"] { color: var(--green); }
.chip[data-level="warn"] { color: var(--amber); }
.chip[data-level="bad"] { color: #ff8f9b; }
.chip[data-level="busy"] { color: var(--cyan); }
.mnote { margin: 0; font-size: 0.68rem; line-height: 1.45; color: var(--muted); }

/* DOTs: one card each, two by two */
.dot-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.45rem; }
.dot-card { display: grid; gap: 0.3rem; min-width: 0; padding: 0.5rem 0.6rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; background: rgba(9, 28, 52, 0.45); }
.dot-card[data-out="true"] { border-color: rgba(79, 214, 255, 0.55); background: rgba(14, 50, 84, 0.5); }
.dot-card[data-state="stranded"] { border-color: rgba(255, 79, 79, 0.7); }
.drow { display: flex; align-items: center; gap: 0.45rem; min-width: 0; }
.drow b { font-size: 0.68rem; font-weight: 700; letter-spacing: 0.1em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dnum { display: inline-grid; place-items: center; flex: none; width: 1.2rem; height: 1.2rem; border-radius: 0.3rem; font-style: normal; font-size: 0.66rem; font-weight: 700; color: #02101c; background: var(--green); }
.dot-card[data-state="repairing"] .dnum { background: var(--cyan); }
.dot-card[data-state="repairing"] b { color: var(--cyan); }
.dot-card[data-state="beaming"] .dnum { background: #9fd0ff; }
.dot-card[data-state="beaming"] b { color: #9fd0ff; }
.dot-card[data-state="charging"] .dnum { background: var(--amber); }
.dot-card[data-state="charging"] b { color: var(--amber); }
.dot-card[data-state="ready"] b { color: var(--green); }
.dot-card[data-state="stranded"] .dnum { background: var(--red); }
.dot-card[data-state="stranded"] b { color: #ff8f9b; }
.dwhere { font-size: 0.66rem; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.drow.battery .bar { flex: 1; height: 0.3rem; }
.drow.battery small { flex: none; font-size: 0.58rem; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; min-width: 2.1rem; text-align: right; }
.drow.battery .bar i { background: var(--green); box-shadow: none; }
.drow.battery .bar i[data-level="low"] { background: var(--red); }
.dot-card[data-state="charging"] .bar i { background: var(--amber); }

/* Components, as on DOT Bay Control */
.component-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.5rem; }
.component-list li { display: grid; gap: 0.22rem; }
.component-list li[data-level="ok"] .crow.sub { display: none; }
.crow { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; font-size: 0.8rem; }
.crow b { font-size: 0.82rem; font-variant-numeric: tabular-nums; }
.crow.sub { font-size: 0.62rem; color: var(--muted); }
.cname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.component-list .bar { height: 0.32rem; }
.component-list li[data-level="ok"] { opacity: 0.6; }
.component-list li[data-level="ok"] .bar i { background: var(--green); box-shadow: none; }
.component-list li[data-level="warn"] b { color: var(--amber); }
.component-list li[data-level="warn"] .bar i { background: var(--amber); box-shadow: 0 0 0.4rem var(--amber); }
.component-list li[data-level="bad"] b { color: #ff8f9b; }
.component-list li[data-level="bad"] .bar i { background: var(--red); box-shadow: 0 0 0.4rem var(--red); }
.cdots { display: flex; gap: 0.25rem; align-items: center; }
.cdots i { display: inline-grid; place-items: center; width: 1.05rem; height: 1.05rem; border-radius: 0.25rem; font-style: normal; font-size: 0.58rem; font-weight: 700; color: #02101c; background: var(--cyan); }
.cdots i[data-state="charging"], .cdots i[data-state="ready"] { background: var(--amber); }
.cdots i[data-state="beaming"] { background: #9fd0ff; }
.cdots i[data-state="stranded"] { background: var(--red); }
.source-note { margin: 0; text-align: center; font-size: 0.62rem; letter-spacing: 0.05em; color: var(--green); }
.source-note[data-level="stand-in"] { color: var(--amber); }

/* \u2500\u2500 View: the camera stick (drawn like Tactical Officer Control's) and the scanners \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.camera-panel { flex: 1 0 auto !important; grid-template-rows: auto auto minmax(0, 1fr) auto; }
.camera-read { display: grid; grid-template-columns: auto 1fr auto 0.4rem; align-items: center; gap: 0.75rem; }
.camera-read .dial { width: 3.4rem; height: 3.4rem; }
.read { display: grid; gap: 0.1rem; }
.read small { font-size: 0.58rem; }
.read b { font-size: 1.45rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.1; }
.zoom-read { text-align: right; }
.zoom-bar { position: relative; align-self: stretch; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); overflow: hidden; }
.zoom-bar i { position: absolute; left: 0; right: 0; bottom: 0; height: 0; background: var(--cyan); box-shadow: 0 0 0.5rem var(--cyan); transition: height 0.1s; }
.dial-ring { fill: rgba(4, 14, 28, 0.6); stroke: var(--edge); stroke-width: 1; }
.dial-wedge { fill: rgba(255, 182, 72, 0.2); stroke: #ffb648; stroke-width: 1.2; }
.dial-ship { fill: #7cc8ff; stroke: none; }
.camera-stick { position: relative; display: grid; place-items: center; align-self: center; padding: 1.25rem 2.6rem; }
.stick2 { position: relative; width: min(15rem, 58vw, calc(31 * var(--mps-vh, 1dvh))); aspect-ratio: 1; border-radius: 50%; touch-action: none; cursor: grab; outline: none; }
.stick2:focus-visible { box-shadow: 0 0 0 2px var(--cyan); }
.stick2.dragging { cursor: grabbing; }
.stick2 .jring { position: absolute; inset: 0; border-radius: 50%; border: 1px solid var(--edge); background: radial-gradient(circle, rgba(15, 50, 95, 0.55) 0 46%, rgba(4, 14, 28, 0.6) 47% 64%, rgba(30, 90, 160, 0.25) 65% 66%, transparent 67%); box-shadow: inset 0 0 1.2rem rgba(40, 140, 255, 0.25); }
.stick2 .jaxis { position: absolute; inset: 0; pointer-events: none; border-radius: 50%; background: linear-gradient(90deg, transparent 49.6%, rgba(130, 190, 240, 0.35) 49.6% 50.4%, transparent 50.4%), linear-gradient(0deg, transparent 49.6%, rgba(130, 190, 240, 0.35) 49.6% 50.4%, transparent 50.4%); }
.stick2 .jknob { position: absolute; left: 50%; top: 50%; width: 42%; aspect-ratio: 1; border-radius: 50%; transform: translate(calc(-50% + var(--x, 0px)), calc(-50% + var(--y, 0px))); background: radial-gradient(circle at 50% 30%, #6fc3ff, #1a62d6 55%, #0a2e6e); border: 2px solid #4aa8ff; box-shadow: 0 0 1rem rgba(60, 150, 255, 0.6), inset 0 0.3rem 0.6rem rgba(255, 255, 255, 0.25); pointer-events: none; transition: transform 0.12s ease-out; }
.stick2.dragging .jknob { transition: none; }
.stick-hint { position: absolute; font-size: 0.58rem; letter-spacing: 0.14em; color: var(--muted); white-space: nowrap; }
.stick-hint.up { top: 0; left: 50%; transform: translateX(-50%); }
.stick-hint.down { bottom: 0; left: 50%; transform: translateX(-50%); }
.stick-hint.left { left: 0; top: 50%; transform: translateY(-50%); }
.stick-hint.right { right: 0; top: 50%; transform: translateY(-50%); }
.view-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.4rem; }
.view-row button { min-height: max(2.75rem, 44px); padding: 0.3rem 0.2rem; font-size: 0.72rem; letter-spacing: 0.1em; }
.view-row button[aria-pressed="true"], .mode-seg button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); border-color: #63b4ff; box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.45); }
.mode-seg button { min-height: max(2.75rem, 44px); font-size: 0.8rem; letter-spacing: 0.1em; }

/* \u2500\u2500 Range \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.range-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.4rem; }
.range-grid button { min-height: max(2.75rem, 44px); padding: 0.3rem 0.2rem; font-size: 0.74rem; letter-spacing: 0.06em; }
.range-grid button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); border-color: #63b4ff; box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.45); }

/* \u2500\u2500 Labels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.label-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.45rem; }
.toggle { text-align: left; letter-spacing: 0.06em; font-size: 0.8rem; }
.toggle.light { display: flex; align-items: center; gap: 0.6rem; min-height: max(3rem, 44px); padding: 0.4rem 0.75rem; }
.toggle.light i { width: 0.65rem; height: 0.65rem; border-radius: 50%; border: 1px solid var(--muted); flex: none; }
.toggle[aria-pressed="true"] { border-color: var(--cyan); background: rgba(30, 90, 160, 0.45); }
.toggle.light[aria-pressed="true"] i { background: var(--green); border-color: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.label-all button { min-height: max(2.75rem, 44px); }
.label-all { display: grid; grid-template-columns: 1fr 1fr; gap: 0.45rem; }

/* \u2500\u2500 Tab bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.tabbar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; padding: 0.45rem 0.75rem calc(0.45rem + var(--mps-safe-bottom, 0px)); border-top: 1px solid var(--edge-soft); background: linear-gradient(0deg, rgba(2, 8, 18, 0.95), rgba(2, 8, 18, 0.75)); }
.tabbar button { display: grid; justify-items: center; gap: 0.2rem; min-height: max(3.4rem, 48px); padding: 0.35rem 0.2rem; border-color: transparent; background: transparent; font-size: 0.62rem; letter-spacing: 0.14em; color: var(--muted); }
.tabbar .ticon { position: relative; display: grid; place-items: center; width: 2.6rem; height: 1.8rem; border-radius: 0.9rem; }
.tabbar svg { width: 1.35rem; height: 1.35rem; }
.tabbar button[aria-selected="true"] { color: var(--text); }
.tabbar button[aria-selected="true"] .ticon { color: #fff; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.8rem rgba(40, 130, 255, 0.5); }
.badge { position: absolute; top: -0.3rem; right: -0.35rem; min-width: 1.05rem; height: 1.05rem; padding: 0 0.25rem; border-radius: 1rem; display: grid; place-items: center; font-style: normal; font-size: 0.58rem; font-weight: 700; letter-spacing: 0; color: #1d0d00; background: var(--amber); }

/* \u2500\u2500 Toast and dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.toast { top: calc(var(--mps-safe-top, 0px) + var(--top-h) + 0.6rem); max-width: min(26rem, 92vw); font-size: 0.78rem; }
.modal { width: min(26rem, 94vw); }
.msection { display: grid; gap: 0.6rem; }
.msection h3 { margin: 0; font-size: 0.7rem; letter-spacing: 0.14em; color: var(--muted); font-weight: 600; }
.mstatus { margin: 0; font-size: 0.8rem; color: var(--cyan); }
.demo-buttons { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.45rem; }
.demo-buttons button { min-height: max(2.75rem, 44px); padding: 0.3rem 0.35rem; font-size: 0.7rem; letter-spacing: 0.06em; }
.demo-buttons .toggle.light { min-height: max(2.75rem, 44px); }
#demoControls .mnote { margin: 0; font-size: 0.66rem; }

/* \u2500\u2500 Unit activities of the live repair bay (Beta9) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dot-card[data-state="maintaining"] .dnum { background: var(--green); }
.dot-card[data-state="maintaining"] b { color: var(--green); }
.dot-card[data-state="maintaining"] { border-color: rgba(79, 224, 141, 0.45); }
.dot-card[data-state="standing-by"] { border-color: rgba(255, 79, 79, 0.7); }
.dot-card[data-state="standing-by"] .dnum { background: var(--red); }
.dot-card[data-state="standing-by"] b { color: #ff8f9b; }
.cdots i[data-state="maintaining"] { background: var(--green); }
.cdots i[data-state="standing-by"] { background: var(--red); }
.dot-card[data-state="disabled"] { border-color: rgba(255, 79, 79, 0.55); border-style: dashed; opacity: 0.75; }
.dot-card[data-state="disabled"] .dnum { background: var(--red); }
.dot-card[data-state="disabled"] b { color: #ff8f9b; }
.cdots i[data-state="disabled"] { background: var(--red); }

/* \u2500\u2500 Combat (Beta9): hull, hostiles, last hit, critical damage, station drones \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.hull-read { display: flex; align-items: baseline; justify-content: space-between; gap: 0.6rem; }
.hull-read b { font-size: 1.6rem; font-weight: 500; line-height: 1.1; color: var(--cyan); font-variant-numeric: tabular-nums; }
.hull-read small { font-size: 0.62rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.hull-bar { height: 0.45rem; }
.hull-panel[data-level="ok"] .hull-read b { color: var(--green); }
.hull-panel[data-level="ok"] .hull-bar i { background: var(--green); box-shadow: 0 0 0.4rem var(--green); }
.hull-panel[data-level="warn"] { border-color: rgba(255, 182, 72, 0.6); }
.hull-panel[data-level="warn"] .hull-read b { color: var(--amber); }
.hull-panel[data-level="warn"] .hull-bar i { background: var(--amber); box-shadow: 0 0 0.4rem var(--amber); }
.hull-panel[data-level="bad"] { border-color: rgba(255, 79, 79, 0.7); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.22); }
.hull-panel[data-level="bad"] .hull-read b { color: #ff8f9b; }
.hull-panel[data-level="bad"] .hull-bar i { background: var(--red); box-shadow: 0 0 0.4rem var(--red); }
.hull-panel.hit { animation: command-hit 0.9s ease-out; }
@keyframes command-hit { 0% { box-shadow: 0 0 1.6rem rgba(255, 60, 60, 0.85); border-color: #ff4f4f; } 100% { } }
@media (prefers-reduced-motion: reduce) { .hull-panel.hit { animation: none; } }
.hostiles { display: grid; grid-template-columns: auto auto minmax(0, 1fr); align-items: baseline; gap: 0.5rem; padding: 0.35rem 0.55rem; border: 1px solid rgba(255, 79, 79, 0.7); border-radius: 0.5rem; background: rgba(110, 20, 28, 0.4); }
.hostiles[hidden] { display: none; }
.hostiles small { font-size: 0.58rem; color: #ff8f9b; letter-spacing: 0.12em; }
.hostiles b { font-size: 0.9rem; color: #ff8f9b; font-variant-numeric: tabular-nums; }
.hostiles span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.7rem; color: #ffb3bb; text-align: right; }
.last-hit { display: grid; gap: 0.3rem; padding-top: 0.45rem; border-top: 1px solid var(--edge-soft); }
.lhead { display: flex; justify-content: space-between; gap: 0.5rem; }
.lhead small { font-size: 0.58rem; }
.lhead small:last-child { color: var(--muted); font-variant-numeric: tabular-nums; }
.shake { margin: 0; padding: 0.3rem 0.5rem; border: 1px solid rgba(255, 182, 72, 0.6); border-radius: 0.4rem; font-size: 0.66rem; font-weight: 600; letter-spacing: 0.1em; color: var(--amber); text-align: center; }
.shake[hidden] { display: none; }
.hit-rows { margin: 0; display: grid; gap: 0.1rem; }
.hit-rows div { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; padding: 0.12rem 0; }
.hit-rows dt { flex: none; font-size: 0.58rem; letter-spacing: 0.1em; color: var(--muted); }
.hit-rows dd { margin: 0; min-width: 0; text-align: right; font-size: 0.74rem; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
.hit-rows div[data-level="bad"] dd { color: #ff8f9b; }
.hit-rows div[data-level="warn"] dd { color: var(--amber); }
.hit-rows .none { margin: 0; font-size: 0.7rem; color: var(--muted); }
.crits { display: flex; flex-wrap: wrap; gap: 0.25rem; min-width: 0; }
.hit-critical dd { display: flex; justify-content: flex-end; }
.crit { display: inline-block; max-width: 100%; padding: 0.1rem 0.4rem; border: 1px solid rgba(255, 79, 79, 0.7); border-radius: 0.3rem; background: rgba(110, 20, 28, 0.55); font-style: normal; font-size: 0.6rem; font-weight: 600; letter-spacing: 0.04em; line-height: 1.35; color: #ffb3bb; overflow-wrap: anywhere; text-align: left; }
.component-list li[data-critical="true"] .cname { color: #ffb3bb; }
.component-list li[data-critical="true"][data-level="ok"] { opacity: 1; }
/* The station's drones: amber outline, never a control. */
.cdots i.station-chip { width: auto; padding: 0 0.25rem; color: var(--amber); background: transparent; border: 1px solid var(--amber); }
.station-panel { border-color: rgba(255, 182, 72, 0.55); }
.station-panel[hidden] { display: none; }
.station-panel .chip { color: var(--amber); }
.snote { margin: 0; font-size: 0.66rem; letter-spacing: 0.03em; color: var(--amber); }
.station-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.3rem; }
.station-list li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 0.5rem; align-items: baseline; font-size: 0.76rem; }
.station-list .sunits { font-size: 0.62rem; color: var(--muted); white-space: nowrap; }
.station-list b { font-size: 0.76rem; font-weight: 600; color: var(--amber); font-variant-numeric: tabular-nums; white-space: nowrap; }
.station-list .sidle { display: block; font-size: 0.68rem; color: var(--muted); }

/* Short phones (an iPhone SE, a small Android): a smaller stick so the View tab fits without scrolling. */
@media (orientation: portrait) and (max-height: 720px) {
  .stick2 { width: min(15rem, 58vw, calc(24 * var(--mps-vh, 1dvh))); }
  .camera-stick { padding: 1.05rem 2.4rem; }
  .camera-read .dial { width: 2.8rem; height: 2.8rem; }
  .read b { font-size: 1.25rem; }
  .tab { gap: 0.5rem; padding-top: 0.5rem; }
  .tab .panel { gap: 0.5rem; padding: 0.6rem 0.8rem 0.7rem; }
  .status-strip { margin-top: 0.45rem; padding-top: 0.4rem; padding-bottom: 0.4rem; }
}

/* Held sideways, the phone gets the tab bar beside the content's foot; everything scrolls in its tab. */
@media (orientation: landscape) and (max-height: 32rem) {
  :root { font-size: clamp(12px, min(2.2vw, calc(3.6 * var(--mps-vh, 1dvh))), 16px); }
  .shell { max-width: 46rem; }
  .camera-panel { grid-template-columns: auto 1fr; grid-template-rows: auto auto 1fr; column-gap: 1.2rem; }
  .camera-panel .view-row { align-self: start; }
  .camera-panel .thead { grid-column: 1 / -1; }
  .camera-panel .camera-stick { grid-row: 2 / span 2; }
  .stick2 { width: min(11rem, calc(48 * var(--mps-vh, 1dvh))); }
  #demoControls .mnote { display: none; }
  #demoControls .msection { gap: 0.4rem; }
}
`;var ft=`<!-- The captain's pocket console, laid out for a phone held upright: the ship's damage and DOTs, and the controls
     for the bridge's main view screen. The view screen itself is not shown here. -->
<div class="shell">
  <header class="ctop">
    <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"></a>
    <div class="ctitle">
      <div class="title-pill">COMMAND CONTROL</div>
      <div class="scan-caption">STARDATE <span id="stardate"></span> \xB7 <b id="clock">00:00:00</b></div>
    </div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </header>

  <!-- Always on screen: how the ship is. A tap opens the status tab. -->
  <button type="button" class="status-strip" id="statusStrip" aria-label="Ship status">
    <span class="cell"><small>DAMAGED</small><b id="damageCount">\u2014</b></span>
    <span class="cell"><small>DOTS OUT</small><b id="deployedCount">\u2014</b></span>
    <span class="cell worst"><small>WORST</small><b id="worstName">\u2014</b></span>
    <i class="source-light" id="sourceLight" aria-hidden="true"></i>
  </button>

  <main class="tabs">
    <!-- Status: the DOTs and the components, as DOT Bay Control shows them -->
    <section class="tab" id="statusTab" role="tabpanel" aria-labelledby="statusTabBtn">
      <!-- Combat (Beta9): the hull, hostile contacts and the last hit the ship took -->
      <section class="panel hull-panel" id="hullPanel" aria-label="Hull">
        <div class="thead"><h2>HULL</h2><small id="hullChip" class="chip">\u2014</small></div>
        <div class="hull-read"><b id="hullValue">\u2014</b><small id="hullPoints">\u2014</small></div>
        <div class="bar hull-bar"><i id="hullFill"></i></div>
        <div class="hostiles" id="hostileRow" hidden><small>HOSTILES</small><b id="hostileCount">0</b><span id="hostileNames"></span></div>
        <div class="last-hit" id="lastHit">
          <div class="lhead"><small>LAST HIT</small><small id="lastHitAgo">\u2014</small></div>
          <p class="shake" id="lastHitShake" hidden>TORPEDO SHOOK THE SHIP</p>
          <dl class="hit-rows" id="lastHitRows"></dl>
        </div>
      </section>
      <!-- A station's repair drones while docked (Combat CL-B9-8): read-only, the crew does not control them -->
      <section class="panel station-panel" id="stationPanel" aria-label="Station repair drones" hidden>
        <div class="thead"><h2>STATION DRONES</h2><small id="stationChip" class="chip">\u2014</small></div>
        <p class="snote" id="stationNote">\u2014</p>
        <ul class="station-list" id="stationList"></ul>
      </section>
      <section class="panel dots-panel" aria-label="DOTs">
        <div class="thead"><h2>DOTS</h2><small id="dotsChip" class="chip">\u2014</small></div>
        <div class="dot-grid" id="dotGrid"></div>
      </section>
      <section class="panel components" aria-label="Ship components">
        <div class="thead"><h2>COMPONENTS</h2><small id="componentsChip" class="chip">\u2014</small></div>
        <ul class="component-list" id="componentList"></ul>
      </section>
      <p class="source-note" id="sourceNote" role="status"></p>
    </section>

    <!-- View: the camera stick and the scanners shown on the main view screen -->
    <section class="tab" id="viewTab" role="tabpanel" aria-labelledby="viewTabBtn" hidden>
      <section class="panel camera-panel" aria-label="Main view screen camera">
        <div class="thead"><h2>MAIN VIEW SCREEN</h2><small id="cameraView" class="chip">FORWARD VIEW</small></div>
        <div class="camera-read">
          <svg viewBox="-60 -60 120 120" aria-hidden="true" class="dial">
            <circle r="46" class="dial-ring"/>
            <path id="cameraWedge" class="dial-wedge" d=""/>
            <path class="dial-ship" d="M0 -14 L7 10 L0 6 L-7 10 Z"/>
          </svg>
          <div class="read"><small>CAMERA</small><b id="cameraBearing">000.0\xB0</b></div>
          <div class="read zoom-read"><small>ZOOM</small><b id="cameraZoom">1\xD7</b></div>
          <div class="zoom-bar" aria-hidden="true"><i id="cameraZoomFill"></i></div>
        </div>
        <div class="camera-stick">
          <span class="stick-hint up">ZOOM IN</span>
          <span class="stick-hint down">ZOOM OUT</span>
          <span class="stick-hint left">PORT</span>
          <span class="stick-hint right">STBD</span>
          <div id="cameraStick" class="jbase stick2" role="slider" tabindex="0" aria-label="View screen camera. Push left or right to turn the camera, up or down to zoom." aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">
            <div class="jring"></div><div class="jaxis"></div><div id="cameraKnob" class="jknob"></div>
          </div>
        </div>
        <div class="view-row" role="group" aria-label="Camera view">
          <button type="button" data-camera-view="port" aria-pressed="false">PORT</button>
          <button type="button" data-camera-view="forward" aria-pressed="true">FWD</button>
          <button type="button" data-camera-view="aft" aria-pressed="false">AFT</button>
          <button type="button" data-camera-view="starboard" aria-pressed="false">STBD</button>
        </div>
      </section>
      <section class="panel scanners-panel" aria-label="Scanners on the view screen">
        <div class="thead"><h2>SCANNERS</h2><small id="modeChip" class="chip">\u2014</small></div>
        <div class="seg mode-seg" role="group" aria-label="Scanners on the view screen"><button type="button" data-view-mode="srs">SRS</button><button type="button" data-view-mode="lrs">LRS</button><button type="button" data-view-mode="dual">DUAL</button><button type="button" data-view-mode="none">NONE</button></div>
      </section>
    </section>

    <!-- Range: how far the view screen's scanners reach (as Communications sets them) -->
    <section class="tab" id="rangeTab" role="tabpanel" aria-labelledby="rangeTabBtn" hidden>
      <section class="panel range-panel" aria-label="Short-range scanner range">
        <div class="thead"><h2>SHORT-RANGE SCANNER</h2><small id="srsRangeChip" class="chip">\u2014</small></div>
        <div class="range-grid" id="srsRanges" role="group" aria-label="Short-range scanner range"></div>
      </section>
      <section class="panel range-panel" aria-label="Long-range scanner range">
        <div class="thead"><h2>LONG-RANGE SCANNER</h2><small id="lrsRangeChip" class="chip">\u2014</small></div>
        <div class="range-grid" id="lrsRanges" role="group" aria-label="Long-range scanner range"></div>
      </section>
      <p class="mnote">The range each scanner shows on the main view screen. Every view screen of this ship follows.</p>
    </section>

    <!-- Labels: which names the main view screen shows -->
    <section class="tab" id="labelsTab" role="tabpanel" aria-labelledby="labelsTabBtn" hidden>
      <section class="panel labels-panel" aria-label="View screen labels">
        <div class="thead"><h2>VIEW SCREEN LABELS</h2><small id="labelsChip" class="chip">\u2014</small></div>
        <div class="label-grid" id="labelGrid" role="group" aria-label="Labels"></div>
        <div class="label-all"><button type="button" id="labelsOn">ALL ON</button><button type="button" id="labelsOff">ALL OFF</button></div>
        <p class="mnote">Names on the view screen's scope and scanners. The objects stay on screen either way.</p>
      </section>
    </section>
  </main>

  <nav class="tabbar" role="tablist" aria-label="Command Control">
    <button type="button" role="tab" id="statusTabBtn" data-tab="status" aria-controls="statusTab"><span class="ticon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z"/><path d="M8 12h2.5l1.5-3 2 6 1.5-3H17"/></svg><em id="statusBadge" class="badge" hidden></em></span>STATUS</button>
    <button type="button" role="tab" id="viewTabBtn" data-tab="view" aria-controls="viewTab"><span class="ticon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16.5V20"/></svg></span>VIEW</button>
    <button type="button" role="tab" id="rangeTabBtn" data-tab="range" aria-controls="rangeTab"><span class="ticon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12 18 6"/></svg></span>RANGE</button>
    <button type="button" role="tab" id="labelsTabBtn" data-tab="labels" aria-controls="labelsTab"><span class="ticon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9Z"/><circle cx="8.5" cy="8.5" r="1.5"/></svg></span>LABELS</button>
  </nav>
</div>

<div id="notice" class="toast" role="status" aria-live="polite"></div>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Damage the stand-in ship, take a hit, dock at a station</span></button>
    <a href="../DotBay/index.html" target="_blank" rel="noopener"><b>DOT Bay Control</b><span>The repairs this console reports</span></a>
    <a href="../ViewScreen/index.html" target="_blank" rel="noopener"><b>View Screen</b><span>The main view screen this console turns, zooms and labels</span></a>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="msection">
      <h3>STAND-IN SHIP</h3>
      <p class="mstatus" id="demoSource"></p>
      <div class="demo-buttons"><button type="button" id="demoDamage">DAMAGE AT RANDOM</button><button type="button" id="demoRepair">REPAIR ALL</button><button type="button" id="demoReset">RESET</button></div>
      <p class="mnote">With DOT Bay Control open in this browser, this console shows the live bay. Without it, a stand-in ship shows here.</p>
    </div>
    <div class="msection">
      <h3>COMBAT AND STATION</h3>
      <div class="demo-buttons"><button type="button" id="demoHit">TAKE A HIT</button><button type="button" id="demoTorpedo">TORPEDO HIT</button><button type="button" id="demoHullRepair">REPAIR HULL</button><button type="button" id="demoDock" class="toggle light" aria-pressed="false"><i aria-hidden="true"></i>DOCKED</button><button type="button" id="demoBayPower" class="toggle light" aria-pressed="true"><i aria-hidden="true"></i>BAY POWER</button></div>
      <p class="mnote">A hostile's hit lands on the hull and may give a component critical damage. Docked at Earth Orbital Station, its drones repair the stand-in; without bay power the DOTs stand by.</p>
    </div>
</div>
</dialog>`;var vt=[`Shared/console-ui.js`,`Shared/view-screen-settings.js`,`Shared/dot-bay-report.js`,`TacticalOfficer/camera.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Command/command.js`];function yt(F){var ne=F.globals.window;F.globals.self;var Be=F.globals.globalThis;F.globals.top;F.globals.parent;var c=F.globals.document,ze=F.globals.location;F.globals.history;var he=F.globals.localStorage,Pe=F.globals.sessionStorage,Ae=F.globals.setTimeout,Me=F.globals.setInterval,je=F.globals.clearTimeout,We=F.globals.clearInterval;F.globals.requestAnimationFrame;F.globals.cancelAnimationFrame;var Se=F.globals.addEventListener,Ke=F.globals.removeEventListener;F.globals.dispatchEvent;F.globals.open;F.globals.Audio;F.globals.AudioContext;F.globals.webkitAudioContext;F.globals.fetch;F.globals.performance;var we=F.globals.Date;F.globals.MPS_CLOCK;var qe=F.globals.MPS_STATIONS,Fe=F.globals.MPS_DISPLAY,Ee=F.globals.module;F.globals.exports;F.globals.define;var be,Ce,ve,Le,De,Ne,Re,Ie,de,Oe;F.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var be=(function(){"use strict";let r=e=>c.getElementById(e),E=(e,a,s)=>Math.min(s,Math.max(a,e)),R=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function w(){n(),Me(n,1e3)}let V=null;function J(e){let a=r(`notice`);a.textContent!==e&&(a.textContent=e),a.classList.add(`show`),je(V),V=Ae(()=>a.classList.remove(`show`),4500)}let O=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,H={LY:O,BKM:1e9,MKM:1e6,KM:1};function x(e){return e>=O*.01?`LY`:e>=1e9?`BKM`:e>=1e6?`MKM`:`KM`}function h(e){let a=x(e),s=e/H[a];return(s>=100?s.toLocaleString(void 0,{maximumFractionDigits:0}):s.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:a===`LY`?3:1}))+` `+a}function S(e){let a=x(e),s=e/H[a],g={LY:s===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[a];return s.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:a===`LY`?3:1})+` `+g}let k=e=>NavWorld.courseLabel(e),M=e=>NavWorld.turnLabel(Math.abs(e)<.05?0:e);function U(e,a){let{min:s,max:g,step:u}=a,b=a.value,z=Infinity,W=-Infinity,G=!1,P=!1;e.tabIndex=0,e.setAttribute(`role`,`slider`),e.setAttribute(`aria-orientation`,`vertical`),e.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let l=y=>e.querySelector(`.vs-`+y),j=y=>g===s?0:(y-s)/(g-s);function o(y){let K=u?Math.round((y-s)/u)*u+s:y;return E(+K.toFixed(6),Math.max(s,W),Math.min(g,z))}function i(){let y=j(b)*100;l(`thumb`).style.bottom=y+`%`,l(`fill`).style.height=y+`%`,l(`limit`).hidden=!(z<g),z<g&&(l(`limit`).style.height=(1-j(z))*100+`%`),l(`floor`).hidden=!(W>s),W>s&&(l(`floor`).style.height=j(W)*100+`%`),l(`value`).textContent=a.label?a.label(b):``,e.setAttribute(`aria-valuemin`,s),e.setAttribute(`aria-valuemax`,g),e.setAttribute(`aria-valuenow`,+b.toFixed(4)),e.setAttribute(`aria-valuetext`,a.format?a.format(b):String(b)),e.setAttribute(`aria-disabled`,String(G)),e.tabIndex=G?-1:0,e.querySelectorAll(`.vs-tick`).forEach(K=>K.classList.toggle(`current`,Math.abs(+K.dataset.value-b)<1e-6))}function f(y,K){if(y=o(y),y===b)return i();b=y,i(),K&&a.onInput?.(b)}function $(y){let K=l(`body`).getBoundingClientRect();f(s+E(1-(y.clientY-K.top)/K.height,0,1)*(g-s),!0)}e.addEventListener(`pointerdown`,y=>{G||(y.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(y.pointerId),P=!0,$(y))}),e.addEventListener(`pointermove`,y=>P&&$(y));for(let y of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(y,()=>P=!1);e.addEventListener(`keydown`,y=>{if(G)return;let K=a.keyStep||u,ae={ArrowUp:K,ArrowRight:K,ArrowDown:-K,ArrowLeft:-K,PageUp:K*5,PageDown:-K*5};if(y.key in ae)f(b+ae[y.key],!0);else if(y.key===`Home`)f(s,!0);else if(y.key===`End`)f(g,!0);else return;y.preventDefault()});function ee(y){l(`scale`).replaceChildren(...y.map(K=>{let ae=c.createElement(`div`);return ae.className=`vs-tick`+(K.label?` major`:``),ae.style.bottom=j(K.value)*100+`%`,ae.dataset.value=K.value,K.label&&ae.append(Object.assign(c.createElement(`b`),{textContent:K.label})),ae})),i()}return i(),{get value(){return b},set:y=>f(y,!1),setRange(y,K){s=y,g=K,b=o(b),i()},setLimit(y){y!==z&&(z=y,b=o(b),i())},setFloor(y){y!==W&&(W=y,b=o(b),i())},setDisabled(y){y!==G&&(G=y,i())},setTicks:ee}}function D(e,a){let s=String(a.value??``),g=!0;e.innerHTML=`<div class="keypad"><div class="keypad-label">${a.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${a.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${a.saveLabel||`SAVE VALUE`}</button></div></div>`;let u=e.querySelector(`[data-entry]`),b=e.querySelector(`.keypad-error`),z=()=>u.textContent=s||`0`;function W(l){b.textContent=``,l===`CLR`?s=``:l===`⌫`?s=g?``:s.slice(0,-1):l===`±`?a.signed&&(s=s.startsWith(`-`)?s.slice(1):`-`+s):(g&&(s=s.startsWith(`-`)&&a.signed?`-`:``),l===`.`?!s.includes(`.`)&&(a.decimals??3)>0&&(s+=s.replace(`-`,``)?`.`:`0.`):s.replace(/[-.]/g,``).length<10&&(!s.includes(`.`)||s.split(`.`)[1].length<(a.decimals??3))&&(s+=l)),g=!1,z()}let G=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,a.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];e.querySelector(`.keypad-keys`).replaceChildren(...G.map(l=>{if(!l)return c.createElement(`span`);let j=Object.assign(c.createElement(`button`),{type:`button`,textContent:l});return j.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[l]||l),j.onclick=()=>W(l),l===`⌫`&&(j.style.gridColumn=`span 2`),j}));function P(){let l=Number(s),j=s===``||s===`-`||!Number.isFinite(l)?`Enter a number.`:a.validate?.(l);if(j)return b.textContent=j;a.onSave(l)}e.querySelector(`[data-save]`).onclick=P,e.querySelector(`[data-cancel]`).onclick=()=>a.onCancel(),e.onkeydown=l=>{if(/^[0-9.]$/.test(l.key))W(l.key);else if(l.key===`Backspace`)W(`⌫`);else if(l.key===`-`&&a.signed)W(`±`);else if(l.key===`Enter`)P();else return;l.preventDefault()},z(),e.querySelector(`[data-save]`).focus()}function T(e,a,s={}){e.setAttribute(`inputmode`,`none`);let g=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});g.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let u=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],b=g.querySelector(`.search-status`),z=()=>b.textContent=s.status?s.status():``;function W(i){let f=e.selectionStart??e.value.length,$=e.selectionEnd??e.value.length;e.setRangeText(i,f,$,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function G(){let i=e.selectionStart??e.value.length,f=e.selectionEnd??e.value.length;i===f&&i>0?e.setRangeText(``,i-1,f,`end`):i!==f&&e.setRangeText(``,i,f,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function P(i){if(i===`DONE`)return j();i===`CLEAR`?(e.value=``,e.dispatchEvent(new Event(`input`,{bubbles:!0}))):i===`⌫`?G():W(i===`SPACE`?` `:s.upper?i:i.toLowerCase())}g.querySelector(`.search-rows`).replaceChildren(...u.map(i=>{let f=Object.assign(c.createElement(`div`),{className:`search-row`});return f.replaceChildren(...[...i].map($=>{let ee=Object.assign(c.createElement(`button`),{type:`button`,textContent:$===`SPACE`?``:$});return ee.dataset.key=$,ee.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[$]||$),$===`DONE`&&(ee.className=`primary`),ee.addEventListener(`pointerdown`,y=>y.preventDefault()),ee.addEventListener(`mousedown`,y=>y.preventDefault()),ee.onclick=()=>P($),ee})),f})),a.after(g);function l(){!g.hidden||s.enabled&&!s.enabled()||(a.hidden=!0,g.hidden=!1,z())}function j(){g.hidden=!0,a.hidden=!1,e.blur(),s.onDone?.()}return e.addEventListener(`focus`,l),e.addEventListener(`click`,l),e.addEventListener(`input`,()=>queueMicrotask(z)),e.addEventListener(`keydown`,i=>{i.key===`Enter`&&(i.preventDefault(),j())}),{show:l,hide:j,reset:()=>{g.hidden=!0,a.hidden=!1},element:g}}function Z(e){let a=r(e);a.open||a.showModal(),a.dispatchEvent(new Event(`opened`))}function I(){c.querySelectorAll(`[data-open]`).forEach(e=>e.onclick=()=>Z(e.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(e=>e.addEventListener(`click`,a=>{a.target===e&&e.close()}))}function Q(e,a,{onChange:s}={}){let g=Object.fromEntries(Object.entries(a).map(([P,l])=>[P,l.value])),u=e.querySelector(`.fields-view`),b=c.createElement(`div`);b.hidden=!0,u.after(b);let z=u.querySelector(`[data-error]`);function W(){b.hidden=!0,u.hidden=!1}function G(){for(let[P,l]of Object.entries(a))e.querySelector(`[data-field="${P}"] [data-value]`).textContent=l.format(g[P])}for(let[P,l$1]of Object.entries(a))e.querySelector(`[data-field="${P}"] [data-edit]`).onclick=()=>{z.textContent=``,u.hidden=!0,b.hidden=!1,D(b,m(l({},l$1),{unit:typeof l$1.unit==`function`?l$1.unit():l$1.unit,value:g[P],onSave(j){g[P]=j,W(),G(),s?.(P,j)},onCancel:W}))};return e.addEventListener(`cancel`,P=>{b.hidden||(P.preventDefault(),W())}),e.addEventListener(`close`,W),G(),{values:g,paint:G,error:P=>z&&(z.textContent=P),closePad:W}}function _(e,a,s,g){let u=s,b=()=>e.querySelectorAll(`[${a}]`).forEach(z=>z.classList.toggle(`active`,z.getAttribute(a)===u));return e.querySelectorAll(`[${a}]`).forEach(z=>z.onclick=()=>{u=z.getAttribute(a),b(),g?.(u)}),b(),{get value(){return u}}}let te=e=>(e<0?`−`:``)+Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,d=e=>e.toLocaleString(void 0,{maximumFractionDigits:4});function N(e,a,s,g){let u=c.createElement(`canvas`);u.width=e*s,u.height=a*s;let b=u.getContext(`2d`);b.scale(s,s);let z=7,W=()=>((z=z*16807%2147483647)-1)/2147483646,G=b.createRadialGradient(e/2,a/2,0,e/2,a/2,Math.hypot(e,a)/2);G.addColorStop(0,`#061428`),G.addColorStop(1,`#01050c`),b.fillStyle=G,b.fillRect(0,0,e,a);for(let[j,o,i,f]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let $=b.createRadialGradient(j*e,o*a,0,j*e,o*a,i*Math.max(e,a));$.addColorStop(0,f),$.addColorStop(1,`rgba(0, 0, 0, 0)`),b.fillStyle=$,b.fillRect(0,0,e,a)}let P=Math.round(e*a/(g*g*5)),l=g/16;for(let j=0;j<P;j++){let o=W();b.fillStyle=`rgba(${200+W()*55}, ${210+W()*45}, 255, ${.15+o*o*.7})`,b.beginPath(),b.arc(W()*e,W()*a,(.3+o**3*1.2)*l,0,Math.PI*2),b.fill()}return u}function Y(e){let a=10**Math.floor(Math.log10(e)),s=e/a;return(s<=1?1:s<=2?2:s<=2.5?2.5:s<=5?5:10)*a}function C(e,a,s,g){if(![...e,...a].every(Number.isFinite))return null;let u=a[0]-e[0],b=a[1]-e[1],z=0,W=1,G=[-u,u,-b,b],P=[e[0],s-e[0],e[1],g-e[1]];for(let l=0;l<4;l++){if(G[l]===0){if(P[l]<0)return null;continue}let j=P[l]/G[l];if(G[l]<0?z=Math.max(z,j):W=Math.min(W,j),z>W)return null}return[e[0]+z*u,e[1]+z*b,e[0]+W*u,e[1]+W*b]}function A(e,a,{width:s,height:g,rem:u,avoid:b=[],keepClear:z=null}){let W=(l,j=400)=>`${j} ${l*u}px system-ui, -apple-system, "Segoe UI", sans-serif`,G=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(l=>{let j=l.getBoundingClientRect();return{x:j.left,y:j.top,w:j.width,h:j.height}});for(let l of a)G.push({x:l.x-u*.45,y:l.y-u*.45,w:u*.9,h:u*.9});let P=u*1.05;a.sort((l,j)=>j.priority-l.priority),e.textAlign=`left`,e.textBaseline=`alphabetic`;for(let l of a){e.font=W(.84,500);let j=e.measureText(l.name).width;e.font=W(.76);let o=l.detail?e.measureText(l.detail).width:0,i=Math.max(j,o),f=l.detail?P*2:P,$=l.radius+u*.55,y=[[l.x+$,l.y-P*.75],[l.x-$-i,l.y-P*.75],[l.x-i/2,l.y-$-f],[l.x-i/2,l.y+$]].find(([ce,pe])=>ce<u*.3||pe<u*.3||ce+i>s-u*.3||pe+f>g-u*.3||b.some(se=>ce<se.x+se.w&&ce+i>se.x&&pe<se.y+se.h&&pe+f>se.y)||z&&!l.insideHub&&Math.hypot(E(z.cx,ce,ce+i)-z.cx,E(z.cy,pe,pe+f)-z.cy)<z.r?!1:!G.some(se=>ce<se.x+se.w+u*.3&&ce+i+u*.3>se.x&&pe<se.y+se.h+u*.2&&pe+f+u*.2>se.y));if(!y)continue;let[K,ae]=y,ye={x:K,y:ae,w:i,h:f};G.push(ye),l.contact&&(l.contact.labelBox=ye),e.save(),e.shadowColor=`rgba(0, 0, 0, 0.9)`,e.shadowBlur=u*.35,e.font=W(.84,500),e.fillStyle=`#eef7ff`,e.fillText(l.name,K,ae+P*.8),l.detail&&(e.font=W(.76),e.fillStyle=`#9fbad1`,e.fillText(l.detail,K,ae+P*1.82)),e.restore()}}function m$1(){c.addEventListener(`contextmenu`,e=>{e.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&e.preventDefault()})}function n(){let e=new we,a=s=>String(s).padStart(2,`0`);r(`stardate`).textContent=`${e.getFullYear()+500}.${a(e.getMonth()+1)}.${a(e.getDate())}`,r(`clock`).textContent=`${a(e.getHours())}:${a(e.getMinutes())}:${a(e.getSeconds())}`}return{$:r,clamp:E,rem:R,say:J,units:H,unitFor:x,formatDistance:h,distanceWords:S,courseLabel:k,turnLabel:M,verticalSlider:U,keypad:D,searchKeyboard:T,openDialog:Z,wireDialogs:I,fieldForm:Q,segmented:_,angleFormat:te,numberFormat:d,buildStarfield:N,niceStep:Y,clipSegment:C,placeLabels:A,guardTouch:m$1,paintClock:n,startClock:w}})();F.script(`Shared/view-screen-settings.js`,{src:`../Shared/view-screen-settings.js?v=2`}),(function(r,E){let R=E();typeof Ee==`object`&&Ee.exports&&(Ee.exports=R),r.ViewScreenSettings=R})(typeof Be<`u`?Be:this,function(){"use strict";let r=`xmps-demo-view-screen`,R=9460730472580.8,w=[[`srs`,`SRS`],[`lrs`,`LRS`],[`dual`,`DUAL`],[`none`,`NONE`]],V=[[`stars`,`Stars`],[`planets`,`Planets`],[`anomalies`,`Anomalies`],[`starbases`,`Star bases`],[`ships`,`Ships`],[`settlements`,`Settlements`]],J=[[`1-bkm`,`1 BKM`,1e9],[`0.1-bkm`,`0.1 BKM`,1e8],[`0.01-bkm`,`0.01 BKM`,1e7],[`1-mkm`,`1 MKM`,1e6],[`0.1-mkm`,`0.1 MKM`,1e5],[`0.01-mkm`,`0.01 MKM`,1e4],[`10000-km`,`10,000 km`,1e4],[`1000-km`,`1,000 km`,1e3],[`100-km`,`100 km`,100],[`10-km`,`10 km`,10]],O=[[`30-ly`,`30 LY`,30*R],[`20-ly`,`20 LY`,20*R],[`10-ly`,`10 LY`,10*R],[`5-ly`,`5 LY`,5*R],[`1-ly`,`1 LY`,R],[`1-bkm`,`1 BKM`,1e9]],H=[1,2,4,8,12,20],x=1,h=20,S=[[`forward`,`FORWARD`,0],[`starboard`,`STARBOARD`,90],[`aft`,`AFT`,180],[`port`,`PORT`,270]],k=()=>Object.fromEntries(V.map(([m])=>[m,!0])),M=()=>({mode:`dual`,srs:`1-bkm`,lrs:`30-ly`,zoom:1,camera:0,labels:k(),objects:k()}),U=m=>Number.isFinite(m)?Math.round(Math.max(x,Math.min(h,m))*1e3)/1e3:null,D=m=>Number.isFinite(m)?Math.round((m%360+360)%360*100)/100%360:null;function T(m){let n=M(),e=m&&typeof m==`object`?m:{},a=(s,g)=>Object.fromEntries(V.map(([u])=>[u,typeof s?.[u]==`boolean`?s[u]:g[u]]));return{mode:w.some(([s])=>s===e.mode)?e.mode:n.mode,srs:J.some(([s])=>s===e.srs)?e.srs:n.srs,lrs:O.some(([s])=>s===e.lrs)?e.lrs:n.lrs,zoom:U(e.zoom)??n.zoom,camera:D(e.camera)??n.camera,labels:a(e.labels,n.labels),objects:a(e.objects,n.objects)}}let Z=m=>m===void 0?typeof he<`u`?he:null:m;function I(m){try{let n=JSON.parse(Z(m)?.getItem(r)??`null`);return T(n&&n.version===1?n:null)}catch{return M()}}function Q(m$2,n){let e=I(n),a=T(m(l(l({},e),m$2),{labels:l(l({},e.labels),m$2?.labels),objects:l(l({},e.objects),m$2?.objects)}));try{Z(n)?.setItem(r,JSON.stringify(l({version:1},a)))}catch{}return typeof ne<`u`&&ne.dispatchEvent(new CustomEvent(`viewscreensettings`,{detail:a})),a}function _(m){if(typeof ne>`u`)return()=>{};let n=a=>m(a.detail),e=a=>{(a.key===r||a.key===null)&&m(I())};return ne.addEventListener(`viewscreensettings`,n),ne.addEventListener(`storage`,e),()=>{ne.removeEventListener(`viewscreensettings`,n),ne.removeEventListener(`storage`,e)}}let te=(m,n)=>(m===`lrs`?O:J).find(([e])=>e===n);return{KEY:r,MODES:w,FILTERS:V,SRS_RANGES:J,LRS_RANGES:O,ZOOMS:H,ZOOM_MIN:x,ZOOM_MAX:h,VIEWS:S,defaults:M,read:I,write:Q,subscribe:_,rangeKm:(m,n)=>te(m,n)?.[2]??0,rangeLabel:(m,n)=>te(m,n)?.[1]??``,modeLabel:m=>w.find(([n])=>n===m)?.[1]??``,viewLabel:m=>S.find(([,,n])=>Math.abs((m-n+540)%360-180)<.05)?.[1]??String(Math.round(m)%360).padStart(3,`0`)+`° REL`,zoomLabel:m=>(Number.isInteger(m)?m:m.toFixed(m<10?1:0))+`×`}}),ne.ViewScreenSettings!==void 0&&(Ce=ne.ViewScreenSettings),F.script(`Shared/dot-bay-report.js`,{src:`../Shared/dot-bay-report.js?v=20261121`});var ve=(function(){"use strict";let r=`xmps-demo-dot-bay`;function w(h,S){try{he.setItem(r,JSON.stringify(l(l({version:1,at:we.now()},h),S)))}catch{}}function V(h){w(h,{closed:!1})}function J(h){w(h,{closed:!0})}function O(h,S=we.now()){let k=m(l({},h),{dots:h.dots.map(T=>l({},T)),components:h.components.map(T=>l({},T)),continued:!0}),M=Math.max(0,(S-h.at)/1e3),U=h.batterySeconds;if(!(U>0))return k;let D=T=>T.state===`repairing`&&!T.outOfAction&&T.battery>0;for(let T of k.components){let Z=k.dots.filter(A=>D(A)&&A.location===T.key);if(!Z.length||!(T.seconds>0))continue;let I=100/T.seconds,Q=Z.map(A=>A.battery*U),_=Infinity,te=0,d=0,N=[...Q].sort((A,m)=>A-m);for(let A=0;A<N.length;A++){let m=N.length-A,n=I*m*(N[A]-d);if(T.integrity+te+n>=100){_=d+(100-T.integrity-te)/(I*m);break}te+=n,d=N[A]}let Y=Math.min(M,_),C=0;Z.forEach((A,m)=>{let n=Math.min(Y,Q[m]);C+=I*n,A.battery=Math.max(0,A.battery-n/U)}),T.integrity=Y===_?100:Math.min(100,T.integrity+C)}for(let T of k.components){let Z=k.dots.filter(I=>D(I)&&I.location===T.key).length;T.left=Z&&T.integrity<100&&T.seconds>0?(100-T.integrity)/(Z*100/T.seconds):null}return k}function H(h=we.now()){try{let S=JSON.parse(he.getItem(r)||`null`);return!S||S.version!==1||!Array.isArray(S.dots)||!Array.isArray(S.components)?null:S.closed||h-S.at>5e3?O(S,h):S}catch{return null}}function x(h){let S=k=>{(k.key===r||k.key===null)&&h(H())};return Se(`storage`,S),()=>Ke(`storage`,S)}return{KEY:r,STALE_MS:5e3,write:V,writeClosed:J,continueReport:O,read:H,subscribe:x}})();typeof Ee==`object`&&Ee.exports&&(Ee.exports=ve),F.script(`TacticalOfficer/camera.js`,{src:`../TacticalOfficer/camera.js?v=1`});var Le=(function(){"use strict";let{$:r}=be,E=Ce,R=90,w=1.2,V=50,J=H=>(H%360+360)%360;function O({onChange:H}={}){let x=E.read(),h={x:0,y:0},S=!1,k=null,M=r(`cameraStick`),U=r(`cameraKnob`),D=()=>M.clientWidth*.27;function T(n){x=E.write(n),A(),H?.(x)}let Z=n=>Math.sign(n)*n*n;function I(){let n=V/1e3,e={};Math.abs(h.x)>.02&&(e.camera=J(x.camera+Z(h.x)*R*n)),Math.abs(h.y)>.02&&(e.zoom=Math.max(E.ZOOM_MIN,Math.min(E.ZOOM_MAX,x.zoom*2**(Z(h.y)*w*n)))),Object.keys(e).length&&T(e)}function Q(n,e){let a=Math.hypot(n,e),s=a>1?1/a:1;h={x:n*s,y:e*s},S=!0,k??=Me(I,V),te()}function _(){S&&(S=!1,h={x:0,y:0},We(k),k=null,te())}function te(){U.style.setProperty(`--x`,h.x*D()+`px`),U.style.setProperty(`--y`,-h.y*D()+`px`),M.setAttribute(`aria-valuetext`,`Turn ${Math.round(h.x*100)}%, zoom ${Math.round(h.y*100)}%`),M.classList.toggle(`dragging`,S)}let d=null,N=n=>{let e=M.getBoundingClientRect();Q((n.clientX-(e.left+e.width/2))/D(),-(n.clientY-(e.top+e.height/2))/D())};M.addEventListener(`pointerdown`,n=>{n.preventDefault(),d=n.pointerId,M.setPointerCapture(d),M.focus({preventScroll:!0}),N(n)}),M.addEventListener(`pointermove`,n=>n.pointerId===d&&N(n));for(let n of[`pointerup`,`pointercancel`,`lostpointercapture`])M.addEventListener(n,e=>{e.pointerId===d&&(d=null,_())});let Y=new Set,C=()=>{let n=(Y.has(`ArrowRight`)?.5:0)-(Y.has(`ArrowLeft`)?.5:0),e=(Y.has(`ArrowUp`)?.5:0)-(Y.has(`ArrowDown`)?.5:0);n||e?Q(n,e):_()};M.addEventListener(`keydown`,n=>{[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(n.key)&&(n.preventDefault(),Y.add(n.key),C())}),M.addEventListener(`keyup`,n=>{Y.delete(n.key),C()}),M.addEventListener(`blur`,()=>(Y.clear(),_())),c.querySelectorAll(`[data-camera-view]`).forEach(n=>{n.onclick=()=>T({camera:E.VIEWS.find(([e])=>e===n.dataset.cameraView)[2]})});function A(){let n=E.viewLabel(x.camera);r(`cameraBearing`).textContent=(Math.round(x.camera*10)/10%360).toFixed(1).padStart(5,`0`)+`°`,r(`cameraView`).textContent=E.VIEWS.some(([,a])=>a===n)?n+` VIEW`:`FROM THE BOW`,r(`cameraZoom`).textContent=E.zoomLabel(Math.round(x.zoom*10)/10),r(`cameraZoomFill`).style.height=Math.log(x.zoom)/Math.log(E.ZOOM_MAX)*100+`%`,c.querySelectorAll(`[data-camera-view]`).forEach(a=>{let s=Math.abs((x.camera-E.VIEWS.find(([g])=>g===a.dataset.cameraView)[2]+540)%360-180)<.05;a.setAttribute(`aria-pressed`,String(s))});let e=Math.atan(300/(520*x.zoom))*180/Math.PI;r(`cameraWedge`).setAttribute(`d`,m(x.camera,e))}function m(n,e){let s=g=>{let u=(g-90)*Math.PI/180;return`${(Math.cos(u)*46).toFixed(2)} ${(Math.sin(u)*46).toFixed(2)}`};return`M0 0L${s(n-e)}A46 46 0 0 1 ${s(n+e)}Z`}return E.subscribe(n=>{x=n,A()}),A(),te(),{get settings(){return x},deflect:Q,release:_,render:A,hold(n,e,a){let s=h;h={x:n,y:e};for(let g=0;g<a*1e3-1e-6;g+=V)I();h=s}}}return{create:O,SLEW_MAX:R,ZOOM_RATE:w}})();F.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var De=(function(){"use strict";let r=`xmps-demo-habitability`;function E(){try{let h=JSON.parse(he.getItem(r)||`null`);return h&&typeof h.habitable==`boolean`?h:{habitable:!0}}catch{return{habitable:!0}}}function R(h,S=``){let k=E();if(!(k.habitable===h&&(h||k.cause===S))){try{he.setItem(r,JSON.stringify({habitable:h,cause:S,at:we.now()}))}catch{}O()}}let w=null,V=null;function J(){let h=c.createElement(`style`);h.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(h),w=c.createElement(`div`),w.className=`non-habitable`,w.id=`nonHabitable`,w.setAttribute(`role`,`alertdialog`),w.setAttribute(`aria-modal`,`true`),w.setAttribute(`aria-labelledby`,`nonHabitableTitle`),w.hidden=!0,w.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(w)}function O(){if(!w)return;let h=E();if(w.hidden=h.habitable,w.querySelector(`#nonHabitableCause`).textContent=h.cause?h.cause.toUpperCase():``,w.querySelectorAll(`button, a`).forEach(S=>S.remove()),V){let S=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});S.onclick=V,w.append(S)}else w.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));h.habitable||c.querySelectorAll(`dialog[open]`).forEach(S=>S.close())}let H=!1;function x({onRestart:h}={}){V=h||V,w||J(),H||(H=!0,Se(`storage`,S=>{(S.key===r||S.key===null)&&O()})),O()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?x():Se(`DOMContentLoaded`,()=>x())),{KEY:r,read:E,report:R,watch:x}})();F.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ne=(function(){"use strict";let r=typeof qe<`u`&&qe||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],E=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,R=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,w=null,V=r[0].key;function J(){let k=r.flatMap(M=>M.consoles.map(U=>U[0]));return ze.pathname.split(`/`).find(M=>k.includes(M))||``}function O(k,M={},U=``){let D=Object.assign(c.createElement(k),M);return U&&(D.innerHTML=U),D}function H(){let k=r.find(D=>D.key===V),M=J();w.querySelector(`h2`).textContent=k.name.toUpperCase(),w.querySelectorAll(`.qs-tabs button`).forEach(D=>D.setAttribute(`aria-selected`,String(D.dataset.division===V))),w.querySelector(`.qs-list`).replaceChildren(...k.consoles.map(([D,T,Z])=>{let I=D===M?O(`div`,{className:`qs-here`},`<b>${T} <em>YOU ARE HERE</em></b><span>${Z}</span>`):O(`a`,{href:`../${D}/index.html`},`<b>${T}</b><span>${Z}</span>`);return I.setAttribute(`role`,`listitem`),I.dataset.console=D,D===M&&I.setAttribute(`aria-current`,`page`),I}))}function x(){w=O(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),w.setAttribute(`aria-labelledby`,`quickSwitchTitle`),w.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${R}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${r.map(k=>`<button type="button" role="tab" data-division="${k.key}">${k.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,w.querySelector(`.mhead button`).addEventListener(`click`,()=>w.close()),w.querySelectorAll(`.qs-tabs button`).forEach(k=>k.addEventListener(`click`,()=>{V=k.dataset.division,H()})),w.addEventListener(`click`,k=>{k.target===w&&w.close()}),c.body.appendChild(w)}function h(k){V=k,H(),c.getElementById(`menuDialog`)?.close(),w.open||w.showModal()}function S(){let k=c.getElementById(`menuMain`);if(!k||k.querySelector(`.qs-menu`))return;c.head.appendChild(O(`style`,{textContent:E}));let M=J(),U=O(`div`,{className:`qs-menu`});U.setAttribute(`role`,`group`),U.setAttribute(`aria-labelledby`,`quickSwitchHeading`),U.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let D of r){let T=O(`button`,{type:`button`},`<b>${D.name}</b><span>${D.consoles.length} consoles</span>`);T.dataset.division=D.key,T.setAttribute(`aria-haspopup`,`dialog`),D.consoles.some(Z=>Z[0]===M)&&T.classList.add(`qs-current`),T.addEventListener(`click`,()=>h(D.key)),U.querySelector(`.qs-divisions`).appendChild(T)}k.prepend(U),x()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,S):S(),{divisions:r,open:h}})();F.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Re=(function(){"use strict";let r=`fullscreenToggle`,E=`fullscreenNotice`,w={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},V=`
#${E} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${E}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,J=c.documentElement,O=!1,H=0,x=()=>c.fullscreenElement||c.webkitFullscreenElement||null,h=()=>x()!==null,S=()=>(typeof J.requestFullscreen==`function`||typeof J.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),k=()=>J.requestFullscreen?J.requestFullscreen({navigationUI:`hide`}):J.webkitRequestFullscreen(),M=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),U=(C,A)=>{C&&typeof C.catch==`function`&&C.catch(A)};function D(C,A={},m=``){let n=Object.assign(c.createElement(C),A);return m&&(n.innerHTML=m),n}function T(C,A=`info`){let m=c.getElementById(E);m||(m=D(`div`,{id:E}),c.body.appendChild(m)),m.setAttribute(`role`,A===`error`?`alert`:`status`),m.dataset.kind=A,m.textContent=C,m.hidden=!1,je(H),H=Ae(()=>{m.hidden=!0},7e3)}function Z(){O&&(O=!1,T(w.refused,`error`))}function I(){let C=c.getElementById(`menuDialog`);C?.open&&C.close()}function Q(){if(I(),!S()){T(w.unsupported,`error`);return}O=!0;try{U(k(),Z)}catch{Z()}}function _(){I();try{U(M(),()=>{})}catch{}}function te(){let C=c.getElementById(r);if(!C)return;let[A,m]=h()?w.exit:w.enter;C.querySelector(`b`).textContent=A,C.querySelector(`span`).textContent=m}function d(){h()&&O&&T(w.on),O=!1,te()}function N(){let C=c.getElementById(`menuMain`);if(!C||c.getElementById(r))return;c.head.appendChild(D(`style`,{textContent:V}));let A=D(`button`,{type:`button`,id:r},`<b></b><span></span>`);A.addEventListener(`click`,()=>h()?_():Q());let m=C.querySelector(`:scope > .qs-menu`);m?m.after(A):C.prepend(A),te(),c.addEventListener(`fullscreenchange`,d),c.addEventListener(`webkitfullscreenchange`,d),c.addEventListener(`fullscreenerror`,Z),c.addEventListener(`webkitfullscreenerror`,Z)}return typeof Fe<`u`&&Fe.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,N):N()),{isFullscreen:h,supported:S}})();F.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ie=(function(){"use strict";let r=`mps-app-mode`,E=`mpsBackToStations`,w=new URL(`../`,ze.href),V=new URL(`app/`,w).href,J=new Set([w.href,new URL(`index.html`,w).href]),O=d=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${d})`).matches;function H(){return O(`standalone`)||navigator.standalone===!0?!0:O(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function x(){try{return Pe.getItem(r)===`1`}catch{return!1}}function h(){try{Pe.setItem(r,`1`)}catch{}}let S=d=>d.startsWith(w.href);function k(d){if(!d.href||d.id===E)return!1;let N=d.href.split(`#`)[0];return J.has(N)?(d.href=V,d.removeAttribute(`target`),!0):d.target===`_blank`&&S(d.href)?(d.removeAttribute(`target`),!0):!1}let M=`
#${E} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${E}:hover, #${E}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${E} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function U(){let d=c.createElement(`a`);return d.id=E,d.href=V,d.setAttribute(`aria-label`,`Back to stations`),d.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,d}function D(d){if(d.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...d.childNodes].some(C=>C.nodeType===Node.TEXT_NODE&&C.textContent.trim()))return!0;let N=getComputedStyle(d);return(C=>C&&C!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(C))(N.backgroundColor)||N.backgroundImage!==`none`||parseFloat(N.borderTopWidth)>0||parseFloat(N.borderLeftWidth)>0}function T(d,N,Y,C){if(d.left<C.left||d.top<C.top||d.right>ne.innerWidth-C.right||d.bottom>ne.innerHeight-C.bottom)return!0;let A=[d.left+2,(d.left+d.right)/2,d.right-2],m=[d.top+2,(d.top+d.bottom)/2,d.bottom-2];for(let n of A)for(let e of m)for(let a of c.elementsFromPoint(n,e)){if(a===N||N.contains(a)||Y&&a.contains(Y))continue;if(a===c.documentElement||a===c.body)break;let s=a.getBoundingClientRect();if(!(s.width>=ne.innerWidth*.6||s.height>=ne.innerHeight*.6)&&D(a))return!0}return!1}function Z(d){let N=[d,...d.querySelectorAll(`*`)].filter(n=>n!==d||n.childElementCount===0).filter(n=>n.matches(`img, svg, canvas`)||[...n.childNodes].some(e=>e.nodeType===Node.TEXT_NODE&&e.textContent.trim())).map(n=>n.getBoundingClientRect()).filter(n=>n.width&&n.height);if(!N.length)return d.getBoundingClientRect();let Y=Math.min(...N.map(n=>n.left)),C=Math.max(...N.map(n=>n.right)),A=Math.min(...N.map(n=>n.top)),m=Math.max(...N.map(n=>n.bottom));return{left:Y,right:C,top:A,bottom:m,width:C-Y,height:m-A}}function I(){let d=c.createElement(`div`);d.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,c.body.appendChild(d);let N=getComputedStyle(d),Y={top:parseFloat(N.paddingTop)||0,right:parseFloat(N.paddingRight)||0,bottom:parseFloat(N.paddingBottom)||0,left:parseFloat(N.paddingLeft)||0};return d.remove(),Y}function Q(d){let N=d.offsetWidth,Y=d.offsetHeight,C=c.querySelector(`.brand`),A=I(),m=[];if(C){let e=Z(C),a=Math.max(A.top+8,e.top+(e.height-Y)/2);m.push({left:e.right+8,top:a},{left:e.left-8-N,top:a})}m.push({left:A.left+8,top:ne.innerHeight-A.bottom-Y-8},{left:A.left+8,top:A.top+8});for(let e of m){let a={left:e.left,top:e.top,right:e.left+N,bottom:e.top+Y};if(d.style.left=`${e.left}px`,d.style.top=`${e.top}px`,!T(a,d,C,A))return e}let n=m[m.length-2];return d.style.left=`${n.left}px`,d.style.top=`${n.top}px`,n}function _(){h(),c.querySelectorAll(`a[href]`).forEach(k),c.addEventListener(`click`,Y=>{let C=Y.target instanceof Element?Y.target.closest(`a[href]`):null;C&&k(C)},!0);let d=c.createElement(`style`);d.textContent=M,c.head.appendChild(d);let N=U();c.body.appendChild(N),Q(N),Se(`load`,()=>Q(N)),Ae(()=>Q(N),600),Se(`resize`,()=>Q(N)),Se(`orientationchange`,()=>Ae(()=>Q(N),200))}let te=H()||x();return te&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,_):_()),{active:te,picker:V}})();F.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var de=(function(){"use strict";let r={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},E=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],R=1e4,w=`shipsim.demo.combat`,V={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},J=()=>({critical:{},places:Object.fromEntries(Object.entries(V).filter(([,o])=>o).map(([o])=>[o,{raised:!0,strength:R}]))}),O=[],H=E.map(o=>o.key),x=h();function h(){try{let o=JSON.parse(he.getItem(w)||`null`);if(o&&typeof o==`object`)return{critical:o.critical||{},places:o.places||{}}}catch{}return J()}function S(){try{he.setItem(w,JSON.stringify(x))}catch{}k()}function k(){for(let o of O)try{o(x)}catch(i){console.error(i)}G()}ne.addEventListener(`storage`,o=>{o.key===w&&(x=h(),k())});let M=o=>r[o]??o,U=o=>E.find(i=>i.key===o),D=o=>(x.critical[o]||[]).filter(i=>U(o)?.effects.includes(i)),T=(o,i)=>D(o).includes(i),Z=o=>{let i=D(o);return i.length?`CRITICAL: ${i.map(M).join(`; `)}`:``},I=o=>o.filter(i=>D(i).length).map(i=>`CRITICAL \xB7 ${U(i).name}: ${D(i).map(M).join(`; `)}`);function Q(o,i){let f=(i||[]).filter($=>U(o)?.effects.includes($));f.length?x.critical[o]=f:delete x.critical[o],S()}function _(o,i){let f=D(o);Q(o,f.includes(i)?f.filter($=>$!==i):[...f,i])}function te(){x.critical={},S()}function d(o,i=3){let f=x.places[o];return!f||!f.raised&&f.strength>=R?null:{name:o,raised:!!f.raised,strength:f.strength,maxStrength:R,radiusKm:i}}let N=o=>{let i=`${Math.round(o.maxStrength>0?o.strength/o.maxStrength*100:0)}%`;return o.raised&&o.strength>0?`SHIELD UP ${i}`:o.raised?`SHIELD DRAINED`:`SHIELD DOWN ${i}`},Y=o=>{let i=d(o);return!!i&&i.raised&&i.strength>0};function C(o,i,f=R){x.places[o]={raised:!!i,strength:Math.max(0,Math.min(R,f))},S()}function A(o,i=!1){o in V||(V[o]=!!i,i&&!(o in x.places)?(x.places[o]={raised:!0,strength:R},S()):G())}function m$3(){x=J(),S()}function n(o){return O.push(o),()=>O.splice(O.indexOf(o),1)}function e(o){H=o.filter(U),G()}let a=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,s=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,g=null,u=``;function b(o,i={},f=``){let $=Object.assign(c.createElement(o),i);return f&&($.innerHTML=f),$}function z(o){let i=b(`div`,{className:`dc-comp`+(D(o.key).length?` dc-hit`:``)});i.dataset.component=o.key,i.appendChild(b(`b`,{textContent:o.name.toUpperCase()}));let f=b(`div`,{className:`dc-effects`});for(let $ of o.effects){let ee=b(`button`,{type:`button`,textContent:M($)});ee.dataset.effect=$,ee.setAttribute(`aria-pressed`,String(T(o.key,$))),ee.addEventListener(`click`,()=>_(o.key,$)),f.appendChild(ee)}return i.appendChild(f),i}function W(o){let i=x.places[o]||{raised:!1,strength:R},f=b(`div`,{className:`dc-comp`});f.dataset.place=o,f.appendChild(b(`b`,{textContent:`${o.toUpperCase()} \xB7 ${N(m(l({},i),{maxStrength:R}))}`}));let $=b(`div`,{className:`dc-effects`});for(let[ee,y,K]of[[`Raise`,!0,R],[`Drain`,!0,0],[`Lower`,!1,R]]){let ae=b(`button`,{type:`button`,textContent:ee});ae.dataset.shield=ee.toLowerCase(),ae.setAttribute(`aria-pressed`,String(!!i.raised===y&&i.strength===K)),ae.addEventListener(`click`,()=>C(o,y,K)),$.appendChild(ae)}return f.appendChild($),f}function G(){if(!g)return;let o=JSON.stringify([x,H,Object.keys(V)]);if(o===u)return;u=o;let i=g.querySelector(`.dc-list`),f=E.filter(y=>H.includes(y.key)),$=E.filter(y=>!H.includes(y.key)),ee=[...new Set([...Object.keys(V),...Object.keys(x.places)])];i.replaceChildren(...f.map(z),...$.length?[b(`h3`,{textContent:f.length?`OTHER COMPONENTS`:`COMPONENTS`}),...$.map(z)]:[],b(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...ee.map(W))}function P(){G(),c.getElementById(`menuDialog`)?.close(),g.open||g.showModal()}function l$2(){let o=c.getElementById(`menuMain`);if(!o||o.querySelector(`#openCritical`))return;c.head.appendChild(b(`style`,{textContent:a})),g=b(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),g.setAttribute(`aria-labelledby`,`criticalTitle`),g.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${s}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,g.querySelector(`.mhead button`).addEventListener(`click`,()=>g.close()),g.querySelector(`#criticalClear`).addEventListener(`click`,te),g.querySelector(`#criticalReset`).addEventListener(`click`,()=>{x.places=J().places,S()}),g.addEventListener(`click`,$=>{$.target===g&&g.close()}),c.body.appendChild(g);let i=b(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);i.setAttribute(`aria-haspopup`,`dialog`),i.addEventListener(`click`,P);let f=o.querySelector(`.qs-menu`);f?f.after(i):o.prepend(i)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,l$2):l$2();let j={EFFECTS:r,COMPONENTS:E,PLACE_MAX:R,text:M,component:U,critical:D,has:T,banner:Z,lines:I,set:Q,toggle:_,clearCritical:te,placeShield:d,placeShieldText:N,shielded:Y,setPlaceShield:C,registerPlace:A,reset:m$3,onChange:n,page:e,open:P};return ne.DemoCombat=j,j})();return ne.DemoCombat!==void 0&&(de=ne.DemoCombat),F.script(`Command/command.js`,{src:`command.js?v=20261121`}),(function(){"use strict";let{$:r,say:E}=be,R=Ce,w=[[`reactor`,`Reactor`,40],[`warp`,`Warp drive`,30],[`impulse`,`Impulse engine`,20],[`shields`,`Shield generator`,25],[`life`,`Life support`,15],[`array`,`Phaser array`,12],[`cannon`,`Phase cannon`,12],[`torpedo`,`Torpedo launcher`,15],[`sensors`,`Sensors`,10],[`comms`,`Communications`,8],[`transporter`,`Transporter`,18],[`nav`,`Navigation computer`,10]],V={warp:40,shields:65,array:20,sensors:80};function J(){return{online:!0,dots:[{id:1,state:`repairing`,battery:.72,assignment:`array`,location:`array`,beamTo:``,beamLeft:0},{id:2,state:`beaming`,battery:1,assignment:`warp`,location:`bay`,beamTo:`warp`,beamLeft:6},{id:3,state:`charging`,battery:.45,assignment:`warp`,location:`bay`,beamTo:``,beamLeft:0},{id:4,state:`ready`,battery:1,assignment:``,location:`bay`,beamTo:``,beamLeft:0}],components:w.map(([p,v,q])=>({key:p,name:v,integrity:V[p]??100,seconds:q*60}))}}let O=J(),H=ve.read(),x={reactor:`reactor`,warp:`warp`,impulse:`impulse`,shields:`shields`,array:`EBW1`,cannon:`EPW1`,torpedo:`TPD1`,sensors:`srs`,comms:`comms`,transporter:`transporter`,nav:`navigation`};de.page([...Object.values(x),`repair`]);let h=t=>x[t]?de.critical(x[t]):[],S=t=>t.map(p=>`<em class="crit" data-effect="${d(p)}" title="${d(de.text(p))}">${d(de.text(p).split(` — `)[0])}</em>`).join(``),k=!0,M=!1;function U(t){for(let p of t.components){let v=t.dots.filter(q=>q.assignment===p.key).length;p.left=v&&p.integrity<100?(100-p.integrity)/100*p.seconds/v:null}return t}let D=()=>H??U(O),T=()=>H?H.continued?`continued`:`live`:`stand-in`,Z={live:{light:`Live from DOT Bay Control`,note:`Live from DOT Bay Control.`,demo:`DOT Bay Control is open and reporting: damage the ship there.`},continued:{light:`DOT Bay Control closed: its last report, repairs continuing`,note:`DOT Bay closed · repairs continuing from its last report`,demo:`DOT Bay Control is closed: its last report carries on. Damage the ship there.`},"stand-in":{light:`Stand-in: DOT Bay Control is closed`,note:`Stand-in ship: open DOT Bay Control in this browser for the live bay.`,demo:`Showing the stand-in ship.`}},I=(t,p)=>{let v=r(t);v.textContent!==p&&(v.textContent=p)},Q=t=>{let p=Math.ceil(t),v=Math.floor(p/3600),q=Math.floor(p%3600/60),L=p%60;return v?`${v}h ${String(q).padStart(2,`0`)}m`:q?`${q}m ${String(L).padStart(2,`0`)}s`:`${L}s`},_=t=>t<99.999999999,te=t=>_(t)?t>=50?`warn`:`bad`:`ok`,d=t=>String(t).replace(/[&<>"]/g,p=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[p]),N={ready:`READY`,charging:`CHARGING`,beaming:`BEAMING`,repairing:`REPAIRING`,stranded:`STRANDED`,disabled:`OUT OF ACTION`,maintaining:`MAINTAINING`,"standing-by":`STANDING BY`},Y=(t,p,v)=>t.state===`beaming`?t.beamTo===`bay`?`BEAMING HOME`:`BEAMING OUT`:t.state===`ready`&&!v?`NO POWER`:t.state===`ready`&&t.assignment&&!p?`WAITING`:N[t.state]??`—`;function C(t){let v=de.has(`repair`,`dot-count-halved`)&&!t.dots.some(X=>X.state===`disabled`)?Math.floor(t.dots.length/2):0,q=t.powered!==!1,L=t.dots.map((X,ue)=>{if(ue>=t.dots.length-v)return m(l({},X),{state:`disabled`,assignment:``,location:`bay`,beamTo:``,beamLeft:0});let ie=t.components.find(me=>me.key===X.location);return X.state===`repairing`&&ie&&(!q||ie.integrity<=0)?m(l({},X),{state:`standing-by`}):X.state===`repairing`&&ie&&!_(ie.integrity)?m(l({},X),{state:`maintaining`}):X});return m(l({},t),{powered:q,dots:L})}let A=t=>t.state===`repairing`||t.state===`maintaining`||t.state===`standing-by`||t.state===`stranded`||t.state===`beaming`&&t.beamTo!==`bay`;function m$4(t,p){return t.state===`disabled`?`Bay critical damage`:t.state===`repairing`||t.state===`maintaining`||t.state===`standing-by`?`At ${p(t.location)}`:t.state===`stranded`?`Stranded at ${p(t.location)}`:t.state===`beaming`?t.beamTo===`bay`?`To the bay \xB7 ${Q(t.beamLeft)}`:`To ${p(t.beamTo)} \xB7 ${Q(t.beamLeft)}`:t.assignment?`In the bay \xB7 next ${p(t.assignment)}`:`In the bay`}function n(){let t=C(D()),p=B=>t.components.find(re=>re.key===B)?.name??B,v=t.components.filter(B=>_(B.integrity)),q=v.slice().sort((B,re)=>B.integrity-re.integrity)[0],L=t.dots.filter(A).length;I(`damageCount`,String(v.length)),I(`deployedCount`,`${L} of ${t.dots.length}`),I(`worstName`,q?`${q.name} ${Math.floor(q.integrity)}%`:`All OK`),r(`statusStrip`).dataset.level=v.length?q.integrity<50?`bad`:`warn`:`ok`,r(`statusStrip`).setAttribute(`aria-label`,`Ship status: ${v.length} damaged, ${L} DOTs out${q?`, worst ${q.name} at ${Math.floor(q.integrity)}%`:``}${H?H.continued?` (continued)`:``:` (stand-in)`}`),r(`sourceLight`).dataset.level=T(),r(`sourceLight`).title=Z[T()].light,r(`statusBadge`).hidden=!v.length,I(`statusBadge`,String(v.length));let X=t.dots.length>0;I(`dotsChip`,X?t.online?t.powered?`${L} DEPLOYED`:`NO POWER`:`BAY OFFLINE`:`NO REPAIR BAY`),r(`dotsChip`).dataset.level=!X||!t.online||!t.powered?`bad`:L?`busy`:`ok`;let ue=r(`dotGrid`),ie=JSON.stringify([t.online,t.powered,t.dots.map(B=>[B.state,B.beamTo,B.location,B.assignment,Math.round(B.battery*100),Math.ceil(B.beamLeft)])]);ue.dataset.key!==ie&&(ue.dataset.key=ie,ue.innerHTML=t.dots.map(B=>{let re=Math.round(B.battery*100);return`<div class="dot-card" data-state="${B.state}" data-out="${A(B)}"><div class="drow"><i class="dnum">${B.id}</i><b>${Y(B,t.online,t.powered)}</b></div><span class="dwhere">${d(m$4(B,p))}</span><div class="drow battery"><div class="bar"><i style="width:${re}%" data-level="${re<20?`low`:`ok`}"></i></div><small>${re}%</small></div></div>`}).join(``)),I(`componentsChip`,v.length?`${v.length} DAMAGED`:`ALL OK`),r(`componentsChip`).dataset.level=v.length?`warn`:`ok`;let me=t.components.slice().sort((B,re)=>B.integrity-re.integrity||B.name.localeCompare(re.name)),le=r(`componentList`),ge=l$3(t),ke=JSON.stringify(me.map(B=>[B.key,Math.floor(B.integrity*10),t.dots.filter(re=>re.assignment===B.key).map(re=>re.id+re.state),Math.ceil(B.left??-1),h(B.key),ge.find(re=>re.key===B.key)?.units??0]));le.dataset.key!==ke&&(le.dataset.key=ke,le.innerHTML=me.map(B=>{let re=t.dots.filter(xe=>xe.assignment===B.key),He=_(B.integrity),Te=ge.find(xe=>xe.key===B.key),Ve=Te?`<i class="station-chip" data-station-slot="${d(B.key)}" title="Station drones: ${Te.units} unit${Te.units===1?``:`s`}, ${Te.rate.toFixed(2)}% a second \u2014 not under crew control">S${Te.units}</i>`:``,Ue=re.map(xe=>`<i data-state="${xe.state}" title="DOT ${xe.id}">${xe.id}</i>`).join(``)+Ve||(He?`No DOTs`:`OK`),$e=h(B.key),Ge=$e.length?`<div class="crits" data-critical-of="${d(B.key)}">${S($e)}</div>`:``,Ye=B.left!=null?`${Q(B.left)} left`:He?`${Q((100-B.integrity)/100*B.seconds)} for one DOT`:``;return`<li data-level="${te(B.integrity)}" data-component="${d(B.key)}" data-critical="${$e.length>0}"><div class="crow"><span class="cname">${d(B.name)}</span><b>${Math.floor(B.integrity)}%</b></div><div class="bar"><i style="width:${B.integrity}%"></i></div>${Ge}<div class="crow sub"><span class="cdots">${Ue}</span><span>${Ye}</span></div></li>`}).join(``)),W(t),j(t,ge),I(`sourceNote`,Z[T()].note),r(`sourceNote`).dataset.level=T(),pe()}let e={forward:`FORWARD`,starboard:`STARBOARD`,aft:`AFT`,port:`PORT`},a={pulse:`PULSE`,beam:`BEAM`,torpedo:`TORPEDO`,shieldonly:`SHIELD ONLY`},s=[[`ZLX01A`,`Black Pearl`],[`ZLX02C`,`Red Meridian`],[`ASH-07`,`Ash Corsair Viper`],[`ASH-11`,`Ash Corsair Talon`]],g=()=>({integrity:2400,integrityMax:2400,lastHit:null,hostiles:[]}),u=g(),b=-1,z=()=>u.integrity<=0;function W(t){let p=Math.max(0,Math.min(100,u.integrity/u.integrityMax*100)),v=z()?`bad`:p>=75?`ok`:p>=25?`warn`:`bad`;I(`hullValue`,`${Math.floor(p)}%`),I(`hullPoints`,`${u.integrity.toFixed(0)} of ${u.integrityMax.toFixed(0)}`),I(`hullChip`,z()?`DESTROYED`:v===`ok`?`SOUND`:v===`warn`?`DAMAGED`:`CRITICAL`),r(`hullChip`).dataset.level=v,r(`hullPanel`).dataset.level=v,r(`hullFill`).style.width=`${p}%`;let q=u.hostiles;r(`hostileRow`).hidden=!q.length,I(`hostileCount`,String(q.length)),I(`hostileNames`,q.slice(0,3).map(le=>le.name||le.registry).join(`, `)+(q.length>3?` +${q.length-3}`:``));let L=u.lastHit;I(`lastHitAgo`,L?`${Q(Math.max(0,(we.now()-L.at)/1e3))} AGO`:`—`),L&&L.at!==b&&(b>=0&&(r(`hullPanel`).classList.remove(`hit`),r(`hullPanel`).offsetWidth,r(`hullPanel`).classList.add(`hit`)),b=L.at),r(`lastHitShake`).hidden=!L?.shake;let X=r(`lastHitRows`),ue=JSON.stringify([L,t.components.length]);if(X.dataset.key===ue)return;if(X.dataset.key=ue,!L){X.innerHTML=`<p class="none">No hits taken.</p>`;return}let ie=L.component?t.components.find(le=>le.key===L.component)?.name??L.component:null;X.innerHTML=[[`SIDE`,e[L.side]??L.side.toUpperCase()],[`FIRED`,`${d(L.byName||L.by)} \xB7 ${a[L.kind]??d(L.kind.toUpperCase())}`],[`SHIELD STOPPED`,`${L.shieldStopped.toFixed(1)} KD`],[`HULL DAMAGE`,`${L.hullDamage.toFixed(1)} KD`,L.hullDamage>0?`bad`:``],[`COMPONENT`,ie?`${d(ie)} \u2212${L.componentDamage.toFixed(1)}`:`None`,ie?`warn`:``]].map(([le,ge,ke])=>`<div${ke?` data-level="${ke}"`:``}><dt>${le}</dt><dd>${ge}</dd></div>`).join(``)+(L.critical?`<div class="hit-critical" data-level="bad"><dt>CRITICAL</dt><dd>${S([L.critical])}</dd></div>`:``),X.title=L.critical?de.text(L.critical):``}function G(t={}){let[p,v]=s[Math.floor(Math.random()*s.length)],q=t.kind??(Math.random()<.5?`pulse`:`beam`),L=t.hullDamage??Math.round((q===`torpedo`?120+Math.random()*120:20+Math.random()*80)*10)/10,X={at:we.now(),by:t.by??p,byName:t.byName??(t.by?``:v),kind:q,side:t.side??[`forward`,`starboard`,`aft`,`port`][Math.floor(Math.random()*4)],shieldStopped:t.shieldStopped??Math.round((q===`torpedo`?60:30+Math.random()*60)*10)/10,hullDamage:L,shake:t.shake??q===`torpedo`,component:null,componentDamage:0,critical:null},ue=D().components,ie=t.component!==void 0?t.component:L>0&&Math.random()<.7?ue[Math.floor(Math.random()*ue.length)].key:null;if(ie){X.component=ie,X.componentDamage=t.componentDamage??Math.round(L*.25*10)/10;let me=O.components.find(ke=>ke.key===ie);me&&!H&&(me.integrity=Math.max(0,Math.round((me.integrity-X.componentDamage)*10)/10));let le=de.component(x[ie])?.effects??[],ge=t.critical!==void 0?t.critical:le.length&&Math.random()<.4?le[Math.floor(Math.random()*le.length)]:null;ge&&le.includes(ge)&&(X.critical=ge,de.has(x[ie],ge)||de.toggle(x[ie],ge))}return u.integrity=Math.max(0,u.integrity-L),u.lastHit=X,u.hostiles.some(me=>me.registry===X.by)||u.hostiles.push({registry:X.by,name:X.byName}),n(),X}let P={name:`Earth Orbital Station`,multiplier:2,unitRate:.05,units:2};function l$3(t){return M?t.components.filter(p=>_(p.integrity)&&p.integrity>0).map(p=>({key:p.key,name:p.name,units:P.units,rate:P.unitRate*P.units*P.multiplier})):[]}function j(t,p){if(r(`stationPanel`).hidden=!M,!M)return;I(`stationChip`,`\xD7${P.multiplier}`),I(`stationNote`,`${P.name} \u2014 not under crew control`);let v=r(`stationList`),q=JSON.stringify(p.map(L=>[L.key,L.units,L.rate]));v.dataset.key!==q&&(v.dataset.key=q,v.innerHTML=p.map(L=>`<li data-station-slot="${d(L.key)}"><span class="cname">${d(L.name)}</span><span class="sunits">${L.units} unit${L.units===1?``:`s`}</span><b>${L.rate.toFixed(2)}%/s</b></li>`).join(``)||`<li class="sidle">Standing by: nothing to repair.</li>`)}function o(t){if(!(!M||H))for(let p of l$3(U(O))){let v=O.components.find(q=>q.key===p.key);v.integrity=Math.min(100,v.integrity+p.rate*t)}}let i=Le.create({onChange:$}),f=R.read();function $(t=R.read()){f=t,c.querySelectorAll(`[data-view-mode]`).forEach(v=>v.setAttribute(`aria-pressed`,String(v.dataset.viewMode===f.mode))),I(`modeChip`,{srs:`SHORT RANGE`,lrs:`LONG RANGE`,dual:`BOTH`,none:`SCOPE ONLY`}[f.mode]);let p=R.FILTERS.filter(([v])=>f.labels[v]).length;I(`labelsChip`,p===R.FILTERS.length?`ALL ON`:p?`${p} OF ${R.FILTERS.length} ON`:`ALL OFF`),[...r(`labelGrid`).children].forEach(v=>v.setAttribute(`aria-pressed`,String(f.labels[v.dataset.label]))),r(`labelsOn`).disabled=p===R.FILTERS.length,r(`labelsOff`).disabled=!p;for(let v of[`srs`,`lrs`])I(v+`RangeChip`,R.rangeLabel(v,f[v])),[...r(v+`Ranges`).children].forEach(q=>q.setAttribute(`aria-pressed`,String(q.dataset.range===f[v])))}function ee(t,p){$(R.write(t)),p&&E(p)}c.querySelectorAll(`[data-view-mode]`).forEach(t=>{t.onclick=()=>ee({mode:t.dataset.viewMode},`View screen: ${R.modeLabel(t.dataset.viewMode)}.`)}),r(`labelGrid`).replaceChildren(...R.FILTERS.map(([t,p])=>{let v=Object.assign(c.createElement(`button`),{type:`button`,className:`toggle light`});return v.innerHTML=`<i aria-hidden="true"></i>${p}`,v.dataset.label=t,v.onclick=()=>ee({labels:{[t]:!f.labels[t]}}),v}));for(let[t,p,v]of[[`srs`,R.SRS_RANGES,`Short-range`],[`lrs`,R.LRS_RANGES,`Long-range`]])r(t+`Ranges`).replaceChildren(...p.map(([q,L])=>{let X=Object.assign(c.createElement(`button`),{type:`button`,textContent:L});return X.dataset.range=q,X.onclick=()=>ee({[t]:q},`${v} scanner on the view screen: ${L}.`),X}));let y=t=>Object.fromEntries(R.FILTERS.map(([p])=>[p,t]));r(`labelsOn`).onclick=()=>ee({labels:y(!0)},`View screen labels on.`),r(`labelsOff`).onclick=()=>ee({labels:y(!1)},`View screen labels off.`),R.subscribe(t=>$(t));let K=[`status`,`view`,`range`,`labels`],ae=`xmps-command-tab`;function ye(t){K.includes(t)||(t=`status`);for(let p of K)r(p+`Tab`).hidden=p!==t,r(p+`TabBtn`).setAttribute(`aria-selected`,String(p===t)),r(p+`TabBtn`).tabIndex=p===t?0:-1;t===`view`&&i.render();try{he.setItem(ae,t)}catch{}}c.querySelectorAll(`[data-tab]`).forEach(t=>t.onclick=()=>ye(t.dataset.tab)),r(`statusTabBtn`).parentElement.addEventListener(`keydown`,t=>{let p={ArrowRight:1,ArrowLeft:-1}[t.key];if(!p)return;let v=K[(K.findIndex(q=>r(q+`TabBtn`).getAttribute(`aria-selected`)===`true`)+p+K.length)%K.length];ye(v),r(v+`TabBtn`).focus()}),r(`statusStrip`).onclick=()=>ye(`status`),be.wireDialogs();function ce(t){r(`menuMain`).hidden=t!==`main`,r(`demoControls`).hidden=t!==`demo`,r(`menuBack`).hidden=t===`main`,I(`menuTitle`,t===`main`?`MENU`:`DEMO CONTROLS`),pe()}r(`menuBtn`).onclick=()=>(ce(`main`),be.openDialog(`menuDialog`)),r(`openDemoControls`).onclick=()=>ce(`demo`),r(`menuBack`).onclick=()=>ce(`main`);function pe(){if(!(!r(`menuDialog`).open||r(`demoControls`).hidden)){I(`demoSource`,Z[T()].demo);for(let t of[`demoDamage`,`demoRepair`,`demoReset`,`demoBayPower`])r(t).disabled=!!H;r(`demoDock`).setAttribute(`aria-pressed`,String(M)),r(`demoBayPower`).setAttribute(`aria-pressed`,String(k))}}r(`demoHit`).onclick=()=>{let t=G();E(`Hit ${e[t.side].toLowerCase()} by ${t.byName}: ${t.hullDamage.toFixed(1)} KD to the hull${t.critical?` — critical damage`:``}.`)},r(`demoTorpedo`).onclick=()=>{let t=G({kind:`torpedo`});E(`Torpedo hit by ${t.byName}: ${t.hullDamage.toFixed(1)} KD to the hull.`)},r(`demoHullRepair`).onclick=()=>{u=g(),E(`Hull repaired; no hostiles in contact.`),n()},r(`demoDock`).onclick=()=>{M=!M,E(M?`Docked at Earth Orbital Station: its drones repair the ship.`:`Undocked: the station drones stay behind.`),n()},r(`demoBayPower`).onclick=()=>{k=!k,O.powered=k,E(k?`Repair bay powered.`:`Repair bay without power: the DOTs stand by.`),n()},r(`demoDamage`).onclick=()=>{let t=O.components[Math.floor(Math.random()*O.components.length)];t.integrity=Math.max(0,Math.round(t.integrity-20-Math.random()*40)),E(`${t.name} damaged: ${t.integrity}% integrity.`),n()},r(`demoRepair`).onclick=()=>{for(let t of O.components)t.integrity=100;u=g();for(let t of O.dots)Object.assign(t,{state:`ready`,battery:1,assignment:``,location:`bay`,beamTo:``,beamLeft:0});E(`Stand-in ship repaired.`),n()},r(`demoReset`).onclick=()=>{O=J(),O.powered=k=!0,u=g(),M=!1,E(`Stand-in ship reset.`),n()},ve.subscribe(t=>(H=t,n())),Me(()=>{H=ve.read(),o(1),n()},1e3),de.onChange(()=>n());let se=`status`;try{se=he.getItem(ae)||`status`}catch{}ye(se),n(),$(),be.startClock(),be.guardTouch(),c.addEventListener(`gesturestart`,t=>t.preventDefault()),c.addEventListener(`dblclick`,t=>t.preventDefault(),{passive:!1}),ne.CommandControl={state:()=>structuredClone({ship:D(),live:!!H,view:R.read(),tab:K.find(t=>!r(t+`Tab`).hidden)}),showTab:ye,refresh(){H=ve.read(),n()},camera:i,takeHit:G,dock(t){M=!!t,n()},bayPower(t){k=O.powered=!!t,n()},hull:()=>structuredClone(u),setIntegrity(t,p){let v=O.components.find(q=>q.key===t);v&&(v.integrity=p),n()}}})(),ne.CommandControl!==void 0&&(Oe=ne.CommandControl),{ConsoleUI:[()=>be,r=>{be=r}],ViewScreenSettings:[()=>Ce,r=>{Ce=r}],DotBayReport:[()=>ve,r=>{ve=r}],TacticalCamera:[()=>Le,r=>{Le=r}],Habitability:[()=>De,r=>{De=r}],QuickSwitch:[()=>Ne,r=>{Ne=r}],FullscreenMenu:[()=>Re,r=>{Re=r}],AppShell:[()=>Ie,r=>{Ie=r}],DemoCombat:[()=>de,r=>{de=r}],CommandControl:[()=>Oe,r=>{Oe=r}]}}export{ut as background,bt as css,mt as folder,ft as markup,ht as rootAttributes,yt as run,vt as scripts,pt as slug,gt as webgl};