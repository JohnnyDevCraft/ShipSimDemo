import{n as m,t as l}from"./main-6MZKFHXQ.js";var an=`Shields`;var rn=`shields`;var on=!1;var sn=!1;var ln={class:`shields`};var dn=`/* Shared/console.css */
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

/* Shields/styles.css */
/* Shield System Control. The shared console look is in ../Shared/console.css; this adds the shield envelope,
   the emitter and facing panels and the dialogs only this console has. The console is used in landscape. */
:root { --left-w: 17rem; --right-w: 20rem; --advisory-h: 2.6rem; }

/* Top bar */
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.ship-state { white-space: nowrap; }
.ship-state[data-level="warn"] { color: var(--amber); }
.ship-state[data-level="bad"] { color: var(--red); }

.mps-console.shields {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 Envelope \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#envelope {
  position: fixed; z-index: 1;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); top: calc(calc(var(--top-h) + 0.5rem) + var(--mps-safe-top, 0px));
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(calc(100 * var(--mps-vh, 1dvh)) - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
  stroke: none; /* the console's default SVG stroke is for icons */
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#envelope text { font-variant-numeric: tabular-nums; paint-order: stroke; stroke: rgba(2, 8, 18, 0.85); stroke-width: 4px; stroke-linejoin: round; }
.g-ring { fill: none; stroke: rgba(79, 214, 255, 0.16); stroke-width: 1.5; stroke-dasharray: 6 8; }
.g-ring-label { fill: var(--dim); font-size: 15px; letter-spacing: 1.2px; }
.g-axis { stroke: rgba(79, 214, 255, 0.14); stroke-width: 1.5; }
.g-boundary { stroke: rgba(79, 214, 255, 0.08); stroke-width: 1.5; stroke-dasharray: 3 9; }
.f-wedge { opacity: 0.13; transition: opacity 0.2s; }
.f-arc { fill: none; stroke-width: 10; stroke-linecap: round; filter: drop-shadow(0 0 6px currentColor); }
.f-arc.down { stroke-width: 3; stroke-dasharray: 6 9; opacity: 0.7; filter: none; }
.facing.flash .f-wedge { opacity: 0.45; }
.facing.flash .f-arc { stroke: #ffffff !important; }
.f-offline { fill: none; stroke: #5c7b97; stroke-width: 3; stroke-dasharray: 10 10; }
.hull-hit { fill: #ff5968; }
.hit-ripple { fill: none; stroke: #e8f6ff; stroke-width: 4; }
.hit-ripple.bypass { stroke: #ff5968; }
.l-name { fill: var(--muted); font-size: 16px; font-weight: 600; letter-spacing: 2.4px; }
.l-value { font-size: 19px; font-weight: 600; }
.ship image { opacity: 0.9; }
.s-box { fill: none; stroke-width: 2; }
.ship.safe .s-box { stroke: rgba(79, 224, 141, 0.8); }
.ship.exposed .s-box { stroke: rgba(255, 182, 72, 0.9); stroke-dasharray: 6 5; }
.s-name { fill: var(--text); font-size: 16px; font-weight: 600; }
.s-detail { font-size: 13px; letter-spacing: 1.2px; }
.ship.safe .s-detail { fill: var(--green); }
.ship.exposed .s-detail { fill: var(--amber); }

/* What the shields need, under the envelope */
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

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.controls { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.9rem 1rem 1rem; }
.thead { flex: none; }
.thead small { font-size: 0.6rem; letter-spacing: 0.12em; white-space: nowrap; color: var(--cyan); }
.thead small[data-level="warn"] { color: var(--amber); }
.thead small[data-level="bad"] { color: #ff8f9b; }
.thead h2 { white-space: nowrap; font-size: 0.85rem; }
.controls .rows { flex: none; }
.rows dd.warn { color: var(--amber); }
.rows dd.bad { color: #ff8f9b; }
.seo-pair { flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.seo-pair div { display: grid; gap: 0.1rem; }
.seo-pair small { font-size: 0.6rem; }
.seo-pair b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr; justify-items: start; gap: 0.15rem; }
.control small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.control b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control em { font-style: normal; font-size: 0.7rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.extension { flex: 1; }
.extension .vslider { width: 100%; height: 100%; min-height: 8rem; }

/* Facing sliders: four narrow columns */
.facing-sliders { flex: 1; min-height: 11rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.3rem; }
.facing-control { min-height: 0; display: grid; grid-template-rows: auto auto 1fr; justify-items: center; gap: 0.15rem; --tone: var(--cyan); }
.facing-control small { display: flex; align-items: center; gap: 0.3rem; font-size: 0.6rem; letter-spacing: 0.1em; }
.facing-control small i, .facing-table th i { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--tone); box-shadow: 0 0 0.4rem var(--tone); }
.facing-control b { font-size: 0.95rem; font-weight: 500; color: var(--text); font-variant-numeric: tabular-nums; }
.facing-slider { width: 2.6rem; height: 100%; min-height: 7rem; }
.facing-slider .vs-tick { left: 2.1rem; }
[data-level="good"] { --tone: #58aaff; }
[data-level="warn"] { --tone: #f4ca59; }
[data-level="bad"], [data-level="down"] { --tone: #ff5968; }
[data-level="off"] { --tone: #5c7b97; }
.facing-table { flex: none; width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.facing-table th, .facing-table td { padding: 0.32rem 0.2rem; border-bottom: 1px solid var(--edge-soft); text-align: right; font-size: 0.75rem; font-weight: 400; }
.facing-table thead th { font-size: 0.58rem; letter-spacing: 0.1em; color: var(--muted); }
.facing-table th:first-child { text-align: left; }
.facing-table tbody th { display: flex; align-items: center; gap: 0.4rem; font-size: 0.66rem; letter-spacing: 0.08em; color: var(--muted); }
.facing-table td:last-child { color: var(--tone); font-weight: 600; }
.panel-note { flex: none; margin: 0; font-size: 0.66rem; line-height: 1.45; color: var(--muted); }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button.blocked { opacity: 0.4; cursor: not-allowed; }
.dock button.blocked:hover .ring { border-color: var(--edge); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
#shieldToggle[data-state="down"]:not(.blocked) { color: var(--amber); }
#shieldToggle[data-state="down"]:not(.blocked) .ring { border-color: var(--amber); box-shadow: 0 0 1rem rgba(255, 182, 72, 0.45); }
#coverageBtn[data-alert="true"] { color: var(--amber); }
#coverageBtn[data-alert="true"] .ring { border-color: var(--amber); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.mhead small { font-size: 0.65rem; color: var(--cyan); }
.coverage-list { display: grid; gap: 0.45rem; margin-bottom: 0.8rem; }
.coverage-row { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 0.8rem; padding: 0.6rem 0.8rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; background: rgba(9, 28, 52, 0.45); }
.coverage-row b { font-size: 0.9rem; font-weight: 500; }
.coverage-row small { grid-column: 1; font-size: 0.68rem; }
.coverage-row em { grid-row: 1 / 3; grid-column: 2; align-self: center; font-style: normal; font-size: 0.66rem; font-weight: 600; letter-spacing: 0.1em; }
.coverage-row.safe em { color: var(--green); }
.coverage-row.exposed { border-color: rgba(255, 182, 72, 0.45); }
.coverage-row.exposed em { color: var(--amber); }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field { padding: 0.55rem 0.8rem; }
.field-grid .field b { font-size: 1.1rem; }
.field-grid .field button { min-height: 2.4rem; padding: 0.4rem 0.7rem; }
.hit-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }
.hit-grid button { font-size: 0.7rem; letter-spacing: 0.06em; padding: 0.5rem 0.3rem; }
#menuDialog { width: min(42rem, 94vw); }
#diagnosticsDialog { width: min(50rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div { padding: 0.4rem 0; }
.diag-rows dd { max-width: 70%; }

/* Compass rose and enemies */
.c-ring { fill: none; stroke: rgba(79, 214, 255, 0.45); stroke-width: 2; }
.c-tick { stroke: rgba(79, 214, 255, 0.4); stroke-width: 1.5; }
.c-tick.major { stroke: rgba(150, 220, 255, 0.85); stroke-width: 2.5; }
.c-num { fill: var(--muted); font-size: 14px; letter-spacing: 1px; }
.e-dot { fill: #ff4f5e; stroke: #ffd6da; stroke-width: 2; filter: drop-shadow(0 0 6px #ff4f5e); transition: r 0.15s; }
.enemy.firing .e-dot { fill: #fff; }
.e-name { fill: #ff8f9b; font-size: 14px; font-weight: 600; letter-spacing: 1.4px; }
.e-detail { fill: #c98a92; font-size: 12px; letter-spacing: 1px; }
.f-threat { fill: none; stroke: #ff4f5e; stroke-width: 4; stroke-dasharray: 2 6; stroke-linecap: round; }
.shot-trace { stroke: #ff7a85; stroke-width: 3; stroke-dasharray: 10 6; }
.facing-table .threat { margin-left: 0.35rem; font-style: normal; font-size: 0.6rem; color: #ff6b78; letter-spacing: 0.04em; }
.ruler { visibility: hidden; }

/* Critical damage and the last hit (Combat, Beta9; the live console's look). */
.crit-banner { flex: none; margin: 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 0.5rem; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
.crit-badge { display: inline-block; margin: 0 0 0 0.3rem; padding: 0 0.35rem; border: 1px solid var(--red); border-radius: 3px; color: #ffb3b3; font-size: 0.68rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }
.crit-badge[hidden] { display: none; }
[data-level="disabled"] { --tone: #a24a58; }
.f-arc.disabled { stroke-dasharray: 3 7; opacity: 0.9; }
.f-lasthit { fill: none; stroke: #ff4f5e; stroke-width: 14; stroke-linecap: round; filter: drop-shadow(0 0 10px #ff4f5e); }
.facing-table tr[data-last-hit="true"] th, .facing-control[data-last-hit="true"] small { color: #ff6b78; animation: shields-hit-blink 0.5s steps(2, jump-none) infinite; }
@keyframes shields-hit-blink { 0% { opacity: 1; } 100% { opacity: 0.3; } }
.seo-pair small { white-space: nowrap; }
.seo-pair .crit-badge { font-size: 0.56rem; vertical-align: 0.05em; }
`;var cn=`<!-- The shield envelope fills the space between the side panels: our ship, the four facings and nearby ships to scale. -->
<svg id="envelope" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Shield facings around our ship and nearby ships, to scale">
  <defs>
    <filter id="tintBlue" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0 0 0 0.05  0 0.45 0 0 0.25  0 0 0.7 0 0.45  0 0 0 1 0"/></filter>
    <radialGradient id="hullGlow"><stop offset="0" stop-color="#4fd6ff" stop-opacity="0.25"/><stop offset="1" stop-color="#4fd6ff" stop-opacity="0"/></radialGradient>
  </defs>
  <g id="compass"></g>
  <g id="grid"></g>
  <g id="facings"></g>
  <g id="ships"></g>
  <g id="ownShip">
    <circle id="hullHalo" r="60" fill="url(#hullGlow)"/>
    <image id="ownHull" href="../Helm/assets/terran-escort-top.png" width="124.8" height="124.8" x="-62.4" y="-62.4" transform="rotate(90)" preserveAspectRatio="xMidYMid meet"/>
    <circle id="hullHit" r="40" class="hull-hit" opacity="0"/>
  </g>
  <g id="labels"></g>
  <g id="enemies"></g>
  <g id="hits"></g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">SHIELD SYSTEM CONTROL</div>
    <div class="scan-caption" id="caption">SHIELD GENERATOR \xB7 ALL FACINGS \xB7 OUTPUT IN SEO \xB7 DISTANCES IN M \xB7 BEARINGS FROM THE BOW</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state shield-state" id="stateBox" title="Shield state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z"/></svg><span id="state">SHIELDS UP</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: what the emitter puts out, and how far the shield reaches -->
<div class="col left">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel controls" aria-label="Shield emitter output">
    <div class="thead"><h2>EMITTER OUTPUT</h2><small id="emitterState">ONLINE</small></div>
    <div class="seo-pair">
      <div><small>MAX SEO<span id="seoHalved" class="crit-badge" data-testid="seo-halved" title="Shield SEO halved" hidden>HALVED</span></small><b id="maxSeo">400</b></div>
      <div><small>AVAILABLE</small><b id="availableSeo">400.0</b></div>
    </div>
    <div class="control extension" id="extensionControl">
      <small>SHIELD EXTENSION</small><b id="extensionValue">20 m</b><em id="radiusNote">radius 80 m</em>
      <div id="extensionSlider" class="vslider range-slider" aria-label="Shield extension in metres"></div>
    </div>
    <dl class="rows">
      <div><dt>ENVELOPE RADIUS</dt><dd id="radiusReading">\u2014</dd></div>
      <div><dt>TOTAL REMAINING</dt><dd id="totalReading">\u2014</dd></div>
      <div><dt>MODULE INTEGRITY</dt><dd id="integrityReading">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: how the output is split between the four facings -->
<div class="col right">
  <section class="panel controls" aria-label="Facing allocation">
    <div class="thead"><h2>FACINGS</h2><small id="allocationNote">ALLOCATED 100%</small></div>
    <div class="facing-sliders" id="facingSliders"></div>
    <table class="facing-table" aria-label="Shield emitter output per facing">
      <thead><tr><th>FACING</th><th>SEO</th><th>DRAIN</th><th>LEFT</th></tr></thead>
      <tbody id="facingRows"></tbody>
    </table>
    <p id="recoveryNote" class="panel-note"></p>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Shield functions">
  <button type="button" id="shieldToggle"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z"/><path d="M12 8v6M9 11l3-3 3 3"/></svg></span><span id="toggleLabel">LOWER SHIELDS</span></button>
  <button type="button" id="balance"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/></svg></span>BALANCE FACINGS</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="coverageDialog" id="coverageBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><rect x="10.5" y="7" width="3" height="10" rx="1"/><rect x="16" y="4" width="2" height="5" rx="0.8"/></svg></span>COVERAGE</button>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Coverage: whether each nearby ship is inside the active envelope -->
<dialog id="coverageDialog" class="modal" aria-labelledby="coverageTitle">
  <div class="mhead"><h2 id="coverageTitle">COVERAGE</h2><small id="coverageCount"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="coverageList" class="coverage-list"></div>
  <p class="mnote">A ship is protected when every corner of its hull, at its own heading, is inside the envelope and the facing over that corner still holds. Add ships in the demo controls.</p>
</dialog>

<!-- Diagnostics: every reading in one place -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Demo tuning: a linear extension penalty; the final formula is still to be defined. Critical damage to the generator is set from Menu \u2192 Critical damage.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Enemies and their fire, hits on each facing, recovery, emitter output and integrity, nearby ships and reset</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>INCOMING FIRE</h3>
        <div class="field-grid">
          <div class="field" data-field="damageAmount"><div><small>HIT STRENGTH</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <div class="hit-grid"><button type="button" data-hit="0">HIT FORWARD</button><button type="button" data-hit="1">HIT STARBOARD</button><button type="button" data-hit="2">HIT AFT</button><button type="button" data-hit="3">HIT PORT</button></div>
        <p class="mnote">A hit drains its facing by the hit strength. A hit on a facing that is down passes through to the hull and adds no drain.</p>
      </div>
      <div class="msection">
        <h3>ENEMIES</h3>
        <div class="mrow"><button type="button" id="addEnemy">ADD ENEMY</button><button type="button" id="clearEnemies">CLEAR ENEMIES</button></div>
        <label class="switch"><input type="checkbox" id="enemyFire" checked><span></span>Enemies fire on the facing they are over</label>
        <label class="switch"><input type="checkbox" id="enemyDrift" checked><span></span>Enemies circle the ship</label>
        <div class="field-grid">
          <div class="field" data-field="enemyFireSeconds"><div><small>FIRE INTERVAL</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">Enemies appear as red dots on the compass rose. Each fires at the hit strength above.</p>
      </div>
      <div class="msection">
        <h3>RECOVERY</h3>
        <label class="switch"><input type="checkbox" id="recover" checked><span></span>Recovery enabled</label>
        <div class="field-grid">
          <div class="field" data-field="recoveryMs"><div><small>INTERVAL</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="recoveryValue"><div><small>SEO PER FACING</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection">
        <h3>EMITTER</h3>
        <div class="field-grid">
          <div class="field" data-field="maxSeo"><div><small>MAX SEO</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="extensionRetention"><div><small>SEO KEPT AT 500 M</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="integrity"><div><small>MODULE INTEGRITY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="minimumIntegrity"><div><small>MINIMUM INTEGRITY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
      </div>
      <div class="msection">
        <h3>NEARBY SHIPS</h3>
        <div class="mrow"><button type="button" id="addShip">ADD SHIP IN RANGE</button><button type="button" id="clearShips">CLEAR SHIPS</button></div>
      </div>
      <div class="msection">
        <h3>DEMO</h3>
        <div class="mrow"><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var mn=[`Shared/console-ui.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Shields/shields.js`,`Shared/habitability.js`];function pn($){var Ee=$.globals.window;$.globals.self;$.globals.globalThis;$.globals.top;$.globals.parent;var c=$.globals.document,ot=$.globals.location;$.globals.history;var Be=$.globals.localStorage,st=$.globals.sessionStorage,qe=$.globals.setTimeout,Ge=$.globals.setInterval,lt=$.globals.clearTimeout,Tt=$.globals.clearInterval,dt=$.globals.requestAnimationFrame;$.globals.cancelAnimationFrame;var Re=$.globals.addEventListener;$.globals.removeEventListener;$.globals.dispatchEvent;$.globals.open;$.globals.Audio;$.globals.AudioContext;$.globals.webkitAudioContext;$.globals.fetch;var $e=$.globals.performance,ct=$.globals.Date;$.globals.MPS_CLOCK;var mt=$.globals.MPS_STATIONS,pt=$.globals.MPS_DISPLAY;$.globals.module;$.globals.exports;$.globals.define;var Ie,We,Ue,Ye,Ce,Ve,Ke;$.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var Ie=(function(){"use strict";let a=t=>c.getElementById(t),W=(t,i,m)=>Math.min(m,Math.max(i,t)),_=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function E(){z(),Ge(z,1e3)}let Z=null;function C(t){let i=a(`notice`);i.textContent!==t&&(i.textContent=t),i.classList.add(`show`),lt(Z),Z=qe(()=>i.classList.remove(`show`),4500)}let X=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,ee={LY:X,BKM:1e9,MKM:1e6,KM:1};function U(t){return t>=X*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function A(t){let i=U(t),m=t/ee[i];return(m>=100?m.toLocaleString(void 0,{maximumFractionDigits:0}):m.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function V(t){let i=U(t),m=t/ee[i],v={LY:m===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return m.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+v}let R=t=>NavWorld.courseLabel(t),ne=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function o(t,i){let{min:m,max:v,step:w}=i,f=i.value,M=Infinity,O=-Infinity,B=!1,D=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=x=>t.querySelector(`.vs-`+x),L=x=>v===m?0:(x-m)/(v-m);function l(x){let G=w?Math.round((x-m)/w)*w+m:x;return W(+G.toFixed(6),Math.max(m,O),Math.min(v,M))}function s(){let x=L(f)*100;d(`thumb`).style.bottom=x+`%`,d(`fill`).style.height=x+`%`,d(`limit`).hidden=!(M<v),M<v&&(d(`limit`).style.height=(1-L(M))*100+`%`),d(`floor`).hidden=!(O>m),O>m&&(d(`floor`).style.height=L(O)*100+`%`),d(`value`).textContent=i.label?i.label(f):``,t.setAttribute(`aria-valuemin`,m),t.setAttribute(`aria-valuemax`,v),t.setAttribute(`aria-valuenow`,+f.toFixed(4)),t.setAttribute(`aria-valuetext`,i.format?i.format(f):String(f)),t.setAttribute(`aria-disabled`,String(B)),t.tabIndex=B?-1:0,t.querySelectorAll(`.vs-tick`).forEach(G=>G.classList.toggle(`current`,Math.abs(+G.dataset.value-f)<1e-6))}function y(x,G){if(x=l(x),x===f)return s();f=x,s(),G&&i.onInput?.(f)}function T(x){let G=d(`body`).getBoundingClientRect();y(m+W(1-(x.clientY-G.top)/G.height,0,1)*(v-m),!0)}t.addEventListener(`pointerdown`,x=>{B||(x.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(x.pointerId),D=!0,T(x))}),t.addEventListener(`pointermove`,x=>D&&T(x));for(let x of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(x,()=>D=!1);t.addEventListener(`keydown`,x=>{if(B)return;let G=i.keyStep||w,ce={ArrowUp:G,ArrowRight:G,ArrowDown:-G,ArrowLeft:-G,PageUp:G*5,PageDown:-G*5};if(x.key in ce)y(f+ce[x.key],!0);else if(x.key===`Home`)y(m,!0);else if(x.key===`End`)y(v,!0);else return;x.preventDefault()});function ae(x){d(`scale`).replaceChildren(...x.map(G=>{let ce=c.createElement(`div`);return ce.className=`vs-tick`+(G.label?` major`:``),ce.style.bottom=L(G.value)*100+`%`,ce.dataset.value=G.value,G.label&&ce.append(Object.assign(c.createElement(`b`),{textContent:G.label})),ce})),s()}return s(),{get value(){return f},set:x=>y(x,!1),setRange(x,G){m=x,v=G,f=l(f),s()},setLimit(x){x!==M&&(M=x,f=l(f),s())},setFloor(x){x!==O&&(O=x,f=l(f),s())},setDisabled(x){x!==B&&(B=x,s())},setTicks:ae}}function r(t,i){let m=String(i.value??``),v=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let w=t.querySelector(`[data-entry]`),f=t.querySelector(`.keypad-error`),M=()=>w.textContent=m||`0`;function O(d){f.textContent=``,d===`CLR`?m=``:d===`⌫`?m=v?``:m.slice(0,-1):d===`±`?i.signed&&(m=m.startsWith(`-`)?m.slice(1):`-`+m):(v&&(m=m.startsWith(`-`)&&i.signed?`-`:``),d===`.`?!m.includes(`.`)&&(i.decimals??3)>0&&(m+=m.replace(`-`,``)?`.`:`0.`):m.replace(/[-.]/g,``).length<10&&(!m.includes(`.`)||m.split(`.`)[1].length<(i.decimals??3))&&(m+=d)),v=!1,M()}let B=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...B.map(d=>{if(!d)return c.createElement(`span`);let L=Object.assign(c.createElement(`button`),{type:`button`,textContent:d});return L.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),L.onclick=()=>O(d),d===`⌫`&&(L.style.gridColumn=`span 2`),L}));function D(){let d=Number(m),L=m===``||m===`-`||!Number.isFinite(d)?`Enter a number.`:i.validate?.(d);if(L)return f.textContent=L;i.onSave(d)}t.querySelector(`[data-save]`).onclick=D,t.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))O(d.key);else if(d.key===`Backspace`)O(`⌫`);else if(d.key===`-`&&i.signed)O(`±`);else if(d.key===`Enter`)D();else return;d.preventDefault()},M(),t.querySelector(`[data-save]`).focus()}function re(t,i,m={}){t.setAttribute(`inputmode`,`none`);let v=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});v.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let w=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],f=v.querySelector(`.search-status`),M=()=>f.textContent=m.status?m.status():``;function O(s){let y=t.selectionStart??t.value.length,T=t.selectionEnd??t.value.length;t.setRangeText(s,y,T,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function B(){let s=t.selectionStart??t.value.length,y=t.selectionEnd??t.value.length;s===y&&s>0?t.setRangeText(``,s-1,y,`end`):s!==y&&t.setRangeText(``,s,y,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function D(s){if(s===`DONE`)return L();s===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?B():O(s===`SPACE`?` `:m.upper?s:s.toLowerCase())}v.querySelector(`.search-rows`).replaceChildren(...w.map(s=>{let y=Object.assign(c.createElement(`div`),{className:`search-row`});return y.replaceChildren(...[...s].map(T=>{let ae=Object.assign(c.createElement(`button`),{type:`button`,textContent:T===`SPACE`?``:T});return ae.dataset.key=T,ae.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[T]||T),T===`DONE`&&(ae.className=`primary`),ae.addEventListener(`pointerdown`,x=>x.preventDefault()),ae.addEventListener(`mousedown`,x=>x.preventDefault()),ae.onclick=()=>D(T),ae})),y})),i.after(v);function d(){!v.hidden||m.enabled&&!m.enabled()||(i.hidden=!0,v.hidden=!1,M())}function L(){v.hidden=!0,i.hidden=!1,t.blur(),m.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(M)),t.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),L())}),{show:d,hide:L,reset:()=>{v.hidden=!0,i.hidden=!1},element:v}}function de(t){let i=a(t);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function ue(){c.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>de(t.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,i=>{i.target===t&&t.close()}))}function ge(t,i,{onChange:m$1}={}){let v=Object.fromEntries(Object.entries(i).map(([D,d])=>[D,d.value])),w=t.querySelector(`.fields-view`),f=c.createElement(`div`);f.hidden=!0,w.after(f);let M=w.querySelector(`[data-error]`);function O(){f.hidden=!0,w.hidden=!1}function B(){for(let[D,d]of Object.entries(i))t.querySelector(`[data-field="${D}"] [data-value]`).textContent=d.format(v[D])}for(let[D,d]of Object.entries(i))t.querySelector(`[data-field="${D}"] [data-edit]`).onclick=()=>{M.textContent=``,w.hidden=!0,f.hidden=!1,r(f,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:v[D],onSave(L){v[D]=L,O(),B(),m$1?.(D,L)},onCancel:O}))};return t.addEventListener(`cancel`,D=>{f.hidden||(D.preventDefault(),O())}),t.addEventListener(`close`,O),B(),{values:v,paint:B,error:D=>M&&(M.textContent=D),closePad:O}}function pe(t,i,m,v){let w=m,f=()=>t.querySelectorAll(`[${i}]`).forEach(M=>M.classList.toggle(`active`,M.getAttribute(i)===w));return t.querySelectorAll(`[${i}]`).forEach(M=>M.onclick=()=>{w=M.getAttribute(i),f(),v?.(w)}),f(),{get value(){return w}}}let ve=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,g=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function I(t,i,m,v){let w=c.createElement(`canvas`);w.width=t*m,w.height=i*m;let f=w.getContext(`2d`);f.scale(m,m);let M=7,O=()=>((M=M*16807%2147483647)-1)/2147483646,B=f.createRadialGradient(t/2,i/2,0,t/2,i/2,Math.hypot(t,i)/2);B.addColorStop(0,`#061428`),B.addColorStop(1,`#01050c`),f.fillStyle=B,f.fillRect(0,0,t,i);for(let[L,l,s,y]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let T=f.createRadialGradient(L*t,l*i,0,L*t,l*i,s*Math.max(t,i));T.addColorStop(0,y),T.addColorStop(1,`rgba(0, 0, 0, 0)`),f.fillStyle=T,f.fillRect(0,0,t,i)}let D=Math.round(t*i/(v*v*5)),d=v/16;for(let L=0;L<D;L++){let l=O();f.fillStyle=`rgba(${200+O()*55}, ${210+O()*45}, 255, ${.15+l*l*.7})`,f.beginPath(),f.arc(O()*t,O()*i,(.3+l**3*1.2)*d,0,Math.PI*2),f.fill()}return w}function te(t){let i=10**Math.floor(Math.log10(t)),m=t/i;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*i}function S(t,i,m,v){if(![...t,...i].every(Number.isFinite))return null;let w=i[0]-t[0],f=i[1]-t[1],M=0,O=1,B=[-w,w,-f,f],D=[t[0],m-t[0],t[1],v-t[1]];for(let d=0;d<4;d++){if(B[d]===0){if(D[d]<0)return null;continue}let L=D[d]/B[d];if(B[d]<0?M=Math.max(M,L):O=Math.min(O,L),M>O)return null}return[t[0]+M*w,t[1]+M*f,t[0]+O*w,t[1]+O*f]}function j(t,i,{width:m,height:v,rem:w,avoid:f=[],keepClear:M=null}){let O=(d,L=400)=>`${L} ${d*w}px system-ui, -apple-system, "Segoe UI", sans-serif`,B=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let L=d.getBoundingClientRect();return{x:L.left,y:L.top,w:L.width,h:L.height}});for(let d of i)B.push({x:d.x-w*.45,y:d.y-w*.45,w:w*.9,h:w*.9});let D=w*1.05;i.sort((d,L)=>L.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of i){t.font=O(.84,500);let L=t.measureText(d.name).width;t.font=O(.76);let l=d.detail?t.measureText(d.detail).width:0,s=Math.max(L,l),y=d.detail?D*2:D,T=d.radius+w*.55,x=[[d.x+T,d.y-D*.75],[d.x-T-s,d.y-D*.75],[d.x-s/2,d.y-T-y],[d.x-s/2,d.y+T]].find(([xe,ie])=>xe<w*.3||ie<w*.3||xe+s>m-w*.3||ie+y>v-w*.3||f.some(he=>xe<he.x+he.w&&xe+s>he.x&&ie<he.y+he.h&&ie+y>he.y)||M&&!d.insideHub&&Math.hypot(W(M.cx,xe,xe+s)-M.cx,W(M.cy,ie,ie+y)-M.cy)<M.r?!1:!B.some(he=>xe<he.x+he.w+w*.3&&xe+s+w*.3>he.x&&ie<he.y+he.h+w*.2&&ie+y+w*.2>he.y));if(!x)continue;let[G,ce]=x,Me={x:G,y:ce,w:s,h:y};B.push(Me),d.contact&&(d.contact.labelBox=Me),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=w*.35,t.font=O(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,G,ce+D*.8),d.detail&&(t.font=O(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,G,ce+D*1.82)),t.restore()}}function H(){c.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function z(){let t=new ct,i=m=>String(m).padStart(2,`0`);a(`stardate`).textContent=`${t.getFullYear()+500}.${i(t.getMonth()+1)}.${i(t.getDate())}`,a(`clock`).textContent=`${i(t.getHours())}:${i(t.getMinutes())}:${i(t.getSeconds())}`}return{$:a,clamp:W,rem:_,say:C,units:ee,unitFor:U,formatDistance:A,distanceWords:V,courseLabel:R,turnLabel:ne,verticalSlider:o,keypad:r,searchKeyboard:re,openDialog:de,wireDialogs:ue,fieldForm:ge,segmented:pe,angleFormat:ve,numberFormat:g,buildStarfield:I,niceStep:te,clipSegment:S,placeLabels:j,guardTouch:H,paintClock:z,startClock:E}})();$.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var We=(function(){"use strict";let a=typeof mt<`u`&&mt||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],W=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,_=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,E=null,Z=a[0].key;function C(){let R=a.flatMap(ne=>ne.consoles.map(o=>o[0]));return ot.pathname.split(`/`).find(ne=>R.includes(ne))||``}function X(R,ne={},o=``){let r=Object.assign(c.createElement(R),ne);return o&&(r.innerHTML=o),r}function ee(){let R=a.find(r=>r.key===Z),ne=C();E.querySelector(`h2`).textContent=R.name.toUpperCase(),E.querySelectorAll(`.qs-tabs button`).forEach(r=>r.setAttribute(`aria-selected`,String(r.dataset.division===Z))),E.querySelector(`.qs-list`).replaceChildren(...R.consoles.map(([r,re,de])=>{let ue=r===ne?X(`div`,{className:`qs-here`},`<b>${re} <em>YOU ARE HERE</em></b><span>${de}</span>`):X(`a`,{href:`../${r}/index.html`},`<b>${re}</b><span>${de}</span>`);return ue.setAttribute(`role`,`listitem`),ue.dataset.console=r,r===ne&&ue.setAttribute(`aria-current`,`page`),ue}))}function U(){E=X(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),E.setAttribute(`aria-labelledby`,`quickSwitchTitle`),E.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${_}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${a.map(R=>`<button type="button" role="tab" data-division="${R.key}">${R.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,E.querySelector(`.mhead button`).addEventListener(`click`,()=>E.close()),E.querySelectorAll(`.qs-tabs button`).forEach(R=>R.addEventListener(`click`,()=>{Z=R.dataset.division,ee()})),E.addEventListener(`click`,R=>{R.target===E&&E.close()}),c.body.appendChild(E)}function A(R){Z=R,ee(),c.getElementById(`menuDialog`)?.close(),E.open||E.showModal()}function V(){let R=c.getElementById(`menuMain`);if(!R||R.querySelector(`.qs-menu`))return;c.head.appendChild(X(`style`,{textContent:W}));let ne=C(),o=X(`div`,{className:`qs-menu`});o.setAttribute(`role`,`group`),o.setAttribute(`aria-labelledby`,`quickSwitchHeading`),o.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let r of a){let re=X(`button`,{type:`button`},`<b>${r.name}</b><span>${r.consoles.length} consoles</span>`);re.dataset.division=r.key,re.setAttribute(`aria-haspopup`,`dialog`),r.consoles.some(de=>de[0]===ne)&&re.classList.add(`qs-current`),re.addEventListener(`click`,()=>A(r.key)),o.querySelector(`.qs-divisions`).appendChild(re)}R.prepend(o),U()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,V):V(),{divisions:a,open:A}})();$.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Ue=(function(){"use strict";let a=`fullscreenToggle`,W=`fullscreenNotice`,E={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},Z=`
#${W} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${W}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,C=c.documentElement,X=!1,ee=0,U=()=>c.fullscreenElement||c.webkitFullscreenElement||null,A=()=>U()!==null,V=()=>(typeof C.requestFullscreen==`function`||typeof C.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),R=()=>C.requestFullscreen?C.requestFullscreen({navigationUI:`hide`}):C.webkitRequestFullscreen(),ne=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),o=(S,j)=>{S&&typeof S.catch==`function`&&S.catch(j)};function r(S,j={},H=``){let z=Object.assign(c.createElement(S),j);return H&&(z.innerHTML=H),z}function re(S,j=`info`){let H=c.getElementById(W);H||(H=r(`div`,{id:W}),c.body.appendChild(H)),H.setAttribute(`role`,j===`error`?`alert`:`status`),H.dataset.kind=j,H.textContent=S,H.hidden=!1,lt(ee),ee=qe(()=>{H.hidden=!0},7e3)}function de(){X&&(X=!1,re(E.refused,`error`))}function ue(){let S=c.getElementById(`menuDialog`);S?.open&&S.close()}function ge(){if(ue(),!V()){re(E.unsupported,`error`);return}X=!0;try{o(R(),de)}catch{de()}}function pe(){ue();try{o(ne(),()=>{})}catch{}}function ve(){let S=c.getElementById(a);if(!S)return;let[j,H]=A()?E.exit:E.enter;S.querySelector(`b`).textContent=j,S.querySelector(`span`).textContent=H}function g(){A()&&X&&re(E.on),X=!1,ve()}function I(){let S=c.getElementById(`menuMain`);if(!S||c.getElementById(a))return;c.head.appendChild(r(`style`,{textContent:Z}));let j=r(`button`,{type:`button`,id:a},`<b></b><span></span>`);j.addEventListener(`click`,()=>A()?pe():ge());let H=S.querySelector(`:scope > .qs-menu`);H?H.after(j):S.prepend(j),ve(),c.addEventListener(`fullscreenchange`,g),c.addEventListener(`webkitfullscreenchange`,g),c.addEventListener(`fullscreenerror`,de),c.addEventListener(`webkitfullscreenerror`,de)}return typeof pt<`u`&&pt.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,I):I()),{isFullscreen:A,supported:V}})();$.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ye=(function(){"use strict";let a=`mps-app-mode`,W=`mpsBackToStations`,E=new URL(`../`,ot.href),Z=new URL(`app/`,E).href,C=new Set([E.href,new URL(`index.html`,E).href]),X=g=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${g})`).matches;function ee(){return X(`standalone`)||navigator.standalone===!0?!0:X(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function U(){try{return st.getItem(a)===`1`}catch{return!1}}function A(){try{st.setItem(a,`1`)}catch{}}let V=g=>g.startsWith(E.href);function R(g){if(!g.href||g.id===W)return!1;let I=g.href.split(`#`)[0];return C.has(I)?(g.href=Z,g.removeAttribute(`target`),!0):g.target===`_blank`&&V(g.href)?(g.removeAttribute(`target`),!0):!1}let ne=`
#${W} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${W}:hover, #${W}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${W} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function o(){let g=c.createElement(`a`);return g.id=W,g.href=Z,g.setAttribute(`aria-label`,`Back to stations`),g.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,g}function r(g){if(g.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...g.childNodes].some(S=>S.nodeType===Node.TEXT_NODE&&S.textContent.trim()))return!0;let I=getComputedStyle(g);return(S=>S&&S!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(S))(I.backgroundColor)||I.backgroundImage!==`none`||parseFloat(I.borderTopWidth)>0||parseFloat(I.borderLeftWidth)>0}function re(g,I,te,S){if(g.left<S.left||g.top<S.top||g.right>Ee.innerWidth-S.right||g.bottom>Ee.innerHeight-S.bottom)return!0;let j=[g.left+2,(g.left+g.right)/2,g.right-2],H=[g.top+2,(g.top+g.bottom)/2,g.bottom-2];for(let z of j)for(let t of H)for(let i of c.elementsFromPoint(z,t)){if(i===I||I.contains(i)||te&&i.contains(te))continue;if(i===c.documentElement||i===c.body)break;let m=i.getBoundingClientRect();if(!(m.width>=Ee.innerWidth*.6||m.height>=Ee.innerHeight*.6)&&r(i))return!0}return!1}function de(g){let I=[g,...g.querySelectorAll(`*`)].filter(z=>z!==g||z.childElementCount===0).filter(z=>z.matches(`img, svg, canvas`)||[...z.childNodes].some(t=>t.nodeType===Node.TEXT_NODE&&t.textContent.trim())).map(z=>z.getBoundingClientRect()).filter(z=>z.width&&z.height);if(!I.length)return g.getBoundingClientRect();let te=Math.min(...I.map(z=>z.left)),S=Math.max(...I.map(z=>z.right)),j=Math.min(...I.map(z=>z.top)),H=Math.max(...I.map(z=>z.bottom));return{left:te,right:S,top:j,bottom:H,width:S-te,height:H-j}}function ue(){let g=c.createElement(`div`);g.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,c.body.appendChild(g);let I=getComputedStyle(g),te={top:parseFloat(I.paddingTop)||0,right:parseFloat(I.paddingRight)||0,bottom:parseFloat(I.paddingBottom)||0,left:parseFloat(I.paddingLeft)||0};return g.remove(),te}function ge(g){let I=g.offsetWidth,te=g.offsetHeight,S=c.querySelector(`.brand`),j=ue(),H=[];if(S){let t=de(S),i=Math.max(j.top+8,t.top+(t.height-te)/2);H.push({left:t.right+8,top:i},{left:t.left-8-I,top:i})}H.push({left:j.left+8,top:Ee.innerHeight-j.bottom-te-8},{left:j.left+8,top:j.top+8});for(let t of H){let i={left:t.left,top:t.top,right:t.left+I,bottom:t.top+te};if(g.style.left=`${t.left}px`,g.style.top=`${t.top}px`,!re(i,g,S,j))return t}let z=H[H.length-2];return g.style.left=`${z.left}px`,g.style.top=`${z.top}px`,z}function pe(){A(),c.querySelectorAll(`a[href]`).forEach(R),c.addEventListener(`click`,te=>{let S=te.target instanceof Element?te.target.closest(`a[href]`):null;S&&R(S)},!0);let g=c.createElement(`style`);g.textContent=ne,c.head.appendChild(g);let I=o();c.body.appendChild(I),ge(I),Re(`load`,()=>ge(I)),qe(()=>ge(I),600),Re(`resize`,()=>ge(I)),Re(`orientationchange`,()=>qe(()=>ge(I),200))}let ve=ee()||U();return ve&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,pe):pe()),{active:ve,picker:Z}})();$.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var Ce=(function(){"use strict";let a={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},W=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],_=1e4,E=`shipsim.demo.combat`,Z={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},C=()=>({critical:{},places:Object.fromEntries(Object.entries(Z).filter(([,l])=>l).map(([l])=>[l,{raised:!0,strength:_}]))}),X=[],ee=W.map(l=>l.key),U=A();function A(){try{let l=JSON.parse(Be.getItem(E)||`null`);if(l&&typeof l==`object`)return{critical:l.critical||{},places:l.places||{}}}catch{}return C()}function V(){try{Be.setItem(E,JSON.stringify(U))}catch{}R()}function R(){for(let l of X)try{l(U)}catch(s){console.error(s)}B()}Ee.addEventListener(`storage`,l=>{l.key===E&&(U=A(),R())});let ne=l=>a[l]??l,o=l=>W.find(s=>s.key===l),r=l=>(U.critical[l]||[]).filter(s=>o(l)?.effects.includes(s)),re=(l,s)=>r(l).includes(s),de=l=>{let s=r(l);return s.length?`CRITICAL: ${s.map(ne).join(`; `)}`:``},ue=l=>l.filter(s=>r(s).length).map(s=>`CRITICAL \xB7 ${o(s).name}: ${r(s).map(ne).join(`; `)}`);function ge(l,s){let y=(s||[]).filter(T=>o(l)?.effects.includes(T));y.length?U.critical[l]=y:delete U.critical[l],V()}function pe(l,s){let y=r(l);ge(l,y.includes(s)?y.filter(T=>T!==s):[...y,s])}function ve(){U.critical={},V()}function g(l,s=3){let y=U.places[l];return!y||!y.raised&&y.strength>=_?null:{name:l,raised:!!y.raised,strength:y.strength,maxStrength:_,radiusKm:s}}let I=l=>{let s=`${Math.round(l.maxStrength>0?l.strength/l.maxStrength*100:0)}%`;return l.raised&&l.strength>0?`SHIELD UP ${s}`:l.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},te=l=>{let s=g(l);return!!s&&s.raised&&s.strength>0};function S(l,s,y=_){U.places[l]={raised:!!s,strength:Math.max(0,Math.min(_,y))},V()}function j(l,s=!1){l in Z||(Z[l]=!!s,s&&!(l in U.places)?(U.places[l]={raised:!0,strength:_},V()):B())}function H(){U=C(),V()}function z(l){return X.push(l),()=>X.splice(X.indexOf(l),1)}function t(l){ee=l.filter(o),B()}let i=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,m$2=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,w=``;function f(l,s={},y=``){let T=Object.assign(c.createElement(l),s);return y&&(T.innerHTML=y),T}function M(l){let s=f(`div`,{className:`dc-comp`+(r(l.key).length?` dc-hit`:``)});s.dataset.component=l.key,s.appendChild(f(`b`,{textContent:l.name.toUpperCase()}));let y=f(`div`,{className:`dc-effects`});for(let T of l.effects){let ae=f(`button`,{type:`button`,textContent:ne(T)});ae.dataset.effect=T,ae.setAttribute(`aria-pressed`,String(re(l.key,T))),ae.addEventListener(`click`,()=>pe(l.key,T)),y.appendChild(ae)}return s.appendChild(y),s}function O(l$1){let s=U.places[l$1]||{raised:!1,strength:_},y=f(`div`,{className:`dc-comp`});y.dataset.place=l$1,y.appendChild(f(`b`,{textContent:`${l$1.toUpperCase()} \xB7 ${I(m(l({},s),{maxStrength:_}))}`}));let T=f(`div`,{className:`dc-effects`});for(let[ae,x,G]of[[`Raise`,!0,_],[`Drain`,!0,0],[`Lower`,!1,_]]){let ce=f(`button`,{type:`button`,textContent:ae});ce.dataset.shield=ae.toLowerCase(),ce.setAttribute(`aria-pressed`,String(!!s.raised===x&&s.strength===G)),ce.addEventListener(`click`,()=>S(l$1,x,G)),T.appendChild(ce)}return y.appendChild(T),y}function B(){if(!v)return;let l=JSON.stringify([U,ee,Object.keys(Z)]);if(l===w)return;w=l;let s=v.querySelector(`.dc-list`),y=W.filter(x=>ee.includes(x.key)),T=W.filter(x=>!ee.includes(x.key)),ae=[...new Set([...Object.keys(Z),...Object.keys(U.places)])];s.replaceChildren(...y.map(M),...T.length?[f(`h3`,{textContent:y.length?`OTHER COMPONENTS`:`COMPONENTS`}),...T.map(M)]:[],f(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...ae.map(O))}function D(){B(),c.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function d(){let l=c.getElementById(`menuMain`);if(!l||l.querySelector(`#openCritical`))return;c.head.appendChild(f(`style`,{textContent:i})),v=f(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),v.setAttribute(`aria-labelledby`,`criticalTitle`),v.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${m$2}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelector(`#criticalClear`).addEventListener(`click`,ve),v.querySelector(`#criticalReset`).addEventListener(`click`,()=>{U.places=C().places,V()}),v.addEventListener(`click`,T=>{T.target===v&&v.close()}),c.body.appendChild(v);let s=f(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,D);let y=l.querySelector(`.qs-menu`);y?y.after(s):l.prepend(s)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,d):d();let L={EFFECTS:a,COMPONENTS:W,PLACE_MAX:_,text:ne,component:o,critical:r,has:re,banner:de,lines:ue,set:ge,toggle:pe,clearCritical:ve,placeShield:g,placeShieldText:I,shielded:te,setPlaceShield:S,registerPlace:j,reset:H,onChange:z,page:t,open:D};return Ee.DemoCombat=L,L})();Ee.DemoCombat!==void 0&&(Ce=Ee.DemoCombat),$.script(`Shields/shields.js`,{src:`shields.js?v=20261109`});var Ve=(function(){"use strict";let{$:a,clamp:W,say:_,verticalSlider:E,fieldForm:Z,numberFormat:C,niceStep:X}=Ie,ee=.1,U=`http://www.w3.org/2000/svg`,A=[`Forward`,`Starboard`,`Aft`,`Port`],V=[`FWD`,`STBD`,`AFT`,`PORT`],R=40,ne={maxSeo:400,extension:20,hullLength:120,recoveryMs:1e3,recoveryValue:10,recover:!0,damageAmount:40,integrity:100,minimumIntegrity:20,extensionRetention:40,enemyFire:!0,enemyFireSeconds:4,enemyDrift:!0},o=l({},ne),r;function re(){Object.assign(o,ne),r={shields:!0,quadrants:A.map(e=>({name:e,allocation:25,drain:0})),ships:[de(0,30)],enemies:[],recoveryElapsed:0}}function de(e,n){let u=e*Math.PI/3,h=180+e*45;return{name:`Rescue ship `+(e+1),x:Math.cos(u)*h,y:Math.sin(u)*h,length:90+e*10,heading:n}}let ue=[[300,12],[75,9],[200,15],[130,11],[20,18],[250,8]];function ge(e){let[n,u]=ue[e];return{name:`Raider `+(e+1),bearing:n,range:u,drift:e%2?-1.5:1.5,fireIn:o.enemyFireSeconds*(.5+e*.17),firedAt:-1e9}}re();let pe=()=>Ce.critical(`shields`),ve=()=>pe().includes(`seo-halved`)?.5:1,g=null,I=null;function te(){return pe().includes(`quadrant-disabled`)?(g===null&&(g=I??2),g):g=null}let S=e=>r.quadrants.indexOf(e)===te(),j=()=>o.maxSeo*ve(),H=()=>j()*(1-(o.extension-20)/480*(1-o.extensionRetention/100)),z=()=>{let e=te();return e===null?1:Math.max(0,100-r.quadrants[e].allocation)/100},t=()=>H()*z(),i=()=>o.hullLength/2+o.extension,m$3=()=>r.shields&&o.integrity>0&&o.integrity>=o.minimumIntegrity,v=e=>S(e)?0:H()*e.allocation/100,w=e=>m$3()&&!S(e)?Math.max(0,v(e)-e.drain):0,f=()=>r.quadrants.reduce((e,n)=>e+w(n),0);function M(e){if(S(e))return`disabled`;if(!m$3())return`off`;let n=v(e)>0?w(e)/v(e):0;return w(e)<=0?`down`:n<.1?`bad`:n<.5?`warn`:`good`}let O={good:`#58aaff`,warn:`#f4ca59`,bad:`#ff5968`,down:`#ff5968`,off:`#5c7b97`,disabled:`#a24a58`},B=(e,n)=>Math.floor(((Math.atan2(e,-n)*180/Math.PI+360)%360+45)%360/90);function D(e){let n=(e.heading||0)*Math.PI/180,u=Math.cos(n),h=Math.sin(n);return[-40/2,R/2].flatMap(N=>[-e.length/2,e.length/2].map(K=>[e.x+N*u-K*h,e.y+N*h+K*u]))}let d=e=>B(Math.sin(e*Math.PI/180),-Math.cos(e*Math.PI/180)),L=1e9,l$2=()=>r.enemies.filter(e=>e.range<=L),s=()=>A.map((e,n)=>l$2().filter(u=>d(u.bearing)===n).length),y=e=>m$3()&&D(e).every(([n,u])=>Math.hypot(n,u)<=i()&&w(r.quadrants[B(n,u)])>0),T=e=>Math.ceil(Math.max(...D(e).map(([n,u])=>Math.hypot(n,u)))-o.hullLength/2);function ae(){return o.integrity<=0?`The shield generator is destroyed.`:o.integrity<o.minimumIntegrity?`Module integrity ${C(o.integrity)}% is below the ${C(o.minimumIntegrity)}% needed to raise shields.`:null}function x(){if(!r.shields){let e=ae();if(e)return _(e),se()}r.shields=!r.shields,_(r.shields?`Shields raised.`:`Shields lowered.`),se()}function G(){r.quadrants.forEach(e=>e.allocation=25),_(`Facings balanced at 25% each.`),se()}function ce(e,n){n=W(Number(n)||0,0,100);let u=r.quadrants.reduce((h,N,K)=>h+(K===e?0:N.allocation),0);r.quadrants.forEach((h,N)=>h.allocation=N===e?n:u?(100-n)*h.allocation/u:(100-n)/3),se()}let Me=[],xe=2500,ie=null,he=e=>!!ie&&ie.index===e&&$e.now()-ie.at<xe;function ht(e,{bearing:n=e*90,enemy:u=null}={}){let h=r.quadrants[e],N=o.damageAmount;if(!(N>0))return;let K=w(h)<=0;K||(h.drain+=N);let fe=$e.now();Me.push({index:e,bearing:n,at:fe,bypass:K,enemy:u}),I=e,ie={index:e,at:fe},u||_(S(h)?`${h.name} facing is disabled: the hit reached the hull.`:K?`${h.name} facing is down: the hit reached the hull.`:`${h.name} facing hit: ${C(N)} SEO drained.`),se()}function At(){r.ships.length>=6||(r.ships.push(de(r.ships.length,Math.floor(Math.random()*360))),se())}function Lt(){r.enemies.length>=6||(r.enemies.push(ge(r.enemies.length)),se())}function ut(e=ee){for(let h of r.enemies)o.enemyDrift&&(h.bearing=(h.bearing+h.drift*e+360)%360),o.enemyFire&&(h.fireIn-=e,!(h.fireIn>1e-6)&&(h.fireIn+=Math.max(.5,o.enemyFireSeconds),h.firedAt=$e.now(),ht(d(h.bearing),{bearing:h.bearing,enemy:h.name})));if(!o.recover||!m$3())return void(r.recoveryElapsed=0);r.recoveryElapsed+=e*1e3;let n=Math.max(100,o.recoveryMs);if(r.recoveryElapsed+1e-6<n)return;let u=Math.floor((r.recoveryElapsed+1e-6)/n);r.recoveryElapsed=Math.max(0,r.recoveryElapsed-u*n),r.quadrants.forEach(h=>h.drain=Math.max(0,h.drain-Math.max(0,o.recoveryValue)*u))}let gt=E(a(`extensionSlider`),{min:20,max:500,step:1,keyStep:5,value:o.extension,format:e=>e+` metres`,onInput:e=>{o.extension=e,se()}});gt.setTicks([20,100,200,300,400,500].map(e=>({value:e,label:e+` m`})));let It=A.map((e,n)=>{let u=c.createElement(`div`);u.className=`facing-control`,u.innerHTML=`<small><i></i>${V[n]}</small><b>25%</b><div class="vslider range-slider facing-slider" aria-label="${e} allocation"></div>`,a(`facingSliders`).append(u);let h=E(u.querySelector(`.vslider`),{min:0,max:100,step:0,keyStep:1,value:25,format:N=>N.toFixed(1)+` percent`,onInput:N=>ce(n,N)});return h.setTicks([0,25,50,75,100].map(N=>({value:N}))),{column:u,slider:h}});a(`facingRows`).replaceChildren(...A.map(e=>{let n=c.createElement(`tr`);return n.innerHTML=`<th><i></i>${e.toUpperCase()}<em class="threat"></em></th><td></td><td></td><td></td>`,n}));let oe=(e,n,u)=>{let h=c.createElementNS(U,e);for(let[N,K]of Object.entries(n))h.setAttribute(N,K);return u?.append(h),h},ft=()=>{let e=Math.max(0,...r.ships.flatMap(n=>D(n).map(([u,h])=>Math.hypot(u,h))));return W(Math.max(i()*1.3,e*1.12,160),160,640)},Fe=ft(),Dt=()=>370/Fe,ye=474,Pe=428,k=e=>e.toFixed(1);function He(e,n,u){let h=me=>[e*Math.cos(me*Math.PI/180),e*Math.sin(me*Math.PI/180)],[N,K]=h(n),[fe,Te]=h(u);return`M${k(N)} ${k(K)} A${k(e)} ${k(e)} 0 0 1 ${k(fe)} ${k(Te)}`}let Xe=a(`compass`);oe(`circle`,{r:ye,class:`c-ring`},Xe);for(let e=0;e<360;e+=10){let n=(e-90)*Math.PI/180,u=e%30===0,h=ye-(u?16:8);oe(`line`,{x1:k(Math.cos(n)*h),y1:k(Math.sin(n)*h),x2:k(Math.cos(n)*ye),y2:k(Math.sin(n)*ye),class:`c-tick`+(u?` major`:``)},Xe),u&&(oe(`text`,{x:k(Math.cos(n)*(ye-34)),y:k(Math.sin(n)*(ye-34)+5),class:`c-num`,"text-anchor":`middle`},Xe).textContent=String(e).padStart(3,`0`))}let je=(e,n)=>[Math.sin(e*Math.PI/180)*n,-Math.cos(e*Math.PI/180)*n];function Ot(e){let n=Dt(),u=i()*n,h=a(`grid`);h.replaceChildren();let N=X(Fe/3);for(let p=N;p*n<=Pe-10;p+=N)oe(`circle`,{r:k(p*n),class:`g-ring`},h),oe(`text`,{x:k(p*n*.71+6),y:k(-p*n*.71-6),class:`g-ring-label`},h).textContent=C(p)+` M`;oe(`path`,{d:`M-${ye-40} 0H${ye-40}M0 -${ye-40}V${ye-40}`,class:`g-axis`},h);let K=k((ye-40)/Math.SQRT2);oe(`path`,{d:`M-${K} -${K}L${K} ${K}M-${K} ${K}L${K} -${K}`,class:`g-boundary`},h);let fe=a(`facings`),Te=s();if(fe.replaceChildren(),m$3()?r.quadrants.forEach((p,F)=>{let P=F*90-135,b=P+90,Y=M(p),Q=O[Y],le=Me.some(be=>be.index===F&&!be.bypass&&e-be.at<450),J=oe(`g`,{class:`facing `+Y+(le?` flash`:``),"data-facing":p.name},fe);Y!==`down`&&Y!==`disabled`&&oe(`path`,{d:`M0 0 L${He(u,P,b).slice(1)} Z`,fill:Q,class:`f-wedge`},J),oe(`path`,{d:He(u,P+1.5,b-1.5),stroke:Q,class:`f-arc`+(Y===`down`?` down`:Y===`disabled`?` down disabled`:``)},J),Te[F]&&oe(`path`,{d:He(u+11,P+3,b-3),class:`f-threat`},J)}):oe(`circle`,{r:k(u),class:`f-offline`},fe),ie&&e-ie.at<xe){let p=ie.index*90-135;oe(`path`,{d:He(u+22,p+4,p+86),class:`f-lasthit`,"data-last-hit":A[ie.index],opacity:Math.floor((e-ie.at)/250)%2?.3:1},fe)}let me=a(`ships`);me.replaceChildren();let q=p=>{let F=p.map(([b])=>b),P=p.map(([,b])=>b);return{x:Math.min(...F)-4,y:Math.min(...P)-4,w:Math.max(...F)-Math.min(...F)+8,h:Math.max(...P)-Math.min(...P)+8}},we=[{x:-20*n,y:-(o.hullLength/2)*n,w:R*n,h:o.hullLength*n}],ze=r.ships.map(p=>{let F=y(p),P=p.x*n,b=p.y*n,Y=p.length*1.04*n,Q=R*n,le=p.length*n,J=oe(`g`,{class:`ship `+(F?`safe`:`exposed`),"data-ship":p.name},me);oe(`image`,{href:`../Helm/assets/terran-escort-top.png`,x:k(P-Y/2),y:k(b-Y/2),width:k(Y),height:k(Y),transform:`rotate(${90+p.heading} ${k(P)} ${k(b)})`,filter:`url(#tintBlue)`},J),oe(`rect`,{x:k(P-Q/2-4),y:k(b-le/2-4),width:k(Q+8),height:k(le+8),rx:4,class:`s-box`,transform:`rotate(${p.heading} ${k(P)} ${k(b)})`},J);let be=q(D(p).map(([Se,Oe])=>[Se*n,Oe*n]));return we.push(be),{ship:p,safe:F,group:J,box:be}});a(`ownShip`).setAttribute(`transform`,`scale(${n.toFixed(4)})`);let Ae=[],Le=(p,F)=>p.x<F.x+F.w&&F.x<p.x+p.w&&p.y<F.y+F.h&&F.y<p.y+p.h,De=p=>[[p.x,p.y],[p.x+p.w,p.y],[p.x,p.y+p.h],[p.x+p.w,p.y+p.h]].every(([F,P])=>Math.hypot(F,P)<=Pe);function Et(p,F,P,b,Y){let Q=Math.max(...b.map(([J,,be])=>Nt(J,be)))+8,le=b[0][1]+Y*(b.length-1)+b[b.length-1][1]*.35+4;return{x:P===`middle`?p-Q/2:P===`end`?p-Q:p,y:F-b[0][1]-2,w:Q,h:le}}function nt(p,F,P){let b=([le,J,be])=>{let Se=Et(le,J,be,F,P);return(De(Se)?0:1e3)+Ae.filter(Oe=>Le(Se,Oe)).length*100+we.filter(Oe=>Le(Se,Oe)).length},Y=p[0],Q=Infinity;for(let le of p){let J=b(le);if(J<Q&&([Y,Q]=[le,J]),!J)break}return Ae.push(Et(Y[0],Y[1],Y[2],F,P)),Y}function at(p,[F,P,b],Y,Q,le={}){Y.forEach(([J,,be],Se)=>oe(`text`,l({x:k(F),y:k(P+Se*Q),class:be,"text-anchor":b},Se?le:{}),p).textContent=J)}let Ct=a(`labels`);Ct.replaceChildren(),r.quadrants.forEach((p,F)=>{let P=M(p),b=P===`disabled`?`DISABLED`:P===`off`?`OFFLINE`:P===`down`?`DOWN`:`${k(w(p))} / ${k(v(p))}`,Y=[[p.name.toUpperCase(),16,`l-name`],[b,19,`l-value`]],Q=J=>[[0,-J-13,`middle`],[J,0,`start`],[0,J+16,`middle`],[-J,0,`end`]][F],le=[];for(let J=u+28;J<=Pe;J+=10)le.push(Q(J));le.push(Q(Math.min(u,Pe)-(F%2?150:60))),at(Ct,nt(le,Y,24),Y,24,{fill:O[P],"data-facing":p.name})});for(let{ship:p,safe:F,group:P,box:b}of ze){let Y=[[p.name,16,`s-name`],[`${C(Math.round(Math.hypot(p.x,p.y)))} M \xB7 ${F?`PROTECTED`:`EXPOSED`}`,13,`s-detail`]],Q=b.y+b.h/2;at(P,nt([[b.x+b.w+10,Q-2,`start`],[b.x-10,Q-2,`end`],[b.x+b.w/2,b.y-26,`middle`],[b.x+b.w/2,b.y+b.h+18,`middle`],[b.x+b.w+10,b.y+4,`start`],[b.x-10,b.y+b.h,`end`],[b.x+b.w+10,b.y+b.h+18,`start`],[b.x-10,b.y-26,`end`],[b.x+b.w/2,b.y-60,`middle`],[b.x+b.w/2,b.y+b.h+52,`middle`],[b.x+b.w+50,Q-2,`start`],[b.x-50,Q-2,`end`]],Y,20),Y,20)}let Mt=a(`enemies`);Mt.replaceChildren();for(let p of l$2()){let[F,P]=je(p.bearing,ye),b=e-p.firedAt<400,Y=oe(`g`,{class:`enemy`+(b?` firing`:``),"data-enemy":p.name},Mt);oe(`circle`,{cx:k(F),cy:k(P),r:b?13:9,class:`e-dot`},Y);let Q=[[p.name.toUpperCase(),14,`e-name`],[`${C(p.range)} KM \xB7 ${String(Math.round(p.bearing)%360).padStart(3,`0`)}\xB0`,12,`e-detail`]],le=Math.sin(p.bearing*Math.PI/180),J=le>.35?`end`:le<-.35?`start`:`middle`;at(Y,nt([380,355,330,305].map(Se=>{let[Oe,qt]=je(p.bearing,Se);return[Oe,qt+(Math.cos(p.bearing*Math.PI/180)<-.35?12:0),J]}),Q,17),Q,17)}let rt=a(`hits`);for(rt.replaceChildren();Me.length&&e-Me[0].at>900;)Me.shift();let it=0;for(let p of Me){let F=(e-p.at)/900,[P,b]=je(p.bearing,p.bypass?0:u);if(p.bypass&&(it=Math.max(it,1-F)),p.enemy&&F<.5){let[Y,Q]=je(p.bearing,ye);oe(`line`,{x1:k(Y),y1:k(Q),x2:k(P),y2:k(b),class:`shot-trace`,opacity:(1-F*2).toFixed(2)},rt)}oe(`circle`,{cx:k(P),cy:k(b),r:k(8+F*46),class:`hit-ripple`+(p.bypass?` bypass`:``),opacity:(1-F).toFixed(2)},rt)}a(`hullHit`).setAttribute(`opacity`,(it*.8).toFixed(2))}let Je=new Map,Qe=oe(`text`,{class:`ruler`,"aria-hidden":`true`,x:0,y:-2e3},a(`envelope`));function Nt(e,n){let u=n+`|`+e;if(!Je.has(u)){Qe.setAttribute(`class`,n),Qe.textContent=e;let h=Qe.getComputedTextLength();if(!h)return e.length*11;Je.set(u,h)}return Je.get(u)}let bt=$e.now();function vt(e){let n=Math.min(.1,(e-bt)/1e3);bt=e,Fe+=(ft()-Fe)*Math.min(1,n*6),Ot(e),dt(vt)}let yt=e=>k(e)+` SEO`;function Rt(){return o.integrity<=0?[`DESTROYED`,`bad`]:r.shields?m$3()?r.quadrants.some(e=>w(e)<=0&&!S(e))?[`FACING DOWN`,`bad`]:r.quadrants.some(S)?[`FACING DISABLED`,`bad`]:[`SHIELDS UP`,``]:[`OFFLINE`,`bad`]:[`SHIELDS DOWN`,`warn`]}function $t(){if(o.integrity<=0)return[`Shield generator destroyed. The ship has no shields.`,`bad`];if(o.integrity<o.minimumIntegrity)return[`Module integrity ${C(o.integrity)}% is below the ${C(o.minimumIntegrity)}% minimum. Shields cannot hold.`,`bad`];let e=s(),n=r.enemies.length;if(!r.shields)return n?[`Shields down with ${n} enem${n===1?`y`:`ies`} in range. Raise shields.`,`bad`]:[`Shields down. Raise shields to protect the ship.`,`warn`];let u=r.quadrants.filter(q=>w(q)<=0&&!S(q));if(u.length)return[`${u.map(q=>q.name).join(`, `)} facing down. Hits there reach the hull.`,`bad`];let h=r.quadrants.find(S);if(h)return[`${h.name} facing disabled by critical damage: hits there reach the hull`+(h.allocation>.05?`. Move its ${h.allocation.toFixed(0)}% to the other facings.`:` until the generator is fully repaired.`),`bad`];if(n){let q=e.indexOf(Math.max(...e)),we=A[q],ze=r.quadrants[q].allocation;if(r.quadrants.some((Le,De)=>e[De]<e[q]&&Le.allocation>=ze-.05))return[`Enemy fire on the ${we} facing (${e[q]} contact${e[q]===1?``:`s`}). Move allocation to ${we}.`,`warn`]}let N=r.quadrants.filter(q=>M(q)===`bad`),K=r.quadrants.filter(q=>M(q)===`warn`),fe=o.recover&&o.recoveryValue>0?` Recovering ${C(o.recoveryValue)} SEO every ${C(o.recoveryMs/1e3)} s.`:` Recovery is off.`;if(N.length)return[`${N.map(q=>q.name).join(`, `)} facing below 10%.`+fe,`bad`];if(K.length)return[`${K.map(q=>q.name).join(`, `)} facing below 50%.`+fe,`warn`];let Te=r.ships.filter(q=>!y(q));if(Te.length){let q=T(Te[0]);return[`${Te[0].name} is not fully protected. `+(q<=500?`Extend shields to ${q} m.`:`It is beyond the 500 m reach.`),`warn`]}let me=n?` \xB7 ${A[e.indexOf(Math.max(...e))]} reinforced against ${n} enem${n===1?`y`:`ies`}`:``;return[(r.ships.length?`Shields up \xB7 all facings holding \xB7 ${r.ships.length} nearby ship${r.ships.length===1?``:`s`} protected`:`Shields up · all facings holding`)+me+`.`,`good`]}function se(){let e=m$3(),[n,u]=Rt();a(`state`).textContent=n,a(`stateBox`).dataset.level=u,a(`emitterState`).textContent=o.integrity<=0?`DESTROYED`:r.shields?e?`ONLINE`:`OFFLINE`:`STANDBY`,a(`emitterState`).dataset.level=o.integrity<=0||r.shields&&!e?`bad`:r.shields?``:`warn`,a(`maxSeo`).textContent=C(j()),a(`availableSeo`).textContent=k(t()),gt.set(o.extension),a(`extensionValue`).textContent=o.extension+` m`,a(`radiusNote`).textContent=`radius ${C(i())} m`,a(`radiusReading`).textContent=C(i())+` m`,a(`totalReading`).textContent=yt(f()),a(`integrityReading`).textContent=C(o.integrity)+`%`,a(`integrityReading`).className=o.integrity<o.minimumIntegrity?`bad`:o.integrity<50?`warn`:``;let h=r.quadrants.reduce((me,q)=>me+q.allocation,0),N=s();a(`allocationNote`).textContent=`ALLOCATED ${Math.round(h)}%`,r.quadrants.forEach((me,q)=>{let{column:we,slider:ze}=It[q],Ae=M(me);ze.set(me.allocation),we.dataset.level=Ae,we.querySelector(`b`).textContent=k(me.allocation)+`%`;let Le=a(`facingRows`).children[q],De=Le.querySelectorAll(`td`);Le.dataset.level=Ae,De[0].textContent=k(v(me)),De[1].textContent=k(me.drain),De[2].textContent=Ae===`disabled`?`DISABLED`:Ae===`off`?`—`:k(w(me)),Le.dataset.lastHit=String(he(q)),we.dataset.lastHit=String(he(q)),we.title=Ae===`disabled`?`${me.name} facing disabled (critical damage): its allocation holds nothing.`:``,Le.querySelector(`.threat`).textContent=N[q]?`◆ `+N[q]:``,we.dataset.threat=String(N[q]||0)}),Ft(),a(`recoveryNote`).textContent=o.recover?`Recovery: ${C(o.recoveryValue)} SEO per facing every ${C(o.recoveryMs/1e3)} s while the shields hold.`:`Recovery is off.`;let K=!r.shields&&ae();a(`toggleLabel`).textContent=r.shields?`LOWER SHIELDS`:`RAISE SHIELDS`,a(`shieldToggle`).classList.toggle(`blocked`,!!K),a(`shieldToggle`).setAttribute(`aria-disabled`,String(!!K)),a(`shieldToggle`).dataset.state=r.shields?`up`:`down`,a(`coverageBtn`).dataset.alert=String(r.ships.some(me=>!y(me)));let[fe,Te]=$t();a(`advisory`).textContent=fe,a(`advisory`).dataset.level=Te,a(`coverageDialog`).open&&zt(),a(`diagnosticsDialog`).open&&Bt(),a(`menuDialog`).open&&wt()}let xt=null;function Ft(){let e=pe(),n=te();a(`seoHalved`).hidden=!e.includes(`seo-halved`);let u=e.length?`Shield generator: ${e.map(K=>Ce.text(K)+(K===`quadrant-disabled`&&n!==null?` (${A[n]})`:``)).join(`; `)}`:``;if(u===xt)return;xt=u;let h=a(`criticalBanner`);h.hidden=!u;let N=c.createElement(`div`);N.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${u}`),h.replaceChildren(...u?[N]:[])}function zt(){let e=r.ships.filter(y).length;a(`coverageCount`).textContent=r.ships.length?`${e} OF ${r.ships.length} PROTECTED`:``,a(`coverageList`).replaceChildren(...r.ships.length?r.ships.map(n=>{let u=y(n),h=T(n),N=c.createElement(`div`);return N.className=`coverage-row `+(u?`safe`:`exposed`),N.dataset.ship=n.name,N.innerHTML=`<b></b><small></small><em></em>`,N.querySelector(`b`).textContent=n.name,N.querySelector(`small`).textContent=`${C(Math.round(Math.hypot(n.x,n.y)))} m away \xB7 ${n.length} m hull \xB7 heading ${String(n.heading).padStart(3,`0`)}\xB0 \xB7 ${A[B(n.x,n.y)]} facing`,N.querySelector(`em`).textContent=u?`PROTECTED`:m$3()?h>o.extension?h<=500?`EXTEND TO ${h} M`:`BEYOND REACH`:`FACING DOWN`:`SHIELDS NOT HOLDING`,N}):[Object.assign(c.createElement(`p`),{className:`mnote`,textContent:`No ships nearby.`})])}function Bt(){let e=[[`Max SEO`,C(j())+(ve()<1?` (halved from ${C(o.maxSeo)}: critical damage)`:``)],[`Critical damage`,pe().length?pe().map(Ce.text).join(`; `):`None`],[`Available SEO`,k(t())],[`Shield extension`,o.extension+` m`],[`Envelope radius`,C(i())+` m`],[`Hull`,`${o.hullLength} \xD7 ${R} m`],[`SEO kept at 500 m`,C(o.extensionRetention)+`%`],[`Shields raised`,r.shields?`Yes`:`No`],[`Shields holding`,m$3()?`Yes`:`No`],[`Module integrity`,C(o.integrity)+`%`],[`Minimum integrity`,C(o.minimumIntegrity)+`%`],[`Recovery`,o.recover?`${C(o.recoveryValue)} SEO every ${C(o.recoveryMs)} ms`:`Off`],[`Total remaining`,yt(f())],...r.quadrants.map(n=>[n.name,S(n)?`${k(n.allocation)}% \xB7 DISABLED (critical damage)`:`${k(n.allocation)}% \xB7 ${k(v(n))} SEO \xB7 drain ${k(n.drain)} \xB7 left ${k(w(n))}`]),[`Nearby ships`,r.ships.length?`${r.ships.filter(y).length} of ${r.ships.length} protected`:`None`],[`Enemies`,r.enemies.length?r.enemies.map(n=>`${n.name} ${String(Math.round(n.bearing)%360).padStart(3,`0`)}\xB0`).join(` · `):`None`],[`Enemy fire`,o.enemyFire?`Every ${C(o.enemyFireSeconds)} s at hit strength ${C(o.damageAmount)}`:`Off`]];a(`diagnostics`).replaceChildren(...e.map(([n,u])=>{let h=c.createElement(`div`);return h.append(Object.assign(c.createElement(`dt`),{textContent:n.toUpperCase()}),Object.assign(c.createElement(`dd`),{textContent:u})),h}))}for(let e of[`coverageDialog`,`diagnosticsDialog`])a(e).addEventListener(`opened`,se);let Ze=(e,n,u)=>({title:e,unit:`%`,value:o[n],decimals:0,format:h=>C(h)+`%`,validate:h=>h<u||h>100?`Enter ${u} to 100%.`:null}),_e=Z(a(`menuDialog`),{damageAmount:{title:`HIT STRENGTH`,unit:`SEO`,value:o.damageAmount,decimals:1,format:e=>C(e)+` SEO`,validate:e=>e<=0?`Enter a strength above zero.`:null},recoveryMs:{title:`RECOVERY INTERVAL`,unit:`ms`,value:o.recoveryMs,decimals:0,format:e=>C(e)+` ms`,validate:e=>e<100?`Enter at least 100 ms.`:null},recoveryValue:{title:`RECOVERY PER FACING`,unit:`SEO`,value:o.recoveryValue,decimals:1,format:e=>C(e)+` SEO`,validate:e=>e<0?`Recovery cannot be negative.`:null},maxSeo:{title:`MAX SEO`,unit:`SEO`,value:o.maxSeo,decimals:0,format:C,validate:e=>e<0?`Output cannot be negative.`:null},extensionRetention:Ze(`SEO KEPT AT 500 M`,`extensionRetention`,0),integrity:Ze(`MODULE INTEGRITY`,`integrity`,0),minimumIntegrity:Ze(`MINIMUM INTEGRITY`,`minimumIntegrity`,1),enemyFireSeconds:{title:`ENEMY FIRE INTERVAL`,unit:`s`,value:o.enemyFireSeconds,decimals:1,format:e=>C(e)+` s`,validate:e=>e<.5?`Enter at least 0.5 seconds.`:null}},{onChange(e,n){o[e]=n,se()}});function et(){for(let e of Object.keys(_e.values))_e.values[e]=o[e];_e.paint()}function wt(){a(`recover`).checked=o.recover,a(`enemyFire`).checked=o.enemyFire,a(`enemyDrift`).checked=o.enemyDrift,a(`addEnemy`).disabled=r.enemies.length>=6,a(`clearEnemies`).disabled=!r.enemies.length,a(`addShip`).disabled=r.ships.length>=6,a(`clearShips`).disabled=!r.ships.length}function tt(e){a(`menuMain`).hidden=e!==`main`,a(`demoControls`).hidden=e!==`demo`,a(`menuBack`).hidden=e===`main`,a(`menuTitle`).textContent=e===`main`?`MENU`:`DEMO CONTROLS`}a(`menuBtn`).onclick=()=>{tt(`main`),Ie.openDialog(`menuDialog`)},a(`openDemoControls`).onclick=()=>{et(),tt(`demo`),wt()},a(`menuBack`).onclick=()=>tt(`main`),c.querySelectorAll(`[data-hit]`).forEach(e=>e.onclick=()=>ht(+e.dataset.hit)),a(`recover`).onchange=()=>{o.recover=a(`recover`).checked,se()},a(`addShip`).onclick=At,a(`addEnemy`).onclick=Lt,a(`clearEnemies`).onclick=()=>{r.enemies=[],se()},a(`enemyFire`).onchange=()=>{o.enemyFire=a(`enemyFire`).checked,se()},a(`enemyDrift`).onchange=()=>{o.enemyDrift=a(`enemyDrift`).checked,se()},a(`clearShips`).onclick=()=>{r.ships=[],se()},a(`resetDemo`).onclick=()=>{re(),I=ie=null,et(),a(`menuDialog`).close(),_(`Demo reset. Shields up, facings balanced, no drain, one rescue ship and no enemies.`),se()},Ie.wireDialogs(),a(`shieldToggle`).onclick=x,a(`balance`).onclick=G,Ce.page([`shields`]),Ce.onChange(se),se();let St=Ge(kt,ee*1e3);function kt(){ut(),se()}return dt(vt),Ie.startClock(),Ie.guardTouch(),{state:()=>m(l({},r),{quadrants:r.quadrants.map(e=>m(l({},e),{seo:v(e),remaining:w(e),level:M(e)})),ships:r.ships.map(e=>m(l({},e),{covered:y(e),extensionNeeded:T(e)})),enemies:r.enemies.map(e=>m(l({},e),{facing:A[d(e.bearing)]})),threats:s(),settings:l({},o),effectiveSeo:t(),radius:i(),functioning:m$3(),view:Fe,critical:pe(),disabled:te(),maxSeo:j(),lastHit:ie&&$e.now()-ie.at<xe?A[ie.index]:null}),step:e=>{for(let n=0;n<e-1e-9;n+=ee)ut(ee);se()},pause:e=>{Tt(St),e||(St=Ge(kt,ee*1e3))},configure:e=>{Object.assign(o,e),et(),se()}}})();$.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ke=(function(){"use strict";let a=`xmps-demo-habitability`;function W(){try{let A=JSON.parse(Be.getItem(a)||`null`);return A&&typeof A.habitable==`boolean`?A:{habitable:!0}}catch{return{habitable:!0}}}function _(A,V=``){let R=W();if(!(R.habitable===A&&(A||R.cause===V))){try{Be.setItem(a,JSON.stringify({habitable:A,cause:V,at:ct.now()}))}catch{}X()}}let E=null,Z=null;function C(){let A=c.createElement(`style`);A.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(A),E=c.createElement(`div`),E.className=`non-habitable`,E.id=`nonHabitable`,E.setAttribute(`role`,`alertdialog`),E.setAttribute(`aria-modal`,`true`),E.setAttribute(`aria-labelledby`,`nonHabitableTitle`),E.hidden=!0,E.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(E)}function X(){if(!E)return;let A=W();if(E.hidden=A.habitable,E.querySelector(`#nonHabitableCause`).textContent=A.cause?A.cause.toUpperCase():``,E.querySelectorAll(`button, a`).forEach(V=>V.remove()),Z){let V=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});V.onclick=Z,E.append(V)}else E.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));A.habitable||c.querySelectorAll(`dialog[open]`).forEach(V=>V.close())}let ee=!1;function U({onRestart:A}={}){Z=A||Z,E||C(),ee||(ee=!0,Re(`storage`,V=>{(V.key===a||V.key===null)&&X()})),X()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?U():Re(`DOMContentLoaded`,()=>U())),{KEY:a,read:W,report:_,watch:U}})();return{ConsoleUI:[()=>Ie,a=>{Ie=a}],QuickSwitch:[()=>We,a=>{We=a}],FullscreenMenu:[()=>Ue,a=>{Ue=a}],AppShell:[()=>Ye,a=>{Ye=a}],DemoCombat:[()=>Ce,a=>{Ce=a}],ShieldControl:[()=>Ve,a=>{Ve=a}],Habitability:[()=>Ke,a=>{Ke=a}]}}export{on as background,dn as css,an as folder,cn as markup,ln as rootAttributes,pn as run,mn as scripts,rn as slug,sn as webgl};