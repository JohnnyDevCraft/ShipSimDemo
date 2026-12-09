import{n as m,t as l}from"./main-3FGQLQWZ.js";var mt=`Command`;var pt=`command`;var ut=!1;var gt=!1;var ht={class:`command`};var bt=`/* Shared/console.css */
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

/* Command/styles.css */
/* Command Control. The shared console look is in ../Shared/console.css; this lays it out for a phone held upright
   (iPhone or Android): a top bar, the ship status strip, one tab at a time, and a tab bar at the bottom within the
   safe areas. On a wider screen the console stays phone-sized in the middle. */
:root {
  --shell-w: 30rem;
  --top-h: 3.6rem;
  font-size: clamp(13px, min(4vw, 2.15dvh), 18px);
}
@supports not (height: 1dvh) { :root { font-size: clamp(13px, min(4vw, 2.15vh), 18px); } }
html, .mps-console { height: 100%; overscroll-behavior: none; }
.mps-console.command {
  background:
    radial-gradient(ellipse at 50% 30%, rgba(30, 90, 160, 0.2), transparent 65%),
    linear-gradient(rgba(80, 160, 235, 0.05) 1px, transparent 1px) 0 0 / 2.4rem 2.4rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.05) 1px, transparent 1px) 0 0 / 2.4rem 2.4rem,
    var(--bg);
}
.shell {
  height: 100vh; height: 100dvh; max-width: var(--shell-w); margin: 0 auto;
  display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);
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
.stick2 { position: relative; width: min(15rem, 58vw, 31dvh); aspect-ratio: 1; border-radius: 50%; touch-action: none; cursor: grab; outline: none; }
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
.tabbar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; padding: 0.45rem 0.75rem calc(0.45rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--edge-soft); background: linear-gradient(0deg, rgba(2, 8, 18, 0.95), rgba(2, 8, 18, 0.75)); }
.tabbar button { display: grid; justify-items: center; gap: 0.2rem; min-height: max(3.4rem, 48px); padding: 0.35rem 0.2rem; border-color: transparent; background: transparent; font-size: 0.62rem; letter-spacing: 0.14em; color: var(--muted); }
.tabbar .ticon { position: relative; display: grid; place-items: center; width: 2.6rem; height: 1.8rem; border-radius: 0.9rem; }
.tabbar svg { width: 1.35rem; height: 1.35rem; }
.tabbar button[aria-selected="true"] { color: var(--text); }
.tabbar button[aria-selected="true"] .ticon { color: #fff; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.8rem rgba(40, 130, 255, 0.5); }
.badge { position: absolute; top: -0.3rem; right: -0.35rem; min-width: 1.05rem; height: 1.05rem; padding: 0 0.25rem; border-radius: 1rem; display: grid; place-items: center; font-style: normal; font-size: 0.58rem; font-weight: 700; letter-spacing: 0; color: #1d0d00; background: var(--amber); }

/* \u2500\u2500 Toast and dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.toast { top: calc(env(safe-area-inset-top) + var(--top-h) + 0.6rem); max-width: min(26rem, 92vw); font-size: 0.78rem; }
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
  .stick2 { width: min(15rem, 58vw, 24dvh); }
  .camera-stick { padding: 1.05rem 2.4rem; }
  .camera-read .dial { width: 2.8rem; height: 2.8rem; }
  .read b { font-size: 1.25rem; }
  .tab { gap: 0.5rem; padding-top: 0.5rem; }
  .tab .panel { gap: 0.5rem; padding: 0.6rem 0.8rem 0.7rem; }
  .status-strip { margin-top: 0.45rem; padding-top: 0.4rem; padding-bottom: 0.4rem; }
}

/* Held sideways, the phone gets the tab bar beside the content's foot; everything scrolls in its tab. */
@media (orientation: landscape) and (max-height: 32rem) {
  :root { font-size: clamp(12px, min(2.2vw, 3.6dvh), 16px); }
  .shell { max-width: 46rem; }
  .camera-panel { grid-template-columns: auto 1fr; grid-template-rows: auto auto 1fr; column-gap: 1.2rem; }
  .camera-panel .view-row { align-self: start; }
  .camera-panel .thead { grid-column: 1 / -1; }
  .camera-panel .camera-stick { grid-row: 2 / span 2; }
  .stick2 { width: min(11rem, 48dvh); }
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
</dialog>`;var vt=[`Shared/console-ui.js`,`Shared/view-screen-settings.js`,`Shared/dot-bay-report.js`,`TacticalOfficer/camera.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Command/command.js`];function yt(F){var ie=F.globals.window;F.globals.self;var Be=F.globals.globalThis;F.globals.top;F.globals.parent;var c=F.globals.document,ze=F.globals.location;F.globals.history;var he=F.globals.localStorage,Pe=F.globals.sessionStorage,Ae=F.globals.setTimeout,Me=F.globals.setInterval,je=F.globals.clearTimeout,We=F.globals.clearInterval;F.globals.requestAnimationFrame;F.globals.cancelAnimationFrame;var Se=F.globals.addEventListener,Ke=F.globals.removeEventListener;F.globals.dispatchEvent;F.globals.open;F.globals.Audio;F.globals.AudioContext;F.globals.webkitAudioContext;F.globals.fetch;F.globals.performance;var we=F.globals.Date;F.globals.MPS_CLOCK;var qe=F.globals.MPS_STATIONS,Fe=F.globals.MPS_DISPLAY,Ee=F.globals.module;F.globals.exports;F.globals.define;var be,Ce,ve,Le,De,Ne,Re,Ie,de,Oe;F.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var be=(function(){"use strict";let n=e=>c.getElementById(e),C=(e,r,l)=>Math.min(l,Math.max(r,e)),R=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function w(){a(),Me(a,1e3)}let U=null;function Q(e){let r=n(`notice`);r.textContent!==e&&(r.textContent=e),r.classList.add(`show`),je(U),U=Ae(()=>r.classList.remove(`show`),4500)}let O=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,H={LY:O,BKM:1e9,MKM:1e6,KM:1};function S(e){return e>=O*.01?`LY`:e>=1e9?`BKM`:e>=1e6?`MKM`:`KM`}function h(e){let r=S(e),l=e/H[r];return(l>=100?l.toLocaleString(void 0,{maximumFractionDigits:0}):l.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:r===`LY`?3:1}))+` `+r}function E(e){let r=S(e),l=e/H[r],g={LY:l===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[r];return l.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:r===`LY`?3:1})+` `+g}let k=e=>NavWorld.courseLabel(e),M=e=>NavWorld.turnLabel(Math.abs(e)<.05?0:e);function G(e,r){let{min:l,max:g,step:p}=r,b=r.value,z=Infinity,W=-Infinity,Y=!1,P=!1;e.tabIndex=0,e.setAttribute(`role`,`slider`),e.setAttribute(`aria-orientation`,`vertical`),e.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=y=>e.querySelector(`.vs-`+y),j=y=>g===l?0:(y-l)/(g-l);function i(y){let K=p?Math.round((y-l)/p)*p+l:y;return C(+K.toFixed(6),Math.max(l,W),Math.min(g,z))}function s(){let y=j(b)*100;d(`thumb`).style.bottom=y+`%`,d(`fill`).style.height=y+`%`,d(`limit`).hidden=!(z<g),z<g&&(d(`limit`).style.height=(1-j(z))*100+`%`),d(`floor`).hidden=!(W>l),W>l&&(d(`floor`).style.height=j(W)*100+`%`),d(`value`).textContent=r.label?r.label(b):``,e.setAttribute(`aria-valuemin`,l),e.setAttribute(`aria-valuemax`,g),e.setAttribute(`aria-valuenow`,+b.toFixed(4)),e.setAttribute(`aria-valuetext`,r.format?r.format(b):String(b)),e.setAttribute(`aria-disabled`,String(Y)),e.tabIndex=Y?-1:0,e.querySelectorAll(`.vs-tick`).forEach(K=>K.classList.toggle(`current`,Math.abs(+K.dataset.value-b)<1e-6))}function f(y,K){if(y=i(y),y===b)return s();b=y,s(),K&&r.onInput?.(b)}function I(y){let K=d(`body`).getBoundingClientRect();f(l+C(1-(y.clientY-K.top)/K.height,0,1)*(g-l),!0)}e.addEventListener(`pointerdown`,y=>{Y||(y.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(y.pointerId),P=!0,I(y))}),e.addEventListener(`pointermove`,y=>P&&I(y));for(let y of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(y,()=>P=!1);e.addEventListener(`keydown`,y=>{if(Y)return;let K=r.keyStep||p,ne={ArrowUp:K,ArrowRight:K,ArrowDown:-K,ArrowLeft:-K,PageUp:K*5,PageDown:-K*5};if(y.key in ne)f(b+ne[y.key],!0);else if(y.key===`Home`)f(l,!0);else if(y.key===`End`)f(g,!0);else return;y.preventDefault()});function ee(y){d(`scale`).replaceChildren(...y.map(K=>{let ne=c.createElement(`div`);return ne.className=`vs-tick`+(K.label?` major`:``),ne.style.bottom=j(K.value)*100+`%`,ne.dataset.value=K.value,K.label&&ne.append(Object.assign(c.createElement(`b`),{textContent:K.label})),ne})),s()}return s(),{get value(){return b},set:y=>f(y,!1),setRange(y,K){l=y,g=K,b=i(b),s()},setLimit(y){y!==z&&(z=y,b=i(b),s())},setFloor(y){y!==W&&(W=y,b=i(b),s())},setDisabled(y){y!==Y&&(Y=y,s())},setTicks:ee}}function N(e,r){let l=String(r.value??``),g=!0;e.innerHTML=`<div class="keypad"><div class="keypad-label">${r.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${r.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${r.saveLabel||`SAVE VALUE`}</button></div></div>`;let p=e.querySelector(`[data-entry]`),b=e.querySelector(`.keypad-error`),z=()=>p.textContent=l||`0`;function W(d){b.textContent=``,d===`CLR`?l=``:d===`⌫`?l=g?``:l.slice(0,-1):d===`±`?r.signed&&(l=l.startsWith(`-`)?l.slice(1):`-`+l):(g&&(l=l.startsWith(`-`)&&r.signed?`-`:``),d===`.`?!l.includes(`.`)&&(r.decimals??3)>0&&(l+=l.replace(`-`,``)?`.`:`0.`):l.replace(/[-.]/g,``).length<10&&(!l.includes(`.`)||l.split(`.`)[1].length<(r.decimals??3))&&(l+=d)),g=!1,z()}let Y=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,r.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];e.querySelector(`.keypad-keys`).replaceChildren(...Y.map(d=>{if(!d)return c.createElement(`span`);let j=Object.assign(c.createElement(`button`),{type:`button`,textContent:d});return j.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),j.onclick=()=>W(d),d===`⌫`&&(j.style.gridColumn=`span 2`),j}));function P(){let d=Number(l),j=l===``||l===`-`||!Number.isFinite(d)?`Enter a number.`:r.validate?.(d);if(j)return b.textContent=j;r.onSave(d)}e.querySelector(`[data-save]`).onclick=P,e.querySelector(`[data-cancel]`).onclick=()=>r.onCancel(),e.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))W(d.key);else if(d.key===`Backspace`)W(`⌫`);else if(d.key===`-`&&r.signed)W(`±`);else if(d.key===`Enter`)P();else return;d.preventDefault()},z(),e.querySelector(`[data-save]`).focus()}function T(e,r,l={}){e.setAttribute(`inputmode`,`none`);let g=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});g.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let p=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],b=g.querySelector(`.search-status`),z=()=>b.textContent=l.status?l.status():``;function W(s){let f=e.selectionStart??e.value.length,I=e.selectionEnd??e.value.length;e.setRangeText(s,f,I,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function Y(){let s=e.selectionStart??e.value.length,f=e.selectionEnd??e.value.length;s===f&&s>0?e.setRangeText(``,s-1,f,`end`):s!==f&&e.setRangeText(``,s,f,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function P(s){if(s===`DONE`)return j();s===`CLEAR`?(e.value=``,e.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?Y():W(s===`SPACE`?` `:l.upper?s:s.toLowerCase())}g.querySelector(`.search-rows`).replaceChildren(...p.map(s=>{let f=Object.assign(c.createElement(`div`),{className:`search-row`});return f.replaceChildren(...[...s].map(I=>{let ee=Object.assign(c.createElement(`button`),{type:`button`,textContent:I===`SPACE`?``:I});return ee.dataset.key=I,ee.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[I]||I),I===`DONE`&&(ee.className=`primary`),ee.addEventListener(`pointerdown`,y=>y.preventDefault()),ee.addEventListener(`mousedown`,y=>y.preventDefault()),ee.onclick=()=>P(I),ee})),f})),r.after(g);function d(){!g.hidden||l.enabled&&!l.enabled()||(r.hidden=!0,g.hidden=!1,z())}function j(){g.hidden=!0,r.hidden=!1,e.blur(),l.onDone?.()}return e.addEventListener(`focus`,d),e.addEventListener(`click`,d),e.addEventListener(`input`,()=>queueMicrotask(z)),e.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),j())}),{show:d,hide:j,reset:()=>{g.hidden=!0,r.hidden=!1},element:g}}function Z(e){let r=n(e);r.open||r.showModal(),r.dispatchEvent(new Event(`opened`))}function L(){c.querySelectorAll(`[data-open]`).forEach(e=>e.onclick=()=>Z(e.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(e=>e.addEventListener(`click`,r=>{r.target===e&&e.close()}))}function te(e,r,{onChange:l$1}={}){let g=Object.fromEntries(Object.entries(r).map(([P,d])=>[P,d.value])),p=e.querySelector(`.fields-view`),b=c.createElement(`div`);b.hidden=!0,p.after(b);let z=p.querySelector(`[data-error]`);function W(){b.hidden=!0,p.hidden=!1}function Y(){for(let[P,d]of Object.entries(r))e.querySelector(`[data-field="${P}"] [data-value]`).textContent=d.format(g[P])}for(let[P,d]of Object.entries(r))e.querySelector(`[data-field="${P}"] [data-edit]`).onclick=()=>{z.textContent=``,p.hidden=!0,b.hidden=!1,N(b,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:g[P],onSave(j){g[P]=j,W(),Y(),l$1?.(P,j)},onCancel:W}))};return e.addEventListener(`cancel`,P=>{b.hidden||(P.preventDefault(),W())}),e.addEventListener(`close`,W),Y(),{values:g,paint:Y,error:P=>z&&(z.textContent=P),closePad:W}}function _(e,r,l,g){let p=l,b=()=>e.querySelectorAll(`[${r}]`).forEach(z=>z.classList.toggle(`active`,z.getAttribute(r)===p));return e.querySelectorAll(`[${r}]`).forEach(z=>z.onclick=()=>{p=z.getAttribute(r),b(),g?.(p)}),b(),{get value(){return p}}}let u=e=>(e<0?`−`:``)+Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,x=e=>e.toLocaleString(void 0,{maximumFractionDigits:4});function X(e,r,l,g){let p=c.createElement(`canvas`);p.width=e*l,p.height=r*l;let b=p.getContext(`2d`);b.scale(l,l);let z=7,W=()=>((z=z*16807%2147483647)-1)/2147483646,Y=b.createRadialGradient(e/2,r/2,0,e/2,r/2,Math.hypot(e,r)/2);Y.addColorStop(0,`#061428`),Y.addColorStop(1,`#01050c`),b.fillStyle=Y,b.fillRect(0,0,e,r);for(let[j,i,s,f]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let I=b.createRadialGradient(j*e,i*r,0,j*e,i*r,s*Math.max(e,r));I.addColorStop(0,f),I.addColorStop(1,`rgba(0, 0, 0, 0)`),b.fillStyle=I,b.fillRect(0,0,e,r)}let P=Math.round(e*r/(g*g*5)),d=g/16;for(let j=0;j<P;j++){let i=W();b.fillStyle=`rgba(${200+W()*55}, ${210+W()*45}, 255, ${.15+i*i*.7})`,b.beginPath(),b.arc(W()*e,W()*r,(.3+i**3*1.2)*d,0,Math.PI*2),b.fill()}return p}function V(e){let r=10**Math.floor(Math.log10(e)),l=e/r;return(l<=1?1:l<=2?2:l<=2.5?2.5:l<=5?5:10)*r}function B(e,r,l,g){if(![...e,...r].every(Number.isFinite))return null;let p=r[0]-e[0],b=r[1]-e[1],z=0,W=1,Y=[-p,p,-b,b],P=[e[0],l-e[0],e[1],g-e[1]];for(let d=0;d<4;d++){if(Y[d]===0){if(P[d]<0)return null;continue}let j=P[d]/Y[d];if(Y[d]<0?z=Math.max(z,j):W=Math.min(W,j),z>W)return null}return[e[0]+z*p,e[1]+z*b,e[0]+W*p,e[1]+W*b]}function D(e,r,{width:l,height:g,rem:p,avoid:b=[],keepClear:z=null}){let W=(d,j=400)=>`${j} ${d*p}px system-ui, -apple-system, "Segoe UI", sans-serif`,Y=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let j=d.getBoundingClientRect();return{x:j.left,y:j.top,w:j.width,h:j.height}});for(let d of r)Y.push({x:d.x-p*.45,y:d.y-p*.45,w:p*.9,h:p*.9});let P=p*1.05;r.sort((d,j)=>j.priority-d.priority),e.textAlign=`left`,e.textBaseline=`alphabetic`;for(let d of r){e.font=W(.84,500);let j=e.measureText(d.name).width;e.font=W(.76);let i=d.detail?e.measureText(d.detail).width:0,s=Math.max(j,i),f=d.detail?P*2:P,I=d.radius+p*.55,y=[[d.x+I,d.y-P*.75],[d.x-I-s,d.y-P*.75],[d.x-s/2,d.y-I-f],[d.x-s/2,d.y+I]].find(([ce,pe])=>ce<p*.3||pe<p*.3||ce+s>l-p*.3||pe+f>g-p*.3||b.some(se=>ce<se.x+se.w&&ce+s>se.x&&pe<se.y+se.h&&pe+f>se.y)||z&&!d.insideHub&&Math.hypot(C(z.cx,ce,ce+s)-z.cx,C(z.cy,pe,pe+f)-z.cy)<z.r?!1:!Y.some(se=>ce<se.x+se.w+p*.3&&ce+s+p*.3>se.x&&pe<se.y+se.h+p*.2&&pe+f+p*.2>se.y));if(!y)continue;let[K,ne]=y,ye={x:K,y:ne,w:s,h:f};Y.push(ye),d.contact&&(d.contact.labelBox=ye),e.save(),e.shadowColor=`rgba(0, 0, 0, 0.9)`,e.shadowBlur=p*.35,e.font=W(.84,500),e.fillStyle=`#eef7ff`,e.fillText(d.name,K,ne+P*.8),d.detail&&(e.font=W(.76),e.fillStyle=`#9fbad1`,e.fillText(d.detail,K,ne+P*1.82)),e.restore()}}function o(){c.addEventListener(`contextmenu`,e=>{e.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&e.preventDefault()})}function a(){let e=new we,r=l=>String(l).padStart(2,`0`);n(`stardate`).textContent=`${e.getFullYear()+500}.${r(e.getMonth()+1)}.${r(e.getDate())}`,n(`clock`).textContent=`${r(e.getHours())}:${r(e.getMinutes())}:${r(e.getSeconds())}`}return{$:n,clamp:C,rem:R,say:Q,units:H,unitFor:S,formatDistance:h,distanceWords:E,courseLabel:k,turnLabel:M,verticalSlider:G,keypad:N,searchKeyboard:T,openDialog:Z,wireDialogs:L,fieldForm:te,segmented:_,angleFormat:u,numberFormat:x,buildStarfield:X,niceStep:V,clipSegment:B,placeLabels:D,guardTouch:o,paintClock:a,startClock:w}})();F.script(`Shared/view-screen-settings.js`,{src:`../Shared/view-screen-settings.js?v=2`}),(function(n,C){let R=C();typeof Ee==`object`&&Ee.exports&&(Ee.exports=R),n.ViewScreenSettings=R})(typeof Be<`u`?Be:this,function(){"use strict";let n=`xmps-demo-view-screen`,R=9460730472580.8,w=[[`srs`,`SRS`],[`lrs`,`LRS`],[`dual`,`DUAL`],[`none`,`NONE`]],U=[[`stars`,`Stars`],[`planets`,`Planets`],[`anomalies`,`Anomalies`],[`starbases`,`Star bases`],[`ships`,`Ships`],[`settlements`,`Settlements`]],Q=[[`1-bkm`,`1 BKM`,1e9],[`0.1-bkm`,`0.1 BKM`,1e8],[`0.01-bkm`,`0.01 BKM`,1e7],[`1-mkm`,`1 MKM`,1e6],[`0.1-mkm`,`0.1 MKM`,1e5],[`0.01-mkm`,`0.01 MKM`,1e4],[`10000-km`,`10,000 km`,1e4],[`1000-km`,`1,000 km`,1e3],[`100-km`,`100 km`,100],[`10-km`,`10 km`,10]],O=[[`30-ly`,`30 LY`,30*R],[`20-ly`,`20 LY`,20*R],[`10-ly`,`10 LY`,10*R],[`5-ly`,`5 LY`,5*R],[`1-ly`,`1 LY`,R],[`1-bkm`,`1 BKM`,1e9]],H=[1,2,4,8,12,20],S=1,h=20,E=[[`forward`,`FORWARD`,0],[`starboard`,`STARBOARD`,90],[`aft`,`AFT`,180],[`port`,`PORT`,270]],k=()=>Object.fromEntries(U.map(([o])=>[o,!0])),M=()=>({mode:`dual`,srs:`1-bkm`,lrs:`30-ly`,zoom:1,camera:0,labels:k(),objects:k()}),G=o=>Number.isFinite(o)?Math.round(Math.max(S,Math.min(h,o))*1e3)/1e3:null,N=o=>Number.isFinite(o)?Math.round((o%360+360)%360*100)/100%360:null;function T(o){let a=M(),e=o&&typeof o==`object`?o:{},r=(l,g)=>Object.fromEntries(U.map(([p])=>[p,typeof l?.[p]==`boolean`?l[p]:g[p]]));return{mode:w.some(([l])=>l===e.mode)?e.mode:a.mode,srs:Q.some(([l])=>l===e.srs)?e.srs:a.srs,lrs:O.some(([l])=>l===e.lrs)?e.lrs:a.lrs,zoom:G(e.zoom)??a.zoom,camera:N(e.camera)??a.camera,labels:r(e.labels,a.labels),objects:r(e.objects,a.objects)}}let Z=o=>o===void 0?typeof he<`u`?he:null:o;function L(o){try{let a=JSON.parse(Z(o)?.getItem(n)??`null`);return T(a&&a.version===1?a:null)}catch{return M()}}function te(o,a){let e=L(a),r=T(m(l(l({},e),o),{labels:l(l({},e.labels),o?.labels),objects:l(l({},e.objects),o?.objects)}));try{Z(a)?.setItem(n,JSON.stringify(l({version:1},r)))}catch{}return typeof ie<`u`&&ie.dispatchEvent(new CustomEvent(`viewscreensettings`,{detail:r})),r}function _(o){if(typeof ie>`u`)return()=>{};let a=r=>o(r.detail),e=r=>{(r.key===n||r.key===null)&&o(L())};return ie.addEventListener(`viewscreensettings`,a),ie.addEventListener(`storage`,e),()=>{ie.removeEventListener(`viewscreensettings`,a),ie.removeEventListener(`storage`,e)}}let u=(o,a)=>(o===`lrs`?O:Q).find(([e])=>e===a);return{KEY:n,MODES:w,FILTERS:U,SRS_RANGES:Q,LRS_RANGES:O,ZOOMS:H,ZOOM_MIN:S,ZOOM_MAX:h,VIEWS:E,defaults:M,read:L,write:te,subscribe:_,rangeKm:(o,a)=>u(o,a)?.[2]??0,rangeLabel:(o,a)=>u(o,a)?.[1]??``,modeLabel:o=>w.find(([a])=>a===o)?.[1]??``,viewLabel:o=>E.find(([,,a])=>Math.abs((o-a+540)%360-180)<.05)?.[1]??String(Math.round(o)%360).padStart(3,`0`)+`° REL`,zoomLabel:o=>(Number.isInteger(o)?o:o.toFixed(o<10?1:0))+`×`}}),ie.ViewScreenSettings!==void 0&&(Ce=ie.ViewScreenSettings),F.script(`Shared/dot-bay-report.js`,{src:`../Shared/dot-bay-report.js?v=20261121`});var ve=(function(){"use strict";let n=`xmps-demo-dot-bay`;function w(h,E){try{he.setItem(n,JSON.stringify(l(l({version:1,at:we.now()},h),E)))}catch{}}function U(h){w(h,{closed:!1})}function Q(h){w(h,{closed:!0})}function O(h,E=we.now()){let k=m(l({},h),{dots:h.dots.map(T=>l({},T)),components:h.components.map(T=>l({},T)),continued:!0}),M=Math.max(0,(E-h.at)/1e3),G=h.batterySeconds;if(!(G>0))return k;let N=T=>T.state===`repairing`&&!T.outOfAction&&T.battery>0;for(let T of k.components){let Z=k.dots.filter(D=>N(D)&&D.location===T.key);if(!Z.length||!(T.seconds>0))continue;let L=100/T.seconds,te=Z.map(D=>D.battery*G),_=Infinity,u=0,x=0,X=[...te].sort((D,o)=>D-o);for(let D=0;D<X.length;D++){let o=X.length-D,a=L*o*(X[D]-x);if(T.integrity+u+a>=100){_=x+(100-T.integrity-u)/(L*o);break}u+=a,x=X[D]}let V=Math.min(M,_),B=0;Z.forEach((D,o)=>{let a=Math.min(V,te[o]);B+=L*a,D.battery=Math.max(0,D.battery-a/G)}),T.integrity=V===_?100:Math.min(100,T.integrity+B)}for(let T of k.components){let Z=k.dots.filter(L=>N(L)&&L.location===T.key).length;T.left=Z&&T.integrity<100&&T.seconds>0?(100-T.integrity)/(Z*100/T.seconds):null}return k}function H(h=we.now()){try{let E=JSON.parse(he.getItem(n)||`null`);return!E||E.version!==1||!Array.isArray(E.dots)||!Array.isArray(E.components)?null:E.closed||h-E.at>5e3?O(E,h):E}catch{return null}}function S(h){let E=k=>{(k.key===n||k.key===null)&&h(H())};return Se(`storage`,E),()=>Ke(`storage`,E)}return{KEY:n,STALE_MS:5e3,write:U,writeClosed:Q,continueReport:O,read:H,subscribe:S}})();typeof Ee==`object`&&Ee.exports&&(Ee.exports=ve),F.script(`TacticalOfficer/camera.js`,{src:`../TacticalOfficer/camera.js?v=1`});var Le=(function(){"use strict";let{$:n}=be,C=Ce,R=90,w=1.2,U=50,Q=H=>(H%360+360)%360;function O({onChange:H}={}){let S=C.read(),h={x:0,y:0},E=!1,k=null,M=n(`cameraStick`),G=n(`cameraKnob`),N=()=>M.clientWidth*.27;function T(a){S=C.write(a),D(),H?.(S)}let Z=a=>Math.sign(a)*a*a;function L(){let a=U/1e3,e={};Math.abs(h.x)>.02&&(e.camera=Q(S.camera+Z(h.x)*R*a)),Math.abs(h.y)>.02&&(e.zoom=Math.max(C.ZOOM_MIN,Math.min(C.ZOOM_MAX,S.zoom*2**(Z(h.y)*w*a)))),Object.keys(e).length&&T(e)}function te(a,e){let r=Math.hypot(a,e),l=r>1?1/r:1;h={x:a*l,y:e*l},E=!0,k??=Me(L,U),u()}function _(){E&&(E=!1,h={x:0,y:0},We(k),k=null,u())}function u(){G.style.setProperty(`--x`,h.x*N()+`px`),G.style.setProperty(`--y`,-h.y*N()+`px`),M.setAttribute(`aria-valuetext`,`Turn ${Math.round(h.x*100)}%, zoom ${Math.round(h.y*100)}%`),M.classList.toggle(`dragging`,E)}let x=null,X=a=>{let e=M.getBoundingClientRect();te((a.clientX-(e.left+e.width/2))/N(),-(a.clientY-(e.top+e.height/2))/N())};M.addEventListener(`pointerdown`,a=>{a.preventDefault(),x=a.pointerId,M.setPointerCapture(x),M.focus({preventScroll:!0}),X(a)}),M.addEventListener(`pointermove`,a=>a.pointerId===x&&X(a));for(let a of[`pointerup`,`pointercancel`,`lostpointercapture`])M.addEventListener(a,e=>{e.pointerId===x&&(x=null,_())});let V=new Set,B=()=>{let a=(V.has(`ArrowRight`)?.5:0)-(V.has(`ArrowLeft`)?.5:0),e=(V.has(`ArrowUp`)?.5:0)-(V.has(`ArrowDown`)?.5:0);a||e?te(a,e):_()};M.addEventListener(`keydown`,a=>{[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(a.key)&&(a.preventDefault(),V.add(a.key),B())}),M.addEventListener(`keyup`,a=>{V.delete(a.key),B()}),M.addEventListener(`blur`,()=>(V.clear(),_())),c.querySelectorAll(`[data-camera-view]`).forEach(a=>{a.onclick=()=>T({camera:C.VIEWS.find(([e])=>e===a.dataset.cameraView)[2]})});function D(){let a=C.viewLabel(S.camera);n(`cameraBearing`).textContent=(Math.round(S.camera*10)/10%360).toFixed(1).padStart(5,`0`)+`°`,n(`cameraView`).textContent=C.VIEWS.some(([,r])=>r===a)?a+` VIEW`:`FROM THE BOW`,n(`cameraZoom`).textContent=C.zoomLabel(Math.round(S.zoom*10)/10),n(`cameraZoomFill`).style.height=Math.log(S.zoom)/Math.log(C.ZOOM_MAX)*100+`%`,c.querySelectorAll(`[data-camera-view]`).forEach(r=>{let l=Math.abs((S.camera-C.VIEWS.find(([g])=>g===r.dataset.cameraView)[2]+540)%360-180)<.05;r.setAttribute(`aria-pressed`,String(l))});let e=Math.atan(300/(520*S.zoom))*180/Math.PI;n(`cameraWedge`).setAttribute(`d`,o(S.camera,e))}function o(a,e){let l=g=>{let p=(g-90)*Math.PI/180;return`${(Math.cos(p)*46).toFixed(2)} ${(Math.sin(p)*46).toFixed(2)}`};return`M0 0L${l(a-e)}A46 46 0 0 1 ${l(a+e)}Z`}return C.subscribe(a=>{S=a,D()}),D(),u(),{get settings(){return S},deflect:te,release:_,render:D,hold(a,e,r){let l=h;h={x:a,y:e};for(let g=0;g<r*1e3-1e-6;g+=U)L();h=l}}}return{create:O,SLEW_MAX:R,ZOOM_RATE:w}})();F.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var De=(function(){"use strict";let n=`xmps-demo-habitability`;function C(){try{let h=JSON.parse(he.getItem(n)||`null`);return h&&typeof h.habitable==`boolean`?h:{habitable:!0}}catch{return{habitable:!0}}}function R(h,E=``){let k=C();if(!(k.habitable===h&&(h||k.cause===E))){try{he.setItem(n,JSON.stringify({habitable:h,cause:E,at:we.now()}))}catch{}O()}}let w=null,U=null;function Q(){let h=c.createElement(`style`);h.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(h),w=c.createElement(`div`),w.className=`non-habitable`,w.id=`nonHabitable`,w.setAttribute(`role`,`alertdialog`),w.setAttribute(`aria-modal`,`true`),w.setAttribute(`aria-labelledby`,`nonHabitableTitle`),w.hidden=!0,w.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(w)}function O(){if(!w)return;let h=C();if(w.hidden=h.habitable,w.querySelector(`#nonHabitableCause`).textContent=h.cause?h.cause.toUpperCase():``,w.querySelectorAll(`button, a`).forEach(E=>E.remove()),U){let E=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});E.onclick=U,w.append(E)}else w.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));h.habitable||c.querySelectorAll(`dialog[open]`).forEach(E=>E.close())}let H=!1;function S({onRestart:h}={}){U=h||U,w||Q(),H||(H=!0,Se(`storage`,E=>{(E.key===n||E.key===null)&&O()})),O()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?S():Se(`DOMContentLoaded`,()=>S())),{KEY:n,read:C,report:R,watch:S}})();F.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ne=(function(){"use strict";let n=typeof qe<`u`&&qe||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],C=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,R=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,w=null,U=n[0].key;function Q(){let k=n.flatMap(M=>M.consoles.map(G=>G[0]));return ze.pathname.split(`/`).find(M=>k.includes(M))||``}function O(k,M={},G=``){let N=Object.assign(c.createElement(k),M);return G&&(N.innerHTML=G),N}function H(){let k=n.find(N=>N.key===U),M=Q();w.querySelector(`h2`).textContent=k.name.toUpperCase(),w.querySelectorAll(`.qs-tabs button`).forEach(N=>N.setAttribute(`aria-selected`,String(N.dataset.division===U))),w.querySelector(`.qs-list`).replaceChildren(...k.consoles.map(([N,T,Z])=>{let L=N===M?O(`div`,{className:`qs-here`},`<b>${T} <em>YOU ARE HERE</em></b><span>${Z}</span>`):O(`a`,{href:`../${N}/index.html`},`<b>${T}</b><span>${Z}</span>`);return L.setAttribute(`role`,`listitem`),L.dataset.console=N,N===M&&L.setAttribute(`aria-current`,`page`),L}))}function S(){w=O(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),w.setAttribute(`aria-labelledby`,`quickSwitchTitle`),w.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${R}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${n.map(k=>`<button type="button" role="tab" data-division="${k.key}">${k.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,w.querySelector(`.mhead button`).addEventListener(`click`,()=>w.close()),w.querySelectorAll(`.qs-tabs button`).forEach(k=>k.addEventListener(`click`,()=>{U=k.dataset.division,H()})),w.addEventListener(`click`,k=>{k.target===w&&w.close()}),c.body.appendChild(w)}function h(k){U=k,H(),c.getElementById(`menuDialog`)?.close(),w.open||w.showModal()}function E(){let k=c.getElementById(`menuMain`);if(!k||k.querySelector(`.qs-menu`))return;c.head.appendChild(O(`style`,{textContent:C}));let M=Q(),G=O(`div`,{className:`qs-menu`});G.setAttribute(`role`,`group`),G.setAttribute(`aria-labelledby`,`quickSwitchHeading`),G.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let N of n){let T=O(`button`,{type:`button`},`<b>${N.name}</b><span>${N.consoles.length} consoles</span>`);T.dataset.division=N.key,T.setAttribute(`aria-haspopup`,`dialog`),N.consoles.some(Z=>Z[0]===M)&&T.classList.add(`qs-current`),T.addEventListener(`click`,()=>h(N.key)),G.querySelector(`.qs-divisions`).appendChild(T)}k.prepend(G),S()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,E):E(),{divisions:n,open:h}})();F.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Re=(function(){"use strict";let n=`fullscreenToggle`,C=`fullscreenNotice`,w={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},U=`
#${C} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${C}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,Q=c.documentElement,O=!1,H=0,S=()=>c.fullscreenElement||c.webkitFullscreenElement||null,h=()=>S()!==null,E=()=>(typeof Q.requestFullscreen==`function`||typeof Q.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),k=()=>Q.requestFullscreen?Q.requestFullscreen({navigationUI:`hide`}):Q.webkitRequestFullscreen(),M=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),G=(B,D)=>{B&&typeof B.catch==`function`&&B.catch(D)};function N(B,D={},o=``){let a=Object.assign(c.createElement(B),D);return o&&(a.innerHTML=o),a}function T(B,D=`info`){let o=c.getElementById(C);o||(o=N(`div`,{id:C}),c.body.appendChild(o)),o.setAttribute(`role`,D===`error`?`alert`:`status`),o.dataset.kind=D,o.textContent=B,o.hidden=!1,je(H),H=Ae(()=>{o.hidden=!0},7e3)}function Z(){O&&(O=!1,T(w.refused,`error`))}function L(){let B=c.getElementById(`menuDialog`);B?.open&&B.close()}function te(){if(L(),!E()){T(w.unsupported,`error`);return}O=!0;try{G(k(),Z)}catch{Z()}}function _(){L();try{G(M(),()=>{})}catch{}}function u(){let B=c.getElementById(n);if(!B)return;let[D,o]=h()?w.exit:w.enter;B.querySelector(`b`).textContent=D,B.querySelector(`span`).textContent=o}function x(){h()&&O&&T(w.on),O=!1,u()}function X(){let B=c.getElementById(`menuMain`);if(!B||c.getElementById(n))return;c.head.appendChild(N(`style`,{textContent:U}));let D=N(`button`,{type:`button`,id:n},`<b></b><span></span>`);D.addEventListener(`click`,()=>h()?_():te());let o=B.querySelector(`:scope > .qs-menu`);o?o.after(D):B.prepend(D),u(),c.addEventListener(`fullscreenchange`,x),c.addEventListener(`webkitfullscreenchange`,x),c.addEventListener(`fullscreenerror`,Z),c.addEventListener(`webkitfullscreenerror`,Z)}return typeof Fe<`u`&&Fe.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,X):X()),{isFullscreen:h,supported:E}})();F.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ie=(function(){"use strict";let n=`mps-app-mode`,C=`mpsBackToStations`,w=new URL(`../`,ze.href),U=new URL(`app/`,w).href,Q=new Set([w.href,new URL(`index.html`,w).href]),O=u=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${u})`).matches;function H(){return O(`standalone`)||navigator.standalone===!0?!0:O(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function S(){try{return Pe.getItem(n)===`1`}catch{return!1}}function h(){try{Pe.setItem(n,`1`)}catch{}}let E=u=>u.startsWith(w.href);function k(u){if(!u.href||u.id===C)return!1;let x=u.href.split(`#`)[0];return Q.has(x)?(u.href=U,u.removeAttribute(`target`),!0):u.target===`_blank`&&E(u.href)?(u.removeAttribute(`target`),!0):!1}let M=`
#${C} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${C}:hover, #${C}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${C} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function G(){let u=c.createElement(`a`);return u.id=C,u.href=U,u.setAttribute(`aria-label`,`Back to stations`),u.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,u}function N(u){if(u.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...u.childNodes].some(V=>V.nodeType===Node.TEXT_NODE&&V.textContent.trim()))return!0;let x=getComputedStyle(u);return(V=>V&&V!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(V))(x.backgroundColor)||x.backgroundImage!==`none`||parseFloat(x.borderTopWidth)>0||parseFloat(x.borderLeftWidth)>0}function T(u,x,X){if(u.left<0||u.top<0||u.right>innerWidth||u.bottom>innerHeight)return!0;let V=[u.left+2,(u.left+u.right)/2,u.right-2],B=[u.top+2,(u.top+u.bottom)/2,u.bottom-2];for(let D of V)for(let o of B)for(let a of c.elementsFromPoint(D,o)){if(a===x||x.contains(a)||X&&a.contains(X))continue;if(a===c.documentElement||a===c.body)break;let e=a.getBoundingClientRect();if(!(e.width>=innerWidth*.6||e.height>=innerHeight*.6)&&N(a))return!0}return!1}function Z(u){let x=[u,...u.querySelectorAll(`*`)].filter(o=>o!==u||o.childElementCount===0).filter(o=>o.matches(`img, svg, canvas`)||[...o.childNodes].some(a=>a.nodeType===Node.TEXT_NODE&&a.textContent.trim())).map(o=>o.getBoundingClientRect()).filter(o=>o.width&&o.height);if(!x.length)return u.getBoundingClientRect();let X=Math.min(...x.map(o=>o.left)),V=Math.max(...x.map(o=>o.right)),B=Math.min(...x.map(o=>o.top)),D=Math.max(...x.map(o=>o.bottom));return{left:X,right:V,top:B,bottom:D,width:V-X,height:D-B}}function L(u){let x=u.offsetWidth,X=u.offsetHeight,V=c.querySelector(`.brand`),B=[];if(V){let o=Z(V),a=Math.max(8,o.top+(o.height-X)/2);B.push({left:o.right+8,top:a},{left:o.left-8-x,top:a})}B.push({left:8,top:innerHeight-X-8},{left:8,top:8});for(let o of B){let a={left:o.left,top:o.top,right:o.left+x,bottom:o.top+X};if(u.style.left=`${o.left}px`,u.style.top=`${o.top}px`,!T(a,u,V))return o}let D=B[B.length-2];return u.style.left=`${D.left}px`,u.style.top=`${D.top}px`,D}function te(){h(),c.querySelectorAll(`a[href]`).forEach(k),c.addEventListener(`click`,X=>{let V=X.target instanceof Element?X.target.closest(`a[href]`):null;V&&k(V)},!0);let u=c.createElement(`style`);u.textContent=M,c.head.appendChild(u);let x=G();c.body.appendChild(x),L(x),Se(`load`,()=>L(x)),Ae(()=>L(x),600),Se(`resize`,()=>L(x)),Se(`orientationchange`,()=>Ae(()=>L(x),200))}let _=H()||S();return _&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,te):te()),{active:_,picker:U}})();F.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var de=(function(){"use strict";let n={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},C=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],R=1e4,w=`shipsim.demo.combat`,U={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},Q=()=>({critical:{},places:Object.fromEntries(Object.entries(U).filter(([,i])=>i).map(([i])=>[i,{raised:!0,strength:R}]))}),O=[],H=C.map(i=>i.key),S=h();function h(){try{let i=JSON.parse(he.getItem(w)||`null`);if(i&&typeof i==`object`)return{critical:i.critical||{},places:i.places||{}}}catch{}return Q()}function E(){try{he.setItem(w,JSON.stringify(S))}catch{}k()}function k(){for(let i of O)try{i(S)}catch(s){console.error(s)}Y()}ie.addEventListener(`storage`,i=>{i.key===w&&(S=h(),k())});let M=i=>n[i]??i,G=i=>C.find(s=>s.key===i),N=i=>(S.critical[i]||[]).filter(s=>G(i)?.effects.includes(s)),T=(i,s)=>N(i).includes(s),Z=i=>{let s=N(i);return s.length?`CRITICAL: ${s.map(M).join(`; `)}`:``},L=i=>i.filter(s=>N(s).length).map(s=>`CRITICAL \xB7 ${G(s).name}: ${N(s).map(M).join(`; `)}`);function te(i,s){let f=(s||[]).filter(I=>G(i)?.effects.includes(I));f.length?S.critical[i]=f:delete S.critical[i],E()}function _(i,s){let f=N(i);te(i,f.includes(s)?f.filter(I=>I!==s):[...f,s])}function u(){S.critical={},E()}function x(i,s=3){let f=S.places[i];return!f||!f.raised&&f.strength>=R?null:{name:i,raised:!!f.raised,strength:f.strength,maxStrength:R,radiusKm:s}}let X=i=>{let s=`${Math.round(i.maxStrength>0?i.strength/i.maxStrength*100:0)}%`;return i.raised&&i.strength>0?`SHIELD UP ${s}`:i.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},V=i=>{let s=x(i);return!!s&&s.raised&&s.strength>0};function B(i,s,f=R){S.places[i]={raised:!!s,strength:Math.max(0,Math.min(R,f))},E()}function D(i,s=!1){i in U||(U[i]=!!s,s&&!(i in S.places)?(S.places[i]={raised:!0,strength:R},E()):Y())}function o(){S=Q(),E()}function a(i){return O.push(i),()=>O.splice(O.indexOf(i),1)}function e(i){H=i.filter(G),Y()}let r=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,l$2=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,g=null,p=``;function b(i,s={},f=``){let I=Object.assign(c.createElement(i),s);return f&&(I.innerHTML=f),I}function z(i){let s=b(`div`,{className:`dc-comp`+(N(i.key).length?` dc-hit`:``)});s.dataset.component=i.key,s.appendChild(b(`b`,{textContent:i.name.toUpperCase()}));let f=b(`div`,{className:`dc-effects`});for(let I of i.effects){let ee=b(`button`,{type:`button`,textContent:M(I)});ee.dataset.effect=I,ee.setAttribute(`aria-pressed`,String(T(i.key,I))),ee.addEventListener(`click`,()=>_(i.key,I)),f.appendChild(ee)}return s.appendChild(f),s}function W(i){let s=S.places[i]||{raised:!1,strength:R},f=b(`div`,{className:`dc-comp`});f.dataset.place=i,f.appendChild(b(`b`,{textContent:`${i.toUpperCase()} \xB7 ${X(m(l({},s),{maxStrength:R}))}`}));let I=b(`div`,{className:`dc-effects`});for(let[ee,y,K]of[[`Raise`,!0,R],[`Drain`,!0,0],[`Lower`,!1,R]]){let ne=b(`button`,{type:`button`,textContent:ee});ne.dataset.shield=ee.toLowerCase(),ne.setAttribute(`aria-pressed`,String(!!s.raised===y&&s.strength===K)),ne.addEventListener(`click`,()=>B(i,y,K)),I.appendChild(ne)}return f.appendChild(I),f}function Y(){if(!g)return;let i=JSON.stringify([S,H,Object.keys(U)]);if(i===p)return;p=i;let s=g.querySelector(`.dc-list`),f=C.filter(y=>H.includes(y.key)),I=C.filter(y=>!H.includes(y.key)),ee=[...new Set([...Object.keys(U),...Object.keys(S.places)])];s.replaceChildren(...f.map(z),...I.length?[b(`h3`,{textContent:f.length?`OTHER COMPONENTS`:`COMPONENTS`}),...I.map(z)]:[],b(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...ee.map(W))}function P(){Y(),c.getElementById(`menuDialog`)?.close(),g.open||g.showModal()}function d(){let i=c.getElementById(`menuMain`);if(!i||i.querySelector(`#openCritical`))return;c.head.appendChild(b(`style`,{textContent:r})),g=b(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),g.setAttribute(`aria-labelledby`,`criticalTitle`),g.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${l$2}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,g.querySelector(`.mhead button`).addEventListener(`click`,()=>g.close()),g.querySelector(`#criticalClear`).addEventListener(`click`,u),g.querySelector(`#criticalReset`).addEventListener(`click`,()=>{S.places=Q().places,E()}),g.addEventListener(`click`,I=>{I.target===g&&g.close()}),c.body.appendChild(g);let s=b(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,P);let f=i.querySelector(`.qs-menu`);f?f.after(s):i.prepend(s)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,d):d();let j={EFFECTS:n,COMPONENTS:C,PLACE_MAX:R,text:M,component:G,critical:N,has:T,banner:Z,lines:L,set:te,toggle:_,clearCritical:u,placeShield:x,placeShieldText:X,shielded:V,setPlaceShield:B,registerPlace:D,reset:o,onChange:a,page:e,open:P};return ie.DemoCombat=j,j})();return ie.DemoCombat!==void 0&&(de=ie.DemoCombat),F.script(`Command/command.js`,{src:`command.js?v=20261121`}),(function(){"use strict";let{$:n,say:C}=be,R=Ce,w=[[`reactor`,`Reactor`,40],[`warp`,`Warp drive`,30],[`impulse`,`Impulse engine`,20],[`shields`,`Shield generator`,25],[`life`,`Life support`,15],[`array`,`Phaser array`,12],[`cannon`,`Phase cannon`,12],[`torpedo`,`Torpedo launcher`,15],[`sensors`,`Sensors`,10],[`comms`,`Communications`,8],[`transporter`,`Transporter`,18],[`nav`,`Navigation computer`,10]],U={warp:40,shields:65,array:20,sensors:80};function Q(){return{online:!0,dots:[{id:1,state:`repairing`,battery:.72,assignment:`array`,location:`array`,beamTo:``,beamLeft:0},{id:2,state:`beaming`,battery:1,assignment:`warp`,location:`bay`,beamTo:`warp`,beamLeft:6},{id:3,state:`charging`,battery:.45,assignment:`warp`,location:`bay`,beamTo:``,beamLeft:0},{id:4,state:`ready`,battery:1,assignment:``,location:`bay`,beamTo:``,beamLeft:0}],components:w.map(([m,v,q])=>({key:m,name:v,integrity:U[m]??100,seconds:q*60}))}}let O=Q(),H=ve.read(),S={reactor:`reactor`,warp:`warp`,impulse:`impulse`,shields:`shields`,array:`EBW1`,cannon:`EPW1`,torpedo:`TPD1`,sensors:`srs`,comms:`comms`,transporter:`transporter`,nav:`navigation`};de.page([...Object.values(S),`repair`]);let h=t=>S[t]?de.critical(S[t]):[],E=t=>t.map(m=>`<em class="crit" data-effect="${x(m)}" title="${x(de.text(m))}">${x(de.text(m).split(` — `)[0])}</em>`).join(``),k=!0,M=!1;function G(t){for(let m of t.components){let v=t.dots.filter(q=>q.assignment===m.key).length;m.left=v&&m.integrity<100?(100-m.integrity)/100*m.seconds/v:null}return t}let N=()=>H??G(O),T=()=>H?H.continued?`continued`:`live`:`stand-in`,Z={live:{light:`Live from DOT Bay Control`,note:`Live from DOT Bay Control.`,demo:`DOT Bay Control is open and reporting: damage the ship there.`},continued:{light:`DOT Bay Control closed: its last report, repairs continuing`,note:`DOT Bay closed · repairs continuing from its last report`,demo:`DOT Bay Control is closed: its last report carries on. Damage the ship there.`},"stand-in":{light:`Stand-in: DOT Bay Control is closed`,note:`Stand-in ship: open DOT Bay Control in this browser for the live bay.`,demo:`Showing the stand-in ship.`}},L=(t,m)=>{let v=n(t);v.textContent!==m&&(v.textContent=m)},te=t=>{let m=Math.ceil(t),v=Math.floor(m/3600),q=Math.floor(m%3600/60),A=m%60;return v?`${v}h ${String(q).padStart(2,`0`)}m`:q?`${q}m ${String(A).padStart(2,`0`)}s`:`${A}s`},_=t=>t<99.999999999,u=t=>_(t)?t>=50?`warn`:`bad`:`ok`,x=t=>String(t).replace(/[&<>"]/g,m=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[m]),X={ready:`READY`,charging:`CHARGING`,beaming:`BEAMING`,repairing:`REPAIRING`,stranded:`STRANDED`,disabled:`OUT OF ACTION`,maintaining:`MAINTAINING`,"standing-by":`STANDING BY`},V=(t,m,v)=>t.state===`beaming`?t.beamTo===`bay`?`BEAMING HOME`:`BEAMING OUT`:t.state===`ready`&&!v?`NO POWER`:t.state===`ready`&&t.assignment&&!m?`WAITING`:X[t.state]??`—`;function B(t){let v=de.has(`repair`,`dot-count-halved`)&&!t.dots.some(J=>J.state===`disabled`)?Math.floor(t.dots.length/2):0,q=t.powered!==!1,A=t.dots.map((J,ue)=>{if(ue>=t.dots.length-v)return m(l({},J),{state:`disabled`,assignment:``,location:`bay`,beamTo:``,beamLeft:0});let oe=t.components.find(me=>me.key===J.location);return J.state===`repairing`&&oe&&(!q||oe.integrity<=0)?m(l({},J),{state:`standing-by`}):J.state===`repairing`&&oe&&!_(oe.integrity)?m(l({},J),{state:`maintaining`}):J});return m(l({},t),{powered:q,dots:A})}let D=t=>t.state===`repairing`||t.state===`maintaining`||t.state===`standing-by`||t.state===`stranded`||t.state===`beaming`&&t.beamTo!==`bay`;function o(t,m){return t.state===`disabled`?`Bay critical damage`:t.state===`repairing`||t.state===`maintaining`||t.state===`standing-by`?`At ${m(t.location)}`:t.state===`stranded`?`Stranded at ${m(t.location)}`:t.state===`beaming`?t.beamTo===`bay`?`To the bay \xB7 ${te(t.beamLeft)}`:`To ${m(t.beamTo)} \xB7 ${te(t.beamLeft)}`:t.assignment?`In the bay \xB7 next ${m(t.assignment)}`:`In the bay`}function a(){let t=B(N()),m=$=>t.components.find(ae=>ae.key===$)?.name??$,v=t.components.filter($=>_($.integrity)),q=v.slice().sort(($,ae)=>$.integrity-ae.integrity)[0],A=t.dots.filter(D).length;L(`damageCount`,String(v.length)),L(`deployedCount`,`${A} of ${t.dots.length}`),L(`worstName`,q?`${q.name} ${Math.floor(q.integrity)}%`:`All OK`),n(`statusStrip`).dataset.level=v.length?q.integrity<50?`bad`:`warn`:`ok`,n(`statusStrip`).setAttribute(`aria-label`,`Ship status: ${v.length} damaged, ${A} DOTs out${q?`, worst ${q.name} at ${Math.floor(q.integrity)}%`:``}${H?H.continued?` (continued)`:``:` (stand-in)`}`),n(`sourceLight`).dataset.level=T(),n(`sourceLight`).title=Z[T()].light,n(`statusBadge`).hidden=!v.length,L(`statusBadge`,String(v.length));let J=t.dots.length>0;L(`dotsChip`,J?t.online?t.powered?`${A} DEPLOYED`:`NO POWER`:`BAY OFFLINE`:`NO REPAIR BAY`),n(`dotsChip`).dataset.level=!J||!t.online||!t.powered?`bad`:A?`busy`:`ok`;let ue=n(`dotGrid`),oe=JSON.stringify([t.online,t.powered,t.dots.map($=>[$.state,$.beamTo,$.location,$.assignment,Math.round($.battery*100),Math.ceil($.beamLeft)])]);ue.dataset.key!==oe&&(ue.dataset.key=oe,ue.innerHTML=t.dots.map($=>{let ae=Math.round($.battery*100);return`<div class="dot-card" data-state="${$.state}" data-out="${D($)}"><div class="drow"><i class="dnum">${$.id}</i><b>${V($,t.online,t.powered)}</b></div><span class="dwhere">${x(o($,m))}</span><div class="drow battery"><div class="bar"><i style="width:${ae}%" data-level="${ae<20?`low`:`ok`}"></i></div><small>${ae}%</small></div></div>`}).join(``)),L(`componentsChip`,v.length?`${v.length} DAMAGED`:`ALL OK`),n(`componentsChip`).dataset.level=v.length?`warn`:`ok`;let me=t.components.slice().sort(($,ae)=>$.integrity-ae.integrity||$.name.localeCompare(ae.name)),le=n(`componentList`),ge=d(t),ke=JSON.stringify(me.map($=>[$.key,Math.floor($.integrity*10),t.dots.filter(ae=>ae.assignment===$.key).map(ae=>ae.id+ae.state),Math.ceil($.left??-1),h($.key),ge.find(ae=>ae.key===$.key)?.units??0]));le.dataset.key!==ke&&(le.dataset.key=ke,le.innerHTML=me.map($=>{let ae=t.dots.filter(xe=>xe.assignment===$.key),He=_($.integrity),Te=ge.find(xe=>xe.key===$.key),Ve=Te?`<i class="station-chip" data-station-slot="${x($.key)}" title="Station drones: ${Te.units} unit${Te.units===1?``:`s`}, ${Te.rate.toFixed(2)}% a second \u2014 not under crew control">S${Te.units}</i>`:``,Ue=ae.map(xe=>`<i data-state="${xe.state}" title="DOT ${xe.id}">${xe.id}</i>`).join(``)+Ve||(He?`No DOTs`:`OK`),$e=h($.key),Ge=$e.length?`<div class="crits" data-critical-of="${x($.key)}">${E($e)}</div>`:``,Ye=$.left!=null?`${te($.left)} left`:He?`${te((100-$.integrity)/100*$.seconds)} for one DOT`:``;return`<li data-level="${u($.integrity)}" data-component="${x($.key)}" data-critical="${$e.length>0}"><div class="crow"><span class="cname">${x($.name)}</span><b>${Math.floor($.integrity)}%</b></div><div class="bar"><i style="width:${$.integrity}%"></i></div>${Ge}<div class="crow sub"><span class="cdots">${Ue}</span><span>${Ye}</span></div></li>`}).join(``)),W(t),j(t,ge),L(`sourceNote`,Z[T()].note),n(`sourceNote`).dataset.level=T(),pe()}let e={forward:`FORWARD`,starboard:`STARBOARD`,aft:`AFT`,port:`PORT`},r={pulse:`PULSE`,beam:`BEAM`,torpedo:`TORPEDO`,shieldonly:`SHIELD ONLY`},l$3=[[`ZLX01A`,`Black Pearl`],[`ZLX02C`,`Red Meridian`],[`ASH-07`,`Ash Corsair Viper`],[`ASH-11`,`Ash Corsair Talon`]],g=()=>({integrity:2400,integrityMax:2400,lastHit:null,hostiles:[]}),p=g(),b=-1,z=()=>p.integrity<=0;function W(t){let m=Math.max(0,Math.min(100,p.integrity/p.integrityMax*100)),v=z()?`bad`:m>=75?`ok`:m>=25?`warn`:`bad`;L(`hullValue`,`${Math.floor(m)}%`),L(`hullPoints`,`${p.integrity.toFixed(0)} of ${p.integrityMax.toFixed(0)}`),L(`hullChip`,z()?`DESTROYED`:v===`ok`?`SOUND`:v===`warn`?`DAMAGED`:`CRITICAL`),n(`hullChip`).dataset.level=v,n(`hullPanel`).dataset.level=v,n(`hullFill`).style.width=`${m}%`;let q=p.hostiles;n(`hostileRow`).hidden=!q.length,L(`hostileCount`,String(q.length)),L(`hostileNames`,q.slice(0,3).map(le=>le.name||le.registry).join(`, `)+(q.length>3?` +${q.length-3}`:``));let A=p.lastHit;L(`lastHitAgo`,A?`${te(Math.max(0,(we.now()-A.at)/1e3))} AGO`:`—`),A&&A.at!==b&&(b>=0&&(n(`hullPanel`).classList.remove(`hit`),n(`hullPanel`).offsetWidth,n(`hullPanel`).classList.add(`hit`)),b=A.at),n(`lastHitShake`).hidden=!A?.shake;let J=n(`lastHitRows`),ue=JSON.stringify([A,t.components.length]);if(J.dataset.key===ue)return;if(J.dataset.key=ue,!A){J.innerHTML=`<p class="none">No hits taken.</p>`;return}let oe=A.component?t.components.find(le=>le.key===A.component)?.name??A.component:null;J.innerHTML=[[`SIDE`,e[A.side]??A.side.toUpperCase()],[`FIRED`,`${x(A.byName||A.by)} \xB7 ${r[A.kind]??x(A.kind.toUpperCase())}`],[`SHIELD STOPPED`,`${A.shieldStopped.toFixed(1)} KD`],[`HULL DAMAGE`,`${A.hullDamage.toFixed(1)} KD`,A.hullDamage>0?`bad`:``],[`COMPONENT`,oe?`${x(oe)} \u2212${A.componentDamage.toFixed(1)}`:`None`,oe?`warn`:``]].map(([le,ge,ke])=>`<div${ke?` data-level="${ke}"`:``}><dt>${le}</dt><dd>${ge}</dd></div>`).join(``)+(A.critical?`<div class="hit-critical" data-level="bad"><dt>CRITICAL</dt><dd>${E([A.critical])}</dd></div>`:``),J.title=A.critical?de.text(A.critical):``}function Y(t={}){let[m,v]=l$3[Math.floor(Math.random()*l$3.length)],q=t.kind??(Math.random()<.5?`pulse`:`beam`),A=t.hullDamage??Math.round((q===`torpedo`?120+Math.random()*120:20+Math.random()*80)*10)/10,J={at:we.now(),by:t.by??m,byName:t.byName??(t.by?``:v),kind:q,side:t.side??[`forward`,`starboard`,`aft`,`port`][Math.floor(Math.random()*4)],shieldStopped:t.shieldStopped??Math.round((q===`torpedo`?60:30+Math.random()*60)*10)/10,hullDamage:A,shake:t.shake??q===`torpedo`,component:null,componentDamage:0,critical:null},ue=N().components,oe=t.component!==void 0?t.component:A>0&&Math.random()<.7?ue[Math.floor(Math.random()*ue.length)].key:null;if(oe){J.component=oe,J.componentDamage=t.componentDamage??Math.round(A*.25*10)/10;let me=O.components.find(ke=>ke.key===oe);me&&!H&&(me.integrity=Math.max(0,Math.round((me.integrity-J.componentDamage)*10)/10));let le=de.component(S[oe])?.effects??[],ge=t.critical!==void 0?t.critical:le.length&&Math.random()<.4?le[Math.floor(Math.random()*le.length)]:null;ge&&le.includes(ge)&&(J.critical=ge,de.has(S[oe],ge)||de.toggle(S[oe],ge))}return p.integrity=Math.max(0,p.integrity-A),p.lastHit=J,p.hostiles.some(me=>me.registry===J.by)||p.hostiles.push({registry:J.by,name:J.byName}),a(),J}let P={name:`Earth Orbital Station`,multiplier:2,unitRate:.05,units:2};function d(t){return M?t.components.filter(m=>_(m.integrity)&&m.integrity>0).map(m=>({key:m.key,name:m.name,units:P.units,rate:P.unitRate*P.units*P.multiplier})):[]}function j(t,m){if(n(`stationPanel`).hidden=!M,!M)return;L(`stationChip`,`\xD7${P.multiplier}`),L(`stationNote`,`${P.name} \u2014 not under crew control`);let v=n(`stationList`),q=JSON.stringify(m.map(A=>[A.key,A.units,A.rate]));v.dataset.key!==q&&(v.dataset.key=q,v.innerHTML=m.map(A=>`<li data-station-slot="${x(A.key)}"><span class="cname">${x(A.name)}</span><span class="sunits">${A.units} unit${A.units===1?``:`s`}</span><b>${A.rate.toFixed(2)}%/s</b></li>`).join(``)||`<li class="sidle">Standing by: nothing to repair.</li>`)}function i(t){if(!(!M||H))for(let m of d(G(O))){let v=O.components.find(q=>q.key===m.key);v.integrity=Math.min(100,v.integrity+m.rate*t)}}let s=Le.create({onChange:I}),f=R.read();function I(t=R.read()){f=t,c.querySelectorAll(`[data-view-mode]`).forEach(v=>v.setAttribute(`aria-pressed`,String(v.dataset.viewMode===f.mode))),L(`modeChip`,{srs:`SHORT RANGE`,lrs:`LONG RANGE`,dual:`BOTH`,none:`SCOPE ONLY`}[f.mode]);let m=R.FILTERS.filter(([v])=>f.labels[v]).length;L(`labelsChip`,m===R.FILTERS.length?`ALL ON`:m?`${m} OF ${R.FILTERS.length} ON`:`ALL OFF`),[...n(`labelGrid`).children].forEach(v=>v.setAttribute(`aria-pressed`,String(f.labels[v.dataset.label]))),n(`labelsOn`).disabled=m===R.FILTERS.length,n(`labelsOff`).disabled=!m;for(let v of[`srs`,`lrs`])L(v+`RangeChip`,R.rangeLabel(v,f[v])),[...n(v+`Ranges`).children].forEach(q=>q.setAttribute(`aria-pressed`,String(q.dataset.range===f[v])))}function ee(t,m){I(R.write(t)),m&&C(m)}c.querySelectorAll(`[data-view-mode]`).forEach(t=>{t.onclick=()=>ee({mode:t.dataset.viewMode},`View screen: ${R.modeLabel(t.dataset.viewMode)}.`)}),n(`labelGrid`).replaceChildren(...R.FILTERS.map(([t,m])=>{let v=Object.assign(c.createElement(`button`),{type:`button`,className:`toggle light`});return v.innerHTML=`<i aria-hidden="true"></i>${m}`,v.dataset.label=t,v.onclick=()=>ee({labels:{[t]:!f.labels[t]}}),v}));for(let[t,m,v]of[[`srs`,R.SRS_RANGES,`Short-range`],[`lrs`,R.LRS_RANGES,`Long-range`]])n(t+`Ranges`).replaceChildren(...m.map(([q,A])=>{let J=Object.assign(c.createElement(`button`),{type:`button`,textContent:A});return J.dataset.range=q,J.onclick=()=>ee({[t]:q},`${v} scanner on the view screen: ${A}.`),J}));let y=t=>Object.fromEntries(R.FILTERS.map(([m])=>[m,t]));n(`labelsOn`).onclick=()=>ee({labels:y(!0)},`View screen labels on.`),n(`labelsOff`).onclick=()=>ee({labels:y(!1)},`View screen labels off.`),R.subscribe(t=>I(t));let K=[`status`,`view`,`range`,`labels`],ne=`xmps-command-tab`;function ye(t){K.includes(t)||(t=`status`);for(let m of K)n(m+`Tab`).hidden=m!==t,n(m+`TabBtn`).setAttribute(`aria-selected`,String(m===t)),n(m+`TabBtn`).tabIndex=m===t?0:-1;t===`view`&&s.render();try{he.setItem(ne,t)}catch{}}c.querySelectorAll(`[data-tab]`).forEach(t=>t.onclick=()=>ye(t.dataset.tab)),n(`statusTabBtn`).parentElement.addEventListener(`keydown`,t=>{let m={ArrowRight:1,ArrowLeft:-1}[t.key];if(!m)return;let v=K[(K.findIndex(q=>n(q+`TabBtn`).getAttribute(`aria-selected`)===`true`)+m+K.length)%K.length];ye(v),n(v+`TabBtn`).focus()}),n(`statusStrip`).onclick=()=>ye(`status`),be.wireDialogs();function ce(t){n(`menuMain`).hidden=t!==`main`,n(`demoControls`).hidden=t!==`demo`,n(`menuBack`).hidden=t===`main`,L(`menuTitle`,t===`main`?`MENU`:`DEMO CONTROLS`),pe()}n(`menuBtn`).onclick=()=>(ce(`main`),be.openDialog(`menuDialog`)),n(`openDemoControls`).onclick=()=>ce(`demo`),n(`menuBack`).onclick=()=>ce(`main`);function pe(){if(!(!n(`menuDialog`).open||n(`demoControls`).hidden)){L(`demoSource`,Z[T()].demo);for(let t of[`demoDamage`,`demoRepair`,`demoReset`,`demoBayPower`])n(t).disabled=!!H;n(`demoDock`).setAttribute(`aria-pressed`,String(M)),n(`demoBayPower`).setAttribute(`aria-pressed`,String(k))}}n(`demoHit`).onclick=()=>{let t=Y();C(`Hit ${e[t.side].toLowerCase()} by ${t.byName}: ${t.hullDamage.toFixed(1)} KD to the hull${t.critical?` — critical damage`:``}.`)},n(`demoTorpedo`).onclick=()=>{let t=Y({kind:`torpedo`});C(`Torpedo hit by ${t.byName}: ${t.hullDamage.toFixed(1)} KD to the hull.`)},n(`demoHullRepair`).onclick=()=>{p=g(),C(`Hull repaired; no hostiles in contact.`),a()},n(`demoDock`).onclick=()=>{M=!M,C(M?`Docked at Earth Orbital Station: its drones repair the ship.`:`Undocked: the station drones stay behind.`),a()},n(`demoBayPower`).onclick=()=>{k=!k,O.powered=k,C(k?`Repair bay powered.`:`Repair bay without power: the DOTs stand by.`),a()},n(`demoDamage`).onclick=()=>{let t=O.components[Math.floor(Math.random()*O.components.length)];t.integrity=Math.max(0,Math.round(t.integrity-20-Math.random()*40)),C(`${t.name} damaged: ${t.integrity}% integrity.`),a()},n(`demoRepair`).onclick=()=>{for(let t of O.components)t.integrity=100;p=g();for(let t of O.dots)Object.assign(t,{state:`ready`,battery:1,assignment:``,location:`bay`,beamTo:``,beamLeft:0});C(`Stand-in ship repaired.`),a()},n(`demoReset`).onclick=()=>{O=Q(),O.powered=k=!0,p=g(),M=!1,C(`Stand-in ship reset.`),a()},ve.subscribe(t=>(H=t,a())),Me(()=>{H=ve.read(),i(1),a()},1e3),de.onChange(()=>a());let se=`status`;try{se=he.getItem(ne)||`status`}catch{}ye(se),a(),I(),be.startClock(),be.guardTouch(),c.addEventListener(`gesturestart`,t=>t.preventDefault()),c.addEventListener(`dblclick`,t=>t.preventDefault(),{passive:!1}),ie.CommandControl={state:()=>structuredClone({ship:N(),live:!!H,view:R.read(),tab:K.find(t=>!n(t+`Tab`).hidden)}),showTab:ye,refresh(){H=ve.read(),a()},camera:s,takeHit:Y,dock(t){M=!!t,a()},bayPower(t){k=O.powered=!!t,a()},hull:()=>structuredClone(p),setIntegrity(t,m){let v=O.components.find(q=>q.key===t);v&&(v.integrity=m),a()}}})(),ie.CommandControl!==void 0&&(Oe=ie.CommandControl),{ConsoleUI:[()=>be,n=>{be=n}],ViewScreenSettings:[()=>Ce,n=>{Ce=n}],DotBayReport:[()=>ve,n=>{ve=n}],TacticalCamera:[()=>Le,n=>{Le=n}],Habitability:[()=>De,n=>{De=n}],QuickSwitch:[()=>Ne,n=>{Ne=n}],FullscreenMenu:[()=>Re,n=>{Re=n}],AppShell:[()=>Ie,n=>{Ie=n}],DemoCombat:[()=>de,n=>{de=n}],CommandControl:[()=>Oe,n=>{Oe=n}]}}export{ut as background,bt as css,mt as folder,ft as markup,ht as rootAttributes,yt as run,vt as scripts,pt as slug,gt as webgl};