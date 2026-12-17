import{n as m,t as l}from"./main-6MZKFHXQ.js";var ln=`WarpField`;var dn=`warpfield`;var cn=!1;var pn=!1;var mn={class:`warpfield`};var un=`/* Shared/console.css */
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

/* WarpField/styles.css */
/* Warp Field Control. The shared console look is in ../Shared/console.css; this adds the field map, the field and
   drive panels and the dialogs only this console has. The console is used in landscape. */
:root { --left-w: 17rem; --right-w: 19rem; --advisory-h: 2.6rem; }

.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.ship-state { white-space: nowrap; }
.warp-state[data-level="off"] { color: var(--muted); }
.warp-state[data-level="ok"] { color: #9fd0ff; text-shadow: 0 0 0.5rem var(--blue-hi); }
.warp-state[data-level="warn"] { color: var(--amber); }
.warp-state[data-level="bad"] { color: var(--red); }

.mps-console.warpfield {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 Field map \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#field {
  position: fixed; z-index: 1;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); top: calc(calc(var(--top-h) + 0.5rem) + var(--mps-safe-top, 0px));
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(calc(100 * var(--mps-vh, 1dvh)) - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
  stroke: none; /* the console's default SVG stroke is for icons */
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#field text { font-variant-numeric: tabular-nums; paint-order: stroke; stroke: rgba(2, 8, 18, 0.85); stroke-width: 4px; stroke-linejoin: round; }
.ruler { visibility: hidden; }
.g-ring { fill: none; stroke: rgba(79, 214, 255, 0.13); stroke-width: 1.5; stroke-dasharray: 6 8; }
.g-label { fill: var(--dim); font-size: 14px; letter-spacing: 1.2px; }
.g-axis { stroke: rgba(79, 214, 255, 0.12); stroke-width: 1.5; }
.r-max { fill: none; stroke: rgba(255, 182, 72, 0.7); stroke-width: 2; stroke-dasharray: 2 7; stroke-linecap: round; }
.r-normal { fill: none; stroke: rgba(79, 214, 255, 0.75); stroke-width: 1.5; stroke-dasharray: 8 6; }
.r-fit { fill: none; stroke: rgba(79, 224, 141, 0.55); stroke-width: 1.5; stroke-dasharray: 3 5; }
.r-bubble { fill: url(#bubble); }
.r-edge { fill: none; stroke: #8fe9ff; stroke-width: 4; stroke-dasharray: 26 10 6 10; filter: drop-shadow(0 0 6px #4fd6ff); }
.at-warp .r-edge { stroke: #c8f3ff; stroke-width: 5; filter: drop-shadow(0 0 10px #4fd6ff); }
.streak { stroke: rgba(170, 220, 255, 0.55); stroke-width: 2; stroke-linecap: round; }
.l-max { fill: #ffcf87; font-size: 14px; font-weight: 600; letter-spacing: 1.6px; }
.l-field { fill: #bff1ff; font-size: 14px; font-weight: 600; letter-spacing: 1.6px; }
.l-normal { fill: var(--cyan); font-size: 13px; letter-spacing: 1.4px; }
.s-hull { fill: none; stroke-width: 1.5; }
.ship.in .s-hull { stroke: rgba(79, 224, 141, 0.85); }
.ship.cut .s-hull { stroke: #ff9a4f; stroke-dasharray: 5 4; }
.ship.out .s-hull { stroke: rgba(150, 170, 190, 0.5); stroke-dasharray: 3 5; }
.s-name { fill: var(--text); font-size: 15px; font-weight: 600; }
.s-detail { font-size: 12px; letter-spacing: 1.1px; }
.ship.in .s-detail { fill: var(--green); }
.ship.cut .s-detail { fill: #ffab6b; }
.ship.out .s-detail { fill: var(--muted); }

/* What the field needs, under the map */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(calc(var(--pad) * 2 + var(--left-w)) + var(--mps-safe-left, 0px)); right: calc(calc(var(--pad) * 2 + var(--right-w)) + var(--mps-safe-right, 0px));
  bottom: calc(calc(var(--dock-h) + 0.5rem) + var(--mps-safe-bottom, 0px)); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--cyan);
}
.advisory[data-level="ok"] { color: #9fd0ff; }
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.25); }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.controls { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.9rem 1rem 1rem; }
.thead { flex: none; }
.thead h2 { white-space: nowrap; font-size: 0.85rem; }
.thead small { font-size: 0.6rem; letter-spacing: 0.12em; white-space: nowrap; color: var(--cyan); }
.thead small[data-level="ok"] { color: #9fd0ff; }
.controls .rows { flex: none; }
.rows dd.warn { color: var(--amber); }
.pair { flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.pair div { display: grid; gap: 0.1rem; }
.pair small { font-size: 0.6rem; }
.pair b { font-size: 1.45rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control { flex: 1; min-height: 0; display: grid; grid-template-rows: auto auto 1fr; justify-items: start; gap: 0.15rem; }
.control small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.control b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control em { font-style: normal; font-size: 0.7rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.control em.bad { color: #ff8f9b; }
.control .vslider { width: 100%; height: 100%; min-height: 8rem; }
/* The green mark on the extension slider: the field that fits round the ships near us. */
.vs-target { position: absolute; left: 0; width: 2.2rem; height: 2px; margin-bottom: -1px; pointer-events: none; }
.vs-target::before { content: ''; position: absolute; left: -0.1rem; right: 0; top: 0; height: 2px; background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.vs-target::after { content: ''; position: absolute; right: -0.55rem; top: calc(1px - 0.35rem); border: 0.35rem solid transparent; border-right-color: var(--green); }

/* Drive: the Warp Limit gauge beside the core load bar */
.limit { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr; justify-items: start; gap: 0.15rem; }
.limit small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.limit b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.limit b.bad, .limit em.bad { color: #ff8f9b; }
.limit em { font-style: normal; font-size: 0.68rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.limit-bar { position: relative; width: 2.4rem; height: 100%; min-height: 6rem; margin-left: 2.3rem; border: 1px solid var(--edge); border-radius: 0.6rem; background: linear-gradient(180deg, rgba(10, 35, 66, 0.75), rgba(3, 12, 24, 0.85)); }
.limit-bar i { position: absolute; left: 0; right: 0; }
.limit-bar .avail { bottom: 0; border-radius: 0 0 0.55rem 0.55rem; background: linear-gradient(0deg, var(--blue), var(--cyan)); box-shadow: 0 0 0.6rem var(--cyan); }
.limit-bar .avail.bad { background: linear-gradient(0deg, #7a1f2a, #ff5968); box-shadow: 0 0 0.6rem #ff5968; }
.limit-bar .lost { top: 0; border-radius: 0.55rem 0.55rem 0 0; background: repeating-linear-gradient(135deg, rgba(255, 182, 72, 0.55) 0 0.35rem, rgba(120, 70, 10, 0.4) 0.35rem 0.7rem); }
.limit-scale { position: absolute; left: calc(100% + 0.5rem); top: 0; bottom: 0; width: 2rem; pointer-events: none; }
.limit-scale span { position: absolute; left: 0; transform: translateY(50%); font-size: 0.7rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.limit-scale span::before { content: ''; position: absolute; left: -0.5rem; top: 50%; width: 0.35rem; height: 1px; background: rgba(190, 220, 245, 0.6); }
.helm-mark { position: absolute; left: -0.45rem; right: -0.45rem; height: 2px; margin-bottom: -1px; background: #fff; box-shadow: 0 0 0.5rem #fff; pointer-events: none; }
.helm-mark em { position: absolute; right: calc(100% + 0.25rem); top: 50%; transform: translateY(-50%); font-style: normal; font-size: 0.5rem; letter-spacing: 0.1em; color: #fff; }
.drive-row { flex: 1; min-height: 12rem; display: grid; grid-template-columns: 1fr 6.2rem; gap: 0.6rem; }
.core { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr auto; justify-items: center; gap: 0.15rem; text-align: center; }
.core small { font-size: 0.62rem; letter-spacing: 0.12em; }
.core b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.core em { font-style: normal; font-size: 0.62rem; color: var(--muted); margin-bottom: 0.4rem; }
.core-bar { position: relative; width: 2.4rem; height: 100%; min-height: 6rem; border: 1px solid var(--edge); border-radius: 0.6rem; background: linear-gradient(180deg, rgba(10, 35, 66, 0.75), rgba(3, 12, 24, 0.85)); overflow: hidden; }
.core-bar i { position: absolute; left: 0; right: 0; height: 0; }
.core-bar .base { bottom: 0; background: linear-gradient(0deg, var(--blue), var(--cyan)); box-shadow: 0 0 0.6rem var(--cyan); }
.core-bar .stretch { bottom: var(--base, 0); background: repeating-linear-gradient(135deg, #ffb648 0 0.35rem, #d98a20 0.35rem 0.7rem); }
.core-bar .supply { position: absolute; left: -2px; right: -2px; height: 2px; background: var(--red); box-shadow: 0 0 0.4rem var(--red); }
.core-key { display: flex; gap: 0.5rem; font-size: 0.5rem; letter-spacing: 0.08em; color: var(--muted); }
.core-key span::before { content: ''; display: inline-block; width: 0.5rem; height: 0.5rem; margin-right: 0.2rem; border-radius: 0.1rem; vertical-align: -0.05rem; }
.core-key .base::before { background: var(--cyan); }
.core-key .stretch::before { background: #ffb648; }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button.blocked { opacity: 0.4; cursor: not-allowed; }
.dock button.blocked:hover .ring { border-color: var(--edge); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
#shipsBtn[data-alert="true"] { color: var(--amber); }
#shipsBtn[data-alert="true"] .ring { border-color: var(--amber); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.mhead small { font-size: 0.65rem; color: var(--cyan); }
.ship-list { display: grid; gap: 0.45rem; margin-bottom: 0.8rem; max-height: min(calc(52 * var(--mps-vh, 1dvh)), 32rem); overflow-y: auto; scrollbar-width: thin; }
.ship-row { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 0.8rem; padding: 0.6rem 0.8rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; background: rgba(9, 28, 52, 0.45); }
.ship-row b { font-size: 0.9rem; font-weight: 500; }
.ship-row small { grid-column: 1; font-size: 0.66rem; }
.ship-row em { grid-row: 1 / 3; grid-column: 2; align-self: center; max-width: 14rem; text-align: right; font-style: normal; font-size: 0.62rem; font-weight: 600; letter-spacing: 0.08em; }
.ship-row.in em { color: var(--green); }
.ship-row.cut { border-color: rgba(255, 154, 79, 0.55); }
.ship-row.cut em { color: #ffab6b; }
.ship-row.out em { color: var(--muted); }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field { padding: 0.55rem 0.8rem; }
.field-grid .field b { font-size: 1.1rem; }
.field-grid .field button { min-height: 2.4rem; padding: 0.4rem 0.7rem; }
#menuDialog { width: min(42rem, 94vw); }
#diagnosticsDialog { width: min(52rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div { padding: 0.4rem 0; }
.diag-rows dd { max-width: 65%; }
.rule { margin-top: 0.8rem; color: var(--text); }

/* \u2500\u2500 Critical damage and combat contacts (Combat, Beta9; the live console's) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.crit-banner { flex: none; align-self: stretch; margin: 0; pointer-events: auto; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel-solid); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
#capNote.crit { color: #ffb3b3; }
.ship.hostile .s-hull { stroke: var(--red); stroke-dasharray: none; }
.ship.hostile .s-name { fill: #ff8a8a; }
.ship.wreck { opacity: 0.45; }
.ship.wreck .s-hull { stroke: rgba(150, 160, 170, 0.7); stroke-dasharray: 2 3; }
.ship.wreck .s-name, .ship.wreck .s-detail { fill: var(--dim); }
.ship-row.hostile { border-color: rgba(255, 79, 79, 0.65); }
.ship-row.hostile b { color: #ff8a8a; }
.ship-row.wreck { opacity: 0.55; }
`;var hn=`<!-- The field fills the space between the side panels: our ship, the normal and largest fields, the field as set,
     and the ships around us, from above and to scale. -->
<svg id="field" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The warp field around our ship and the ships near us, from above">
  <defs>
    <radialGradient id="bubble"><stop offset="0.55" stop-color="#3b97ff" stop-opacity="0.04"/><stop offset="0.92" stop-color="#4fd6ff" stop-opacity="0.18"/><stop offset="1" stop-color="#bff1ff" stop-opacity="0.32"/></radialGradient>
    <filter id="tintIn" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.2 0 0 0 0.05  0 0.85 0 0 0.25  0 0 0.45 0 0.1  0 0 0 1 0"/></filter>
    <filter id="tintCut" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.95 0 0 0 0.25  0 0.6 0 0 0.12  0 0 0.2 0 0  0 0 0 1 0"/></filter>
    <filter id="tintOut" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.42 0 0 0 0  0 0.48 0 0 0  0 0 0.55 0 0  0 0 0 0.85 0"/></filter>
  </defs>
  <g id="streaks"></g>
  <g id="grid"></g>
  <g id="rings"></g>
  <g id="ships"></g>
  <g id="ownShip"><image id="ownHull" href="../Helm/assets/terran-escort-top.png" preserveAspectRatio="xMidYMid meet"/></g>
  <g id="labels"></g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">WARP FIELD CONTROL</div>
    <div class="scan-caption" id="caption">WARP DRIVE \xB7 MARK I \xB7 140 PU \xB7 MAX WARP 6 \xB7 DISTANCES IN M</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state warp-state" id="stateBox" title="Warp state"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="9.5" ry="5"/><path d="M12 7.5v9M8 12h8"/></svg><span id="state">STANDBY</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: how far the field reaches -->
<div class="col left">
  <section class="panel controls" aria-label="Warp field">
    <div class="thead"><h2>WARP FIELD</h2><small id="fieldNote">NORMAL</small></div>
    <div class="pair">
      <div><small>RADIUS</small><b id="radiusValue">80 m</b></div>
      <div><small>EXTENSION</small><b id="extensionValue">+0 m</b></div>
    </div>
    <div class="control" id="extensionControl">
      <small>FIELD EXTENSION</small><em id="extensionNote">of 500 m \xB7 width 160 m</em>
      <div id="extensionSlider" class="vslider range-slider" aria-label="Warp field extension in metres"></div>
    </div>
    <dl class="rows">
      <div><dt>NORMAL FIELD</dt><dd id="normalReading">\u2014</dd></div>
      <div><dt>STRETCH</dt><dd id="stretchReading">\u2014</dd></div>
      <div><dt>FIELD LOAD</dt><dd id="loadReading">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: how fast the drive can push this field, and what it costs -->
<div class="col right">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel controls" aria-label="Warp drive">
    <div class="thead"><h2>WARP DRIVE</h2><small id="driveNote">STANDBY</small></div>
    <div class="drive-row">
      <div class="limit" id="limitGauge" role="meter" aria-label="Warp limit: the most warp this field allows">
        <small>WARP LIMIT</small><b id="capValue">6.0</b><em id="capNote">of 6 \xB7 no limit</em>
        <div class="limit-bar" id="limitBar"><div class="limit-scale" id="limitScale"></div><i class="avail" id="availFill"></i><i class="lost" id="lostFill"></i><span class="helm-mark" id="helmMark"><em>HELM</em></span></div>
      </div>
      <div class="core" aria-label="Warp core load">
        <small>CORE LOAD</small><b id="coreValue">0%</b><em id="corePu">0 of 140 PU</em>
        <div class="core-bar" id="coreBar"><i class="base" id="baseFill"></i><i class="stretch" id="stretchFill"></i><span class="supply" id="supplyMark"></span></div>
        <div class="core-key"><span class="base">DRIVE</span><span class="stretch">FIELD</span></div>
      </div>
    </div>
    <dl class="rows">
      <div><dt>HELM WARP</dt><dd id="helmReading">\u2014</dd></div>
      <div><dt>SPEED</dt><dd id="speedReading">\u2014</dd></div>
      <div><dt>SUPPLY</dt><dd id="supplyReading">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Warp field functions">
  <button type="button" id="fitBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3"/></svg></span>FIT TO SHIPS</button>
  <button type="button" id="normalBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9" stroke-dasharray="2 3"/></svg></span>NORMAL FIELD</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="shipsDialog" id="shipsBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><rect x="10.5" y="6.5" width="3" height="11" rx="1"/><rect x="16" y="9" width="2" height="5" rx="0.8"/></svg></span>SHIPS</button>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Ships: which are inside the field, cut by it, or outside -->
<dialog id="shipsDialog" class="modal" aria-labelledby="shipsTitle">
  <div class="mhead"><h2 id="shipsTitle">SHIPS NEAR US</h2><small id="shipsCount"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="shipsList" class="ship-list"></div>
  <p class="mnote">A ship goes to warp with us only when all of its hull is inside the field. One cut by the field's edge blocks the jump; ships outside are left behind.</p>
</dialog>

<!-- Diagnostics: every reading, and the field rule -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote rule">Every drive: power = max power \xD7 warp \xF7 max warp \xD7 (1 + (max warp \u2212 1) \xD7 stretch\xB2), where stretch is the extension over the most the drive can add (3.57 m per PU of max power). At full stretch even warp 1 takes all of the drive's power.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Warp drive, supply, the Helm's warp factor and engage, the universal stretch rate, ships (hostile and wrecked too) and reset</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>WARP DRIVE</h3>
        <div class="seg" role="group" aria-label="Drive"><button type="button" data-drive="courier">COURIER</button><button type="button" data-drive="mark1">MARK I</button><button type="button" data-drive="mark2">MARK II</button></div>
        <div class="field-grid">
          <div class="field" data-field="maxPower"><div><small>MAX POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxWarp"><div><small>MAX WARP</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="hullLength"><div><small>OUR HULL</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="supply"><div><small>SUPPLY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">The normal field is half the hull plus 20 m. Supply is what the bus gives the drive; less than its max power lowers the warp it can reach.</p>
      </div>
      <div class="msection">
        <h3>HELM</h3>
        <div class="field" data-field="helmWarp"><div><small>HELM WARP FACTOR</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <div class="mrow"><button type="button" id="engageBtn" class="primary">ENGAGE WARP</button></div>
        <p class="mnote">Stand-ins for the Helm, which sets the warp factor and goes to warp. This console only shows the limit its field puts on the drive, and which ships the field will carry.</p>
      </div>
      <div class="msection">
        <h3>UNIVERSAL RULE</h3>
        <div class="field-grid">
          <div class="field" data-field="stretchPerPu"><div><small>STRETCH PER PU</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">The same for every warp drive: how many metres of extension each PU of max power buys. 3.57 m gives the 140 PU Mark I its 500 m.</p>
      </div>
      <div class="msection">
        <h3>SHIPS</h3>
        <div class="mrow"><button type="button" id="addShip">ADD SHIP NEARBY</button><button type="button" id="clearShips">CLEAR SHIPS</button></div>
        <div class="mrow"><button type="button" id="addHostile">ADD HOSTILE SHIP</button><button type="button" id="addWreck">ADD WRECK</button></div>
        <p class="mnote">Hostile ships show red and wrecks dim, named \xB7 HOSTILE or \xB7 WRECK, on the field and in Ships.</p>
        <div class="mrow"><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var fn=[`Shared/console-ui.js`,`WarpField/warpfield.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function gn(W){var Se=W.globals.window;W.globals.self;W.globals.globalThis;W.globals.top;W.globals.parent;var c=W.globals.document,rt=W.globals.location;W.globals.history;var Oe=W.globals.localStorage,it=W.globals.sessionStorage,We=W.globals.setTimeout,ot=W.globals.setInterval,st=W.globals.clearTimeout;W.globals.clearInterval;var lt=W.globals.requestAnimationFrame;W.globals.cancelAnimationFrame;var Ie=W.globals.addEventListener;W.globals.removeEventListener;W.globals.dispatchEvent;W.globals.open;W.globals.Audio;W.globals.AudioContext;W.globals.webkitAudioContext;W.globals.fetch;var At=W.globals.performance,dt=W.globals.Date;W.globals.MPS_CLOCK;var ct=W.globals.MPS_STATIONS,pt=W.globals.MPS_DISPLAY;W.globals.module;W.globals.exports;W.globals.define;var Ee,Ve,Ke,Ge,Ye,Xe,Ae;W.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var Ee=(function(){"use strict";let o=t=>c.getElementById(t),L=(t,a,s)=>Math.min(s,Math.max(a,t)),z=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function x(){P(),ot(P,1e3)}let X=null;function _(t){let a=o(`notice`);a.textContent!==t&&(a.textContent=t),a.classList.add(`show`),st(X),X=We(()=>a.classList.remove(`show`),4500)}let K=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,ne={LY:K,BKM:1e9,MKM:1e6,KM:1};function V(t){return t>=K*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function N(t){let a=V(t),s=t/ne[a];return(s>=100?s.toLocaleString(void 0,{maximumFractionDigits:0}):s.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:a===`LY`?3:1}))+` `+a}function j(t){let a=V(t),s=t/ne[a],g={LY:s===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[a];return s.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:a===`LY`?3:1})+` `+g}let B=t=>NavWorld.courseLabel(t),b=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function S(t,a){let{min:s,max:g,step:y}=a,m=a.value,k=Infinity,I=-Infinity,R=!1,$=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=v=>t.querySelector(`.vs-`+v),T=v=>g===s?0:(v-s)/(g-s);function l(v){let F=y?Math.round((v-s)/y)*y+s:v;return L(+F.toFixed(6),Math.max(s,I),Math.min(g,k))}function r(){let v=T(m)*100;d(`thumb`).style.bottom=v+`%`,d(`fill`).style.height=v+`%`,d(`limit`).hidden=!(k<g),k<g&&(d(`limit`).style.height=(1-T(k))*100+`%`),d(`floor`).hidden=!(I>s),I>s&&(d(`floor`).style.height=T(I)*100+`%`),d(`value`).textContent=a.label?a.label(m):``,t.setAttribute(`aria-valuemin`,s),t.setAttribute(`aria-valuemax`,g),t.setAttribute(`aria-valuenow`,+m.toFixed(4)),t.setAttribute(`aria-valuetext`,a.format?a.format(m):String(m)),t.setAttribute(`aria-disabled`,String(R)),t.tabIndex=R?-1:0,t.querySelectorAll(`.vs-tick`).forEach(F=>F.classList.toggle(`current`,Math.abs(+F.dataset.value-m)<1e-6))}function u(v,F){if(v=l(v),v===m)return r();m=v,r(),F&&a.onInput?.(m)}function D(v){let F=d(`body`).getBoundingClientRect();u(s+L(1-(v.clientY-F.top)/F.height,0,1)*(g-s),!0)}t.addEventListener(`pointerdown`,v=>{R||(v.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(v.pointerId),$=!0,D(v))}),t.addEventListener(`pointermove`,v=>$&&D(v));for(let v of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(v,()=>$=!1);t.addEventListener(`keydown`,v=>{if(R)return;let F=a.keyStep||y,ae={ArrowUp:F,ArrowRight:F,ArrowDown:-F,ArrowLeft:-F,PageUp:F*5,PageDown:-F*5};if(v.key in ae)u(m+ae[v.key],!0);else if(v.key===`Home`)u(s,!0);else if(v.key===`End`)u(g,!0);else return;v.preventDefault()});function Z(v){d(`scale`).replaceChildren(...v.map(F=>{let ae=c.createElement(`div`);return ae.className=`vs-tick`+(F.label?` major`:``),ae.style.bottom=T(F.value)*100+`%`,ae.dataset.value=F.value,F.label&&ae.append(Object.assign(c.createElement(`b`),{textContent:F.label})),ae})),r()}return r(),{get value(){return m},set:v=>u(v,!1),setRange(v,F){s=v,g=F,m=l(m),r()},setLimit(v){v!==k&&(k=v,m=l(m),r())},setFloor(v){v!==I&&(I=v,m=l(m),r())},setDisabled(v){v!==R&&(R=v,r())},setTicks:Z}}function O(t,a){let s=String(a.value??``),g=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${a.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${a.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${a.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=t.querySelector(`[data-entry]`),m=t.querySelector(`.keypad-error`),k=()=>y.textContent=s||`0`;function I(d){m.textContent=``,d===`CLR`?s=``:d===`⌫`?s=g?``:s.slice(0,-1):d===`±`?a.signed&&(s=s.startsWith(`-`)?s.slice(1):`-`+s):(g&&(s=s.startsWith(`-`)&&a.signed?`-`:``),d===`.`?!s.includes(`.`)&&(a.decimals??3)>0&&(s+=s.replace(`-`,``)?`.`:`0.`):s.replace(/[-.]/g,``).length<10&&(!s.includes(`.`)||s.split(`.`)[1].length<(a.decimals??3))&&(s+=d)),g=!1,k()}let R=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,a.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...R.map(d=>{if(!d)return c.createElement(`span`);let T=Object.assign(c.createElement(`button`),{type:`button`,textContent:d});return T.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),T.onclick=()=>I(d),d===`⌫`&&(T.style.gridColumn=`span 2`),T}));function $(){let d=Number(s),T=s===``||s===`-`||!Number.isFinite(d)?`Enter a number.`:a.validate?.(d);if(T)return m.textContent=T;a.onSave(d)}t.querySelector(`[data-save]`).onclick=$,t.querySelector(`[data-cancel]`).onclick=()=>a.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))I(d.key);else if(d.key===`Backspace`)I(`⌫`);else if(d.key===`-`&&a.signed)I(`±`);else if(d.key===`Enter`)$();else return;d.preventDefault()},k(),t.querySelector(`[data-save]`).focus()}function ee(t,a,s={}){t.setAttribute(`inputmode`,`none`);let g=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});g.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],m=g.querySelector(`.search-status`),k=()=>m.textContent=s.status?s.status():``;function I(r){let u=t.selectionStart??t.value.length,D=t.selectionEnd??t.value.length;t.setRangeText(r,u,D,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function R(){let r=t.selectionStart??t.value.length,u=t.selectionEnd??t.value.length;r===u&&r>0?t.setRangeText(``,r-1,u,`end`):r!==u&&t.setRangeText(``,r,u,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function $(r){if(r===`DONE`)return T();r===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):r===`⌫`?R():I(r===`SPACE`?` `:s.upper?r:r.toLowerCase())}g.querySelector(`.search-rows`).replaceChildren(...y.map(r=>{let u=Object.assign(c.createElement(`div`),{className:`search-row`});return u.replaceChildren(...[...r].map(D=>{let Z=Object.assign(c.createElement(`button`),{type:`button`,textContent:D===`SPACE`?``:D});return Z.dataset.key=D,Z.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[D]||D),D===`DONE`&&(Z.className=`primary`),Z.addEventListener(`pointerdown`,v=>v.preventDefault()),Z.addEventListener(`mousedown`,v=>v.preventDefault()),Z.onclick=()=>$(D),Z})),u})),a.after(g);function d(){!g.hidden||s.enabled&&!s.enabled()||(a.hidden=!0,g.hidden=!1,k())}function T(){g.hidden=!0,a.hidden=!1,t.blur(),s.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(k)),t.addEventListener(`keydown`,r=>{r.key===`Enter`&&(r.preventDefault(),T())}),{show:d,hide:T,reset:()=>{g.hidden=!0,a.hidden=!1},element:g}}function oe(t){let a=o(t);a.open||a.showModal(),a.dispatchEvent(new Event(`opened`))}function h(){c.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>oe(t.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,a=>{a.target===t&&t.close()}))}function he(t,a,{onChange:s}={}){let g=Object.fromEntries(Object.entries(a).map(([$,d])=>[$,d.value])),y=t.querySelector(`.fields-view`),m$1=c.createElement(`div`);m$1.hidden=!0,y.after(m$1);let k=y.querySelector(`[data-error]`);function I(){m$1.hidden=!0,y.hidden=!1}function R(){for(let[$,d]of Object.entries(a))t.querySelector(`[data-field="${$}"] [data-value]`).textContent=d.format(g[$])}for(let[$,d]of Object.entries(a))t.querySelector(`[data-field="${$}"] [data-edit]`).onclick=()=>{k.textContent=``,y.hidden=!0,m$1.hidden=!1,O(m$1,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:g[$],onSave(T){g[$]=T,I(),R(),s?.($,T)},onCancel:I}))};return t.addEventListener(`cancel`,$=>{m$1.hidden||($.preventDefault(),I())}),t.addEventListener(`close`,I),R(),{values:g,paint:R,error:$=>k&&(k.textContent=$),closePad:I}}function be(t,a,s,g){let y=s,m=()=>t.querySelectorAll(`[${a}]`).forEach(k=>k.classList.toggle(`active`,k.getAttribute(a)===y));return t.querySelectorAll(`[${a}]`).forEach(k=>k.onclick=()=>{y=k.getAttribute(a),m(),g?.(y)}),m(),{get value(){return y}}}let n=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,f=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function A(t,a,s,g){let y=c.createElement(`canvas`);y.width=t*s,y.height=a*s;let m=y.getContext(`2d`);m.scale(s,s);let k=7,I=()=>((k=k*16807%2147483647)-1)/2147483646,R=m.createRadialGradient(t/2,a/2,0,t/2,a/2,Math.hypot(t,a)/2);R.addColorStop(0,`#061428`),R.addColorStop(1,`#01050c`),m.fillStyle=R,m.fillRect(0,0,t,a);for(let[T,l,r,u]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let D=m.createRadialGradient(T*t,l*a,0,T*t,l*a,r*Math.max(t,a));D.addColorStop(0,u),D.addColorStop(1,`rgba(0, 0, 0, 0)`),m.fillStyle=D,m.fillRect(0,0,t,a)}let $=Math.round(t*a/(g*g*5)),d=g/16;for(let T=0;T<$;T++){let l=I();m.fillStyle=`rgba(${200+I()*55}, ${210+I()*45}, 255, ${.15+l*l*.7})`,m.beginPath(),m.arc(I()*t,I()*a,(.3+l**3*1.2)*d,0,Math.PI*2),m.fill()}return y}function J(t){let a=10**Math.floor(Math.log10(t)),s=t/a;return(s<=1?1:s<=2?2:s<=2.5?2.5:s<=5?5:10)*a}function w(t,a,s,g){if(![...t,...a].every(Number.isFinite))return null;let y=a[0]-t[0],m=a[1]-t[1],k=0,I=1,R=[-y,y,-m,m],$=[t[0],s-t[0],t[1],g-t[1]];for(let d=0;d<4;d++){if(R[d]===0){if($[d]<0)return null;continue}let T=$[d]/R[d];if(R[d]<0?k=Math.max(k,T):I=Math.min(I,T),k>I)return null}return[t[0]+k*y,t[1]+k*m,t[0]+I*y,t[1]+I*m]}function G(t,a,{width:s,height:g,rem:y,avoid:m=[],keepClear:k=null}){let I=(d,T=400)=>`${T} ${d*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,R=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let T=d.getBoundingClientRect();return{x:T.left,y:T.top,w:T.width,h:T.height}});for(let d of a)R.push({x:d.x-y*.45,y:d.y-y*.45,w:y*.9,h:y*.9});let $=y*1.05;a.sort((d,T)=>T.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of a){t.font=I(.84,500);let T=t.measureText(d.name).width;t.font=I(.76);let l=d.detail?t.measureText(d.detail).width:0,r=Math.max(T,l),u=d.detail?$*2:$,D=d.radius+y*.55,v=[[d.x+D,d.y-$*.75],[d.x-D-r,d.y-$*.75],[d.x-r/2,d.y-D-u],[d.x-r/2,d.y+D]].find(([ye,we])=>ye<y*.3||we<y*.3||ye+r>s-y*.3||we+u>g-y*.3||m.some(ue=>ye<ue.x+ue.w&&ye+r>ue.x&&we<ue.y+ue.h&&we+u>ue.y)||k&&!d.insideHub&&Math.hypot(L(k.cx,ye,ye+r)-k.cx,L(k.cy,we,we+u)-k.cy)<k.r?!1:!R.some(ue=>ye<ue.x+ue.w+y*.3&&ye+r+y*.3>ue.x&&we<ue.y+ue.h+y*.2&&we+u+y*.2>ue.y));if(!v)continue;let[F,ae]=v,Re={x:F,y:ae,w:r,h:u};R.push(Re),d.contact&&(d.contact.labelBox=Re),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=y*.35,t.font=I(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,F,ae+$*.8),d.detail&&(t.font=I(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,F,ae+$*1.82)),t.restore()}}function q(){c.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function P(){let t=new dt,a=s=>String(s).padStart(2,`0`);o(`stardate`).textContent=`${t.getFullYear()+500}.${a(t.getMonth()+1)}.${a(t.getDate())}`,o(`clock`).textContent=`${a(t.getHours())}:${a(t.getMinutes())}:${a(t.getSeconds())}`}return{$:o,clamp:L,rem:z,say:_,units:ne,unitFor:V,formatDistance:N,distanceWords:j,courseLabel:B,turnLabel:b,verticalSlider:S,keypad:O,searchKeyboard:ee,openDialog:oe,wireDialogs:h,fieldForm:he,segmented:be,angleFormat:n,numberFormat:f,buildStarfield:A,niceStep:J,clipSegment:w,placeLabels:G,guardTouch:q,paintClock:P,startClock:x}})();W.script(`WarpField/warpfield.js`,{src:`warpfield.js?v=20261109`});var Ve=(function(){"use strict";let{$:o,clamp:L,say:z,verticalSlider:x,fieldForm:X,numberFormat:_,niceStep:K}=Ee,ne=.1,V=`http://www.w3.org/2000/svg`,N=.33,j=299792.458,B=e=>j*8766e5**((e-1)/8),b=(e,i=1)=>e.toLocaleString(void 0,{minimumFractionDigits:i,maximumFractionDigits:i}),S=e=>_(Math.round(e))+` m`,O={courier:{label:`COURIER`,maxPower:80,maxWarp:8,hullLength:60},mark1:{label:`MARK I`,maxPower:140,maxWarp:6,hullLength:120},mark2:{label:`MARK II`,maxPower:200,maxWarp:7.5,hullLength:180}},ee=500/140,oe=()=>m(l({drive:`mark1`},O.mark1),{supply:140,stretchPerPu:ee}),h=oe(),he=[{name:`Freighter Meridian`,note:`Under tow`,bearing:72,distance:240,length:180,heading:0},{name:`Shuttle Kestrel`,note:`Adrift`,bearing:218,distance:140,length:40,heading:30}],be=[`Courier Vega`,`Tug Brannock`,`Runabout Iris`,`Hauler Tamsin`,`Scout Orrin`,`Barge Calder`],n;function f(){n={extension:0,warp:2,atWarp:!1,ships:he.map(e=>l({},e)),carried:[]}}f();let A=()=>typeof Ae>`u`?null:Ae,J=()=>A()?.critical(`warp`)??[],w=()=>J().includes(`max-warp-halved`),G=()=>J().includes(`coil-charge-slowed`),q=e=>A()?.text(e)??e,P=()=>h.maxWarp*(w()?.5:1),t=e=>b(e,e%1?1:0),a=()=>h.hullLength/2+20,s=()=>Math.max(0,h.stretchPerPu*h.maxPower),g=()=>a()+n.extension,y=e=>s()>0?L(e/s(),0,1):0,m$2=e=>1+(h.maxWarp-1)*e*e,k=(e,i)=>h.maxPower*(e/h.maxWarp)*m$2(i),I=()=>L(h.supply/h.maxPower,0,1),R=(e=y(n.extension))=>P()*I()/m$2(e),$=e=>[Math.sin(e.bearing*Math.PI/180)*e.distance,-Math.cos(e.bearing*Math.PI/180)*e.distance];function d(e){let[i,p]=$(e),E=e.heading*Math.PI/180,H=Math.cos(E),Y=Math.sin(E),pe=e.length*N/2,U=e.length/2;return[[-pe,-U],[pe,-U],[pe,U],[-pe,U]].map(([le,ge])=>[i+le*H-ge*Y,p+le*Y+ge*H])}let T=e=>Math.max(...d(e).map(([i,p])=>Math.hypot(i,p)));function l$1(e){let[i,p]=$(e),E=e.heading*Math.PI/180,H=-i,Y=-p,pe=H*Math.cos(E)+Y*Math.sin(E),U=-H*Math.sin(E)+Y*Math.cos(E),le=e.length*N/2,ge=e.length/2;return Math.hypot(pe-L(pe,-le,le),U-L(U,-ge,ge))}function r(e,i=g()){return T(e)<=i?`in`:l$1(e)>=i?`out`:`cut`}let u=e=>Math.max(0,Math.ceil(T(e)-a())),D=e=>Math.floor(l$1(e)-a());function Z(){let e=[...n.ships].sort((i,p)=>u(i)-u(p));for(let i=e.length;i>=0;i--){let p=i?Math.min(s(),u(e[i-1])+5):0;if(i&&u(e[i-1])>s())continue;let E=a()+p;if(e.slice(i).every(H=>r(H,E)===`out`))return{extension:p,ships:e.slice(0,i)}}return{extension:0,ships:[]}}let v=()=>n.atWarp?Math.max(0,...n.ships.filter(e=>n.carried.includes(e.name)).map(u)):0;function F(e){n.extension=L(Math.round(e),v(),s()),n.warp=Math.max(1,Math.min(n.warp,R())),se()}function ae(){if(n.atWarp)return null;if(R()<1)return h.supply<h.maxPower?`Not enough supply to push a field this size: ${b(k(1,y(n.extension)),0)} PU needed for warp 1, ${b(h.supply,0)} PU supplied.`:`The field is too big for the drive to reach warp 1.`;let e=n.ships.filter(i=>r(i)===`cut`);return e.length?`${e[0].name} is cut by the field's edge. Extend to ${S(a()+u(e[0]))} or pull in to ${S(Math.max(a(),a()+D(e[0])))}.`:null}function Re(){if(n.atWarp){let i=n.ships.length-n.carried.length;return n.ships=n.ships.filter(p=>n.carried.includes(p.name)),n.atWarp=!1,z(`Dropped out of warp. ${n.carried.length?n.carried.length+` ship`+(n.carried.length===1?``:`s`)+` came with us`:`No ships came with us`}${i?`; ${i} left behind.`:`.`}`),n.carried=[],se()}let e=ae();if(e)return z(e),se();n.warp=Math.max(1,Math.min(n.warp,R())),n.carried=n.ships.filter(i=>r(i)===`in`).map(i=>i.name),n.atWarp=!0,z(`Warp ${b(n.warp)} engaged${n.carried.length?` with ${_e(n.carried)} in the field`:``}.`),se()}function ye(){if(n.atWarp)return z(`The field cannot be refitted at warp.`);let{extension:e,ships:i}=Z(),p=n.ships.length-i.length;F(e),z(i.length?`Field fitted round ${i.length} ship${i.length===1?``:`s`} at ${S(g())}${p?`; ${p} out of reach.`:`.`}`:`No ship can be taken into the field.`)}function we(){if(n.atWarp&&v()>0)return z(`The field is carrying ships; it cannot go back to normal at warp.`);F(0),z(`Field back to its normal size.`)}let ue=[`Corsair Black Pearl`,`Raider Ashfang`,`Corsair Vex`],Pt=[`Freighter Halcyon`,`Escort Larkspur`,`Hauler Mirren`];function Ne(e=`ship`){if(n.atWarp)return z(`Drop out of warp first.`);if(n.ships.length>=8)return z(`That is enough ships for the demo.`);let p=(e===`hostile`?ue:e===`wreck`?Pt:be).find(E=>!n.ships.some(H=>H.name===E))||`Ship `+(n.ships.length+1);n.ships.push({name:p,note:e===`wreck`?`Destroyed`:e===`hostile`?`Hostile`:`Holding station`,hostile:e===`hostile`,wreck:e===`wreck`,bearing:Math.round(Math.random()*360),distance:Math.round(150+Math.random()*520),length:Math.round(40+Math.random()*220),heading:Math.round(Math.random()*360)}),z(`${p}${e===`hostile`?`, hostile,`:e===`wreck`?`, a wreck,`:``} added nearby.`),se()}let Je=e=>e.wreck?` · WRECK`:e.hostile?` · HOSTILE`:``,mt=e=>e.wreck?` wreck`:e.hostile?` hostile`:``,Be=x(o(`extensionSlider`),{min:0,max:s(),step:1,keyStep:10,value:0,format:e=>`${Math.round(e)} metres`,onInput:F}),Fe=Object.assign(c.createElement(`div`),{className:`vs-target`,hidden:!0});o(`extensionSlider`).querySelector(`.vs-body`).append(Fe);let ut=``;function Dt(){let e=[P(),s()].join();if(e===ut)return;ut=e,Be.setRange(0,s());let i=K(s()/5),p=[];for(let Y=0;Y<=s()+1e-6;Y+=i)p.push(Y);s()-p[p.length-1]>i*.4&&p.push(s()),Be.setTicks(p.map(Y=>({value:Y,label:`+`+_(Math.round(Y))})));let E=[],H=P();for(let Y=0;Y<=H+1e-6;Y+=1)E.push(`<span style="bottom:${Y/H*100}%">${Y}</span>`);H%1&&E.push(`<span style="bottom:100%">${b(H)}</span>`),o(`limitScale`).innerHTML=E.join(``)}let fe=(e,i,p)=>{let E=c.createElementNS(V,e);for(let[H,Y]of Object.entries(i))E.setAttribute(H,Y);return p?.append(E),E},te=e=>e.toFixed(1),ht=()=>Math.max((a()+s())*1.08,...n.ships.filter(e=>!n.atWarp||n.carried.includes(e.name)).map(e=>T(e)*1.1),200),ze=ht(),It=()=>440/ze,Qe=new Map,Ze=fe(`text`,{class:`ruler`,x:0,y:-2e3},o(`field`));function Rt(e,i){let p=i+`|`+e;if(!Qe.has(p)){Ze.setAttribute(`class`,`ruler `+i),Ze.textContent=e;let E=Ze.getComputedTextLength();if(!E)return e.length*10;Qe.set(p,E)}return Qe.get(p)}let $t=Array.from({length:70},(e,i)=>({x:i*137.5%1e3-500,y:i*263.1%1e3-500,length:30+i%5*18})),ft=0,gt=0;function bt(e){let i=r(e),p=u(e);if(n.atWarp)return n.carried.includes(e.name)?`IN FIELD · AT WARP`:`LEFT BEHIND`;if(i===`in`)return`IN FIELD`;if(p>s())return i===`cut`?`CUT · BEYOND REACH`:`OUTSIDE · BEYOND REACH`;let E=S(a()+p).toUpperCase();return i===`cut`?`CUT \xB7 EXTEND TO ${E}`:`OUTSIDE \xB7 EXTEND TO ${E}`}function Ot(e,i){let p=It(),E=g()*p,H=a()*p,Y=(a()+s())*p;o(`field`).classList.toggle(`at-warp`,n.atWarp);let U=o(`streaks`);if(U.replaceChildren(),n.atWarp){ft+=i*(300+120*n.warp);for(let C of $t){let Q=(C.y+ft+500)%1e3-500;Math.hypot(C.x,Q)<E+12||fe(`line`,{x1:te(C.x),y1:te(Q-C.length),x2:te(C.x),y2:te(Q),class:`streak`},U)}}let le=o(`grid`);le.replaceChildren();let ge=K(ze/3);for(let C=ge;C*p<470;C+=ge)fe(`circle`,{r:te(C*p),class:`g-ring`},le),fe(`text`,{x:te(C*p*.71+5),y:te(-C*p*.71-5),class:`g-label`},le).textContent=_(C)+` M`;fe(`path`,{d:`M-480 0H480M0 -480V480`,class:`g-axis`},le);let xe=o(`rings`);xe.replaceChildren(),gt+=i*(n.atWarp?120:30),fe(`circle`,{r:te(Y),class:`r-max`},xe),fe(`circle`,{r:te(E),class:`r-bubble`},xe),fe(`circle`,{r:te(E),class:`r-edge`,"stroke-dashoffset":te(-gt)},xe),fe(`circle`,{r:te(H),class:`r-normal`},xe);let Me=Z();!n.atWarp&&Me.ships.length&&Math.abs(Me.extension-n.extension)>2&&fe(`circle`,{r:te((a()+Me.extension)*p),class:`r-fit`},xe);let $e=o(`ships`);$e.replaceChildren();let qe=[{x:-(h.hullLength*N*p)/2,y:-h.hullLength*p/2,w:h.hullLength*N*p,h:h.hullLength*p}],He=[];for(let C of n.ships){if(n.atWarp&&!n.carried.includes(C.name))continue;let Q=r(C),[M,ie]=$(C),de=M*p,me=ie*p,ce=Math.max(10,C.length*1.04*p),Ce=fe(`g`,{class:`ship `+Q+mt(C),"data-ship":C.name},$e);fe(`image`,{href:`../Helm/assets/terran-escort-top.png`,x:te(de-ce/2),y:te(me-ce/2),width:te(ce),height:te(ce),transform:`rotate(${90+C.heading} ${te(de)} ${te(me)})`,filter:`url(#${{in:`tintIn`,cut:`tintCut`,out:`tintOut`}[Q]})`},Ce);let ve=d(C).map(([Te,Ht])=>[Te*p,Ht*p]);fe(`polygon`,{points:ve.map(Te=>Te.map(te).join(`,`)).join(` `),class:`s-hull`},Ce);let Le=ve.map(Te=>Te[0]),at=ve.map(Te=>Te[1]),Tt={x:Math.min(...Le)-4,y:Math.min(...at)-4,w:Math.max(...Le)-Math.min(...Le)+8,h:Math.max(...at)-Math.min(...at)+8};qe.push(Tt),He.push({ship:C,group:Ce,box:Tt})}let je=o(`ownHull`),Ue=h.hullLength*1.04*p;for(let[C,Q]of Object.entries({x:-Ue/2,y:-Ue/2,width:Ue,height:Ue}))je.setAttribute(C,te(Q));je.setAttribute(`transform`,`rotate(90)`);let kt=o(`labels`);kt.replaceChildren();let St=[],Et=(C,Q)=>C.x<Q.x+Q.w&&Q.x<C.x+C.w&&C.y<Q.y+Q.h&&Q.y<C.y+C.h,Ct=(C,Q,M,ie,de)=>{let me=Math.max(...ie.map(([Ce,,ve])=>Rt(Ce,ve)))+8,ce=ie[0][1]+de*(ie.length-1)+ie[ie.length-1][1]*.35+4;return{x:M===`middle`?C-me/2:M===`end`?C-me:C,y:Q-ie[0][1]-2,w:me,h:ce}};function Mt(C,Q,M){let ie=C[0],de=Infinity;for(let me of C){let ce=Ct(me[0],me[1],me[2],Q,M),ve=(ce.x>-495&&ce.y>-495&&ce.x+ce.w<495&&ce.y+ce.h<495?0:1e3)+St.filter(Le=>Et(ce,Le)).length*100+qe.filter(Le=>Et(ce,Le)).length;if(ve<de&&([ie,de]=[me,ve]),!ve)break}return St.push(Ct(ie[0],ie[1],ie[2],Q,M)),ie}function Lt(C,[Q,M,ie],de,me){de.forEach(([ce,,Ce],ve)=>fe(`text`,{x:te(Q),y:te(M+ve*me),class:Ce,"text-anchor":ie},C).textContent=ce)}let nt=(C,Q,M,ie)=>{let de=[[C,14,Q]];Lt(kt,Mt(ie.map(me=>[Math.cos(me)*M,Math.sin(me)*M-6,`middle`]),de,0),de,0)};nt(`MAX +${S(s()).toUpperCase()}`,`l-max`,Y,[-Math.PI/2,Math.PI/2,-Math.PI/4]),nt(`FIELD ${S(g()).toUpperCase()}`,`l-field`,E,[Math.PI/2-.25,-Math.PI/2+.25,Math.PI/4]),(H*1.6<E||n.extension===0)&&nt(`NORMAL ${S(a()).toUpperCase()}`,`l-normal`,H+16,[Math.PI*.75,Math.PI*.25,-Math.PI*.75]);for(let{ship:C,group:Q,box:M}of He){let ie=[[C.name+Je(C),15,`s-name`],[`${S(C.distance).toUpperCase()} \xB7 ${bt(C)}`,12,`s-detail`]],de=M.y+M.h/2;Lt(Q,Mt([[M.x+M.w+10,de-2,`start`],[M.x-10,de-2,`end`],[M.x+M.w/2,M.y-24,`middle`],[M.x+M.w/2,M.y+M.h+18,`middle`],[M.x+M.w+10,M.y+6,`start`],[M.x-10,M.y+M.h,`end`],[M.x+M.w+10,M.y+M.h+16,`start`],[M.x-10,M.y-22,`end`],[M.x+M.w/2,M.y-56,`middle`],[M.x+M.w/2,M.y+M.h+50,`middle`],[M.x+M.w+46,de-2,`start`],[M.x-46,de-2,`end`]],ie,18),ie,18)}}let vt=At.now();function yt(e){let i=Math.min(.1,(e-vt)/1e3);vt=e,ze+=(ht()-ze)*Math.min(1,i*5),Ot(e,i),lt(yt)}let re=(e,i)=>{let p=o(e);p.textContent!==i&&(p.textContent=i)};function Wt(){return n.atWarp?[`WARP ${b(n.warp)}`,`ok`]:R()<1?[`NO WARP`,`bad`]:n.ships.some(e=>r(e)===`cut`)?[`FIELD CUTS SHIP`,`warn`]:[`STANDBY`,`off`]}let _e=e=>e.length<=2?e.join(` and `):`${e.length} ships`;function Nt(){let e=R(),i=y(n.extension),p=n.ships.filter(U=>r(U)===`in`);if(n.atWarp){let U=n.warp>=e-.05?` at the most this field allows`:``;return[`At warp ${b(n.warp)}${U}, carrying ${n.carried.length?_e(n.carried):`no other ships`}. Core at ${b(k(n.warp,i)/h.maxPower*100,0)}%.`,`ok`]}let E=ae();if(E)return[E,R()<1?`bad`:`warn`];let H=n.ships.filter(U=>r(U)===`out`&&u(U)<=s());if(H.length)return[`${H[0].name} is outside the field and would be left behind. Extend to ${S(a()+u(H[0]))} to take it.`,`warn`];let Y=n.ships.filter(U=>u(U)>s()),pe=h.supply<h.maxPower?` Supply ${b(h.supply,0)} of ${b(h.maxPower,0)} PU limits it.`:``;return[`Field ${S(g())}${p.length?` round ${_e(p.map(U=>U.name))}`:``} \xB7 max warp ${b(e)} at this size.${Y.length?` ${Y[0].name} is beyond the field's reach.`:``}${pe}`,`busy`]}function se(){Dt();let e=y(n.extension),i=R(e),p=k(n.warp,e),E=k(n.warp,0),[H,Y]=Wt();re(`state`,H),o(`stateBox`).dataset.level=Y,re(`caption`,`WARP DRIVE \xB7 ${O[h.drive]?.label??`CUSTOM`} \xB7 ${b(h.maxPower,0)} PU \xB7 MAX WARP ${t(P())}${w()?` (HALVED)`:``} \xB7 DISTANCES IN M`),Bt(),Be.setFloor(v()),Be.set(n.extension),re(`radiusValue`,S(g())),re(`extensionValue`,`+`+S(n.extension)),re(`extensionNote`,`of ${S(s())} \xB7 width ${S(g()*2)}`),re(`fieldNote`,n.atWarp&&v()>0?`HOLDING SHIPS`:n.extension?`EXTENDED`:`NORMAL`),re(`normalReading`,S(a())),re(`stretchReading`,b(e*100,0)+`%`),re(`loadReading`,`×`+b(m$2(e),2));let pe=Z();Fe.hidden=!pe.ships.length||n.atWarp,Fe.hidden||(Fe.style.bottom=pe.extension/Math.max(1,s())*100+`%`),n.warp=Math.max(1,Math.min(n.warp,Math.max(1,i)));let U=P(),le=Math.min(U,i),ge=U-le,xe=w()?` · HALVED`:``;re(`capValue`,i<1?`< 1`:b(le)),re(`capNote`,i<1?`cannot reach warp 1${xe}`:ge<.05?`of ${t(U)}${xe} \xB7 no limit`:`of ${t(U)}${xe} \xB7 field takes ${b(ge)}`),o(`capNote`).classList.toggle(`crit`,w()),o(`capNote`).classList.toggle(`bad`,i<1),o(`capValue`).classList.toggle(`bad`,i<1),o(`availFill`).style.height=L(le,0,U)/U*100+`%`,o(`availFill`).classList.toggle(`bad`,i<1),o(`lostFill`).style.height=L(ge,0,U)/U*100+`%`,o(`helmMark`).style.bottom=L(n.warp,0,U)/U*100+`%`,o(`limitGauge`).setAttribute(`aria-valuenow`,b(le)),o(`limitGauge`).setAttribute(`aria-valuetext`,i<1?`below warp 1`:`warp ${b(le)} of ${b(U)}`),re(`driveNote`,n.atWarp?`AT WARP`:`STANDBY`),o(`driveNote`).dataset.level=n.atWarp?`ok`:``,re(`coreValue`,b(p/h.maxPower*100,0)+`%`),re(`corePu`,`${b(p,0)} of ${b(h.maxPower,0)} PU${n.atWarp?``:` at helm warp`}`);let Me=L(E/h.maxPower*100,0,100);o(`baseFill`).style.height=Me+`%`,o(`stretchFill`).style.bottom=Me+`%`,o(`stretchFill`).style.height=L((p-E)/h.maxPower*100,0,100-Me)+`%`,o(`supplyMark`).style.bottom=L(I()*100,0,100)+`%`,o(`supplyMark`).hidden=I()>=1,re(`helmReading`,`warp ${b(n.warp)}${n.warp>=le-.05&&ge>=.05?` · held to the limit`:``}`),re(`speedReading`,`${_(Math.round(B(n.warp)/j))} \xD7 light`),re(`supplyReading`,`${b(h.supply,0)} PU`),o(`supplyReading`).className=h.supply<h.maxPower?`warn`:``;let $e=ae();re(`engageBtn`,n.atWarp?`DROP TO IMPULSE`:`ENGAGE WARP`),o(`engageBtn`).classList.toggle(`blocked`,!!$e),o(`engageBtn`).setAttribute(`aria-disabled`,String(!!$e)),o(`fitBtn`).classList.toggle(`blocked`,n.atWarp),o(`normalBtn`).classList.toggle(`blocked`,n.atWarp&&v()>0),o(`shipsBtn`).dataset.alert=String(n.ships.some(je=>r(je)===`cut`));let[qe,He]=Nt();re(`advisory`,qe),o(`advisory`).dataset.level=He,o(`shipsDialog`).open&&Ft(),o(`diagnosticsDialog`).open&&zt(),o(`menuDialog`).open&&qt()}let wt=``;function Bt(){let e=J(),i=e.length?[{name:A().component(`warp`).name,effects:e}]:[],p=JSON.stringify(i);if(p===wt)return;wt=p;let E=o(`criticalBanner`);E.replaceChildren(...i.map(H=>{let Y=c.createElement(`div`),pe=c.createElement(`b`);return pe.textContent=`CRITICAL`,Y.append(pe,` \xB7 ${H.name}: ${H.effects.map(q).join(`; `)}`),Y})),E.hidden=!i.length}function Ft(){let e=n.ships.filter(i=>r(i)===`in`).length;re(`shipsCount`,n.ships.length?`${e} OF ${n.ships.length} IN THE FIELD`:``),o(`shipsList`).replaceChildren(...n.ships.length?n.ships.map(i=>{let p=c.createElement(`div`);return p.className=`ship-row `+r(i)+mt(i),p.dataset.ship=i.name,p.innerHTML=`<b></b><small></small><em></em>`,p.querySelector(`b`).textContent=i.name+Je(i),p.querySelector(`small`).textContent=`${S(i.distance)} away \xB7 ${i.length} m hull \xB7 heading ${String(i.heading).padStart(3,`0`)}\xB0 \xB7 needs ${S(a()+u(i))} of field`,p.querySelector(`em`).textContent=bt(i),p}):[Object.assign(c.createElement(`p`),{className:`mnote`,textContent:`No ships nearby.`})])}function zt(){let e=y(n.extension),i=[[`Drive`,`${O[h.drive]?.label??`Custom`} \xB7 ${b(h.maxPower,0)} PU \xB7 max warp ${b(P())}${w()?` (halved from ${b(h.maxWarp)})`:``}`],[`Our hull`,S(h.hullLength)],[`Normal field`,S(a())+` (half the hull + 20 m)`],[`Most extra field`,`${S(s())} (${b(h.stretchPerPu,2)} m per PU)`],[`Field`,`${S(g())} radius \xB7 +${S(n.extension)} \xB7 stretch ${b(e*100,1)}%`],[`Field load`,`×`+b(m$2(e),3)],[`Max warp now`,b(Math.min(P(),R()),2)],[`Helm warp factor`,`${b(n.warp)} \xB7 ${_(Math.round(B(n.warp)/j))} \xD7 light`],[`Core load`,`${b(k(n.warp,e))} PU of ${b(h.maxPower,0)} (${b(k(n.warp,0))} PU at normal field)`],[`Supply`,`${b(h.supply,0)} PU`],[`Coil charge`,`Charged from the Helm before Engage${G()?` · six times as long (critical)`:``}`],[`Critical damage`,J().map(q).join(`; `)||`None`],[`State`,n.atWarp?`At warp, carrying ${n.carried.join(`, `)||`no ships`}`:`Standby`],[`Ships`,n.ships.map(p=>`${p.name}${Je(p)}: ${r(p)}`).join(` · `)||`None`]];o(`diagnostics`).replaceChildren(...i.map(([p,E])=>{let H=c.createElement(`div`);return H.append(Object.assign(c.createElement(`dt`),{textContent:p.toUpperCase()}),Object.assign(c.createElement(`dd`),{textContent:E})),H}))}for(let e of[`shipsDialog`,`diagnosticsDialog`])o(e).addEventListener(`opened`,se);let et=X(o(`menuDialog`),{maxPower:{title:`MAX POWER`,unit:`PU`,value:h.maxPower,decimals:0,format:e=>b(e,0)+` PU`,validate:e=>e<1?`Enter at least 1 PU.`:null},maxWarp:{title:`MAX WARP`,unit:``,value:h.maxWarp,decimals:1,format:e=>b(e),validate:e=>e<1.5||e>9.9?`Enter 1.5 to 9.9.`:null},hullLength:{title:`OUR HULL LENGTH`,unit:`m`,value:h.hullLength,decimals:0,format:S,validate:e=>e<10?`Enter at least 10 m.`:null},supply:{title:`SUPPLY TO THE DRIVE`,unit:`PU`,value:h.supply,decimals:0,format:e=>b(e,0)+` PU`,validate:e=>e<0?`Supply cannot be negative.`:null},helmWarp:{title:`HELM WARP FACTOR`,unit:``,value:2,decimals:1,format:e=>b(e),validate:e=>e<1||e>P()?`Enter 1 to ${b(P())}.`:null},stretchPerPu:{title:`STRETCH PER PU (ALL DRIVES)`,unit:`m`,value:h.stretchPerPu,decimals:2,format:e=>b(e,2)+` m`,validate:e=>e<0?`Enter zero or more.`:null}},{onChange(e,i){if(e===`helmWarp`)return n.warp=Math.max(1,Math.min(i,R())),n.warp<i-.05&&z(`The field holds the Helm to warp ${b(n.warp)}.`),Pe(),se();if(n.atWarp&&e!==`supply`)return z(`Drop out of warp to change the drive.`),Pe();h[e]=i,e!==`supply`&&e!==`stretchPerPu`&&(h.drive=`custom`),n.extension=L(n.extension,0,s()),se()}});function Pe(){for(let e of Object.keys(et.values))et.values[e]=e===`helmWarp`?+n.warp.toFixed(1):h[e];et.paint()}let xt=[...c.querySelectorAll(`[data-drive]`)];xt.forEach(e=>e.onclick=()=>{if(n.atWarp)return z(`Drop out of warp to change the drive.`);Object.assign(h,l({drive:e.dataset.drive},O[e.dataset.drive])),h.supply=h.maxPower,n.extension=L(n.extension,0,s()),Pe(),se()});function qt(){xt.forEach(e=>e.classList.toggle(`active`,e.dataset.drive===h.drive));for(let e of[`addShip`,`addHostile`,`addWreck`])o(e).disabled=n.atWarp||n.ships.length>=8;o(`clearShips`).disabled=n.atWarp||!n.ships.length}function tt(e){o(`menuMain`).hidden=e!==`main`,o(`demoControls`).hidden=e!==`demo`,o(`menuBack`).hidden=e===`main`,re(`menuTitle`,e===`main`?`MENU`:`DEMO CONTROLS`)}return o(`menuBtn`).onclick=()=>{tt(`main`),Ee.openDialog(`menuDialog`)},o(`openDemoControls`).onclick=()=>{Pe(),tt(`demo`),se()},o(`menuBack`).onclick=()=>tt(`main`),o(`addShip`).onclick=()=>Ne(),o(`addHostile`).onclick=()=>Ne(`hostile`),o(`addWreck`).onclick=()=>Ne(`wreck`),o(`clearShips`).onclick=()=>{if(n.atWarp)return z(`Drop out of warp first.`);n.ships=[],se()},o(`resetDemo`).onclick=()=>{Object.assign(h,oe()),f(),Pe(),o(`menuDialog`).close(),z(`Demo reset.`),se()},Ee.wireDialogs(),o(`engageBtn`).onclick=()=>{Re(),Pe()},o(`fitBtn`).onclick=ye,o(`normalBtn`).onclick=we,se(),ot(se,ne*1e3),lt(yt),c.addEventListener(`DOMContentLoaded`,()=>{A()?.page([`warp`]),A()?.onChange(se),se()}),Ee.startClock(),Ee.guardTouch(),{state:()=>m(l({},n),{ships:n.ships.map(e=>m(l({},e),{status:r(e),enclose:u(e)})),settings:l({},h),normalRadius:a(),maxExtension:s(),radius:g(),stretch:y(n.extension),load:m$2(y(n.extension)),power:k(n.warp,y(n.extension)),cap:R(),fit:Z().extension,maxWarp:P(),critical:J()}),rule:{power:(e,i,p)=>{let E=p.stretchPerPu??ee,H=L(i/(E*p.maxPower),0,1)**2;return p.maxPower*(e/p.maxWarp)*(1+(p.maxWarp-1)*H)},maxWarp:(e,i)=>{let p=i.stretchPerPu??ee,E=L(e/(p*i.maxPower),0,1)**2;return i.maxWarp/(1+(i.maxWarp-1)*E)}},setExtension:F,engage:Re,setWarp:e=>{n.warp=e,se()},configure:e=>{Object.assign(h,e),n.extension=L(n.extension,0,s()),se()},addShip:Ne,ships:e=>{n.ships=e.map(i=>l({note:`Test`},i)),se()}}})();W.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ke=(function(){"use strict";let o=`xmps-demo-habitability`;function L(){try{let N=JSON.parse(Oe.getItem(o)||`null`);return N&&typeof N.habitable==`boolean`?N:{habitable:!0}}catch{return{habitable:!0}}}function z(N,j=``){let B=L();if(!(B.habitable===N&&(N||B.cause===j))){try{Oe.setItem(o,JSON.stringify({habitable:N,cause:j,at:dt.now()}))}catch{}K()}}let x=null,X=null;function _(){let N=c.createElement(`style`);N.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(N),x=c.createElement(`div`),x.className=`non-habitable`,x.id=`nonHabitable`,x.setAttribute(`role`,`alertdialog`),x.setAttribute(`aria-modal`,`true`),x.setAttribute(`aria-labelledby`,`nonHabitableTitle`),x.hidden=!0,x.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(x)}function K(){if(!x)return;let N=L();if(x.hidden=N.habitable,x.querySelector(`#nonHabitableCause`).textContent=N.cause?N.cause.toUpperCase():``,x.querySelectorAll(`button, a`).forEach(j=>j.remove()),X){let j=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});j.onclick=X,x.append(j)}else x.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));N.habitable||c.querySelectorAll(`dialog[open]`).forEach(j=>j.close())}let ne=!1;function V({onRestart:N}={}){X=N||X,x||_(),ne||(ne=!0,Ie(`storage`,j=>{(j.key===o||j.key===null)&&K()})),K()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?V():Ie(`DOMContentLoaded`,()=>V())),{KEY:o,read:L,report:z,watch:V}})();W.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ge=(function(){"use strict";let o=typeof ct<`u`&&ct||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],L=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,z=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,x=null,X=o[0].key;function _(){let B=o.flatMap(b=>b.consoles.map(S=>S[0]));return rt.pathname.split(`/`).find(b=>B.includes(b))||``}function K(B,b={},S=``){let O=Object.assign(c.createElement(B),b);return S&&(O.innerHTML=S),O}function ne(){let B=o.find(O=>O.key===X),b=_();x.querySelector(`h2`).textContent=B.name.toUpperCase(),x.querySelectorAll(`.qs-tabs button`).forEach(O=>O.setAttribute(`aria-selected`,String(O.dataset.division===X))),x.querySelector(`.qs-list`).replaceChildren(...B.consoles.map(([O,ee,oe])=>{let h=O===b?K(`div`,{className:`qs-here`},`<b>${ee} <em>YOU ARE HERE</em></b><span>${oe}</span>`):K(`a`,{href:`../${O}/index.html`},`<b>${ee}</b><span>${oe}</span>`);return h.setAttribute(`role`,`listitem`),h.dataset.console=O,O===b&&h.setAttribute(`aria-current`,`page`),h}))}function V(){x=K(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),x.setAttribute(`aria-labelledby`,`quickSwitchTitle`),x.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${z}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${o.map(B=>`<button type="button" role="tab" data-division="${B.key}">${B.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,x.querySelector(`.mhead button`).addEventListener(`click`,()=>x.close()),x.querySelectorAll(`.qs-tabs button`).forEach(B=>B.addEventListener(`click`,()=>{X=B.dataset.division,ne()})),x.addEventListener(`click`,B=>{B.target===x&&x.close()}),c.body.appendChild(x)}function N(B){X=B,ne(),c.getElementById(`menuDialog`)?.close(),x.open||x.showModal()}function j(){let B=c.getElementById(`menuMain`);if(!B||B.querySelector(`.qs-menu`))return;c.head.appendChild(K(`style`,{textContent:L}));let b=_(),S=K(`div`,{className:`qs-menu`});S.setAttribute(`role`,`group`),S.setAttribute(`aria-labelledby`,`quickSwitchHeading`),S.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let O of o){let ee=K(`button`,{type:`button`},`<b>${O.name}</b><span>${O.consoles.length} consoles</span>`);ee.dataset.division=O.key,ee.setAttribute(`aria-haspopup`,`dialog`),O.consoles.some(oe=>oe[0]===b)&&ee.classList.add(`qs-current`),ee.addEventListener(`click`,()=>N(O.key)),S.querySelector(`.qs-divisions`).appendChild(ee)}B.prepend(S),V()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,j):j(),{divisions:o,open:N}})();W.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Ye=(function(){"use strict";let o=`fullscreenToggle`,L=`fullscreenNotice`,x={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},X=`
#${L} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${L}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,_=c.documentElement,K=!1,ne=0,V=()=>c.fullscreenElement||c.webkitFullscreenElement||null,N=()=>V()!==null,j=()=>(typeof _.requestFullscreen==`function`||typeof _.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),B=()=>_.requestFullscreen?_.requestFullscreen({navigationUI:`hide`}):_.webkitRequestFullscreen(),b=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),S=(w,G)=>{w&&typeof w.catch==`function`&&w.catch(G)};function O(w,G={},q=``){let P=Object.assign(c.createElement(w),G);return q&&(P.innerHTML=q),P}function ee(w,G=`info`){let q=c.getElementById(L);q||(q=O(`div`,{id:L}),c.body.appendChild(q)),q.setAttribute(`role`,G===`error`?`alert`:`status`),q.dataset.kind=G,q.textContent=w,q.hidden=!1,st(ne),ne=We(()=>{q.hidden=!0},7e3)}function oe(){K&&(K=!1,ee(x.refused,`error`))}function h(){let w=c.getElementById(`menuDialog`);w?.open&&w.close()}function he(){if(h(),!j()){ee(x.unsupported,`error`);return}K=!0;try{S(B(),oe)}catch{oe()}}function be(){h();try{S(b(),()=>{})}catch{}}function n(){let w=c.getElementById(o);if(!w)return;let[G,q]=N()?x.exit:x.enter;w.querySelector(`b`).textContent=G,w.querySelector(`span`).textContent=q}function f(){N()&&K&&ee(x.on),K=!1,n()}function A(){let w=c.getElementById(`menuMain`);if(!w||c.getElementById(o))return;c.head.appendChild(O(`style`,{textContent:X}));let G=O(`button`,{type:`button`,id:o},`<b></b><span></span>`);G.addEventListener(`click`,()=>N()?be():he());let q=w.querySelector(`:scope > .qs-menu`);q?q.after(G):w.prepend(G),n(),c.addEventListener(`fullscreenchange`,f),c.addEventListener(`webkitfullscreenchange`,f),c.addEventListener(`fullscreenerror`,oe),c.addEventListener(`webkitfullscreenerror`,oe)}return typeof pt<`u`&&pt.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,A):A()),{isFullscreen:N,supported:j}})();W.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Xe=(function(){"use strict";let o=`mps-app-mode`,L=`mpsBackToStations`,x=new URL(`../`,rt.href),X=new URL(`app/`,x).href,_=new Set([x.href,new URL(`index.html`,x).href]),K=f=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${f})`).matches;function ne(){return K(`standalone`)||navigator.standalone===!0?!0:K(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function V(){try{return it.getItem(o)===`1`}catch{return!1}}function N(){try{it.setItem(o,`1`)}catch{}}let j=f=>f.startsWith(x.href);function B(f){if(!f.href||f.id===L)return!1;let A=f.href.split(`#`)[0];return _.has(A)?(f.href=X,f.removeAttribute(`target`),!0):f.target===`_blank`&&j(f.href)?(f.removeAttribute(`target`),!0):!1}let b=`
#${L} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${L}:hover, #${L}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${L} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function S(){let f=c.createElement(`a`);return f.id=L,f.href=X,f.setAttribute(`aria-label`,`Back to stations`),f.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,f}function O(f){if(f.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...f.childNodes].some(w=>w.nodeType===Node.TEXT_NODE&&w.textContent.trim()))return!0;let A=getComputedStyle(f);return(w=>w&&w!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(w))(A.backgroundColor)||A.backgroundImage!==`none`||parseFloat(A.borderTopWidth)>0||parseFloat(A.borderLeftWidth)>0}function ee(f,A,J,w){if(f.left<w.left||f.top<w.top||f.right>Se.innerWidth-w.right||f.bottom>Se.innerHeight-w.bottom)return!0;let G=[f.left+2,(f.left+f.right)/2,f.right-2],q=[f.top+2,(f.top+f.bottom)/2,f.bottom-2];for(let P of G)for(let t of q)for(let a of c.elementsFromPoint(P,t)){if(a===A||A.contains(a)||J&&a.contains(J))continue;if(a===c.documentElement||a===c.body)break;let s=a.getBoundingClientRect();if(!(s.width>=Se.innerWidth*.6||s.height>=Se.innerHeight*.6)&&O(a))return!0}return!1}function oe(f){let A=[f,...f.querySelectorAll(`*`)].filter(P=>P!==f||P.childElementCount===0).filter(P=>P.matches(`img, svg, canvas`)||[...P.childNodes].some(t=>t.nodeType===Node.TEXT_NODE&&t.textContent.trim())).map(P=>P.getBoundingClientRect()).filter(P=>P.width&&P.height);if(!A.length)return f.getBoundingClientRect();let J=Math.min(...A.map(P=>P.left)),w=Math.max(...A.map(P=>P.right)),G=Math.min(...A.map(P=>P.top)),q=Math.max(...A.map(P=>P.bottom));return{left:J,right:w,top:G,bottom:q,width:w-J,height:q-G}}function h(){let f=c.createElement(`div`);f.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:var(--mps-safe-top,0px) var(--mps-safe-right,0px) var(--mps-safe-bottom,0px) var(--mps-safe-left,0px);`,c.body.appendChild(f);let A=getComputedStyle(f),J={top:parseFloat(A.paddingTop)||0,right:parseFloat(A.paddingRight)||0,bottom:parseFloat(A.paddingBottom)||0,left:parseFloat(A.paddingLeft)||0};return f.remove(),J}function he(f){let A=f.offsetWidth,J=f.offsetHeight,w=c.querySelector(`.brand`),G=h(),q=[];if(w){let t=oe(w),a=Math.max(G.top+8,t.top+(t.height-J)/2);q.push({left:t.right+8,top:a},{left:t.left-8-A,top:a})}q.push({left:G.left+8,top:Se.innerHeight-G.bottom-J-8},{left:G.left+8,top:G.top+8});for(let t of q){let a={left:t.left,top:t.top,right:t.left+A,bottom:t.top+J};if(f.style.left=`${t.left}px`,f.style.top=`${t.top}px`,!ee(a,f,w,G))return t}let P=q[q.length-2];return f.style.left=`${P.left}px`,f.style.top=`${P.top}px`,P}function be(){N(),c.querySelectorAll(`a[href]`).forEach(B),c.addEventListener(`click`,J=>{let w=J.target instanceof Element?J.target.closest(`a[href]`):null;w&&B(w)},!0);let f=c.createElement(`style`);f.textContent=b,c.head.appendChild(f);let A=S();c.body.appendChild(A),he(A),Ie(`load`,()=>he(A)),We(()=>he(A),600),Ie(`resize`,()=>he(A)),Ie(`orientationchange`,()=>We(()=>he(A),200))}let n=ne()||V();return n&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,be):be()),{active:n,picker:X}})();W.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var Ae=(function(){"use strict";let o={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},L=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],z=1e4,x=`shipsim.demo.combat`,X={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},_=()=>({critical:{},places:Object.fromEntries(Object.entries(X).filter(([,l])=>l).map(([l])=>[l,{raised:!0,strength:z}]))}),K=[],ne=L.map(l=>l.key),V=N();function N(){try{let l=JSON.parse(Oe.getItem(x)||`null`);if(l&&typeof l==`object`)return{critical:l.critical||{},places:l.places||{}}}catch{}return _()}function j(){try{Oe.setItem(x,JSON.stringify(V))}catch{}B()}function B(){for(let l of K)try{l(V)}catch(r){console.error(r)}R()}Se.addEventListener(`storage`,l=>{l.key===x&&(V=N(),B())});let b=l=>o[l]??l,S=l=>L.find(r=>r.key===l),O=l=>(V.critical[l]||[]).filter(r=>S(l)?.effects.includes(r)),ee=(l,r)=>O(l).includes(r),oe=l=>{let r=O(l);return r.length?`CRITICAL: ${r.map(b).join(`; `)}`:``},h=l=>l.filter(r=>O(r).length).map(r=>`CRITICAL \xB7 ${S(r).name}: ${O(r).map(b).join(`; `)}`);function he(l,r){let u=(r||[]).filter(D=>S(l)?.effects.includes(D));u.length?V.critical[l]=u:delete V.critical[l],j()}function be(l,r){let u=O(l);he(l,u.includes(r)?u.filter(D=>D!==r):[...u,r])}function n(){V.critical={},j()}function f(l,r=3){let u=V.places[l];return!u||!u.raised&&u.strength>=z?null:{name:l,raised:!!u.raised,strength:u.strength,maxStrength:z,radiusKm:r}}let A=l=>{let r=`${Math.round(l.maxStrength>0?l.strength/l.maxStrength*100:0)}%`;return l.raised&&l.strength>0?`SHIELD UP ${r}`:l.raised?`SHIELD DRAINED`:`SHIELD DOWN ${r}`},J=l=>{let r=f(l);return!!r&&r.raised&&r.strength>0};function w(l,r,u=z){V.places[l]={raised:!!r,strength:Math.max(0,Math.min(z,u))},j()}function G(l,r=!1){l in X||(X[l]=!!r,r&&!(l in V.places)?(V.places[l]={raised:!0,strength:z},j()):R())}function q(){V=_(),j()}function P(l){return K.push(l),()=>K.splice(K.indexOf(l),1)}function t(l){ne=l.filter(S),R()}let a=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,s=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,g=null,y=``;function m$3(l,r={},u=``){let D=Object.assign(c.createElement(l),r);return u&&(D.innerHTML=u),D}function k(l){let r=m$3(`div`,{className:`dc-comp`+(O(l.key).length?` dc-hit`:``)});r.dataset.component=l.key,r.appendChild(m$3(`b`,{textContent:l.name.toUpperCase()}));let u=m$3(`div`,{className:`dc-effects`});for(let D of l.effects){let Z=m$3(`button`,{type:`button`,textContent:b(D)});Z.dataset.effect=D,Z.setAttribute(`aria-pressed`,String(ee(l.key,D))),Z.addEventListener(`click`,()=>be(l.key,D)),u.appendChild(Z)}return r.appendChild(u),r}function I(l$2){let r=V.places[l$2]||{raised:!1,strength:z},u=m$3(`div`,{className:`dc-comp`});u.dataset.place=l$2,u.appendChild(m$3(`b`,{textContent:`${l$2.toUpperCase()} \xB7 ${A(m(l({},r),{maxStrength:z}))}`}));let D=m$3(`div`,{className:`dc-effects`});for(let[Z,v,F]of[[`Raise`,!0,z],[`Drain`,!0,0],[`Lower`,!1,z]]){let ae=m$3(`button`,{type:`button`,textContent:Z});ae.dataset.shield=Z.toLowerCase(),ae.setAttribute(`aria-pressed`,String(!!r.raised===v&&r.strength===F)),ae.addEventListener(`click`,()=>w(l$2,v,F)),D.appendChild(ae)}return u.appendChild(D),u}function R(){if(!g)return;let l=JSON.stringify([V,ne,Object.keys(X)]);if(l===y)return;y=l;let r=g.querySelector(`.dc-list`),u=L.filter(v=>ne.includes(v.key)),D=L.filter(v=>!ne.includes(v.key)),Z=[...new Set([...Object.keys(X),...Object.keys(V.places)])];r.replaceChildren(...u.map(k),...D.length?[m$3(`h3`,{textContent:u.length?`OTHER COMPONENTS`:`COMPONENTS`}),...D.map(k)]:[],m$3(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...Z.map(I))}function $(){R(),c.getElementById(`menuDialog`)?.close(),g.open||g.showModal()}function d(){let l=c.getElementById(`menuMain`);if(!l||l.querySelector(`#openCritical`))return;c.head.appendChild(m$3(`style`,{textContent:a})),g=m$3(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),g.setAttribute(`aria-labelledby`,`criticalTitle`),g.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${s}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,g.querySelector(`.mhead button`).addEventListener(`click`,()=>g.close()),g.querySelector(`#criticalClear`).addEventListener(`click`,n),g.querySelector(`#criticalReset`).addEventListener(`click`,()=>{V.places=_().places,j()}),g.addEventListener(`click`,D=>{D.target===g&&g.close()}),c.body.appendChild(g);let r=m$3(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);r.setAttribute(`aria-haspopup`,`dialog`),r.addEventListener(`click`,$);let u=l.querySelector(`.qs-menu`);u?u.after(r):l.prepend(r)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,d):d();let T={EFFECTS:o,COMPONENTS:L,PLACE_MAX:z,text:b,component:S,critical:O,has:ee,banner:oe,lines:h,set:he,toggle:be,clearCritical:n,placeShield:f,placeShieldText:A,shielded:J,setPlaceShield:w,registerPlace:G,reset:q,onChange:P,page:t,open:$};return Se.DemoCombat=T,T})();return Se.DemoCombat!==void 0&&(Ae=Se.DemoCombat),{ConsoleUI:[()=>Ee,o=>{Ee=o}],WarpFieldControl:[()=>Ve,o=>{Ve=o}],Habitability:[()=>Ke,o=>{Ke=o}],QuickSwitch:[()=>Ge,o=>{Ge=o}],FullscreenMenu:[()=>Ye,o=>{Ye=o}],AppShell:[()=>Xe,o=>{Xe=o}],DemoCombat:[()=>Ae,o=>{Ae=o}]}}export{cn as background,un as css,ln as folder,hn as markup,mn as rootAttributes,gn as run,fn as scripts,dn as slug,pn as webgl};