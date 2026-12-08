import{n as m,t as l}from"./main-3FGQLQWZ.js";var _t=`PowerDistribution`;var en=`powerdistribution`;var tn=!1;var nn=!1;var an={class:`power`};var rn=`/* Shared/console.css */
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

/* PowerDistribution/styles.css */
/* Power Distribution. The shared console look is in ../Shared/console.css; this adds the hull bus temperature
   panel, the subsystem cards, the dials, and the subsystem and gauges overlays. Used in landscape. */
:root { --left-w: 17rem; --advisory-h: 2.6rem; }
.mps-console.power {
  background:
    radial-gradient(ellipse at 55% 50%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.power-state span { white-space: nowrap; }
.power-state[data-level="ok"] { color: var(--green); }
.power-state[data-level="bad"] { color: var(--red); }
.thead h2, .thead small { white-space: nowrap; }
.col { bottom: calc(var(--dock-h) + 0.5rem); }

/* Dials: an arc that fills to --value percent, with the reading in the middle */
.dial { --value: 0; --tone: var(--cyan); position: relative; width: 100%; max-width: var(--size, 6rem); aspect-ratio: 1; margin: 0 auto; border-radius: 50%; display: grid; place-items: center; background: conic-gradient(from 225deg, var(--tone) calc(var(--value) * 2.7deg), rgba(90, 140, 190, 0.22) 0 270deg, transparent 270deg); filter: drop-shadow(0 0 0.35rem color-mix(in srgb, var(--tone) 40%, transparent)); }
.dial::before { content: ''; position: absolute; inset: 14%; border-radius: 50%; background: var(--panel-solid); }
.dial b { position: relative; font-size: calc(var(--size, 6rem) * 0.2); font-weight: 600; color: var(--text); font-variant-numeric: tabular-nums; }
.dial.reg { --tone: #7bb4ff; }
.dial.warn { --tone: var(--amber); }
.dial.bad { --tone: var(--red); }

/* \u2500\u2500 Hull bus temperature (left) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.thermal-panel { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.6rem; padding: 0.9rem 1rem 1rem; transition: border-color 0.3s, box-shadow 0.3s; }
.thermal-panel[data-level="warn"] { border-color: rgba(255, 182, 72, 0.7); }
.thermal-panel[data-level="bad"] { border-color: rgba(255, 79, 79, 0.8); box-shadow: 0 0 1.6rem rgba(255, 60, 60, 0.35); }
.thermal-gauge { position: relative; }
.thermal-gauge svg { width: 100%; display: block; overflow: visible; }
.zone { fill: none; stroke-width: 12; stroke-linecap: butt; }
.zone.normal { stroke: #5fe0c6; }
.zone.warn { stroke: #f1c451; }
.zone.critical { stroke: #ff5364; }
.needle { stroke: #fff; stroke-width: 3; stroke-linecap: round; filter: drop-shadow(0 0 3px #fff); }
.hub { fill: #fff; }
.tick { fill: var(--muted); font-size: 9px; letter-spacing: 1px; }
.thermal-gauge b { display: block; margin-top: 0.2rem; text-align: center; font-size: 1.7rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.thermal-status { margin: 0; padding: 0.4rem 0.6rem; border-radius: 0.5rem; text-align: center; font-size: 0.68rem; font-weight: 600; letter-spacing: 0.12em; color: var(--green); background: rgba(79, 224, 141, 0.1); border: 1px solid rgba(79, 224, 141, 0.35); }
.thermal-status[data-level="busy"] { color: var(--cyan); background: rgba(79, 214, 255, 0.08); border-color: rgba(79, 214, 255, 0.35); }
.thermal-status[data-level="warn"] { color: var(--amber); background: rgba(255, 182, 72, 0.1); border-color: rgba(255, 182, 72, 0.5); }
.thermal-status[data-level="bad"] { color: #ff8f9b; background: rgba(255, 79, 79, 0.14); border-color: rgba(255, 79, 79, 0.6); animation: alarm 1s ease-in-out infinite; }
@keyframes alarm { 50% { background: rgba(255, 79, 79, 0.3); } }
@media (prefers-reduced-motion: reduce) { .thermal-status[data-level="bad"] { animation: none; } }
.markers { font-size: 0.6rem; letter-spacing: 0.06em; text-align: center; }
.load-line { display: flex; justify-content: space-between; align-items: baseline; margin-top: 0.2rem; }
.load-line small { font-size: 0.62rem; }
.load-line b { font-size: 1rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.load-bar { position: relative; height: 0.6rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); }
.load-bar i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 1rem; background: linear-gradient(90deg, var(--blue-hi), var(--cyan)); box-shadow: 0 0 0.5rem var(--cyan); transition: width 0.2s; }
.load-bar i[data-level="warn"] { background: linear-gradient(90deg, #c27a14, var(--amber)); box-shadow: 0 0 0.5rem var(--amber); }
.load-bar i[data-level="bad"] { background: linear-gradient(90deg, #b8322e, var(--red)); box-shadow: 0 0 0.5rem var(--red); }
.load-bar .mark { position: absolute; top: -0.25rem; bottom: -0.25rem; width: 2px; background: var(--amber); }
.load-bar .mark.max { left: 75%; }
.load-bar .mark.breach { left: calc(100% - 2px); background: var(--red); }
.load-scale { display: flex; justify-content: space-between; font-size: 0.55rem; letter-spacing: 0.08em; color: var(--dim); }
.load-scale span:nth-child(2) { margin-left: 45%; }
.thermal-panel .rows { margin-top: auto; }

/* \u2500\u2500 Subsystems \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.subsystems-wrap {
  position: fixed; z-index: 1; display: flex; flex-direction: column; gap: 0.6rem;
  left: calc(var(--pad) * 2 + var(--left-w)); right: var(--pad);
  top: calc(var(--top-h) + 0.6rem); bottom: calc(var(--dock-h) + var(--advisory-h) + 1.1rem);
}
.subsystems-head { flex: none; display: flex; align-items: center; gap: 1rem; padding: 0 0.2rem; }
.subsystems-head h2 { margin: 0; font-size: 0.85rem; font-weight: 500; letter-spacing: 0.16em; }
.subsystems-head small { color: var(--cyan); }
.legend { margin-left: auto; display: flex; align-items: center; gap: 0.45rem; font-size: 0.6rem; letter-spacing: 0.12em; color: var(--muted); }
.legend i { width: 0.6rem; height: 0.6rem; border-radius: 50%; margin-left: 0.6rem; }
.legend i.on { background: var(--green); }
.legend i.under { background: var(--amber); }
.legend i.off { background: var(--red); }
.legend i.station { background: #c5a8f0; }
.subsystems { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(12.5rem, 1fr)); grid-auto-rows: minmax(0, 1fr); gap: 0.6rem; }
.subsystem { --tone: var(--green); min-height: 0; display: flex; flex-direction: column; gap: 0.3rem; padding: 0.6rem 0.75rem; text-align: left; letter-spacing: 0.02em; border-color: color-mix(in srgb, var(--tone) 45%, transparent); border-left: 3px solid var(--tone); background: var(--panel); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.subsystem[data-state="under"] { --tone: var(--amber); }
.subsystem[data-state="off"] { --tone: var(--red); background: rgba(20, 8, 14, 0.8); }
.subsystem:hover { border-color: var(--cyan); }
.sub-head { display: flex; justify-content: space-between; align-items: baseline; gap: 0.4rem; }
.sub-head b { font-size: 0.82rem; font-weight: 600; line-height: 1.2; }
.sub-head em { font-style: normal; font-size: 0.55rem; letter-spacing: 0.12em; color: var(--tone); white-space: nowrap; }
.sub-dials { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; align-items: center; }
.sub-dials > span { min-height: 0; display: grid; justify-items: center; gap: 0.2rem; }
.sub-dials .dial { --size: min(4.6rem, 9vh); }
.sub-dials small { font-size: 0.52rem; letter-spacing: 0.1em; white-space: nowrap; }
.subsystem[data-state="off"] .dial { --tone: rgba(255, 90, 90, 0.5); }
.subsystem[data-state="station"] { --tone: #c5a8f0; }
.subsystem[data-state="station"] .dial { --tone: rgba(197, 168, 240, 0.5); }

/* What the bus needs, above the bottom bar */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(var(--pad) * 2 + var(--left-w)); right: var(--pad);
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--green);
}
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.25); }
.advisory[data-level="busy"] { color: var(--cyan); border-color: rgba(79, 214, 255, 0.5); }

/* \u2500\u2500 Dock: quick relay commands light when their relays are on \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button { min-width: 4.4rem; }
.relay-btn[data-state="on"] { color: var(--green); }
.relay-btn[data-state="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.relay-btn[data-state="part"] { color: var(--amber); }
.relay-btn[data-state="part"] .ring { border-color: var(--amber); box-shadow: 0 0 0.9rem rgba(255, 182, 72, 0.4); }
.relay-btn[data-state="station"] { color: #d9c6ff; }
.relay-btn[data-state="station"] .ring { border-color: #c5a8f0; box-shadow: 0 0 0.9rem rgba(197, 168, 240, 0.45); }
.relay-btn[data-state="off"] { color: #ff8f9b; }
.relay-btn[data-state="off"] .ring { border-color: rgba(255, 90, 90, 0.55); background: radial-gradient(circle, rgba(80, 20, 24, 0.6), rgba(20, 4, 6, 0.85)); }
.all-off { color: #ffb4a8; }
.all-off .ring { border-color: #a5513f; background: radial-gradient(circle, rgba(110, 30, 24, 0.7), rgba(30, 6, 6, 0.85)); }

/* \u2500\u2500 Overlays \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.subsystem-modal { width: min(46rem, 94vw); }
.subsystem-modal .mhead small { color: var(--muted); letter-spacing: 0.06em; }
.detail-body { display: grid; gap: 1rem; }
.detail-top { display: grid; grid-template-columns: 13rem 1fr; gap: 1.2rem; align-items: center; }
.relay { display: flex; align-items: center; justify-content: center; gap: 0.8rem; min-height: 4.2rem; font-size: 1rem; font-weight: 600; letter-spacing: 0.14em; border-color: rgba(255, 90, 90, 0.6); background: rgba(60, 14, 18, 0.7); color: #ffc4c4; }
.relay i { width: 1rem; height: 1rem; border-radius: 50%; background: var(--red); box-shadow: 0 0 0.7rem var(--red); }
.relay.on { border-color: var(--green); background: rgba(14, 60, 36, 0.7); color: #c8ffe0; }
.relay.on i { background: var(--green); box-shadow: 0 0 0.7rem var(--green); }
.regulation { display: flex; flex-direction: column; gap: 0.45rem; }
.reg-head { display: flex; justify-content: space-between; align-items: baseline; }
.reg-head small { font-size: 0.62rem; }
.reg-head b { font-size: 1.3rem; font-weight: 500; color: #7bb4ff; font-variant-numeric: tabular-nums; }
.regulator { -webkit-appearance: none; appearance: none; width: 100%; height: 2.4rem; margin: 0; background: transparent; cursor: pointer; touch-action: none; }
.regulator::-webkit-slider-runnable-track { height: 0.7rem; border-radius: 1rem; border: 1px solid var(--edge); background: linear-gradient(90deg, #7bb4ff var(--fill, 100%), rgba(10, 35, 66, 0.85) var(--fill, 100%)); }
.regulator::-moz-range-track { height: 0.7rem; border-radius: 1rem; border: 1px solid var(--edge); background: linear-gradient(90deg, #7bb4ff var(--fill, 100%), rgba(10, 35, 66, 0.85) var(--fill, 100%)); }
.regulator::-webkit-slider-thumb { -webkit-appearance: none; width: 1.9rem; height: 1.9rem; margin-top: -0.65rem; border-radius: 50%; border: 2px solid #c8f3ff; background: radial-gradient(circle at 50% 45%, #bff1ff 0 22%, #4cc3ff 40%, #1268d8 72%); box-shadow: 0 0 0.8rem var(--cyan); }
.regulator::-moz-range-thumb { width: 1.9rem; height: 1.9rem; border-radius: 50%; border: 2px solid #c8f3ff; background: radial-gradient(circle at 50% 45%, #bff1ff 0 22%, #4cc3ff 40%, #1268d8 72%); box-shadow: 0 0 0.8rem var(--cyan); }
.regulator:focus-visible { outline: 2px solid var(--cyan); outline-offset: 4px; border-radius: 1rem; }
.regulator:disabled { opacity: 0.4; cursor: not-allowed; }
.reg-scale { display: flex; justify-content: space-between; font-size: 0.55rem; letter-spacing: 0.1em; color: var(--dim); }
.fixed-note { margin: 0; padding: 1rem; border: 1px dashed var(--edge-soft); border-radius: 0.7rem; text-align: center; font-size: 0.7rem; letter-spacing: 0.12em; color: var(--muted); }
.gauge-grid { display: grid; gap: 0.8rem 0.6rem; }
.gauge-grid.four { grid-template-columns: repeat(4, 1fr); }
.gauge-grid.six { grid-template-columns: repeat(3, 1fr); }
.gauge { display: grid; justify-items: center; gap: 0.35rem; text-align: center; }
.gauge small { font-size: 0.56rem; letter-spacing: 0.1em; }
.gauge-grid.four .dial { --size: 6rem; }
.gauge-grid.six .dial { --size: 8.5rem; }
.capability:empty, .detail-notice:empty { display: none; }
.detail-notice { margin: 0; padding: 0.5rem 0.7rem; border-radius: 0.5rem; font-size: 0.75rem; letter-spacing: 0.06em; color: var(--amber); background: rgba(255, 182, 72, 0.1); border: 1px solid rgba(255, 182, 72, 0.45); }
.detail-notice[data-level="info"] { color: #d9c6ff; background: rgba(197, 168, 240, 0.12); border-color: rgba(197, 168, 240, 0.5); }
.detail-notice[data-level="bad"] { color: #ff8f9b; background: rgba(255, 79, 79, 0.12); border-color: rgba(255, 79, 79, 0.55); }
.demo-pick { display: grid; gap: 0.35rem; font-size: 0.62rem; letter-spacing: 0.12em; color: var(--muted); }
.demo-pick select { width: 100%; }
.demo-setting { display: grid; grid-template-columns: auto 1fr 5.5rem; gap: 0.8rem; align-items: center; }
.demo-setting small { font-size: 0.6rem; }
.demo-setting input { width: 100%; accent-color: var(--cyan); }
.demo-setting b { text-align: right; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; }
.warp-demo { display: grid; gap: 0.6rem; }
.coil { display: grid; grid-template-columns: auto 1fr auto; gap: 0.6rem; align-items: center; }
.coil small { font-size: 0.6rem; }
.coil b { font-weight: 500; font-variant-numeric: tabular-nums; min-width: 3rem; text-align: right; }
.gauges-modal { width: min(44rem, 94vw); }
.unmet { font-size: 0.68rem; letter-spacing: 0.12em; }
.unmet[data-level="ok"] { color: var(--green); }
.unmet[data-level="bad"] { color: #ff8f9b; }
.gauges-modal .mnote { margin-top: 1rem; }
/* With the science components' cards (Science Console spec O6) there can be up to 18: narrower columns keep them in
   as few rows as before, so no card is cut short. */
.subsystems:has(> :nth-child(16)) { grid-template-columns: repeat(auto-fill, minmax(10.8rem, 1fr)); }

/* Critical damage (Combat, Beta9): the banner over the cards and in the overlay, the badge and red edge on a damaged card (the live console's). */
.crit-banner { flex: none; margin: 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: rgba(255, 79, 79, 0.14); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
.crit-banner div + div { margin-top: 0.2rem; }
.crit-badge { display: inline-block; padding: 0 0.35rem; border: 1px solid var(--red); border-radius: 3px; color: #ffb3b3; font-size: 0.55rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
.sub-tags { display: inline-flex; align-items: baseline; gap: 0.3rem; white-space: nowrap; }
.subsystem[data-critical="true"] { box-shadow: inset 0 0 0 1px rgba(255, 79, 79, 0.6), 0 0 0.6rem rgba(255, 60, 60, 0.25); }
`;var on=`<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">POWER DISTRIBUTION</div>
    <div class="scan-caption">HULL BUS \xB7 SUBSYSTEM RELAYS AND REGULATORS \xB7 POWER IN PU</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state power-state" id="stateBox" title="Bus load"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6Z"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the hull bus temperature, always on screen -->
<div class="col left">
  <section class="panel thermal-panel" id="thermalPanel" aria-label="Hull bus temperature">
    <div class="thead"><h2>HULL BUS</h2><small>TEMPERATURE</small></div>
    <div class="thermal-gauge">
      <svg viewBox="0 0 200 128" role="img" aria-label="Hull bus temperature, 0 to 530 K">
        <path d="M24 110A76 76 0 0 1 98.8 34" class="zone normal"/>
        <path d="M101.2 34A76 76 0 0 1 171.9 85.4" class="zone warn"/>
        <path d="M172.6 87.7A76 76 0 0 1 176 110" class="zone critical"/>
        <line id="busNeedle" x1="100" y1="110" x2="24" y2="110" class="needle"/>
        <circle cx="100" cy="110" r="5" class="hub"/>
        <text x="20" y="126" class="tick" text-anchor="middle">0</text>
        <text x="180" y="126" class="tick" text-anchor="middle">530 K</text>
      </svg>
      <b id="busTemperature">0.0 K</b>
    </div>
    <p id="thermalStatus" class="thermal-status" role="status">\u2014</p>
    <p class="mnote markers">NORMAL 89 K \xB7 WARNING 265 K \xB7 CRITICAL 477 K \xB7 BREACH 530 K</p>
    <div class="load-line"><small>BUS LOAD</small><b id="busLoad">\u2014</b></div>
    <div class="load-bar" aria-hidden="true"><i id="busLoadFill"></i><span class="mark max" title="Max bus power 150 PU"></span><span class="mark breach" title="Breach power 200 PU"></span></div>
    <div class="load-scale" aria-hidden="true"><span>0</span><span>150 MAX</span><span>200</span></div>
    <dl class="rows">
      <div><dt>HEADROOM</dt><dd id="busHeadroom">\u2014</dd></div>
      <div><dt>TREND</dt><dd id="thermalTrend">\u2014</dd></div>
      <div><dt>MAX BUS POWER</dt><dd>150 PU</dd></div>
      <div><dt>BREACH POWER</dt><dd>200 PU</dd></div>
    </dl>
  </section>
</div>

<!-- The subsystems fill the rest of the screen; tap one to open it -->
<main class="subsystems-wrap" aria-label="Power subsystems">
  <div class="subsystems-head"><h2>POWER SUBSYSTEMS</h2><small id="onCount"></small><span class="legend"><i class="on"></i>ON<i class="under"></i>LOW POWER<i class="off"></i>OFF<i class="station"></i>STATION</span></div>
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <div id="subsystems" class="subsystems"></div>
</main>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Power functions">
  <button type="button" data-open="gaugesDialog" id="gaugesBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-5"/><circle cx="12" cy="16" r="1.4"/></svg></span>GAUGES</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="impulseBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M6 20h12"/></svg></span>IMPULSE</button>
  <button type="button" id="warpBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h12M3 15h12"/><path d="M15 6l6 6-6 6"/></svg></span>WARP</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="sensorsBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12 17.5 6.5"/></svg></span>SENSORS</button>
  <button type="button" id="weaponsBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/></svg></span>WEAPONS</button>
  <button type="button" id="shieldsBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6Z"/></svg></span>SHIELDS</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="lifeBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></span>LIFE SUPPORT</button>
  <button type="button" id="navigationBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></svg></span>NAVIGATION</button>
  <button type="button" id="commsBtn" class="relay-btn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 13v8"/><circle cx="12" cy="11" r="1.6"/><path d="M8.5 7.5a5 5 0 0 0 0 7M15.5 7.5a5 5 0 0 1 0 7M5.6 4.6a9 9 0 0 0 0 12.8M18.4 4.6a9 9 0 0 1 0 12.8"/></svg></span>COMMS</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="allOffBtn" class="all-off"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/></svg></span>ALL OFF</button>
</nav>

<!-- A subsystem: relay, regulator and gauges -->
<dialog id="subsystemDialog" class="modal subsystem-modal" aria-labelledby="detailTitle">
  <div class="mhead"><h2 id="detailTitle">SUBSYSTEM</h2><small id="detailName"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="detail-body">
    <div class="detail-top">
      <button type="button" id="relayBtn" class="relay" aria-pressed="true"><i aria-hidden="true"></i><span id="relayLabel">RELAY ON</span></button>
      <div id="regulation" class="regulation">
        <div class="reg-head"><small>POWER REGULATOR</small><b id="regValue">100%</b></div>
        <input id="regulatorInput" class="regulator" type="range" min="0" max="100" step="1" value="100" aria-label="Power regulator">
        <div class="reg-scale" aria-hidden="true"><span>0%</span><span>AVAILABLE POWER LIMIT</span><span>100%</span></div>
      </div>
      <p id="fixedNote" class="fixed-note" hidden>FIXED DEMAND \xB7 ON / OFF ONLY</p>
    </div>
    <div id="detailGauges" class="gauge-grid four"></div>
    <p class="mnote" id="detailAvailable"></p>
    <p class="mnote capability" id="detailCapability"></p>
    <p class="detail-notice" id="detailNotice" role="status"></p>
    <div id="detailCritical" class="crit-banner" data-testid="detail-critical" role="alert" hidden></div>
  </div>
</dialog>

<!-- Every bus gauge in one place -->
<dialog id="gaugesDialog" class="modal gauges-modal" aria-labelledby="gaugesTitle">
  <div class="mhead"><h2 id="gaugesTitle">BUS GAUGES</h2><small id="gaugeUnmet" class="unmet"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="gaugeGrid" class="gauge-grid six"></div>
  <p class="mnote" id="gaugeSources"></p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Reactor power, station power, the battery's bus switch, subsystem demand and warp charging, life support time and the hot bus preview</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Every relay on, regulators at 100%, a cold bus</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>SUPPLY</h3>
        <label class="switch"><input type="checkbox" id="demoReactor"><span></span>Reactor on</label>
        <div class="field" data-field="reactorSupply"><div><small>REACTOR POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <label class="switch"><input type="checkbox" id="demoDocked"><span></span>Docked</label>
        <label class="switch"><input type="checkbox" id="demoUmbilical"><span></span>Umbilical attached</label>
        <label class="switch"><input type="checkbox" id="demoSync"><span></span>Power sync: 40 PU of station power</label>
        <label class="switch"><input type="checkbox" id="demoBatteryBus"><span></span>Battery bus power (set on Battery Control)</label>
      </div>
      <div class="msection">
        <h3>SUBSYSTEM DEMAND</h3>
        <label class="demo-pick">Subsystem<select id="demoSubsystem" aria-label="Subsystem"></select></label>
        <div id="demoSetting" class="demo-setting"><small>OPERATING SETTING</small><input id="settingInput" type="range" min="0" max="100" value="50" aria-label="Requested operating setting"><b id="settingValue">50%</b></div>
        <div id="warpDemo" class="warp-demo" hidden>
          <div class="coil"><small>COIL CHARGE</small><div class="bar"><i id="coilFill"></i></div><b id="coilValue">0%</b></div>
          <div class="mrow"><button type="button" id="chargeBtn">CHARGE NACELLES</button><button type="button" id="engageBtn">ENGAGE WARP</button></div>
        </div>
        <p class="mnote">Stands in for the subsystems themselves: what each asks of the bus (a weapon firing, the helm at warp). The power console only allows or caps it.</p>
      </div>
      <div class="msection">
        <h3>HULL BUS AND LIFE SUPPORT</h3>
        <label class="switch"><input type="checkbox" id="demoOverride"><span></span>Override the bus load</label>
        <div class="field" data-field="overrideLoad"><div><small>DEMO BUS LOAD</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <div class="mrow"><button type="button" id="demoHot">PREVIEW HOT BUS</button><button type="button" id="demoFast">LIFE SUPPORT TIME \xD71</button></div>
        <p class="mnote">The hull bus heats above 150 PU and breaches above 200 PU or at 530 K. Life support time \xD760 runs its outage clock a minute a second.</p>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var sn=[`Shared/console-ui.js`,`Shared/science-sim.js`,`PowerDistribution/power.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function ln(q){var je=q.globals.window;q.globals.self;q.globals.globalThis;q.globals.top;q.globals.parent;var b=q.globals.document,pt=q.globals.location;q.globals.history;var Me=q.globals.localStorage,Pe=q.globals.sessionStorage,He=q.globals.setTimeout,gt=q.globals.setInterval,ft=q.globals.clearTimeout;q.globals.clearInterval;q.globals.requestAnimationFrame;q.globals.cancelAnimationFrame;var Be=q.globals.addEventListener;q.globals.removeEventListener;q.globals.dispatchEvent;q.globals.open;q.globals.Audio;q.globals.AudioContext;q.globals.webkitAudioContext;q.globals.fetch;var bt=q.globals.performance,_e=q.globals.Date;q.globals.MPS_CLOCK;var ht=q.globals.MPS_STATIONS,vt=q.globals.MPS_DISPLAY;q.globals.module;q.globals.exports;q.globals.define;var Ce,Ae,et,tt,nt,at,rt,Ne;q.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var Ce=(function(){"use strict";let s=n=>b.getElementById(n),W=(n,m,f)=>Math.min(f,Math.max(m,n)),ie=()=>parseFloat(getComputedStyle(b.documentElement).fontSize)||16;function M(){O(),gt(O,1e3)}let G=null;function te(n){let m=s(`notice`);m.textContent!==n&&(m.textContent=n),m.classList.add(`show`),ft(G),G=He(()=>m.classList.remove(`show`),4500)}let Y=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,ne={LY:Y,BKM:1e9,MKM:1e6,KM:1};function N(n){return n>=Y*.01?`LY`:n>=1e9?`BKM`:n>=1e6?`MKM`:`KM`}function F(n){let m=N(n),f=n/ne[m];return(f>=100?f.toLocaleString(void 0,{maximumFractionDigits:0}):f.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:m===`LY`?3:1}))+` `+m}function K(n){let m=N(n),f=n/ne[m],p={LY:f===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[m];return f.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:m===`LY`?3:1})+` `+p}let j=n=>NavWorld.courseLabel(n),_=n=>NavWorld.turnLabel(Math.abs(n)<.05?0:n);function X(n,m){let{min:f,max:p,step:d}=m,w=m.value,T=Infinity,P=-Infinity,U=!1,D=!1;n.tabIndex=0,n.setAttribute(`role`,`slider`),n.setAttribute(`aria-orientation`,`vertical`),n.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let g=E=>n.querySelector(`.vs-`+E),C=E=>p===f?0:(E-f)/(p-f);function u(E){let H=d?Math.round((E-f)/d)*d+f:E;return W(+H.toFixed(6),Math.max(f,P),Math.min(p,T))}function c(){let E=C(w)*100;g(`thumb`).style.bottom=E+`%`,g(`fill`).style.height=E+`%`,g(`limit`).hidden=!(T<p),T<p&&(g(`limit`).style.height=(1-C(T))*100+`%`),g(`floor`).hidden=!(P>f),P>f&&(g(`floor`).style.height=C(P)*100+`%`),g(`value`).textContent=m.label?m.label(w):``,n.setAttribute(`aria-valuemin`,f),n.setAttribute(`aria-valuemax`,p),n.setAttribute(`aria-valuenow`,+w.toFixed(4)),n.setAttribute(`aria-valuetext`,m.format?m.format(w):String(w)),n.setAttribute(`aria-disabled`,String(U)),n.tabIndex=U?-1:0,n.querySelectorAll(`.vs-tick`).forEach(H=>H.classList.toggle(`current`,Math.abs(+H.dataset.value-w)<1e-6))}function S(E,H){if(E=u(E),E===w)return c();w=E,c(),H&&m.onInput?.(w)}function R(E){let H=g(`body`).getBoundingClientRect();S(f+W(1-(E.clientY-H.top)/H.height,0,1)*(p-f),!0)}n.addEventListener(`pointerdown`,E=>{U||(E.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(E.pointerId),D=!0,R(E))}),n.addEventListener(`pointermove`,E=>D&&R(E));for(let E of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(E,()=>D=!1);n.addEventListener(`keydown`,E=>{if(U)return;let H=m.keyStep||d,me={ArrowUp:H,ArrowRight:H,ArrowDown:-H,ArrowLeft:-H,PageUp:H*5,PageDown:-H*5};if(E.key in me)S(w+me[E.key],!0);else if(E.key===`Home`)S(f,!0);else if(E.key===`End`)S(p,!0);else return;E.preventDefault()});function de(E){g(`scale`).replaceChildren(...E.map(H=>{let me=b.createElement(`div`);return me.className=`vs-tick`+(H.label?` major`:``),me.style.bottom=C(H.value)*100+`%`,me.dataset.value=H.value,H.label&&me.append(Object.assign(b.createElement(`b`),{textContent:H.label})),me})),c()}return c(),{get value(){return w},set:E=>S(E,!1),setRange(E,H){f=E,p=H,w=u(w),c()},setLimit(E){E!==T&&(T=E,w=u(w),c())},setFloor(E){E!==P&&(P=E,w=u(w),c())},setDisabled(E){E!==U&&(U=E,c())},setTicks:de}}function $(n,m){let f=String(m.value??``),p=!0;n.innerHTML=`<div class="keypad"><div class="keypad-label">${m.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${m.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${m.saveLabel||`SAVE VALUE`}</button></div></div>`;let d=n.querySelector(`[data-entry]`),w=n.querySelector(`.keypad-error`),T=()=>d.textContent=f||`0`;function P(g){w.textContent=``,g===`CLR`?f=``:g===`⌫`?f=p?``:f.slice(0,-1):g===`±`?m.signed&&(f=f.startsWith(`-`)?f.slice(1):`-`+f):(p&&(f=f.startsWith(`-`)&&m.signed?`-`:``),g===`.`?!f.includes(`.`)&&(m.decimals??3)>0&&(f+=f.replace(`-`,``)?`.`:`0.`):f.replace(/[-.]/g,``).length<10&&(!f.includes(`.`)||f.split(`.`)[1].length<(m.decimals??3))&&(f+=g)),p=!1,T()}let U=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,m.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];n.querySelector(`.keypad-keys`).replaceChildren(...U.map(g=>{if(!g)return b.createElement(`span`);let C=Object.assign(b.createElement(`button`),{type:`button`,textContent:g});return C.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[g]||g),C.onclick=()=>P(g),g===`⌫`&&(C.style.gridColumn=`span 2`),C}));function D(){let g=Number(f),C=f===``||f===`-`||!Number.isFinite(g)?`Enter a number.`:m.validate?.(g);if(C)return w.textContent=C;m.onSave(g)}n.querySelector(`[data-save]`).onclick=D,n.querySelector(`[data-cancel]`).onclick=()=>m.onCancel(),n.onkeydown=g=>{if(/^[0-9.]$/.test(g.key))P(g.key);else if(g.key===`Backspace`)P(`⌫`);else if(g.key===`-`&&m.signed)P(`±`);else if(g.key===`Enter`)D();else return;g.preventDefault()},T(),n.querySelector(`[data-save]`).focus()}function le(n,m,f={}){n.setAttribute(`inputmode`,`none`);let p=Object.assign(b.createElement(`div`),{className:`search-keys`,hidden:!0});p.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let d=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],w=p.querySelector(`.search-status`),T=()=>w.textContent=f.status?f.status():``;function P(c){let S=n.selectionStart??n.value.length,R=n.selectionEnd??n.value.length;n.setRangeText(c,S,R,`end`),n.dispatchEvent(new Event(`input`,{bubbles:!0}))}function U(){let c=n.selectionStart??n.value.length,S=n.selectionEnd??n.value.length;c===S&&c>0?n.setRangeText(``,c-1,S,`end`):c!==S&&n.setRangeText(``,c,S,`end`),n.dispatchEvent(new Event(`input`,{bubbles:!0}))}function D(c){if(c===`DONE`)return C();c===`CLEAR`?(n.value=``,n.dispatchEvent(new Event(`input`,{bubbles:!0}))):c===`⌫`?U():P(c===`SPACE`?` `:f.upper?c:c.toLowerCase())}p.querySelector(`.search-rows`).replaceChildren(...d.map(c=>{let S=Object.assign(b.createElement(`div`),{className:`search-row`});return S.replaceChildren(...[...c].map(R=>{let de=Object.assign(b.createElement(`button`),{type:`button`,textContent:R===`SPACE`?``:R});return de.dataset.key=R,de.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[R]||R),R===`DONE`&&(de.className=`primary`),de.addEventListener(`pointerdown`,E=>E.preventDefault()),de.addEventListener(`mousedown`,E=>E.preventDefault()),de.onclick=()=>D(R),de})),S})),m.after(p);function g(){!p.hidden||f.enabled&&!f.enabled()||(m.hidden=!0,p.hidden=!1,T())}function C(){p.hidden=!0,m.hidden=!1,n.blur(),f.onDone?.()}return n.addEventListener(`focus`,g),n.addEventListener(`click`,g),n.addEventListener(`input`,()=>queueMicrotask(T)),n.addEventListener(`keydown`,c=>{c.key===`Enter`&&(c.preventDefault(),C())}),{show:g,hide:C,reset:()=>{p.hidden=!0,m.hidden=!1},element:p}}function ge(n){let m=s(n);m.open||m.showModal(),m.dispatchEvent(new Event(`opened`))}function fe(){b.querySelectorAll(`[data-open]`).forEach(n=>n.onclick=()=>ge(n.dataset.open)),b.querySelectorAll(`dialog [data-close]`).forEach(n=>n.onclick=()=>n.closest(`dialog`).close()),b.querySelectorAll(`dialog.modal`).forEach(n=>n.addEventListener(`click`,m=>{m.target===n&&n.close()}))}function we(n,m$1,{onChange:f}={}){let p=Object.fromEntries(Object.entries(m$1).map(([D,g])=>[D,g.value])),d=n.querySelector(`.fields-view`),w=b.createElement(`div`);w.hidden=!0,d.after(w);let T=d.querySelector(`[data-error]`);function P(){w.hidden=!0,d.hidden=!1}function U(){for(let[D,g]of Object.entries(m$1))n.querySelector(`[data-field="${D}"] [data-value]`).textContent=g.format(p[D])}for(let[D,g]of Object.entries(m$1))n.querySelector(`[data-field="${D}"] [data-edit]`).onclick=()=>{T.textContent=``,d.hidden=!0,w.hidden=!1,$(w,m(l({},g),{unit:typeof g.unit==`function`?g.unit():g.unit,value:p[D],onSave(C){p[D]=C,P(),U(),f?.(D,C)},onCancel:P}))};return n.addEventListener(`cancel`,D=>{w.hidden||(D.preventDefault(),P())}),n.addEventListener(`close`,P),U(),{values:p,paint:U,error:D=>T&&(T.textContent=D),closePad:P}}function ue(n,m,f,p){let d=f,w=()=>n.querySelectorAll(`[${m}]`).forEach(T=>T.classList.toggle(`active`,T.getAttribute(m)===d));return n.querySelectorAll(`[${m}]`).forEach(T=>T.onclick=()=>{d=T.getAttribute(m),w(),p?.(d)}),w(),{get value(){return d}}}let y=n=>(n<0?`−`:``)+Math.abs(n).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,z=n=>n.toLocaleString(void 0,{maximumFractionDigits:4});function V(n,m,f,p){let d=b.createElement(`canvas`);d.width=n*f,d.height=m*f;let w=d.getContext(`2d`);w.scale(f,f);let T=7,P=()=>((T=T*16807%2147483647)-1)/2147483646,U=w.createRadialGradient(n/2,m/2,0,n/2,m/2,Math.hypot(n,m)/2);U.addColorStop(0,`#061428`),U.addColorStop(1,`#01050c`),w.fillStyle=U,w.fillRect(0,0,n,m);for(let[C,u,c,S]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let R=w.createRadialGradient(C*n,u*m,0,C*n,u*m,c*Math.max(n,m));R.addColorStop(0,S),R.addColorStop(1,`rgba(0, 0, 0, 0)`),w.fillStyle=R,w.fillRect(0,0,n,m)}let D=Math.round(n*m/(p*p*5)),g=p/16;for(let C=0;C<D;C++){let u=P();w.fillStyle=`rgba(${200+P()*55}, ${210+P()*45}, 255, ${.15+u*u*.7})`,w.beginPath(),w.arc(P()*n,P()*m,(.3+u**3*1.2)*g,0,Math.PI*2),w.fill()}return d}function Q(n){let m=10**Math.floor(Math.log10(n)),f=n/m;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*m}function L(n,m,f,p){if(![...n,...m].every(Number.isFinite))return null;let d=m[0]-n[0],w=m[1]-n[1],T=0,P=1,U=[-d,d,-w,w],D=[n[0],f-n[0],n[1],p-n[1]];for(let g=0;g<4;g++){if(U[g]===0){if(D[g]<0)return null;continue}let C=D[g]/U[g];if(U[g]<0?T=Math.max(T,C):P=Math.min(P,C),T>P)return null}return[n[0]+T*d,n[1]+T*w,n[0]+P*d,n[1]+P*w]}function J(n,m,{width:f,height:p,rem:d,avoid:w=[],keepClear:T=null}){let P=(g,C=400)=>`${C} ${g*d}px system-ui, -apple-system, "Segoe UI", sans-serif`,U=[...b.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(g=>{let C=g.getBoundingClientRect();return{x:C.left,y:C.top,w:C.width,h:C.height}});for(let g of m)U.push({x:g.x-d*.45,y:g.y-d*.45,w:d*.9,h:d*.9});let D=d*1.05;m.sort((g,C)=>C.priority-g.priority),n.textAlign=`left`,n.textBaseline=`alphabetic`;for(let g of m){n.font=P(.84,500);let C=n.measureText(g.name).width;n.font=P(.76);let u=g.detail?n.measureText(g.detail).width:0,c=Math.max(C,u),S=g.detail?D*2:D,R=g.radius+d*.55,E=[[g.x+R,g.y-D*.75],[g.x-R-c,g.y-D*.75],[g.x-c/2,g.y-R-S],[g.x-c/2,g.y+R]].find(([ae,xe])=>ae<d*.3||xe<d*.3||ae+c>f-d*.3||xe+S>p-d*.3||w.some(se=>ae<se.x+se.w&&ae+c>se.x&&xe<se.y+se.h&&xe+S>se.y)||T&&!g.insideHub&&Math.hypot(W(T.cx,ae,ae+c)-T.cx,W(T.cy,xe,xe+S)-T.cy)<T.r?!1:!U.some(se=>ae<se.x+se.w+d*.3&&ae+c+d*.3>se.x&&xe<se.y+se.h+d*.2&&xe+S+d*.2>se.y));if(!E)continue;let[H,me]=E,Le={x:H,y:me,w:c,h:S};U.push(Le),g.contact&&(g.contact.labelBox=Le),n.save(),n.shadowColor=`rgba(0, 0, 0, 0.9)`,n.shadowBlur=d*.35,n.font=P(.84,500),n.fillStyle=`#eef7ff`,n.fillText(g.name,H,me+D*.8),g.detail&&(n.font=P(.76),n.fillStyle=`#9fbad1`,n.fillText(g.detail,H,me+D*1.82)),n.restore()}}function h(){b.addEventListener(`contextmenu`,n=>{n.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&n.preventDefault()})}function O(){let n=new _e,m=f=>String(f).padStart(2,`0`);s(`stardate`).textContent=`${n.getFullYear()+500}.${m(n.getMonth()+1)}.${m(n.getDate())}`,s(`clock`).textContent=`${m(n.getHours())}:${m(n.getMinutes())}:${m(n.getSeconds())}`}return{$:s,clamp:W,rem:ie,say:te,units:ne,unitFor:N,formatDistance:F,distanceWords:K,courseLabel:j,turnLabel:_,verticalSlider:X,keypad:$,searchKeyboard:le,openDialog:ge,wireDialogs:fe,fieldForm:we,segmented:ue,angleFormat:y,numberFormat:z,buildStarfield:V,niceStep:Q,clipSegment:L,placeLabels:J,guardTouch:h,paintClock:O,startClock:M}})();q.script(`Shared/science-sim.js`,{src:`../Shared/science-sim.js?v=2`});var Ae=(function(){"use strict";let ie=299792.458,M=9460730472580.8,G={power:`xmps-demo-science-power`,ew:`xmps-demo-ew`,probes:`xmps-demo-probes`},te=[100,999.9],Y=[0,100],ne={TSC:{key:`TSC`,name:`Terran Space Command`,short:`TSC`},ATLAS:{key:`ATLAS`,name:`Atlas Bulk Transport`,short:`ATLAS`},RMS:{key:`RMS`,name:`Red Meridian Syndicate`,short:`RED MERIDIAN`},ASH:{key:`ASH`,name:`Ash Corsairs`,short:`ASH CORSAIRS`}},N=(e,a)=>({x:e*Math.sin(a*Math.PI/180),y:e*Math.cos(a*Math.PI/180)}),F={escort:m(l({key:`escort`,name:`TNS Cooper`,registry:`TN-02`,design:`Escort Class`,org:`TSC`},N(0,0)),{playable:!0}),cinder:m(l({key:`cinder`,name:`Cinder Vale`,registry:`RMS-117`,design:`Pirate Raider`,org:`RMS`},N(42e3,35)),{playable:!0}),merlin:m(l({key:`merlin`,name:`TCS Merlin`,registry:`ATL-003`,design:`Atlas Class`,org:`ATLAS`},N(68e3,302)),{playable:!1}),riddox:m(l({key:`riddox`,name:`Riddox`,registry:`MLX473AC`,design:`Pirate Raider`,org:`ASH`},N(26e4,141)),{playable:!1})},K={system:`Reactor`,component:{slot:`reactor-1`,name:`Reactor`},control:{key:`flow`,name:`Fuel flow`,unit:`%`,min:0,max:100,presets:{MIN:0,MAX:100}},lockable:!0,lockDurations:[30,60,120,300],requires:[`reactor running`]},j=[`Reactor`,`Shields`,`Impulse engine`,`Weapons`,`Life support`],_={escort:[K],cinder:[K],merlin:[],riddox:[K]},X={library:{key:`library`,name:`Library computer`,area:`library`,range:0},hacking:{key:`hacking`,name:`Signal operations module`,area:`ew`,range:1e5},telemetry:{key:`telemetry`,name:`Telemetry receiver`,area:`telemetry`,range:M},scanner:{key:`scanner`,name:`Advanced science scanner`,area:`scanner`,range:1e6}},$=(e,a={})=>l({id:e+`-`+Math.random().toString(36).slice(2,7),type:e,range:X[e].range,relay:!0,lowPower:!1,damaged:!1},a),le=()=>({escort:{slots:3,org:`TSC`,fit:[$(`library`,{id:`escort-library`}),$(`hacking`,{id:`escort-hacking`}),$(`telemetry`,{id:`escort-telemetry`})]},cinder:{slots:2,org:`RMS`,fit:[$(`library`,{id:`cinder-library`}),$(`hacking`,{id:`cinder-hacking`})]}}),ge=()=>({v:1,timing:1,tolerance:1.5,holdMs:1500,sessions:[],misses:[],jams:[],recoveries:[],sims:[],seq:1}),fe=()=>({v:1,probes:[],next:1}),we={};function ue(e,a){try{let r=Me.getItem(e);if(r)return JSON.parse(r)}catch{if(we[e])return structuredClone(we[e])}return a()}function y(e,a){we[e]=structuredClone(a);try{Me.setItem(e,JSON.stringify(a))}catch{}z.forEach(r=>r(e))}let z=new Set;Be(`storage`,e=>{(Object.values(G).includes(e.key)||e.key===null)&&z.forEach(a=>a(e.key))});let V=e=>(z.add(e),()=>z.delete(e)),Q=()=>ue(G.power,le),L=()=>ue(G.ew,ge),J=()=>ue(G.probes,fe);function h(e,a,r){let o=ue(e,a),l=r(o);return y(e,o),l}let O=e=>h(G.ew,ge,e),n=e=>h(G.power,le,e),m$2=e=>h(G.probes,fe,e);function f(){for(let e of Object.values(G)){delete we[e];try{Me.removeItem(e)}catch{}}z.forEach(e=>e(null))}let p=0,d=()=>_e.now()+p,w=e=>p+=e,T=()=>L().timing||1;function P(e){let a=2166136261;for(let r=0;r<e.length;r++)a=Math.imul(a^e.charCodeAt(r),16777619);return a^=a>>>13,a=Math.imul(a,1540483477),(a^a>>>15)>>>0}let U=e=>P(e)/4294967296,D=(e,a,r)=>e+(r===void 0?Math.random():U(r))*(a-e);function g(){try{let e=Pe.getItem(`xmps-sci-officer`);if(!e){let a=(+Me.getItem(`xmps-demo-sci-officers`)||0)+1;Me.setItem(`xmps-demo-sci-officers`,String(a)),e=`SCI-`+a,Pe.setItem(`xmps-sci-officer`,e)}return e}catch{return g.fallback||=`SCI-`+(1+Math.floor(Math.random()*90))}}function C(e){try{return e&&Pe.setItem(`xmps-sci-aboard`,e),Pe.getItem(`xmps-sci-aboard`)||`escort`}catch{return e&&(C.value=e),C.value||`escort`}}let u=[[`Captain`,`CPT-1`],[`Helm`,`HELM-1`],[`Tactical`,`TAC-1`],[`Engineering`,`ENG-1`]],c=e=>F[e]?.playable?[...u,[`Science`,g()]].map(([a,r])=>({position:a,name:r})):[];function S(e,a){let r=F[e],o=F[a],l=o.x-r.x,k=o.y-r.y;return{km:Math.hypot(l,k),bearing:(Math.atan2(l,k)*180/Math.PI+360)%360}}let R=e=>Q()[e]||{slots:0,org:F[e]?.org,fit:[]},de=e=>R(e).org||F[e].org;function E(e){return e.damaged===`destroyed`?{online:!1,reason:`DESTROYED`}:e.relay?e.lowPower?{online:!1,reason:`INSUFFICIENT POWER`}:{online:!0,reason:e.damaged?`DAMAGED`:`ONLINE`,critical:!!e.damaged}:{online:!1,reason:`RELAY OPEN`}}function H(e,a){let r=R(e).fit.filter(I=>I.type===a);if(!r.length)return{fitted:!1,online:!1,reason:`NOT FITTED`,range:0};let o=r.map(I=>l({c:I},E(I))),l$1=o.filter(I=>I.online);if(!l$1.length)return{fitted:!0,online:!1,reason:o[0].reason,range:0,components:r};let k=l$1.reduce((I,A)=>me(A)>me(I)?A:I);return{fitted:!0,online:!0,reason:k.reason,critical:k.critical,range:me(k),components:r}}let me=e=>e.critical?e.c.range/2:e.c.range;function Le(e,a){n(r=>{r[e]||={slots:2,org:F[e].org,fit:[]},a(r[e]),r[e].fit=r[e].fit.slice(0,r[e].slots)})}let ae=e=>Math.floor(e/3e4),xe=e=>e*3e4,se=e=>(e+1)*3e4;function $e(e,a){let r=P(`${e}:${a}`),o=P(`amp:${e}:${a}`);return{ship:e,window:a,id:`IF-`+(r>>>8&4095).toString(16).toUpperCase().padStart(3,`0`),freq:Math.round((150+r%8e3/8e3*800)*10)/10,amp:Math.round((12+o%800/800*80)*10)/10,start:xe(a),end:se(a)}}function ot(e,a){let r=Math.floor(a/4e3),o=P(`lock:${e}`),l=P(`drift:${e}:${r}`);return{freq:Math.round(Math.min(980,Math.max(120,200+o%6e3/6e3*600+(l%1e3/1e3-.5)*60))*10)/10,amp:Math.round(Math.min(95,Math.max(10,20+(o>>>12)%600/10+((l>>>10)%1e3/1e3-.5)*12))*10)/10}}function Ge(e,a,r=L().tolerance){let o=Math.abs(e.freq-a.freq)/(te[1]-te[0])*100,l=Math.abs(e.amp-a.amp)/(Y[1]-Y[0])*100;return{freq:o<=r,amp:l<=r,both:o<=r&&l<=r,freqError:o,ampError:l}}let ce=[`scan`,`target`,`analyze`,`match`,`loading`,`systems`,`access`,`command`,`transmit`,`executed`,`terminated`,`closed`];function Se(e,a){if(a.connectedAt===void 0||a.connectedAt===null)return null;let r=a.transmitAt!=null?a.transmitAt+a.transmitMs:Infinity;return e.jams.filter(o=>o.ship===a.target&&o.window===a.window&&o.at>=a.connectedAt&&o.at<=r).sort((o,l)=>o.at-l.at)[0]||null}function Ee(e,a=d(),r=L()){if(e.closedAt!=null&&e.closedAt<=a)return{stage:`closed`,at:e.closedAt};let o=Se(r,e);if(o&&o.at<=a)return{stage:`terminated`,at:o.at,jam:o};if(e.transmitAt!=null){let l=e.transmitAt+e.transmitMs;return a>=l?{stage:`executed`,at:l}:{stage:`transmit`,progress:(a-e.transmitAt)/e.transmitMs,left:l-a}}if(e.accessAt!=null){let l=e.accessAt+e.accessMs;return a>=l?{stage:`command`,since:l}:{stage:`access`,progress:(a-e.accessAt)/e.accessMs,left:l-a}}if(e.connectedAt!=null){let l=e.connectedAt+e.loadMs;return a>=l?{stage:`systems`,since:l}:{stage:`loading`,progress:(a-e.connectedAt)/e.loadMs,left:l-a,elapsed:a-e.connectedAt}}if(e.analyzeAt!=null){let l=e.analyzeAt+e.analyzeMs;return a>=l?{stage:`match`,since:l}:{stage:`analyze`,progress:(a-e.analyzeAt)/e.analyzeMs,left:l-a}}return e.target?{stage:`target`}:e.scanAt!=null&&a<e.scanAt+e.scanMs?{stage:`scan`,progress:(a-e.scanAt)/e.scanMs}:{stage:`target`}}let ze=e=>[`loading`,`systems`,`access`,`command`,`transmit`].includes(e);function it(e){return O(a=>{let r=l({id:`S`+a.seq+++`-`+Math.random().toString(36).slice(2,6),createdAt:d()},e);return a.sessions.push(r),Ye(a),r})}function Te(e,a){return O(r=>{let o=r.sessions.find(l=>l.id===e);return o&&a(o,r),o})}let Ke={load:[5e3,1e4],access:[5e3,1e4],transmit:[5e3,15e3]},Oe=(e,a)=>Math.round(D(Ke[e][0],Ke[e][1],a)/T());function Ye(e){let a=d(),r=a-10*6e4;e.sessions=e.sessions.filter(o=>{let l=Ee(o,a,e);return![`executed`,`terminated`,`closed`].includes(l.stage)||(l.at??a)>r||st(o,e,a)}),e.misses=e.misses.filter(o=>o.at>r),e.jams=e.jams.filter(o=>o.at>r)}let Xe=15e4;function Ve(e,a,r){let o=Ee(e,r,a);if(o.stage!==`executed`)return null;let l$2=e.command,k=o.at,I=null;if(l$2.lock){let A=!H(e.target,`hacking`).fitted;I=k+Math.min(l$2.lockMs,A?Xe/(e.timing||1):Infinity)}return m(l({id:e.id,ship:e.target,from:e.from,by:e.officer,at:k},l$2),{expiresAt:I})}function st(e,a,r){let o=Ve(e,a,r);return!!(o&&o.lock&&o.expiresAt>r)}function re(e,a=d(),r=L()){return r.sessions.filter(o=>o.target===e).map(o=>Ve(o,r,a)).filter(Boolean).sort((o,l)=>o.at-l.at)}function Je(e,a=d(),r=L()){return re(e,a,r).filter(o=>o.lock).map(o=>{let l$3=r.recoveries.find(A=>A.lockId===o.id&&A.doneAt!=null&&A.doneAt<=a),k=r.sessions.find(A=>A.id===o.id),I=Ee(k,a,r);return m(l({},o),{recovered:l$3?.doneAt??null,expired:o.expiresAt<=a,remaining:Math.max(0,o.expiresAt-a),connection:I.stage,frequency:k.freqId,window:k.window})}).filter(o=>!o.recovered&&!o.expired)}function qe(e,a,r=d()){let o=Je(e,r).filter(l=>l.control===a).sort((l,k)=>k.at-l.at)[0];return o?{value:o.value,remaining:o.remaining,id:o.id,frequency:o.frequency}:null}function Fe(e,a){O(r=>{r.misses.some(o=>o.session===e.id&&o.window===a)||r.misses.push({ship:e.target,window:a,at:se(a),session:e.id,sim:!!e.sim})})}function Ue(e,a,r){return O(o=>{let l=d(),k=o.sessions.filter(I=>I.target===e&&I.window===a&&ze(Ee(I,l,o).stage));return o.jams.push({ship:e,window:a,at:l,by:r}),k.length})}function De(e,a=d(),r=L()){let o=ae(a),l$4=[];for(let k=o;k>o-10;k--){let I=$e(e,k),A=r.sessions.filter(Z=>Z.target===e&&Z.window===k),ye=A.filter(Z=>ze(Ee(Z,a,r).stage)).length,ke=r.jams.find(Z=>Z.ship===e&&Z.window===k),pe=r.misses.filter(Z=>Z.ship===e&&Z.window===k&&Z.at<=a).length,oe=ke?`JAMMED`:k===o?`ACTIVE`:A.length||pe?`RETIRED`:`QUIET`;l$4.push(m(l({},I),{active:ye,connections:A.length,misses:pe,status:oe,jammedAt:ke?.at??null}))}return l$4}let lt=(e,a=d())=>L().misses.filter(r=>r.ship===e&&r.at<=a).sort((r,o)=>o.at-r.at)[0]||null;function Qe(e,a){return O(r=>{let o=r.recoveries.find(l=>l.lockId===e&&l.doneAt==null);return o?o.by=a:(o={lockId:e,by:a,startedAt:d(),needMs:Math.round(D(3e4,6e4)/T()),progressMs:0,doneAt:null},r.recoveries.push(o)),o})}function t(e,a,r){O(o=>{let l=o.recoveries.find(k=>k.lockId===e&&k.doneAt==null);l&&(l.progressMs=a,r&&(l.doneAt=d()))})}let i=e=>L().recoveries.find(a=>a.lockId===e&&a.doneAt==null)||null;function v(e,a={}){return O(r=>{let o=r.sims.filter(k=>k.kind===e).length+1,l$5=l({id:`SIM-${e===`attacker`?`A`:`D`}${o}-${Math.random().toString(36).slice(2,5)}`,kind:e,owner:g(),createdAt:d()},a);if(l$5.name=`SIM ${e===`attacker`?`ATTACKER`:`DEFENDER`} ${o}`,e===`attacker`){let k={id:`S`+r.seq+++`-`+l$5.id,sim:!0,simId:l$5.id,officer:l$5.name,from:a.from||`cinder`,target:a.target||`escort`,createdAt:d(),analyzeAt:a.startAt??d(),analyzeMs:Math.round(3e3/(r.timing||1)),timing:r.timing||1,attempt:0,matchFrom:null,plan:a.plan||null};r.sessions.push(k),l$5.session=k.id}return r.sims.push(l$5),l$5})}function x(){let e=g(),a=d(),o=L().sims.filter(l=>l.owner===e&&!l.done);if(o.length)for(let l of o)(l.kind===`attacker`?B:be)(l,a)}function B(e,a){let r=L(),o=r.sessions.find(I=>I.id===e.session);if(!o)return Re(e.id);let l=Ee(o,a,r),k=o.timing||1;if(l.stage===`match`){let I=o.matchFrom??o.analyzeAt+o.analyzeMs,A=ae(I),ke=I+(o.plan?.matchMs??D(4e3,2e4,`${o.id}:${o.attempt}`))/k;if(ke<se(A)&&a>=ke){let pe=$e(o.target,A);Te(o.id,oe=>Object.assign(oe,{connectedAt:ke,window:A,freqId:pe.id,loadMs:Oe(`load`,`${oe.id}:load`)}))}else ke>=se(A)&&a>=se(A)&&(Fe(o,A),Te(o.id,pe=>Object.assign(pe,{attempt:pe.attempt+1,matchFrom:se(A)})))}else if(l.stage===`systems`)Te(o.id,I=>Object.assign(I,{system:`Reactor`,accessAt:I.connectedAt+I.loadMs,accessMs:Oe(`access`,`${I.id}:access`)}));else if(l.stage===`command`){let I=Math.round(D(10,35,`${o.id}:value`));Te(o.id,A=>Object.assign(A,{command:{system:`Reactor`,component:`Reactor`,slot:`reactor-1`,control:`flow`,controlName:`Fuel flow`,unit:`%`,value:I,lock:!0,lockMs:12e4/k,lockSeconds:120},transmitAt:A.accessAt+A.accessMs+3e3/k,transmitMs:Oe(`transmit`,`${A.id}:transmit`)}))}else[`executed`,`terminated`,`closed`].includes(l.stage)&&Re(e.id)}function be(e,a){let r=L(),o=r.timing||1;if(e.working){if(a<e.working.at)return;let k=De(e.ship,a,r).find(I=>I.window===e.working.window);return k&&k.active>0&&k.status!==`JAMMED`&&Ue(e.ship,e.working.window,e.name),he(e.id,I=>(I.working=null,I.restAt=a+2e3))}if(e.restAt&&a<e.restAt)return;let l=De(e.ship,a,r).filter(k=>k.active>0&&k.status!==`JAMMED`).sort((k,I)=>I.active-k.active)[0];l&&he(e.id,k=>k.working={window:l.window,id:l.id,at:a+D(6e3,15e3)/o})}let he=(e,a)=>O(r=>{let o=r.sims.find(l=>l.id===e);o&&a(o)}),Re=e=>he(e,a=>a.done=!0);function dt(e){let a=d();if(e===`three-on-one`)for(let[r,o]of[[0,{matchMs:5e3}],[1,{matchMs:6e3}],[2,{matchMs:7e3}]]){let l=xe(ae(a))+r*3e4+500;v(`attacker`,{from:`cinder`,target:`escort`,startAt:Math.max(a,l),plan:o})}else if(e===`shared`){let r=ae(a+3500)===ae(a)&&se(ae(a))-a>16e3?a:se(ae(a))+200;for(let o of[4e3,6500,9e3])v(`attacker`,{from:`cinder`,target:`escort`,startAt:r,plan:{matchMs:o}})}}function St(e=d()){let a=L();return a.sessions.map(r=>l({id:r.id,officer:r.officer,sim:!!r.sim,from:r.from,target:r.target,frequency:r.freqId||null},Ee(r,e,a))).concat(a.sims.filter(r=>r.kind===`defender`).map(r=>({id:r.id,officer:r.name,sim:!0,from:r.ship,target:r.ship,frequency:r.working?.id||null,stage:r.done?`closed`:r.working?`investigating`:`watching`})))}let ct=500,We=30,yt=1e3,ut=e=>ie*Math.pow(8766e5,(e-1)/8);function wt(e,a){let r=Math.max(0,(a-e.launchedAt)*(e.timing||1)/1e3),o=e.warp,l,k,I;if(!o?.enabled||r<We)l=ct*r,k=`FLYING`,I=ct;else{let Ze=ut(o.factor),Rt=Math.min(r-We,o.distanceKm/Ze);l=ct*We+Ze*Rt,k=r-We<o.distanceKm/Ze?`AT WARP`:`HOLDING`,I=k===`AT WARP`?Ze:0}let A=e.draws.sensors+e.draws.transmitter*(1e3/e.intervalMs),ye=o?.enabled?Math.max(0,Math.min(r-We,o.distanceKm/ut(o.factor))):0,ke=A*r+e.draws.warp*ye,pe=Math.max(0,e.battery-ke),oe=e.selfDestructS&&r>=e.selfDestructS,Z=pe<=0,Ie=oe?`DESTROYED`:Z?`SPENT`:k,kt=N(l,e.bearing);return{e:r,km:l,bearing:e.bearing,x:kt.x,y:kt.y,phase:k,status:Ie,speed:I,battery:pe,draw:A+(k===`AT WARP`?e.draws.warp:0),alive:!oe&&!Z}}function xt(e){let a=H(e,`telemetry`);return{online:a.online,fitted:a.fitted,range:a.range,reason:a.reason}}let Et=(e,a)=>(e.lost||[]).some(([r,o])=>a>=r&&(o==null||a<o));function At(e,a){return e.launchedAt+a*e.intervalMs}function mt(e,a){let r=At(e,a),o=wt(e,r),l=e.medium===`RF`?o.km/ie*1e3/(e.timing||1):0;return{sent:r,arrives:r+l,delay:l,flight:o}}function Mt(e,a,r){let o=mt(e,a);return o.flight.alive&&r.online&&o.flight.km<=r.range&&!Et(e,o.sent)?o:null}function Ct(e,a=d(),r=60){let o=xt(e.ship),l$6=Math.floor((a-e.launchedAt)/e.intervalMs);if(l$6<0)return{latest:null,history:[],rx:o};let k=0,I=l$6;if(mt(e,0).arrives>a)return{latest:null,history:[],rx:o,pending:!0};for(;k<I;){let ye=Math.ceil((k+I)/2);mt(e,ye).arrives<=a?k=ye:I=ye-1}let A=[];for(let ye=k,ke=0;ye>=0&&A.length<r&&ke<4e3;ye--,ke++){let pe=Mt(e,ye,o);pe&&A.push(m(l({k:ye},pe),{readings:Lt(e,ye,pe)}))}return{latest:A[0]||null,history:A,rx:o,newestArrived:k}}let Tt=[m(l({name:`Earth`,kind:`Planet`},N(36e3,214)),{radius:6371,atmosphere:!0}),m(l({name:`Moon`,kind:`Moon`},N(372e3,188)),{radius:1737}),m(l({name:`Earth Orbital Station`,kind:`Station`},N(1800,206)),{radius:1}),m(l({name:`TNS Cooper`,kind:`Ship · TSC`},N(0,0)),{radius:.2}),m(l({name:`Cinder Vale`,kind:`Ship · Red Meridian`},N(42e3,35)),{radius:.2,warp:!0}),m(l({name:`TCS Merlin`,kind:`Ship · Atlas`},N(68e3,302)),{radius:.3})];function Lt(e,a,r){let o=r.flight,l$7=Math.floor(r.sent/yt)*yt,k=r.sent-l$7,I=l$7/1e3,A=(oe,Z=0)=>Math.sin(I/oe*Math.PI*2+Z+U(e.id)*6),ye=Tt.map(oe=>m(l({},oe),{km:Math.hypot(oe.x-o.x,oe.y-o.y)-(oe.radius||0)})).sort((oe,Z)=>oe.km-Z.km),ke=ye.find(oe=>oe.name===`Earth`),pe={sampleAge:k};for(let oe of e.sensors)if(oe===`Scan`&&(pe.Scan=ye.filter(Z=>Z.km<=2e6).map(Z=>({name:Z.name,kind:Z.kind,km:Math.max(0,Z.km),bearing:(Math.atan2(Z.x-o.x,Z.y-o.y)*180/Math.PI+360)%360}))),oe===`Radiation`&&(pe.Radiation={dose:+(.42+.06*A(23)+(ke.km<6e4?.9:0)).toFixed(3),bands:{Gamma:+(12+3*A(17)).toFixed(1),"X-ray":+(31+6*A(29,1)).toFixed(1),UV:+(48+9*A(41,2)).toFixed(1)}}),oe===`Weather`&&(pe.Weather=ke.km<5e4?{pressure:+(101.2+.4*A(31)).toFixed(1),temperature:+(14.6+1.8*A(47,1)).toFixed(1),wind:Math.round(22+9*A(13,2)),cloud:Math.round(62+12*A(59)),storms:Math.max(0,Math.round(2+2*A(71,3)))}:null),oe===`Molecular`&&(pe.Molecular=ke.km<5e4?[[`N₂`,780840],[`O₂`,209460],[`Ar`,9340],[`CO₂`,Math.round(421+4*A(19))],[`H₂O`,Math.round(4100+900*A(37))]]:[[`H₂`,Math.round(840+60*A(17))],[`He`,Math.round(140+15*A(23))],[`H₂O`,Math.round(6+2*A(29))],[`CO`,Math.round(2+A(31))]]),oe===`Bio`&&(pe.Bio=ke.km<5e4?[{cls:`Humanoid`,count:`8.1 billion`,confidence:99},{cls:`Animal`,count:`Abundant`,confidence:97},{cls:`Plant`,count:`Abundant`,confidence:98}]:[]),oe===`Atomic particle`&&(pe[`Atomic particle`]=[[`H`,+(73.9+.8*A(43)).toFixed(1)],[`He`,+(24+.6*A(37,1)).toFixed(1)],[`O`,+(1.04+.05*A(31)).toFixed(2)],[`C`,+(.46+.03*A(29)).toFixed(2)],[`Fe`,+(.16+.02*A(23)).toFixed(2)]]),oe===`Subatomic particle`){let Z=ye.filter(Ie=>Ie.warp&&Ie.km<15e4);pe[`Subatomic particle`]={flux:Math.round(3200+400*A(11)+(Z.length?2600:0)),signatures:Z.map(Ie=>`Warp signature \xB7 ${Ie.name} \xB7 ${Math.round(Ie.km).toLocaleString()} km`)}}return pe}function Ot(e){return m$2(a=>{let r=l({id:`PRB-`+String(a.next++).padStart(2,`0`),ship:e.ship||`escort`,launchedAt:d(),timing:T(),bearing:Math.round(D(0,360)),lost:[]},e);return a.probes.push(r),r})}function Dt(e,a){m$2(r=>{let o=r.probes.find(k=>k.id===e);if(!o)return;let l=(o.lost||[]).find(k=>k[1]==null);a&&!l&&(o.lost||=[]).push([d(),null]),!a&&l&&(l[1]=d())})}return{WINDOW_MS:3e4,LIGHT_KMS:ie,LY_KM:M,FREQ_BAND:te,AMP_BAND:Y,ORGS:ne,SHIPS:F,SYSTEMS:j,CAPABILITIES:_,TYPES:X,KEYS:G,STAGES:ce,LOCK_CAP_MS:Xe,now:d,advance:w,timing:T,draw:D,drawMs:Oe,seeded:U,officer:g,aboard:C,crew:c,between:S,onChange:V,reset:f,power:Q,ew:L,fitOf:R,orgOf:de,status:H,setFit:Le,updateEw:O,updatePower:n,component:$,windowAt:ae,windowStart:xe,windowEnd:se,pattern:$e,lockSignature:ot,matches:Ge,newSession:it,patchSession:Te,stageOf:Ee,isConnected:ze,recordMiss:Fe,jam:Ue,history:De,latestMiss:lt,commands:re,locks:Je,lockOn:qe,startRecovery:Qe,saveRecovery:t,recoveryOf:i,addSim:v,driveSims:x,scenario:dt,board:St,probes:e=>J().probes.filter(a=>!e||a.ship===e),launchProbe:Ot,probeFlight:wt,telemetry:Ct,setProbeLink:Dt,receiver:xt,warpSpeedKms:ut}})();q.script(`PowerDistribution/power.js`,{src:`power.js?v=20261109`});var et=(function(){"use strict";let{$:s,say:W,fieldForm:ie,numberFormat:M}=Ce,G=[[`Impulse Engine`,`Stern impulse engine`,1,35,`impulse`],[`Warp Drive`,`Dual slim warp nacelles`,2,140,`warp`],[`Port Phase Cannon`,`Forward phase cannon`,1,20,`variable`],[`Starboard Phase Cannon`,`Forward phase cannon`,1,20,`variable`],[`Torpedo Launcher`,`Integrated torpedo launcher`,1,5,`variable`],[`Shields`,`Omnidirectional shield array`,1,30,`variable`],[`Transporter`,`Compact transporter`,1,12,`variable`],[`Inertial Dampeners`,`Inertial dampeners`,1,3,`turn`],[`DOT Bay`,`Four-DOT repair bay`,1,4,`variable`],[`Comms Array`,`Communications array`,2,2,`fixed`],[`Long-range Sensors`,`Long-range sensors`,1,6,`range`],[`Short-range Sensors`,`Short-range targeting sensors`,3,3,`fixed`],[`Navigation Computer`,`Navigation Computer`,2,2,`fixed`],[`Life Support`,`Life Support`,2,2,`life`]],te=`escort`,Y={library:2,hacking:4,telemetry:2,scanner:4},ne=()=>typeof Ae<`u`;function N(){return ne()?Ae.fitOf(te).fit.map(t=>{let i=Y[t.type]||2,v=Ae.TYPES[t.type].name;return{slot:v,name:v+` · Mark I`,idle:i,max:i,type:`fixed`,science:t.id,on:t.relay,reg:100,setting:50,charge:0,charging:!1,warping:!1,outage:0}}):[]}let F=``;function K(){if(!ne())return;let t=Ae.fitOf(te).fit,i=t.map(v=>v.id+v.type).join(`|`);i!==F&&(F=i,n=n.filter(v=>!v.science).concat(N()));for(let v of n)v.science&&(v.on=!!t.find(x=>x.id===v.science)?.relay)}let j={"Impulse Engine":[`impulse`],"Warp Drive":[`warp`],"Port Phase Cannon":[`EPW1`],"Starboard Phase Cannon":[`EPW2`],"Torpedo Launcher":[`TPD1`],Shields:[`shields`],Transporter:[`transporter`],"DOT Bay":[`repair`],"Comms Array":[`comms`],"Long-range Sensors":[`lrs`],"Short-range Sensors":[`srs`,`targeting`],"Navigation Computer":[`navigation`]},_=()=>typeof Ne>`u`?null:Ne,X=t=>[...new Set((j[t.slot]||[]).flatMap(i=>_()?.critical(i)??[]))],$=t=>_()?.text(t)??t,le=t=>t.replace(/[&<>"]/g,i=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[i]),ge=40,fe=26.6667,we=1e4,ue=180,y=150,z=200,V=89,Q=265,L=477,J=530,h=(t,i=1)=>t.toLocaleString(void 0,{minimumFractionDigits:i,maximumFractionDigits:i}),O=t=>h(t)+` PU`,n=[],m$3=null,f=!1,p={battery:we,batteryBus:!0,reactorSupply:ue,reactorOn:!0,docked:!1,attached:!1,shore:!1},d={temperature:0,breached:!1,override:!1,overrideLoad:170};function w(){n=G.map(([t,i,v,x,B])=>({slot:t,name:i+` · Mark I`,idle:v,max:x,type:B,on:!0,reg:100,setting:50,charge:0,charging:!1,warping:!1,outage:0})).concat(N()),F=ne()?Ae.fitOf(te).fit.map(t=>t.id+t.type).join(`|`):``,Object.assign(p,{battery:we,batteryBus:!0,reactorSupply:ue,reactorOn:!0,docked:!1,attached:!1,shore:!1}),Object.assign(d,{temperature:0,breached:!1,override:!1,overrideLoad:170}),m$3=null,f=!1}let T=t=>t.max===t.idle;function P(t){return t.on?t.type===`warp`?t.charging?t.max*.2:t.warping?t.max*Math.max(1,t.setting/100*6)/6:t.idle:T(t)?t.idle:t.idle+(t.max-t.idle)*t.setting/100:0}let U=t=>t.on?T(t)?t.max:t.max*t.reg/100:0,D=t=>U(t)+1e-9<t.idle?0:Math.min(P(t),U(t));function g(){let t=n.reduce((be,he)=>be+D(he),0),i=(p.reactorOn?p.reactorSupply:0)+(p.shore?ge:0),v=Math.max(0,t-i),x=n.filter(be=>be.type===`warp`).reduce((be,he)=>be+D(he),0),B=p.batteryBus&&p.battery>0?Math.min(v,Math.max(0,t-x)):0;return{load:t,bus:i,batteryDraw:B,unmet:Math.max(0,v-B)}}function C(t){let i=g(),v=n.filter(he=>he.type===`warp`).reduce((he,Re)=>he+D(Re),0),x=Math.min(v,i.bus),B=i.load-v,be=t.type===`warp`?D(t)*(v?x/v:0):D(t)*Math.min(1,(Math.max(0,i.bus-x)+i.batteryDraw)/(B||1));return be+1e-9<t.idle?0:be}function u(){let t=g(),i=n.reduce((x,B)=>x+C(B),0),v=n.reduce((x,B)=>x+P(B),0);return m(l({},t),{used:i,requested:v,batteryDraw:Math.min(t.batteryDraw,Math.max(0,i-t.bus)),unmet:Math.max(0,t.load-i),balance:t.bus-i})}let c=()=>p.docked&&p.attached,S=t=>t.on?U(t)+1e-9<t.idle||C(t)+1e-9<t.idle?`under`:`on`:t.type===`life`&&c()?`station`:`off`;function R(t,i){t.on=i,t.science&&ne()&&Ae.setFit(te,v=>v.fit.forEach(x=>x.id===t.science&&(x.relay=i))),i||Object.assign(t,{charging:!1,warping:!1,charge:0})}function de(t){if(d.breached)return;let i=d.override?d.overrideLoad:u().used;i>z?d.breached=!0:i>y?d.temperature+=(i-y)/50*t:d.temperature>V&&i<y?d.temperature=Math.max(V,d.temperature-3*t):d.temperature<V&&i>0&&(d.temperature=Math.min(V,d.temperature+8.9*t)),d.temperature>=J&&(d.breached=!0)}function E(){let t=d.temperature;return d.breached?[`REACTOR BREACH · SHIP LOST`,`bad`]:t>=L?[`CRITICAL · APPROACHING BREACH`,`bad`]:t>=Q?[`WARNING · BUS TEMPERATURE`,`warn`]:t<V?[`BUS WARM-UP`,`busy`]:[`NORMAL TEMPERATURE RANGE`,`ok`]}function H(t){let i=u(),v=Math.max(0,i.bus-i.load);p.battery=Math.max(0,Math.min(we,p.battery+((p.shore?Math.min(v,fe):v)-i.batteryDraw)*t));for(let x of n)x.type===`life`&&(x.outage=c()?0:x.on?x.outage:x.outage+t*(f?60:1)),x.charging&&C(x)>=x.max*.2-.001&&(x.charge=Math.min(100,x.charge+t*10),x.charge===100&&(x.charging=!1));de(t)}let me=()=>n.find(t=>t.type===`life`);function Le(t){let i=t.outage;return`LIFE SUPPORT OFF \xB7 ${`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,`0`)}`} \xB7 ${i>=900?`SPACE TEMPERATURE`:i>=600?`OXYGEN EXHAUSTED`:i>=300?`UNCOMFORTABLY COLD`:`RESIDUAL LIFE SUPPORT`}`}let ae=t=>n.map((i,v)=>t.test(i.slot)?v:-1).filter(i=>i>=0),xe={sensors:()=>ae(/Sensors|Dampeners/),weapons:()=>ae(/Cannon|Weapon|Torpedo/),shields:()=>ae(/^Shields$/),life:()=>ae(/^Life Support$/),navigation:()=>ae(/^Navigation Computer$/),comms:()=>ae(/^Comms Array$/)};function se(t){let i=xe[t]().map(x=>n[x]),v=i.some(x=>!x.on);i.forEach(x=>R(x,v)),W(`${i.length>1?i.map(x=>x.slot).join(`, `):i[0].slot}: relay${i.length>1?`s`:``} ${v?`on`:`off`}.`)}function $e(t){for(let i of n)i.type===`warp`&&R(i,t),i.type===`impulse`&&R(i,!t);W(t?`Warp power on; impulse relay off.`:`Impulse power on; warp relay off.`)}function ot(){for(let t of n)t.type!==`life`&&R(t,!1);W(`All relays off except life support.`)}let Ge=t=>{let i=t.filter(v=>n[v].on).length;return i===t.length?`on`:i?`part`:`off`},ce=(t,i)=>{let v=s(t);v.textContent!==i&&(v.textContent=i)},Se=(t,i,v,x=``)=>`<div class="dial ${x}" style="--value:${Math.max(0,Math.min(100,t)).toFixed(1)}"><b>${i}</b></div><small>${v}</small>`,Ee=``;function ze(){let t=n.map((i,v)=>{let x=T(i),B=S(i),be=C(i),he=X(i),Re=le(he.map($).join(`; `)),dt=he.length?`<span class="crit-badge" data-testid="critical-badge" title="${Re}">CRITICAL</span>`:``;return`<button type="button" class="subsystem" data-index="${v}" data-state="${B}"${he.length?` data-critical="true"`:``} aria-label="${i.slot}, relay ${i.on?`on`:`off`}${B===`under`?`, underpowered`:``}${he.length?`, critical damage: ${Re}`:``}. Open its controls."><span class="sub-head"><b>${i.slot}</b><span class="sub-tags">${dt}<em>${B===`station`?`STATION`:B===`off`?`OFF`:B===`under`?`LOW POWER`:i.type===`life`&&c()?`ON · REDUNDANT`:`ON`}</em></span></span><span class="sub-dials"><span>${Se(be/i.max*100,h(be),`DRAW · PU`)}</span><span>${Se(x?i.on?100:0:i.reg,x?i.on?`ON`:`OFF`:i.reg+`%`,x?`FIXED`:`REGULATOR`,`reg`)}</span></span></button>`}).join(``);t!==Ee&&(Ee=t,s(`subsystems`).innerHTML=t)}function it(){let t=d.temperature,[i,v]=E(),x=u(),B=d.override?d.overrideLoad:x.used,be=Math.min(1,t/J)*Math.PI;s(`busNeedle`).setAttribute(`x2`,(100-76*Math.cos(be)).toFixed(2)),s(`busNeedle`).setAttribute(`y2`,(110-76*Math.sin(be)).toFixed(2)),ce(`busTemperature`,h(t)+` K`),ce(`thermalStatus`,i),s(`thermalStatus`).dataset.level=v,s(`thermalPanel`).dataset.level=v,ce(`busLoad`,O(B)+(d.override?` · override`:``)),s(`busLoadFill`).style.width=Math.min(100,B/z*100)+`%`,s(`busLoadFill`).dataset.level=B>y?`bad`:B>y*.85?`warn`:`ok`;let he=d.breached?`Breached`:B>y?`Heating \xB7 +${h((B-y)/50,2)} K/s`:t>89.05?`Cooling · −3.00 K/s`:t<V-.05&&B>0?`Warming to 89 K`:`Steady`;ce(`thermalTrend`,he),ce(`busHeadroom`,B>y?`${O(B-y)} over`:`${O(y-B)} spare`)}function Te(){if(!s(`gaugesDialog`).open)return;let t=u();s(`gaugeGrid`).innerHTML=[Se(t.bus/220*100,h(t.bus),`REACTOR BUS · PU`),Se(t.requested/ue*100,h(t.requested),`REQUESTED LOAD · PU`),Se(t.used/ue*100,h(t.used),`DELIVERED LOAD · PU`),Se(Math.min(100,Math.abs(t.balance)/ue*100),(t.balance<0?`−`:``)+h(Math.abs(t.balance)),`POWER BALANCE · PU`,t.balance<0?`bad`:``),Se(t.batteryDraw/ue*100,h(t.batteryDraw),`BATTERY DRAW · PU`,t.batteryDraw>.05?`warn`:``),Se(p.battery/100,h(p.battery/100)+`%`,`BATTERY CHARGE`)].map(i=>`<div class="gauge">${i}</div>`).join(``),ce(`gaugeSources`,`Reactor ${p.reactorOn?O(p.reactorSupply):`offline`} \xB7 station ${p.shore?O(ge)+` over power sync`:`not connected`} \xB7 battery bus power ${p.batteryBus?`on`:`off`} (set on Battery Control)`),ce(`gaugeUnmet`,t.unmet>.05?`Unmet load ${O(t.unmet)}`:`Load supplied`),s(`gaugeUnmet`).dataset.level=t.unmet>.05?`bad`:`ok`}function Ke(){if(m$3===null||!s(`subsystemDialog`).open)return;let t=n[m$3],i=T(t),v=C(t);ce(`detailTitle`,t.slot.toUpperCase()),ce(`detailName`,t.name),s(`subsystemDialog`).dataset.state=S(t),s(`relayBtn`).setAttribute(`aria-pressed`,String(t.on)),s(`relayBtn`).classList.toggle(`on`,t.on),ce(`relayLabel`,t.on?`RELAY ON`:`RELAY OFF`),s(`regulation`).hidden=i,s(`fixedNote`).hidden=!i,+s(`regulatorInput`).value!==t.reg&&(s(`regulatorInput`).value=t.reg),s(`regulatorInput`).style.setProperty(`--fill`,t.reg+`%`),s(`regulatorInput`).setAttribute(`aria-valuetext`,t.reg+`% regulator`),ce(`regValue`,t.reg+`%`),s(`detailGauges`).innerHTML=[Se(t.idle/t.max*100,h(t.idle),`MINIMUM · PU`),Se(v/t.max*100,h(v),`ACTUAL · PU`),Se(100,h(t.max),`MAXIMUM · PU`),Se(i?t.on?100:0:t.reg,i?t.on?`ON`:`OFF`:t.reg+`%`,i?`RELAY`:`REGULATION`,`reg`)].map(be=>`<div class="gauge">${be}</div>`).join(``),ce(`detailAvailable`,`Available ${O(U(t))} \xB7 requested ${O(P(t))} \xB7 max ${O(t.max)}`),ce(`detailCapability`,t.type===`warp`?`Warp factor cap ${h(t.on?6*t.reg/100:0,2)}`:``);let x=t.type===`life`&&c()?t.on?`The station is providing life support over the umbilical; the ship's life support is redundant while docked.`:`Life support provided by the station over the umbilical.`:t.on?S(t)===`under`?`Underpowered: below its ${O(t.idle)} minimum, it draws nothing.`:``:t.type===`life`?Le(t):`Relay open: subsystem offline.`;ce(`detailNotice`,x),s(`detailNotice`).dataset.level=t.type===`life`&&c()?`info`:!t.on&&t.type===`life`?`bad`:`warn`;let B=X(t);Ye(`detailCritical`,B.length?[{name:t.slot,effects:B}]:[])}let Oe={};function Ye(t,i){let v=JSON.stringify(i),x=s(t);Oe[t]!==v&&(Oe[t]=v,x.replaceChildren(...i.map(B=>{let be=b.createElement(`div`),he=b.createElement(`b`);return he.textContent=`CRITICAL`,be.append(he,` \xB7 ${B.name}: ${B.effects.map($).join(`; `)}`),be})),x.hidden=!i.length)}function Xe(){Ye(`criticalBanner`,n.map(t=>({name:t.slot,effects:X(t)})).filter(t=>t.effects.length))}function Ve(){let t=ae(/^Impulse Engine$/),i=ae(/^Warp Drive$/);for(let[v,x]of[[`impulseBtn`,t],[`warpBtn`,i],...Object.keys(xe).map(B=>[B+`Btn`,xe[B]()])]){let B=v===`lifeBtn`&&c()&&Ge(x)===`off`?`station`:Ge(x);s(v).dataset.state=B,s(v).setAttribute(`aria-pressed`,B===`on`?`true`:B===`part`?`mixed`:`false`)}}function st(){let t=u(),i=me();ce(`state`,t.unmet>.05?`UNMET ${O(t.unmet)}`:`LOAD ${h(t.used)} / ${h(t.bus)} PU`),s(`stateBox`).dataset.level=t.unmet>.05?`bad`:`ok`,ce(`onCount`,`${n.filter(B=>B.on).length} / ${n.length} ON`);let v,x;d.breached?[v,x]=[`Hull bus breached: the reactor is lost. Reset the demo.`,`bad`]:!i.on&&!c()?[v,x]=[Le(i),`bad`]:t.unmet>.05?[v,x]=[`Unmet load: ${O(t.unmet)} short. Switch relays off or lower regulators.`,`bad`]:d.temperature>=Q?[v,x]=[`Hull bus at ${h(d.temperature)} K: bring the load under ${y} PU to cool it.`,`warn`]:(d.override?d.overrideLoad:t.used)>y?[v,x]=[`Bus load over ${y} PU: the hull bus is heating.`,`warn`]:t.batteryDraw>.05?[v,x]=[`The battery is covering ${O(t.batteryDraw)} the bus cannot supply.`,`busy`]:c()&&!i.on?[v,x]=[`Life support provided by the station over the umbilical.`,`busy`]:[v,x]=[`All loads supplied \xB7 ${O(t.balance)} spare on the bus.`,`ok`],ce(`advisory`,v),s(`advisory`).dataset.level=x}function re(){ze(),Xe(),it(),Ve(),st(),Te(),Ke(),Ue()}function Je(t){m$3=t,Ce.openDialog(`subsystemDialog`),re()}s(`subsystems`).addEventListener(`click`,t=>{let i=t.target.closest(`[data-index]`);i&&Je(+i.dataset.index)}),s(`subsystemDialog`).addEventListener(`close`,()=>(m$3=null,re())),s(`relayBtn`).onclick=()=>{let t=n[m$3];R(t,!t.on),W(`${t.slot}: relay ${t.on?`on`:`off`}.`),re()},s(`regulatorInput`).oninput=()=>{m$3!==null&&(n[m$3].reg=+s(`regulatorInput`).value),re()},Ce.wireDialogs(),s(`impulseBtn`).onclick=()=>($e(!1),re()),s(`warpBtn`).onclick=()=>($e(!0),re());for(let t of Object.keys(xe))s(t+`Btn`).onclick=()=>(se(t),re());s(`allOffBtn`).onclick=()=>(ot(),re()),s(`gaugesDialog`).addEventListener(`opened`,Te);let qe=ie(s(`menuDialog`),{reactorSupply:{title:`REACTOR POWER`,unit:`PU`,decimals:1,value:p.reactorSupply,format:t=>O(t),validate:t=>t>=0&&t<=ue?null:`Enter 0 to ${ue} PU.`},overrideLoad:{title:`DEMO BUS LOAD`,unit:`PU`,decimals:1,value:d.overrideLoad,format:t=>O(t),validate:t=>t>=0?null:`Enter zero or more.`}},{onChange(t,i){t===`overrideLoad`?d.overrideLoad=i:p.reactorSupply=i,re()}});function Fe(t){s(`menuMain`).hidden=t!==`main`,s(`demoControls`).hidden=t!==`demo`,s(`menuBack`).hidden=t===`main`,s(`menuTitle`).textContent=t===`main`?`MENU`:`DEMO CONTROLS`,qe.closePad()}s(`menuBtn`).onclick=()=>(Fe(`main`),Ce.openDialog(`menuDialog`)),s(`openDemoControls`).onclick=()=>{Object.assign(qe.values,{reactorSupply:p.reactorSupply,overrideLoad:d.overrideLoad}),qe.paint(),Fe(`demo`),Ue()},s(`menuBack`).onclick=()=>Fe(`main`);function Ue(){if(!s(`menuDialog`).open)return;for(let[v,x,B]of[[`demoReactor`,p.reactorOn,!1],[`demoDocked`,p.docked,!1],[`demoUmbilical`,p.attached,!p.docked],[`demoSync`,p.shore,!p.attached],[`demoBatteryBus`,p.batteryBus,!1],[`demoOverride`,d.override,!1]])s(v).checked=x,s(v).disabled=B;ce(`demoFast`,`LIFE SUPPORT TIME \xD7${f?60:1}`);let t=s(`demoSubsystem`);t.options.length||t.replaceChildren(...n.map((v,x)=>T(v)?null:new Option(v.slot,x)).filter(Boolean));let i=n[+t.value];b.activeElement!==s(`settingInput`)&&(s(`settingInput`).value=i.setting),ce(`settingValue`,i.type===`warp`?`Warp ${h(Math.max(1,i.setting/100*6),2)}`:i.setting+`%`),s(`warpDemo`).hidden=i.type!==`warp`,s(`coilFill`).style.width=i.charge+`%`,ce(`coilValue`,h(i.charge,0)+`%`),s(`chargeBtn`).disabled=!i.on||i.reg<20||i.charging||i.warping||i.charge>=100,ce(`chargeBtn`,i.charging?`CHARGING…`:`CHARGE NACELLES`),s(`engageBtn`).disabled=!i.warping&&i.charge<100,ce(`engageBtn`,i.warping?`EXIT WARP`:`ENGAGE WARP`)}let De=()=>n[+s(`demoSubsystem`).value];s(`demoSubsystem`).onchange=()=>re(),s(`settingInput`).oninput=()=>(De().setting=+s(`settingInput`).value,re()),s(`chargeBtn`).onclick=()=>{De().charging=!0,W(`Warp nacelles charging.`),re()},s(`engageBtn`).onclick=()=>{let t=De();t.warping=!t.warping,t.charge=0,W(t.warping?`At warp.`:`Warp exited.`),re()};let lt={demoReactor:t=>p.reactorOn=t,demoDocked:t=>{p.docked=t,t||(p.attached=p.shore=!1)},demoUmbilical:t=>{p.attached=t,t||(p.shore=!1)},demoSync:t=>p.shore=t,demoBatteryBus:t=>p.batteryBus=t,demoOverride:t=>d.override=t};for(let[t,i]of Object.entries(lt))s(t).onchange=()=>(i(s(t).checked),re());s(`demoFast`).onclick=()=>(f=!f,re()),s(`demoHot`).onclick=()=>{d.temperature=480,d.breached=!1,W(`Hull bus preview: 480 K.`),re()},s(`resetDemo`).onclick=()=>{w(),s(`menuDialog`).close(),W(`Demo reset.`),re()},w(),ne()&&Ae.onChange(()=>(K(),re())),re();let Qe=bt.now();return gt(()=>{let t=bt.now();H(Math.min(.5,(t-Qe)/1e3)),Qe=t,re()},100),b.addEventListener(`DOMContentLoaded`,()=>{_()?.page([...new Set(Object.values(j).flat())]),_()?.onChange(re),re()}),Ce.startClock(),Ce.guardTouch(),{state:()=>structuredClone({modules:n.map(t=>m(l({},t),{actual:C(t),state:S(t),critical:X(t)})),supply:l({},p),thermal:l({},d),budget:u(),selected:m$3}),step:t=>{for(let i=0;i<t;i++)H(.1);re()}}})();q.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var tt=(function(){"use strict";let s=`xmps-demo-habitability`;function W(){try{let F=JSON.parse(Me.getItem(s)||`null`);return F&&typeof F.habitable==`boolean`?F:{habitable:!0}}catch{return{habitable:!0}}}function ie(F,K=``){let j=W();if(!(j.habitable===F&&(F||j.cause===K))){try{Me.setItem(s,JSON.stringify({habitable:F,cause:K,at:_e.now()}))}catch{}Y()}}let M=null,G=null;function te(){let F=b.createElement(`style`);F.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,b.head.append(F),M=b.createElement(`div`),M.className=`non-habitable`,M.id=`nonHabitable`,M.setAttribute(`role`,`alertdialog`),M.setAttribute(`aria-modal`,`true`),M.setAttribute(`aria-labelledby`,`nonHabitableTitle`),M.hidden=!0,M.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,b.body.append(M)}function Y(){if(!M)return;let F=W();if(M.hidden=F.habitable,M.querySelector(`#nonHabitableCause`).textContent=F.cause?F.cause.toUpperCase():``,M.querySelectorAll(`button, a`).forEach(K=>K.remove()),G){let K=Object.assign(b.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});K.onclick=G,M.append(K)}else M.append(Object.assign(b.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));F.habitable||b.querySelectorAll(`dialog[open]`).forEach(K=>K.close())}let ne=!1;function N({onRestart:F}={}){G=F||G,M||te(),ne||(ne=!0,Be(`storage`,K=>{(K.key===s||K.key===null)&&Y()})),Y()}return b.currentScript?.hasAttribute(`data-watch`)&&(b.body?N():Be(`DOMContentLoaded`,()=>N())),{KEY:s,read:W,report:ie,watch:N}})();q.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var nt=(function(){"use strict";let s=typeof ht<`u`&&ht||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],W=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,ie=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,M=null,G=s[0].key;function te(){let j=s.flatMap(_=>_.consoles.map(X=>X[0]));return pt.pathname.split(`/`).find(_=>j.includes(_))||``}function Y(j,_={},X=``){let $=Object.assign(b.createElement(j),_);return X&&($.innerHTML=X),$}function ne(){let j=s.find($=>$.key===G),_=te();M.querySelector(`h2`).textContent=j.name.toUpperCase(),M.querySelectorAll(`.qs-tabs button`).forEach($=>$.setAttribute(`aria-selected`,String($.dataset.division===G))),M.querySelector(`.qs-list`).replaceChildren(...j.consoles.map(([$,le,ge])=>{let fe=$===_?Y(`div`,{className:`qs-here`},`<b>${le} <em>YOU ARE HERE</em></b><span>${ge}</span>`):Y(`a`,{href:`../${$}/index.html`},`<b>${le}</b><span>${ge}</span>`);return fe.setAttribute(`role`,`listitem`),fe.dataset.console=$,$===_&&fe.setAttribute(`aria-current`,`page`),fe}))}function N(){M=Y(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),M.setAttribute(`aria-labelledby`,`quickSwitchTitle`),M.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${ie}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${s.map(j=>`<button type="button" role="tab" data-division="${j.key}">${j.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,M.querySelector(`.mhead button`).addEventListener(`click`,()=>M.close()),M.querySelectorAll(`.qs-tabs button`).forEach(j=>j.addEventListener(`click`,()=>{G=j.dataset.division,ne()})),M.addEventListener(`click`,j=>{j.target===M&&M.close()}),b.body.appendChild(M)}function F(j){G=j,ne(),b.getElementById(`menuDialog`)?.close(),M.open||M.showModal()}function K(){let j=b.getElementById(`menuMain`);if(!j||j.querySelector(`.qs-menu`))return;b.head.appendChild(Y(`style`,{textContent:W}));let _=te(),X=Y(`div`,{className:`qs-menu`});X.setAttribute(`role`,`group`),X.setAttribute(`aria-labelledby`,`quickSwitchHeading`),X.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let $ of s){let le=Y(`button`,{type:`button`},`<b>${$.name}</b><span>${$.consoles.length} consoles</span>`);le.dataset.division=$.key,le.setAttribute(`aria-haspopup`,`dialog`),$.consoles.some(ge=>ge[0]===_)&&le.classList.add(`qs-current`),le.addEventListener(`click`,()=>F($.key)),X.querySelector(`.qs-divisions`).appendChild(le)}j.prepend(X),N()}return b.readyState===`loading`?b.addEventListener(`DOMContentLoaded`,K):K(),{divisions:s,open:F}})();q.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var at=(function(){"use strict";let s=`fullscreenToggle`,W=`fullscreenNotice`,M={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},G=`
#${W} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${W}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,te=b.documentElement,Y=!1,ne=0,N=()=>b.fullscreenElement||b.webkitFullscreenElement||null,F=()=>N()!==null,K=()=>(typeof te.requestFullscreen==`function`||typeof te.webkitRequestFullscreen==`function`)&&(b.fullscreenEnabled===!0||b.webkitFullscreenEnabled===!0),j=()=>te.requestFullscreen?te.requestFullscreen({navigationUI:`hide`}):te.webkitRequestFullscreen(),_=()=>b.exitFullscreen?b.exitFullscreen():b.webkitExitFullscreen?.(),X=(L,J)=>{L&&typeof L.catch==`function`&&L.catch(J)};function $(L,J={},h=``){let O=Object.assign(b.createElement(L),J);return h&&(O.innerHTML=h),O}function le(L,J=`info`){let h=b.getElementById(W);h||(h=$(`div`,{id:W}),b.body.appendChild(h)),h.setAttribute(`role`,J===`error`?`alert`:`status`),h.dataset.kind=J,h.textContent=L,h.hidden=!1,ft(ne),ne=He(()=>{h.hidden=!0},7e3)}function ge(){Y&&(Y=!1,le(M.refused,`error`))}function fe(){let L=b.getElementById(`menuDialog`);L?.open&&L.close()}function we(){if(fe(),!K()){le(M.unsupported,`error`);return}Y=!0;try{X(j(),ge)}catch{ge()}}function ue(){fe();try{X(_(),()=>{})}catch{}}function y(){let L=b.getElementById(s);if(!L)return;let[J,h]=F()?M.exit:M.enter;L.querySelector(`b`).textContent=J,L.querySelector(`span`).textContent=h}function z(){F()&&Y&&le(M.on),Y=!1,y()}function V(){let L=b.getElementById(`menuMain`);if(!L||b.getElementById(s))return;b.head.appendChild($(`style`,{textContent:G}));let J=$(`button`,{type:`button`,id:s},`<b></b><span></span>`);J.addEventListener(`click`,()=>F()?ue():we());let h=L.querySelector(`:scope > .qs-menu`);h?h.after(J):L.prepend(J),y(),b.addEventListener(`fullscreenchange`,z),b.addEventListener(`webkitfullscreenchange`,z),b.addEventListener(`fullscreenerror`,ge),b.addEventListener(`webkitfullscreenerror`,ge)}return typeof vt<`u`&&vt.installed||(b.readyState===`loading`?b.addEventListener(`DOMContentLoaded`,V):V()),{isFullscreen:F,supported:K}})();q.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var rt=(function(){"use strict";let s=`mps-app-mode`,W=`mpsBackToStations`,M=new URL(`../`,pt.href),G=new URL(`app/`,M).href,te=new Set([M.href,new URL(`index.html`,M).href]),Y=y=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${y})`).matches;function ne(){return Y(`standalone`)||navigator.standalone===!0?!0:Y(`fullscreen`)&&!b.fullscreenElement&&!!navigator.serviceWorker?.controller}function N(){try{return Pe.getItem(s)===`1`}catch{return!1}}function F(){try{Pe.setItem(s,`1`)}catch{}}let K=y=>y.startsWith(M.href);function j(y){if(!y.href||y.id===W)return!1;let z=y.href.split(`#`)[0];return te.has(z)?(y.href=G,y.removeAttribute(`target`),!0):y.target===`_blank`&&K(y.href)?(y.removeAttribute(`target`),!0):!1}let _=`
#${W} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${W}:hover, #${W}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${W} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function X(){let y=b.createElement(`a`);return y.id=W,y.href=G,y.setAttribute(`aria-label`,`Back to stations`),y.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,y}function $(y){if(y.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...y.childNodes].some(Q=>Q.nodeType===Node.TEXT_NODE&&Q.textContent.trim()))return!0;let z=getComputedStyle(y);return(Q=>Q&&Q!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(Q))(z.backgroundColor)||z.backgroundImage!==`none`||parseFloat(z.borderTopWidth)>0||parseFloat(z.borderLeftWidth)>0}function le(y,z,V){if(y.left<0||y.top<0||y.right>innerWidth||y.bottom>innerHeight)return!0;let Q=[y.left+2,(y.left+y.right)/2,y.right-2],L=[y.top+2,(y.top+y.bottom)/2,y.bottom-2];for(let J of Q)for(let h of L)for(let O of b.elementsFromPoint(J,h)){if(O===z||z.contains(O)||V&&O.contains(V))continue;if(O===b.documentElement||O===b.body)break;let n=O.getBoundingClientRect();if(!(n.width>=innerWidth*.6||n.height>=innerHeight*.6)&&$(O))return!0}return!1}function ge(y){let z=[y,...y.querySelectorAll(`*`)].filter(h=>h!==y||h.childElementCount===0).filter(h=>h.matches(`img, svg, canvas`)||[...h.childNodes].some(O=>O.nodeType===Node.TEXT_NODE&&O.textContent.trim())).map(h=>h.getBoundingClientRect()).filter(h=>h.width&&h.height);if(!z.length)return y.getBoundingClientRect();let V=Math.min(...z.map(h=>h.left)),Q=Math.max(...z.map(h=>h.right)),L=Math.min(...z.map(h=>h.top)),J=Math.max(...z.map(h=>h.bottom));return{left:V,right:Q,top:L,bottom:J,width:Q-V,height:J-L}}function fe(y){let z=y.offsetWidth,V=y.offsetHeight,Q=b.querySelector(`.brand`),L=[];if(Q){let h=ge(Q),O=Math.max(8,h.top+(h.height-V)/2);L.push({left:h.right+8,top:O},{left:h.left-8-z,top:O})}L.push({left:8,top:innerHeight-V-8},{left:8,top:8});for(let h of L){let O={left:h.left,top:h.top,right:h.left+z,bottom:h.top+V};if(y.style.left=`${h.left}px`,y.style.top=`${h.top}px`,!le(O,y,Q))return h}let J=L[L.length-2];return y.style.left=`${J.left}px`,y.style.top=`${J.top}px`,J}function we(){F(),b.querySelectorAll(`a[href]`).forEach(j),b.addEventListener(`click`,V=>{let Q=V.target instanceof Element?V.target.closest(`a[href]`):null;Q&&j(Q)},!0);let y=b.createElement(`style`);y.textContent=_,b.head.appendChild(y);let z=X();b.body.appendChild(z),fe(z),Be(`load`,()=>fe(z)),He(()=>fe(z),600),Be(`resize`,()=>fe(z)),Be(`orientationchange`,()=>He(()=>fe(z),200))}let ue=ne()||N();return ue&&(b.readyState===`loading`?b.addEventListener(`DOMContentLoaded`,we):we()),{active:ue,picker:G}})();q.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var Ne=(function(){"use strict";let s={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},W=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],ie=1e4,M=`shipsim.demo.combat`,G={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},te=()=>({critical:{},places:Object.fromEntries(Object.entries(G).filter(([,u])=>u).map(([u])=>[u,{raised:!0,strength:ie}]))}),Y=[],ne=W.map(u=>u.key),N=F();function F(){try{let u=JSON.parse(Me.getItem(M)||`null`);if(u&&typeof u==`object`)return{critical:u.critical||{},places:u.places||{}}}catch{}return te()}function K(){try{Me.setItem(M,JSON.stringify(N))}catch{}j()}function j(){for(let u of Y)try{u(N)}catch(c){console.error(c)}U()}je.addEventListener(`storage`,u=>{u.key===M&&(N=F(),j())});let _=u=>s[u]??u,X=u=>W.find(c=>c.key===u),$=u=>(N.critical[u]||[]).filter(c=>X(u)?.effects.includes(c)),le=(u,c)=>$(u).includes(c),ge=u=>{let c=$(u);return c.length?`CRITICAL: ${c.map(_).join(`; `)}`:``},fe=u=>u.filter(c=>$(c).length).map(c=>`CRITICAL \xB7 ${X(c).name}: ${$(c).map(_).join(`; `)}`);function we(u,c){let S=(c||[]).filter(R=>X(u)?.effects.includes(R));S.length?N.critical[u]=S:delete N.critical[u],K()}function ue(u,c){let S=$(u);we(u,S.includes(c)?S.filter(R=>R!==c):[...S,c])}function y(){N.critical={},K()}function z(u,c=3){let S=N.places[u];return!S||!S.raised&&S.strength>=ie?null:{name:u,raised:!!S.raised,strength:S.strength,maxStrength:ie,radiusKm:c}}let V=u=>{let c=`${Math.round(u.maxStrength>0?u.strength/u.maxStrength*100:0)}%`;return u.raised&&u.strength>0?`SHIELD UP ${c}`:u.raised?`SHIELD DRAINED`:`SHIELD DOWN ${c}`},Q=u=>{let c=z(u);return!!c&&c.raised&&c.strength>0};function L(u,c,S=ie){N.places[u]={raised:!!c,strength:Math.max(0,Math.min(ie,S))},K()}function J(u,c=!1){u in G||(G[u]=!!c,c&&!(u in N.places)?(N.places[u]={raised:!0,strength:ie},K()):U())}function h(){N=te(),K()}function O(u){return Y.push(u),()=>Y.splice(Y.indexOf(u),1)}function n(u){ne=u.filter(X),U()}let m$4=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,f=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,p=null,d=``;function w(u,c={},S=``){let R=Object.assign(b.createElement(u),c);return S&&(R.innerHTML=S),R}function T(u){let c=w(`div`,{className:`dc-comp`+($(u.key).length?` dc-hit`:``)});c.dataset.component=u.key,c.appendChild(w(`b`,{textContent:u.name.toUpperCase()}));let S=w(`div`,{className:`dc-effects`});for(let R of u.effects){let de=w(`button`,{type:`button`,textContent:_(R)});de.dataset.effect=R,de.setAttribute(`aria-pressed`,String(le(u.key,R))),de.addEventListener(`click`,()=>ue(u.key,R)),S.appendChild(de)}return c.appendChild(S),c}function P(u){let c=N.places[u]||{raised:!1,strength:ie},S=w(`div`,{className:`dc-comp`});S.dataset.place=u,S.appendChild(w(`b`,{textContent:`${u.toUpperCase()} \xB7 ${V(m(l({},c),{maxStrength:ie}))}`}));let R=w(`div`,{className:`dc-effects`});for(let[de,E,H]of[[`Raise`,!0,ie],[`Drain`,!0,0],[`Lower`,!1,ie]]){let me=w(`button`,{type:`button`,textContent:de});me.dataset.shield=de.toLowerCase(),me.setAttribute(`aria-pressed`,String(!!c.raised===E&&c.strength===H)),me.addEventListener(`click`,()=>L(u,E,H)),R.appendChild(me)}return S.appendChild(R),S}function U(){if(!p)return;let u=JSON.stringify([N,ne,Object.keys(G)]);if(u===d)return;d=u;let c=p.querySelector(`.dc-list`),S=W.filter(E=>ne.includes(E.key)),R=W.filter(E=>!ne.includes(E.key)),de=[...new Set([...Object.keys(G),...Object.keys(N.places)])];c.replaceChildren(...S.map(T),...R.length?[w(`h3`,{textContent:S.length?`OTHER COMPONENTS`:`COMPONENTS`}),...R.map(T)]:[],w(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...de.map(P))}function D(){U(),b.getElementById(`menuDialog`)?.close(),p.open||p.showModal()}function g(){let u=b.getElementById(`menuMain`);if(!u||u.querySelector(`#openCritical`))return;b.head.appendChild(w(`style`,{textContent:m$4})),p=w(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),p.setAttribute(`aria-labelledby`,`criticalTitle`),p.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${f}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,p.querySelector(`.mhead button`).addEventListener(`click`,()=>p.close()),p.querySelector(`#criticalClear`).addEventListener(`click`,y),p.querySelector(`#criticalReset`).addEventListener(`click`,()=>{N.places=te().places,K()}),p.addEventListener(`click`,R=>{R.target===p&&p.close()}),b.body.appendChild(p);let c=w(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);c.setAttribute(`aria-haspopup`,`dialog`),c.addEventListener(`click`,D);let S=u.querySelector(`.qs-menu`);S?S.after(c):u.prepend(c)}b.readyState===`loading`?b.addEventListener(`DOMContentLoaded`,g):g();let C={EFFECTS:s,COMPONENTS:W,PLACE_MAX:ie,text:_,component:X,critical:$,has:le,banner:ge,lines:fe,set:we,toggle:ue,clearCritical:y,placeShield:z,placeShieldText:V,shielded:Q,setPlaceShield:L,registerPlace:J,reset:h,onChange:O,page:n,open:D};return je.DemoCombat=C,C})();return je.DemoCombat!==void 0&&(Ne=je.DemoCombat),{ConsoleUI:[()=>Ce,s=>{Ce=s}],ScienceSim:[()=>Ae,s=>{Ae=s}],PowerDistribution:[()=>et,s=>{et=s}],Habitability:[()=>tt,s=>{tt=s}],QuickSwitch:[()=>nt,s=>{nt=s}],FullscreenMenu:[()=>at,s=>{at=s}],AppShell:[()=>rt,s=>{rt=s}],DemoCombat:[()=>Ne,s=>{Ne=s}]}}export{tn as background,rn as css,_t as folder,on as markup,an as rootAttributes,ln as run,sn as scripts,en as slug,nn as webgl};