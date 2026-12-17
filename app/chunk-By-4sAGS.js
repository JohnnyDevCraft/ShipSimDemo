import{n as m,t as l}from"./main-6MZKFHXQ.js";var pt=`Docking`;var ut=`docking`;var mt=!1;var gt=!1;var ft={class:`docking`};var ht=`/* Shared/console.css */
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

/* Docking/styles.css */
/* Docking Control. The shared console look is in ../Shared/console.css; this adds the berth schematic (in the
   drawing style of Battery and Reactor Control), the berth and services panels, and the dialogs. Landscape only. */
:root { --left-w: 17rem; --right-w: 17rem; --advisory-h: 2.4rem; }
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.thead h2, .thead small { white-space: nowrap; }
.thead { gap: 0.6rem; }
.dock-state span { white-space: nowrap; }
[data-level="ok"].dock-state, .chip[data-level="ok"], b[data-level="ok"] { color: var(--green); }
[data-level="busy"].dock-state, .chip[data-level="busy"], b[data-level="busy"] { color: var(--cyan); }
[data-level="off"].dock-state, .chip[data-level="off"], b[data-level="off"] { color: var(--muted); }
.light { flex: none; width: 0.6rem; height: 0.6rem; border-radius: 50%; background: #3d4f63; }
.light[data-state="on"] { background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.light[data-state="busy"] { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }

.mps-console.docking {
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
.s-value[data-state="station"] { fill: #e0d0ff; }
.s-value-sm { fill: #e8fff8; font-size: 16px; font-weight: 600; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; }
.station-body { fill: url(#stationShade); }
.s-glass { fill: none; stroke: rgba(150, 210, 255, 0.35); stroke-width: 1.5; }
.s-backing { fill: rgba(2, 8, 18, 0.84); stroke: var(--edge-soft); stroke-width: 1.5; }
.s-divider { fill: none; stroke: var(--edge-soft); stroke-width: 1.5; }
.s-channel { fill: #020a14; }
.hull { fill: url(#hullShade); stroke: #4b86b8; stroke-width: 2; }
.winch { fill: #0d2440; stroke: #4b86b8; stroke-width: 2; }
#hardpoints circle { fill: #0d2440; stroke: #7cb6e8; stroke-width: 2; }
.lamp { fill: #3d4f63; }
.lamp[data-state="on"] { fill: var(--green); filter: drop-shadow(0 0 5px var(--green)); }
.lamp[data-state="busy"] { fill: var(--amber); filter: drop-shadow(0 0 5px var(--amber)); }

/* Mooring lines: amber while tensioning or slack, green when engaged, hidden when stowed. */
#moorings path { fill: none; stroke-width: 5; stroke-linecap: round; transition: stroke 0.3s; }
#moorings path[data-state="stowed"] { display: none; }
#moorings path[data-state="tension"], #moorings path[data-state="slack"] { stroke: var(--amber); stroke-dasharray: 10 8; filter: drop-shadow(0 0 4px rgba(255, 182, 72, 0.6)); }
#moorings path[data-state="engaged"] { stroke: var(--green); filter: drop-shadow(0 0 4px rgba(79, 224, 141, 0.6)); }
/* Clamp jaws reach out from the collar onto the port. */
#moorings rect { stroke-width: 2; transition: x 0.3s, fill 0.3s; }
#moorings rect[data-state="open"] { fill: #1b3047; stroke: #3d5875; }
#moorings rect[data-state="locking"], #moorings rect[data-state="releasing"] { fill: #6b4a12; stroke: var(--amber); }
#moorings rect[data-state="locked"] { fill: #1f6b45; stroke: var(--green); filter: drop-shadow(0 0 4px rgba(79, 224, 141, 0.6)); }
/* The gangway fills as it pressurizes. */
#gangwayTube { --fill: 0; fill: rgba(2, 8, 18, 0.7); stroke: #3d5875; stroke-width: 2; }
#gangwayTube[data-state="pressurizing"], #gangwayTube[data-state="sealing"] { fill: color-mix(in srgb, #ffb648 calc(var(--fill) * 45%), rgba(2, 8, 18, 0.7)); stroke: var(--amber); }
#gangwayTube[data-state="open"] { fill: rgba(79, 224, 141, 0.28); stroke: var(--green); filter: drop-shadow(0 0 5px rgba(79, 224, 141, 0.5)); }
/* The umbilical pays out from our reel. */
.tube { fill: none; stroke: #4e6f8f; stroke-width: 26; stroke-linecap: round; }
.tube[data-state="connected"] { stroke: #5b84aa; }
.s-stream { fill: none; stroke-width: 6; stroke-linecap: round; stroke-dasharray: 8 16; transition: opacity 0.3s; }
.s-stream.fuel { stroke: #ffc35a; filter: drop-shadow(0 0 4px #ffb648); }
.s-stream.station { stroke: #c5a8f0; filter: drop-shadow(0 0 4px #c5a8f0); }
.s-stream.idle { opacity: 0; }
#tankFill { fill: url(#fuelLevel); filter: drop-shadow(0 0 8px rgba(255, 182, 72, 0.5)); transition: y 0.3s, height 0.3s; }
#tankFill[data-level="low"] { fill: #c0392b; }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.berth, .services { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.rows dt { flex: none; }
.rows dd { min-width: 0; overflow-wrap: anywhere; text-align: right; }
.rows div { padding: 0.38rem 0; }
.rows dd { font-size: 0.8rem; }
.group, .service { display: grid; gap: 0.45rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.ghead { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; }
.ghead b { font-size: 0.74rem; letter-spacing: 0.08em; font-weight: 600; white-space: nowrap; }
.lamps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; }
.lamp-cell { display: flex; align-items: center; justify-content: center; gap: 0.35rem; padding: 0.35rem 0; border: 1px solid var(--edge-soft); border-radius: 0.45rem; font-size: 0.66rem; letter-spacing: 0.08em; color: var(--muted); }
.service .sub { font-size: 0.66rem; color: var(--muted); letter-spacing: 0.04em; }
.fuel-bar i { background: linear-gradient(90deg, #c47a12, #ffd27a); box-shadow: 0 0 0.6rem rgba(255, 182, 72, 0.5); }
.fuel-bar i[data-level="low"] { background: var(--red); box-shadow: 0 0 0.6rem var(--red); }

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
.advisory[data-level="busy"] { color: var(--cyan); border-color: rgba(79, 214, 255, 0.5); }
.advisory[data-level="off"] { color: var(--muted); }
.dock { padding: 0.75rem 2.1rem 0; }
/* The panels sit at the top; the columns stop above the bottom bar, which is wider than the gap between them. */
.col.left, .col.right { bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); }
.dock button { min-width: 5.6rem; }
.dock button[data-level="on"] { color: var(--green); }
.dock button[data-level="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[data-level="busy"] { color: var(--cyan); }
.dock button[data-level="busy"] .ring { border-color: var(--cyan); animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { box-shadow: 0 0 1.1rem var(--glow); } 50% { box-shadow: 0 0 0.3rem var(--glow); } }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#logDialog { width: min(40rem, 94vw); }
.log { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.4rem; max-height: calc(55 * var(--mps-vh, 1dvh)); overflow: auto; }
.log li { display: grid; grid-template-columns: auto 1fr; gap: 0.9rem; padding: 0.5rem 0.7rem; border: 1px solid var(--edge-soft); border-radius: 0.5rem; font-size: 0.82rem; }
.log time { color: var(--cyan); font-variant-numeric: tabular-nums; }
.log .empty { display: block; color: var(--muted); }

/* Clearance, the station's repair drones and critical damage (the live console's additions). */
.rows dd[data-level="ok"] { color: var(--green); }
.rows dd[data-level="warn"] { color: var(--amber); }
.station-repair[hidden] { display: none; }
.repair-list { margin: 0.3rem 0; padding: 0; list-style: none; display: grid; gap: 0.2rem; font-size: 0.72rem; }
.repair-list li { display: flex; justify-content: space-between; gap: 0.5rem; color: var(--text); }
.repair-list li b { color: var(--green); font-weight: 600; white-space: nowrap; }
.crit-banner { margin: 0.4rem 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 0.5rem; background: rgba(255, 79, 79, 0.14); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
.station-repair .sub { font-size: 0.66rem; color: var(--muted); letter-spacing: 0.04em; }
.station-repair { border-bottom: 0; padding-bottom: 0; }
.switch-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.2rem 0.8rem; }
`;var bt=`<!-- The berth, side on: the station and its docking collar on the left, our ship's bow port on the right. -->
<svg id="schematic" viewBox="0 0 1000 760" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The station's docking collar on the left and our ship's bow port on the right, joined by mooring lines, clamps, the gangway and the umbilical">
  <defs>
    <linearGradient id="hullShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4166"/><stop offset=".5" stop-color="#0b2240"/><stop offset="1" stop-color="#142f50"/></linearGradient>
    <linearGradient id="stationShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1d33"/><stop offset="1" stop-color="#173658"/></linearGradient>
    <linearGradient id="fuelLevel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#c47a12"/></linearGradient>
    <clipPath id="tankClip"><rect x="806" y="312" width="52" height="136" rx="10"/></clipPath>
  </defs>

  <!-- Station -->
  <g id="station">
    <text class="s-label" x="135" y="44" text-anchor="middle">STATION</text>
    <rect x="20" y="60" width="230" height="640" rx="18" class="s-shell station-body"/>
    <path d="M40 140H230M40 260H230M40 500H230M40 620H230" class="s-divider"/>
    <text id="stationName" class="s-caption" x="135" y="100" text-anchor="middle">EARTH ORBITAL STATION</text>
    <text id="berthName" class="s-value-sm" x="135" y="122" text-anchor="middle">BERTH 3</text>
    <!-- Mooring winches -->
    <g id="winches"><circle cx="232" cy="170" r="11" class="winch"/><circle cx="232" cy="228" r="11" class="winch"/><circle cx="232" cy="532" r="11" class="winch"/><circle cx="232" cy="590" r="11" class="winch"/></g>
    <!-- Service socket -->
    <rect x="186" y="610" width="64" height="70" rx="10" class="s-backing socket"/>
    <text class="s-caption" x="218" y="702" text-anchor="middle">SERVICES</text>
    <circle id="socketLamp" cx="218" cy="645" r="9" class="lamp"/>
    <!-- Docking collar -->
    <rect x="250" y="312" width="86" height="136" rx="10" class="s-shell collar"/>
    <rect x="262" y="345" width="74" height="70" rx="6" class="s-channel"/>
    <text class="s-caption" x="293" y="300" text-anchor="middle">COLLAR</text>
  </g>

  <!-- Moorings, clamps, gangway and umbilical are drawn between the two; the ship slides in and out. -->
  <g id="moorings"></g>
  <g id="gangway"><rect id="gangwayTube" x="336" y="350" width="84" height="60" rx="6"/><text id="gangwayLabel" class="s-caption" x="378" y="436" text-anchor="middle">GANGWAY</text></g>
  <g id="umbilicalArm">
    <path id="umbilicalTube" class="tube"/>
    <path id="fuelStream" class="s-stream thin fuel idle"/>
    <path id="powerStream" class="s-stream thin station idle"/>
  </g>

  <g id="ship">
    <text class="s-label" x="712" y="246" text-anchor="middle">TNS VIGILANT</text>
    <path d="M440 330Q440 292 486 286L956 268Q986 268 986 300V460Q986 492 956 492L486 474Q440 468 440 430Z" class="hull"/>
    <path d="M520 300V460M640 296V464M760 292V468" class="s-divider"/>
    <rect x="420" y="336" width="26" height="88" rx="6" class="s-shell port"/>
    <text class="s-caption" x="520" y="512" text-anchor="middle">BOW PORT</text>
    <!-- Hardpoints for the mooring lines -->
    <g id="hardpoints"><circle cx="520" cy="292" r="7"/><circle cx="640" cy="288" r="7"/><circle cx="520" cy="470" r="7"/><circle cx="640" cy="474" r="7"/></g>
    <!-- Umbilical reel -->
    <circle cx="566" cy="452" r="16" class="s-backing reel"/><circle id="reelLamp" cx="566" cy="452" r="6" class="lamp"/>
    <!-- Fuel tank -->
    <text class="s-caption" x="832" y="302" text-anchor="middle">FUEL</text>
    <rect x="806" y="312" width="52" height="136" rx="10" class="s-backing"/>
    <rect id="tankFill" x="806" y="312" width="52" height="136" clip-path="url(#tankClip)"/>
    <rect x="806" y="312" width="52" height="136" rx="10" class="s-glass"/>
    <text id="tankPercent" class="s-value-sm" x="832" y="470" text-anchor="middle">\u2014</text>
    <!-- Ship bus -->
    <text class="s-caption" x="700" y="372" text-anchor="middle">SHIP BUS</text>
    <text id="busPower" class="s-value" x="700" y="402" text-anchor="middle">\u2014</text>
  </g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">DOCKING CONTROL</div>
    <div class="scan-caption" id="caption">BOW DOCKING PORT \xB7 STATION SERVICES OVER THE UMBILICAL</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state dock-state" id="stateBox" title="Docking state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h6M15 12h6M9 7h6v10H9z"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the berth -->
<div class="col left">
  <section class="panel berth" aria-label="Berth">
    <div class="thead"><h2>BERTH</h2><small id="berthState" class="chip">\u2014</small></div>
    <dl class="rows">
      <div><dt>STATION</dt><dd id="stationRow">\u2014</dd></div>
      <div><dt>PORT CONTACT</dt><dd id="contactRow">\u2014</dd></div>
      <div><dt>CLEARANCE</dt><dd id="clearanceRow">\u2014</dd></div>
    </dl>
    <div class="group"><div class="ghead"><small>MOORINGS</small><b id="mooringCount">\u2014</b></div><div class="lamps" id="mooringLamps"></div></div>
    <div class="group"><div class="ghead"><small>CLAMPS</small><b id="clampCount">\u2014</b></div><div class="lamps" id="clampLamps"></div></div>
    <dl class="rows">
      <div><dt>GANGWAY</dt><dd id="gangwayRow">\u2014</dd></div>
    </dl>
    <div class="group station-repair" id="stationRepair" data-testid="station-repair" hidden>
      <div class="ghead"><small>STATION REPAIR</small><b id="stationRepairState">\u2014</b></div>
      <ul class="repair-list" id="stationRepairList"></ul>
      <small class="sub" id="stationRepairNote">The station's repair drones \xB7 not under the crew's control</small>
    </div>
  </section>
</div>

<!-- Right: station services -->
<div class="col right">
  <section class="panel services" aria-label="Station services">
    <div class="thead"><h2>SERVICES</h2><small id="servicesState" class="chip">\u2014</small></div>
    <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
    <div class="service"><div class="ghead"><small>UMBILICAL</small><b id="umbilicalRow">\u2014</b></div><div class="bar"><i id="umbilicalFill"></i></div></div>
    <div class="service"><div class="ghead"><small>FUEL</small><b id="fuelRow">\u2014</b></div><div class="bar fuel-bar"><i id="fuelFill"></i></div><small class="sub" id="fuelSub">\u2014</small></div>
    <div class="service"><div class="ghead"><small>STATION POWER</small><b id="powerRow">\u2014</b></div><small class="sub" id="powerSub">\u2014</small></div>
    <dl class="rows">
      <div><dt>LIFE SUPPORT</dt><dd id="lifeRow">\u2014</dd></div>
      <div><dt>DATA LINK</dt><dd id="dataRow">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Docking functions">
  <button type="button" id="umbilicalBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17c4 0 4-10 9-10s5 10 9 10"/><circle cx="3" cy="17" r="1.6"/><circle cx="21" cy="17" r="1.6"/></svg></span><span id="umbilicalLabel">EXTEND UMBILICAL</span></button>
  <button type="button" id="fuelBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4.5 5.5 7.6 5.5 10.6a5.5 5.5 0 0 1-11 0C6.5 10.6 9 7.5 12 3Z"/></svg></span><span id="fuelLabel">REQUEST FUEL</span></button>
  <button type="button" id="powerBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-8 12h6l-1 8 8-12h-6Z"/></svg></span><span id="powerLabel">REQUEST POWER</span></button>
  <button type="button" id="gangwayBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M8 8v8M16 8v8"/></svg></span><span id="gangwayBtnLabel">PRESSURIZE GANGWAY</span></button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="logBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg></span>DOCK LOG</button>
</nav>

<!-- Dock master's log -->
<dialog id="logDialog" class="modal" aria-labelledby="logTitle">
  <div class="mhead"><h2 id="logTitle">DOCK LOG</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <ol class="log" id="logList"></ol>
  <p class="mnote">Requests to the station and its replies, newest first.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Dock, the station's release, undock, our fuel level, and what the station can supply</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Docked and secured at Earth Orbital Station, umbilical retracted, fuel at 35%</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>SHIP</h3>
        <p class="mstatus" id="demoStatus"></p>
        <div class="mrow"><button type="button" id="demoDock">DOCK AT STATION</button><button type="button" id="demoUndock">UNDOCK NOW</button></div>
        <div class="mrow"><button type="button" id="demoRelease">STATION RELEASES THE SHIP</button><button type="button" id="demoClearance">STATION GRANTS CLEARANCE</button></div>
        <p class="mnote">Dock stands in for the Helm's Auto Dock (it needs clearance while stations require it); clearance and release stand in for hails from Communications. The station holds the release until the umbilical is retracted and the gangway sealed; then the ship waits for Auto Undock. Undock now puts the ship in free flight at once.</p>
        <div class="field" data-field="fuel"><div><small>FUEL IN THE TANK</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
      </div>
      <div class="msection">
        <h3>STATION</h3>
        <div class="switch-grid">
          <label class="switch"><input type="checkbox" id="demoStationFuel"><span></span>Fuel at this berth</label>
          <label class="switch"><input type="checkbox" id="demoStationPower"><span></span>Power at this berth</label>
          <label class="switch"><input type="checkbox" id="demoClearanceRequired"><span></span>Clearance required</label>
          <label class="switch"><input type="checkbox" id="demoStationRepair"><span></span>Repair drones while docked</label>
        </div>
        <div class="field" data-field="approval"><div><small>DOCK MASTER REPLY TIME</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var vt=[`Shared/console-ui.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Docking/docking.js`,`Shared/habitability.js`];function yt(A){var ne=A.globals.window;A.globals.self;A.globals.globalThis;A.globals.top;A.globals.parent;var l$1=A.globals.document,Me=A.globals.location;A.globals.history;var ge=A.globals.localStorage,De=A.globals.sessionStorage,fe=A.globals.setTimeout,Ne=A.globals.setInterval,Oe=A.globals.clearTimeout;A.globals.clearInterval;var Ie=A.globals.requestAnimationFrame;A.globals.cancelAnimationFrame;var pe=A.globals.addEventListener;A.globals.removeEventListener;A.globals.dispatchEvent;A.globals.open;A.globals.Audio;A.globals.AudioContext;A.globals.webkitAudioContext;A.globals.fetch;var Pe=A.globals.performance,ye=A.globals.Date;A.globals.MPS_CLOCK;var $e=A.globals.MPS_STATIONS,qe=A.globals.MPS_DISPLAY;A.globals.module;A.globals.exports;A.globals.define;var ie,ke,xe,Se,de,we,Ee;A.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var ie=(function(){"use strict";let n=t=>l$1.getElementById(t),R=(t,r,d)=>Math.min(d,Math.max(r,t)),Z=()=>parseFloat(getComputedStyle(l$1.documentElement).fontSize)||16;function v(){q(),Ne(q,1e3)}let O=null;function Y(t){let r=n(`notice`);r.textContent!==t&&(r.textContent=t),r.classList.add(`show`),Oe(O),O=fe(()=>r.classList.remove(`show`),4500)}let j=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,H={LY:j,BKM:1e9,MKM:1e6,KM:1};function M(t){return t>=j*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function P(t){let r=M(t),d=t/H[r];return(d>=100?d.toLocaleString(void 0,{maximumFractionDigits:0}):d.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:r===`LY`?3:1}))+` `+r}function B(t){let r=M(t),d=t/H[r],f={LY:d===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[r];return d.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:r===`LY`?3:1})+` `+f}let $=t=>NavWorld.courseLabel(t),V=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function D(t,r){let{min:d,max:f,step:y}=r,p=r.value,E=Infinity,T=-Infinity,F=!1,L=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let s=m=>t.querySelector(`.vs-`+m),x=m=>f===d?0:(m-d)/(f-d);function o(m){let h=y?Math.round((m-d)/y)*y+d:m;return R(+h.toFixed(6),Math.max(d,T),Math.min(f,E))}function i(){let m=x(p)*100;s(`thumb`).style.bottom=m+`%`,s(`fill`).style.height=m+`%`,s(`limit`).hidden=!(E<f),E<f&&(s(`limit`).style.height=(1-x(E))*100+`%`),s(`floor`).hidden=!(T>d),T>d&&(s(`floor`).style.height=x(T)*100+`%`),s(`value`).textContent=r.label?r.label(p):``,t.setAttribute(`aria-valuemin`,d),t.setAttribute(`aria-valuemax`,f),t.setAttribute(`aria-valuenow`,+p.toFixed(4)),t.setAttribute(`aria-valuetext`,r.format?r.format(p):String(p)),t.setAttribute(`aria-disabled`,String(F)),t.tabIndex=F?-1:0,t.querySelectorAll(`.vs-tick`).forEach(h=>h.classList.toggle(`current`,Math.abs(+h.dataset.value-p)<1e-6))}function g(m,h){if(m=o(m),m===p)return i();p=m,i(),h&&r.onInput?.(p)}function S(m){let h=s(`body`).getBoundingClientRect();g(d+R(1-(m.clientY-h.top)/h.height,0,1)*(f-d),!0)}t.addEventListener(`pointerdown`,m=>{F||(m.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(m.pointerId),L=!0,S(m))}),t.addEventListener(`pointermove`,m=>L&&S(m));for(let m of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(m,()=>L=!1);t.addEventListener(`keydown`,m=>{if(F)return;let h=r.keyStep||y,X={ArrowUp:h,ArrowRight:h,ArrowDown:-h,ArrowLeft:-h,PageUp:h*5,PageDown:-h*5};if(m.key in X)g(p+X[m.key],!0);else if(m.key===`Home`)g(d,!0);else if(m.key===`End`)g(f,!0);else return;m.preventDefault()});function K(m){s(`scale`).replaceChildren(...m.map(h=>{let X=l$1.createElement(`div`);return X.className=`vs-tick`+(h.label?` major`:``),X.style.bottom=x(h.value)*100+`%`,X.dataset.value=h.value,h.label&&X.append(Object.assign(l$1.createElement(`b`),{textContent:h.label})),X})),i()}return i(),{get value(){return p},set:m=>g(m,!1),setRange(m,h){d=m,f=h,p=o(p),i()},setLimit(m){m!==E&&(E=m,p=o(p),i())},setFloor(m){m!==T&&(T=m,p=o(p),i())},setDisabled(m){m!==F&&(F=m,i())},setTicks:K}}function C(t,r){let d=String(r.value??``),f=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${r.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${r.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${r.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=t.querySelector(`[data-entry]`),p=t.querySelector(`.keypad-error`),E=()=>y.textContent=d||`0`;function T(s){p.textContent=``,s===`CLR`?d=``:s===`⌫`?d=f?``:d.slice(0,-1):s===`±`?r.signed&&(d=d.startsWith(`-`)?d.slice(1):`-`+d):(f&&(d=d.startsWith(`-`)&&r.signed?`-`:``),s===`.`?!d.includes(`.`)&&(r.decimals??3)>0&&(d+=d.replace(`-`,``)?`.`:`0.`):d.replace(/[-.]/g,``).length<10&&(!d.includes(`.`)||d.split(`.`)[1].length<(r.decimals??3))&&(d+=s)),f=!1,E()}let F=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,r.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...F.map(s=>{if(!s)return l$1.createElement(`span`);let x=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:s});return x.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[s]||s),x.onclick=()=>T(s),s===`⌫`&&(x.style.gridColumn=`span 2`),x}));function L(){let s=Number(d),x=d===``||d===`-`||!Number.isFinite(s)?`Enter a number.`:r.validate?.(s);if(x)return p.textContent=x;r.onSave(s)}t.querySelector(`[data-save]`).onclick=L,t.querySelector(`[data-cancel]`).onclick=()=>r.onCancel(),t.onkeydown=s=>{if(/^[0-9.]$/.test(s.key))T(s.key);else if(s.key===`Backspace`)T(`⌫`);else if(s.key===`-`&&r.signed)T(`±`);else if(s.key===`Enter`)L();else return;s.preventDefault()},E(),t.querySelector(`[data-save]`).focus()}function W(t,r,d={}){t.setAttribute(`inputmode`,`none`);let f=Object.assign(l$1.createElement(`div`),{className:`search-keys`,hidden:!0});f.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=f.querySelector(`.search-status`),E=()=>p.textContent=d.status?d.status():``;function T(i){let g=t.selectionStart??t.value.length,S=t.selectionEnd??t.value.length;t.setRangeText(i,g,S,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function F(){let i=t.selectionStart??t.value.length,g=t.selectionEnd??t.value.length;i===g&&i>0?t.setRangeText(``,i-1,g,`end`):i!==g&&t.setRangeText(``,i,g,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function L(i){if(i===`DONE`)return x();i===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):i===`⌫`?F():T(i===`SPACE`?` `:d.upper?i:i.toLowerCase())}f.querySelector(`.search-rows`).replaceChildren(...y.map(i=>{let g=Object.assign(l$1.createElement(`div`),{className:`search-row`});return g.replaceChildren(...[...i].map(S=>{let K=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:S===`SPACE`?``:S});return K.dataset.key=S,K.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[S]||S),S===`DONE`&&(K.className=`primary`),K.addEventListener(`pointerdown`,m=>m.preventDefault()),K.addEventListener(`mousedown`,m=>m.preventDefault()),K.onclick=()=>L(S),K})),g})),r.after(f);function s(){!f.hidden||d.enabled&&!d.enabled()||(r.hidden=!0,f.hidden=!1,E())}function x(){f.hidden=!0,r.hidden=!1,t.blur(),d.onDone?.()}return t.addEventListener(`focus`,s),t.addEventListener(`click`,s),t.addEventListener(`input`,()=>queueMicrotask(E)),t.addEventListener(`keydown`,i=>{i.key===`Enter`&&(i.preventDefault(),x())}),{show:s,hide:x,reset:()=>{f.hidden=!0,r.hidden=!1},element:f}}function J(t){let r=n(t);r.open||r.showModal(),r.dispatchEvent(new Event(`opened`))}function _(){l$1.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>J(t.dataset.open)),l$1.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),l$1.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,r=>{r.target===t&&t.close()}))}function G(t,r,{onChange:d}={}){let f=Object.fromEntries(Object.entries(r).map(([L,s])=>[L,s.value])),y=t.querySelector(`.fields-view`),p=l$1.createElement(`div`);p.hidden=!0,y.after(p);let E=y.querySelector(`[data-error]`);function T(){p.hidden=!0,y.hidden=!1}function F(){for(let[L,s]of Object.entries(r))t.querySelector(`[data-field="${L}"] [data-value]`).textContent=s.format(f[L])}for(let[L,s]of Object.entries(r))t.querySelector(`[data-field="${L}"] [data-edit]`).onclick=()=>{E.textContent=``,y.hidden=!0,p.hidden=!1,C(p,m(l({},s),{unit:typeof s.unit==`function`?s.unit():s.unit,value:f[L],onSave(x){f[L]=x,T(),F(),d?.(L,x)},onCancel:T}))};return t.addEventListener(`cancel`,L=>{p.hidden||(L.preventDefault(),T())}),t.addEventListener(`close`,T),F(),{values:f,paint:F,error:L=>E&&(E.textContent=L),closePad:T}}function ae(t,r,d,f){let y=d,p=()=>t.querySelectorAll(`[${r}]`).forEach(E=>E.classList.toggle(`active`,E.getAttribute(r)===y));return t.querySelectorAll(`[${r}]`).forEach(E=>E.onclick=()=>{y=E.getAttribute(r),p(),f?.(y)}),p(),{get value(){return y}}}let re=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,e=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function w(t,r,d,f){let y=l$1.createElement(`canvas`);y.width=t*d,y.height=r*d;let p=y.getContext(`2d`);p.scale(d,d);let E=7,T=()=>((E=E*16807%2147483647)-1)/2147483646,F=p.createRadialGradient(t/2,r/2,0,t/2,r/2,Math.hypot(t,r)/2);F.addColorStop(0,`#061428`),F.addColorStop(1,`#01050c`),p.fillStyle=F,p.fillRect(0,0,t,r);for(let[x,o,i,g]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let S=p.createRadialGradient(x*t,o*r,0,x*t,o*r,i*Math.max(t,r));S.addColorStop(0,g),S.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=S,p.fillRect(0,0,t,r)}let L=Math.round(t*r/(f*f*5)),s=f/16;for(let x=0;x<L;x++){let o=T();p.fillStyle=`rgba(${200+T()*55}, ${210+T()*45}, 255, ${.15+o*o*.7})`,p.beginPath(),p.arc(T()*t,T()*r,(.3+o**3*1.2)*s,0,Math.PI*2),p.fill()}return y}function I(t){let r=10**Math.floor(Math.log10(t)),d=t/r;return(d<=1?1:d<=2?2:d<=2.5?2.5:d<=5?5:10)*r}function b(t,r,d,f){if(![...t,...r].every(Number.isFinite))return null;let y=r[0]-t[0],p=r[1]-t[1],E=0,T=1,F=[-y,y,-p,p],L=[t[0],d-t[0],t[1],f-t[1]];for(let s=0;s<4;s++){if(F[s]===0){if(L[s]<0)return null;continue}let x=L[s]/F[s];if(F[s]<0?E=Math.max(E,x):T=Math.min(T,x),E>T)return null}return[t[0]+E*y,t[1]+E*p,t[0]+T*y,t[1]+T*p]}function z(t,r,{width:d,height:f,rem:y,avoid:p=[],keepClear:E=null}){let T=(s,x=400)=>`${x} ${s*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,F=[...l$1.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(s=>{let x=s.getBoundingClientRect();return{x:x.left,y:x.top,w:x.width,h:x.height}});for(let s of r)F.push({x:s.x-y*.45,y:s.y-y*.45,w:y*.9,h:y*.9});let L=y*1.05;r.sort((s,x)=>x.priority-s.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let s of r){t.font=T(.84,500);let x=t.measureText(s.name).width;t.font=T(.76);let o=s.detail?t.measureText(s.detail).width:0,i=Math.max(x,o),g=s.detail?L*2:L,S=s.radius+y*.55,m=[[s.x+S,s.y-L*.75],[s.x-S-i,s.y-L*.75],[s.x-i/2,s.y-S-g],[s.x-i/2,s.y+S]].find(([U,oe])=>U<y*.3||oe<y*.3||U+i>d-y*.3||oe+g>f-y*.3||p.some(te=>U<te.x+te.w&&U+i>te.x&&oe<te.y+te.h&&oe+g>te.y)||E&&!s.insideHub&&Math.hypot(R(E.cx,U,U+i)-E.cx,R(E.cy,oe,oe+g)-E.cy)<E.r?!1:!F.some(te=>U<te.x+te.w+y*.3&&U+i+y*.3>te.x&&oe<te.y+te.h+y*.2&&oe+g+y*.2>te.y));if(!m)continue;let[h,X]=m,ue={x:h,y:X,w:i,h:g};F.push(ue),s.contact&&(s.contact.labelBox=ue),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=y*.35,t.font=T(.84,500),t.fillStyle=`#eef7ff`,t.fillText(s.name,h,X+L*.8),s.detail&&(t.font=T(.76),t.fillStyle=`#9fbad1`,t.fillText(s.detail,h,X+L*1.82)),t.restore()}}function u(){l$1.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function q(){let t=new ye,r=d=>String(d).padStart(2,`0`);n(`stardate`).textContent=`${t.getFullYear()+500}.${r(t.getMonth()+1)}.${r(t.getDate())}`,n(`clock`).textContent=`${r(t.getHours())}:${r(t.getMinutes())}:${r(t.getSeconds())}`}return{$:n,clamp:R,rem:Z,say:Y,units:H,unitFor:M,formatDistance:P,distanceWords:B,courseLabel:$,turnLabel:V,verticalSlider:D,keypad:C,searchKeyboard:W,openDialog:J,wireDialogs:_,fieldForm:G,segmented:ae,angleFormat:re,numberFormat:e,buildStarfield:w,niceStep:I,clipSegment:b,placeLabels:z,guardTouch:u,paintClock:q,startClock:v}})();A.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var ke=(function(){"use strict";let n=typeof $e<`u`&&$e||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],R=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,Z=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,O=n[0].key;function Y(){let $=n.flatMap(V=>V.consoles.map(D=>D[0]));return Me.pathname.split(`/`).find(V=>$.includes(V))||``}function j($,V={},D=``){let C=Object.assign(l$1.createElement($),V);return D&&(C.innerHTML=D),C}function H(){let $=n.find(C=>C.key===O),V=Y();v.querySelector(`h2`).textContent=$.name.toUpperCase(),v.querySelectorAll(`.qs-tabs button`).forEach(C=>C.setAttribute(`aria-selected`,String(C.dataset.division===O))),v.querySelector(`.qs-list`).replaceChildren(...$.consoles.map(([C,W,J])=>{let _=C===V?j(`div`,{className:`qs-here`},`<b>${W} <em>YOU ARE HERE</em></b><span>${J}</span>`):j(`a`,{href:`../${C}/index.html`},`<b>${W}</b><span>${J}</span>`);return _.setAttribute(`role`,`listitem`),_.dataset.console=C,C===V&&_.setAttribute(`aria-current`,`page`),_}))}function M(){v=j(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),v.setAttribute(`aria-labelledby`,`quickSwitchTitle`),v.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${Z}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${n.map($=>`<button type="button" role="tab" data-division="${$.key}">${$.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelectorAll(`.qs-tabs button`).forEach($=>$.addEventListener(`click`,()=>{O=$.dataset.division,H()})),v.addEventListener(`click`,$=>{$.target===v&&v.close()}),l$1.body.appendChild(v)}function P($){O=$,H(),l$1.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function B(){let $=l$1.getElementById(`menuMain`);if(!$||$.querySelector(`.qs-menu`))return;l$1.head.appendChild(j(`style`,{textContent:R}));let V=Y(),D=j(`div`,{className:`qs-menu`});D.setAttribute(`role`,`group`),D.setAttribute(`aria-labelledby`,`quickSwitchHeading`),D.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let C of n){let W=j(`button`,{type:`button`},`<b>${C.name}</b><span>${C.consoles.length} consoles</span>`);W.dataset.division=C.key,W.setAttribute(`aria-haspopup`,`dialog`),C.consoles.some(J=>J[0]===V)&&W.classList.add(`qs-current`),W.addEventListener(`click`,()=>P(C.key)),D.querySelector(`.qs-divisions`).appendChild(W)}$.prepend(D),M()}return l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,B):B(),{divisions:n,open:P}})();A.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var xe=(function(){"use strict";let n=`fullscreenToggle`,R=`fullscreenNotice`,v={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},O=`
#${R} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${R}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,Y=l$1.documentElement,j=!1,H=0,M=()=>l$1.fullscreenElement||l$1.webkitFullscreenElement||null,P=()=>M()!==null,B=()=>(typeof Y.requestFullscreen==`function`||typeof Y.webkitRequestFullscreen==`function`)&&(l$1.fullscreenEnabled===!0||l$1.webkitFullscreenEnabled===!0),$=()=>Y.requestFullscreen?Y.requestFullscreen({navigationUI:`hide`}):Y.webkitRequestFullscreen(),V=()=>l$1.exitFullscreen?l$1.exitFullscreen():l$1.webkitExitFullscreen?.(),D=(b,z)=>{b&&typeof b.catch==`function`&&b.catch(z)};function C(b,z={},u=``){let q=Object.assign(l$1.createElement(b),z);return u&&(q.innerHTML=u),q}function W(b,z=`info`){let u=l$1.getElementById(R);u||(u=C(`div`,{id:R}),l$1.body.appendChild(u)),u.setAttribute(`role`,z===`error`?`alert`:`status`),u.dataset.kind=z,u.textContent=b,u.hidden=!1,Oe(H),H=fe(()=>{u.hidden=!0},7e3)}function J(){j&&(j=!1,W(v.refused,`error`))}function _(){let b=l$1.getElementById(`menuDialog`);b?.open&&b.close()}function G(){if(_(),!B()){W(v.unsupported,`error`);return}j=!0;try{D($(),J)}catch{J()}}function ae(){_();try{D(V(),()=>{})}catch{}}function re(){let b=l$1.getElementById(n);if(!b)return;let[z,u]=P()?v.exit:v.enter;b.querySelector(`b`).textContent=z,b.querySelector(`span`).textContent=u}function e(){P()&&j&&W(v.on),j=!1,re()}function w(){let b=l$1.getElementById(`menuMain`);if(!b||l$1.getElementById(n))return;l$1.head.appendChild(C(`style`,{textContent:O}));let z=C(`button`,{type:`button`,id:n},`<b></b><span></span>`);z.addEventListener(`click`,()=>P()?ae():G());let u=b.querySelector(`:scope > .qs-menu`);u?u.after(z):b.prepend(z),re(),l$1.addEventListener(`fullscreenchange`,e),l$1.addEventListener(`webkitfullscreenchange`,e),l$1.addEventListener(`fullscreenerror`,J),l$1.addEventListener(`webkitfullscreenerror`,J)}return typeof qe<`u`&&qe.installed||(l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,w):w()),{isFullscreen:P,supported:B}})();A.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Se=(function(){"use strict";let n=`mps-app-mode`,R=`mpsBackToStations`,v=new URL(`../`,Me.href),O=new URL(`app/`,v).href,Y=new Set([v.href,new URL(`index.html`,v).href]),j=e=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${e})`).matches;function H(){return j(`standalone`)||navigator.standalone===!0?!0:j(`fullscreen`)&&!l$1.fullscreenElement&&!!navigator.serviceWorker?.controller}function M(){try{return De.getItem(n)===`1`}catch{return!1}}function P(){try{De.setItem(n,`1`)}catch{}}let B=e=>e.startsWith(v.href);function $(e){if(!e.href||e.id===R)return!1;let w=e.href.split(`#`)[0];return Y.has(w)?(e.href=O,e.removeAttribute(`target`),!0):e.target===`_blank`&&B(e.href)?(e.removeAttribute(`target`),!0):!1}let V=`
#${R} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${R}:hover, #${R}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${R} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function D(){let e=l$1.createElement(`a`);return e.id=R,e.href=O,e.setAttribute(`aria-label`,`Back to stations`),e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,e}function C(e){if(e.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...e.childNodes].some(b=>b.nodeType===Node.TEXT_NODE&&b.textContent.trim()))return!0;let w=getComputedStyle(e);return(b=>b&&b!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(b))(w.backgroundColor)||w.backgroundImage!==`none`||parseFloat(w.borderTopWidth)>0||parseFloat(w.borderLeftWidth)>0}function W(e,w,I,b){if(e.left<b.left||e.top<b.top||e.right>ne.innerWidth-b.right||e.bottom>ne.innerHeight-b.bottom)return!0;let z=[e.left+2,(e.left+e.right)/2,e.right-2],u=[e.top+2,(e.top+e.bottom)/2,e.bottom-2];for(let q of z)for(let t of u)for(let r of l$1.elementsFromPoint(q,t)){if(r===w||w.contains(r)||I&&r.contains(I))continue;if(r===l$1.documentElement||r===l$1.body)break;let d=r.getBoundingClientRect();if(!(d.width>=ne.innerWidth*.6||d.height>=ne.innerHeight*.6)&&C(r))return!0}return!1}function J(e){let w=[e,...e.querySelectorAll(`*`)].filter(q=>q!==e||q.childElementCount===0).filter(q=>q.matches(`img, svg, canvas`)||[...q.childNodes].some(t=>t.nodeType===Node.TEXT_NODE&&t.textContent.trim())).map(q=>q.getBoundingClientRect()).filter(q=>q.width&&q.height);if(!w.length)return e.getBoundingClientRect();let I=Math.min(...w.map(q=>q.left)),b=Math.max(...w.map(q=>q.right)),z=Math.min(...w.map(q=>q.top)),u=Math.max(...w.map(q=>q.bottom));return{left:I,right:b,top:z,bottom:u,width:b-I,height:u-z}}function _(){let e=l$1.createElement(`div`);e.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,l$1.body.appendChild(e);let w=getComputedStyle(e),I={top:parseFloat(w.paddingTop)||0,right:parseFloat(w.paddingRight)||0,bottom:parseFloat(w.paddingBottom)||0,left:parseFloat(w.paddingLeft)||0};return e.remove(),I}function G(e){let w=e.offsetWidth,I=e.offsetHeight,b=l$1.querySelector(`.brand`),z=_(),u=[];if(b){let t=J(b),r=Math.max(z.top+8,t.top+(t.height-I)/2);u.push({left:t.right+8,top:r},{left:t.left-8-w,top:r})}u.push({left:z.left+8,top:ne.innerHeight-z.bottom-I-8},{left:z.left+8,top:z.top+8});for(let t of u){let r={left:t.left,top:t.top,right:t.left+w,bottom:t.top+I};if(e.style.left=`${t.left}px`,e.style.top=`${t.top}px`,!W(r,e,b,z))return t}let q=u[u.length-2];return e.style.left=`${q.left}px`,e.style.top=`${q.top}px`,q}function ae(){P(),l$1.querySelectorAll(`a[href]`).forEach($),l$1.addEventListener(`click`,I=>{let b=I.target instanceof Element?I.target.closest(`a[href]`):null;b&&$(b)},!0);let e=l$1.createElement(`style`);e.textContent=V,l$1.head.appendChild(e);let w=D();l$1.body.appendChild(w),G(w),pe(`load`,()=>G(w)),fe(()=>G(w),600),pe(`resize`,()=>G(w)),pe(`orientationchange`,()=>fe(()=>G(w),200))}let re=H()||M();return re&&(l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,ae):ae()),{active:re,picker:O}})();A.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var de=(function(){"use strict";let n={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},R=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],Z=1e4,v=`shipsim.demo.combat`,O={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},Y=()=>({critical:{},places:Object.fromEntries(Object.entries(O).filter(([,o])=>o).map(([o])=>[o,{raised:!0,strength:Z}]))}),j=[],H=R.map(o=>o.key),M=P();function P(){try{let o=JSON.parse(ge.getItem(v)||`null`);if(o&&typeof o==`object`)return{critical:o.critical||{},places:o.places||{}}}catch{}return Y()}function B(){try{ge.setItem(v,JSON.stringify(M))}catch{}$()}function $(){for(let o of j)try{o(M)}catch(i){console.error(i)}F()}ne.addEventListener(`storage`,o=>{o.key===v&&(M=P(),$())});let V=o=>n[o]??o,D=o=>R.find(i=>i.key===o),C=o=>(M.critical[o]||[]).filter(i=>D(o)?.effects.includes(i)),W=(o,i)=>C(o).includes(i),J=o=>{let i=C(o);return i.length?`CRITICAL: ${i.map(V).join(`; `)}`:``},_=o=>o.filter(i=>C(i).length).map(i=>`CRITICAL \xB7 ${D(i).name}: ${C(i).map(V).join(`; `)}`);function G(o,i){let g=(i||[]).filter(S=>D(o)?.effects.includes(S));g.length?M.critical[o]=g:delete M.critical[o],B()}function ae(o,i){let g=C(o);G(o,g.includes(i)?g.filter(S=>S!==i):[...g,i])}function re(){M.critical={},B()}function e(o,i=3){let g=M.places[o];return!g||!g.raised&&g.strength>=Z?null:{name:o,raised:!!g.raised,strength:g.strength,maxStrength:Z,radiusKm:i}}let w=o=>{let i=`${Math.round(o.maxStrength>0?o.strength/o.maxStrength*100:0)}%`;return o.raised&&o.strength>0?`SHIELD UP ${i}`:o.raised?`SHIELD DRAINED`:`SHIELD DOWN ${i}`},I=o=>{let i=e(o);return!!i&&i.raised&&i.strength>0};function b(o,i,g=Z){M.places[o]={raised:!!i,strength:Math.max(0,Math.min(Z,g))},B()}function z(o,i=!1){o in O||(O[o]=!!i,i&&!(o in M.places)?(M.places[o]={raised:!0,strength:Z},B()):F())}function u(){M=Y(),B()}function q(o){return j.push(o),()=>j.splice(j.indexOf(o),1)}function t(o){H=o.filter(D),F()}let r=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,d=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,y=``;function p(o,i={},g=``){let S=Object.assign(l$1.createElement(o),i);return g&&(S.innerHTML=g),S}function E(o){let i=p(`div`,{className:`dc-comp`+(C(o.key).length?` dc-hit`:``)});i.dataset.component=o.key,i.appendChild(p(`b`,{textContent:o.name.toUpperCase()}));let g=p(`div`,{className:`dc-effects`});for(let S of o.effects){let K=p(`button`,{type:`button`,textContent:V(S)});K.dataset.effect=S,K.setAttribute(`aria-pressed`,String(W(o.key,S))),K.addEventListener(`click`,()=>ae(o.key,S)),g.appendChild(K)}return i.appendChild(g),i}function T(o){let i=M.places[o]||{raised:!1,strength:Z},g=p(`div`,{className:`dc-comp`});g.dataset.place=o,g.appendChild(p(`b`,{textContent:`${o.toUpperCase()} \xB7 ${w(m(l({},i),{maxStrength:Z}))}`}));let S=p(`div`,{className:`dc-effects`});for(let[K,m,h]of[[`Raise`,!0,Z],[`Drain`,!0,0],[`Lower`,!1,Z]]){let X=p(`button`,{type:`button`,textContent:K});X.dataset.shield=K.toLowerCase(),X.setAttribute(`aria-pressed`,String(!!i.raised===m&&i.strength===h)),X.addEventListener(`click`,()=>b(o,m,h)),S.appendChild(X)}return g.appendChild(S),g}function F(){if(!f)return;let o=JSON.stringify([M,H,Object.keys(O)]);if(o===y)return;y=o;let i=f.querySelector(`.dc-list`),g=R.filter(m=>H.includes(m.key)),S=R.filter(m=>!H.includes(m.key)),K=[...new Set([...Object.keys(O),...Object.keys(M.places)])];i.replaceChildren(...g.map(E),...S.length?[p(`h3`,{textContent:g.length?`OTHER COMPONENTS`:`COMPONENTS`}),...S.map(E)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...K.map(T))}function L(){F(),l$1.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function s(){let o=l$1.getElementById(`menuMain`);if(!o||o.querySelector(`#openCritical`))return;l$1.head.appendChild(p(`style`,{textContent:r})),f=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),f.setAttribute(`aria-labelledby`,`criticalTitle`),f.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${d}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelector(`#criticalClear`).addEventListener(`click`,re),f.querySelector(`#criticalReset`).addEventListener(`click`,()=>{M.places=Y().places,B()}),f.addEventListener(`click`,S=>{S.target===f&&f.close()}),l$1.body.appendChild(f);let i=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);i.setAttribute(`aria-haspopup`,`dialog`),i.addEventListener(`click`,L);let g=o.querySelector(`.qs-menu`);g?g.after(i):o.prepend(i)}l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,s):s();let x={EFFECTS:n,COMPONENTS:R,PLACE_MAX:Z,text:V,component:D,critical:C,has:W,banner:J,lines:_,set:G,toggle:ae,clearCritical:re,placeShield:e,placeShieldText:w,shielded:I,setPlaceShield:b,registerPlace:z,reset:u,onChange:q,page:t,open:L};return ne.DemoCombat=x,x})();ne.DemoCombat!==void 0&&(de=ne.DemoCombat),A.script(`Docking/docking.js`,{src:`docking.js?v=20261109`}),(function(){"use strict";let{$:n,say:R,clamp:Z,numberFormat:v}=ie,O=.1,Y=4,j=4,H=.75,M=.5,P=10,B=8,$=4,V=10,D=10800,C=D/600,W=40,J=200,_=`Earth Orbital Station`,G=`Berth 3`,ae=()=>({phase:`secured`,phaseTime:0,offset:0,moorings:[`engaged`,`engaged`,`engaged`,`engaged`],clamps:[`locked`,`locked`,`locked`,`locked`],umbilical:`retracted`,extension:0,gangway:`sealed`,gangwayProgress:0,fuel:D*.35,fuelState:`off`,fuelWait:0,power:`off`,powerWait:0,powerDisconnect:0,stationFuel:!0,stationPower:!0,approval:3,log:[],clearanceRequired:!0,clearance:null,stationRepair:!0}),re={stationName:_,multiplier:2,systems:[{name:`Warp drive`,units:2,percentPerSecond:.22},{name:`Phaser array`,units:1,percentPerSecond:.28}]},e=ae(),w=()=>e.phase===`secured`,I=()=>e.umbilical===`connected`,b=()=>e.fuel/D,z=()=>e.fuelState!==`off`||e.power!==`off`;function u(a){let c=new ye,k=N=>String(N).padStart(2,`0`);e.log.unshift({time:`${k(c.getHours())}:${k(c.getMinutes())}:${k(c.getSeconds())}`,text:a}),e.log=e.log.slice(0,40),R(a)}function q(){let a=e.phaseTime;e.moorings=e.moorings.map((k,N)=>a>=H*(N+1)?`engaged`:a>=H*N?`tension`:`stowed`);let c=H*4;e.clamps=e.clamps.map((k,N)=>a>=c+M*(N+1)?`locked`:a>=c+M*N?`locking`:`open`),a>=H*4&&!e.mooredLogged&&(e.mooredLogged=!0,u(`Moorings engaged, four of four.`)),a>=5&&(r(`secured`),e.clearance=null,u(`Clamps locked. Ship secured at ${G}.`))}function t(){let a=e.phaseTime,c=M*4;e.clamps=e.clamps.map((k,N)=>a>=M*(N+1)?`open`:a>=M*N?`releasing`:`locked`),e.moorings=e.moorings.map((k,N)=>a>=c+H*(N+1)?`stowed`:a>=c+H*N?`slack`:`engaged`),a>=5&&(r(`released`),u(`Moorings released. Undock from the Helm to back clear.`))}function r(a){e.phase=a,e.phaseTime=0,e.mooredLogged=!1}let d=a=>a*a*(3-2*a);function f(){e.phaseTime+=O,e.phase===`approach`?(e.offset=J*(1-d(Math.min(1,e.phaseTime/Y))),e.phaseTime>=Y&&(e.offset=0,r(`contact`),u(`Contact at ${G}. The station is running out its moorings.`))):e.phase===`contact`?q():e.phase===`releasing`?t():e.phase===`departing`&&(e.offset=J*d(Math.min(1,e.phaseTime/j)),e.phaseTime>=j&&(r(`free`),u(`Clear of ${G}. Free flight.`))),e.umbilical===`extending`?(e.extension=Math.min(1,e.extension+O/P),e.extension>=1&&(e.umbilical=`connected`,u(`Umbilical connected to the station. Data link up; station life support available.`))):e.umbilical===`retracting`&&(e.extension=Math.max(0,e.extension-O/P),e.extension<=0&&(e.umbilical=`retracted`,u(`Umbilical retracted and stowed.`))),e.gangway===`pressurizing`?(e.gangwayProgress=Math.min(1,e.gangwayProgress+O/B),e.gangwayProgress>=1&&(e.gangway=`open`,u(`Gangway pressurized. Hatches open for crew transfer.`))):e.gangway===`sealing`&&(e.gangwayProgress=Math.max(0,e.gangwayProgress-O/$),e.gangwayProgress<=0&&(e.gangway=`sealed`,u(`Gangway sealed and vented.`))),e.fuelState===`requested`?(e.fuelWait-=O,e.fuelWait<=0&&(e.stationFuel?(e.fuelState=`flowing`,u(`Dock master: fuel approved. Transfer started.`)):(e.fuelState=`off`,u(`Dock master: no fuel available at ${G}.`)))):e.fuelState===`flowing`&&(e.fuel=Math.min(D,e.fuel+C*O),e.fuel>=D&&(e.fuelState=`off`,u(`Fuel tank full. Transfer complete.`))),e.power===`requested`?(e.powerWait-=O,e.powerWait<=0&&(e.stationPower?(e.power=`on`,u(`Dock master: station power approved. ${W} PU on our bus.`)):(e.power=`off`,u(`Dock master: no power available at ${G}.`)))):e.power===`disconnecting`&&(e.powerDisconnect-=O,e.powerDisconnect<=0&&(e.power=`off`,u(`Station power disconnected.`)))}function y(){if(e.umbilical===`retracted`){if(!w())return R(`The umbilical extends only once the ship is secured by its clamps.`);e.umbilical=`extending`,u(`Extending the umbilical.`)}else if(I()){if(z())return R(`Stop the fuel transfer and station power before retracting the umbilical.`);e.umbilical=`retracting`,u(`Retracting the umbilical.`)}U()}function p(){if(e.fuelState!==`off`)e.fuelState=`off`,u(`Fuel transfer stopped.`);else{if(!I())return R(`Fuel comes over the umbilical: extend it first.`);if(e.fuel>=D-.5)return R(`The fuel tank is already full.`);e.fuelState=`requested`,e.fuelWait=e.approval,u(`Requesting fuel from the dock master.`)}U()}function E(){if(e.power===`on`)e.power=`disconnecting`,e.powerDisconnect=V,u(`Disconnecting station power.`);else if(e.power===`requested`)e.power=`off`,u(`Station power request withdrawn.`);else if(e.power===`off`){if(!I())return R(`Station power comes over the umbilical: extend it first.`);e.power=`requested`,e.powerWait=e.approval,u(`Requesting station power from the dock master.`)}U()}function T(){if(e.gangway===`sealed`){if(!w())return R(`The gangway pressurizes only once the ship is secured.`);e.gangway=`pressurizing`,u(`Pressurizing the gangway.`)}else e.gangway===`open`&&(e.gangway=`sealing`,u(`Sealing the gangway.`));U()}function F(){let a=[];return e.umbilical!==`retracted`&&a.push(z()?`stop the transfers and retract the umbilical`:`retract the umbilical`),e.gangway!==`sealed`&&a.push(`seal the gangway`),a}function L(){if(!w())return;let a=F();if(a.length)return u(`Dock master: release held. First ${a.join(` and `)}.`),U();r(`releasing`),u(`Dock master: releasing the ship. Clamps opening.`),U()}let s=[[232,170],[232,228],[232,532],[232,590]],x=[[556,288],[436,292],[436,470],[556,474]],o=[318,340,408,430],i=a=>l$1.createElementNS(`http://www.w3.org/2000/svg`,a);n(`moorings`).append(...s.map((a,c)=>Object.assign(i(`path`),{id:`mooring`+c})),...o.map((a,c)=>{let k=i(`rect`);k.id=`clamp`+c;for(let[N,Q]of Object.entries({x:318,y:a,width:34,height:12,rx:3}))k.setAttribute(N,Q);return k}));let g={fuel:0,power:0},S=Pe.now();function K(a=0){let c=482+e.offset+a;return`M${c} ${452+a}C${c} ${610+a},${330+a} ${700+a},250 ${645+a}`}function m(){let a=Pe.now(),c=Math.min(.25,(a-S)/1e3);S=a,n(`ship`).setAttribute(`transform`,`translate(${e.offset} 0)`),s.forEach(([se,ee],le)=>{let[ce,be]=x[le],ve=ce+e.offset,me=e.moorings[le],He=n(`mooring`+le),Ke=me===`engaged`?0:40;He.setAttribute(`d`,`M${se} ${ee}Q${(se+ve)/2} ${(ee+be)/2+Ke} ${ve} ${be}`),He.dataset.state=me}),o.forEach((se,ee)=>{let le=n(`clamp`+ee),ce=e.clamps[ee];le.dataset.state=ce,le.setAttribute(`x`,ce===`locked`?330:ce===`open`?304:317)}),n(`gangwayTube`).dataset.state=e.gangway,n(`gangwayTube`).style.setProperty(`--fill`,e.gangwayProgress);let k=n(`umbilicalTube`);k.setAttribute(`d`,K()),k.setAttribute(`pathLength`,`100`),k.style.strokeDasharray=`${Math.max(.001,e.extension*100)} 200`,k.dataset.state=e.umbilical,n(`fuelStream`).setAttribute(`d`,K(-6)),n(`powerStream`).setAttribute(`d`,K(6)),n(`fuelStream`).classList.toggle(`idle`,e.fuelState!==`flowing`),n(`powerStream`).classList.toggle(`idle`,e.power!==`on`&&e.power!==`disconnecting`),g.fuel+=(e.fuelState===`flowing`?60:0)*c,g.power+=(e.power===`on`||e.power===`disconnecting`?80:0)*c,n(`fuelStream`).style.strokeDashoffset=g.fuel,n(`powerStream`).style.strokeDashoffset=g.power,n(`socketLamp`).dataset.state=I()?`on`:e.umbilical===`retracted`?`off`:`busy`,n(`reelLamp`).dataset.state=I()?`on`:e.umbilical===`retracted`?`off`:`busy`;let N=b(),Q=136*N;n(`tankFill`).setAttribute(`y`,448-Q),n(`tankFill`).setAttribute(`height`,Q),n(`tankFill`).dataset.level=N<.2?`low`:`ok`}let h=(a,c)=>{let k=n(a);k.textContent!==c&&(k.textContent=c)},X=a=>{let c=Math.ceil(a),k=Math.floor(c/60);return k?`${k}m ${String(c%60).padStart(2,`0`)}s`:`${c}s`};n(`mooringLamps`).innerHTML=[1,2,3,4].map(a=>`<span class="lamp-cell"><i class="light"></i>M${a}</span>`).join(``),n(`clampLamps`).innerHTML=[1,2,3,4].map(a=>`<span class="lamp-cell"><i class="light"></i>C${a}</span>`).join(``);let ue={free:[`FREE FLIGHT`,`off`],approach:[`APPROACHING`,`busy`],contact:[`DOCKING`,`busy`],secured:[`SECURED`,`ok`],releasing:[`RELEASING`,`busy`],released:[`RELEASED`,`busy`],departing:[`DEPARTING`,`busy`]};function U(){let[a,c]=ue[e.phase];h(`state`,a),n(`stateBox`).dataset.level=c,h(`berthState`,a),n(`berthState`).dataset.level=c,h(`stationRow`,e.phase===`free`?`—`:`${_} \xB7 ${G}`),h(`contactRow`,e.phase===`free`?`None`:e.phase===`approach`?`Closing \xB7 ${X(Y-e.phaseTime)}`:e.phase===`departing`?`Backing clear`:`Made · collar sealed`),h(`clearanceRow`,e.clearance?`Granted \xB7 ${e.clearance}`:e.clearanceRequired?e.phase===`free`?`Required · hail the station`:`Used for this berth`:`Not required`),n(`clearanceRow`).dataset.level=e.clearance?`ok`:e.clearanceRequired&&e.phase===`free`?`warn`:``;let k=(ee,le,ce,be)=>[...n(ee).children].forEach((ve,me)=>ve.querySelector(`i`).dataset.state=le[me]===ce?`on`:be.includes(le[me])?`busy`:`off`);k(`mooringLamps`,e.moorings,`engaged`,[`tension`,`slack`]),k(`clampLamps`,e.clamps,`locked`,[`locking`,`releasing`]);let N=e.moorings.filter(ee=>ee===`engaged`).length,Q=e.clamps.filter(ee=>ee===`locked`).length;h(`mooringCount`,e.moorings.includes(`tension`)?`TENSIONING \xB7 ${N} / 4`:e.moorings.includes(`slack`)?`RELEASING \xB7 ${N} / 4`:N?`ENGAGED \xB7 ${N} / 4`:`STOWED`),h(`clampCount`,e.clamps.includes(`locking`)?`LOCKING \xB7 ${Q} / 4`:e.clamps.includes(`releasing`)?`OPENING \xB7 ${Q} / 4`:Q?`LOCKED \xB7 ${Q} / 4`:`OPEN`),n(`mooringCount`).dataset.level=N===4?`ok`:e.moorings.some(ee=>ee===`tension`||ee===`slack`)?`busy`:`off`,n(`clampCount`).dataset.level=Q===4?`ok`:e.clamps.some(ee=>ee===`locking`||ee===`releasing`)?`busy`:`off`,h(`gangwayRow`,{sealed:`Sealed`,pressurizing:`Pressurizing \xB7 ${Math.round(e.gangwayProgress*100)}%`,open:`Pressurized · hatches open`,sealing:`Sealing \xB7 ${Math.round((1-e.gangwayProgress)*100)}%`}[e.gangway]),h(`umbilicalRow`,{retracted:`RETRACTED`,extending:`EXTENDING \xB7 ${Math.round(e.extension*100)}%`,connected:`CONNECTED`,retracting:`RETRACTING \xB7 ${Math.round((1-e.extension)*100)}%`}[e.umbilical]),n(`umbilicalRow`).dataset.level=I()?`ok`:e.umbilical===`retracted`?`off`:`busy`,n(`umbilicalFill`).style.width=e.extension*100+`%`,h(`fuelRow`,`${(b()*100).toFixed(1)}%`),n(`fuelFill`).style.width=b()*100+`%`,n(`fuelFill`).dataset.level=b()<.2?`low`:`ok`,h(`fuelSub`,e.fuelState===`flowing`?`Taking fuel \xB7 ${v(C)} units/s \xB7 full in ${X((D-e.fuel)/C)}`:e.fuelState===`requested`?`Awaiting the dock master`:`${v(Math.round(e.fuel))} of ${v(D)} units`),h(`powerRow`,{off:`OFF`,requested:`REQUESTED`,on:`ON \xB7 ${W} PU`,disconnecting:`DISCONNECTING`}[e.power]),n(`powerRow`).dataset.level=e.power===`on`?`ok`:e.power===`off`?`off`:`busy`,h(`powerSub`,e.power===`on`?`Station power on our bus`:e.power===`disconnecting`?`Disconnecting \xB7 ${X(e.powerDisconnect)}`:e.power===`requested`?`Awaiting the dock master`:I()?`Available on request`:`Needs the umbilical`),h(`lifeRow`,I()?`Station · over the umbilical`:`Ship`),h(`dataRow`,I()?`Connected · station network`:`Offline`);let se=[e.fuelState===`flowing`,e.power===`on`].filter(Boolean).length;h(`servicesState`,se?`${se} ACTIVE`:I()?`READY`:`NONE`),n(`servicesState`).dataset.level=se?`busy`:I()?`ok`:`off`,h(`tankPercent`,`${Math.round(b()*100)}%`),h(`busPower`,e.power===`on`?`+${W} PU`:`SHIP POWER`),n(`busPower`).dataset.state=e.power===`on`?`station`:``,Ge(),te(),Ue(),We(),Be(),ze()}let oe=``;function te(){let a=de.lines([]),c=a.join(`|`);c!==oe&&(oe=c,n(`criticalBanner`).replaceChildren(...a.map(k=>{let N=l$1.createElement(`div`),Q=l$1.createElement(`b`);return Q.textContent=`CRITICAL`,N.append(Q,k.replace(/^CRITICAL/,``)),N})),n(`criticalBanner`).hidden=!a.length)}let Fe=``;function Ue(){let a=w()&&e.stationRepair?re:null,c=JSON.stringify(a);if(c===Fe||(Fe=c,n(`stationRepair`).hidden=!a,!a))return;let k=a.systems.reduce((N,Q)=>N+Q.units,0);h(`stationRepairState`,`\xD7${v(a.multiplier)}`),h(`stationRepairNote`,`${a.stationName}'s repair drones \xB7 not under the crew's control`),n(`stationRepairState`).dataset.level=a.systems.length?`busy`:`ok`,n(`stationRepair`).title=`${a.stationName}'s drones repair at ${v(a.multiplier)}\xD7 the rate \xB7 ${k} unit${k===1?``:`s`} at work`,n(`stationRepairList`).replaceChildren(...a.systems.map(N=>{let Q=l$1.createElement(`li`),se=l$1.createElement(`span`),ee=l$1.createElement(`b`);return se.textContent=`${N.name} \xB7 ${N.units} unit${N.units===1?``:`s`}`,ee.textContent=`+${N.percentPerSecond.toFixed(2)} %/s`,Q.append(se,ee),Q}))}function he(a,c,{disabled:k=!1,level:N=``}={}){let Q=n(a);Q.disabled=k,Q.dataset.level=N,Q.setAttribute(`aria-pressed`,String(N===`on`)),h(Q.querySelector(`span:last-child`).id,c)}function Ge(){let a=e.umbilical;he(`umbilicalBtn`,a===`connected`?`RETRACT UMBILICAL`:a===`extending`?`EXTENDING ${Math.round(e.extension*100)}%`:a===`retracting`?`RETRACTING ${Math.round((1-e.extension)*100)}%`:`EXTEND UMBILICAL`,{disabled:a===`retracted`&&!w()||a===`extending`||a===`retracting`,level:a===`connected`?`on`:a===`retracted`?``:`busy`});let c=e.fuel>=D-.5;he(`fuelBtn`,e.fuelState===`flowing`?`STOP FUEL`:e.fuelState===`requested`?`AWAITING STATION`:c?`TANK FULL`:`REQUEST FUEL`,{disabled:e.fuelState===`off`&&(!I()||c),level:e.fuelState===`flowing`?`on`:e.fuelState===`requested`?`busy`:``}),he(`powerBtn`,e.power===`on`?`STOP POWER`:e.power===`requested`?`AWAITING STATION`:e.power===`disconnecting`?`DISCONNECTING ${Math.ceil(e.powerDisconnect)}s`:`REQUEST POWER`,{disabled:e.power===`off`&&!I()||e.power===`disconnecting`,level:e.power===`on`?`on`:e.power===`off`?``:`busy`});let k=e.gangway;he(`gangwayBtn`,k===`open`?`SEAL GANGWAY`:k===`pressurizing`?`PRESSURIZING ${Math.round(e.gangwayProgress*100)}%`:k===`sealing`?`SEALING`:`PRESSURIZE GANGWAY`,{disabled:k===`sealed`&&!w()||k===`pressurizing`||k===`sealing`,level:k===`open`?`on`:k===`sealed`?``:`busy`})}function We(){let a,c;e.phase===`free`?e.clearance?(a=`Docking clearance from ${e.clearance}. Auto Dock from the Helm within 10 km.`,c=`ok`):e.clearanceRequired?(a=`Free flight. Hail a station from Communications for docking clearance, then dock from the Helm.`,c=`off`):(a=`Free flight. Dock at a station from the Helm.`,c=`off`):e.phase===`approach`?(a=`Closing on ${G} \xB7 contact in ${X(Y-e.phaseTime)}.`,c=`busy`):e.phase===`contact`?(a=`Contact. The station is running out its moorings and locking the clamps.`,c=`busy`):e.phase===`releasing`?(a=`The station is releasing us: the clamps open, then the moorings reel in.`,c=`busy`):e.phase===`released`?(a=`Released by the station. Undock from the Helm to back clear.`,c=`busy`):e.phase===`departing`?(a=`Clear to depart: backing out of ${G}.`,c=`busy`):e.fuelState===`flowing`?(a=`Refuelling \xB7 ${(b()*100).toFixed(1)}% \xB7 full in ${X((D-e.fuel)/C)}.`,c=`busy`):e.umbilical===`extending`||e.umbilical===`retracting`?(a=`Umbilical ${e.umbilical} \xB7 ${Math.round(e.extension*100)}% out.`,c=`busy`):e.fuelState===`requested`||e.power===`requested`?(a=`Awaiting the dock master.`,c=`busy`):I()&&b()<.2?(a=`Fuel at ${(b()*100).toFixed(0)}%. Request fuel from the station.`,c=`warn`):I()?(a=e.power===`on`?`Station power on our bus \xB7 ${W} PU.`:`Umbilical connected. Request fuel or station power.`,c=`ok`):e.gangway===`open`?(a=`Secured at ${G}. Gangway open for crew transfer.`,c=`ok`):(a=`Secured at ${G}. Extend the umbilical for station services.`,c=`ok`),h(`advisory`,a),n(`advisory`).dataset.level=c}let Ce=``;function Be(){if(!n(`logDialog`).open)return;let a=e.log.map(c=>c.time+c.text).join(`|`);a!==Ce&&(Ce=a,n(`logList`).replaceChildren(...e.log.length?e.log.map(c=>Object.assign(l$1.createElement(`li`),{innerHTML:`<time>${c.time}</time><span></span>`})):[Object.assign(l$1.createElement(`li`),{className:`empty`,textContent:`Nothing logged yet.`})]),[...n(`logList`).children].forEach((c,k)=>e.log[k]&&(c.querySelector(`span`).textContent=e.log[k].text)))}ie.wireDialogs(),n(`umbilicalBtn`).onclick=y,n(`fuelBtn`).onclick=p,n(`powerBtn`).onclick=E,n(`gangwayBtn`).onclick=T,n(`logBtn`).onclick=()=>{Ce=``,ie.openDialog(`logDialog`),Be()};let Te=ie.fieldForm(n(`menuDialog`),{fuel:{title:`FUEL IN THE TANK`,unit:`%`,decimals:1,value:35,format:a=>a.toFixed(1)+`%`,validate:a=>a>=0&&a<=100?null:`Enter 0 to 100%.`},approval:{title:`DOCK MASTER REPLY TIME`,unit:`s`,decimals:1,value:e.approval,format:a=>a.toFixed(1)+` s`,validate:a=>a>=0&&a<=60?null:`Enter 0 to 60 seconds.`}},{onChange(a,c){a===`fuel`?e.fuel=D*c/100:e.approval=c,U()}});function Ae(a){n(`menuMain`).hidden=a!==`main`,n(`demoControls`).hidden=a!==`demo`,n(`menuBack`).hidden=a===`main`,h(`menuTitle`,a===`main`?`MENU`:`DEMO CONTROLS`),Te.closePad()}n(`menuBtn`).onclick=()=>(Ae(`main`),ie.openDialog(`menuDialog`)),n(`openDemoControls`).onclick=()=>{Object.assign(Te.values,{fuel:+(b()*100).toFixed(1),approval:e.approval}),Te.paint(),Ae(`demo`),ze()},n(`menuBack`).onclick=()=>Ae(`main`),n(`resetDemo`).onclick=()=>{e=ae(),u(`Demo reset: secured at ${G}.`),n(`menuDialog`).close(),U()},n(`demoDock`).onclick=()=>{if(e.phase===`free`){if(e.clearanceRequired&&!e.clearance)return R(`Auto Dock refused: no docking clearance. Hail the station from Communications.`);r(`approach`),e.offset=J,u(`Approaching ${_}, ${G}.`),U()}},n(`demoUndock`).onclick=()=>{if(e.phase===`released`)return r(`departing`),u(`Backing clear of ${_}.`),U();Object.assign(e,{phase:`free`,phaseTime:0,offset:J,moorings:[`stowed`,`stowed`,`stowed`,`stowed`],clamps:[`open`,`open`,`open`,`open`],umbilical:`retracted`,extension:0,gangway:`sealed`,gangwayProgress:0,fuelState:`off`,power:`off`}),u(`Demo: undocked. Free flight.`),U()},n(`demoRelease`).onclick=L,n(`demoClearance`).onclick=()=>{e.phase!==`free`||e.clearance||(e.clearance=_,u(`Docking clearance granted by ${_}.`),U())},n(`demoClearanceRequired`).onchange=()=>{e.clearanceRequired=n(`demoClearanceRequired`).checked,u(e.clearanceRequired?`Stations now require docking clearance.`:`Docking clearance is no longer required.`),U()},n(`demoStationRepair`).onchange=()=>(e.stationRepair=n(`demoStationRepair`).checked,U()),n(`demoStationFuel`).onchange=()=>e.stationFuel=n(`demoStationFuel`).checked,n(`demoStationPower`).onchange=()=>e.stationPower=n(`demoStationPower`).checked;function ze(){!n(`menuDialog`).open||n(`demoControls`).hidden||(n(`demoDock`).disabled=e.phase!==`free`,n(`demoUndock`).disabled=e.phase===`free`,h(`demoUndock`,e.phase===`released`?`AUTO UNDOCK`:`UNDOCK NOW`),n(`demoClearance`).disabled=e.phase!==`free`||!!e.clearance,n(`demoClearanceRequired`).checked=e.clearanceRequired,n(`demoStationRepair`).checked=e.stationRepair,n(`demoRelease`).disabled=!w(),n(`demoStationFuel`).checked=e.stationFuel,n(`demoStationPower`).checked=e.stationPower,h(`demoStatus`,`${ue[e.phase][0].toLowerCase().replace(/^./,a=>a.toUpperCase())} \xB7 umbilical ${e.umbilical} \xB7 gangway ${e.gangway}`))}de.page([]),de.onChange(U),U(),Ne(()=>(f(),U()),O*1e3);let je=()=>{m(),Ie(je)};Ie(je),ie.startClock(),ie.guardTouch(),ne.DockingControl={state:()=>structuredClone(e),step(a){for(let c=0;c<a-1e-9;c+=O)f();U(),m()},FUEL_CAPACITY:D,FUEL_RATE:C}})(),ne.DockingControl!==void 0&&(we=ne.DockingControl),A.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ee=(function(){"use strict";let n=`xmps-demo-habitability`;function R(){try{let P=JSON.parse(ge.getItem(n)||`null`);return P&&typeof P.habitable==`boolean`?P:{habitable:!0}}catch{return{habitable:!0}}}function Z(P,B=``){let $=R();if(!($.habitable===P&&(P||$.cause===B))){try{ge.setItem(n,JSON.stringify({habitable:P,cause:B,at:ye.now()}))}catch{}j()}}let v=null,O=null;function Y(){let P=l$1.createElement(`style`);P.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,l$1.head.append(P),v=l$1.createElement(`div`),v.className=`non-habitable`,v.id=`nonHabitable`,v.setAttribute(`role`,`alertdialog`),v.setAttribute(`aria-modal`,`true`),v.setAttribute(`aria-labelledby`,`nonHabitableTitle`),v.hidden=!0,v.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,l$1.body.append(v)}function j(){if(!v)return;let P=R();if(v.hidden=P.habitable,v.querySelector(`#nonHabitableCause`).textContent=P.cause?P.cause.toUpperCase():``,v.querySelectorAll(`button, a`).forEach(B=>B.remove()),O){let B=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});B.onclick=O,v.append(B)}else v.append(Object.assign(l$1.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));P.habitable||l$1.querySelectorAll(`dialog[open]`).forEach(B=>B.close())}let H=!1;function M({onRestart:P}={}){O=P||O,v||Y(),H||(H=!0,pe(`storage`,B=>{(B.key===n||B.key===null)&&j()})),j()}return l$1.currentScript?.hasAttribute(`data-watch`)&&(l$1.body?M():pe(`DOMContentLoaded`,()=>M())),{KEY:n,read:R,report:Z,watch:M}})();return{ConsoleUI:[()=>ie,n=>{ie=n}],QuickSwitch:[()=>ke,n=>{ke=n}],FullscreenMenu:[()=>xe,n=>{xe=n}],AppShell:[()=>Se,n=>{Se=n}],DemoCombat:[()=>de,n=>{de=n}],DockingControl:[()=>we,n=>{we=n}],Habitability:[()=>Ee,n=>{Ee=n}]}}export{mt as background,ht as css,pt as folder,bt as markup,ft as rootAttributes,yt as run,vt as scripts,ut as slug,gt as webgl};