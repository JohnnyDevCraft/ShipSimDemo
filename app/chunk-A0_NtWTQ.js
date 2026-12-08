import{n as m,t as l}from"./main-3FGQLQWZ.js";var ut=`Docking`;var pt=`docking`;var mt=!1;var gt=!1;var ft={class:`docking`};var ht=`/* Shared/console.css */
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
  left: calc(var(--pad) * 2 + var(--left-w)); top: calc(var(--top-h) + 0.5rem);
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(100dvh - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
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
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--green);
}
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="busy"] { color: var(--cyan); border-color: rgba(79, 214, 255, 0.5); }
.advisory[data-level="off"] { color: var(--muted); }
.dock { padding: 0.75rem 2.1rem 0; }
/* The panels sit at the top; the columns stop above the bottom bar, which is wider than the gap between them. */
.col.left, .col.right { bottom: calc(var(--dock-h) + 0.5rem); }
.dock button { min-width: 5.6rem; }
.dock button[data-level="on"] { color: var(--green); }
.dock button[data-level="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[data-level="busy"] { color: var(--cyan); }
.dock button[data-level="busy"] .ring { border-color: var(--cyan); animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { box-shadow: 0 0 1.1rem var(--glow); } 50% { box-shadow: 0 0 0.3rem var(--glow); } }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#logDialog { width: min(40rem, 94vw); }
.log { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.4rem; max-height: 55dvh; overflow: auto; }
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
</dialog>`;var vt=[`Shared/console-ui.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Docking/docking.js`,`Shared/habitability.js`];function yt(A){var le=A.globals.window;A.globals.self;A.globals.globalThis;A.globals.top;A.globals.parent;var d=A.globals.document,Me=A.globals.location;A.globals.history;var ge=A.globals.localStorage,De=A.globals.sessionStorage,fe=A.globals.setTimeout,Ne=A.globals.setInterval,Oe=A.globals.clearTimeout;A.globals.clearInterval;var Ie=A.globals.requestAnimationFrame;A.globals.cancelAnimationFrame;var ue=A.globals.addEventListener;A.globals.removeEventListener;A.globals.dispatchEvent;A.globals.open;A.globals.Audio;A.globals.AudioContext;A.globals.webkitAudioContext;A.globals.fetch;var Pe=A.globals.performance,ye=A.globals.Date;A.globals.MPS_CLOCK;var $e=A.globals.MPS_STATIONS,qe=A.globals.MPS_DISPLAY;A.globals.module;A.globals.exports;A.globals.define;var oe,ke,xe,Se,de,we,Ee;A.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var oe=(function(){"use strict";let n=t=>d.getElementById(t),M=(t,i,c)=>Math.min(c,Math.max(i,t)),ee=()=>parseFloat(getComputedStyle(d.documentElement).fontSize)||16;function v(){G(),Ne(G,1e3)}let I=null;function V(t){let i=n(`notice`);i.textContent!==t&&(i.textContent=t),i.classList.add(`show`),Oe(I),I=fe(()=>i.classList.remove(`show`),4500)}let F=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,H={LY:F,BKM:1e9,MKM:1e6,KM:1};function D(t){return t>=F*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function P(t){let i=D(t),c=t/H[i];return(c>=100?c.toLocaleString(void 0,{maximumFractionDigits:0}):c.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function B(t){let i=D(t),c=t/H[i],h={LY:c===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return c.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+h}let $=t=>NavWorld.courseLabel(t),X=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function N(t,i){let{min:c,max:h,step:y}=i,p=i.value,E=Infinity,T=-Infinity,q=!1,R=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let s=m=>t.querySelector(`.vs-`+m),x=m=>h===c?0:(m-c)/(h-c);function r(m){let b=y?Math.round((m-c)/y)*y+c:m;return M(+b.toFixed(6),Math.max(c,T),Math.min(h,E))}function o(){let m=x(p)*100;s(`thumb`).style.bottom=m+`%`,s(`fill`).style.height=m+`%`,s(`limit`).hidden=!(E<h),E<h&&(s(`limit`).style.height=(1-x(E))*100+`%`),s(`floor`).hidden=!(T>c),T>c&&(s(`floor`).style.height=x(T)*100+`%`),s(`value`).textContent=i.label?i.label(p):``,t.setAttribute(`aria-valuemin`,c),t.setAttribute(`aria-valuemax`,h),t.setAttribute(`aria-valuenow`,+p.toFixed(4)),t.setAttribute(`aria-valuetext`,i.format?i.format(p):String(p)),t.setAttribute(`aria-disabled`,String(q)),t.tabIndex=q?-1:0,t.querySelectorAll(`.vs-tick`).forEach(b=>b.classList.toggle(`current`,Math.abs(+b.dataset.value-p)<1e-6))}function f(m,b){if(m=r(m),m===p)return o();p=m,o(),b&&i.onInput?.(p)}function S(m){let b=s(`body`).getBoundingClientRect();f(c+M(1-(m.clientY-b.top)/b.height,0,1)*(h-c),!0)}t.addEventListener(`pointerdown`,m=>{q||(m.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(m.pointerId),R=!0,S(m))}),t.addEventListener(`pointermove`,m=>R&&S(m));for(let m of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(m,()=>R=!1);t.addEventListener(`keydown`,m=>{if(q)return;let b=i.keyStep||y,Q={ArrowUp:b,ArrowRight:b,ArrowDown:-b,ArrowLeft:-b,PageUp:b*5,PageDown:-b*5};if(m.key in Q)f(p+Q[m.key],!0);else if(m.key===`Home`)f(c,!0);else if(m.key===`End`)f(h,!0);else return;m.preventDefault()});function Y(m){s(`scale`).replaceChildren(...m.map(b=>{let Q=d.createElement(`div`);return Q.className=`vs-tick`+(b.label?` major`:``),Q.style.bottom=x(b.value)*100+`%`,Q.dataset.value=b.value,b.label&&Q.append(Object.assign(d.createElement(`b`),{textContent:b.label})),Q})),o()}return o(),{get value(){return p},set:m=>f(m,!1),setRange(m,b){c=m,h=b,p=r(p),o()},setLimit(m){m!==E&&(E=m,p=r(p),o())},setFloor(m){m!==T&&(T=m,p=r(p),o())},setDisabled(m){m!==q&&(q=m,o())},setTicks:Y}}function C(t,i){let c=String(i.value??``),h=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=t.querySelector(`[data-entry]`),p=t.querySelector(`.keypad-error`),E=()=>y.textContent=c||`0`;function T(s){p.textContent=``,s===`CLR`?c=``:s===`⌫`?c=h?``:c.slice(0,-1):s===`±`?i.signed&&(c=c.startsWith(`-`)?c.slice(1):`-`+c):(h&&(c=c.startsWith(`-`)&&i.signed?`-`:``),s===`.`?!c.includes(`.`)&&(i.decimals??3)>0&&(c+=c.replace(`-`,``)?`.`:`0.`):c.replace(/[-.]/g,``).length<10&&(!c.includes(`.`)||c.split(`.`)[1].length<(i.decimals??3))&&(c+=s)),h=!1,E()}let q=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...q.map(s=>{if(!s)return d.createElement(`span`);let x=Object.assign(d.createElement(`button`),{type:`button`,textContent:s});return x.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[s]||s),x.onclick=()=>T(s),s===`⌫`&&(x.style.gridColumn=`span 2`),x}));function R(){let s=Number(c),x=c===``||c===`-`||!Number.isFinite(s)?`Enter a number.`:i.validate?.(s);if(x)return p.textContent=x;i.onSave(s)}t.querySelector(`[data-save]`).onclick=R,t.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),t.onkeydown=s=>{if(/^[0-9.]$/.test(s.key))T(s.key);else if(s.key===`Backspace`)T(`⌫`);else if(s.key===`-`&&i.signed)T(`±`);else if(s.key===`Enter`)R();else return;s.preventDefault()},E(),t.querySelector(`[data-save]`).focus()}function W(t,i,c={}){t.setAttribute(`inputmode`,`none`);let h=Object.assign(d.createElement(`div`),{className:`search-keys`,hidden:!0});h.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=h.querySelector(`.search-status`),E=()=>p.textContent=c.status?c.status():``;function T(o){let f=t.selectionStart??t.value.length,S=t.selectionEnd??t.value.length;t.setRangeText(o,f,S,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function q(){let o=t.selectionStart??t.value.length,f=t.selectionEnd??t.value.length;o===f&&o>0?t.setRangeText(``,o-1,f,`end`):o!==f&&t.setRangeText(``,o,f,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function R(o){if(o===`DONE`)return x();o===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):o===`⌫`?q():T(o===`SPACE`?` `:c.upper?o:o.toLowerCase())}h.querySelector(`.search-rows`).replaceChildren(...y.map(o=>{let f=Object.assign(d.createElement(`div`),{className:`search-row`});return f.replaceChildren(...[...o].map(S=>{let Y=Object.assign(d.createElement(`button`),{type:`button`,textContent:S===`SPACE`?``:S});return Y.dataset.key=S,Y.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[S]||S),S===`DONE`&&(Y.className=`primary`),Y.addEventListener(`pointerdown`,m=>m.preventDefault()),Y.addEventListener(`mousedown`,m=>m.preventDefault()),Y.onclick=()=>R(S),Y})),f})),i.after(h);function s(){!h.hidden||c.enabled&&!c.enabled()||(i.hidden=!0,h.hidden=!1,E())}function x(){h.hidden=!0,i.hidden=!1,t.blur(),c.onDone?.()}return t.addEventListener(`focus`,s),t.addEventListener(`click`,s),t.addEventListener(`input`,()=>queueMicrotask(E)),t.addEventListener(`keydown`,o=>{o.key===`Enter`&&(o.preventDefault(),x())}),{show:s,hide:x,reset:()=>{h.hidden=!0,i.hidden=!1},element:h}}function _(t){let i=n(t);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function K(){d.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>_(t.dataset.open)),d.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),d.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,i=>{i.target===t&&t.close()}))}function Z(t,i,{onChange:c}={}){let h=Object.fromEntries(Object.entries(i).map(([R,s])=>[R,s.value])),y=t.querySelector(`.fields-view`),p=d.createElement(`div`);p.hidden=!0,y.after(p);let E=y.querySelector(`[data-error]`);function T(){p.hidden=!0,y.hidden=!1}function q(){for(let[R,s]of Object.entries(i))t.querySelector(`[data-field="${R}"] [data-value]`).textContent=s.format(h[R])}for(let[R,s]of Object.entries(i))t.querySelector(`[data-field="${R}"] [data-edit]`).onclick=()=>{E.textContent=``,y.hidden=!0,p.hidden=!1,C(p,m(l({},s),{unit:typeof s.unit==`function`?s.unit():s.unit,value:h[R],onSave(x){h[R]=x,T(),q(),c?.(R,x)},onCancel:T}))};return t.addEventListener(`cancel`,R=>{p.hidden||(R.preventDefault(),T())}),t.addEventListener(`close`,T),q(),{values:h,paint:q,error:R=>E&&(E.textContent=R),closePad:T}}function ae(t,i,c,h){let y=c,p=()=>t.querySelectorAll(`[${i}]`).forEach(E=>E.classList.toggle(`active`,E.getAttribute(i)===y));return t.querySelectorAll(`[${i}]`).forEach(E=>E.onclick=()=>{y=E.getAttribute(i),p(),h?.(y)}),p(),{get value(){return y}}}let g=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,e=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function z(t,i,c,h){let y=d.createElement(`canvas`);y.width=t*c,y.height=i*c;let p=y.getContext(`2d`);p.scale(c,c);let E=7,T=()=>((E=E*16807%2147483647)-1)/2147483646,q=p.createRadialGradient(t/2,i/2,0,t/2,i/2,Math.hypot(t,i)/2);q.addColorStop(0,`#061428`),q.addColorStop(1,`#01050c`),p.fillStyle=q,p.fillRect(0,0,t,i);for(let[x,r,o,f]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let S=p.createRadialGradient(x*t,r*i,0,x*t,r*i,o*Math.max(t,i));S.addColorStop(0,f),S.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=S,p.fillRect(0,0,t,i)}let R=Math.round(t*i/(h*h*5)),s=h/16;for(let x=0;x<R;x++){let r=T();p.fillStyle=`rgba(${200+T()*55}, ${210+T()*45}, 255, ${.15+r*r*.7})`,p.beginPath(),p.arc(T()*t,T()*i,(.3+r**3*1.2)*s,0,Math.PI*2),p.fill()}return y}function L(t){let i=10**Math.floor(Math.log10(t)),c=t/i;return(c<=1?1:c<=2?2:c<=2.5?2.5:c<=5?5:10)*i}function k(t,i,c,h){if(![...t,...i].every(Number.isFinite))return null;let y=i[0]-t[0],p=i[1]-t[1],E=0,T=1,q=[-y,y,-p,p],R=[t[0],c-t[0],t[1],h-t[1]];for(let s=0;s<4;s++){if(q[s]===0){if(R[s]<0)return null;continue}let x=R[s]/q[s];if(q[s]<0?E=Math.max(E,x):T=Math.min(T,x),E>T)return null}return[t[0]+E*y,t[1]+E*p,t[0]+T*y,t[1]+T*p]}function j(t,i,{width:c,height:h,rem:y,avoid:p=[],keepClear:E=null}){let T=(s,x=400)=>`${x} ${s*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,q=[...d.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(s=>{let x=s.getBoundingClientRect();return{x:x.left,y:x.top,w:x.width,h:x.height}});for(let s of i)q.push({x:s.x-y*.45,y:s.y-y*.45,w:y*.9,h:y*.9});let R=y*1.05;i.sort((s,x)=>x.priority-s.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let s of i){t.font=T(.84,500);let x=t.measureText(s.name).width;t.font=T(.76);let r=s.detail?t.measureText(s.detail).width:0,o=Math.max(x,r),f=s.detail?R*2:R,S=s.radius+y*.55,m=[[s.x+S,s.y-R*.75],[s.x-S-o,s.y-R*.75],[s.x-o/2,s.y-S-f],[s.x-o/2,s.y+S]].find(([U,re])=>U<y*.3||re<y*.3||U+o>c-y*.3||re+f>h-y*.3||p.some(ne=>U<ne.x+ne.w&&U+o>ne.x&&re<ne.y+ne.h&&re+f>ne.y)||E&&!s.insideHub&&Math.hypot(M(E.cx,U,U+o)-E.cx,M(E.cy,re,re+f)-E.cy)<E.r?!1:!q.some(ne=>U<ne.x+ne.w+y*.3&&U+o+y*.3>ne.x&&re<ne.y+ne.h+y*.2&&re+f+y*.2>ne.y));if(!m)continue;let[b,Q]=m,pe={x:b,y:Q,w:o,h:f};q.push(pe),s.contact&&(s.contact.labelBox=pe),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=y*.35,t.font=T(.84,500),t.fillStyle=`#eef7ff`,t.fillText(s.name,b,Q+R*.8),s.detail&&(t.font=T(.76),t.fillStyle=`#9fbad1`,t.fillText(s.detail,b,Q+R*1.82)),t.restore()}}function l$1(){d.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function G(){let t=new ye,i=c=>String(c).padStart(2,`0`);n(`stardate`).textContent=`${t.getFullYear()+500}.${i(t.getMonth()+1)}.${i(t.getDate())}`,n(`clock`).textContent=`${i(t.getHours())}:${i(t.getMinutes())}:${i(t.getSeconds())}`}return{$:n,clamp:M,rem:ee,say:V,units:H,unitFor:D,formatDistance:P,distanceWords:B,courseLabel:$,turnLabel:X,verticalSlider:N,keypad:C,searchKeyboard:W,openDialog:_,wireDialogs:K,fieldForm:Z,segmented:ae,angleFormat:g,numberFormat:e,buildStarfield:z,niceStep:L,clipSegment:k,placeLabels:j,guardTouch:l$1,paintClock:G,startClock:v}})();A.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var ke=(function(){"use strict";let n=typeof $e<`u`&&$e||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],M=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,ee=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,I=n[0].key;function V(){let $=n.flatMap(X=>X.consoles.map(N=>N[0]));return Me.pathname.split(`/`).find(X=>$.includes(X))||``}function F($,X={},N=``){let C=Object.assign(d.createElement($),X);return N&&(C.innerHTML=N),C}function H(){let $=n.find(C=>C.key===I),X=V();v.querySelector(`h2`).textContent=$.name.toUpperCase(),v.querySelectorAll(`.qs-tabs button`).forEach(C=>C.setAttribute(`aria-selected`,String(C.dataset.division===I))),v.querySelector(`.qs-list`).replaceChildren(...$.consoles.map(([C,W,_])=>{let K=C===X?F(`div`,{className:`qs-here`},`<b>${W} <em>YOU ARE HERE</em></b><span>${_}</span>`):F(`a`,{href:`../${C}/index.html`},`<b>${W}</b><span>${_}</span>`);return K.setAttribute(`role`,`listitem`),K.dataset.console=C,C===X&&K.setAttribute(`aria-current`,`page`),K}))}function D(){v=F(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),v.setAttribute(`aria-labelledby`,`quickSwitchTitle`),v.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${ee}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${n.map($=>`<button type="button" role="tab" data-division="${$.key}">${$.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelectorAll(`.qs-tabs button`).forEach($=>$.addEventListener(`click`,()=>{I=$.dataset.division,H()})),v.addEventListener(`click`,$=>{$.target===v&&v.close()}),d.body.appendChild(v)}function P($){I=$,H(),d.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function B(){let $=d.getElementById(`menuMain`);if(!$||$.querySelector(`.qs-menu`))return;d.head.appendChild(F(`style`,{textContent:M}));let X=V(),N=F(`div`,{className:`qs-menu`});N.setAttribute(`role`,`group`),N.setAttribute(`aria-labelledby`,`quickSwitchHeading`),N.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let C of n){let W=F(`button`,{type:`button`},`<b>${C.name}</b><span>${C.consoles.length} consoles</span>`);W.dataset.division=C.key,W.setAttribute(`aria-haspopup`,`dialog`),C.consoles.some(_=>_[0]===X)&&W.classList.add(`qs-current`),W.addEventListener(`click`,()=>P(C.key)),N.querySelector(`.qs-divisions`).appendChild(W)}$.prepend(N),D()}return d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,B):B(),{divisions:n,open:P}})();A.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var xe=(function(){"use strict";let n=`fullscreenToggle`,M=`fullscreenNotice`,v={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},I=`
#${M} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${M}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,V=d.documentElement,F=!1,H=0,D=()=>d.fullscreenElement||d.webkitFullscreenElement||null,P=()=>D()!==null,B=()=>(typeof V.requestFullscreen==`function`||typeof V.webkitRequestFullscreen==`function`)&&(d.fullscreenEnabled===!0||d.webkitFullscreenEnabled===!0),$=()=>V.requestFullscreen?V.requestFullscreen({navigationUI:`hide`}):V.webkitRequestFullscreen(),X=()=>d.exitFullscreen?d.exitFullscreen():d.webkitExitFullscreen?.(),N=(k,j)=>{k&&typeof k.catch==`function`&&k.catch(j)};function C(k,j={},l=``){let G=Object.assign(d.createElement(k),j);return l&&(G.innerHTML=l),G}function W(k,j=`info`){let l=d.getElementById(M);l||(l=C(`div`,{id:M}),d.body.appendChild(l)),l.setAttribute(`role`,j===`error`?`alert`:`status`),l.dataset.kind=j,l.textContent=k,l.hidden=!1,Oe(H),H=fe(()=>{l.hidden=!0},7e3)}function _(){F&&(F=!1,W(v.refused,`error`))}function K(){let k=d.getElementById(`menuDialog`);k?.open&&k.close()}function Z(){if(K(),!B()){W(v.unsupported,`error`);return}F=!0;try{N($(),_)}catch{_()}}function ae(){K();try{N(X(),()=>{})}catch{}}function g(){let k=d.getElementById(n);if(!k)return;let[j,l]=P()?v.exit:v.enter;k.querySelector(`b`).textContent=j,k.querySelector(`span`).textContent=l}function e(){P()&&F&&W(v.on),F=!1,g()}function z(){let k=d.getElementById(`menuMain`);if(!k||d.getElementById(n))return;d.head.appendChild(C(`style`,{textContent:I}));let j=C(`button`,{type:`button`,id:n},`<b></b><span></span>`);j.addEventListener(`click`,()=>P()?ae():Z());let l=k.querySelector(`:scope > .qs-menu`);l?l.after(j):k.prepend(j),g(),d.addEventListener(`fullscreenchange`,e),d.addEventListener(`webkitfullscreenchange`,e),d.addEventListener(`fullscreenerror`,_),d.addEventListener(`webkitfullscreenerror`,_)}return typeof qe<`u`&&qe.installed||(d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,z):z()),{isFullscreen:P,supported:B}})();A.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Se=(function(){"use strict";let n=`mps-app-mode`,M=`mpsBackToStations`,v=new URL(`../`,Me.href),I=new URL(`app/`,v).href,V=new Set([v.href,new URL(`index.html`,v).href]),F=g=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${g})`).matches;function H(){return F(`standalone`)||navigator.standalone===!0?!0:F(`fullscreen`)&&!d.fullscreenElement&&!!navigator.serviceWorker?.controller}function D(){try{return De.getItem(n)===`1`}catch{return!1}}function P(){try{De.setItem(n,`1`)}catch{}}let B=g=>g.startsWith(v.href);function $(g){if(!g.href||g.id===M)return!1;let e=g.href.split(`#`)[0];return V.has(e)?(g.href=I,g.removeAttribute(`target`),!0):g.target===`_blank`&&B(g.href)?(g.removeAttribute(`target`),!0):!1}let X=`
#${M} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${M}:hover, #${M}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${M} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function N(){let g=d.createElement(`a`);return g.id=M,g.href=I,g.setAttribute(`aria-label`,`Back to stations`),g.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,g}function C(g){if(g.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...g.childNodes].some(L=>L.nodeType===Node.TEXT_NODE&&L.textContent.trim()))return!0;let e=getComputedStyle(g);return(L=>L&&L!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(L))(e.backgroundColor)||e.backgroundImage!==`none`||parseFloat(e.borderTopWidth)>0||parseFloat(e.borderLeftWidth)>0}function W(g,e,z){if(g.left<0||g.top<0||g.right>innerWidth||g.bottom>innerHeight)return!0;let L=[g.left+2,(g.left+g.right)/2,g.right-2],k=[g.top+2,(g.top+g.bottom)/2,g.bottom-2];for(let j of L)for(let l of k)for(let G of d.elementsFromPoint(j,l)){if(G===e||e.contains(G)||z&&G.contains(z))continue;if(G===d.documentElement||G===d.body)break;let t=G.getBoundingClientRect();if(!(t.width>=innerWidth*.6||t.height>=innerHeight*.6)&&C(G))return!0}return!1}function _(g){let e=[g,...g.querySelectorAll(`*`)].filter(l=>l!==g||l.childElementCount===0).filter(l=>l.matches(`img, svg, canvas`)||[...l.childNodes].some(G=>G.nodeType===Node.TEXT_NODE&&G.textContent.trim())).map(l=>l.getBoundingClientRect()).filter(l=>l.width&&l.height);if(!e.length)return g.getBoundingClientRect();let z=Math.min(...e.map(l=>l.left)),L=Math.max(...e.map(l=>l.right)),k=Math.min(...e.map(l=>l.top)),j=Math.max(...e.map(l=>l.bottom));return{left:z,right:L,top:k,bottom:j,width:L-z,height:j-k}}function K(g){let e=g.offsetWidth,z=g.offsetHeight,L=d.querySelector(`.brand`),k=[];if(L){let l=_(L),G=Math.max(8,l.top+(l.height-z)/2);k.push({left:l.right+8,top:G},{left:l.left-8-e,top:G})}k.push({left:8,top:innerHeight-z-8},{left:8,top:8});for(let l of k){let G={left:l.left,top:l.top,right:l.left+e,bottom:l.top+z};if(g.style.left=`${l.left}px`,g.style.top=`${l.top}px`,!W(G,g,L))return l}let j=k[k.length-2];return g.style.left=`${j.left}px`,g.style.top=`${j.top}px`,j}function Z(){P(),d.querySelectorAll(`a[href]`).forEach($),d.addEventListener(`click`,z=>{let L=z.target instanceof Element?z.target.closest(`a[href]`):null;L&&$(L)},!0);let g=d.createElement(`style`);g.textContent=X,d.head.appendChild(g);let e=N();d.body.appendChild(e),K(e),ue(`load`,()=>K(e)),fe(()=>K(e),600),ue(`resize`,()=>K(e)),ue(`orientationchange`,()=>fe(()=>K(e),200))}let ae=H()||D();return ae&&(d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,Z):Z()),{active:ae,picker:I}})();A.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var de=(function(){"use strict";let n={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},M=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],ee=1e4,v=`shipsim.demo.combat`,I={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},V=()=>({critical:{},places:Object.fromEntries(Object.entries(I).filter(([,r])=>r).map(([r])=>[r,{raised:!0,strength:ee}]))}),F=[],H=M.map(r=>r.key),D=P();function P(){try{let r=JSON.parse(ge.getItem(v)||`null`);if(r&&typeof r==`object`)return{critical:r.critical||{},places:r.places||{}}}catch{}return V()}function B(){try{ge.setItem(v,JSON.stringify(D))}catch{}$()}function $(){for(let r of F)try{r(D)}catch(o){console.error(o)}q()}le.addEventListener(`storage`,r=>{r.key===v&&(D=P(),$())});let X=r=>n[r]??r,N=r=>M.find(o=>o.key===r),C=r=>(D.critical[r]||[]).filter(o=>N(r)?.effects.includes(o)),W=(r,o)=>C(r).includes(o),_=r=>{let o=C(r);return o.length?`CRITICAL: ${o.map(X).join(`; `)}`:``},K=r=>r.filter(o=>C(o).length).map(o=>`CRITICAL \xB7 ${N(o).name}: ${C(o).map(X).join(`; `)}`);function Z(r,o){let f=(o||[]).filter(S=>N(r)?.effects.includes(S));f.length?D.critical[r]=f:delete D.critical[r],B()}function ae(r,o){let f=C(r);Z(r,f.includes(o)?f.filter(S=>S!==o):[...f,o])}function g(){D.critical={},B()}function e(r,o=3){let f=D.places[r];return!f||!f.raised&&f.strength>=ee?null:{name:r,raised:!!f.raised,strength:f.strength,maxStrength:ee,radiusKm:o}}let z=r=>{let o=`${Math.round(r.maxStrength>0?r.strength/r.maxStrength*100:0)}%`;return r.raised&&r.strength>0?`SHIELD UP ${o}`:r.raised?`SHIELD DRAINED`:`SHIELD DOWN ${o}`},L=r=>{let o=e(r);return!!o&&o.raised&&o.strength>0};function k(r,o,f=ee){D.places[r]={raised:!!o,strength:Math.max(0,Math.min(ee,f))},B()}function j(r,o=!1){r in I||(I[r]=!!o,o&&!(r in D.places)?(D.places[r]={raised:!0,strength:ee},B()):q())}function l$2(){D=V(),B()}function G(r){return F.push(r),()=>F.splice(F.indexOf(r),1)}function t(r){H=r.filter(N),q()}let i=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,c=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,h=null,y=``;function p(r,o={},f=``){let S=Object.assign(d.createElement(r),o);return f&&(S.innerHTML=f),S}function E(r){let o=p(`div`,{className:`dc-comp`+(C(r.key).length?` dc-hit`:``)});o.dataset.component=r.key,o.appendChild(p(`b`,{textContent:r.name.toUpperCase()}));let f=p(`div`,{className:`dc-effects`});for(let S of r.effects){let Y=p(`button`,{type:`button`,textContent:X(S)});Y.dataset.effect=S,Y.setAttribute(`aria-pressed`,String(W(r.key,S))),Y.addEventListener(`click`,()=>ae(r.key,S)),f.appendChild(Y)}return o.appendChild(f),o}function T(r){let o=D.places[r]||{raised:!1,strength:ee},f=p(`div`,{className:`dc-comp`});f.dataset.place=r,f.appendChild(p(`b`,{textContent:`${r.toUpperCase()} \xB7 ${z(m(l({},o),{maxStrength:ee}))}`}));let S=p(`div`,{className:`dc-effects`});for(let[Y,m,b]of[[`Raise`,!0,ee],[`Drain`,!0,0],[`Lower`,!1,ee]]){let Q=p(`button`,{type:`button`,textContent:Y});Q.dataset.shield=Y.toLowerCase(),Q.setAttribute(`aria-pressed`,String(!!o.raised===m&&o.strength===b)),Q.addEventListener(`click`,()=>k(r,m,b)),S.appendChild(Q)}return f.appendChild(S),f}function q(){if(!h)return;let r=JSON.stringify([D,H,Object.keys(I)]);if(r===y)return;y=r;let o=h.querySelector(`.dc-list`),f=M.filter(m=>H.includes(m.key)),S=M.filter(m=>!H.includes(m.key)),Y=[...new Set([...Object.keys(I),...Object.keys(D.places)])];o.replaceChildren(...f.map(E),...S.length?[p(`h3`,{textContent:f.length?`OTHER COMPONENTS`:`COMPONENTS`}),...S.map(E)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...Y.map(T))}function R(){q(),d.getElementById(`menuDialog`)?.close(),h.open||h.showModal()}function s(){let r=d.getElementById(`menuMain`);if(!r||r.querySelector(`#openCritical`))return;d.head.appendChild(p(`style`,{textContent:i})),h=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),h.setAttribute(`aria-labelledby`,`criticalTitle`),h.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${c}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,h.querySelector(`.mhead button`).addEventListener(`click`,()=>h.close()),h.querySelector(`#criticalClear`).addEventListener(`click`,g),h.querySelector(`#criticalReset`).addEventListener(`click`,()=>{D.places=V().places,B()}),h.addEventListener(`click`,S=>{S.target===h&&h.close()}),d.body.appendChild(h);let o=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);o.setAttribute(`aria-haspopup`,`dialog`),o.addEventListener(`click`,R);let f=r.querySelector(`.qs-menu`);f?f.after(o):r.prepend(o)}d.readyState===`loading`?d.addEventListener(`DOMContentLoaded`,s):s();let x={EFFECTS:n,COMPONENTS:M,PLACE_MAX:ee,text:X,component:N,critical:C,has:W,banner:_,lines:K,set:Z,toggle:ae,clearCritical:g,placeShield:e,placeShieldText:z,shielded:L,setPlaceShield:k,registerPlace:j,reset:l$2,onChange:G,page:t,open:R};return le.DemoCombat=x,x})();le.DemoCombat!==void 0&&(de=le.DemoCombat),A.script(`Docking/docking.js`,{src:`docking.js?v=20261109`}),(function(){"use strict";let{$:n,say:M,clamp:ee,numberFormat:v}=oe,I=.1,V=4,F=4,H=.75,D=.5,P=10,B=8,$=4,X=10,N=10800,C=N/600,W=40,_=200,K=`Earth Orbital Station`,Z=`Berth 3`,ae=()=>({phase:`secured`,phaseTime:0,offset:0,moorings:[`engaged`,`engaged`,`engaged`,`engaged`],clamps:[`locked`,`locked`,`locked`,`locked`],umbilical:`retracted`,extension:0,gangway:`sealed`,gangwayProgress:0,fuel:N*.35,fuelState:`off`,fuelWait:0,power:`off`,powerWait:0,powerDisconnect:0,stationFuel:!0,stationPower:!0,approval:3,log:[],clearanceRequired:!0,clearance:null,stationRepair:!0}),g={stationName:K,multiplier:2,systems:[{name:`Warp drive`,units:2,percentPerSecond:.22},{name:`Phaser array`,units:1,percentPerSecond:.28}]},e=ae(),z=()=>e.phase===`secured`,L=()=>e.umbilical===`connected`,k=()=>e.fuel/N,j=()=>e.fuelState!==`off`||e.power!==`off`;function l(a){let u=new ye,w=O=>String(O).padStart(2,`0`);e.log.unshift({time:`${w(u.getHours())}:${w(u.getMinutes())}:${w(u.getSeconds())}`,text:a}),e.log=e.log.slice(0,40),M(a)}function G(){let a=e.phaseTime;e.moorings=e.moorings.map((w,O)=>a>=H*(O+1)?`engaged`:a>=H*O?`tension`:`stowed`);let u=H*4;e.clamps=e.clamps.map((w,O)=>a>=u+D*(O+1)?`locked`:a>=u+D*O?`locking`:`open`),a>=H*4&&!e.mooredLogged&&(e.mooredLogged=!0,l(`Moorings engaged, four of four.`)),a>=5&&(i(`secured`),e.clearance=null,l(`Clamps locked. Ship secured at ${Z}.`))}function t(){let a=e.phaseTime,u=D*4;e.clamps=e.clamps.map((w,O)=>a>=D*(O+1)?`open`:a>=D*O?`releasing`:`locked`),e.moorings=e.moorings.map((w,O)=>a>=u+H*(O+1)?`stowed`:a>=u+H*O?`slack`:`engaged`),a>=5&&(i(`released`),l(`Moorings released. Undock from the Helm to back clear.`))}function i(a){e.phase=a,e.phaseTime=0,e.mooredLogged=!1}let c=a=>a*a*(3-2*a);function h(){e.phaseTime+=I,e.phase===`approach`?(e.offset=_*(1-c(Math.min(1,e.phaseTime/V))),e.phaseTime>=V&&(e.offset=0,i(`contact`),l(`Contact at ${Z}. The station is running out its moorings.`))):e.phase===`contact`?G():e.phase===`releasing`?t():e.phase===`departing`&&(e.offset=_*c(Math.min(1,e.phaseTime/F)),e.phaseTime>=F&&(i(`free`),l(`Clear of ${Z}. Free flight.`))),e.umbilical===`extending`?(e.extension=Math.min(1,e.extension+I/P),e.extension>=1&&(e.umbilical=`connected`,l(`Umbilical connected to the station. Data link up; station life support available.`))):e.umbilical===`retracting`&&(e.extension=Math.max(0,e.extension-I/P),e.extension<=0&&(e.umbilical=`retracted`,l(`Umbilical retracted and stowed.`))),e.gangway===`pressurizing`?(e.gangwayProgress=Math.min(1,e.gangwayProgress+I/B),e.gangwayProgress>=1&&(e.gangway=`open`,l(`Gangway pressurized. Hatches open for crew transfer.`))):e.gangway===`sealing`&&(e.gangwayProgress=Math.max(0,e.gangwayProgress-I/$),e.gangwayProgress<=0&&(e.gangway=`sealed`,l(`Gangway sealed and vented.`))),e.fuelState===`requested`?(e.fuelWait-=I,e.fuelWait<=0&&(e.stationFuel?(e.fuelState=`flowing`,l(`Dock master: fuel approved. Transfer started.`)):(e.fuelState=`off`,l(`Dock master: no fuel available at ${Z}.`)))):e.fuelState===`flowing`&&(e.fuel=Math.min(N,e.fuel+C*I),e.fuel>=N&&(e.fuelState=`off`,l(`Fuel tank full. Transfer complete.`))),e.power===`requested`?(e.powerWait-=I,e.powerWait<=0&&(e.stationPower?(e.power=`on`,l(`Dock master: station power approved. ${W} PU on our bus.`)):(e.power=`off`,l(`Dock master: no power available at ${Z}.`)))):e.power===`disconnecting`&&(e.powerDisconnect-=I,e.powerDisconnect<=0&&(e.power=`off`,l(`Station power disconnected.`)))}function y(){if(e.umbilical===`retracted`){if(!z())return M(`The umbilical extends only once the ship is secured by its clamps.`);e.umbilical=`extending`,l(`Extending the umbilical.`)}else if(L()){if(j())return M(`Stop the fuel transfer and station power before retracting the umbilical.`);e.umbilical=`retracting`,l(`Retracting the umbilical.`)}U()}function p(){if(e.fuelState!==`off`)e.fuelState=`off`,l(`Fuel transfer stopped.`);else{if(!L())return M(`Fuel comes over the umbilical: extend it first.`);if(e.fuel>=N-.5)return M(`The fuel tank is already full.`);e.fuelState=`requested`,e.fuelWait=e.approval,l(`Requesting fuel from the dock master.`)}U()}function E(){if(e.power===`on`)e.power=`disconnecting`,e.powerDisconnect=X,l(`Disconnecting station power.`);else if(e.power===`requested`)e.power=`off`,l(`Station power request withdrawn.`);else if(e.power===`off`){if(!L())return M(`Station power comes over the umbilical: extend it first.`);e.power=`requested`,e.powerWait=e.approval,l(`Requesting station power from the dock master.`)}U()}function T(){if(e.gangway===`sealed`){if(!z())return M(`The gangway pressurizes only once the ship is secured.`);e.gangway=`pressurizing`,l(`Pressurizing the gangway.`)}else e.gangway===`open`&&(e.gangway=`sealing`,l(`Sealing the gangway.`));U()}function q(){let a=[];return e.umbilical!==`retracted`&&a.push(j()?`stop the transfers and retract the umbilical`:`retract the umbilical`),e.gangway!==`sealed`&&a.push(`seal the gangway`),a}function R(){if(!z())return;let a=q();if(a.length)return l(`Dock master: release held. First ${a.join(` and `)}.`),U();i(`releasing`),l(`Dock master: releasing the ship. Clamps opening.`),U()}let s=[[232,170],[232,228],[232,532],[232,590]],x=[[556,288],[436,292],[436,470],[556,474]],r=[318,340,408,430],o=a=>d.createElementNS(`http://www.w3.org/2000/svg`,a);n(`moorings`).append(...s.map((a,u)=>Object.assign(o(`path`),{id:`mooring`+u})),...r.map((a,u)=>{let w=o(`rect`);w.id=`clamp`+u;for(let[O,J]of Object.entries({x:318,y:a,width:34,height:12,rx:3}))w.setAttribute(O,J);return w}));let f={fuel:0,power:0},S=Pe.now();function Y(a=0){let u=482+e.offset+a;return`M${u} ${452+a}C${u} ${610+a},${330+a} ${700+a},250 ${645+a}`}function m(){let a=Pe.now(),u=Math.min(.25,(a-S)/1e3);S=a,n(`ship`).setAttribute(`transform`,`translate(${e.offset} 0)`),s.forEach(([ie,te],se)=>{let[ce,be]=x[se],ve=ce+e.offset,me=e.moorings[se],He=n(`mooring`+se),Ke=me===`engaged`?0:40;He.setAttribute(`d`,`M${ie} ${te}Q${(ie+ve)/2} ${(te+be)/2+Ke} ${ve} ${be}`),He.dataset.state=me}),r.forEach((ie,te)=>{let se=n(`clamp`+te),ce=e.clamps[te];se.dataset.state=ce,se.setAttribute(`x`,ce===`locked`?330:ce===`open`?304:317)}),n(`gangwayTube`).dataset.state=e.gangway,n(`gangwayTube`).style.setProperty(`--fill`,e.gangwayProgress);let w=n(`umbilicalTube`);w.setAttribute(`d`,Y()),w.setAttribute(`pathLength`,`100`),w.style.strokeDasharray=`${Math.max(.001,e.extension*100)} 200`,w.dataset.state=e.umbilical,n(`fuelStream`).setAttribute(`d`,Y(-6)),n(`powerStream`).setAttribute(`d`,Y(6)),n(`fuelStream`).classList.toggle(`idle`,e.fuelState!==`flowing`),n(`powerStream`).classList.toggle(`idle`,e.power!==`on`&&e.power!==`disconnecting`),f.fuel+=(e.fuelState===`flowing`?60:0)*u,f.power+=(e.power===`on`||e.power===`disconnecting`?80:0)*u,n(`fuelStream`).style.strokeDashoffset=f.fuel,n(`powerStream`).style.strokeDashoffset=f.power,n(`socketLamp`).dataset.state=L()?`on`:e.umbilical===`retracted`?`off`:`busy`,n(`reelLamp`).dataset.state=L()?`on`:e.umbilical===`retracted`?`off`:`busy`;let O=k(),J=136*O;n(`tankFill`).setAttribute(`y`,448-J),n(`tankFill`).setAttribute(`height`,J),n(`tankFill`).dataset.level=O<.2?`low`:`ok`}let b=(a,u)=>{let w=n(a);w.textContent!==u&&(w.textContent=u)},Q=a=>{let u=Math.ceil(a),w=Math.floor(u/60);return w?`${w}m ${String(u%60).padStart(2,`0`)}s`:`${u}s`};n(`mooringLamps`).innerHTML=[1,2,3,4].map(a=>`<span class="lamp-cell"><i class="light"></i>M${a}</span>`).join(``),n(`clampLamps`).innerHTML=[1,2,3,4].map(a=>`<span class="lamp-cell"><i class="light"></i>C${a}</span>`).join(``);let pe={free:[`FREE FLIGHT`,`off`],approach:[`APPROACHING`,`busy`],contact:[`DOCKING`,`busy`],secured:[`SECURED`,`ok`],releasing:[`RELEASING`,`busy`],released:[`RELEASED`,`busy`],departing:[`DEPARTING`,`busy`]};function U(){let[a,u]=pe[e.phase];b(`state`,a),n(`stateBox`).dataset.level=u,b(`berthState`,a),n(`berthState`).dataset.level=u,b(`stationRow`,e.phase===`free`?`—`:`${K} \xB7 ${Z}`),b(`contactRow`,e.phase===`free`?`None`:e.phase===`approach`?`Closing \xB7 ${Q(V-e.phaseTime)}`:e.phase===`departing`?`Backing clear`:`Made · collar sealed`),b(`clearanceRow`,e.clearance?`Granted \xB7 ${e.clearance}`:e.clearanceRequired?e.phase===`free`?`Required · hail the station`:`Used for this berth`:`Not required`),n(`clearanceRow`).dataset.level=e.clearance?`ok`:e.clearanceRequired&&e.phase===`free`?`warn`:``;let w=(te,se,ce,be)=>[...n(te).children].forEach((ve,me)=>ve.querySelector(`i`).dataset.state=se[me]===ce?`on`:be.includes(se[me])?`busy`:`off`);w(`mooringLamps`,e.moorings,`engaged`,[`tension`,`slack`]),w(`clampLamps`,e.clamps,`locked`,[`locking`,`releasing`]);let O=e.moorings.filter(te=>te===`engaged`).length,J=e.clamps.filter(te=>te===`locked`).length;b(`mooringCount`,e.moorings.includes(`tension`)?`TENSIONING \xB7 ${O} / 4`:e.moorings.includes(`slack`)?`RELEASING \xB7 ${O} / 4`:O?`ENGAGED \xB7 ${O} / 4`:`STOWED`),b(`clampCount`,e.clamps.includes(`locking`)?`LOCKING \xB7 ${J} / 4`:e.clamps.includes(`releasing`)?`OPENING \xB7 ${J} / 4`:J?`LOCKED \xB7 ${J} / 4`:`OPEN`),n(`mooringCount`).dataset.level=O===4?`ok`:e.moorings.some(te=>te===`tension`||te===`slack`)?`busy`:`off`,n(`clampCount`).dataset.level=J===4?`ok`:e.clamps.some(te=>te===`locking`||te===`releasing`)?`busy`:`off`,b(`gangwayRow`,{sealed:`Sealed`,pressurizing:`Pressurizing \xB7 ${Math.round(e.gangwayProgress*100)}%`,open:`Pressurized · hatches open`,sealing:`Sealing \xB7 ${Math.round((1-e.gangwayProgress)*100)}%`}[e.gangway]),b(`umbilicalRow`,{retracted:`RETRACTED`,extending:`EXTENDING \xB7 ${Math.round(e.extension*100)}%`,connected:`CONNECTED`,retracting:`RETRACTING \xB7 ${Math.round((1-e.extension)*100)}%`}[e.umbilical]),n(`umbilicalRow`).dataset.level=L()?`ok`:e.umbilical===`retracted`?`off`:`busy`,n(`umbilicalFill`).style.width=e.extension*100+`%`,b(`fuelRow`,`${(k()*100).toFixed(1)}%`),n(`fuelFill`).style.width=k()*100+`%`,n(`fuelFill`).dataset.level=k()<.2?`low`:`ok`,b(`fuelSub`,e.fuelState===`flowing`?`Taking fuel \xB7 ${v(C)} units/s \xB7 full in ${Q((N-e.fuel)/C)}`:e.fuelState===`requested`?`Awaiting the dock master`:`${v(Math.round(e.fuel))} of ${v(N)} units`),b(`powerRow`,{off:`OFF`,requested:`REQUESTED`,on:`ON \xB7 ${W} PU`,disconnecting:`DISCONNECTING`}[e.power]),n(`powerRow`).dataset.level=e.power===`on`?`ok`:e.power===`off`?`off`:`busy`,b(`powerSub`,e.power===`on`?`Station power on our bus`:e.power===`disconnecting`?`Disconnecting \xB7 ${Q(e.powerDisconnect)}`:e.power===`requested`?`Awaiting the dock master`:L()?`Available on request`:`Needs the umbilical`),b(`lifeRow`,L()?`Station · over the umbilical`:`Ship`),b(`dataRow`,L()?`Connected · station network`:`Offline`);let ie=[e.fuelState===`flowing`,e.power===`on`].filter(Boolean).length;b(`servicesState`,ie?`${ie} ACTIVE`:L()?`READY`:`NONE`),n(`servicesState`).dataset.level=ie?`busy`:L()?`ok`:`off`,b(`tankPercent`,`${Math.round(k()*100)}%`),b(`busPower`,e.power===`on`?`+${W} PU`:`SHIP POWER`),n(`busPower`).dataset.state=e.power===`on`?`station`:``,Ge(),ne(),Ue(),We(),Fe(),ze()}let re=``;function ne(){let a=de.lines([]),u=a.join(`|`);u!==re&&(re=u,n(`criticalBanner`).replaceChildren(...a.map(w=>{let O=d.createElement(`div`),J=d.createElement(`b`);return J.textContent=`CRITICAL`,O.append(J,w.replace(/^CRITICAL/,``)),O})),n(`criticalBanner`).hidden=!a.length)}let Be=``;function Ue(){let a=z()&&e.stationRepair?g:null,u=JSON.stringify(a);if(u===Be||(Be=u,n(`stationRepair`).hidden=!a,!a))return;let w=a.systems.reduce((O,J)=>O+J.units,0);b(`stationRepairState`,`\xD7${v(a.multiplier)}`),b(`stationRepairNote`,`${a.stationName}'s repair drones \xB7 not under the crew's control`),n(`stationRepairState`).dataset.level=a.systems.length?`busy`:`ok`,n(`stationRepair`).title=`${a.stationName}'s drones repair at ${v(a.multiplier)}\xD7 the rate \xB7 ${w} unit${w===1?``:`s`} at work`,n(`stationRepairList`).replaceChildren(...a.systems.map(O=>{let J=d.createElement(`li`),ie=d.createElement(`span`),te=d.createElement(`b`);return ie.textContent=`${O.name} \xB7 ${O.units} unit${O.units===1?``:`s`}`,te.textContent=`+${O.percentPerSecond.toFixed(2)} %/s`,J.append(ie,te),J}))}function he(a,u,{disabled:w=!1,level:O=``}={}){let J=n(a);J.disabled=w,J.dataset.level=O,J.setAttribute(`aria-pressed`,String(O===`on`)),b(J.querySelector(`span:last-child`).id,u)}function Ge(){let a=e.umbilical;he(`umbilicalBtn`,a===`connected`?`RETRACT UMBILICAL`:a===`extending`?`EXTENDING ${Math.round(e.extension*100)}%`:a===`retracting`?`RETRACTING ${Math.round((1-e.extension)*100)}%`:`EXTEND UMBILICAL`,{disabled:a===`retracted`&&!z()||a===`extending`||a===`retracting`,level:a===`connected`?`on`:a===`retracted`?``:`busy`});let u=e.fuel>=N-.5;he(`fuelBtn`,e.fuelState===`flowing`?`STOP FUEL`:e.fuelState===`requested`?`AWAITING STATION`:u?`TANK FULL`:`REQUEST FUEL`,{disabled:e.fuelState===`off`&&(!L()||u),level:e.fuelState===`flowing`?`on`:e.fuelState===`requested`?`busy`:``}),he(`powerBtn`,e.power===`on`?`STOP POWER`:e.power===`requested`?`AWAITING STATION`:e.power===`disconnecting`?`DISCONNECTING ${Math.ceil(e.powerDisconnect)}s`:`REQUEST POWER`,{disabled:e.power===`off`&&!L()||e.power===`disconnecting`,level:e.power===`on`?`on`:e.power===`off`?``:`busy`});let w=e.gangway;he(`gangwayBtn`,w===`open`?`SEAL GANGWAY`:w===`pressurizing`?`PRESSURIZING ${Math.round(e.gangwayProgress*100)}%`:w===`sealing`?`SEALING`:`PRESSURIZE GANGWAY`,{disabled:w===`sealed`&&!z()||w===`pressurizing`||w===`sealing`,level:w===`open`?`on`:w===`sealed`?``:`busy`})}function We(){let a,u;e.phase===`free`?e.clearance?(a=`Docking clearance from ${e.clearance}. Auto Dock from the Helm within 10 km.`,u=`ok`):e.clearanceRequired?(a=`Free flight. Hail a station from Communications for docking clearance, then dock from the Helm.`,u=`off`):(a=`Free flight. Dock at a station from the Helm.`,u=`off`):e.phase===`approach`?(a=`Closing on ${Z} \xB7 contact in ${Q(V-e.phaseTime)}.`,u=`busy`):e.phase===`contact`?(a=`Contact. The station is running out its moorings and locking the clamps.`,u=`busy`):e.phase===`releasing`?(a=`The station is releasing us: the clamps open, then the moorings reel in.`,u=`busy`):e.phase===`released`?(a=`Released by the station. Undock from the Helm to back clear.`,u=`busy`):e.phase===`departing`?(a=`Clear to depart: backing out of ${Z}.`,u=`busy`):e.fuelState===`flowing`?(a=`Refuelling \xB7 ${(k()*100).toFixed(1)}% \xB7 full in ${Q((N-e.fuel)/C)}.`,u=`busy`):e.umbilical===`extending`||e.umbilical===`retracting`?(a=`Umbilical ${e.umbilical} \xB7 ${Math.round(e.extension*100)}% out.`,u=`busy`):e.fuelState===`requested`||e.power===`requested`?(a=`Awaiting the dock master.`,u=`busy`):L()&&k()<.2?(a=`Fuel at ${(k()*100).toFixed(0)}%. Request fuel from the station.`,u=`warn`):L()?(a=e.power===`on`?`Station power on our bus \xB7 ${W} PU.`:`Umbilical connected. Request fuel or station power.`,u=`ok`):e.gangway===`open`?(a=`Secured at ${Z}. Gangway open for crew transfer.`,u=`ok`):(a=`Secured at ${Z}. Extend the umbilical for station services.`,u=`ok`),b(`advisory`,a),n(`advisory`).dataset.level=u}let Ce=``;function Fe(){if(!n(`logDialog`).open)return;let a=e.log.map(u=>u.time+u.text).join(`|`);a!==Ce&&(Ce=a,n(`logList`).replaceChildren(...e.log.length?e.log.map(u=>Object.assign(d.createElement(`li`),{innerHTML:`<time>${u.time}</time><span></span>`})):[Object.assign(d.createElement(`li`),{className:`empty`,textContent:`Nothing logged yet.`})]),[...n(`logList`).children].forEach((u,w)=>e.log[w]&&(u.querySelector(`span`).textContent=e.log[w].text)))}oe.wireDialogs(),n(`umbilicalBtn`).onclick=y,n(`fuelBtn`).onclick=p,n(`powerBtn`).onclick=E,n(`gangwayBtn`).onclick=T,n(`logBtn`).onclick=()=>{Ce=``,oe.openDialog(`logDialog`),Fe()};let Te=oe.fieldForm(n(`menuDialog`),{fuel:{title:`FUEL IN THE TANK`,unit:`%`,decimals:1,value:35,format:a=>a.toFixed(1)+`%`,validate:a=>a>=0&&a<=100?null:`Enter 0 to 100%.`},approval:{title:`DOCK MASTER REPLY TIME`,unit:`s`,decimals:1,value:e.approval,format:a=>a.toFixed(1)+` s`,validate:a=>a>=0&&a<=60?null:`Enter 0 to 60 seconds.`}},{onChange(a,u){a===`fuel`?e.fuel=N*u/100:e.approval=u,U()}});function Ae(a){n(`menuMain`).hidden=a!==`main`,n(`demoControls`).hidden=a!==`demo`,n(`menuBack`).hidden=a===`main`,b(`menuTitle`,a===`main`?`MENU`:`DEMO CONTROLS`),Te.closePad()}n(`menuBtn`).onclick=()=>(Ae(`main`),oe.openDialog(`menuDialog`)),n(`openDemoControls`).onclick=()=>{Object.assign(Te.values,{fuel:+(k()*100).toFixed(1),approval:e.approval}),Te.paint(),Ae(`demo`),ze()},n(`menuBack`).onclick=()=>Ae(`main`),n(`resetDemo`).onclick=()=>{e=ae(),l(`Demo reset: secured at ${Z}.`),n(`menuDialog`).close(),U()},n(`demoDock`).onclick=()=>{if(e.phase===`free`){if(e.clearanceRequired&&!e.clearance)return M(`Auto Dock refused: no docking clearance. Hail the station from Communications.`);i(`approach`),e.offset=_,l(`Approaching ${K}, ${Z}.`),U()}},n(`demoUndock`).onclick=()=>{if(e.phase===`released`)return i(`departing`),l(`Backing clear of ${K}.`),U();Object.assign(e,{phase:`free`,phaseTime:0,offset:_,moorings:[`stowed`,`stowed`,`stowed`,`stowed`],clamps:[`open`,`open`,`open`,`open`],umbilical:`retracted`,extension:0,gangway:`sealed`,gangwayProgress:0,fuelState:`off`,power:`off`}),l(`Demo: undocked. Free flight.`),U()},n(`demoRelease`).onclick=R,n(`demoClearance`).onclick=()=>{e.phase!==`free`||e.clearance||(e.clearance=K,l(`Docking clearance granted by ${K}.`),U())},n(`demoClearanceRequired`).onchange=()=>{e.clearanceRequired=n(`demoClearanceRequired`).checked,l(e.clearanceRequired?`Stations now require docking clearance.`:`Docking clearance is no longer required.`),U()},n(`demoStationRepair`).onchange=()=>(e.stationRepair=n(`demoStationRepair`).checked,U()),n(`demoStationFuel`).onchange=()=>e.stationFuel=n(`demoStationFuel`).checked,n(`demoStationPower`).onchange=()=>e.stationPower=n(`demoStationPower`).checked;function ze(){!n(`menuDialog`).open||n(`demoControls`).hidden||(n(`demoDock`).disabled=e.phase!==`free`,n(`demoUndock`).disabled=e.phase===`free`,b(`demoUndock`,e.phase===`released`?`AUTO UNDOCK`:`UNDOCK NOW`),n(`demoClearance`).disabled=e.phase!==`free`||!!e.clearance,n(`demoClearanceRequired`).checked=e.clearanceRequired,n(`demoStationRepair`).checked=e.stationRepair,n(`demoRelease`).disabled=!z(),n(`demoStationFuel`).checked=e.stationFuel,n(`demoStationPower`).checked=e.stationPower,b(`demoStatus`,`${pe[e.phase][0].toLowerCase().replace(/^./,a=>a.toUpperCase())} \xB7 umbilical ${e.umbilical} \xB7 gangway ${e.gangway}`))}de.page([]),de.onChange(U),U(),Ne(()=>(h(),U()),I*1e3);let je=()=>{m(),Ie(je)};Ie(je),oe.startClock(),oe.guardTouch(),le.DockingControl={state:()=>structuredClone(e),step(a){for(let u=0;u<a-1e-9;u+=I)h();U(),m()},FUEL_CAPACITY:N,FUEL_RATE:C}})(),le.DockingControl!==void 0&&(we=le.DockingControl),A.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ee=(function(){"use strict";let n=`xmps-demo-habitability`;function M(){try{let P=JSON.parse(ge.getItem(n)||`null`);return P&&typeof P.habitable==`boolean`?P:{habitable:!0}}catch{return{habitable:!0}}}function ee(P,B=``){let $=M();if(!($.habitable===P&&(P||$.cause===B))){try{ge.setItem(n,JSON.stringify({habitable:P,cause:B,at:ye.now()}))}catch{}F()}}let v=null,I=null;function V(){let P=d.createElement(`style`);P.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,d.head.append(P),v=d.createElement(`div`),v.className=`non-habitable`,v.id=`nonHabitable`,v.setAttribute(`role`,`alertdialog`),v.setAttribute(`aria-modal`,`true`),v.setAttribute(`aria-labelledby`,`nonHabitableTitle`),v.hidden=!0,v.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,d.body.append(v)}function F(){if(!v)return;let P=M();if(v.hidden=P.habitable,v.querySelector(`#nonHabitableCause`).textContent=P.cause?P.cause.toUpperCase():``,v.querySelectorAll(`button, a`).forEach(B=>B.remove()),I){let B=Object.assign(d.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});B.onclick=I,v.append(B)}else v.append(Object.assign(d.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));P.habitable||d.querySelectorAll(`dialog[open]`).forEach(B=>B.close())}let H=!1;function D({onRestart:P}={}){I=P||I,v||V(),H||(H=!0,ue(`storage`,B=>{(B.key===n||B.key===null)&&F()})),F()}return d.currentScript?.hasAttribute(`data-watch`)&&(d.body?D():ue(`DOMContentLoaded`,()=>D())),{KEY:n,read:M,report:ee,watch:D}})();return{ConsoleUI:[()=>oe,n=>{oe=n}],QuickSwitch:[()=>ke,n=>{ke=n}],FullscreenMenu:[()=>xe,n=>{xe=n}],AppShell:[()=>Se,n=>{Se=n}],DemoCombat:[()=>de,n=>{de=n}],DockingControl:[()=>we,n=>{we=n}],Habitability:[()=>Ee,n=>{Ee=n}]}}export{mt as background,ht as css,ut as folder,bt as markup,ft as rootAttributes,yt as run,vt as scripts,pt as slug,gt as webgl};