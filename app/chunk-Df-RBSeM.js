import{n as m,t as l}from"./main-6MZKFHXQ.js";var Pa=`Transporter`;var za=`transporter`;var Ba=!1;var qa=!1;var $a={class:`transporter`};var Fa=`/* Shared/console.css */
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

/* Transporter/styles.css */
/* Transporter Control. The shared console look is in ../Shared/console.css; this adds the transfer schematic,
   the target and lever panels and the dialogs only this console has. The console is used in landscape. */
:root { --left-w: 19rem; --right-w: 17rem; --advisory-h: 2.6rem; }

/* Top bar */
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.topright { gap: 0.9rem; }
.ship-state { padding-right: 0.9rem; white-space: nowrap; }
.ship-state[data-level="warn"] { color: var(--amber); }
.ship-state[data-level="bad"] { color: var(--red); }
.ship-state[data-level="good"] { color: var(--green); }
.ship-state[data-level="off"] { color: var(--muted); }

/* A faint chart grid behind the schematic */
.mps-console.transporter {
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
/* The console's default SVG stroke is for icons; the drawings set their own. */
#schematic, #rangeMap { stroke: none; }
#schematic text { font-variant-numeric: tabular-nums; }
.s-label { fill: var(--muted); font-size: 17px; font-weight: 600; letter-spacing: 2.4px; }
.pipe-label { font-size: 13px; letter-spacing: 1.5px; }
.s-name { fill: var(--text); font-size: 22px; font-weight: 600; }
.s-value { fill: var(--text); font-size: 24px; font-weight: 600; letter-spacing: 1px; }
.s-value-sm { fill: #e8fff8; font-size: 17px; font-weight: 600; paint-order: stroke; stroke: rgba(2, 10, 20, 0.6); stroke-width: 3px; }
.s-caption { fill: var(--muted); font-size: 14px; letter-spacing: 1.4px; }
/* The buffer's state line fits inside its black box. */
.buffer-state { font-size: 11.5px; letter-spacing: 1px; }
.s-chip { fill: var(--green); font-size: 14px; font-weight: 600; letter-spacing: 1.6px; }
.s-chip[data-level="warn"] { fill: var(--amber); }
.s-chip[data-level="bad"] { fill: #ff8f9b; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; }
.s-glass { fill: none; stroke: rgba(150, 210, 255, 0.35); stroke-width: 1.5; }
.s-backing { fill: rgba(2, 8, 18, 0.84); }
.s-grid line { stroke: rgba(79, 214, 255, 0.1); stroke-width: 1; }
.s-spark { fill: #dffaff; filter: drop-shadow(0 0 3px #4fd6ff); }
.s-pipe { fill: url(#pipeShell); stroke: #4b86b8; stroke-width: 2; }
.s-channel { fill: #020a14; }
.s-stream { fill: none; stroke: #2a4f73; stroke-width: 8; stroke-linecap: round; stroke-dasharray: 6 14; transition: stroke 0.3s; }
[data-active="true"] .s-stream { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
[data-active="true"] .s-label { fill: var(--cyan); }
.s-beam { fill: url(#beamColumn); }
.s-offline { fill: #c9d6e2; font-size: 34px; font-weight: 600; letter-spacing: 6px; }
#destinationNode { cursor: pointer; outline: none; }
#destinationNode:focus-visible .s-name { fill: var(--cyan); text-decoration: underline; }
#destinationNode[data-problem="true"] .s-caption { fill: var(--amber); }

/* The places at each end of the route */
.p-glow { fill: url(#padGlow); opacity: 0.55; }
.p-base { fill: #0b2440; stroke: #4b86b8; stroke-width: 2; }
.p-top { fill: #123457; stroke: #6fb4ee; stroke-width: 1.5; }
.p-emitter { fill: #8fe9ff; stroke: #d8faff; stroke-width: 1; filter: drop-shadow(0 0 4px #4fd6ff); }
.p-crate { fill: #1a3a5c; stroke: #6fb4ee; stroke-width: 1.5; }
.p-line { fill: none; stroke: #6fb4ee; stroke-width: 2; }
.p-planet { fill: #12406b; stroke: #5fa8e6; stroke-width: 2; }
.p-moon { fill: #3a3f47; stroke: #8b96a3; stroke-width: 2; }
.p-site { fill: #ffd84a; filter: drop-shadow(0 0 4px #ffd84a); }
.p-hull { fill: #1a3a5c; stroke: #8fc4f2; stroke-width: 2; }
.p-ring { fill: none; stroke: #8fc4f2; stroke-width: 3; }

/* Selected and delivered lists under each end */
.m-name { fill: var(--text); font-size: 15px; }
.m-state { fill: var(--cyan); font-size: 12px; font-weight: 600; letter-spacing: 1px; }
.m-state[data-level="good"] { fill: var(--green); }
.m-state[data-level="warn"] { fill: var(--amber); }
.m-state[data-level="bad"] { fill: #ff8f9b; }
.m-state[data-level="off"] { fill: var(--dim); }
.m-track { fill: rgba(90, 140, 190, 0.22); }
.m-bar { fill: var(--cyan); }
.m-bar[data-level="good"] { fill: var(--green); }
.m-bar[data-level="warn"] { fill: var(--amber); }

/* Gauges (as on Reactor Control) */
.g-track { fill: none; stroke: rgba(90, 140, 190, 0.25); stroke-width: 13; stroke-linecap: round; }
.g-fill { fill: none; stroke: var(--cyan); stroke-width: 13; stroke-linecap: round; transition: stroke 0.3s; }
.g-value { fill: var(--text); font-size: 28px; font-weight: 600; }
.g-unit { fill: var(--muted); font-size: 12px; letter-spacing: 1.2px; }
.g-label { fill: var(--muted); font-size: 14px; font-weight: 600; letter-spacing: 2px; }

/* What the transporter needs, under the schematic */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--cyan);
}
.advisory[data-level="good"] { color: var(--green); }
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.25); }
.advisory[data-level="off"] { color: var(--muted); }

/* Below minimum power the panel contents become a black checkered screen. */
.offline-screen {
  flex: 1; min-height: 8rem; display: grid; place-items: center; border-radius: 0.6rem;
  background: repeating-conic-gradient(#000 0 25%, #0c1218 0 50%) 0 0 / 1.4rem 1.4rem;
  border: 1px solid var(--edge-soft); color: #c9d6e2; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.2em; text-align: center;
}

/* \u2500\u2500 Target panel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.targets { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.thead { flex: none; }
.thead small { font-size: 0.6rem; letter-spacing: 0.12em; white-space: nowrap; color: var(--amber); }
.thead h2 { white-space: nowrap; font-size: 0.85rem; }
.panel-body { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 0.7rem; }
.cgroup { display: grid; gap: 0.35rem; }
.cgroup small { font-size: 0.62rem; }
.cgroup .seg button { font-size: 0.68rem; letter-spacing: 0.06em; white-space: nowrap; min-height: 2.5rem; }
.picker { position: relative; display: grid; gap: 0.2rem; text-align: left; padding: 0.5rem 2rem 0.5rem 0.8rem; }
.picker b { font-size: 0.85rem; font-weight: 500; letter-spacing: 0.02em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.picker small { font-size: 0.58rem; }
.picker::after { content: '\u203A'; position: absolute; right: 0.8rem; top: 50%; transform: translateY(-50%); font-size: 1.3rem; color: var(--muted); }
.list-head { display: flex; justify-content: space-between; align-items: baseline; padding-top: 0.5rem; border-top: 1px solid var(--edge-soft); }
.list-head small { font-size: 0.62rem; }
.list-head b { font-size: 0.85rem; font-weight: 500; color: var(--cyan); }
.target-list { flex: 1; min-height: 0; overflow-y: auto; display: grid; align-content: start; gap: 0.45rem; padding-right: 0.15rem; scrollbar-width: thin; }
.list-note { margin: 0; font-size: 0.75rem; line-height: 1.5; color: var(--muted); }
.target-item { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; column-gap: 0.6rem; row-gap: 0.25rem; min-height: 3.3rem; padding: 0.55rem 0.7rem; text-align: left; letter-spacing: 0.02em; }
.target-item > span:not(.tbar) { display: grid; gap: 0.15rem; min-width: 0; }
.target-item b { font-size: 0.82rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.target-item small { font-size: 0.66rem; letter-spacing: 0.04em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.target-item .tk { width: 0.8rem; height: 0.8rem; margin-top: 0.2rem; border: 1.5px solid var(--cyan); border-radius: 50%; }
.target-item .tk.nonbio { border-radius: 0.15rem; transform: rotate(45deg) scale(0.85); }
.target-item[aria-pressed="true"] { border-color: var(--cyan); background: rgba(20, 80, 150, 0.55); box-shadow: inset 0 0 0.8rem rgba(79, 214, 255, 0.18); }
.target-item[aria-pressed="true"] .tk { background: var(--cyan); box-shadow: 0 0 0.5rem var(--cyan); }
.tstate { grid-column: 2; font-style: normal; font-size: 0.6rem; font-weight: 600; letter-spacing: 0.12em; color: var(--cyan); }
.tstate:empty { display: none; }
.tstate[data-level="good"] { color: var(--green); }
.tstate[data-level="warn"] { color: var(--amber); }
.tstate[data-level="bad"] { color: #ff8f9b; }
.tstate[data-level="off"] { color: var(--dim); }
.tbar { grid-column: 2; height: 0.25rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); overflow: hidden; }
.tbar i { display: block; height: 100%; width: 0; background: var(--cyan); box-shadow: 0 0 0.4rem var(--cyan); }

/* \u2500\u2500 Lever panel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.controls { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.9rem 1rem 1rem; }
.slider-pair { flex: 1; min-height: 12rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.control { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr; justify-items: start; gap: 0.15rem; }
.control small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.control b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control em { font-style: normal; font-size: 0.7rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.control .vslider { width: 100%; height: 100%; min-height: 8rem; }
.controls .rows { flex: none; }
.rows dd.warn { color: var(--amber); }
.rows dd.bad { color: #ff8f9b; }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button:disabled { opacity: 0.4; cursor: not-allowed; }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.mhead small { font-size: 0.65rem; color: var(--amber); }
.msection .seg button { font-size: 0.72rem; letter-spacing: 0.08em; }
.place-list { display: grid; gap: 0.45rem; max-height: 16rem; overflow-y: auto; }
.place { display: grid; gap: 0.2rem; text-align: left; letter-spacing: 0.02em; }
.place b { font-size: 0.88rem; font-weight: 500; }
.place small { font-size: 0.65rem; }
.place[aria-pressed="true"] { border-color: var(--cyan); background: rgba(20, 80, 150, 0.55); }
.dest-summary { display: grid; gap: 0.2rem; }
.dest-summary b { font-size: 1.25rem; font-weight: 500; }
.breathability { display: flex; gap: 0.6rem; align-items: center; padding: 0.6rem 0.8rem; border: 1px solid #32664e; border-radius: 0.5rem; background: #132e26; color: #7de7ab; font-size: 0.75rem; letter-spacing: 0.12em; }
.breathability i { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: currentColor; }
.breathability.unsafe { color: #f3b58b; background: #35231c; border-color: #805637; }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field { padding: 0.55rem 0.8rem; }
.field-grid .field b { font-size: 1.1rem; }
.field-grid .field button { min-height: 2.4rem; padding: 0.4rem 0.7rem; }
#menuDialog { width: min(42rem, 94vw); }
#diagnosticsDialog { width: min(50rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div { padding: 0.4rem 0; }
.diag-rows dd { max-width: 60%; }

/* Range map */
.wide-modal { width: min(56rem, 94vw); }
.range-body { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 1rem; align-items: start; margin-bottom: 0.8rem; }
#rangeMap { width: 100%; aspect-ratio: 1; max-height: calc(60 * var(--mps-vh, 1dvh)); display: block; border: 1px solid var(--edge-soft); border-radius: 0.7rem; }
.range-list { display: grid; gap: 0.3rem; max-height: min(26rem, calc(60 * var(--mps-vh, 1dvh))); overflow-y: auto; }
.range-row { display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 0.6rem; min-height: 0; padding: 0.45rem 0.6rem; text-align: left; letter-spacing: 0.02em; border: 1px solid transparent; border-bottom-color: var(--edge-soft); border-radius: 0.4rem; background: transparent; }
.range-row:hover:not(:disabled) { box-shadow: none; background: rgba(40, 110, 200, 0.18); }
.range-row[aria-pressed="true"] { border-color: var(--cyan); background: rgba(20, 80, 150, 0.55); box-shadow: inset 0 0 0.8rem rgba(79, 214, 255, 0.18); }
.range-row b { font-size: 0.78rem; font-weight: 500; }
.range-row small { grid-column: 1; font-size: 0.62rem; }
.range-row em { grid-row: 1 / 3; grid-column: 2; align-self: center; font-style: normal; font-size: 0.6rem; font-weight: 600; letter-spacing: 0.1em; color: var(--green); }
.range-row.blocked em { color: var(--amber); }
.range-row.blocked b { color: var(--muted); }
.range-row[aria-pressed="true"] b { color: var(--text); }
.r-bg { fill: #020a14; }
.r-earth { fill: #0f3a63; stroke: #5fa8e6; stroke-width: 2; }
.r-moon { fill: #33383f; stroke: #8b96a3; stroke-width: 2; }
.r-body { fill: var(--muted); font-size: 18px; letter-spacing: 2px; }
.r-range { fill: rgba(79, 214, 255, 0.04); stroke: var(--cyan); stroke-width: 2; stroke-dasharray: 10 8; }
.r-path { stroke-width: 1.5; }
.r-path.clear { stroke: rgba(79, 224, 141, 0.55); }
.r-path.blocked { stroke: rgba(255, 182, 72, 0.25); stroke-dasharray: 4 6; }
.r-path.source, .r-path.destination { stroke: var(--cyan); stroke-width: 3; }
.r-place.clear { fill: var(--green); }
.r-place.blocked { fill: #6b5a3c; }
.r-place.source, .r-place.destination { fill: var(--cyan); stroke: #fff; stroke-width: 2; }
.r-ship { fill: var(--cyan); stroke: #fff; stroke-width: 1.5; }
.r-place { cursor: pointer; }
/* The location picked in the list */
.r-pick { pointer-events: none; --pick: #ffe36e; }
.r-pick.blocked { --pick: #ffb648; }
.r-pick-path { stroke: var(--pick); stroke-width: 3; stroke-dasharray: 10 6; filter: drop-shadow(0 0 4px var(--pick)); }
.r-pick-ring { fill: none; stroke: var(--pick); stroke-width: 3; filter: drop-shadow(0 0 6px var(--pick)); }
.r-pick-pulse { fill: none; stroke: var(--pick); stroke-width: 3; transform-box: fill-box; transform-origin: center; animation: pick-pulse 1.4s ease-out infinite; }
.r-pick-dot { fill: var(--pick); stroke: #fff; stroke-width: 2; }
.r-pick-arrow { fill: var(--pick); stroke: #fff; stroke-width: 1.5; filter: drop-shadow(0 0 6px var(--pick)); }
.r-pick-label { fill: #fff; font-size: 22px; font-weight: 600; paint-order: stroke; stroke: rgba(2, 10, 20, 0.85); stroke-width: 5px; }
.r-pick-detail { fill: var(--pick); font-size: 16px; letter-spacing: 1.5px; paint-order: stroke; stroke: rgba(2, 10, 20, 0.85); stroke-width: 4px; }
@keyframes pick-pulse { from { transform: scale(1); opacity: 0.9; } to { transform: scale(2.6); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .r-pick-pulse { animation: none; opacity: 0; } }

/* Combat (Beta9; the live console's look): critical damage, troops in the target list, shielded places */
.crit-banner { flex: none; width: 100%; box-sizing: border-box; margin: 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 0.5rem; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
.target-item .troop-tag { display: inline-block; padding: 0 0.3rem; border: 1px solid var(--amber); border-radius: 3px; color: var(--amber); font-style: normal; font-size: 0.62rem; letter-spacing: 0.08em; vertical-align: 0.08em; }
.target-item.troop small { color: var(--green); }
.target-item.out-of-action small { color: #ff8f9b; font-weight: 600; }
.target-item.out-of-action .troop-tag { border-color: var(--red); color: #ff8f9b; }
.place .shield-tag { font-style: normal; font-weight: 600; letter-spacing: 0.08em; color: #ff8f9b; }
.place.shielded { border-color: rgba(255, 79, 79, 0.55); }
.range-row.shielded em { color: #ff8f9b; }
`;var ja=`<!-- The transfer schematic fills the space between the side panels: source pad, pattern buffer, destination. -->
<svg id="schematic" viewBox="0 0 1000 880" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Targets dematerialize from the source into the pattern buffer, then materialize at the destination">
  <defs>
    <radialGradient id="padGlow"><stop offset="0" stop-color="#bff6ff" stop-opacity="0.9"/><stop offset=".45" stop-color="#4fd6ff" stop-opacity="0.45"/><stop offset="1" stop-color="#0a3a66" stop-opacity="0"/></radialGradient>
    <linearGradient id="beamColumn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9ff0ff" stop-opacity="0.75"/><stop offset=".7" stop-color="#4fd6ff" stop-opacity="0.18"/><stop offset="1" stop-color="#4fd6ff" stop-opacity="0"/></linearGradient>
    <linearGradient id="bufferLiquid" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1a6fe6" stop-opacity="0.85"/><stop offset="1" stop-color="#4fd6ff" stop-opacity="0.55"/></linearGradient>
    <linearGradient id="pipeShell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5a82"/><stop offset=".45" stop-color="#0e2742"/><stop offset="1" stop-color="#173a5c"/></linearGradient>
    <pattern id="checker" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#000"/><rect width="14" height="14" fill="#0c1218"/><rect x="14" y="14" width="14" height="14" fill="#0c1218"/></pattern>
    <clipPath id="bufferClip"><rect x="398" y="282" width="204" height="296" rx="34"/></clipPath>
  </defs>

  <!-- Gauges across the top -->
  <g id="gauges"></g>

  <g id="stations">
    <!-- Source -->
    <g id="sourceNode" class="node">
      <text class="s-label" x="150" y="262" text-anchor="middle">SOURCE</text>
      <text id="sourceName" class="s-name" x="150" y="292" text-anchor="middle">Transporter Pad</text>
      <text id="sourceWhere" class="s-caption" x="150" y="316" text-anchor="middle">ON BOARD \xB7 DECK 4</text>
      <rect id="sourceBeam" x="92" y="300" width="116" height="120" class="s-beam" opacity="0"/>
      <g class="pad-art" transform="translate(150 430)"></g>
      <text id="sourceShield" class="s-chip" x="150" y="530" text-anchor="middle" hidden></text>
    </g>

    <!-- Dematerialize stream into the buffer -->
    <g id="dematPipe">
      <text class="s-label pipe-label" x="320" y="402" text-anchor="middle">DEMATERIALIZE</text>
      <rect x="250" y="416" width="140" height="32" rx="8" class="s-pipe"/>
      <rect x="250" y="424" width="140" height="16" class="s-channel"/>
      <line id="dematStream" x1="252" y1="432" x2="388" y2="432" class="s-stream"/>
      <text id="dematReading" class="s-caption" x="320" y="474" text-anchor="middle">0%</text>
    </g>

    <!-- Pattern buffer -->
    <g id="buffer">
      <text class="s-label" x="500" y="252" text-anchor="middle">PATTERN BUFFER</text>
      <rect x="390" y="274" width="220" height="312" rx="40" class="s-shell"/>
      <g clip-path="url(#bufferClip)">
        <rect id="bufferFill" x="398" y="578" width="204" height="0" fill="url(#bufferLiquid)"/>
        <g id="bufferGrid" class="s-grid"></g>
        <g id="bufferSparks"></g>
      </g>
      <rect x="398" y="282" width="204" height="296" rx="34" class="s-glass"/>
      <rect x="410" y="384" width="180" height="92" rx="10" class="s-backing"/>
      <text id="bufferCount" class="s-value" x="500" y="424" text-anchor="middle">EMPTY</text>
      <text id="bufferState" class="s-caption buffer-state" x="500" y="456" text-anchor="middle">AWAITING PATTERNS</text>
      <text id="bufferPercent" class="s-value-sm" x="500" y="316" text-anchor="middle">0%</text>
      <text id="routeLine" class="s-caption" x="500" y="618" text-anchor="middle">NO TARGETS SELECTED</text>
    </g>

    <!-- Materialize stream out of the buffer -->
    <g id="matPipe">
      <text class="s-label pipe-label" x="680" y="402" text-anchor="middle">MATERIALIZE</text>
      <rect x="610" y="416" width="140" height="32" rx="8" class="s-pipe"/>
      <rect x="610" y="424" width="140" height="16" class="s-channel"/>
      <line id="matStream" x1="612" y1="432" x2="748" y2="432" class="s-stream"/>
      <text id="matReading" class="s-caption" x="680" y="474" text-anchor="middle">0%</text>
    </g>

    <!-- Destination -->
    <g id="destinationNode" class="node" role="button" tabindex="0" aria-label="Choose the destination">
      <text class="s-label" x="850" y="262" text-anchor="middle">DESTINATION</text>
      <text id="destinationName" class="s-name" x="850" y="292" text-anchor="middle">Cargo Bay</text>
      <text id="destinationWhere" class="s-caption" x="850" y="316" text-anchor="middle">ON BOARD \xB7 DECK 6</text>
      <rect id="destinationBeam" x="792" y="300" width="116" height="120" class="s-beam" opacity="0"/>
      <g class="pad-art" transform="translate(850 430)"></g>
      <text id="destinationAir" class="s-chip" x="850" y="530" text-anchor="middle">BREATHABLE \xB7 289 K</text>
      <text id="destinationShield" class="s-chip" x="850" y="556" text-anchor="middle" hidden></text>
    </g>

    <!-- Selected targets waiting at the source, and what has been delivered -->
    <g id="manifest"><text class="s-label" x="150" y="582" text-anchor="middle">SELECTED <tspan id="manifestCount">0</tspan></text></g>
    <g id="deliveredList"><text class="s-label" x="850" y="582" text-anchor="middle">DELIVERED <tspan id="deliveredCount">0</tspan></text></g>
  </g>

  <!-- Below minimum power the workspace is replaced by a checkered screen. -->
  <g id="offline" hidden>
    <rect x="20" y="230" width="960" height="640" rx="16" fill="url(#checker)" stroke="rgba(70,160,240,.35)"/>
    <text class="s-offline" x="500" y="540" text-anchor="middle">SYSTEM NOT AVAILABLE</text>
    <text id="offlineNote" class="s-caption" x="500" y="580" text-anchor="middle"></text>
  </g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">TRANSPORTER CONTROL</div>
    <div class="scan-caption" id="caption">COMPACT TRANSPORTER \xB7 MARK I \xB7 RANGE 10,000 KM \xB7 POWER IN PU</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state shield-state" id="shieldBox" title="Our shields"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z"/></svg><span id="shieldState">SHIELDS DOWN</span></div>
    <div class="ship-state cycle-state" id="stateBox" title="Transport cycle"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="19" rx="7" ry="2.4"/><path d="M7 17V7M17 17V7M12 16V4"/><path d="M9.5 12h5M9.5 8h5"/></svg><span id="state">STANDBY</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: what we are beaming, and from where -->
<div class="col left">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel targets" aria-label="Target scan">
    <div class="thead"><h2>TARGET SCAN</h2><small id="targetNote">01 \xB7 ACQUIRE</small></div>
    <div class="offline-screen" role="status" hidden>SYSTEM NOT AVAILABLE</div>
    <div class="panel-body" id="sourceControls">
      <div class="cgroup"><small>TARGET TYPE</small>
        <div class="seg" role="group" aria-label="Target type"><button type="button" data-kind="bio">BIO \xB7 PERSONNEL</button><button type="button" data-kind="nonbio">NON-BIO \xB7 CARGO</button></div></div>
      <div class="cgroup"><small>TARGET LOCATION</small>
        <div class="seg" role="group" aria-label="Target location"><button type="button" data-source="pad">PAD</button><button type="button" data-source="cargo">CARGO BAY</button><button type="button" data-source="other">OTHER</button></div></div>
      <button type="button" id="sourceOther" class="picker" data-open="sourceDialog" hidden><small>WITHIN RANGE</small><b id="sourceOtherName">\u2014</b></button>
      <button type="button" id="scan" class="primary wide">SCAN LOCATION</button>
      <div class="list-head"><small>AVAILABLE TARGETS</small><b id="scanCount">\u2014</b></div>
      <div id="targetList" class="target-list" role="list" aria-label="Available transport targets"></div>
      <p id="scanNote" class="list-note">Scan the selected location to acquire targets.</p>
    </div>
  </section>
</div>

<!-- Right: the two power levers -->
<div class="col right">
  <section class="panel controls" aria-label="Pattern transfer">
    <div class="thead"><h2>TRANSFER</h2><small id="transferNote"></small></div>
    <div class="offline-screen" role="status" hidden>SYSTEM NOT AVAILABLE</div>
    <div class="slider-pair">
      <div class="control" id="dematControl">
        <small>DEMATERIALIZE</small><b id="dematValue">0%</b><em>into buffer</em>
        <div id="dematSlider" class="vslider range-slider" aria-label="Dematerialization power"></div>
      </div>
      <div class="control" id="matControl">
        <small>MATERIALIZE</small><b id="matValue">0%</b><em>to destination</em>
        <div id="matSlider" class="vslider range-slider" aria-label="Materialization power"></div>
      </div>
    </div>
    <dl class="rows">
      <div><dt>MINIMUM REQUIRED</dt><dd id="minimumReading">\u2014</dd></div>
      <div><dt>POWER IN USE</dt><dd id="powerUsed">\u2014</dd></div>
      <div><dt>AVAILABLE POWER</dt><dd id="powerAvailable">\u2014</dd></div>
      <div><dt>TRANSFER SPEED</dt><dd id="speedReading">\u2014</dd></div>
      <div><dt>STAGE PROGRESS</dt><dd id="stageReading">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Transporter functions">
  <button type="button" data-open="destinationDialog" id="destinationBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></span>DESTINATION</button>
  <button type="button" data-open="rangeDialog" id="rangeBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="14" r="5"/><circle cx="17.5" cy="6.5" r="1.8"/><path d="M3.5 5.5a11 11 0 0 1 16 13"/></svg></span>RANGE MAP</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="clearTransport"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/></svg></span>CLEAR TRANSPORT</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Destination: where the patterns materialize, and the conditions there -->
<dialog id="destinationDialog" class="modal" aria-labelledby="destinationTitle">
  <div class="mhead"><h2 id="destinationTitle">DESTINATION</h2><small id="destinationLock"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="msection">
    <div class="seg" role="group" aria-label="Destination location"><button type="button" data-destination="pad">TRANSPORTER PAD</button><button type="button" data-destination="cargo">CARGO BAY</button><button type="button" data-destination="other">OTHER LOCATION</button></div>
    <div id="destinationList" class="place-list" role="list" aria-label="Destinations within range" hidden></div>
  </div>
  <div class="msection">
    <h3>DESTINATION CONDITIONS</h3>
    <div class="dest-summary"><b id="dlgDestinationName">Cargo Bay</b><small id="dlgDestinationWhere">ON BOARD \xB7 DECK 6</small></div>
    <div id="breathability" class="breathability"><i></i><b>BREATHABLE</b></div>
    <dl class="rows" id="atmosphere"></dl>
    <p id="environmentNote" class="mnote"></p>
  </div>
</dialog>

<!-- Source: a location within range for Other -->
<dialog id="sourceDialog" class="modal narrow" aria-labelledby="sourceTitle">
  <div class="mhead"><h2 id="sourceTitle">TARGET LOCATION</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="sourceList" class="place-list" role="list" aria-label="Locations within range"></div>
  <p class="mnote">Only locations within transporter range and clear of planetary obstruction are offered.</p>
</dialog>

<!-- Range map: the ship, Earth, the survey moon and every external location -->
<dialog id="rangeDialog" class="modal wide-modal" aria-labelledby="rangeTitle">
  <div class="mhead"><h2 id="rangeTitle">RANGE MAP</h2><small id="rangeNote"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="range-body">
    <svg id="rangeMap" viewBox="-500 -500 1000 1000" role="img" aria-label="Transporter range around our ship"></svg>
    <div id="rangeList" class="range-list"></div>
  </div>
  <p class="mnote">A beam may not pass through a planet or moon. Range is measured to the surface location, not the planet's centre. Positions are local demo fixtures.</p>
</dialog>

<!-- Diagnostics: every reading in one place -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fictional discovery model; power ratings, masses and speeds are provisional.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Transporter mark, range and mass limits, power, shields, ship position and reset</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>TRANSPORTER</h3>
        <div class="seg" role="group" aria-label="Transporter mark"><button type="button" data-mark="1">MARK I</button><button type="button" data-mark="2">MARK II</button><button type="button" data-mark="3">MARK III</button></div>
        <div class="field-grid">
          <div class="field" data-field="range"><div><small>RANGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="lockSeconds"><div><small>TARGET LOCK TIME</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxMass"><div><small>PAD MAX MASS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxCargoMass"><div><small>CARGO MAX MASS</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection">
        <h3>POWER AND SPEED</h3>
        <div class="field-grid">
          <div class="field" data-field="minPower"><div><small>MINIMUM / IDLE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxPower"><div><small>MAX VARIABLE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="bus"><div><small>BUS SUPPLY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="restrictor"><div><small>RESTRICTOR</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="fastest"><div><small>FASTEST STAGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="slowest"><div><small>LOWEST STAGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection">
        <h3>SHIELDS AND SHIP</h3>
        <label class="switch"><input type="checkbox" id="ourShields"><span></span>Our shields up</label>
        <label class="switch"><input type="checkbox" id="remoteShields"><span></span>Other ship (TNS Resolute) shields up</label>
        <div class="field-grid">
          <div class="field" data-field="bearing"><div><small>BEARING AROUND EARTH</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="altitude"><div><small>ALTITUDE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p id="lockedNote" class="mnote">Mark, range, mass limits and ship position are locked during a transport cycle.</p>
      </div>
      <div class="msection">
        <h3>DEMO</h3>
        <div class="mrow"><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
        <p class="mnote">Reset returns every person and item to its original location and clears the transport.</p>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var Ua=[`Shared/console-ui.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Transporter/transporter.js`,`Shared/habitability.js`];function Ha(P){var xe=P.globals.window;P.globals.self;P.globals.globalThis;P.globals.top;P.globals.parent;var d=P.globals.document,dt=P.globals.location;P.globals.history;var Ie=P.globals.localStorage,ct=P.globals.sessionStorage,Pe=P.globals.setTimeout,Ve=P.globals.setInterval,pt=P.globals.clearTimeout,Ut=P.globals.clearInterval,mt=P.globals.requestAnimationFrame;P.globals.cancelAnimationFrame;var Oe=P.globals.addEventListener;P.globals.removeEventListener;P.globals.dispatchEvent;P.globals.open;P.globals.Audio;P.globals.AudioContext;P.globals.webkitAudioContext;P.globals.fetch;var Ht=P.globals.performance,ut=P.globals.Date;P.globals.MPS_CLOCK;var ft=P.globals.MPS_STATIONS,ht=P.globals.MPS_DISPLAY;P.globals.module;P.globals.exports;P.globals.define;var we,Ye,Xe,Ze,me,Qe,Je;P.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var we=(function(){"use strict";let r=a=>d.getElementById(a),B=(a,s,f)=>Math.min(f,Math.max(s,a)),ee=()=>parseFloat(getComputedStyle(d.documentElement).fontSize)||16;function E(){I(),Ve(I,1e3)}let J=null;function K(a){let s=r(`notice`);s.textContent!==a&&(s.textContent=a),s.classList.add(`show`),pt(J),J=Pe(()=>s.classList.remove(`show`),4500)}let F=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,ae={LY:F,BKM:1e9,MKM:1e6,KM:1};function j(a){return a>=F*.01?`LY`:a>=1e9?`BKM`:a>=1e6?`MKM`:`KM`}function $(a){let s=j(a),f=a/ae[s];return(f>=100?f.toLocaleString(void 0,{maximumFractionDigits:0}):f.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:s===`LY`?3:1}))+` `+s}function i(a){let s=j(a),f=a/ae[s],x={LY:f===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[s];return f.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:s===`LY`?3:1})+` `+x}let z=a=>NavWorld.courseLabel(a),V=a=>NavWorld.turnLabel(Math.abs(a)<.05?0:a);function Y(a,s){let{min:f,max:x,step:t}=s,m=s.value,D=Infinity,S=-Infinity,L=!1,w=!1;a.tabIndex=0,a.setAttribute(`role`,`slider`),a.setAttribute(`aria-orientation`,`vertical`),a.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let u=g=>a.querySelector(`.vs-`+g),T=g=>x===f?0:(g-f)/(x-f);function p(g){let q=t?Math.round((g-f)/t)*t+f:g;return B(+q.toFixed(6),Math.max(f,S),Math.min(x,D))}function l(){let g=T(m)*100;u(`thumb`).style.bottom=g+`%`,u(`fill`).style.height=g+`%`,u(`limit`).hidden=!(D<x),D<x&&(u(`limit`).style.height=(1-T(D))*100+`%`),u(`floor`).hidden=!(S>f),S>f&&(u(`floor`).style.height=T(S)*100+`%`),u(`value`).textContent=s.label?s.label(m):``,a.setAttribute(`aria-valuemin`,f),a.setAttribute(`aria-valuemax`,x),a.setAttribute(`aria-valuenow`,+m.toFixed(4)),a.setAttribute(`aria-valuetext`,s.format?s.format(m):String(m)),a.setAttribute(`aria-disabled`,String(L)),a.tabIndex=L?-1:0,a.querySelectorAll(`.vs-tick`).forEach(q=>q.classList.toggle(`current`,Math.abs(+q.dataset.value-m)<1e-6))}function y(g,q){if(g=p(g),g===m)return l();m=g,l(),q&&s.onInput?.(m)}function O(g){let q=u(`body`).getBoundingClientRect();y(f+B(1-(g.clientY-q.top)/q.height,0,1)*(x-f),!0)}a.addEventListener(`pointerdown`,g=>{L||(g.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture(g.pointerId),w=!0,O(g))}),a.addEventListener(`pointermove`,g=>w&&O(g));for(let g of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(g,()=>w=!1);a.addEventListener(`keydown`,g=>{if(L)return;let q=s.keyStep||t,_={ArrowUp:q,ArrowRight:q,ArrowDown:-q,ArrowLeft:-q,PageUp:q*5,PageDown:-q*5};if(g.key in _)y(m+_[g.key],!0);else if(g.key===`Home`)y(f,!0);else if(g.key===`End`)y(x,!0);else return;g.preventDefault()});function Q(g){u(`scale`).replaceChildren(...g.map(q=>{let _=d.createElement(`div`);return _.className=`vs-tick`+(q.label?` major`:``),_.style.bottom=T(q.value)*100+`%`,_.dataset.value=q.value,q.label&&_.append(Object.assign(d.createElement(`b`),{textContent:q.label})),_})),l()}return l(),{get value(){return m},set:g=>y(g,!1),setRange(g,q){f=g,x=q,m=p(m),l()},setLimit(g){g!==D&&(D=g,m=p(m),l())},setFloor(g){g!==S&&(S=g,m=p(m),l())},setDisabled(g){g!==L&&(L=g,l())},setTicks:Q}}function k(a,s){let f=String(s.value??``),x=!0;a.innerHTML=`<div class="keypad"><div class="keypad-label">${s.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${s.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${s.saveLabel||`SAVE VALUE`}</button></div></div>`;let t=a.querySelector(`[data-entry]`),m=a.querySelector(`.keypad-error`),D=()=>t.textContent=f||`0`;function S(u){m.textContent=``,u===`CLR`?f=``:u===`⌫`?f=x?``:f.slice(0,-1):u===`±`?s.signed&&(f=f.startsWith(`-`)?f.slice(1):`-`+f):(x&&(f=f.startsWith(`-`)&&s.signed?`-`:``),u===`.`?!f.includes(`.`)&&(s.decimals??3)>0&&(f+=f.replace(`-`,``)?`.`:`0.`):f.replace(/[-.]/g,``).length<10&&(!f.includes(`.`)||f.split(`.`)[1].length<(s.decimals??3))&&(f+=u)),x=!1,D()}let L=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,s.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];a.querySelector(`.keypad-keys`).replaceChildren(...L.map(u=>{if(!u)return d.createElement(`span`);let T=Object.assign(d.createElement(`button`),{type:`button`,textContent:u});return T.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[u]||u),T.onclick=()=>S(u),u===`⌫`&&(T.style.gridColumn=`span 2`),T}));function w(){let u=Number(f),T=f===``||f===`-`||!Number.isFinite(u)?`Enter a number.`:s.validate?.(u);if(T)return m.textContent=T;s.onSave(u)}a.querySelector(`[data-save]`).onclick=w,a.querySelector(`[data-cancel]`).onclick=()=>s.onCancel(),a.onkeydown=u=>{if(/^[0-9.]$/.test(u.key))S(u.key);else if(u.key===`Backspace`)S(`⌫`);else if(u.key===`-`&&s.signed)S(`±`);else if(u.key===`Enter`)w();else return;u.preventDefault()},D(),a.querySelector(`[data-save]`).focus()}function X(a,s,f={}){a.setAttribute(`inputmode`,`none`);let x=Object.assign(d.createElement(`div`),{className:`search-keys`,hidden:!0});x.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let t=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],m=x.querySelector(`.search-status`),D=()=>m.textContent=f.status?f.status():``;function S(l){let y=a.selectionStart??a.value.length,O=a.selectionEnd??a.value.length;a.setRangeText(l,y,O,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function L(){let l=a.selectionStart??a.value.length,y=a.selectionEnd??a.value.length;l===y&&l>0?a.setRangeText(``,l-1,y,`end`):l!==y&&a.setRangeText(``,l,y,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function w(l){if(l===`DONE`)return T();l===`CLEAR`?(a.value=``,a.dispatchEvent(new Event(`input`,{bubbles:!0}))):l===`⌫`?L():S(l===`SPACE`?` `:f.upper?l:l.toLowerCase())}x.querySelector(`.search-rows`).replaceChildren(...t.map(l=>{let y=Object.assign(d.createElement(`div`),{className:`search-row`});return y.replaceChildren(...[...l].map(O=>{let Q=Object.assign(d.createElement(`button`),{type:`button`,textContent:O===`SPACE`?``:O});return Q.dataset.key=O,Q.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[O]||O),O===`DONE`&&(Q.className=`primary`),Q.addEventListener(`pointerdown`,g=>g.preventDefault()),Q.addEventListener(`mousedown`,g=>g.preventDefault()),Q.onclick=()=>w(O),Q})),y})),s.after(x);function u(){!x.hidden||f.enabled&&!f.enabled()||(s.hidden=!0,x.hidden=!1,D())}function T(){x.hidden=!0,s.hidden=!1,a.blur(),f.onDone?.()}return a.addEventListener(`focus`,u),a.addEventListener(`click`,u),a.addEventListener(`input`,()=>queueMicrotask(D)),a.addEventListener(`keydown`,l=>{l.key===`Enter`&&(l.preventDefault(),T())}),{show:u,hide:T,reset:()=>{x.hidden=!0,s.hidden=!1},element:x}}function ne(a){let s=r(a);s.open||s.showModal(),s.dispatchEvent(new Event(`opened`))}function re(){d.querySelectorAll(`[data-open]`).forEach(a=>a.onclick=()=>ne(a.dataset.open)),d.querySelectorAll(`dialog [data-close]`).forEach(a=>a.onclick=()=>a.closest(`dialog`).close()),d.querySelectorAll(`dialog.modal`).forEach(a=>a.addEventListener(`click`,s=>{s.target===a&&a.close()}))}function se(a,s,{onChange:f}={}){let x=Object.fromEntries(Object.entries(s).map(([w,u])=>[w,u.value])),t=a.querySelector(`.fields-view`),m$1=d.createElement(`div`);m$1.hidden=!0,t.after(m$1);let D=t.querySelector(`[data-error]`);function S(){m$1.hidden=!0,t.hidden=!1}function L(){for(let[w,u]of Object.entries(s))a.querySelector(`[data-field="${w}"] [data-value]`).textContent=u.format(x[w])}for(let[w,u]of Object.entries(s))a.querySelector(`[data-field="${w}"] [data-edit]`).onclick=()=>{D.textContent=``,t.hidden=!0,m$1.hidden=!1,k(m$1,m(l({},u),{unit:typeof u.unit==`function`?u.unit():u.unit,value:x[w],onSave(T){x[w]=T,S(),L(),f?.(w,T)},onCancel:S}))};return a.addEventListener(`cancel`,w=>{m$1.hidden||(w.preventDefault(),S())}),a.addEventListener(`close`,S),L(),{values:x,paint:L,error:w=>D&&(D.textContent=w),closePad:S}}function oe(a,s,f,x){let t=f,m=()=>a.querySelectorAll(`[${s}]`).forEach(D=>D.classList.toggle(`active`,D.getAttribute(s)===t));return a.querySelectorAll(`[${s}]`).forEach(D=>D.onclick=()=>{t=D.getAttribute(s),m(),x?.(t)}),m(),{get value(){return t}}}let ge=a=>(a<0?`−`:``)+Math.abs(a).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,h=a=>a.toLocaleString(void 0,{maximumFractionDigits:4});function N(a,s,f,x){let t=d.createElement(`canvas`);t.width=a*f,t.height=s*f;let m=t.getContext(`2d`);m.scale(f,f);let D=7,S=()=>((D=D*16807%2147483647)-1)/2147483646,L=m.createRadialGradient(a/2,s/2,0,a/2,s/2,Math.hypot(a,s)/2);L.addColorStop(0,`#061428`),L.addColorStop(1,`#01050c`),m.fillStyle=L,m.fillRect(0,0,a,s);for(let[T,p,l,y]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let O=m.createRadialGradient(T*a,p*s,0,T*a,p*s,l*Math.max(a,s));O.addColorStop(0,y),O.addColorStop(1,`rgba(0, 0, 0, 0)`),m.fillStyle=O,m.fillRect(0,0,a,s)}let w=Math.round(a*s/(x*x*5)),u=x/16;for(let T=0;T<w;T++){let p=S();m.fillStyle=`rgba(${200+S()*55}, ${210+S()*45}, 255, ${.15+p*p*.7})`,m.beginPath(),m.arc(S()*a,S()*s,(.3+p**3*1.2)*u,0,Math.PI*2),m.fill()}return t}function Z(a){let s=10**Math.floor(Math.log10(a)),f=a/s;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*s}function C(a,s,f,x){if(![...a,...s].every(Number.isFinite))return null;let t=s[0]-a[0],m=s[1]-a[1],D=0,S=1,L=[-t,t,-m,m],w=[a[0],f-a[0],a[1],x-a[1]];for(let u=0;u<4;u++){if(L[u]===0){if(w[u]<0)return null;continue}let T=w[u]/L[u];if(L[u]<0?D=Math.max(D,T):S=Math.min(S,T),D>S)return null}return[a[0]+D*t,a[1]+D*m,a[0]+S*t,a[1]+S*m]}function W(a,s,{width:f,height:x,rem:t,avoid:m=[],keepClear:D=null}){let S=(u,T=400)=>`${T} ${u*t}px system-ui, -apple-system, "Segoe UI", sans-serif`,L=[...d.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(u=>{let T=u.getBoundingClientRect();return{x:T.left,y:T.top,w:T.width,h:T.height}});for(let u of s)L.push({x:u.x-t*.45,y:u.y-t*.45,w:t*.9,h:t*.9});let w=t*1.05;s.sort((u,T)=>T.priority-u.priority),a.textAlign=`left`,a.textBaseline=`alphabetic`;for(let u of s){a.font=S(.84,500);let T=a.measureText(u.name).width;a.font=S(.76);let p=u.detail?a.measureText(u.detail).width:0,l=Math.max(T,p),y=u.detail?w*2:w,O=u.radius+t*.55,g=[[u.x+O,u.y-w*.75],[u.x-O-l,u.y-w*.75],[u.x-l/2,u.y-O-y],[u.x-l/2,u.y+O]].find(([le,de])=>le<t*.3||de<t*.3||le+l>f-t*.3||de+y>x-t*.3||m.some(ue=>le<ue.x+ue.w&&le+l>ue.x&&de<ue.y+ue.h&&de+y>ue.y)||D&&!u.insideHub&&Math.hypot(B(D.cx,le,le+l)-D.cx,B(D.cy,de,de+y)-D.cy)<D.r?!1:!L.some(ue=>le<ue.x+ue.w+t*.3&&le+l+t*.3>ue.x&&de<ue.y+ue.h+t*.2&&de+y+t*.2>ue.y));if(!g)continue;let[q,_]=g,Te={x:q,y:_,w:l,h:y};L.push(Te),u.contact&&(u.contact.labelBox=Te),a.save(),a.shadowColor=`rgba(0, 0, 0, 0.9)`,a.shadowBlur=t*.35,a.font=S(.84,500),a.fillStyle=`#eef7ff`,a.fillText(u.name,q,_+w*.8),u.detail&&(a.font=S(.76),a.fillStyle=`#9fbad1`,a.fillText(u.detail,q,_+w*1.82)),a.restore()}}function U(){d.addEventListener(`contextmenu`,a=>{a.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&a.preventDefault()})}function I(){let a=new ut,s=f=>String(f).padStart(2,`0`);r(`stardate`).textContent=`${a.getFullYear()+500}.${s(a.getMonth()+1)}.${s(a.getDate())}`,r(`clock`).textContent=`${s(a.getHours())}:${s(a.getMinutes())}:${s(a.getSeconds())}`}return{$:r,clamp:B,rem:ee,say:K,units:ae,unitFor:j,formatDistance:$,distanceWords:i,courseLabel:z,turnLabel:V,verticalSlider:Y,keypad:k,searchKeyboard:X,openDialog:ne,wireDialogs:re,fieldForm:se,segmented:oe,angleFormat:ge,numberFormat:h,buildStarfield:N,niceStep:Z,clipSegment:C,placeLabels:W,guardTouch:U,paintClock:I,startClock:E}})();P.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ye=(function(){"use strict";let r=typeof ft<`u`&&ft||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],B=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,ee=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,E=null,J=r[0].key;function K(){let z=r.flatMap(V=>V.consoles.map(Y=>Y[0]));return dt.pathname.split(`/`).find(V=>z.includes(V))||``}function F(z,V={},Y=``){let k=Object.assign(d.createElement(z),V);return Y&&(k.innerHTML=Y),k}function ae(){let z=r.find(k=>k.key===J),V=K();E.querySelector(`h2`).textContent=z.name.toUpperCase(),E.querySelectorAll(`.qs-tabs button`).forEach(k=>k.setAttribute(`aria-selected`,String(k.dataset.division===J))),E.querySelector(`.qs-list`).replaceChildren(...z.consoles.map(([k,X,ne])=>{let re=k===V?F(`div`,{className:`qs-here`},`<b>${X} <em>YOU ARE HERE</em></b><span>${ne}</span>`):F(`a`,{href:`../${k}/index.html`},`<b>${X}</b><span>${ne}</span>`);return re.setAttribute(`role`,`listitem`),re.dataset.console=k,k===V&&re.setAttribute(`aria-current`,`page`),re}))}function j(){E=F(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),E.setAttribute(`aria-labelledby`,`quickSwitchTitle`),E.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${ee}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${r.map(z=>`<button type="button" role="tab" data-division="${z.key}">${z.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,E.querySelector(`.mhead button`).addEventListener(`click`,()=>E.close()),E.querySelectorAll(`.qs-tabs button`).forEach(z=>z.addEventListener(`click`,()=>{J=z.dataset.division,ae()})),E.addEventListener(`click`,z=>{z.target===E&&E.close()}),d.body.appendChild(E)}function $(z){J=z,ae(),d.getElementById(`menuDialog`)?.close(),E.open||E.showModal()}function i(){let z=d.getElementById(`menuMain`);if(!z||z.querySelector(`.qs-menu`))return;d.head.appendChild(F(`style`,{textContent:B}));let V=K(),Y=F(`div`,{className:`qs-menu`});Y.setAttribute(`role`,`group`),Y.setAttribute(`aria-labelledby`,`quickSwitchHeading`),Y.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let k of r){let X=F(`button`,{type:`button`},`<b>${k.name}</b><span>${k.consoles.length} consoles</span>`);X.dataset.division=k.key,X.setAttribute(`aria-haspopup`,`dialog`),k.consoles.some(ne=>ne[0]===V)&&X.classList.add(`qs-current`),X.addEventListener(`click`,()=>$(k.key)),Y.querySelector(`.qs-divisions`).appendChild(X)}z.prepend(Y),j()}return d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,i):i(),{divisions:r,open:$}})();P.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Xe=(function(){"use strict";let r=`fullscreenToggle`,B=`fullscreenNotice`,E={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},J=`
#${B} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${B}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,K=d.documentElement,F=!1,ae=0,j=()=>d.fullscreenElement||d.webkitFullscreenElement||null,$=()=>j()!==null,i=()=>(typeof K.requestFullscreen==`function`||typeof K.webkitRequestFullscreen==`function`)&&(d.fullscreenEnabled===!0||d.webkitFullscreenEnabled===!0),z=()=>K.requestFullscreen?K.requestFullscreen({navigationUI:`hide`}):K.webkitRequestFullscreen(),V=()=>d.exitFullscreen?d.exitFullscreen():d.webkitExitFullscreen?.(),Y=(C,W)=>{C&&typeof C.catch==`function`&&C.catch(W)};function k(C,W={},U=``){let I=Object.assign(d.createElement(C),W);return U&&(I.innerHTML=U),I}function X(C,W=`info`){let U=d.getElementById(B);U||(U=k(`div`,{id:B}),d.body.appendChild(U)),U.setAttribute(`role`,W===`error`?`alert`:`status`),U.dataset.kind=W,U.textContent=C,U.hidden=!1,pt(ae),ae=Pe(()=>{U.hidden=!0},7e3)}function ne(){F&&(F=!1,X(E.refused,`error`))}function re(){let C=d.getElementById(`menuDialog`);C?.open&&C.close()}function se(){if(re(),!i()){X(E.unsupported,`error`);return}F=!0;try{Y(z(),ne)}catch{ne()}}function oe(){re();try{Y(V(),()=>{})}catch{}}function ge(){let C=d.getElementById(r);if(!C)return;let[W,U]=$()?E.exit:E.enter;C.querySelector(`b`).textContent=W,C.querySelector(`span`).textContent=U}function h(){$()&&F&&X(E.on),F=!1,ge()}function N(){let C=d.getElementById(`menuMain`);if(!C||d.getElementById(r))return;d.head.appendChild(k(`style`,{textContent:J}));let W=k(`button`,{type:`button`,id:r},`<b></b><span></span>`);W.addEventListener(`click`,()=>$()?oe():se());let U=C.querySelector(`:scope > .qs-menu`);U?U.after(W):C.prepend(W),ge(),d.addEventListener(`fullscreenchange`,h),d.addEventListener(`webkitfullscreenchange`,h),d.addEventListener(`fullscreenerror`,ne),d.addEventListener(`webkitfullscreenerror`,ne)}return typeof ht<`u`&&ht.installed||(d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,N):N()),{isFullscreen:$,supported:i}})();P.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ze=(function(){"use strict";let r=`mps-app-mode`,B=`mpsBackToStations`,E=new URL(`../`,dt.href),J=new URL(`app/`,E).href,K=new Set([E.href,new URL(`index.html`,E).href]),F=h=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${h})`).matches;function ae(){return F(`standalone`)||navigator.standalone===!0?!0:F(`fullscreen`)&&!d.fullscreenElement&&!!navigator.serviceWorker?.controller}function j(){try{return ct.getItem(r)===`1`}catch{return!1}}function $(){try{ct.setItem(r,`1`)}catch{}}let i=h=>h.startsWith(E.href);function z(h){if(!h.href||h.id===B)return!1;let N=h.href.split(`#`)[0];return K.has(N)?(h.href=J,h.removeAttribute(`target`),!0):h.target===`_blank`&&i(h.href)?(h.removeAttribute(`target`),!0):!1}let V=`
#${B} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${B}:hover, #${B}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${B} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function Y(){let h=d.createElement(`a`);return h.id=B,h.href=J,h.setAttribute(`aria-label`,`Back to stations`),h.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,h}function k(h){if(h.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...h.childNodes].some(C=>C.nodeType===Node.TEXT_NODE&&C.textContent.trim()))return!0;let N=getComputedStyle(h);return(C=>C&&C!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(C))(N.backgroundColor)||N.backgroundImage!==`none`||parseFloat(N.borderTopWidth)>0||parseFloat(N.borderLeftWidth)>0}function X(h,N,Z,C){if(h.left<C.left||h.top<C.top||h.right>xe.innerWidth-C.right||h.bottom>xe.innerHeight-C.bottom)return!0;let W=[h.left+2,(h.left+h.right)/2,h.right-2],U=[h.top+2,(h.top+h.bottom)/2,h.bottom-2];for(let I of W)for(let a of U)for(let s of d.elementsFromPoint(I,a)){if(s===N||N.contains(s)||Z&&s.contains(Z))continue;if(s===d.documentElement||s===d.body)break;let f=s.getBoundingClientRect();if(!(f.width>=xe.innerWidth*.6||f.height>=xe.innerHeight*.6)&&k(s))return!0}return!1}function ne(h){let N=[h,...h.querySelectorAll(`*`)].filter(I=>I!==h||I.childElementCount===0).filter(I=>I.matches(`img, svg, canvas`)||[...I.childNodes].some(a=>a.nodeType===Node.TEXT_NODE&&a.textContent.trim())).map(I=>I.getBoundingClientRect()).filter(I=>I.width&&I.height);if(!N.length)return h.getBoundingClientRect();let Z=Math.min(...N.map(I=>I.left)),C=Math.max(...N.map(I=>I.right)),W=Math.min(...N.map(I=>I.top)),U=Math.max(...N.map(I=>I.bottom));return{left:Z,right:C,top:W,bottom:U,width:C-Z,height:U-W}}function re(){let h=d.createElement(`div`);h.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,d.body.appendChild(h);let N=getComputedStyle(h),Z={top:parseFloat(N.paddingTop)||0,right:parseFloat(N.paddingRight)||0,bottom:parseFloat(N.paddingBottom)||0,left:parseFloat(N.paddingLeft)||0};return h.remove(),Z}function se(h){let N=h.offsetWidth,Z=h.offsetHeight,C=d.querySelector(`.brand`),W=re(),U=[];if(C){let a=ne(C),s=Math.max(W.top+8,a.top+(a.height-Z)/2);U.push({left:a.right+8,top:s},{left:a.left-8-N,top:s})}U.push({left:W.left+8,top:xe.innerHeight-W.bottom-Z-8},{left:W.left+8,top:W.top+8});for(let a of U){let s={left:a.left,top:a.top,right:a.left+N,bottom:a.top+Z};if(h.style.left=`${a.left}px`,h.style.top=`${a.top}px`,!X(s,h,C,W))return a}let I=U[U.length-2];return h.style.left=`${I.left}px`,h.style.top=`${I.top}px`,I}function oe(){$(),d.querySelectorAll(`a[href]`).forEach(z),d.addEventListener(`click`,Z=>{let C=Z.target instanceof Element?Z.target.closest(`a[href]`):null;C&&z(C)},!0);let h=d.createElement(`style`);h.textContent=V,d.head.appendChild(h);let N=Y();d.body.appendChild(N),se(N),Oe(`load`,()=>se(N)),Pe(()=>se(N),600),Oe(`resize`,()=>se(N)),Oe(`orientationchange`,()=>Pe(()=>se(N),200))}let ge=ae()||j();return ge&&(d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,oe):oe()),{active:ge,picker:J}})();P.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var me=(function(){"use strict";let r={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},B=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],ee=1e4,E=`shipsim.demo.combat`,J={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},K=()=>({critical:{},places:Object.fromEntries(Object.entries(J).filter(([,p])=>p).map(([p])=>[p,{raised:!0,strength:ee}]))}),F=[],ae=B.map(p=>p.key),j=$();function $(){try{let p=JSON.parse(Ie.getItem(E)||`null`);if(p&&typeof p==`object`)return{critical:p.critical||{},places:p.places||{}}}catch{}return K()}function i(){try{Ie.setItem(E,JSON.stringify(j))}catch{}z()}function z(){for(let p of F)try{p(j)}catch(l){console.error(l)}L()}xe.addEventListener(`storage`,p=>{p.key===E&&(j=$(),z())});let V=p=>r[p]??p,Y=p=>B.find(l=>l.key===p),k=p=>(j.critical[p]||[]).filter(l=>Y(p)?.effects.includes(l)),X=(p,l)=>k(p).includes(l),ne=p=>{let l=k(p);return l.length?`CRITICAL: ${l.map(V).join(`; `)}`:``},re=p=>p.filter(l=>k(l).length).map(l=>`CRITICAL \xB7 ${Y(l).name}: ${k(l).map(V).join(`; `)}`);function se(p,l){let y=(l||[]).filter(O=>Y(p)?.effects.includes(O));y.length?j.critical[p]=y:delete j.critical[p],i()}function oe(p,l){let y=k(p);se(p,y.includes(l)?y.filter(O=>O!==l):[...y,l])}function ge(){j.critical={},i()}function h(p,l=3){let y=j.places[p];return!y||!y.raised&&y.strength>=ee?null:{name:p,raised:!!y.raised,strength:y.strength,maxStrength:ee,radiusKm:l}}let N=p=>{let l=`${Math.round(p.maxStrength>0?p.strength/p.maxStrength*100:0)}%`;return p.raised&&p.strength>0?`SHIELD UP ${l}`:p.raised?`SHIELD DRAINED`:`SHIELD DOWN ${l}`},Z=p=>{let l=h(p);return!!l&&l.raised&&l.strength>0};function C(p,l,y=ee){j.places[p]={raised:!!l,strength:Math.max(0,Math.min(ee,y))},i()}function W(p,l=!1){p in J||(J[p]=!!l,l&&!(p in j.places)?(j.places[p]={raised:!0,strength:ee},i()):L())}function U(){j=K(),i()}function I(p){return F.push(p),()=>F.splice(F.indexOf(p),1)}function a(p){ae=p.filter(Y),L()}let s=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,f=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,x=null,t=``;function m$2(p,l={},y=``){let O=Object.assign(d.createElement(p),l);return y&&(O.innerHTML=y),O}function D(p){let l=m$2(`div`,{className:`dc-comp`+(k(p.key).length?` dc-hit`:``)});l.dataset.component=p.key,l.appendChild(m$2(`b`,{textContent:p.name.toUpperCase()}));let y=m$2(`div`,{className:`dc-effects`});for(let O of p.effects){let Q=m$2(`button`,{type:`button`,textContent:V(O)});Q.dataset.effect=O,Q.setAttribute(`aria-pressed`,String(X(p.key,O))),Q.addEventListener(`click`,()=>oe(p.key,O)),y.appendChild(Q)}return l.appendChild(y),l}function S(p){let l$1=j.places[p]||{raised:!1,strength:ee},y=m$2(`div`,{className:`dc-comp`});y.dataset.place=p,y.appendChild(m$2(`b`,{textContent:`${p.toUpperCase()} \xB7 ${N(m(l({},l$1),{maxStrength:ee}))}`}));let O=m$2(`div`,{className:`dc-effects`});for(let[Q,g,q]of[[`Raise`,!0,ee],[`Drain`,!0,0],[`Lower`,!1,ee]]){let _=m$2(`button`,{type:`button`,textContent:Q});_.dataset.shield=Q.toLowerCase(),_.setAttribute(`aria-pressed`,String(!!l$1.raised===g&&l$1.strength===q)),_.addEventListener(`click`,()=>C(p,g,q)),O.appendChild(_)}return y.appendChild(O),y}function L(){if(!x)return;let p=JSON.stringify([j,ae,Object.keys(J)]);if(p===t)return;t=p;let l=x.querySelector(`.dc-list`),y=B.filter(g=>ae.includes(g.key)),O=B.filter(g=>!ae.includes(g.key)),Q=[...new Set([...Object.keys(J),...Object.keys(j.places)])];l.replaceChildren(...y.map(D),...O.length?[m$2(`h3`,{textContent:y.length?`OTHER COMPONENTS`:`COMPONENTS`}),...O.map(D)]:[],m$2(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...Q.map(S))}function w(){L(),d.getElementById(`menuDialog`)?.close(),x.open||x.showModal()}function u(){let p=d.getElementById(`menuMain`);if(!p||p.querySelector(`#openCritical`))return;d.head.appendChild(m$2(`style`,{textContent:s})),x=m$2(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),x.setAttribute(`aria-labelledby`,`criticalTitle`),x.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${f}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,x.querySelector(`.mhead button`).addEventListener(`click`,()=>x.close()),x.querySelector(`#criticalClear`).addEventListener(`click`,ge),x.querySelector(`#criticalReset`).addEventListener(`click`,()=>{j.places=K().places,i()}),x.addEventListener(`click`,O=>{O.target===x&&x.close()}),d.body.appendChild(x);let l=m$2(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);l.setAttribute(`aria-haspopup`,`dialog`),l.addEventListener(`click`,w);let y=p.querySelector(`.qs-menu`);y?y.after(l):p.prepend(l)}d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,u):u();let T={EFFECTS:r,COMPONENTS:B,PLACE_MAX:ee,text:V,component:Y,critical:k,has:X,banner:ne,lines:re,set:se,toggle:oe,clearCritical:ge,placeShield:h,placeShieldText:N,shielded:Z,setPlaceShield:C,registerPlace:W,reset:U,onChange:I,page:a,open:w};return xe.DemoCombat=T,T})();xe.DemoCombat!==void 0&&(me=xe.DemoCombat),P.script(`Transporter/transporter.js`,{src:`transporter.js?v=20261109`});var Qe=(function(){"use strict";let{$:r,clamp:B,say:ee,verticalSlider:E,fieldForm:J,numberFormat:K}=we,F=.1,ae=`http://www.w3.org/2000/svg`,j={1:`I`,2:`II`,3:`III`},$={1:[1e4,160,320],2:[12e3,320,480],3:[14e3,480,960]},i={mark:1,range:1e4,maxMass:160,maxCargoMass:320,lockSeconds:3,minPower:1,maxPower:12,bus:12,restrictor:100,fastest:12.5,shields:!1,remoteShields:!1,bearing:202.5,altitude:1e3},z=[[`Oxygen`,`21%`],[`Nitrogen`,`78%`],[`Trace gases`,`1%`]],V=[{id:`pad`,name:`Transporter Pad`,kind:`pad`,where:`On board · Deck 4`,kelvin:294,gases:z,breathable:!0},{id:`cargo`,name:`Cargo Bay`,kind:`cargo`,where:`On board · Deck 6`,kelvin:289,gases:z,breathable:!0},{id:`station`,name:`Earth Orbital Station`,kind:`station`,where:`Space station`,kelvin:295,gases:[[`Oxygen`,`20.9%`],[`Nitrogen`,`78.1%`],[`Trace gases`,`1%`]],breathable:!0},{id:`ship`,name:`TNS Resolute`,kind:`ship`,where:`Starship`,kelvin:293,gases:z,breathable:!0},{id:`outpost`,name:`Delta Survey Outpost`,kind:`outpost`,where:`Survey moon surface`,kelvin:243,gases:[[`Carbon dioxide`,`95%`],[`Nitrogen`,`4%`],[`Trace gases`,`1%`]],breathable:!1}],Y=[`Paris`,`Jerusalem`,`Moscow`,`Hong Kong`,`Tokyo`,`San Francisco`,`St. Louis`,`Port Canaveral`];Y.forEach((e,n)=>V.push({id:`earth-settlement-`+n,name:e+` Settlement`,kind:`settlement`,where:`Earth surface`,surfaceBearing:n*45+22.5,kelvin:291,gases:z,breathable:!0}));let k=e=>V.find(n=>n.id===e),X=e=>e===`pad`||e===`cargo`,ne=()=>me.has(`transporter`,`range-halved`),re=()=>me.has(`transporter`,`buffer-halved`),se=()=>i.range*(ne()?.5:1),oe=e=>e&&[`station`,`settlement`,`outpost`].includes(e.kind)&&me.shielded(e.name)?me.placeShield(e.name):null,ge=(e,n)=>({x:e*Math.sin(n*Math.PI/180),y:e*Math.cos(n*Math.PI/180)}),h={name:`Earth`,x:0,y:0,radius:6371},N=()=>ge(h.radius+i.altitude,316+i.bearing),Z=N(),C={name:`the survey moon`,x:Z.x+5e3,y:Z.y,radius:500},W=[h,C];for(let e of V.filter(n=>n.kind===`settlement`))Object.assign(e,ge(h.radius,316+e.surfaceBearing));Object.assign(k(`station`),{x:Z.x+19.4,y:Z.y}),Object.assign(k(`ship`),{x:Z.x,y:Z.y+48.2}),Object.assign(k(`outpost`),{x:C.x+C.radius,y:C.y});function U(e,n,o){let c=n.x-e.x,b=n.y-e.y,v=c*c+b*b;if(!v)return!1;let R=B(((o.x-e.x)*c+(o.y-e.y)*b)/v,0,1);return Math.hypot(e.x+R*c-o.x,e.y+R*b-o.y)<o.radius-1e-6}let I=e=>Math.hypot(e.x-N().x,e.y-N().y);function a(e){if(!e)return`none`;if(X(e.id))return null;if(I(e)>se()+1e-6)return`range`;let n=W.find(o=>U(N(),e,o));return n?`blocked:`+n.name:null}let s=e=>a(e)===null,f=()=>V.filter(e=>!X(e.id)&&s(e)),x=[[`mara`,`Lt. Mara Venn`,`Navigation officer`,`bio`,`pad`,74],[`keon`,`Ens. Keon Pell`,`Engineering liaison`,`bio`,`pad`,81],[`ilyra`,`Dr. Ilyra Moss`,`Medical officer`,`bio`,`pad`,63],[`chen`,`Ari Chen`,`Cargo specialist`,`bio`,`cargo`,77],[`olan`,`Kira Olan`,`Station liaison`,`bio`,`station`,69],[`rhea`,`Rhea Tor`,`Science officer`,`bio`,`ship`,72],[`dalen`,`Dalen Rusk`,`Survey lead · sealed suit`,`bio`,`outpost`,106],[`medkit`,`Field medical kit`,`Mission supply`,`nonbio`,`pad`,18],[`case`,`Medical case 7B`,`Mission cargo · sealed`,`nonbio`,`cargo`,120],[`core`,`Navigation core`,`Mission cargo · secured`,`nonbio`,`cargo`,86],[`supplies`,`Colony supply case`,`Mission cargo · outbound`,`nonbio`,`station`,94],[`probe`,`Survey probe`,`Mission cargo · recovery`,`nonbio`,`ship`,58],[`sample`,`Geological samples`,`Mission cargo · recovery`,`nonbio`,`outpost`,46],[`holt`,`Sgt. Dara Holt`,`Troop`,`bio`,`earth-settlement-4`,104,92],[`brandt`,`Cpl. Ivo Brandt`,`Troop`,`bio`,`earth-settlement-4`,98,18],[`reyes`,`Pvt. Tomas Reyes`,`Troop`,`bio`,`station`,101,64]];Y.forEach((e,n)=>{x.push([`delegate-`+n,e+` delegate`,`Diplomatic mission · personnel`,`bio`,`earth-settlement-`+n,80]),x.push([`settlement-cargo-`+n,e+` supply case`,`Mission cargo · surface pickup`,`nonbio`,`earth-settlement-`+n,90])});let t,m$3={demat:0,mat:0};function D(){t={targets:x.map(([e,n,o,c,b,v,R])=>l({id:e,name:n,detail:o,kind:c,place:b,mass:v,lock:0},R===void 0?{}:{troop:!0,health:R})),selected:new Set,kind:`bio`,sourceType:`pad`,sourceOther:`station`,destinationType:`cargo`,destinationOther:`station`,scanned:!1,phase:`ready`,progress:0,loaded:0,batch:[],delivered:[],lockedDestination:null,completed:``},m$3.demat=0,m$3.mat=0}D();let S=()=>t.sourceType===`other`?t.sourceOther:t.sourceType,L=()=>t.lockedDestination&&w()?t.lockedDestination:t.destinationType===`other`?t.destinationOther:t.destinationType,w=()=>[`dematerializing`,`buffered`,`materializing`].includes(t.phase),u=e=>t.targets.find(n=>n.id===e),T=()=>[...t.selected].map(u),p=()=>t.kind===`nonbio`&&(S()===`cargo`||L()===`cargo`),l$2=()=>(p()?i.maxCargoMass:i.maxMass)*(re()?.5:1),y=()=>T().filter(e=>e.lock>=100&&e.place!==`buffer`),O=()=>y().reduce((e,n)=>e+n.mass,0),Q=()=>T().find(e=>e.lock<100&&e.mass<=l$2()-O()),g=()=>T().forEach(e=>e.lock=0),q=()=>t.batch.reduce((e,n)=>e+n.mass,0),_=()=>t.batch.length?B(t.loaded*q()/l$2(),0,100):0,Te=e=>t.phase===e?t.progress:e===`dematerializing`&&[`buffered`,`materializing`].includes(t.phase)?100:0,le=()=>Math.min(i.bus,i.maxPower*i.restrictor/100),de=()=>le()>=i.minPower,ue=()=>!X(S())||!X(L()),Gt=()=>S()===`ship`||L()===`ship`,Ae=()=>ue()&&(i.shields||Gt()&&i.remoteShields),Me=()=>[k(S()),k(L())].find(oe)||null,_e=()=>s(k(S()))&&s(k(L())),et=()=>t.phase===`dematerializing`?m$3.demat:t.phase===`materializing`?m$3.mat:0;function Le(){let e=et();return Math.min(le(),e>0?i.minPower+(i.maxPower-i.minPower)*e/100:i.minPower)}function Se(){return!et()||!de()||Ae()||Me()||!_e()?0:i.fastest*(.1+.9*B((Le()-i.minPower)/(i.maxPower-i.minPower),0,1))}function gt(){let e=f();for(let n of[`sourceOther`,`destinationOther`]){if(e.some(c=>c.id===t[n]))continue;let o=t[n];t[n]=e[0]?.id||``,!(o===t[n]||w())&&(g(),n===`sourceOther`&&t.sourceType===`other`&&(t.selected.clear(),t.scanned=!1))}}function tt(e){w()||(e(),t.selected.clear(),t.scanned=!1,t.phase=`ready`,t.progress=0,ce())}function bt(e){w()||(e(),g(),ce())}function Wt(e){if(w())return;let n=u(e);n.lock=0,t.selected.has(e)?t.selected.delete(e):t.selected.add(e),t.phase=`ready`,t.progress=0,ce()}function ze(){return de()?Ae()?i.shields?`Lower our shields for an external transport.`:`The other ship must lower its shields.`:Me()?`${Me().name}'s shield is raised: transporters cannot beam through it.`:_e()?null:`Choose locations within range and clear of planetary obstruction.`:`Not enough power to transport.`}function at(){if(t.phase===`dematerializing`)return ze();if(t.phase===`buffered`||t.phase===`materializing`)return`Patterns are in the buffer. Materialize them first.`;return ze()||(t.selected.size?S()===L()?`Choose a destination different from the source.`:y().length?null:Q()?`Wait for a target lock.`:`The selected targets exceed the buffer mass limit.`:`Scan a location and select targets first.`)}function nt(){return t.phase===`materializing`?ze():t.phase!==`buffered`?t.phase===`dematerializing`?`Dematerialization must finish first.`:`Nothing is in the pattern buffer.`:m$3.demat>0?`Lower the dematerialize lever first.`:ze()}function Kt(e,n){if(e===`demat`){if(n>0&&t.phase===`ready`){let o=at();if(o)return m$3.demat=0,ee(o),ce();t.batch=[...y()],T().filter(c=>!t.batch.includes(c)).forEach(c=>c.lock=0),t.lockedDestination=t.destinationType===`other`?t.destinationOther:t.destinationType,t.phase=`dematerializing`,t.progress=0}m$3.demat=n}else{if(n>0&&t.phase===`buffered`){let o=nt();if(o)return m$3.mat=0,ee(o),ce();t.phase=`materializing`,t.progress=0}m$3.mat=n}ce()}function Vt(){if(w())return ee(`Clear is not available during a transport cycle.`);g(),Object.assign(t,{selected:new Set,delivered:[],batch:[],progress:0,loaded:0,phase:`ready`,lockedDestination:null,completed:``,scanned:!1,sourceType:`pad`,destinationType:`cargo`}),m$3.demat=m$3.mat=0,ce()}function rt(e,n){i.shields=e,i.remoteShields=n,Ae()&&(m$3.demat=m$3.mat=0),ce()}function Yt(){Me()&&(m$3.demat=m$3.mat=0),w()||g(),He=``,ce()}function vt(e=F){if(gt(),t.phase===`ready`&&de()){let o=Q();o&&(o.lock=o.lock+e/i.lockSeconds*100>99.999999?100:o.lock+e/i.lockSeconds*100)}let n=Se();n&&(t.progress=t.progress+e*n>99.999999?100:t.progress+e*n,t.loaded=t.phase===`dematerializing`?t.progress:100-t.progress,!(t.progress<100)&&(t.phase===`dematerializing`?(t.phase=`buffered`,m$3.demat=0,t.batch.forEach(o=>o.place=`buffer`)):(t.completed=t.batch.map(o=>o.name).join(`, `),t.batch.forEach(o=>{o.place=t.lockedDestination,t.selected.delete(o.id)}),t.delivered=[...new Set([...t.delivered,...t.batch])],t.batch=[],m$3.demat=m$3.mat=0,t.phase=t.selected.size?`ready`:`complete`,t.loaded=0,t.progress=0,t.phase===`complete`&&(t.lockedDestination=null))))}function yt(e,n){let o=E(r(e),{min:0,max:100,step:1,keyStep:5,value:0,format:c=>Math.round(c)+` percent power`,onInput:c=>Kt(n,c)});return o.setTicks([0,25,50,75,100].map(c=>({value:c,label:c+`%`}))),r(e).addEventListener(`pointerdown`,()=>{let c=n===`demat`?at():nt();r(e).getAttribute(`aria-disabled`)===`true`&&c&&ee(c)}),o}let Be={demat:yt(`dematSlider`,`demat`),mat:yt(`matSlider`,`mat`)},M=(e,n,o)=>{let c=d.createElementNS(ae,e);for(let[b,v]of Object.entries(n))c.setAttribute(b,v);return o?.append(c),c},xt={};function wt(e,n,o,c,b){let v=te=>[e+o*Math.cos(te*Math.PI/180),n+o*Math.sin(te*Math.PI/180)],[R,pe]=v(c),[A,H]=v(b);return`M${R.toFixed(1)} ${pe.toFixed(1)} A${o} ${o} 0 ${b-c>180?1:0} 1 ${A.toFixed(1)} ${H.toFixed(1)}`}[[`buffer`,`BUFFER OCCUPANCY`],[`speed`,`TRANSFER SPEED`],[`power`,`POWER IN USE`],[`mass`,`PATTERN MASS`]].forEach(([e,n],o)=>{let c=125+o*250,b=104,v=M(`g`,{id:e+`Gauge`,role:`meter`,"aria-label":n},r(`gauges`));M(`path`,{d:wt(c,b,70,150,390),class:`g-track`},v);let R=M(`path`,{d:wt(c,b,70,150,390),class:`g-fill`,pathLength:100,"stroke-dasharray":`0 100`},v),pe=M(`text`,{x:c,y:112,class:`g-value`,"text-anchor":`middle`},v),A=M(`text`,{x:c,y:134,class:`g-unit`,"text-anchor":`middle`},v);M(`text`,{x:c,y:180,class:`g-label`,"text-anchor":`middle`},v).textContent=n,xt[e]={group:v,fill:R,value:pe,unit:A}});function qe(e,n,o,c,b){let v=xt[e];v.fill.setAttribute(`stroke-dasharray`,`${(B(n,0,1)*100).toFixed(2)} 100`),v.fill.style.stroke=b,v.value.textContent=o,v.unit.textContent=c,v.group.setAttribute(`aria-valuenow`,o),v.group.setAttribute(`aria-valuetext`,o+` `+c)}let it=`#4fd6ff`,Xt=`#ffb648`,kt=`#ff4f4f`,Zt=`#4fe08d`;for(let e=318;e<578;e+=26)M(`line`,{x1:398,y1:e,x2:602,y2:e},r(`bufferGrid`));for(let e=424;e<602;e+=26)M(`line`,{x1:e,y1:282,x2:e,y2:578},r(`bufferGrid`));let Qt=Array.from({length:26},(e,n)=>({node:M(`circle`,{r:2+n%3,class:`s-spark`},r(`bufferSparks`)),x:410+n*53%180,phase:n*37%100}));function St(e,n){if(e.dataset.kind!==n)if(e.dataset.kind=n,e.replaceChildren(),M(`ellipse`,{rx:92,ry:30,cy:34,class:`p-glow`},e),n===`pad`){M(`ellipse`,{rx:84,ry:28,cy:34,class:`p-base`},e),M(`ellipse`,{rx:84,ry:28,cy:24,class:`p-top`},e);for(let o=0;o<6;o++){let c=o*Math.PI/3+Math.PI/6;M(`ellipse`,{cx:Math.cos(c)*50,cy:24+Math.sin(c)*16,rx:15,ry:5,class:`p-emitter`},e)}M(`ellipse`,{cy:24,rx:15,ry:5,class:`p-emitter`},e)}else if(n===`cargo`){M(`path`,{d:`M-84 34 L0 6 L84 34 L0 62 Z`,class:`p-base`},e);for(let[o,c,b]of[[-38,-26,46],[8,-36,40],[-14,-70,38]])M(`rect`,{x:o,y:c,width:b,height:b*.8,rx:3,class:`p-crate`},e),M(`path`,{d:`M${o} ${c+b*.4} H${o+b}`,class:`p-line`},e)}else n===`settlement`||n===`outpost`?(M(`path`,{d:`M-96 60 Q0 -10 96 60 Z`,class:n===`outpost`?`p-moon`:`p-planet`},e),M(`circle`,{cx:0,cy:25,r:7,class:`p-site`},e),M(`path`,{d:`M0 18 V-24 M-6 -18 H6`,class:`p-line`},e)):n===`ship`?(M(`path`,{d:`M-80 30 L40 10 Q86 22 40 40 Z`,class:`p-hull`},e),M(`path`,{d:`M-62 12 L-30 -6 H10 L-14 16`,class:`p-hull`},e)):(M(`circle`,{r:30,cy:22,class:`p-hull`},e),M(`ellipse`,{rx:86,ry:16,cy:22,class:`p-ring`},e),M(`path`,{d:`M0 -8 V-34`,class:`p-line`},e))}let $e=5,Et=610,Ct=50;function Tt(e,n){return Array.from({length:$e},(o,c)=>{let b=Et+c*Ct,v=M(`g`,{class:`m-row`},e),R=M(`text`,{x:n-100,y:b,class:`m-name`},v),pe=M(`text`,{x:n-100,y:b+18,class:`m-state`},v);M(`rect`,{x:n-100,y:b+25,width:200,height:4,rx:2,class:`m-track`},v);return{row:v,name:R,state:pe,bar:M(`rect`,{x:n-100,y:b+25,width:0,height:4,rx:2,class:`m-bar`},v)}})}let Jt=Tt(r(`manifest`),150),_t=Tt(r(`deliveredList`),850),At=(e,n)=>M(`text`,{x:n,y:856,class:`s-caption`,"text-anchor":`middle`},e),ea=At(r(`manifest`),150),ta=At(r(`deliveredList`),850),Fe=(e,n)=>e.length>n?e.slice(0,n-1)+`…`:e;function Mt(e,n,o,c){e.forEach((b,v)=>{let R=o[v];if(b.row.style.display=R?``:`none`,!R)return;let{state:pe,lock:A,level:H}=c(R);b.name.textContent=Fe(R.name,24),b.state.textContent=Fe(pe,26),b.state.dataset.level=H||``,b.bar.setAttribute(`width`,(B(A,0,100)*2).toFixed(1)),b.bar.dataset.level=H||``}),n.textContent=o.length>$e?`+${o.length-$e} MORE`:``}let je={demat:0,mat:0},Lt=Ht.now();function Ot(e){let n=Math.min(.1,(e-Lt)/1e3);Lt=e;let o=Se()/i.fastest,c=t.phase===`dematerializing`?o:0,b=t.phase===`materializing`?o:0;je.demat-=c*160*n,je.mat-=b*160*n,r(`dematStream`).style.strokeDashoffset=je.demat,r(`matStream`).style.strokeDashoffset=je.mat;let v=.75+.25*Math.sin(e/90);r(`sourceBeam`).setAttribute(`opacity`,c?(.35+c*.5)*v:0),r(`destinationBeam`).setAttribute(`opacity`,b?(.35+b*.5)*v:0);let R=_()/100,pe=578-R*296,A=c||b;for(let H of Qt){let te=R>.02&&de();if(H.node.style.display=te?``:`none`,!te)continue;let G=(e/1e3*(A?.35:.08)+H.phase/100)%1;H.node.setAttribute(`cx`,(H.x+Math.sin(e/700+H.phase)*8).toFixed(1)),H.node.setAttribute(`cy`,(578-G*(578-pe)).toFixed(1)),H.node.setAttribute(`opacity`,(.3+.7*Math.sin(G*Math.PI)).toFixed(2))}mt(Ot)}let fe=e=>e.toFixed(1)+` PU`,be=e=>Math.round(e).toLocaleString()+` km`,ve=e=>Math.floor(e)+`%`,Ue=e=>e?X(e.id)?e.where.toUpperCase():`${e.where.toUpperCase()} \xB7 ${be(I(e)).toUpperCase()}`:`NO REACHABLE LOCATION`;function aa(){if(!de())return[`NO POWER`,`bad`];if((Ae()||Me())&&(w()||t.selected.size))return[`BLOCKED`,`warn`];switch(t.phase){case`dematerializing`:return m$3.demat?[`DEMATERIALIZING`,``]:[`PAUSED`,`warn`];case`buffered`:return[`BUFFER HOLD`,``];case`materializing`:return m$3.mat?[`MATERIALIZING`,``]:[`PAUSED`,`warn`];case`complete`:return[`COMPLETE`,`good`];default:return Q()?[`LOCKING`,``]:y().length?[`LOCKED`,`good`]:[`STANDBY`,`off`]}}function Rt(e){return t.batch.includes(e)?{state:{dematerializing:`DEMATERIALIZING`,buffered:`IN BUFFER`,materializing:`MATERIALIZING`}[t.phase]||`LOCKED`,lock:100,level:`good`}:e.lock>=100?{state:`LOCKED`,lock:100,level:`good`}:e.mass>l$2()?{state:`EXCEEDS LIMIT`,lock:0,level:`bad`}:w()||e.mass>l$2()-O()?{state:`BUFFER FULL`,lock:e.lock,level:`warn`}:e===Q()?{state:de()?`LOCK `+Math.floor(e.lock)+`%`:`NO POWER`,lock:e.lock,level:``}:{state:`WAITING`,lock:e.lock,level:`off`}}function na(){let e=k(L());if(!de())return[`INSUFFICIENT POWER \xB7 At least ${fe(i.minPower)} required; ${fe(le())} available. Buffered patterns are held.`,`bad`];if(!_e())return[`Select reachable locations within range and clear of planetary obstruction.`,`warn`];if(Ae())return[`TRANSPORT BLOCKED · `+(i.shields?`Lower our shields for external transport.`:`The other ship must lower its shields.`)+(t.batch.length?` Current patterns are held.`:``),`warn`];let n=Me();if(n)return w()?[`TRANSPORT BLOCKED \xB7 ${n.name}'s shield is raised: transporters cannot beam through it. Current patterns are held.`,`warn`]:[`${n.name}'s shield is raised: transporters cannot beam through it. Bring it down first.`,`bad`];switch(t.phase){case`dematerializing`:return m$3.demat?[`Loading patterns into the buffer. More power increases transfer speed.`,``]:[`Dematerialization paused. Raise the dematerialize lever to continue.`,`warn`];case`buffered`:return[`Patterns secured. Raise the materialize lever to deliver them to `+(e?.name||`the destination`)+`.`,``];case`materializing`:return m$3.mat?[`Materializing at the destination. More power increases transfer speed.`,``]:[`Materialization paused. Raise the materialize lever to continue.`,`warn`];case`complete`:return[t.completed+` delivered to `+(k(t.delivered.at(-1)?.place)?.name||`the destination`)+`.`,`good`]}return t.selected.size?S()===L()?[`Choose a destination different from the source.`,`warn`]:t.kind===`bio`&&e&&!e.breathable?[`${e.name} is not breathable. Terran personnel need sealed environmental protection.`,`warn`]:y().length?[Q()?`Raise the dematerialize lever to transport locked targets, or wait for more locks.`:`Raise the dematerialize lever to transport the locked targets. Others wait for buffer space.`,``]:Q()?[`Acquiring targets in order \xB7 ${K(i.lockSeconds)} seconds per target.`,``]:[`The selected targets exceed the buffer mass limit.`,`warn`]:[t.scanned?`Select targets to add them to the transport.`:`Scan a location, then select targets to transport.`,`off`]}let He=``;function ra(){let e=t.scanned?t.targets.filter(o=>o.kind===t.kind&&o.place===S()):[],n=[t.scanned,w(),...e.map(o=>o.id+(t.selected.has(o.id)?`+`:``)+(o.troop?`T`+Math.round(o.health):``))].join(`|`);n!==He&&(He=n,r(`targetList`).replaceChildren(...e.map(o=>{let c=Object.assign(d.createElement(`button`),{type:`button`,className:`target-item`,disabled:w()});return c.dataset.target=o.id,c.setAttribute(`role`,`listitem`),c.setAttribute(`aria-pressed`,String(t.selected.has(o.id))),c.innerHTML=`<i class="tk ${o.kind}" aria-hidden="true"></i><span><b></b><small></small></span><em class="tstate"></em><span class="tbar"><i></i></span>`,c.querySelector(`b`).textContent=o.name,c.querySelector(`small`).textContent=`${o.detail} \xB7 ${o.mass} kg`,o.troop&&ia(c,o),c.onclick=()=>Wt(o.id),c})));for(let o of r(`targetList`).children){let c=u(o.dataset.target),b=t.selected.has(c.id),v=b?Rt(c):null,R=o.querySelector(`.tstate`);R.textContent=v?v.state:``,R.dataset.level=v?.level||``,o.querySelector(`.tbar`).hidden=!b,o.querySelector(`.tbar i`).style.width=(v?v.lock:0)+`%`}r(`scanCount`).textContent=t.scanned?String(e.length):`—`,r(`scanNote`).hidden=!!e.length,r(`scanNote`).textContent=t.scanned?`No matching targets at this location.`:`Scan the selected location to acquire targets.`}function ia(e,n){let o=n.health<25;e.classList.add(`troop`),e.classList.toggle(`out-of-action`,o),e.dataset.testid=`troop-target`,e.querySelector(`b`).prepend(Object.assign(d.createElement(`i`),{className:`troop-tag`,textContent:`TROOP`}),` `),e.querySelector(`small`).textContent=`HEALTH ${Math.round(n.health)}%${o?` · OUT OF ACTION`:``} \xB7 ${n.mass} kg`}function Nt(e,n,o){let c=f(),b=c.map(v=>v.id+(oe(v)?`S`:``)).join(`|`)+`#`+n+`#`+w();e.dataset.key!==b&&(e.dataset.key=b,e.replaceChildren(...c.length?c.map(v=>{let R=Object.assign(d.createElement(`button`),{type:`button`,className:`place`,disabled:w()});return R.setAttribute(`role`,`listitem`),R.setAttribute(`aria-pressed`,String(v.id===n)),R.dataset.place=v.id,R.innerHTML=`<b></b><small></small>`,R.querySelector(`b`).textContent=v.name,R.querySelector(`small`).textContent=Ue(v),oe(v)&&(R.classList.add(`shielded`),R.querySelector(`small`).append(` · `,Object.assign(d.createElement(`em`),{className:`shield-tag`,textContent:`SHIELDED`}))),R.onclick=()=>o(v.id),R}):[Object.assign(d.createElement(`p`),{className:`mnote`,textContent:`No locations in range and line of sight.`})]))}function ce(){gt();let e=!de(),n=w(),o=k(S()),c=k(L());d.body.classList.toggle(`unavailable`,e),d.querySelectorAll(`.offline-screen`).forEach(G=>G.hidden=!e),r(`sourceControls`).hidden=e,r(`sourceControls`).inert=e,d.querySelector(`.slider-pair`).hidden=e,r(`stations`).style.display=e?`none`:``,r(`offline`).toggleAttribute(`hidden`,!e),r(`offlineNote`).textContent=`${fe(le())} AVAILABLE \xB7 ${fe(i.minPower)} REQUIRED`;let[b,v]=aa();r(`state`).textContent=b,r(`stateBox`).dataset.level=v,r(`shieldState`).textContent=i.shields?`SHIELDS UP`:`SHIELDS DOWN`,r(`shieldBox`).dataset.level=Ae()&&i.shields?`bad`:i.shields?`warn`:``,r(`caption`).textContent=`COMPACT TRANSPORTER \xB7 MARK ${j[i.mark]} \xB7 RANGE ${se().toLocaleString()} KM${ne()?` (HALVED)`:``} \xB7 POWER IN PU`,oa(),da.paint(t.kind),ca.paint(t.sourceType),d.querySelectorAll(`#sourceControls .seg button`).forEach(G=>G.disabled=n),r(`sourceOther`).hidden=t.sourceType!==`other`,r(`sourceOther`).disabled=n,r(`sourceOtherName`).textContent=t.sourceOther?`${k(t.sourceOther).name} \xB7 ${be(I(k(t.sourceOther)))}`:`No locations in range`,r(`scan`).disabled=n||!o,r(`scan`).textContent=t.scanned?`RESCAN LOCATION`:`SCAN LOCATION`,r(`targetNote`).textContent=n?`LOCKED · CYCLE ACTIVE`:`01 · ACQUIRE`,ra(),Be.demat.set(m$3.demat),Be.mat.set(m$3.mat),Be.demat.setDisabled(!!at()),Be.mat.setDisabled(!!nt()),r(`dematValue`).textContent=Math.round(m$3.demat)+`%`,r(`matValue`).textContent=Math.round(m$3.mat)+`%`,r(`transferNote`).textContent={dematerializing:`STAGE 1 · LOAD`,buffered:`STAGE 2 · READY`,materializing:`STAGE 2 · DELIVER`}[t.phase]||``,r(`minimumReading`).textContent=fe(i.minPower),r(`powerUsed`).textContent=fe(Le()),r(`powerAvailable`).textContent=fe(le()),r(`powerAvailable`).className=e?`bad`:le()<i.maxPower?`warn`:``,r(`speedReading`).textContent=ve(Se()/i.fastest*100);let R=Se()/i.fastest,pe=t.batch.length?q()*t.loaded/100:O();qe(`buffer`,_()/100,ve(_()),t.batch.length?`${t.batch.length} PATTERN${t.batch.length===1?``:`S`}`:`EMPTY`,it),qe(`speed`,R,ve(R*100),et()?`OF FULL SPEED`:`IDLE`,R?it:`#5c7b97`),qe(`power`,Le()/i.maxPower,Le().toFixed(1),`PU OF ${i.maxPower.toFixed(1)}`,e?kt:le()<i.maxPower?Xt:it),qe(`mass`,pe/l$2(),Math.round(pe).toString(),`KG OF ${l$2()} \xB7 ${p()?`CARGO`:`PAD`}${re()?` · HALVED`:``}`,pe>l$2()?kt:Zt),St(d.querySelector(`#sourceNode .pad-art`),o?.kind||`none`),St(d.querySelector(`#destinationNode .pad-art`),c?.kind||`none`),r(`sourceName`).textContent=Fe(o?.name||`No source`,22),r(`sourceWhere`).textContent=Ue(o),r(`destinationName`).textContent=Fe(c?.name||`No destination`,22),r(`destinationWhere`).textContent=Ue(c),r(`destinationNode`).dataset.problem=String(!!c&&!s(c)),r(`destinationAir`).textContent=c?`${c.breathable?`BREATHABLE`:`NOT BREATHABLE`} \xB7 ${c.kelvin} K`:``,r(`destinationAir`).dataset.level=c&&!c.breathable?`warn`:``;for(let[G,ie]of[[`sourceShield`,o],[`destinationShield`,c]]){let ye=r(G),he=oe(ie);ye.toggleAttribute(`hidden`,ie?.id!==`ship`&&!he),ye.textContent=he?`SHIELDED \xB7 ${Math.round(he.strength/Math.max(1e-9,he.maxStrength)*100)}%`:i.remoteShields?`SHIELDS UP`:`SHIELDS DOWN`,ye.dataset.level=he||i.remoteShields?`bad`:``}r(`dematReading`).textContent=ve(Te(`dematerializing`))+` COMPLETE`,r(`matReading`).textContent=ve(Te(`materializing`))+` COMPLETE`,r(`stageReading`).textContent=t.phase===`materializing`?`MAT `+ve(t.progress):w()?`DEMAT `+ve(Te(`dematerializing`)):`—`,r(`dematPipe`).dataset.active=String(t.phase===`dematerializing`&&Se()>0),r(`matPipe`).dataset.active=String(t.phase===`materializing`&&Se()>0),r(`bufferFill`).setAttribute(`y`,(578-_()/100*296).toFixed(1)),r(`bufferFill`).setAttribute(`height`,(_()/100*296).toFixed(1)),r(`bufferPercent`).textContent=ve(_()),r(`bufferCount`).textContent=t.loaded>0?`${t.batch.length} PATTERN${t.batch.length===1?``:`S`}`:`EMPTY`,r(`bufferState`).textContent={dematerializing:`ACQUIRING PATTERNS`,buffered:`PATTERNS HELD`,materializing:`DELIVERING PATTERNS`}[t.phase]||`AWAITING PATTERNS`,r(`routeLine`).textContent=t.selected.size||n?`${(o?.name||`No source`).toUpperCase()} \u2192 ${(c?.name||`No destination`).toUpperCase()}`:`NO TARGETS SELECTED`;let A=T().filter(G=>G.place!==`buffer`).map(G=>G.troop?m(l({},G),{name:`TROOP · `+G.name}):G);r(`manifestCount`).textContent=A.length,Mt(Jt,ea,A,G=>Rt(u(G.id))),r(`deliveredCount`).textContent=t.delivered.length,Mt(_t,ta,t.delivered,G=>({state:`AT `+(k(G.place)?.name.toUpperCase()||``),lock:100,level:`good`}));let[H,te]=na();r(`advisory`).textContent=H,r(`advisory`).dataset.level=te,r(`clearTransport`).disabled=n||e,r(`destinationBtn`).disabled=e,r(`rangeBtn`).disabled=e,zt()}let Dt=null;function oa(){let e=me.critical(`transporter`),n=e.length?`Transporter: ${e.map(me.text).join(`; `)}`:``;if(n===Dt)return;Dt=n;let o=r(`criticalBanner`);o.replaceChildren(),o.hidden=!n,n&&o.append(Object.assign(d.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${n}`)}function sa(){let e=w(),n=k(L());pa.paint(t.destinationType),d.querySelectorAll(`#destinationDialog .seg button`).forEach(b=>b.disabled=e),r(`destinationLock`).textContent=e?`LOCKED DURING TRANSPORT`:``,r(`destinationList`).hidden=t.destinationType!==`other`,Nt(r(`destinationList`),t.destinationOther,b=>bt(()=>t.destinationOther=b)),r(`dlgDestinationName`).textContent=n?.name||`No reachable destination`,r(`dlgDestinationWhere`).textContent=n?Ue(n)+(X(n.id)?``:` · CLEAR LINE OF SIGHT`):`MOVE WITHIN RANGE WITH A CLEAR PATH`,r(`breathability`).classList.toggle(`unsafe`,!!n&&!n.breathable),r(`breathability`).querySelector(`b`).textContent=n?n.breathable?`BREATHABLE`:`NOT BREATHABLE`:`UNKNOWN`;let o=n?[...n.gases,[`Temperature`,`${n.kelvin} K / ${(n.kelvin-273.15).toFixed(0)} \xB0C`]]:[],c=o.flat().join(`|`);r(`atmosphere`).dataset.key!==c&&(r(`atmosphere`).dataset.key=c,r(`atmosphere`).replaceChildren(...o.map(([b,v])=>{let R=d.createElement(`div`);return R.append(Object.assign(d.createElement(`dt`),{textContent:b.toUpperCase()}),Object.assign(d.createElement(`dd`),{textContent:v})),R}))),r(`environmentNote`).textContent=n?n.breathable?`Atmosphere suitable for unprotected Terran personnel.`:`Terran personnel require sealed environmental protection.`:``}let Re=null;function It(e){Re=Re===e?null:e,Pt()}function Pt(){let e=se(),n=r(`rangeMap`),o=N(),c=440/(e*1.12),b=A=>[+((A.x-o.x)*c).toFixed(1),+(-(A.y-o.y)*c).toFixed(1)],v=[e,i.bearing,i.altitude,S(),L(),Re,V.filter(oe).map(A=>A.id).join(`,`)].join(`|`);if(r(`rangeNote`).textContent=`RANGE ${e.toLocaleString()} KM${ne()?` · HALVED`:``} \xB7 ALTITUDE ${i.altitude.toLocaleString()} KM`,n.dataset.key===v)return;n.dataset.key=v,n.replaceChildren(),M(`rect`,{x:-500,y:-500,width:1e3,height:1e3,class:`r-bg`},n);for(let A of W){let[H,te]=b(A);M(`circle`,{cx:H,cy:te,r:A.radius*c,class:A===h?`r-earth`:`r-moon`},n),M(`text`,{x:H,y:te+(A===h?0:A.radius*c+22),class:`r-body`,"text-anchor":`middle`},n).textContent=A===h?`EARTH`:`SURVEY MOON`}M(`circle`,{cx:0,cy:0,r:e*c,class:`r-range`},n),M(`text`,{x:0,y:e*c+26,class:`r-body`,"text-anchor":`middle`},n).textContent=be(e).toUpperCase();let R=[],pe=null;for(let A of V.filter(H=>!X(H.id))){let H=a(A),[te,G]=b(A),ie=A.id===S()?`source`:A.id===L()?`destination`:``,ye=(H?`blocked`:`clear`)+(ie?` `+ie:``);M(`line`,{x1:0,y1:0,x2:te,y2:G,class:`r-path `+ye},n),M(`circle`,{cx:te,cy:G,r:ie?9:6,class:`r-place `+ye,"data-place":A.id},n).append(Object.assign(d.createElementNS(ae,`title`),{textContent:A.name})),A.id===Re&&(pe={place:A,problem:H,x:te,y:G}),R.push({place:A,problem:H,role:ie})}if(M(`path`,{d:`M0 -14 L10 10 L0 5 L-10 10 Z`,class:`r-ship`},n),pe){let{place:A,problem:H,x:te,y:G}=pe,ie=470,ye=Math.max(Math.abs(te),Math.abs(G))>ie,[he,Ee]=ye?[te*ie/Math.max(Math.abs(te),Math.abs(G)),G*ie/Math.max(Math.abs(te),Math.abs(G))]:[te,G],Ce=M(`g`,{class:`r-pick`+(H?` blocked`:``),id:`rangePick`},n);if(M(`line`,{x1:0,y1:0,x2:he,y2:Ee,class:`r-pick-path`},Ce),ye){let ba=Math.atan2(Ee,he)*180/Math.PI;M(`path`,{d:`M12 0 L-10 -10 L-5 0 L-10 10 Z`,transform:`translate(${he} ${Ee}) rotate(${ba.toFixed(1)})`,class:`r-pick-arrow`},Ce)}else M(`circle`,{cx:he,cy:Ee,r:16,class:`r-pick-ring`},Ce),M(`circle`,{cx:he,cy:Ee,r:16,class:`r-pick-pulse`},Ce),M(`circle`,{cx:he,cy:Ee,r:7,class:`r-pick-dot`},Ce);let st=Math.max(A.name.length*12.5,130)/2,lt=B(he,-480+st,480-st),Ke=Ee-50,ha=Math.abs(lt)<st+16&&Ke-22<18&&Ke+26>-18,jt=Ke-22<-480||ha?Ee+44:Ke,ga=M(`text`,{x:lt,y:jt,class:`r-pick-label`,"text-anchor":`middle`},Ce);ga.textContent=A.name,M(`text`,{x:lt,y:jt+21,class:`r-pick-detail`,"text-anchor":`middle`},Ce).textContent=be(I(A)).toUpperCase()+(ye?` · OFF MAP`:``)}r(`rangeList`).replaceChildren(...R.sort((A,H)=>!!A.problem-!!H.problem||I(A.place)-I(H.place)).map(({place:A,problem:H,role:te})=>{let G=!!oe(A),ie=Object.assign(d.createElement(`button`),{type:`button`,className:`range-row`+(H?` blocked`:``)+(G?` shielded`:``)});return ie.dataset.place=A.id,ie.setAttribute(`aria-pressed`,String(A.id===Re)),ie.innerHTML=`<b></b><small></small><em></em>`,ie.querySelector(`b`).textContent=A.name+(te?` \xB7 ${te.toUpperCase()}`:``),ie.querySelector(`small`).textContent=be(I(A)),ie.querySelector(`em`).textContent=(H?H===`range`?`OUT OF RANGE`:`BEHIND `+H.slice(8).toUpperCase():`IN RANGE`)+(G?` · SHIELDED`:``),ie.onclick=()=>It(A.id),ie}))}r(`rangeMap`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-place]`);n&&It(n.dataset.place)});function la(){let e=k(S()),n=k(L()),o=[[`Module`,`Compact Transporter Mark ${j[i.mark]}`],[`Range`,be(se())+(ne()?` (halved from ${be(i.range)})`:``)],[`Pad mass limit`,i.maxMass*(re()?.5:1)+` kg`+(re()?` (buffer halved)`:``)],[`Cargo mass limit`,i.maxCargoMass*(re()?.5:1)+` kg`+(re()?` (buffer halved)`:``)],[`Critical damage`,me.critical(`transporter`).map(me.text).join(`; `)||`None`],[`Active limit`,`${l$2()} kg \xB7 ${p()?`cargo`:`pad`}`],[`Locked mass`,O()+` kg`],[`Target lock time`,K(i.lockSeconds)+` s per target`],[`Minimum / idle power`,fe(i.minPower)],[`Power in use`,fe(Le())],[`Available power`,fe(le())],[`Max variable power`,fe(i.maxPower)],[`Bus supply · restrictor`,`${fe(i.bus)} \xB7 ${i.restrictor}%`],[`Stage rate`,`${K(i.fastest/10)}\u2013${K(i.fastest)}% per s`],[`Transfer speed`,`${K(+Se().toFixed(2))}% per s`],[`Stage progress`,ve(t.progress)],[`Buffer occupancy`,`${ve(_())} \xB7 ${Math.round(q()*t.loaded/100)} of ${l$2()} kg`],[`Our shields`,i.shields?`Up`:`Down`],[`TNS Resolute shields`,i.remoteShields?`Up`:`Down`],[`Shielded places`,V.filter(oe).map(c=>`${c.name} ${me.placeShieldText(oe(c))}`).join(` · `)||`None`],[`Ship bearing · altitude`,`${K(i.bearing)}\xB0 \xB7 ${be(i.altitude)}`],[`Route`,`${e?.name||`No source`} \u2192 ${n?.name||`No destination`}`]];r(`diagnostics`).replaceChildren(...o.map(([c,b])=>{let v=d.createElement(`div`);return v.append(Object.assign(d.createElement(`dt`),{textContent:c.toUpperCase()}),Object.assign(d.createElement(`dd`),{textContent:b})),v}))}function zt(){r(`destinationDialog`).open&&sa(),r(`sourceDialog`).open&&Nt(r(`sourceList`),t.sourceOther,e=>{tt(()=>t.sourceOther=e),r(`sourceDialog`).close()}),r(`rangeDialog`).open&&Pt(),r(`diagnosticsDialog`).open&&la(),r(`menuDialog`).open&&Bt()}for(let e of[`destinationDialog`,`sourceDialog`,`rangeDialog`,`diagnosticsDialog`])r(e).addEventListener(`opened`,()=>{r(e).querySelectorAll(`[data-key]`).forEach(n=>delete n.dataset.key),e===`rangeDialog`&&delete r(`rangeMap`).dataset.key,zt()});function Ge(e,n,o){let c=[...d.querySelectorAll(`${e} [${n}]`)];return c.forEach(b=>b.onclick=()=>o(b.getAttribute(n))),{paint:b=>c.forEach(v=>{let R=v.getAttribute(n)===String(b);v.classList.toggle(`active`,R),v.setAttribute(`aria-pressed`,String(R))})}}let da=Ge(`#sourceControls`,`data-kind`,e=>tt(()=>t.kind=e)),ca=Ge(`#sourceControls`,`data-source`,e=>tt(()=>t.sourceType=e)),pa=Ge(`#destinationDialog`,`data-destination`,e=>bt(()=>t.destinationType=e)),ma=Ge(`#demoControls`,`data-mark`,e=>{w()||(i.mark=+e,[i.range,i.maxMass,i.maxCargoMass]=$[e],Object.assign(Ne.values,{range:i.range,maxMass:i.maxMass,maxCargoMass:i.maxCargoMass}),Ne.paint(),g(),ce())}),We=e=>e>0?null:`Enter a value above zero.`,Ne=J(r(`menuDialog`),{range:{title:`TRANSPORTER RANGE`,unit:`km`,value:i.range,decimals:0,format:be,validate:e=>e<1e4||e>15e3?`Range must be 10,000 to 15,000 km.`:null},lockSeconds:{title:`TARGET LOCK TIME`,unit:`s`,value:i.lockSeconds,decimals:1,format:e=>K(e)+` s`,validate:e=>e<.1?`Enter at least 0.1 seconds.`:null},maxMass:{title:`PAD MAX MASS`,unit:`kg`,value:i.maxMass,decimals:0,format:e=>e+` kg`,validate:We},maxCargoMass:{title:`CARGO MAX MASS`,unit:`kg`,value:i.maxCargoMass,decimals:0,format:e=>e+` kg`,validate:We},minPower:{title:`MINIMUM / IDLE POWER`,unit:`PU`,value:i.minPower,decimals:1,format:fe,validate:e=>e<=0||e>=i.maxPower?`Idle must be above zero and below the maximum.`:null},maxPower:{title:`MAX VARIABLE POWER`,unit:`PU`,value:i.maxPower,decimals:1,format:fe,validate:e=>e<=i.minPower?`The maximum must be above idle power.`:null},bus:{title:`BUS SUPPLY`,unit:`PU`,value:i.bus,decimals:1,format:fe,validate:e=>e<0?`Supply cannot be negative.`:null},restrictor:{title:`RESTRICTOR`,unit:`%`,value:i.restrictor,decimals:0,format:e=>e+`%`,validate:e=>e<0||e>100?`Enter 0 to 100%.`:null},fastest:{title:`FASTEST STAGE RATE`,unit:`% / s`,value:i.fastest,decimals:2,format:e=>K(e)+`% / s`,validate:We},slowest:{title:`LOWEST STAGE RATE`,unit:`% / s`,value:i.fastest/10,decimals:3,format:e=>K(e)+`% / s`,validate:We},bearing:{title:`BEARING AROUND EARTH`,unit:`°`,value:i.bearing,decimals:2,format:e=>K(e)+`°`,validate:e=>e<0||e>=360?`Enter 0 to 359.99°.`:null},altitude:{title:`ALTITUDE`,unit:`km`,value:i.altitude,decimals:0,format:be,validate:e=>e<1?`Enter at least 1 km.`:null}},{onChange(e,n){e===`slowest`?i.fastest=n*10:i[e]=n,Ne.values.fastest=i.fastest,Ne.values.slowest=i.fastest/10,[`range`,`maxMass`,`maxCargoMass`,`bearing`,`altitude`].includes(e)&&g(),Ne.paint(),ce()}}),ua=[`range`,`maxMass`,`maxCargoMass`,`bearing`,`altitude`];function Bt(){let e=w();ma.paint(i.mark),d.querySelectorAll(`#demoControls [data-mark]`).forEach(n=>n.disabled=e);for(let n of ua){let o=d.querySelector(`#demoControls [data-field="${n}"]`);o.classList.toggle(`disabled`,e),o.querySelector(`[data-edit]`).disabled=e}r(`lockedNote`).classList.toggle(`mstatus`,e),r(`ourShields`).checked=i.shields,r(`remoteShields`).checked=i.remoteShields}function ot(e){r(`menuMain`).hidden=e!==`main`,r(`demoControls`).hidden=e!==`demo`,r(`menuBack`).hidden=e===`main`,r(`menuTitle`).textContent=e===`main`?`MENU`:`DEMO CONTROLS`}r(`menuBtn`).onclick=()=>{ot(`main`),we.openDialog(`menuDialog`)},r(`openDemoControls`).onclick=()=>{ot(`demo`),Bt()},r(`menuBack`).onclick=()=>ot(`main`),r(`ourShields`).onchange=()=>rt(r(`ourShields`).checked,i.remoteShields),r(`remoteShields`).onchange=()=>rt(i.shields,r(`remoteShields`).checked),r(`resetDemo`).onclick=()=>{D(),He=``,r(`menuDialog`).close(),ee(`Demo reset. Every person and item is back at its starting location.`),ce()},we.wireDialogs(),r(`scan`).onclick=()=>{t.scanned=!0,ce()},r(`clearTransport`).onclick=Vt;let qt=()=>we.openDialog(`destinationDialog`);r(`destinationNode`).addEventListener(`click`,qt),r(`destinationNode`).addEventListener(`keydown`,e=>(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),qt())),me.page([`transporter`]),me.onChange(Yt),ce();let $t=Ve(Ft,F*1e3);function Ft(){vt(),ce()}return mt(Ot),we.startClock(),we.guardTouch(),{state:()=>m(l({occupancy:_()},t),{selected:[...t.selected],batch:t.batch.map(e=>e.id),delivered:t.delivered.map(e=>e.id),targets:t.targets.map(e=>l({},e)),levers:l({},m$3),settings:l({},i),source:S(),destination:L(),power:Le(),speed:Se(),limit:l$2(),reachable:f().map(e=>e.id)}),step:e=>{for(let n=0;n<e-1e-9;n+=F)vt(F);ce()},pause:e=>{Ut($t),e||($t=Ve(Ft,F*1e3))},configure:e=>{Object.assign(i,e),(`shields`in e||`remoteShields`in e)&&rt(i.shields,i.remoteShields),ce()}}})();P.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Je=(function(){"use strict";let r=`xmps-demo-habitability`;function B(){try{let $=JSON.parse(Ie.getItem(r)||`null`);return $&&typeof $.habitable==`boolean`?$:{habitable:!0}}catch{return{habitable:!0}}}function ee($,i=``){let z=B();if(!(z.habitable===$&&($||z.cause===i))){try{Ie.setItem(r,JSON.stringify({habitable:$,cause:i,at:ut.now()}))}catch{}F()}}let E=null,J=null;function K(){let $=d.createElement(`style`);$.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,d.head.append($),E=d.createElement(`div`),E.className=`non-habitable`,E.id=`nonHabitable`,E.setAttribute(`role`,`alertdialog`),E.setAttribute(`aria-modal`,`true`),E.setAttribute(`aria-labelledby`,`nonHabitableTitle`),E.hidden=!0,E.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,d.body.append(E)}function F(){if(!E)return;let $=B();if(E.hidden=$.habitable,E.querySelector(`#nonHabitableCause`).textContent=$.cause?$.cause.toUpperCase():``,E.querySelectorAll(`button, a`).forEach(i=>i.remove()),J){let i=Object.assign(d.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});i.onclick=J,E.append(i)}else E.append(Object.assign(d.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));$.habitable||d.querySelectorAll(`dialog[open]`).forEach(i=>i.close())}let ae=!1;function j({onRestart:$}={}){J=$||J,E||K(),ae||(ae=!0,Oe(`storage`,i=>{(i.key===r||i.key===null)&&F()})),F()}return d.currentScript?.hasAttribute(`data-watch`)&&(d.body?j():Oe(`DOMContentLoaded`,()=>j())),{KEY:r,read:B,report:ee,watch:j}})();return{ConsoleUI:[()=>we,r=>{we=r}],QuickSwitch:[()=>Ye,r=>{Ye=r}],FullscreenMenu:[()=>Xe,r=>{Xe=r}],AppShell:[()=>Ze,r=>{Ze=r}],DemoCombat:[()=>me,r=>{me=r}],TransporterControl:[()=>Qe,r=>{Qe=r}],Habitability:[()=>Je,r=>{Je=r}]}}export{Ba as background,Fa as css,Pa as folder,ja as markup,$a as rootAttributes,Ha as run,Ua as scripts,za as slug,qa as webgl};