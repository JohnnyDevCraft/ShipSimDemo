import{n as m,t as l}from"./main-3FGQLQWZ.js";var Nt=`CargoBay`;var It=`cargobay`;var qt=!1;var Bt=!1;var Pt={class:`cargo-bay`};var zt=`/* Shared/console.css */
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
  font-size: clamp(9px, min(1.25vw, 2vh), 46px);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
}
@media (orientation: portrait) {
  :root {
    font-size: clamp(9px, min(2.08vw, 1.56vh), 46px);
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

.col { position: fixed; top: calc(var(--top-h) + 0.6rem); bottom: var(--pad); display: flex; flex-direction: column; gap: 0.9rem; pointer-events: none; z-index: 2; }
.col.left { left: var(--pad); width: var(--left-w); }
.col.right { right: var(--pad); width: var(--right-w); align-items: flex-end; }
@media (orientation: portrait) {
  .col.left, .col.right { bottom: calc(var(--dock-h) + 0.4rem); }
  .topbar { gap: 0.6rem; }
  .brand span { display: none; }
  .scan-tabs button { min-width: 6.5rem; }
  .topright { gap: 0.7rem; }
  .clock, .ship-state { padding-right: 0.7rem; }
  .clock small { white-space: nowrap; }
}

/* \u2500\u2500 Top bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.topbar {
  position: fixed; top: 0; left: 0; right: 0; height: var(--top-h); z-index: 3;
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
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); z-index: 2; height: var(--dock-h);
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
  .dock { left: 0; right: 0; transform: none; gap: 0.5rem; padding: 0.75rem 2.8rem 0; }
}

/* \u2500\u2500 Map chips and notices \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.contact-chip { position: fixed; z-index: 2; left: 50%; bottom: calc(var(--dock-h) + 0.6rem); transform: translateX(-50%); max-width: 46rem; padding: 0.45rem 1rem; border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel); font-size: 0.78rem; letter-spacing: 0.04em; color: var(--cyan); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
.toast { position: fixed; z-index: 5; left: 50%; top: calc(var(--top-h) + 0.9rem); transform: translate(-50%, -0.4rem); max-width: min(40rem, 50vw); padding: 0.6rem 1.1rem; border: 1px solid var(--edge); border-radius: 0.7rem; background: var(--panel-solid); font-size: 0.82rem; line-height: 1.45; text-align: center; box-shadow: 0 0.5rem 1.6rem rgba(0, 0, 0, 0.5); opacity: 0; pointer-events: none; transition: opacity 0.25s, transform 0.25s; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (orientation: portrait) {
  .contact-chip { left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w)); transform: none; bottom: auto; top: calc(var(--top-h) + 0.8rem); white-space: normal; max-width: none; }
}

/* \u2500\u2500 Modals \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.modal {
  width: min(34rem, 94vw); max-height: 90dvh; overflow: auto; padding: 1.1rem 1.3rem 1.3rem;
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

.col.left, .col.right { bottom: calc(var(--dock-h) + 0.4rem); }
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
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  top: calc(var(--top-h) + 0.6rem); bottom: calc(var(--dock-h) + 0.4rem);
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
`;var jt=`<header class="topbar">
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
</dialog>`;var Ft=[`Shared/console-ui.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`CargoBay/cargobay.js`];function Ht(N){var Ce=N.globals.window;N.globals.self;N.globals.globalThis;N.globals.top;N.globals.parent;var c=N.globals.document,Be=N.globals.location;N.globals.history;var Te=N.globals.localStorage,Pe=N.globals.sessionStorage,we=N.globals.setTimeout,_e=N.globals.setInterval,Le=N.globals.clearTimeout;N.globals.clearInterval;N.globals.requestAnimationFrame;N.globals.cancelAnimationFrame;var Ee=N.globals.addEventListener;N.globals.removeEventListener;N.globals.dispatchEvent;N.globals.open;N.globals.Audio;N.globals.AudioContext;N.globals.webkitAudioContext;N.globals.fetch;N.globals.performance;var ze=N.globals.Date;N.globals.MPS_CLOCK;var je=N.globals.MPS_STATIONS,Fe=N.globals.MPS_DISPLAY;N.globals.module;N.globals.exports;N.globals.define;var pe,Oe,$e,De,Me,ge,Ne;N.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var pe=(function(){"use strict";let r=t=>c.getElementById(t),C=(t,l,p)=>Math.min(p,Math.max(l,t)),ee=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function k(){U(),_e(U,1e3)}let X=null;function ae(t){let l=r(`notice`);l.textContent!==t&&(l.textContent=t),l.classList.add(`show`),Le(X),X=we(()=>l.classList.remove(`show`),4500)}let W=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,ne={LY:W,BKM:1e9,MKM:1e6,KM:1};function y(t){return t>=W*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function B(t){let l=y(t),p=t/ne[l];return(p>=100?p.toLocaleString(void 0,{maximumFractionDigits:0}):p.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:l===`LY`?3:1}))+` `+l}function G(t){let l=y(t),p=t/ne[l],v={LY:p===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[l];return p.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:l===`LY`?3:1})+` `+v}let j=t=>NavWorld.courseLabel(t),_=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function J(t,l){let{min:p,max:v,step:f}=l,m=l.value,R=Infinity,$=-Infinity,F=!1,I=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=h=>t.querySelector(`.vs-`+h),T=h=>v===p?0:(h-p)/(v-p);function i(h){let K=f?Math.round((h-p)/f)*f+p:h;return C(+K.toFixed(6),Math.max(p,$),Math.min(v,R))}function s(){let h=T(m)*100;d(`thumb`).style.bottom=h+`%`,d(`fill`).style.height=h+`%`,d(`limit`).hidden=!(R<v),R<v&&(d(`limit`).style.height=(1-T(R))*100+`%`),d(`floor`).hidden=!($>p),$>p&&(d(`floor`).style.height=T($)*100+`%`),d(`value`).textContent=l.label?l.label(m):``,t.setAttribute(`aria-valuemin`,p),t.setAttribute(`aria-valuemax`,v),t.setAttribute(`aria-valuenow`,+m.toFixed(4)),t.setAttribute(`aria-valuetext`,l.format?l.format(m):String(m)),t.setAttribute(`aria-disabled`,String(F)),t.tabIndex=F?-1:0,t.querySelectorAll(`.vs-tick`).forEach(K=>K.classList.toggle(`current`,Math.abs(+K.dataset.value-m)<1e-6))}function w(h,K){if(h=i(h),h===m)return s();m=h,s(),K&&l.onInput?.(m)}function L(h){let K=d(`body`).getBoundingClientRect();w(p+C(1-(h.clientY-K.top)/K.height,0,1)*(v-p),!0)}t.addEventListener(`pointerdown`,h=>{F||(h.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(h.pointerId),I=!0,L(h))}),t.addEventListener(`pointermove`,h=>I&&L(h));for(let h of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(h,()=>I=!1);t.addEventListener(`keydown`,h=>{if(F)return;let K=l.keyStep||f,re={ArrowUp:K,ArrowRight:K,ArrowDown:-K,ArrowLeft:-K,PageUp:K*5,PageDown:-K*5};if(h.key in re)w(m+re[h.key],!0);else if(h.key===`Home`)w(p,!0);else if(h.key===`End`)w(v,!0);else return;h.preventDefault()});function te(h){d(`scale`).replaceChildren(...h.map(K=>{let re=c.createElement(`div`);return re.className=`vs-tick`+(K.label?` major`:``),re.style.bottom=T(K.value)*100+`%`,re.dataset.value=K.value,K.label&&re.append(Object.assign(c.createElement(`b`),{textContent:K.label})),re})),s()}return s(),{get value(){return m},set:h=>w(h,!1),setRange(h,K){p=h,v=K,m=i(m),s()},setLimit(h){h!==R&&(R=h,m=i(m),s())},setFloor(h){h!==$&&($=h,m=i(m),s())},setDisabled(h){h!==F&&(F=h,s())},setTicks:te}}function A(t,l){let p=String(l.value??``),v=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${l.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${l.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${l.saveLabel||`SAVE VALUE`}</button></div></div>`;let f=t.querySelector(`[data-entry]`),m=t.querySelector(`.keypad-error`),R=()=>f.textContent=p||`0`;function $(d){m.textContent=``,d===`CLR`?p=``:d===`⌫`?p=v?``:p.slice(0,-1):d===`±`?l.signed&&(p=p.startsWith(`-`)?p.slice(1):`-`+p):(v&&(p=p.startsWith(`-`)&&l.signed?`-`:``),d===`.`?!p.includes(`.`)&&(l.decimals??3)>0&&(p+=p.replace(`-`,``)?`.`:`0.`):p.replace(/[-.]/g,``).length<10&&(!p.includes(`.`)||p.split(`.`)[1].length<(l.decimals??3))&&(p+=d)),v=!1,R()}let F=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,l.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...F.map(d=>{if(!d)return c.createElement(`span`);let T=Object.assign(c.createElement(`button`),{type:`button`,textContent:d});return T.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),T.onclick=()=>$(d),d===`⌫`&&(T.style.gridColumn=`span 2`),T}));function I(){let d=Number(p),T=p===``||p===`-`||!Number.isFinite(d)?`Enter a number.`:l.validate?.(d);if(T)return m.textContent=T;l.onSave(d)}t.querySelector(`[data-save]`).onclick=I,t.querySelector(`[data-cancel]`).onclick=()=>l.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))$(d.key);else if(d.key===`Backspace`)$(`⌫`);else if(d.key===`-`&&l.signed)$(`±`);else if(d.key===`Enter`)I();else return;d.preventDefault()},R(),t.querySelector(`[data-save]`).focus()}function Y(t,l,p={}){t.setAttribute(`inputmode`,`none`);let v=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});v.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let f=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],m=v.querySelector(`.search-status`),R=()=>m.textContent=p.status?p.status():``;function $(s){let w=t.selectionStart??t.value.length,L=t.selectionEnd??t.value.length;t.setRangeText(s,w,L,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function F(){let s=t.selectionStart??t.value.length,w=t.selectionEnd??t.value.length;s===w&&s>0?t.setRangeText(``,s-1,w,`end`):s!==w&&t.setRangeText(``,s,w,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function I(s){if(s===`DONE`)return T();s===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?F():$(s===`SPACE`?` `:p.upper?s:s.toLowerCase())}v.querySelector(`.search-rows`).replaceChildren(...f.map(s=>{let w=Object.assign(c.createElement(`div`),{className:`search-row`});return w.replaceChildren(...[...s].map(L=>{let te=Object.assign(c.createElement(`button`),{type:`button`,textContent:L===`SPACE`?``:L});return te.dataset.key=L,te.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[L]||L),L===`DONE`&&(te.className=`primary`),te.addEventListener(`pointerdown`,h=>h.preventDefault()),te.addEventListener(`mousedown`,h=>h.preventDefault()),te.onclick=()=>I(L),te})),w})),l.after(v);function d(){!v.hidden||p.enabled&&!p.enabled()||(l.hidden=!0,v.hidden=!1,R())}function T(){v.hidden=!0,l.hidden=!1,t.blur(),p.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(R)),t.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),T())}),{show:d,hide:T,reset:()=>{v.hidden=!0,l.hidden=!1},element:v}}function Q(t){let l=r(t);l.open||l.showModal(),l.dispatchEvent(new Event(`opened`))}function V(){c.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>Q(t.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,l=>{l.target===t&&t.close()}))}function de(t,l$1,{onChange:p}={}){let v=Object.fromEntries(Object.entries(l$1).map(([I,d])=>[I,d.value])),f=t.querySelector(`.fields-view`),m$1=c.createElement(`div`);m$1.hidden=!0,f.after(m$1);let R=f.querySelector(`[data-error]`);function $(){m$1.hidden=!0,f.hidden=!1}function F(){for(let[I,d]of Object.entries(l$1))t.querySelector(`[data-field="${I}"] [data-value]`).textContent=d.format(v[I])}for(let[I,d]of Object.entries(l$1))t.querySelector(`[data-field="${I}"] [data-edit]`).onclick=()=>{R.textContent=``,f.hidden=!0,m$1.hidden=!1,A(m$1,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:v[I],onSave(T){v[I]=T,$(),F(),p?.(I,T)},onCancel:$}))};return t.addEventListener(`cancel`,I=>{m$1.hidden||(I.preventDefault(),$())}),t.addEventListener(`close`,$),F(),{values:v,paint:F,error:I=>R&&(R.textContent=I),closePad:$}}function S(t,l,p,v){let f=p,m=()=>t.querySelectorAll(`[${l}]`).forEach(R=>R.classList.toggle(`active`,R.getAttribute(l)===f));return t.querySelectorAll(`[${l}]`).forEach(R=>R.onclick=()=>{f=R.getAttribute(l),m(),v?.(f)}),m(),{get value(){return f}}}let g=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,P=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function Z(t,l,p,v){let f=c.createElement(`canvas`);f.width=t*p,f.height=l*p;let m=f.getContext(`2d`);m.scale(p,p);let R=7,$=()=>((R=R*16807%2147483647)-1)/2147483646,F=m.createRadialGradient(t/2,l/2,0,t/2,l/2,Math.hypot(t,l)/2);F.addColorStop(0,`#061428`),F.addColorStop(1,`#01050c`),m.fillStyle=F,m.fillRect(0,0,t,l);for(let[T,i,s,w]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let L=m.createRadialGradient(T*t,i*l,0,T*t,i*l,s*Math.max(t,l));L.addColorStop(0,w),L.addColorStop(1,`rgba(0, 0, 0, 0)`),m.fillStyle=L,m.fillRect(0,0,t,l)}let I=Math.round(t*l/(v*v*5)),d=v/16;for(let T=0;T<I;T++){let i=$();m.fillStyle=`rgba(${200+$()*55}, ${210+$()*45}, 255, ${.15+i*i*.7})`,m.beginPath(),m.arc($()*t,$()*l,(.3+i**3*1.2)*d,0,Math.PI*2),m.fill()}return f}function H(t){let l=10**Math.floor(Math.log10(t)),p=t/l;return(p<=1?1:p<=2?2:p<=2.5?2.5:p<=5?5:10)*l}function z(t,l,p,v){if(![...t,...l].every(Number.isFinite))return null;let f=l[0]-t[0],m=l[1]-t[1],R=0,$=1,F=[-f,f,-m,m],I=[t[0],p-t[0],t[1],v-t[1]];for(let d=0;d<4;d++){if(F[d]===0){if(I[d]<0)return null;continue}let T=I[d]/F[d];if(F[d]<0?R=Math.max(R,T):$=Math.min($,T),R>$)return null}return[t[0]+R*f,t[1]+R*m,t[0]+$*f,t[1]+$*m]}function O(t,l,{width:p,height:v,rem:f,avoid:m=[],keepClear:R=null}){let $=(d,T=400)=>`${T} ${d*f}px system-ui, -apple-system, "Segoe UI", sans-serif`,F=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let T=d.getBoundingClientRect();return{x:T.left,y:T.top,w:T.width,h:T.height}});for(let d of l)F.push({x:d.x-f*.45,y:d.y-f*.45,w:f*.9,h:f*.9});let I=f*1.05;l.sort((d,T)=>T.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of l){t.font=$(.84,500);let T=t.measureText(d.name).width;t.font=$(.76);let i=d.detail?t.measureText(d.detail).width:0,s=Math.max(T,i),w=d.detail?I*2:I,L=d.radius+f*.55,h=[[d.x+L,d.y-I*.75],[d.x-L-s,d.y-I*.75],[d.x-s/2,d.y-L-w],[d.x-s/2,d.y+L]].find(([me,q])=>me<f*.3||q<f*.3||me+s>p-f*.3||q+w>v-f*.3||m.some(D=>me<D.x+D.w&&me+s>D.x&&q<D.y+D.h&&q+w>D.y)||R&&!d.insideHub&&Math.hypot(C(R.cx,me,me+s)-R.cx,C(R.cy,q,q+w)-R.cy)<R.r?!1:!F.some(D=>me<D.x+D.w+f*.3&&me+s+f*.3>D.x&&q<D.y+D.h+f*.2&&q+w+f*.2>D.y));if(!h)continue;let[K,re]=h,Ae={x:K,y:re,w:s,h:w};F.push(Ae),d.contact&&(d.contact.labelBox=Ae),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=f*.35,t.font=$(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,K,re+I*.8),d.detail&&(t.font=$(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,K,re+I*1.82)),t.restore()}}function x(){c.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function U(){let t=new ze,l=p=>String(p).padStart(2,`0`);r(`stardate`).textContent=`${t.getFullYear()+500}.${l(t.getMonth()+1)}.${l(t.getDate())}`,r(`clock`).textContent=`${l(t.getHours())}:${l(t.getMinutes())}:${l(t.getSeconds())}`}return{$:r,clamp:C,rem:ee,say:ae,units:ne,unitFor:y,formatDistance:B,distanceWords:G,courseLabel:j,turnLabel:_,verticalSlider:J,keypad:A,searchKeyboard:Y,openDialog:Q,wireDialogs:V,fieldForm:de,segmented:S,angleFormat:g,numberFormat:P,buildStarfield:Z,niceStep:H,clipSegment:z,placeLabels:O,guardTouch:x,paintClock:U,startClock:k}})();N.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Oe=(function(){"use strict";let r=`xmps-demo-habitability`;function C(){try{let B=JSON.parse(Te.getItem(r)||`null`);return B&&typeof B.habitable==`boolean`?B:{habitable:!0}}catch{return{habitable:!0}}}function ee(B,G=``){let j=C();if(!(j.habitable===B&&(B||j.cause===G))){try{Te.setItem(r,JSON.stringify({habitable:B,cause:G,at:ze.now()}))}catch{}W()}}let k=null,X=null;function ae(){let B=c.createElement(`style`);B.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(B),k=c.createElement(`div`),k.className=`non-habitable`,k.id=`nonHabitable`,k.setAttribute(`role`,`alertdialog`),k.setAttribute(`aria-modal`,`true`),k.setAttribute(`aria-labelledby`,`nonHabitableTitle`),k.hidden=!0,k.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(k)}function W(){if(!k)return;let B=C();if(k.hidden=B.habitable,k.querySelector(`#nonHabitableCause`).textContent=B.cause?B.cause.toUpperCase():``,k.querySelectorAll(`button, a`).forEach(G=>G.remove()),X){let G=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});G.onclick=X,k.append(G)}else k.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));B.habitable||c.querySelectorAll(`dialog[open]`).forEach(G=>G.close())}let ne=!1;function y({onRestart:B}={}){X=B||X,k||ae(),ne||(ne=!0,Ee(`storage`,G=>{(G.key===r||G.key===null)&&W()})),W()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?y():Ee(`DOMContentLoaded`,()=>y())),{KEY:r,read:C,report:ee,watch:y}})();N.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var $e=(function(){"use strict";let r=typeof je<`u`&&je||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],C=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,ee=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,k=null,X=r[0].key;function ae(){let j=r.flatMap(_=>_.consoles.map(J=>J[0]));return Be.pathname.split(`/`).find(_=>j.includes(_))||``}function W(j,_={},J=``){let A=Object.assign(c.createElement(j),_);return J&&(A.innerHTML=J),A}function ne(){let j=r.find(A=>A.key===X),_=ae();k.querySelector(`h2`).textContent=j.name.toUpperCase(),k.querySelectorAll(`.qs-tabs button`).forEach(A=>A.setAttribute(`aria-selected`,String(A.dataset.division===X))),k.querySelector(`.qs-list`).replaceChildren(...j.consoles.map(([A,Y,Q])=>{let V=A===_?W(`div`,{className:`qs-here`},`<b>${Y} <em>YOU ARE HERE</em></b><span>${Q}</span>`):W(`a`,{href:`../${A}/index.html`},`<b>${Y}</b><span>${Q}</span>`);return V.setAttribute(`role`,`listitem`),V.dataset.console=A,A===_&&V.setAttribute(`aria-current`,`page`),V}))}function y(){k=W(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),k.setAttribute(`aria-labelledby`,`quickSwitchTitle`),k.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${ee}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${r.map(j=>`<button type="button" role="tab" data-division="${j.key}">${j.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,k.querySelector(`.mhead button`).addEventListener(`click`,()=>k.close()),k.querySelectorAll(`.qs-tabs button`).forEach(j=>j.addEventListener(`click`,()=>{X=j.dataset.division,ne()})),k.addEventListener(`click`,j=>{j.target===k&&k.close()}),c.body.appendChild(k)}function B(j){X=j,ne(),c.getElementById(`menuDialog`)?.close(),k.open||k.showModal()}function G(){let j=c.getElementById(`menuMain`);if(!j||j.querySelector(`.qs-menu`))return;c.head.appendChild(W(`style`,{textContent:C}));let _=ae(),J=W(`div`,{className:`qs-menu`});J.setAttribute(`role`,`group`),J.setAttribute(`aria-labelledby`,`quickSwitchHeading`),J.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let A of r){let Y=W(`button`,{type:`button`},`<b>${A.name}</b><span>${A.consoles.length} consoles</span>`);Y.dataset.division=A.key,Y.setAttribute(`aria-haspopup`,`dialog`),A.consoles.some(Q=>Q[0]===_)&&Y.classList.add(`qs-current`),Y.addEventListener(`click`,()=>B(A.key)),J.querySelector(`.qs-divisions`).appendChild(Y)}j.prepend(J),y()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,G):G(),{divisions:r,open:B}})();N.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var De=(function(){"use strict";let r=`fullscreenToggle`,C=`fullscreenNotice`,k={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},X=`
#${C} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${C}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,ae=c.documentElement,W=!1,ne=0,y=()=>c.fullscreenElement||c.webkitFullscreenElement||null,B=()=>y()!==null,G=()=>(typeof ae.requestFullscreen==`function`||typeof ae.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),j=()=>ae.requestFullscreen?ae.requestFullscreen({navigationUI:`hide`}):ae.webkitRequestFullscreen(),_=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),J=(z,O)=>{z&&typeof z.catch==`function`&&z.catch(O)};function A(z,O={},x=``){let U=Object.assign(c.createElement(z),O);return x&&(U.innerHTML=x),U}function Y(z,O=`info`){let x=c.getElementById(C);x||(x=A(`div`,{id:C}),c.body.appendChild(x)),x.setAttribute(`role`,O===`error`?`alert`:`status`),x.dataset.kind=O,x.textContent=z,x.hidden=!1,Le(ne),ne=we(()=>{x.hidden=!0},7e3)}function Q(){W&&(W=!1,Y(k.refused,`error`))}function V(){let z=c.getElementById(`menuDialog`);z?.open&&z.close()}function de(){if(V(),!G()){Y(k.unsupported,`error`);return}W=!0;try{J(j(),Q)}catch{Q()}}function S(){V();try{J(_(),()=>{})}catch{}}function g(){let z=c.getElementById(r);if(!z)return;let[O,x]=B()?k.exit:k.enter;z.querySelector(`b`).textContent=O,z.querySelector(`span`).textContent=x}function P(){B()&&W&&Y(k.on),W=!1,g()}function Z(){let z=c.getElementById(`menuMain`);if(!z||c.getElementById(r))return;c.head.appendChild(A(`style`,{textContent:X}));let O=A(`button`,{type:`button`,id:r},`<b></b><span></span>`);O.addEventListener(`click`,()=>B()?S():de());let x=z.querySelector(`:scope > .qs-menu`);x?x.after(O):z.prepend(O),g(),c.addEventListener(`fullscreenchange`,P),c.addEventListener(`webkitfullscreenchange`,P),c.addEventListener(`fullscreenerror`,Q),c.addEventListener(`webkitfullscreenerror`,Q)}return typeof Fe<`u`&&Fe.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,Z):Z()),{isFullscreen:B,supported:G}})();N.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Me=(function(){"use strict";let r=`mps-app-mode`,C=`mpsBackToStations`,k=new URL(`../`,Be.href),X=new URL(`app/`,k).href,ae=new Set([k.href,new URL(`index.html`,k).href]),W=g=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${g})`).matches;function ne(){return W(`standalone`)||navigator.standalone===!0?!0:W(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function y(){try{return Pe.getItem(r)===`1`}catch{return!1}}function B(){try{Pe.setItem(r,`1`)}catch{}}let G=g=>g.startsWith(k.href);function j(g){if(!g.href||g.id===C)return!1;let P=g.href.split(`#`)[0];return ae.has(P)?(g.href=X,g.removeAttribute(`target`),!0):g.target===`_blank`&&G(g.href)?(g.removeAttribute(`target`),!0):!1}let _=`
#${C} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${C}:hover, #${C}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${C} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function J(){let g=c.createElement(`a`);return g.id=C,g.href=X,g.setAttribute(`aria-label`,`Back to stations`),g.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,g}function A(g){if(g.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...g.childNodes].some(H=>H.nodeType===Node.TEXT_NODE&&H.textContent.trim()))return!0;let P=getComputedStyle(g);return(H=>H&&H!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(H))(P.backgroundColor)||P.backgroundImage!==`none`||parseFloat(P.borderTopWidth)>0||parseFloat(P.borderLeftWidth)>0}function Y(g,P,Z){if(g.left<0||g.top<0||g.right>innerWidth||g.bottom>innerHeight)return!0;let H=[g.left+2,(g.left+g.right)/2,g.right-2],z=[g.top+2,(g.top+g.bottom)/2,g.bottom-2];for(let O of H)for(let x of z)for(let U of c.elementsFromPoint(O,x)){if(U===P||P.contains(U)||Z&&U.contains(Z))continue;if(U===c.documentElement||U===c.body)break;let t=U.getBoundingClientRect();if(!(t.width>=innerWidth*.6||t.height>=innerHeight*.6)&&A(U))return!0}return!1}function Q(g){let P=[g,...g.querySelectorAll(`*`)].filter(x=>x!==g||x.childElementCount===0).filter(x=>x.matches(`img, svg, canvas`)||[...x.childNodes].some(U=>U.nodeType===Node.TEXT_NODE&&U.textContent.trim())).map(x=>x.getBoundingClientRect()).filter(x=>x.width&&x.height);if(!P.length)return g.getBoundingClientRect();let Z=Math.min(...P.map(x=>x.left)),H=Math.max(...P.map(x=>x.right)),z=Math.min(...P.map(x=>x.top)),O=Math.max(...P.map(x=>x.bottom));return{left:Z,right:H,top:z,bottom:O,width:H-Z,height:O-z}}function V(g){let P=g.offsetWidth,Z=g.offsetHeight,H=c.querySelector(`.brand`),z=[];if(H){let x=Q(H),U=Math.max(8,x.top+(x.height-Z)/2);z.push({left:x.right+8,top:U},{left:x.left-8-P,top:U})}z.push({left:8,top:innerHeight-Z-8},{left:8,top:8});for(let x of z){let U={left:x.left,top:x.top,right:x.left+P,bottom:x.top+Z};if(g.style.left=`${x.left}px`,g.style.top=`${x.top}px`,!Y(U,g,H))return x}let O=z[z.length-2];return g.style.left=`${O.left}px`,g.style.top=`${O.top}px`,O}function de(){B(),c.querySelectorAll(`a[href]`).forEach(j),c.addEventListener(`click`,Z=>{let H=Z.target instanceof Element?Z.target.closest(`a[href]`):null;H&&j(H)},!0);let g=c.createElement(`style`);g.textContent=_,c.head.appendChild(g);let P=J();c.body.appendChild(P),V(P),Ee(`load`,()=>V(P)),we(()=>V(P),600),Ee(`resize`,()=>V(P)),Ee(`orientationchange`,()=>we(()=>V(P),200))}let S=ne()||y();return S&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,de):de()),{active:S,picker:X}})();N.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var ge=(function(){"use strict";let r={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},C=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],ee=1e4,k=`shipsim.demo.combat`,X={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},ae=()=>({critical:{},places:Object.fromEntries(Object.entries(X).filter(([,i])=>i).map(([i])=>[i,{raised:!0,strength:ee}]))}),W=[],ne=C.map(i=>i.key),y=B();function B(){try{let i=JSON.parse(Te.getItem(k)||`null`);if(i&&typeof i==`object`)return{critical:i.critical||{},places:i.places||{}}}catch{}return ae()}function G(){try{Te.setItem(k,JSON.stringify(y))}catch{}j()}function j(){for(let i of W)try{i(y)}catch(s){console.error(s)}F()}Ce.addEventListener(`storage`,i=>{i.key===k&&(y=B(),j())});let _=i=>r[i]??i,J=i=>C.find(s=>s.key===i),A=i=>(y.critical[i]||[]).filter(s=>J(i)?.effects.includes(s)),Y=(i,s)=>A(i).includes(s),Q=i=>{let s=A(i);return s.length?`CRITICAL: ${s.map(_).join(`; `)}`:``},V=i=>i.filter(s=>A(s).length).map(s=>`CRITICAL \xB7 ${J(s).name}: ${A(s).map(_).join(`; `)}`);function de(i,s){let w=(s||[]).filter(L=>J(i)?.effects.includes(L));w.length?y.critical[i]=w:delete y.critical[i],G()}function S(i,s){let w=A(i);de(i,w.includes(s)?w.filter(L=>L!==s):[...w,s])}function g(){y.critical={},G()}function P(i,s=3){let w=y.places[i];return!w||!w.raised&&w.strength>=ee?null:{name:i,raised:!!w.raised,strength:w.strength,maxStrength:ee,radiusKm:s}}let Z=i=>{let s=`${Math.round(i.maxStrength>0?i.strength/i.maxStrength*100:0)}%`;return i.raised&&i.strength>0?`SHIELD UP ${s}`:i.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},H=i=>{let s=P(i);return!!s&&s.raised&&s.strength>0};function z(i,s,w=ee){y.places[i]={raised:!!s,strength:Math.max(0,Math.min(ee,w))},G()}function O(i,s=!1){i in X||(X[i]=!!s,s&&!(i in y.places)?(y.places[i]={raised:!0,strength:ee},G()):F())}function x(){y=ae(),G()}function U(i){return W.push(i),()=>W.splice(W.indexOf(i),1)}function t(i){ne=i.filter(J),F()}let l$2=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,p=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,f=``;function m$2(i,s={},w=``){let L=Object.assign(c.createElement(i),s);return w&&(L.innerHTML=w),L}function R(i){let s=m$2(`div`,{className:`dc-comp`+(A(i.key).length?` dc-hit`:``)});s.dataset.component=i.key,s.appendChild(m$2(`b`,{textContent:i.name.toUpperCase()}));let w=m$2(`div`,{className:`dc-effects`});for(let L of i.effects){let te=m$2(`button`,{type:`button`,textContent:_(L)});te.dataset.effect=L,te.setAttribute(`aria-pressed`,String(Y(i.key,L))),te.addEventListener(`click`,()=>S(i.key,L)),w.appendChild(te)}return s.appendChild(w),s}function $(i){let s=y.places[i]||{raised:!1,strength:ee},w=m$2(`div`,{className:`dc-comp`});w.dataset.place=i,w.appendChild(m$2(`b`,{textContent:`${i.toUpperCase()} \xB7 ${Z(m(l({},s),{maxStrength:ee}))}`}));let L=m$2(`div`,{className:`dc-effects`});for(let[te,h,K]of[[`Raise`,!0,ee],[`Drain`,!0,0],[`Lower`,!1,ee]]){let re=m$2(`button`,{type:`button`,textContent:te});re.dataset.shield=te.toLowerCase(),re.setAttribute(`aria-pressed`,String(!!s.raised===h&&s.strength===K)),re.addEventListener(`click`,()=>z(i,h,K)),L.appendChild(re)}return w.appendChild(L),w}function F(){if(!v)return;let i=JSON.stringify([y,ne,Object.keys(X)]);if(i===f)return;f=i;let s=v.querySelector(`.dc-list`),w=C.filter(h=>ne.includes(h.key)),L=C.filter(h=>!ne.includes(h.key)),te=[...new Set([...Object.keys(X),...Object.keys(y.places)])];s.replaceChildren(...w.map(R),...L.length?[m$2(`h3`,{textContent:w.length?`OTHER COMPONENTS`:`COMPONENTS`}),...L.map(R)]:[],m$2(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...te.map($))}function I(){F(),c.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function d(){let i=c.getElementById(`menuMain`);if(!i||i.querySelector(`#openCritical`))return;c.head.appendChild(m$2(`style`,{textContent:l$2})),v=m$2(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),v.setAttribute(`aria-labelledby`,`criticalTitle`),v.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${p}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelector(`#criticalClear`).addEventListener(`click`,g),v.querySelector(`#criticalReset`).addEventListener(`click`,()=>{y.places=ae().places,G()}),v.addEventListener(`click`,L=>{L.target===v&&v.close()}),c.body.appendChild(v);let s=m$2(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,I);let w=i.querySelector(`.qs-menu`);w?w.after(s):i.prepend(s)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,d):d();let T={EFFECTS:r,COMPONENTS:C,PLACE_MAX:ee,text:_,component:J,critical:A,has:Y,banner:Q,lines:V,set:de,toggle:S,clearCritical:g,placeShield:P,placeShieldText:Z,shielded:H,setPlaceShield:z,registerPlace:O,reset:x,onChange:U,page:t,open:I};return Ce.DemoCombat=T,T})();Ce.DemoCombat!==void 0&&(ge=Ce.DemoCombat),N.script(`CargoBay/cargobay.js`,{src:`cargobay.js?v=20261109`});var Ne=(function(){"use strict";let{$:r,say:C}=pe,ee=`Merlin`,k=1e5,X=2.5,ae=3,W={prepared:[`REQUEST PREPARED`,`info`],transmitted:[`AWAITING APPROVAL`,`warn`],approved:[`DELIVERY APPROVED`,`good`],refused:[`REQUEST REFUSED`,`bad`],delivered:[`DELIVERED`,`good`]},ne=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>`,y=(e,n)=>({item:e,quantity:n}),B=[{id:`4f2a91c0d35e4b7a9c21e08f6b14d2a7`,description:`Grain`,massKg:1800,lines:[y(`Wheat sacks`,40),y(`Barley sacks`,20)]},{id:`7c13e5b2a9f04d61b8e37c50d2a96f18`,description:`Luxury goods`,massKg:420,lines:[y(`Wine cases`,12),y(`Silk bolts`,30)]},{id:`9a8d0f47c26b4e15a3d98b71e4c05f2d`,description:`Refined ore`,massKg:2400,lines:[y(`Titanium ingots`,60)]},{id:`e61b2d93f47a4c08b5e26d19a3f87c40`,description:`Consumer goods`,massKg:650,lines:[y(`Ration packs`,200),y(`Data pads`,50)]}],G=[{id:B[0].id,description:`Grain`,massKg:1830,received:[y(`Wheat sacks`,42),y(`Barley sacks`,20)],contents:[y(`Wheat sacks`,42),y(`Barley sacks`,20)]},{id:B[1].id,description:`Luxury goods`,massKg:420,received:[y(`Wine cases`,12),y(`Silk bolts`,30)],contents:[y(`Wine cases`,10),y(`Silk bolts`,30)]},{id:B[2].id,description:`Refined ore`,massKg:2400,received:[y(`Titanium ingots`,60)],contents:[y(`Titanium ingots`,60)]},{id:`3b5c7e1a90d24f68a1c47e93b0d25a6e`,description:`Medical supplies`,massKg:310,received:[y(`Med kits`,24),y(`Hyposprays`,60)],contents:[y(`Med kits`,24),y(`Hyposprays`,58)]}],j=[{description:`Machine parts`,massKg:960,lines:[y(`Gearboxes`,8),y(`Bearings`,120)]},{description:`Water purifiers`,massKg:540,lines:[y(`Purifier units`,6),y(`Filter cartridges`,48)]},{description:`Seed stock`,massKg:280,lines:[y(`Seed drums`,16)]},{description:`Textiles`,massKg:350,lines:[y(`Cloth rolls`,40),y(`Thread spools`,200)]}],_=[{id:`SpaceStation:earth-station`,name:`Earth Orbital Station`,detail:`SPACE STATION`,km:3700,farKm:412e3},{id:`Settlement:terran-space-command`,name:`Terran Space Command`,detail:`SETTLEMENT · EARTH`,km:9800,farKm:418e3},{id:`SpaceStation:mars-station`,name:`Mars Orbital Station`,detail:`SPACE STATION`,km:783e5,farKm:779e5}],J={missionName:`Deliver cargo`,giver:`Atlas Bulk Transport`,status:`active`,pickupName:`Gliese Orbital Station`,dropOff:`SpaceStation:earth-station`,dropOffName:`Earth Orbital Station`},A=e=>JSON.parse(JSON.stringify(e)),Y,Q,V,de,S,g,P,Z=[],H={comms:!0,far:!1},z=100,O={kg:12e3,troops:0};function x(){for(let e of Z)Le(e);Z=[],Y=A(G),Q=new Map,V=[],de=1,S=null,g=!0,P=0,H.comms=!0,H.far=!1,O.kg=12e3,O.troops=0}let U=(e,n)=>e.trim().toLowerCase()===n.trim().toLowerCase(),t=(e,n)=>e.filter(a=>U(a.item,n)).reduce((a,u)=>a+u.quantity,0),l$3=(...e)=>{let n=[];for(let a of e.flat())n.some(u=>U(u,a.item))||n.push(a.item);return n},p=(e,n)=>l$3(e,n).map(a=>({item:a,stated:t(e,a),actual:t(n,a)})).filter(a=>Math.abs(a.stated-a.actual)>1e-9),v=()=>m(l({},J),{status:g?`active`:`complete`,crates:B}),f=()=>g?v():null,m$3=e=>H.far?e.farKm:e.km,R=e=>{let n=_.find(a=>a.id===e);return n?m$3(n):Infinity};function $(){let e=f(),n=new Set((e?.crates??[]).map(E=>E.id)),a=Y.map(E=>{let b=Q.get(E.id)??null;return{id:E.id,description:E.description,massKg:E.massKg,expected:n.has(E.id),inspected:!!b,received:E.received,inventory:b,findings:b?p(E.received,b):[]}}),u=[];if(e){let E=new Map(a.map(b=>[b.id,b]));for(let b of e.crates){let o=E.get(b.id);if(!o){u.push({crateId:b.id,kind:`missing`});continue}for(let M of l$3(b.lines,o.received))t(b.lines,M)!==t(o.received,M)&&u.push({crateId:b.id,kind:`quantity`,item:M})}for(let b of a)n.has(b.id)||u.push({crateId:b.id,kind:`unexpected`})}return{crates:a,orders:v(),differences:u,log:V,request:S}}function F(e){let n=Y.find(a=>a.id===e);if(!n)throw new Error(`Name a crate aboard (crate=id).`);return n}function I(e){let n=F(e);Q.set(n.id,A(n.contents))}function d(e,n,a,u,E){V.push({id:de++,crateId:e.id,description:e.description,item:n.trim(),stated:a,actual:u,note:E||null})}function T(e,n,a,u,E){let b=F(e);if(!n)throw new Error(`Say which item (item=…).`);let o=Q.has(b.id)?p(b.received,Q.get(b.id)).find(ie=>U(ie.item,n)):null,M=a??o?.stated??t(b.received,n),oe=u??o?.actual;if(oe==null)throw new Error(`Say what was counted (actual=n), or inspect the crate first.`);d(b,n,M,oe,E)}function i(e){let n=F(e);if(!Q.has(n.id))throw new Error(`Inspect the crate first.`);for(let a of p(n.received,Q.get(n.id)))V.some(u=>u.crateId===n.id&&U(u.item,a.item))||d(n,a.item,a.stated,a.actual,null)}function s(e){let n=V.length;if(V=V.filter(a=>a.id!==e),V.length===n)throw new Error(`No such logged discrepancy.`)}function w(e){if(S?.status===`transmitted`)throw new Error(`The request is with ${S.toName}: wait for their answer, or cancel it.`);let n=f(),a=e||n?.dropOff;if(!a)throw new Error(`Say who receives the cargo (to=Kind:key): there are no orders naming a drop-off.`);let u=n?new Set(n.crates.map(o=>o.id)):null,E=Y.filter(o=>!u||u.has(o.id));if(E.length===0)throw new Error(u?`None of the cargo the orders list is aboard.`:`There is no cargo aboard to deliver.`);let b=new Set(E.map(o=>o.id));S={id:Array.from({length:32},()=>`0123456789abcdef`[Math.floor(Math.random()*16)]).join(``),to:a,toName:_.find(o=>o.id===a)?.name??a,received:E.map(o=>({id:o.id,description:o.description,massKg:o.massKg,lines:A(o.received)})),inventory:E.filter(o=>Q.has(o.id)).map(o=>({id:o.id,description:o.description,massKg:o.massKg,lines:A(Q.get(o.id))})),log:A(V.filter(o=>b.has(o.crateId))),status:`prepared`,answer:null}}function L(){if(!S||S.status!==`prepared`&&S.status!==`refused`)throw new Error(S?`The request is already ${S.status}.`:`Prepare a delivery request first.`);if(!H.comms)throw new Error(`The communications array is offline: power it to transmit the request.`);S=m(l({},S),{status:`transmitted`,answer:null});let e=S.id;Z.push(we(()=>Ae(e),X*1e3))}function te(){if(!S)throw new Error(`There is no delivery request.`);S=null}let h=e=>`crate ${e.description} ${e.id.slice(0,8)}`;function K(e){if(R(e.to)>k)return`your ship is not within reach of us; come within ${k.toLocaleString(`en-US`)} km and transmit again.`;if(e.received.length===0)return`the request lists no cargo.`;let n=f();for(let a of e.received){let u=Y.find(b=>b.id===a.id);if(!u)return`${h(a)} is not aboard your ship.`;if(n&&n.crates.some(b=>b.id===a.id)&&n.dropOff!==e.to)return`${h(a)} is consigned to ${n.dropOffName}, not to us.`;let E=e.inventory.find(b=>b.id===a.id);if(!E)return`${h(a)} has not been inventoried: inspect it and prepare the request again.`;if(p(E.lines,u.contents).length>0)return`your inventory of ${h(a)} does not match our scan of it.`;for(let b of p(a.lines,E.lines))if(!e.log.some(o=>o.crateId===a.id&&U(o.item,b.item)))return`the discrepancy in ${h(a)} (${b.item}: manifest ${he(b.stated)}, counted ${he(b.actual)}) is not logged.`}return null}let re=(e,n,a)=>`${e} ${e===1?n:a??n+`s`}`;function Ae(e){if(!S||S.id!==e||S.status!==`transmitted`)return;let n=K(S);S=n?m(l({},S),{status:`refused`,answer:`${S.toName} to ${ee}: we cannot accept your delivery request \u2014 ${n}`}):m(l({},S),{status:`approved`,answer:`${S.toName} to ${ee}: delivery request approved \u2014 ${re(S.received.length,`crate`)}, ${re(S.log.length,`discrepancy`,`discrepancies`)} noted for the consignee. You are cleared to transport the cargo to us.`}),C(S.answer),ce()}function me(){if(S?.status!==`approved`)return;let e=S.id;C(`Transporting ${re(S.received.length,`crate`)} to ${S.toName}\u2026`),r(`transporterLink`).disabled=!0,Z.push(we(()=>{if(!S||S.id!==e||S.status!==`approved`)return;let n=new Set(S.received.map(a=>a.id));Y=Y.filter(a=>!n.has(a.id));for(let a of n)Q.delete(a);V=V.filter(a=>!n.has(a.crateId)),S=m(l({},S),{status:`delivered`}),r(`transporterLink`).disabled=!1,C(`Cargo delivered to ${S.toName}.`),ce()},ae*1e3))}let q={view:`expected`,selected:null,viewChosen:!1,receiver:null},D=e=>String(e??``).replace(/[&<>"']/g,n=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[n]),ue=e=>e.slice(0,8).toUpperCase(),he=e=>Number.isInteger(e)?String(e):e.toFixed(2),be=e=>`${Math.round(e).toLocaleString(`en-US`)} KG`,le,se=()=>le.crates,xe=()=>se().find(e=>e.id===q.selected)??null;function ye(e){try{return e(),ce(),!0}catch(n){return C(n.message),!1}}function ce(){le=$();let e=se();q.selected&&!e.some(n=>n.id===q.selected)&&(q.selected=null),!q.viewChosen&&!f()&&e.length>0&&q.view===`expected`&&(q.view=`received`),et(),tt(e),nt(e),rt(),at(),ct(),dt(le.log)}function Ie(e,n){e.dataset.level=n}function et(){let e=le.crates;r(`caption`).textContent=`CARGO BAY \xB7 ${e.length} CRATE${e.length===1?``:`S`} \xB7 ${be(e.reduce((b,o)=>b+o.massKg,0))}`;let n=le.orders;r(`ordersState`).textContent=n?n.status===`active`?`ORDERS \xB7 ${n.crates.length} CRATES`:`ORDERS ${n.status.toUpperCase()}`:`NO ORDERS`,Ie(r(`ordersBox`),n?n.status===`active`?`good`:`warn`:`off`);let a=le.request,[u,E]=a?W[a.status]??[a.status.toUpperCase(),`info`]:[`NO REQUEST`,`off`];r(`approvalState`).textContent=u,Ie(r(`approvalBox`),E)}function tt(e){let n=e.filter(o=>o.inspected).length;r(`crateCount`).textContent=String(e.length),r(`crateMass`).textContent=be(e.reduce((o,M)=>o+M.massKg,0)),r(`inspectedCount`).textContent=`${n} / ${e.length}`,r(`crateListCount`).textContent=String(e.length),r(`holdNote`).textContent=e.length===0?`HOLD EMPTY`:n===e.length?`ALL INSPECTED`:`${e.length-n} UNCHECKED`;let a=new Map;for(let o of e)a.set(o.description,(a.get(o.description)??0)+1);let u=Math.max(1,...a.values());r(`typeList`).innerHTML=a.size===0?`<p class="empty-note">No crates aboard. Beam cargo aboard from Transporter Control.</p>`:[...a.entries()].sort((o,M)=>M[1]-o[1]||o[0].localeCompare(M[0])).map(([o,M])=>`<div class="type-row" role="listitem"><span>${D(o)}</span><b>${M}</b><div class="bar"><i style="width:${M/u*100}%"></i></div></div>`).join(``);let E=!!f(),b=e.map(o=>{let M=[E?o.expected?`<i class="chip" data-level="info">ORDERED</i>`:`<i class="chip" data-level="warn">NOT ORDERED</i>`:``,o.inspected?o.findings.length?`<i class="chip" data-level="bad">${o.findings.length} FINDING${o.findings.length===1?``:`S`}</i>`:`<i class="chip" data-level="good">INSPECTED</i>`:`<i class="chip">UNCHECKED</i>`].join(``);return`<button type="button" class="crate" role="listitem" data-crate="${D(o.id)}" aria-selected="${o.id===q.selected}">${ne}<b>${D(o.description)}</b><span>${ue(o.id)} \xB7 ${be(o.massKg)} ${M}</span></button>`}).join(``);r(`crateList`).innerHTML!==b&&(r(`crateList`).innerHTML=b)}function nt(e){let n=O.kg>0,a=e.reduce((o,M)=>o+M.massKg,0)+O.troops*z;r(`holdCapacity`).textContent=n?be(O.kg):`NO LIMIT SET`,r(`holdAboard`).textContent=be(a);let u=n?O.kg-a:null;r(`holdRoom`).textContent=u===null?`—`:be(Math.max(0,u)),r(`holdRoom`).classList.toggle(`bad`,u!==null&&u<=0),r(`holdTroops`).textContent=String(O.troops);let E=r(`troopRow`),b=O.troops>0?`${O.troops} TROOP${O.troops===1?``:`S`} IN THE HOLD`:``;E.dataset.text!==b&&(E.dataset.text=b,E.replaceChildren(),E.hidden=!b,b&&E.append(b,Object.assign(c.createElement(`span`),{textContent:` · soldiers, no manifest`})))}let He=``;function rt(){let e=ge.critical(`transporter`),n=e.length?`${ge.component(`transporter`).name}: ${e.map(ge.text).join(`; `)}`:``;if(n===He)return;He=n;let a=r(`criticalBanner`);a.replaceChildren(),a.hidden=!n,n&&a.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${n}`)}function Ke(e,n=`QTY`){return e.length===0?`<p class="empty-note">No lines.</p>`:`<table class="lines"><thead><tr><th>ITEM</th><th class="n">${n}</th></tr></thead><tbody>${e.map(a=>`<tr><td>${D(a.item)}</td><td class="n">${he(a.quantity)}</td></tr>`).join(``)}</tbody></table>`}function Ue(e,n,a,u){return`<table class="lines"><thead><tr><th>ITEM</th><th class="n">${a}</th><th class="n">${u}</th></tr></thead><tbody>${l$3(e??[],n??[]).map(b=>{let o=e?t(e,b):null,M=n?t(n,b):null;return`<tr class="${o!==null&&M!==null&&Math.abs(o-M)>1e-9?`diff`:``}"><td>${D(b)}</td><td class="n${o===null?` none`:``}">${o===null?`—`:he(o)}</td><td class="n${M===null?` none`:``}">${M===null?`—`:he(M)}</td></tr>`}).join(``)||`<tr><td colspan="3" class="none">No lines.</td></tr>`}</tbody></table>`}function Ge(){let e=le.orders;if(!e)return`<div class="orders-head"><h3>No cargo orders</h3><p>Hail your organization from Communications and ask for a cargo mission: its orders bring the expected manifest here.</p></div>`;let n=e.status===`active`?`good`:`warn`;return`<div class="orders-head"><h3>${D(e.missionName)}</h3><i class="chip" data-level="${n}">${D(e.status.toUpperCase())}</i>
      <p>Orders from ${D(e.giver)} \xB7 ${e.crates.length} crate${e.crates.length===1?``:`s`} \xB7 ${be(e.crates.reduce((a,u)=>a+u.massKg,0))}</p>
      <div class="route"><span>${D(e.pickupName??`—`)}</span><i></i><span>${D(e.dropOffName??`—`)}</span></div></div>`}function at(){for(let a of c.querySelectorAll(`[data-view]`))a.setAttribute(`aria-selected`,String(a.dataset.view===q.view));for(let a of c.querySelectorAll(`[data-dock-view]`))a.dataset.active=String(a.dataset.dockView===q.view);let e=le.differences;r(`viewNote`).textContent=q.view===`compare`?f()?`${e.length} DIFFERENCE${e.length===1?``:`S`}`:`NO ORDERS TO COMPARE`:q.view===`crate`?xe()?ue(xe().id):`CHOOSE A CRATE`:``;let n=q.view===`expected`?ot():q.view===`received`?it():q.view===`compare`?st(e):lt();r(`viewBody`).innerHTML!==n&&(r(`viewBody`).innerHTML=n)}function ot(){let e=le.orders,n=new Set(se().map(u=>u.id)),a=(e?.crates??[]).map(u=>`<article class="mcard" data-level="${n.has(u.id)?``:`warn`}"><header><b>${D(u.description)}</b><small>${ue(u.id)}</small></header>
      <div>${n.has(u.id)?`<i class="chip" data-level="good">ABOARD</i>`:`<i class="chip" data-level="warn">NOT ABOARD</i>`}</div>${Ke(u.lines)}</article>`).join(``);return`${Ge()}${a?`<div class="manifest-grid">${a}</div>`:``}`}function it(){let e=se();return e.length===0?`<div class="orders-head"><h3>Nothing received</h3><p>Each crate brings the manifest it travels with when it is beamed aboard. Beam cargo aboard from Transporter Control.</p></div>`:`<div class="manifest-grid">${e.map(n=>`<article class="mcard"><header><b>${D(n.description)}</b><small>${ue(n.id)}</small></header>
      <div>${n.inspected?`<i class="chip" data-level="good">INSPECTED</i>`:`<i class="chip">UNCHECKED</i>`} ${f()&&!n.expected?`<i class="chip" data-level="warn">NOT ORDERED</i>`:``}</div>${Ke(n.received)}</article>`).join(``)}</div>`}function st(e){let n=f();if(!n)return`${Ge()}<div class="compare-summary">With no orders under way there is no expected manifest to compare. The received manifests are under RECEIVED.</div>`;let a=new Map(se().map(o=>[o.id,o])),u=[...n.crates.map(o=>o.id),...se().filter(o=>!o.expected).map(o=>o.id)];return`${e.length===0?`<div class="compare-summary" data-level="good">The expected manifest and the manifests received agree.</div>`:`<div class="compare-summary" data-level="warn">${e.length} difference${e.length===1?``:`s`}: ${[[`missing`,`not aboard`],[`unexpected`,`not ordered`],[`quantity`,`counts differ`]].map(([o,M])=>{let oe=e.filter(ie=>ie.kind===o).length;return oe?`${oe} ${M}`:``}).filter(Boolean).join(` · `)}</div>`}<div class="manifest-grid">${u.map(o=>{let M=n.crates.find(Se=>Se.id===o)??null,oe=a.get(o)??null,ie=e.filter(Se=>Se.crateId===o),mt=ie.some(Se=>Se.kind!==`quantity`)?`bad`:ie.length?`warn`:``,ut=oe?M?ie.length?`<i class="chip" data-level="warn">${ie.length} DIFFER${ie.length===1?`S`:``}</i>`:`<i class="chip" data-level="good">AGREES</i>`:`<i class="chip" data-level="bad">NOT ORDERED</i>`:`<i class="chip" data-level="bad">NOT ABOARD</i>`;return`<article class="mcard" data-level="${mt}" data-compare="${D(o)}"><header><b>${D((M??oe).description)}</b><small>${ue(o)}</small></header><div>${ut}</div>
        ${Ue(M?.lines??null,oe?.received??null,`EXPECTED`,`RECEIVED`)}</article>`}).join(``)}</div>`}function lt(){let e=xe();if(!e)return`<div class="orders-head"><h3>Choose a crate</h3><p>Pick a crate under CARGO ABOARD to inspect it: open it, count what is inside and compare that with its manifest.</p></div>`;let n=le.log.filter(E=>E.crateId===e.id),a=e.findings.filter(E=>!n.some(b=>U(b.item,E.item))),u=e.inspected?e.findings.length===0?`<div class="compare-summary" data-level="good">What is inside matches the crate's manifest.</div>`:`<div class="compare-summary" data-level="warn">${e.findings.length} discrepanc${e.findings.length===1?`y`:`ies`} found${a.length?` \xB7 ${a.length} not logged`:` · all logged`}: ${e.findings.map(E=>`${D(E.item)} ${he(E.stated)} \u2192 ${he(E.actual)}`).join(` · `)}</div>`:`<div class="compare-summary">Not inspected yet. INSPECT CRATE opens it and counts what is really inside.</div>`;return`<div class="crate-view"><div class="orders-head"><h3>${D(e.description)}</h3><i class="chip" data-level="${e.inspected?e.findings.length?`bad`:`good`:``}">${e.inspected?`INSPECTED`:`UNCHECKED`}</i>
      <p>Crate ${D(e.id)} \xB7 ${be(e.massKg)}${f()?e.expected?` · on the orders`:` · not on the orders`:``}</p></div>
      <div class="crate-actions"><button type="button" class="primary" data-action="inspect">${e.inspected?`INSPECT AGAIN`:`INSPECT CRATE`}</button>
      <button type="button" data-action="log-findings" ${a.length?``:`disabled`}>LOG ALL FINDINGS</button><button type="button" data-action="log">LOG DISCREPANCY\u2026</button></div>
      ${u}<div class="side-by-side"><article class="mcard"><header><b>MANIFEST VS INVENTORY</b></header>${Ue(e.received,e.inspected?e.inventory??[]:null,`MANIFEST`,`COUNTED`)}</article>
      <article class="mcard"><header><b>LOGGED FOR THIS CRATE</b><small>${n.length}</small></header>${n.length?n.map(We).join(``):`<p class="empty-note">Nothing logged.</p>`}</article></div></div>`}let We=e=>`<div class="log-entry" role="listitem"><b>${D(e.item)}: ${he(e.stated)} \u2192 ${he(e.actual)}</b><span>${D(e.description)} \xB7 ${ue(e.crateId)}</span>${e.note?`<em>${D(e.note)}</em>`:``}<button type="button" data-unlog="${e.id}" aria-label="Strike out">STRIKE</button></div>`;function dt(e){r(`logCount`).textContent=String(e.length);let n=e.length?e.map(We).join(``):`<p class="empty-note">No discrepancies logged. Inspect each crate and log what differs from its manifest.</p>`;r(`logList`).innerHTML!==n&&(r(`logList`).innerHTML=n)}function ct(){let e=le.request,n=f();r(`receiverName`).textContent=e?.toName??n?.dropOffName??`Choose when preparing`,r(`requestNote`).textContent=e?`REQUEST ${ue(e.id)}`:n?`FOR THE ORDERS`:`—`;let a=[`prepared`,`transmitted`,`approved`,`delivered`],u=e?e.status===`refused`?2:a.indexOf(e.status):-1;for(let oe of c.querySelectorAll(`#steps li`)){let ie=a.indexOf(oe.dataset.step);oe.dataset.done=String(u>ie||e?.status===`delivered`&&ie===u),oe.dataset.current=String(u===ie&&e?.status!==`delivered`&&e?.status!==`refused`),oe.dataset.refused=String(e?.status===`refused`&&ie===2),ie===2&&(oe.textContent=e?.status===`refused`?`REFUSED`:`APPROVED`)}r(`requestCrates`).textContent=e?String(e.received.length):`—`,r(`requestReceived`).textContent=e?`${e.received.length} OF ${e.received.length}`:`—`,r(`requestInventory`).textContent=e?`${e.inventory.length} OF ${e.received.length}`:`—`,r(`requestLog`).textContent=e?String(e.log.length):`—`;let E=r(`answer`);E.hidden=!e?.answer&&e?.status!==`transmitted`,E.textContent=e?.answer??(e?.status===`transmitted`?`Transmitted to ${e.toName}. Waiting for their answer\u2026`:``),Ie(E,e?.status===`approved`||e?.status===`delivered`?`good`:e?.status===`refused`?`bad`:`info`);let b=e?.status===`transmitted`,o=!!(e&&(e.status===`prepared`||e.status===`refused`));r(`prepareBtn`).disabled=b||se().length===0,r(`prepareBtn`).textContent=e&&e.status!==`delivered`?`PREPARE AGAIN`:`PREPARE REQUEST`,r(`transmitBtn`).disabled=!o,r(`cancelBtn`).disabled=!e,r(`dockPrepare`).disabled=b||se().length===0,r(`dockTransmit`).disabled=!o,r(`inspectBtn`).disabled=se().length===0,r(`logBtn`).disabled=se().length===0;let M=e?.status===`approved`;r(`transporterLink`).hidden=!M,r(`transmitBtn`).hidden=M,r(`requestActions`).dataset.approved=String(M)}function pt(){let e=_.map(u=>({id:u.id,name:u.name,detail:u.detail,distanceKm:m$3(u),orders:!1})).sort((u,E)=>u.distanceKm-E.distanceKm),n=f(),a=n&&e.find(u=>u.id===n.dropOff);return a&&(a.orders=!0,e.splice(e.indexOf(a),1),e.unshift(a)),e}function Ve(){let e=pt();(!q.receiver||!e.some(o=>o.id===q.receiver))&&(q.receiver=e[0]?.id??null),r(`receiverList`).innerHTML=e.map(o=>{let M=o.distanceKm<=k?`<i class="chip" data-level="good">IN REACH</i>`:`<i class="chip" data-level="warn">OUT OF REACH</i>`,oe=[o.orders?`DROP-OFF FOR THE ORDERS`:o.detail,pe.formatDistance(o.distanceKm)].filter(Boolean).join(` · `);return`<button type="button" class="place" data-receiver="${D(o.id)}" aria-pressed="${o.id===q.receiver}"><b>${D(o.name)}</b><small>${D(oe)}</small>${M}</button>`}).join(``);let n=f(),a=se().filter(o=>!n||o.expected),u=new Set(a.map(o=>o.id)),E=le.log.filter(o=>u.has(o.crateId)).length,b=a.reduce((o,M)=>o+M.findings.filter(oe=>!le.log.some(ie=>ie.crateId===M.id&&U(ie.item,oe.item))).length,0);r(`prepareSummary`).innerHTML=[[`CRATES`,`${a.length}${n?` (on the orders)`:``}`],[`RECEIVED MANIFESTS`,String(a.length)],[`INVENTORIED`,`${a.filter(o=>o.inspected).length} OF ${a.length}`],[`DISCREPANCIES LOGGED`,String(E)],[`FOUND, NOT LOGGED`,String(b)]].map(([o,M])=>`<div><dt>${o}</dt><dd>${D(M)}</dd></div>`).join(``)}function ke(e){q.view=e,q.viewChosen=!0,ce()}for(let e of c.querySelectorAll(`[data-view]`))e.onclick=()=>ke(e.dataset.view);for(let e of c.querySelectorAll(`[data-dock-view]`))e.onclick=()=>ke(e.dataset.dockView);r(`crateList`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-crate]`);n&&(q.selected=n.dataset.crate,ke(`crate`))});function Ye(){let e=xe()??se().find(n=>!n.inspected)??se()[0];if(!e)return C(`No crates aboard to inspect.`);q.selected=e.id,ke(`crate`),ye(()=>I(e.id))&&C(`${e.description} ${ue(e.id)} inspected.`)}r(`viewBody`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-unlog]`);if(n)return void ye(()=>s(Number(n.dataset.unlog)));let a=e.target.closest(`[data-action]`);if(!a||!xe())return;let u=xe();a.dataset.action===`inspect`?Ye():a.dataset.action===`log-findings`?ye(()=>i(u.id))&&C(`Findings logged.`):a.dataset.action===`log`&&Qe()}),r(`logList`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-unlog]`);n&&ye(()=>s(Number(n.dataset.unlog)))}),r(`inspectBtn`).onclick=Ye;function Qe(){let e=se();if(e.length===0)return C(`No crates aboard.`);let n=r(`logCrate`);n.innerHTML=e.map(a=>`<option value="${D(a.id)}">${D(a.description)} \xB7 ${ue(a.id)}</option>`).join(``),n.value=q.selected??e[0].id,Xe();for(let a of[`logItem`,`logStated`,`logActual`,`logNote`])r(a).value=``;r(`logError`).textContent=``,pe.openDialog(`logDialog`)}function Xe(){let e=se().find(n=>n.id===r(`logCrate`).value);r(`logItems`).innerHTML=l$3(e?.received??[],e?.inventory??[]).map(n=>`<option value="${D(n)}"></option>`).join(``)}r(`logCrate`).onchange=Xe,r(`logItem`).oninput=()=>{let e=se().find(a=>a.id===r(`logCrate`).value),n=r(`logItem`).value;e&&n&&!r(`logStated`).value&&(r(`logStated`).value=String(t(e.received,n))),e?.inspected&&n&&!r(`logActual`).value&&(r(`logActual`).value=String(t(e.inventory??[],n)))},r(`logBtn`).onclick=Qe,r(`logForm`).onsubmit=e=>{e.preventDefault();let n=r(`logCrate`).value,a=r(`logItem`).value.trim(),u=r(`logStated`).value,E=r(`logActual`).value,b=r(`logNote`).value.trim();if(!a||E===``){r(`logError`).textContent=`Name the item and what was counted.`;return}try{T(n,a.replace(/[,;=]/g,` `),u!==``?Number(u):null,Number(E),b)}catch(o){r(`logError`).textContent=o.message;return}r(`logDialog`).close(),ce(),C(`Discrepancy logged.`)};function Je(){if(se().length===0)return C(`There is no cargo aboard to deliver.`);Ve(),pe.openDialog(`prepareDialog`)}r(`receiverList`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-receiver]`);n&&(q.receiver=n.dataset.receiver,Ve())}),r(`prepareSave`).onclick=()=>{if(!q.receiver)return C(`Choose who receives the cargo.`);ye(()=>w(q.receiver))&&(r(`prepareDialog`).close(),C(`Delivery request prepared. Transmit it to the receiver.`))},r(`prepareBtn`).onclick=Je,r(`dockPrepare`).onclick=Je;let Ze=()=>{ye(L)&&C(`Delivery request transmitted to ${S.toName}.`)};r(`transmitBtn`).onclick=Ze,r(`dockTransmit`).onclick=Ze,r(`cancelBtn`).onclick=()=>ye(te),r(`transporterLink`).onclick=me;function qe(e){r(`menuMain`).hidden=e!==`main`,r(`demoControls`).hidden=e!==`demo`,r(`menuBack`).hidden=e===`main`,r(`menuTitle`).textContent=e===`main`?`MENU`:`DEMO CONTROLS`}function Re(){for(let e of c.querySelectorAll(`[data-hold]`))e.setAttribute(`aria-pressed`,String(Number(e.dataset.hold)===O.kg));for(let e of c.querySelectorAll(`[data-troops]`))e.setAttribute(`aria-pressed`,String(Number(e.dataset.troops)===O.troops));r(`ordersActive`).checked=g,r(`commsPowered`).checked=H.comms,r(`shipFar`).checked=H.far}r(`menuBtn`).onclick=()=>{qe(`main`),pe.openDialog(`menuDialog`)},r(`openDemoControls`).onclick=()=>{Re(),qe(`demo`)},r(`menuBack`).onclick=()=>qe(`main`),r(`ordersActive`).onchange=e=>{g=e.target.checked,ce()},r(`commsPowered`).onchange=e=>{H.comms=e.target.checked},r(`shipFar`).onchange=e=>{H.far=e.target.checked};for(let e of c.querySelectorAll(`[data-hold]`))e.onclick=()=>{O.kg=Number(e.dataset.hold),Re(),ce()};for(let e of c.querySelectorAll(`[data-troops]`))e.onclick=()=>{O.troops=Number(e.dataset.troops),Re(),ce()};return r(`addCrate`).onclick=()=>{let e=j[P++%j.length],n=Array.from({length:32},()=>`0123456789abcdef`[Math.floor(Math.random()*16)]).join(``),a=A(e.lines);P%2===0&&(a[0].quantity-=1),Y.push({id:n,description:e.description,massKg:e.massKg,received:A(e.lines),contents:a}),ce(),C(`${e.description} ${ue(n)} beamed aboard with its manifest.`)},r(`resetDemo`).onclick=()=>{x(),r(`transporterLink`).disabled=!1,Object.assign(q,{view:`expected`,selected:null,viewChosen:!1,receiver:null}),Re(),ce(),C(`Demo reset.`)},pe.wireDialogs(),pe.startClock(),x(),ce(),ge.page([`transporter`]),ge.onChange(()=>ce()),{state:()=>({ui:l({},q),bay:$()}),settings:H,hold:O,select:e=>{q.selected=e,ke(`crate`)}}})();return{ConsoleUI:[()=>pe,r=>{pe=r}],Habitability:[()=>Oe,r=>{Oe=r}],QuickSwitch:[()=>$e,r=>{$e=r}],FullscreenMenu:[()=>De,r=>{De=r}],AppShell:[()=>Me,r=>{Me=r}],DemoCombat:[()=>ge,r=>{ge=r}],CargoBay:[()=>Ne,r=>{Ne=r}]}}export{qt as background,zt as css,Nt as folder,jt as markup,Pt as rootAttributes,Ht as run,Ft as scripts,It as slug,Bt as webgl};