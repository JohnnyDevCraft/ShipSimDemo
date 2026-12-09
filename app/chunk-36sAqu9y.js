import{n as m,t as l}from"./main-3FGQLQWZ.js";var $e=`Battery`;var ze=`battery`;var He=!1;var je=!1;var We={class:`battery`};var Ge=`/* Shared/console.css */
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
  left: calc(var(--pad) * 2 + var(--left-w)); top: calc(var(--top-h) + 0.5rem);
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(100dvh - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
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
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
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
</dialog>`;var Ke=[`Shared/console-ui.js`,`Battery/battery.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function Ve(O){var re=O.globals.window;O.globals.self;O.globals.globalThis;O.globals.top;O.globals.parent;var c=O.globals.document,le=O.globals.location;O.globals.history;var ie=O.globals.localStorage,he=O.globals.sessionStorage,oe=O.globals.setTimeout,ge=O.globals.setInterval,fe=O.globals.clearTimeout;O.globals.clearInterval;var be=O.globals.requestAnimationFrame;O.globals.cancelAnimationFrame;var ne=O.globals.addEventListener;O.globals.removeEventListener;O.globals.dispatchEvent;O.globals.open;O.globals.Audio;O.globals.AudioContext;O.globals.webkitAudioContext;O.globals.fetch;var we=O.globals.performance,ve=O.globals.Date;O.globals.MPS_CLOCK;var ye=O.globals.MPS_STATIONS,xe=O.globals.MPS_DISPLAY;O.globals.module;O.globals.exports;O.globals.define;var ee,de,ce,ue,me,pe,te;O.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var ee=(function(){"use strict";let l$1=e=>c.getElementById(e),A=(e,s,m)=>Math.min(m,Math.max(s,e)),G=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function f(){z(),ge(z,1e3)}let C=null;function q(e){let s=l$1(`notice`);s.textContent!==e&&(s.textContent=e),s.classList.add(`show`),fe(C),C=oe(()=>s.classList.remove(`show`),4500)}let D=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,Y={LY:D,BKM:1e9,MKM:1e6,KM:1};function N(e){return e>=D*.01?`LY`:e>=1e9?`BKM`:e>=1e6?`MKM`:`KM`}function L(e){let s=N(e),m=e/Y[s];return(m>=100?m.toLocaleString(void 0,{maximumFractionDigits:0}):m.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:s===`LY`?3:1}))+` `+s}function U(e){let s=N(e),m=e/Y[s],g={LY:m===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[s];return m.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:s===`LY`?3:1})+` `+g}let S=e=>NavWorld.courseLabel(e),v=e=>NavWorld.turnLabel(Math.abs(e)<.05?0:e);function t(e,s){let{min:m,max:g,step:y}=s,p=s.value,E=Infinity,T=-Infinity,P=!1,R=!1;e.tabIndex=0,e.setAttribute(`role`,`slider`),e.setAttribute(`aria-orientation`,`vertical`),e.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let a=u=>e.querySelector(`.vs-`+u),x=u=>g===m?0:(u-m)/(g-m);function r(u){let w=y?Math.round((u-m)/y)*y+m:u;return A(+w.toFixed(6),Math.max(m,T),Math.min(g,E))}function i(){let u=x(p)*100;a(`thumb`).style.bottom=u+`%`,a(`fill`).style.height=u+`%`,a(`limit`).hidden=!(E<g),E<g&&(a(`limit`).style.height=(1-x(E))*100+`%`),a(`floor`).hidden=!(T>m),T>m&&(a(`floor`).style.height=x(T)*100+`%`),a(`value`).textContent=s.label?s.label(p):``,e.setAttribute(`aria-valuemin`,m),e.setAttribute(`aria-valuemax`,g),e.setAttribute(`aria-valuenow`,+p.toFixed(4)),e.setAttribute(`aria-valuetext`,s.format?s.format(p):String(p)),e.setAttribute(`aria-disabled`,String(P)),e.tabIndex=P?-1:0,e.querySelectorAll(`.vs-tick`).forEach(w=>w.classList.toggle(`current`,Math.abs(+w.dataset.value-p)<1e-6))}function n(u,w){if(u=r(u),u===p)return i();p=u,i(),w&&s.onInput?.(p)}function d(u){let w=a(`body`).getBoundingClientRect();n(m+A(1-(u.clientY-w.top)/w.height,0,1)*(g-m),!0)}e.addEventListener(`pointerdown`,u=>{P||(u.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(u.pointerId),R=!0,d(u))}),e.addEventListener(`pointermove`,u=>R&&d(u));for(let u of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(u,()=>R=!1);e.addEventListener(`keydown`,u=>{if(P)return;let w=s.keyStep||y,j={ArrowUp:w,ArrowRight:w,ArrowDown:-w,ArrowLeft:-w,PageUp:w*5,PageDown:-w*5};if(u.key in j)n(p+j[u.key],!0);else if(u.key===`Home`)n(m,!0);else if(u.key===`End`)n(g,!0);else return;u.preventDefault()});function k(u){a(`scale`).replaceChildren(...u.map(w=>{let j=c.createElement(`div`);return j.className=`vs-tick`+(w.label?` major`:``),j.style.bottom=x(w.value)*100+`%`,j.dataset.value=w.value,w.label&&j.append(Object.assign(c.createElement(`b`),{textContent:w.label})),j})),i()}return i(),{get value(){return p},set:u=>n(u,!1),setRange(u,w){m=u,g=w,p=r(p),i()},setLimit(u){u!==E&&(E=u,p=r(p),i())},setFloor(u){u!==T&&(T=u,p=r(p),i())},setDisabled(u){u!==P&&(P=u,i())},setTicks:k}}function o(e,s){let m=String(s.value??``),g=!0;e.innerHTML=`<div class="keypad"><div class="keypad-label">${s.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${s.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${s.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=e.querySelector(`[data-entry]`),p=e.querySelector(`.keypad-error`),E=()=>y.textContent=m||`0`;function T(a){p.textContent=``,a===`CLR`?m=``:a===`⌫`?m=g?``:m.slice(0,-1):a===`±`?s.signed&&(m=m.startsWith(`-`)?m.slice(1):`-`+m):(g&&(m=m.startsWith(`-`)&&s.signed?`-`:``),a===`.`?!m.includes(`.`)&&(s.decimals??3)>0&&(m+=m.replace(`-`,``)?`.`:`0.`):m.replace(/[-.]/g,``).length<10&&(!m.includes(`.`)||m.split(`.`)[1].length<(s.decimals??3))&&(m+=a)),g=!1,E()}let P=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,s.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];e.querySelector(`.keypad-keys`).replaceChildren(...P.map(a=>{if(!a)return c.createElement(`span`);let x=Object.assign(c.createElement(`button`),{type:`button`,textContent:a});return x.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[a]||a),x.onclick=()=>T(a),a===`⌫`&&(x.style.gridColumn=`span 2`),x}));function R(){let a=Number(m),x=m===``||m===`-`||!Number.isFinite(a)?`Enter a number.`:s.validate?.(a);if(x)return p.textContent=x;s.onSave(a)}e.querySelector(`[data-save]`).onclick=R,e.querySelector(`[data-cancel]`).onclick=()=>s.onCancel(),e.onkeydown=a=>{if(/^[0-9.]$/.test(a.key))T(a.key);else if(a.key===`Backspace`)T(`⌫`);else if(a.key===`-`&&s.signed)T(`±`);else if(a.key===`Enter`)R();else return;a.preventDefault()},E(),e.querySelector(`[data-save]`).focus()}function H(e,s,m={}){e.setAttribute(`inputmode`,`none`);let g=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});g.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=g.querySelector(`.search-status`),E=()=>p.textContent=m.status?m.status():``;function T(i){let n=e.selectionStart??e.value.length,d=e.selectionEnd??e.value.length;e.setRangeText(i,n,d,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function P(){let i=e.selectionStart??e.value.length,n=e.selectionEnd??e.value.length;i===n&&i>0?e.setRangeText(``,i-1,n,`end`):i!==n&&e.setRangeText(``,i,n,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function R(i){if(i===`DONE`)return x();i===`CLEAR`?(e.value=``,e.dispatchEvent(new Event(`input`,{bubbles:!0}))):i===`⌫`?P():T(i===`SPACE`?` `:m.upper?i:i.toLowerCase())}g.querySelector(`.search-rows`).replaceChildren(...y.map(i=>{let n=Object.assign(c.createElement(`div`),{className:`search-row`});return n.replaceChildren(...[...i].map(d=>{let k=Object.assign(c.createElement(`button`),{type:`button`,textContent:d===`SPACE`?``:d});return k.dataset.key=d,k.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[d]||d),d===`DONE`&&(k.className=`primary`),k.addEventListener(`pointerdown`,u=>u.preventDefault()),k.addEventListener(`mousedown`,u=>u.preventDefault()),k.onclick=()=>R(d),k})),n})),s.after(g);function a(){!g.hidden||m.enabled&&!m.enabled()||(s.hidden=!0,g.hidden=!1,E())}function x(){g.hidden=!0,s.hidden=!1,e.blur(),m.onDone?.()}return e.addEventListener(`focus`,a),e.addEventListener(`click`,a),e.addEventListener(`input`,()=>queueMicrotask(E)),e.addEventListener(`keydown`,i=>{i.key===`Enter`&&(i.preventDefault(),x())}),{show:a,hide:x,reset:()=>{g.hidden=!0,s.hidden=!1},element:g}}function K(e){let s=l$1(e);s.open||s.showModal(),s.dispatchEvent(new Event(`opened`))}function W(){c.querySelectorAll(`[data-open]`).forEach(e=>e.onclick=()=>K(e.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(e=>e.addEventListener(`click`,s=>{s.target===e&&e.close()}))}function _(e,s,{onChange:m$1}={}){let g=Object.fromEntries(Object.entries(s).map(([R,a])=>[R,a.value])),y=e.querySelector(`.fields-view`),p=c.createElement(`div`);p.hidden=!0,y.after(p);let E=y.querySelector(`[data-error]`);function T(){p.hidden=!0,y.hidden=!1}function P(){for(let[R,a]of Object.entries(s))e.querySelector(`[data-field="${R}"] [data-value]`).textContent=a.format(g[R])}for(let[R,a]of Object.entries(s))e.querySelector(`[data-field="${R}"] [data-edit]`).onclick=()=>{E.textContent=``,y.hidden=!0,p.hidden=!1,o(p,m(l({},a),{unit:typeof a.unit==`function`?a.unit():a.unit,value:g[R],onSave(x){g[R]=x,T(),P(),m$1?.(R,x)},onCancel:T}))};return e.addEventListener(`cancel`,R=>{p.hidden||(R.preventDefault(),T())}),e.addEventListener(`close`,T),P(),{values:g,paint:P,error:R=>E&&(E.textContent=R),closePad:T}}function V(e,s,m,g){let y=m,p=()=>e.querySelectorAll(`[${s}]`).forEach(E=>E.classList.toggle(`active`,E.getAttribute(s)===y));return e.querySelectorAll(`[${s}]`).forEach(E=>E.onclick=()=>{y=E.getAttribute(s),p(),g?.(y)}),p(),{get value(){return y}}}let h=e=>(e<0?`−`:``)+Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,B=e=>e.toLocaleString(void 0,{maximumFractionDigits:4});function I(e,s,m,g){let y=c.createElement(`canvas`);y.width=e*m,y.height=s*m;let p=y.getContext(`2d`);p.scale(m,m);let E=7,T=()=>((E=E*16807%2147483647)-1)/2147483646,P=p.createRadialGradient(e/2,s/2,0,e/2,s/2,Math.hypot(e,s)/2);P.addColorStop(0,`#061428`),P.addColorStop(1,`#01050c`),p.fillStyle=P,p.fillRect(0,0,e,s);for(let[x,r,i,n]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let d=p.createRadialGradient(x*e,r*s,0,x*e,r*s,i*Math.max(e,s));d.addColorStop(0,n),d.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=d,p.fillRect(0,0,e,s)}let R=Math.round(e*s/(g*g*5)),a=g/16;for(let x=0;x<R;x++){let r=T();p.fillStyle=`rgba(${200+T()*55}, ${210+T()*45}, 255, ${.15+r*r*.7})`,p.beginPath(),p.arc(T()*e,T()*s,(.3+r**3*1.2)*a,0,Math.PI*2),p.fill()}return y}function $(e){let s=10**Math.floor(Math.log10(e)),m=e/s;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*s}function M(e,s,m,g){if(![...e,...s].every(Number.isFinite))return null;let y=s[0]-e[0],p=s[1]-e[1],E=0,T=1,P=[-y,y,-p,p],R=[e[0],m-e[0],e[1],g-e[1]];for(let a=0;a<4;a++){if(P[a]===0){if(R[a]<0)return null;continue}let x=R[a]/P[a];if(P[a]<0?E=Math.max(E,x):T=Math.min(T,x),E>T)return null}return[e[0]+E*y,e[1]+E*p,e[0]+T*y,e[1]+T*p]}function F(e,s,{width:m,height:g,rem:y,avoid:p=[],keepClear:E=null}){let T=(a,x=400)=>`${x} ${a*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,P=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(a=>{let x=a.getBoundingClientRect();return{x:x.left,y:x.top,w:x.width,h:x.height}});for(let a of s)P.push({x:a.x-y*.45,y:a.y-y*.45,w:y*.9,h:y*.9});let R=y*1.05;s.sort((a,x)=>x.priority-a.priority),e.textAlign=`left`,e.textBaseline=`alphabetic`;for(let a of s){e.font=T(.84,500);let x=e.measureText(a.name).width;e.font=T(.76);let r=a.detail?e.measureText(a.detail).width:0,i=Math.max(x,r),n=a.detail?R*2:R,d=a.radius+y*.55,u=[[a.x+d,a.y-R*.75],[a.x-d-i,a.y-R*.75],[a.x-i/2,a.y-d-n],[a.x-i/2,a.y+d]].find(([X,Q])=>X<y*.3||Q<y*.3||X+i>m-y*.3||Q+n>g-y*.3||p.some(Z=>X<Z.x+Z.w&&X+i>Z.x&&Q<Z.y+Z.h&&Q+n>Z.y)||E&&!a.insideHub&&Math.hypot(A(E.cx,X,X+i)-E.cx,A(E.cy,Q,Q+n)-E.cy)<E.r?!1:!P.some(Z=>X<Z.x+Z.w+y*.3&&X+i+y*.3>Z.x&&Q<Z.y+Z.h+y*.2&&Q+n+y*.2>Z.y));if(!u)continue;let[w,j]=u,J={x:w,y:j,w:i,h:n};P.push(J),a.contact&&(a.contact.labelBox=J),e.save(),e.shadowColor=`rgba(0, 0, 0, 0.9)`,e.shadowBlur=y*.35,e.font=T(.84,500),e.fillStyle=`#eef7ff`,e.fillText(a.name,w,j+R*.8),a.detail&&(e.font=T(.76),e.fillStyle=`#9fbad1`,e.fillText(a.detail,w,j+R*1.82)),e.restore()}}function b(){c.addEventListener(`contextmenu`,e=>{e.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&e.preventDefault()})}function z(){let e=new ve,s=m=>String(m).padStart(2,`0`);l$1(`stardate`).textContent=`${e.getFullYear()+500}.${s(e.getMonth()+1)}.${s(e.getDate())}`,l$1(`clock`).textContent=`${s(e.getHours())}:${s(e.getMinutes())}:${s(e.getSeconds())}`}return{$:l$1,clamp:A,rem:G,say:q,units:Y,unitFor:N,formatDistance:L,distanceWords:U,courseLabel:S,turnLabel:v,verticalSlider:t,keypad:o,searchKeyboard:H,openDialog:K,wireDialogs:W,fieldForm:_,segmented:V,angleFormat:h,numberFormat:B,buildStarfield:I,niceStep:$,clipSegment:M,placeLabels:F,guardTouch:b,paintClock:z,startClock:f}})();O.script(`Battery/battery.js`,{src:`battery.js?v=20261109`});var de=(function(){"use strict";let{$:l$2,say:A,fieldForm:G,numberFormat:f}=ee,C=1e4,q=2e3,D=.1,Y=10,N=10,L=[0,8e3,9e3,9500,9700,1e4],U=300,S=(n,d=1)=>n.toLocaleString(void 0,{minimumFractionDigits:d,maximumFractionDigits:d}),v=n=>S(n)+` PU`,t={battery:8600,recharge:!0,busPower:!0,reactorOnline:!0,reactorOutput:67.6,load:86,docked:!1,attached:!1,attachRemaining:0,sync:`off`,syncRemaining:0},o={},H=()=>typeof te>`u`?null:te,K=()=>H()?.critical(`battery`)??[],W=n=>K().includes(n),_=n=>H()?.text(n)??n,V=()=>t.attached&&(t.sync===`on`||t.sync===`disconnecting`),h=n=>L.findIndex(d=>n<d),B=n=>{let d=h(n);return d<1?0:(L[d]-L[d-1])/U};function I(){t.docked&&!t.attached&&t.attachRemaining>0&&(t.attachRemaining=Math.max(0,t.attachRemaining-D),t.attachRemaining<.001&&(t.attachRemaining=0,t.attached=!0)),t.sync===`disconnecting`&&(t.syncRemaining=Math.max(0,t.syncRemaining-D),t.syncRemaining<.001&&(t.syncRemaining=0,t.sync=`off`));let n=t.reactorOnline?Math.max(0,t.reactorOutput):0,d=Math.min(n,t.load),k=Math.max(0,n-t.load),u=Math.max(0,t.load-n),w=Math.max(0,C-t.battery)/D,j=t.recharge&&!W(`cannot-recharge`),J=j&&V()?Math.min(B(t.battery),w):0;w-=J;let X=j?Math.min(k,Math.max(0,w)):0;t.battery=Math.min(C,t.battery+(J+X)*D);let Q=t.busPower&&!W(`cannot-supply`)?Math.min(u,Math.max(0,t.battery-q)/D):0;t.battery=Math.max(0,t.battery-Q*D);let Z=Math.max(0,u-Q);o={reactor:n,direct:d,surplus:k,shortfall:u,fromStation:J,fromReactor:X,charging:J+X,toBus:Q,unmet:Z,spare:k-X,net:J+X-Q}}function $(){return t.battery<=.5?[`EMPTY`,`bad`]:o.toBus>.05&&o.net<-.05?[`SUPPORTING BUS`,`busy`]:o.charging>.05?[`CHARGING`,`ok`]:t.battery>=C-.5?[`FULL`,`ok`]:t.battery<=2000.5&&o.shortfall>0?[`AT RESERVE`,`warn`]:[`STANDBY`,`off`]}let M=n=>{if(!Number.isFinite(n))return`—`;let d=Math.round(n),k=Math.floor(d/3600),u=Math.floor(d%3600/60),w=d%60;return k?`${k} h ${String(u).padStart(2,`0`)} min`:u?`${u} min ${String(w).padStart(2,`0`)} s`:`${w} s`};function F(){return o.net>.05?[`TIME TO FULL`,M((C-t.battery)/o.net)]:o.net<-.05?[`TIME TO RESERVE`,M((t.battery-q)/-o.net)]:[`TIME`,t.battery>=C-.5?`Full`:`Holding`]}function b(){return t.docked?t.attached?t.sync===`on`?`On`:t.sync===`disconnecting`?`Disconnecting \xB7 ${Math.ceil(t.syncRemaining)} s`:`Off`:`Umbilical attaching \xB7 ${Math.ceil(t.attachRemaining)} s`:`Not docked`}function z(){return o.unmet>.05?W(`cannot-supply`)?[`Ship load not met: ${v(o.unmet)} short. ${_(`cannot-supply`)} until it is fully repaired.`,`bad`]:t.busPower?t.battery<=2000.5?[`Ship load not met: ${v(o.unmet)} short. The battery is at its ${f(q)} PU\xB7s reserve, kept for reactor startup and shutdown.`,`bad`]:[`Ship load not met: ${v(o.unmet)} short.`,`bad`]:[`Ship load not met: ${v(o.unmet)} short. Bus power from the battery is off.`,`bad`]:W(`cannot-recharge`)&&(o.surplus>.05||V())&&t.battery<C-.5?[`${_(`cannot-recharge`)} until it is fully repaired: nothing charges it.`,`warn`]:!t.recharge&&(o.surplus>.05||V())&&t.battery<C-.5?[`Recharge is off: ${o.surplus>.05?v(o.surplus)+` of reactor surplus`:`station power`} is not charging the battery.`,`warn`]:o.fromStation>.05?[`Charging from station power: stage ${h(t.battery)} of 5, to ${L[h(t.battery)]/100}%.`,`ok`]:o.toBus>.05?[`The battery is supporting the bus with ${v(o.toBus)} \xB7 ${F()[1]} to reserve.`,`busy`]:o.fromReactor>.05?[`Charging from reactor surplus: ${v(o.fromReactor)}.`,`ok`]:t.battery>=C-.5?[`Battery full.`,`ok`]:!t.reactorOnline&&!V()?[`Reactor offline and no station power: nothing can charge the battery.`,`warn`]:[`Battery on standby.`,`off`]}let e=(n,d)=>{let k=l$2(n);k.textContent!==d&&(k.textContent=d)},s={direct:0,surplus:0,station:0,charge:0,bus:0};function m$2(){let n=t.battery/C,[d]=$();l$2(`cellFill`).setAttribute(`height`,String(400*n)),l$2(`cellFill`).setAttribute(`y`,String(260+400*(1-n))),l$2(`cellFill`).dataset.level=n<=.201?`reserve`:n<.4?`low`:`ok`,e(`cellPercent`,S(n*100)+`%`),e(`cellEnergy`,f(Math.round(t.battery))+` PU·s`),e(`cellState`,d),l$2(`reactorBox`).dataset.on=String(t.reactorOnline),e(`reactorState`,t.reactorOnline?`ONLINE`:`OFFLINE`),e(`reactorOut`,t.reactorOnline?v(o.reactor):`0.0 PU`),l$2(`stationBox`).dataset.state=V()?`power`:t.docked?`docked`:`away`,e(`stationDock`,t.docked?`DOCKED`:`UNDOCKED`),e(`stationUmbilical`,t.attached?`UMBILICAL ATTACHED`:t.docked?`ATTACHING \xB7 ${Math.ceil(t.attachRemaining)} s`:`UMBILICAL DETACHED`),e(`stationSync`,`POWER SYNC ${t.sync===`disconnecting`?`DISCONNECTING`:t.sync.toUpperCase()}`),l$2(`umbilicalLine`).dataset.state=t.attached?`attached`:`detached`,e(`busLoad`,S(t.load)),e(`busSupply`,S(o.direct+o.toBus)),e(`busUnmet`,S(o.unmet)),l$2(`busUnmet`).classList.toggle(`bad`,o.unmet>.05),e(`directFlow`,v(o.direct)),e(`surplusFlow`,v(o.fromReactor)),e(`stationFlow`,v(o.fromStation)),e(`busFlow`,v(o.toBus)),l$2(`chargeBreaker`).dataset.closed=String(t.recharge),l$2(`busBreaker`).dataset.closed=String(t.busPower),Object.assign(s,{direct:o.direct,surplus:o.fromReactor,station:o.fromStation,charge:o.charging,bus:o.toBus});for(let[k,u]of Object.entries(s))l$2(k+`Stream`).classList.toggle(`idle`,u<.05)}let g={direct:0,surplus:0,station:0,charge:0,bus:0},y=we.now();function p(n){let d=Math.min(.1,(n-y)/1e3);y=n;for(let k of Object.keys(g))g[k]-=d*Math.min(120,8+s[k]*1.2)*(s[k]>.05?1:0),l$2(k+`Stream`).style.strokeDashoffset=g[k];be(p)}function E(){let[n,d]=$(),[k,u]=F();e(`batteryPercent`,S(t.battery/C*100)+`%`),e(`batteryState`,n),l$2(`batteryState`).dataset.level=d,l$2(`levelFill`).style.height=t.battery/C*100+`%`,l$2(`levelFill`).dataset.level=t.battery<=2000.5?`reserve`:t.battery<4e3?`low`:`ok`,e(`batteryEnergy`,`${f(Math.round(t.battery))} / ${f(C)} PU\xB7s`),e(`batteryReserve`,`${f(q)} PU\xB7s \xB7 ${q/C*100}%`),e(`chargingIn`,v(o.charging)),e(`fromReactor`,v(o.fromReactor)),e(`fromStation`,v(o.fromStation)),e(`outToBus`,v(o.toBus)),e(`netRate`,(o.net>.05?`+`:o.net<-.05?`−`:``)+v(Math.abs(o.net))),e(`timeLabel`,k),e(`timeValue`,u),e(`dockState`,t.docked?`Docked`:`Undocked`),e(`umbilicalState`,t.attached?`Attached`:t.docked?`Attaching \xB7 ${Math.ceil(t.attachRemaining)} s`:`Detached`),e(`syncState`,b()),l$2(`syncLight`).dataset.state=t.sync===`on`&&t.attached?`on`:t.sync===`disconnecting`?`busy`:`off`,e(`stationCharge`,o.fromStation>.05?`Yes \xB7 ${v(o.fromStation)}`:V()?t.recharge?t.battery>=C-.5?`No · battery full`:`No`:`No · recharge off`:`No`),l$2(`stationCharge`).classList.toggle(`good`,o.fromStation>.05),e(`chargeStage`,V()&&t.battery<C-.5?`Stage ${h(t.battery)} of 5 \xB7 to ${L[h(t.battery)]/100}% \xB7 ${S(B(t.battery))} PU/s`:`—`),e(`reactorStatus`,t.reactorOnline?`Online`:`Offline`),l$2(`reactorStatus`).classList.toggle(`bad`,!t.reactorOnline),e(`reactorOutput`,v(o.reactor)),e(`shipLoad`,v(t.load)),e(`surplus`,o.surplus>.05?v(o.surplus):o.shortfall>.05?`−`+v(o.shortfall):`0.0 PU`),e(`state`,n),l$2(`stateBox`).dataset.level=d;let[w,j]=z();e(`advisory`,w),l$2(`advisory`).dataset.level=j;for(let[J,X,Q]of[[`rechargeBtn`,t.recharge,`RECHARGE`],[`busBtn`,t.busPower,`BUS POWER`]])l$2(J).classList.toggle(`active`,X),l$2(J).setAttribute(`aria-pressed`,String(X)),e(J+`Label`,`${Q} ${X?`ON`:`OFF`}`)}function T(){if(!l$2(`diagnosticsDialog`).open)return;let n=[[`BATTERY`,`${S(t.battery/C*100)}% \xB7 ${f(Math.round(t.battery))} PU\xB7s`],[`RESERVE`,`${f(q)} PU\xB7s (kept for reactor startup and shutdown)`],[`RECHARGE`,t.recharge?`Enabled`:`Disabled`],[`BUS POWER`,t.busPower?`Enabled`:`Disabled`],[`REACTOR`,t.reactorOnline?`Online \xB7 ${v(o.reactor)}`:`Offline`],[`SHIP LOAD`,v(t.load)],[`REACTOR TO BUS`,v(o.direct)],[`REACTOR SURPLUS`,v(o.surplus)],[`CHARGE FROM REACTOR`,v(o.fromReactor)],[`CHARGE FROM STATION`,v(o.fromStation)],[`BATTERY TO BUS`,v(o.toBus)],[`UNMET LOAD`,v(o.unmet)],[`UNUSED SURPLUS`,v(o.spare)],[`DOCKING`,t.docked?`Docked`:`Undocked`],[`UMBILICAL`,t.attached?`Attached`:`Detached`],[`POWER SYNC`,b()]],d=l$2(`diagnostics`);d.children.length!==n.length&&d.replaceChildren(...n.map(()=>Object.assign(c.createElement(`div`),{innerHTML:`<dt></dt><dd></dd>`}))),n.forEach(([k,u],w)=>{d.children[w].firstChild.textContent=k,d.children[w].lastChild.textContent=u})}let P=``;function R(){let n=K(),d=n.length?[`${H().component(`battery`).name}: ${n.map(_).join(`; `)}`]:[],k=d.join(`
`);if(k!==P){P=k;let w=l$2(`criticalBanner`);w.hidden=!d.length,w.replaceChildren(...d.map(j=>{let J=c.createElement(`div`);return J.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${j}`),J}))}let u=W(`cannot-recharge`);l$2(`rechargeBtn`).disabled=u,l$2(`rechargeBtn`).title=u?_(`cannot-recharge`)+` until it is fully repaired.`:``}function a(){m$2(),E(),R(),T(),i()}ee.wireDialogs(),l$2(`rechargeBtn`).onclick=()=>{t.recharge=!t.recharge,A(t.recharge?`Recharge enabled: the battery takes charge from reactor surplus and station power.`:`Recharge disabled: the battery takes no charge.`),I(),a()},l$2(`busBtn`).onclick=()=>{t.busPower=!t.busPower,A(t.busPower?`Bus power enabled: the battery covers any shortfall, down to its reserve.`:`Bus power disabled: the battery does not supply the bus.`),I(),a()},l$2(`diagnosticsDialog`).addEventListener(`opened`,T);let x=G(l$2(`menuDialog`),{reactorOutput:{title:`REACTOR OUTPUT TO THE BUS`,unit:`PU`,decimals:1,value:t.reactorOutput,format:n=>v(n),validate:n=>n>=0&&n<=1e3?null:`Enter 0 to 1,000 PU.`},load:{title:`SHIP LOAD`,unit:`PU`,decimals:1,value:t.load,format:n=>v(n),validate:n=>n>=0&&n<=1e3?null:`Enter 0 to 1,000 PU.`},battery:{title:`BATTERY CHARGE`,unit:`%`,decimals:1,value:t.battery/100,format:n=>S(n)+`%`,validate:n=>n>=0&&n<=100?null:`Enter 0 to 100%.`}},{onChange(n,d){n===`battery`?t.battery=d*100:t[n]=d,I(),a()}});function r(n){l$2(`menuMain`).hidden=n!==`main`,l$2(`demoControls`).hidden=n!==`demo`,l$2(`menuBack`).hidden=n===`main`,l$2(`menuTitle`).textContent=n===`main`?`MENU`:`DEMO CONTROLS`,x.closePad()}l$2(`menuBtn`).onclick=()=>(r(`main`),ee.openDialog(`menuDialog`)),l$2(`openDemoControls`).onclick=()=>{Object.assign(x.values,{reactorOutput:t.reactorOutput,load:t.load,battery:+(t.battery/100).toFixed(1)}),x.paint(),r(`demo`),i()},l$2(`menuBack`).onclick=()=>r(`main`);function i(){l$2(`menuDialog`).open&&(l$2(`demoReactor`).checked=t.reactorOnline,l$2(`demoDock`).disabled=t.docked,l$2(`demoUndock`).disabled=!t.docked,l$2(`demoUndock`).title=t.sync!==`off`?`Stop power sync before undocking.`:``,l$2(`demoSync`).disabled=!t.attached||t.sync===`disconnecting`,e(`demoSync`,t.sync===`on`?`STOP POWER SYNC`:t.sync===`disconnecting`?`DISCONNECTING \xB7 ${Math.ceil(t.syncRemaining)} s`:`START POWER SYNC`),e(`demoStation`,`${t.docked?`Docked`:`Undocked`} \xB7 umbilical ${t.attached?`attached`:t.docked?`attaching`:`detached`} \xB7 power sync ${t.sync}`))}return l$2(`demoReactor`).onchange=()=>{t.reactorOnline=l$2(`demoReactor`).checked,A(t.reactorOnline?`Reactor online.`:`Reactor offline.`),I(),a()},l$2(`demoDock`).onclick=()=>{t.docked=!0,t.attachRemaining=Y,A(`Docked. The umbilical attaches in ten seconds.`),a()},l$2(`demoUndock`).onclick=()=>{if(t.sync!==`off`)return A(`Stop power sync before undocking.`);Object.assign(t,{docked:!1,attached:!1,attachRemaining:0}),A(`Umbilical detached. Undocked.`),I(),a()},l$2(`demoSync`).onclick=()=>{t.attached&&(t.sync===`off`?(t.sync=`on`,A(`Power sync on: station power is available.`)):t.sync===`on`&&(t.sync=`disconnecting`,t.syncRemaining=N,A(`Power sync disconnecting.`)),I(),a())},l$2(`resetDemo`).onclick=()=>le.reload(),I(),a(),ge(()=>(I(),a()),D*1e3),be(p),c.addEventListener(`DOMContentLoaded`,()=>{H()?.page([`battery`]),H()?.onChange(()=>(I(),a())),a()}),ee.startClock(),ee.guardTouch(),{state:()=>m(l({},t),{readings:l({},o),stationPower:V(),critical:K()}),step:n=>{for(let d=0;d<n;d++)I();a()}}})();O.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var ce=(function(){"use strict";let l=`xmps-demo-habitability`;function A(){try{let L=JSON.parse(ie.getItem(l)||`null`);return L&&typeof L.habitable==`boolean`?L:{habitable:!0}}catch{return{habitable:!0}}}function G(L,U=``){let S=A();if(!(S.habitable===L&&(L||S.cause===U))){try{ie.setItem(l,JSON.stringify({habitable:L,cause:U,at:ve.now()}))}catch{}D()}}let f=null,C=null;function q(){let L=c.createElement(`style`);L.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(L),f=c.createElement(`div`),f.className=`non-habitable`,f.id=`nonHabitable`,f.setAttribute(`role`,`alertdialog`),f.setAttribute(`aria-modal`,`true`),f.setAttribute(`aria-labelledby`,`nonHabitableTitle`),f.hidden=!0,f.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(f)}function D(){if(!f)return;let L=A();if(f.hidden=L.habitable,f.querySelector(`#nonHabitableCause`).textContent=L.cause?L.cause.toUpperCase():``,f.querySelectorAll(`button, a`).forEach(U=>U.remove()),C){let U=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});U.onclick=C,f.append(U)}else f.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));L.habitable||c.querySelectorAll(`dialog[open]`).forEach(U=>U.close())}let Y=!1;function N({onRestart:L}={}){C=L||C,f||q(),Y||(Y=!0,ne(`storage`,U=>{(U.key===l||U.key===null)&&D()})),D()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?N():ne(`DOMContentLoaded`,()=>N())),{KEY:l,read:A,report:G,watch:N}})();O.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var ue=(function(){"use strict";let l=typeof ye<`u`&&ye||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],A=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,G=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,C=l[0].key;function q(){let S=l.flatMap(v=>v.consoles.map(t=>t[0]));return le.pathname.split(`/`).find(v=>S.includes(v))||``}function D(S,v={},t=``){let o=Object.assign(c.createElement(S),v);return t&&(o.innerHTML=t),o}function Y(){let S=l.find(o=>o.key===C),v=q();f.querySelector(`h2`).textContent=S.name.toUpperCase(),f.querySelectorAll(`.qs-tabs button`).forEach(o=>o.setAttribute(`aria-selected`,String(o.dataset.division===C))),f.querySelector(`.qs-list`).replaceChildren(...S.consoles.map(([o,H,K])=>{let W=o===v?D(`div`,{className:`qs-here`},`<b>${H} <em>YOU ARE HERE</em></b><span>${K}</span>`):D(`a`,{href:`../${o}/index.html`},`<b>${H}</b><span>${K}</span>`);return W.setAttribute(`role`,`listitem`),W.dataset.console=o,o===v&&W.setAttribute(`aria-current`,`page`),W}))}function N(){f=D(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),f.setAttribute(`aria-labelledby`,`quickSwitchTitle`),f.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${G}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${l.map(S=>`<button type="button" role="tab" data-division="${S.key}">${S.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelectorAll(`.qs-tabs button`).forEach(S=>S.addEventListener(`click`,()=>{C=S.dataset.division,Y()})),f.addEventListener(`click`,S=>{S.target===f&&f.close()}),c.body.appendChild(f)}function L(S){C=S,Y(),c.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function U(){let S=c.getElementById(`menuMain`);if(!S||S.querySelector(`.qs-menu`))return;c.head.appendChild(D(`style`,{textContent:A}));let v=q(),t=D(`div`,{className:`qs-menu`});t.setAttribute(`role`,`group`),t.setAttribute(`aria-labelledby`,`quickSwitchHeading`),t.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let o of l){let H=D(`button`,{type:`button`},`<b>${o.name}</b><span>${o.consoles.length} consoles</span>`);H.dataset.division=o.key,H.setAttribute(`aria-haspopup`,`dialog`),o.consoles.some(K=>K[0]===v)&&H.classList.add(`qs-current`),H.addEventListener(`click`,()=>L(o.key)),t.querySelector(`.qs-divisions`).appendChild(H)}S.prepend(t),N()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,U):U(),{divisions:l,open:L}})();O.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var me=(function(){"use strict";let l=`fullscreenToggle`,A=`fullscreenNotice`,f={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},C=`
#${A} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${A}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,q=c.documentElement,D=!1,Y=0,N=()=>c.fullscreenElement||c.webkitFullscreenElement||null,L=()=>N()!==null,U=()=>(typeof q.requestFullscreen==`function`||typeof q.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),S=()=>q.requestFullscreen?q.requestFullscreen({navigationUI:`hide`}):q.webkitRequestFullscreen(),v=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),t=(M,F)=>{M&&typeof M.catch==`function`&&M.catch(F)};function o(M,F={},b=``){let z=Object.assign(c.createElement(M),F);return b&&(z.innerHTML=b),z}function H(M,F=`info`){let b=c.getElementById(A);b||(b=o(`div`,{id:A}),c.body.appendChild(b)),b.setAttribute(`role`,F===`error`?`alert`:`status`),b.dataset.kind=F,b.textContent=M,b.hidden=!1,fe(Y),Y=oe(()=>{b.hidden=!0},7e3)}function K(){D&&(D=!1,H(f.refused,`error`))}function W(){let M=c.getElementById(`menuDialog`);M?.open&&M.close()}function _(){if(W(),!U()){H(f.unsupported,`error`);return}D=!0;try{t(S(),K)}catch{K()}}function V(){W();try{t(v(),()=>{})}catch{}}function h(){let M=c.getElementById(l);if(!M)return;let[F,b]=L()?f.exit:f.enter;M.querySelector(`b`).textContent=F,M.querySelector(`span`).textContent=b}function B(){L()&&D&&H(f.on),D=!1,h()}function I(){let M=c.getElementById(`menuMain`);if(!M||c.getElementById(l))return;c.head.appendChild(o(`style`,{textContent:C}));let F=o(`button`,{type:`button`,id:l},`<b></b><span></span>`);F.addEventListener(`click`,()=>L()?V():_());let b=M.querySelector(`:scope > .qs-menu`);b?b.after(F):M.prepend(F),h(),c.addEventListener(`fullscreenchange`,B),c.addEventListener(`webkitfullscreenchange`,B),c.addEventListener(`fullscreenerror`,K),c.addEventListener(`webkitfullscreenerror`,K)}return typeof xe<`u`&&xe.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,I):I()),{isFullscreen:L,supported:U}})();O.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var pe=(function(){"use strict";let l=`mps-app-mode`,A=`mpsBackToStations`,f=new URL(`../`,le.href),C=new URL(`app/`,f).href,q=new Set([f.href,new URL(`index.html`,f).href]),D=h=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${h})`).matches;function Y(){return D(`standalone`)||navigator.standalone===!0?!0:D(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function N(){try{return he.getItem(l)===`1`}catch{return!1}}function L(){try{he.setItem(l,`1`)}catch{}}let U=h=>h.startsWith(f.href);function S(h){if(!h.href||h.id===A)return!1;let B=h.href.split(`#`)[0];return q.has(B)?(h.href=C,h.removeAttribute(`target`),!0):h.target===`_blank`&&U(h.href)?(h.removeAttribute(`target`),!0):!1}let v=`
#${A} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${A}:hover, #${A}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${A} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function t(){let h=c.createElement(`a`);return h.id=A,h.href=C,h.setAttribute(`aria-label`,`Back to stations`),h.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,h}function o(h){if(h.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...h.childNodes].some($=>$.nodeType===Node.TEXT_NODE&&$.textContent.trim()))return!0;let B=getComputedStyle(h);return($=>$&&$!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test($))(B.backgroundColor)||B.backgroundImage!==`none`||parseFloat(B.borderTopWidth)>0||parseFloat(B.borderLeftWidth)>0}function H(h,B,I){if(h.left<0||h.top<0||h.right>innerWidth||h.bottom>innerHeight)return!0;let $=[h.left+2,(h.left+h.right)/2,h.right-2],M=[h.top+2,(h.top+h.bottom)/2,h.bottom-2];for(let F of $)for(let b of M)for(let z of c.elementsFromPoint(F,b)){if(z===B||B.contains(z)||I&&z.contains(I))continue;if(z===c.documentElement||z===c.body)break;let e=z.getBoundingClientRect();if(!(e.width>=innerWidth*.6||e.height>=innerHeight*.6)&&o(z))return!0}return!1}function K(h){let B=[h,...h.querySelectorAll(`*`)].filter(b=>b!==h||b.childElementCount===0).filter(b=>b.matches(`img, svg, canvas`)||[...b.childNodes].some(z=>z.nodeType===Node.TEXT_NODE&&z.textContent.trim())).map(b=>b.getBoundingClientRect()).filter(b=>b.width&&b.height);if(!B.length)return h.getBoundingClientRect();let I=Math.min(...B.map(b=>b.left)),$=Math.max(...B.map(b=>b.right)),M=Math.min(...B.map(b=>b.top)),F=Math.max(...B.map(b=>b.bottom));return{left:I,right:$,top:M,bottom:F,width:$-I,height:F-M}}function W(h){let B=h.offsetWidth,I=h.offsetHeight,$=c.querySelector(`.brand`),M=[];if($){let b=K($),z=Math.max(8,b.top+(b.height-I)/2);M.push({left:b.right+8,top:z},{left:b.left-8-B,top:z})}M.push({left:8,top:innerHeight-I-8},{left:8,top:8});for(let b of M){let z={left:b.left,top:b.top,right:b.left+B,bottom:b.top+I};if(h.style.left=`${b.left}px`,h.style.top=`${b.top}px`,!H(z,h,$))return b}let F=M[M.length-2];return h.style.left=`${F.left}px`,h.style.top=`${F.top}px`,F}function _(){L(),c.querySelectorAll(`a[href]`).forEach(S),c.addEventListener(`click`,I=>{let $=I.target instanceof Element?I.target.closest(`a[href]`):null;$&&S($)},!0);let h=c.createElement(`style`);h.textContent=v,c.head.appendChild(h);let B=t();c.body.appendChild(B),W(B),ne(`load`,()=>W(B)),oe(()=>W(B),600),ne(`resize`,()=>W(B)),ne(`orientationchange`,()=>oe(()=>W(B),200))}let V=Y()||N();return V&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,_):_()),{active:V,picker:C}})();O.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var te=(function(){"use strict";let l$3={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},A=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],G=1e4,f=`shipsim.demo.combat`,C={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},q=()=>({critical:{},places:Object.fromEntries(Object.entries(C).filter(([,r])=>r).map(([r])=>[r,{raised:!0,strength:G}]))}),D=[],Y=A.map(r=>r.key),N=L();function L(){try{let r=JSON.parse(ie.getItem(f)||`null`);if(r&&typeof r==`object`)return{critical:r.critical||{},places:r.places||{}}}catch{}return q()}function U(){try{ie.setItem(f,JSON.stringify(N))}catch{}S()}function S(){for(let r of D)try{r(N)}catch(i){console.error(i)}P()}re.addEventListener(`storage`,r=>{r.key===f&&(N=L(),S())});let v=r=>l$3[r]??r,t=r=>A.find(i=>i.key===r),o=r=>(N.critical[r]||[]).filter(i=>t(r)?.effects.includes(i)),H=(r,i)=>o(r).includes(i),K=r=>{let i=o(r);return i.length?`CRITICAL: ${i.map(v).join(`; `)}`:``},W=r=>r.filter(i=>o(i).length).map(i=>`CRITICAL \xB7 ${t(i).name}: ${o(i).map(v).join(`; `)}`);function _(r,i){let n=(i||[]).filter(d=>t(r)?.effects.includes(d));n.length?N.critical[r]=n:delete N.critical[r],U()}function V(r,i){let n=o(r);_(r,n.includes(i)?n.filter(d=>d!==i):[...n,i])}function h(){N.critical={},U()}function B(r,i=3){let n=N.places[r];return!n||!n.raised&&n.strength>=G?null:{name:r,raised:!!n.raised,strength:n.strength,maxStrength:G,radiusKm:i}}let I=r=>{let i=`${Math.round(r.maxStrength>0?r.strength/r.maxStrength*100:0)}%`;return r.raised&&r.strength>0?`SHIELD UP ${i}`:r.raised?`SHIELD DRAINED`:`SHIELD DOWN ${i}`},$=r=>{let i=B(r);return!!i&&i.raised&&i.strength>0};function M(r,i,n=G){N.places[r]={raised:!!i,strength:Math.max(0,Math.min(G,n))},U()}function F(r,i=!1){r in C||(C[r]=!!i,i&&!(r in N.places)?(N.places[r]={raised:!0,strength:G},U()):P())}function b(){N=q(),U()}function z(r){return D.push(r),()=>D.splice(D.indexOf(r),1)}function e(r){Y=r.filter(t),P()}let s=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,m$3=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,g=null,y=``;function p(r,i={},n=``){let d=Object.assign(c.createElement(r),i);return n&&(d.innerHTML=n),d}function E(r){let i=p(`div`,{className:`dc-comp`+(o(r.key).length?` dc-hit`:``)});i.dataset.component=r.key,i.appendChild(p(`b`,{textContent:r.name.toUpperCase()}));let n=p(`div`,{className:`dc-effects`});for(let d of r.effects){let k=p(`button`,{type:`button`,textContent:v(d)});k.dataset.effect=d,k.setAttribute(`aria-pressed`,String(H(r.key,d))),k.addEventListener(`click`,()=>V(r.key,d)),n.appendChild(k)}return i.appendChild(n),i}function T(r){let i=N.places[r]||{raised:!1,strength:G},n=p(`div`,{className:`dc-comp`});n.dataset.place=r,n.appendChild(p(`b`,{textContent:`${r.toUpperCase()} \xB7 ${I(m(l({},i),{maxStrength:G}))}`}));let d=p(`div`,{className:`dc-effects`});for(let[k,u,w]of[[`Raise`,!0,G],[`Drain`,!0,0],[`Lower`,!1,G]]){let j=p(`button`,{type:`button`,textContent:k});j.dataset.shield=k.toLowerCase(),j.setAttribute(`aria-pressed`,String(!!i.raised===u&&i.strength===w)),j.addEventListener(`click`,()=>M(r,u,w)),d.appendChild(j)}return n.appendChild(d),n}function P(){if(!g)return;let r=JSON.stringify([N,Y,Object.keys(C)]);if(r===y)return;y=r;let i=g.querySelector(`.dc-list`),n=A.filter(u=>Y.includes(u.key)),d=A.filter(u=>!Y.includes(u.key)),k=[...new Set([...Object.keys(C),...Object.keys(N.places)])];i.replaceChildren(...n.map(E),...d.length?[p(`h3`,{textContent:n.length?`OTHER COMPONENTS`:`COMPONENTS`}),...d.map(E)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...k.map(T))}function R(){P(),c.getElementById(`menuDialog`)?.close(),g.open||g.showModal()}function a(){let r=c.getElementById(`menuMain`);if(!r||r.querySelector(`#openCritical`))return;c.head.appendChild(p(`style`,{textContent:s})),g=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),g.setAttribute(`aria-labelledby`,`criticalTitle`),g.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${m$3}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,g.querySelector(`.mhead button`).addEventListener(`click`,()=>g.close()),g.querySelector(`#criticalClear`).addEventListener(`click`,h),g.querySelector(`#criticalReset`).addEventListener(`click`,()=>{N.places=q().places,U()}),g.addEventListener(`click`,d=>{d.target===g&&g.close()}),c.body.appendChild(g);let i=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);i.setAttribute(`aria-haspopup`,`dialog`),i.addEventListener(`click`,R);let n=r.querySelector(`.qs-menu`);n?n.after(i):r.prepend(i)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,a):a();let x={EFFECTS:l$3,COMPONENTS:A,PLACE_MAX:G,text:v,component:t,critical:o,has:H,banner:K,lines:W,set:_,toggle:V,clearCritical:h,placeShield:B,placeShieldText:I,shielded:$,setPlaceShield:M,registerPlace:F,reset:b,onChange:z,page:e,open:R};return re.DemoCombat=x,x})();return re.DemoCombat!==void 0&&(te=re.DemoCombat),{ConsoleUI:[()=>ee,l=>{ee=l}],BatteryControl:[()=>de,l=>{de=l}],Habitability:[()=>ce,l=>{ce=l}],QuickSwitch:[()=>ue,l=>{ue=l}],FullscreenMenu:[()=>me,l=>{me=l}],AppShell:[()=>pe,l=>{pe=l}],DemoCombat:[()=>te,l=>{te=l}]}}export{He as background,Ge as css,$e as folder,Ye as markup,We as rootAttributes,Ve as run,Ke as scripts,ze as slug,je as webgl};