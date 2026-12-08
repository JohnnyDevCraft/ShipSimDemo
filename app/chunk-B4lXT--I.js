import{n as m,t as l}from"./main-3FGQLQWZ.js";var Pa=`Transporter`;var za=`transporter`;var Ba=!1;var qa=!1;var $a={class:`transporter`};var Fa=`/* Shared/console.css */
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
  left: calc(var(--pad) * 2 + var(--left-w)); top: calc(var(--top-h) + 0.5rem);
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(100dvh - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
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
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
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
#rangeMap { width: 100%; aspect-ratio: 1; max-height: 60dvh; display: block; border: 1px solid var(--edge-soft); border-radius: 0.7rem; }
.range-list { display: grid; gap: 0.3rem; max-height: min(26rem, 60dvh); overflow-y: auto; }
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
</dialog>`;var Ua=[`Shared/console-ui.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Transporter/transporter.js`,`Shared/habitability.js`];function Ha(P){var De=P.globals.window;P.globals.self;P.globals.globalThis;P.globals.top;P.globals.parent;var c=P.globals.document,dt=P.globals.location;P.globals.history;var Ie=P.globals.localStorage,ct=P.globals.sessionStorage,Pe=P.globals.setTimeout,Ve=P.globals.setInterval,mt=P.globals.clearTimeout,Ut=P.globals.clearInterval,pt=P.globals.requestAnimationFrame;P.globals.cancelAnimationFrame;var Le=P.globals.addEventListener;P.globals.removeEventListener;P.globals.dispatchEvent;P.globals.open;P.globals.Audio;P.globals.AudioContext;P.globals.webkitAudioContext;P.globals.fetch;var Ht=P.globals.performance,ut=P.globals.Date;P.globals.MPS_CLOCK;var ft=P.globals.MPS_STATIONS,gt=P.globals.MPS_DISPLAY;P.globals.module;P.globals.exports;P.globals.define;var xe,Ye,Xe,Ze,pe,Qe,Je;P.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var xe=(function(){"use strict";let n=r=>c.getElementById(r),B=(r,m,f)=>Math.min(f,Math.max(m,r)),te=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function C(){H(),Ve(H,1e3)}let _=null;function K(r){let m=n(`notice`);m.textContent!==r&&(m.textContent=r),m.classList.add(`show`),mt(_),_=Pe(()=>m.classList.remove(`show`),4500)}let F=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,re={LY:F,BKM:1e9,MKM:1e6,KM:1};function j(r){return r>=F*.01?`LY`:r>=1e9?`BKM`:r>=1e6?`MKM`:`KM`}function $(r){let m=j(r),f=r/re[m];return(f>=100?f.toLocaleString(void 0,{maximumFractionDigits:0}):f.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:m===`LY`?3:1}))+` `+m}function i(r){let m=j(r),f=r/re[m],x={LY:f===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[m];return f.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:m===`LY`?3:1})+` `+x}let z=r=>NavWorld.courseLabel(r),V=r=>NavWorld.turnLabel(Math.abs(r)<.05?0:r);function X(r,m){let{min:f,max:x,step:t}=m,p=m.value,N=Infinity,E=-Infinity,L=!1,w=!1;r.tabIndex=0,r.setAttribute(`role`,`slider`),r.setAttribute(`aria-orientation`,`vertical`),r.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let u=g=>r.querySelector(`.vs-`+g),T=g=>x===f?0:(g-f)/(x-f);function d(g){let q=t?Math.round((g-f)/t)*t+f:g;return B(+q.toFixed(6),Math.max(f,E),Math.min(x,N))}function s(){let g=T(p)*100;u(`thumb`).style.bottom=g+`%`,u(`fill`).style.height=g+`%`,u(`limit`).hidden=!(N<x),N<x&&(u(`limit`).style.height=(1-T(N))*100+`%`),u(`floor`).hidden=!(E>f),E>f&&(u(`floor`).style.height=T(E)*100+`%`),u(`value`).textContent=m.label?m.label(p):``,r.setAttribute(`aria-valuemin`,f),r.setAttribute(`aria-valuemax`,x),r.setAttribute(`aria-valuenow`,+p.toFixed(4)),r.setAttribute(`aria-valuetext`,m.format?m.format(p):String(p)),r.setAttribute(`aria-disabled`,String(L)),r.tabIndex=L?-1:0,r.querySelectorAll(`.vs-tick`).forEach(q=>q.classList.toggle(`current`,Math.abs(+q.dataset.value-p)<1e-6))}function y(g,q){if(g=d(g),g===p)return s();p=g,s(),q&&m.onInput?.(p)}function O(g){let q=u(`body`).getBoundingClientRect();y(f+B(1-(g.clientY-q.top)/q.height,0,1)*(x-f),!0)}r.addEventListener(`pointerdown`,g=>{L||(g.preventDefault(),r.focus({preventScroll:!0}),r.setPointerCapture(g.pointerId),w=!0,O(g))}),r.addEventListener(`pointermove`,g=>w&&O(g));for(let g of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(g,()=>w=!1);r.addEventListener(`keydown`,g=>{if(L)return;let q=m.keyStep||t,ee={ArrowUp:q,ArrowRight:q,ArrowDown:-q,ArrowLeft:-q,PageUp:q*5,PageDown:-q*5};if(g.key in ee)y(p+ee[g.key],!0);else if(g.key===`Home`)y(f,!0);else if(g.key===`End`)y(x,!0);else return;g.preventDefault()});function J(g){u(`scale`).replaceChildren(...g.map(q=>{let ee=c.createElement(`div`);return ee.className=`vs-tick`+(q.label?` major`:``),ee.style.bottom=T(q.value)*100+`%`,ee.dataset.value=q.value,q.label&&ee.append(Object.assign(c.createElement(`b`),{textContent:q.label})),ee})),s()}return s(),{get value(){return p},set:g=>y(g,!1),setRange(g,q){f=g,x=q,p=d(p),s()},setLimit(g){g!==N&&(N=g,p=d(p),s())},setFloor(g){g!==E&&(E=g,p=d(p),s())},setDisabled(g){g!==L&&(L=g,s())},setTicks:J}}function S(r,m){let f=String(m.value??``),x=!0;r.innerHTML=`<div class="keypad"><div class="keypad-label">${m.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${m.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${m.saveLabel||`SAVE VALUE`}</button></div></div>`;let t=r.querySelector(`[data-entry]`),p=r.querySelector(`.keypad-error`),N=()=>t.textContent=f||`0`;function E(u){p.textContent=``,u===`CLR`?f=``:u===`⌫`?f=x?``:f.slice(0,-1):u===`±`?m.signed&&(f=f.startsWith(`-`)?f.slice(1):`-`+f):(x&&(f=f.startsWith(`-`)&&m.signed?`-`:``),u===`.`?!f.includes(`.`)&&(m.decimals??3)>0&&(f+=f.replace(`-`,``)?`.`:`0.`):f.replace(/[-.]/g,``).length<10&&(!f.includes(`.`)||f.split(`.`)[1].length<(m.decimals??3))&&(f+=u)),x=!1,N()}let L=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,m.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];r.querySelector(`.keypad-keys`).replaceChildren(...L.map(u=>{if(!u)return c.createElement(`span`);let T=Object.assign(c.createElement(`button`),{type:`button`,textContent:u});return T.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[u]||u),T.onclick=()=>E(u),u===`⌫`&&(T.style.gridColumn=`span 2`),T}));function w(){let u=Number(f),T=f===``||f===`-`||!Number.isFinite(u)?`Enter a number.`:m.validate?.(u);if(T)return p.textContent=T;m.onSave(u)}r.querySelector(`[data-save]`).onclick=w,r.querySelector(`[data-cancel]`).onclick=()=>m.onCancel(),r.onkeydown=u=>{if(/^[0-9.]$/.test(u.key))E(u.key);else if(u.key===`Backspace`)E(`⌫`);else if(u.key===`-`&&m.signed)E(`±`);else if(u.key===`Enter`)w();else return;u.preventDefault()},N(),r.querySelector(`[data-save]`).focus()}function Z(r,m,f={}){r.setAttribute(`inputmode`,`none`);let x=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});x.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let t=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=x.querySelector(`.search-status`),N=()=>p.textContent=f.status?f.status():``;function E(s){let y=r.selectionStart??r.value.length,O=r.selectionEnd??r.value.length;r.setRangeText(s,y,O,`end`),r.dispatchEvent(new Event(`input`,{bubbles:!0}))}function L(){let s=r.selectionStart??r.value.length,y=r.selectionEnd??r.value.length;s===y&&s>0?r.setRangeText(``,s-1,y,`end`):s!==y&&r.setRangeText(``,s,y,`end`),r.dispatchEvent(new Event(`input`,{bubbles:!0}))}function w(s){if(s===`DONE`)return T();s===`CLEAR`?(r.value=``,r.dispatchEvent(new Event(`input`,{bubbles:!0}))):s===`⌫`?L():E(s===`SPACE`?` `:f.upper?s:s.toLowerCase())}x.querySelector(`.search-rows`).replaceChildren(...t.map(s=>{let y=Object.assign(c.createElement(`div`),{className:`search-row`});return y.replaceChildren(...[...s].map(O=>{let J=Object.assign(c.createElement(`button`),{type:`button`,textContent:O===`SPACE`?``:O});return J.dataset.key=O,J.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[O]||O),O===`DONE`&&(J.className=`primary`),J.addEventListener(`pointerdown`,g=>g.preventDefault()),J.addEventListener(`mousedown`,g=>g.preventDefault()),J.onclick=()=>w(O),J})),y})),m.after(x);function u(){!x.hidden||f.enabled&&!f.enabled()||(m.hidden=!0,x.hidden=!1,N())}function T(){x.hidden=!0,m.hidden=!1,r.blur(),f.onDone?.()}return r.addEventListener(`focus`,u),r.addEventListener(`click`,u),r.addEventListener(`input`,()=>queueMicrotask(N)),r.addEventListener(`keydown`,s=>{s.key===`Enter`&&(s.preventDefault(),T())}),{show:u,hide:T,reset:()=>{x.hidden=!0,m.hidden=!1},element:x}}function ie(r){let m=n(r);m.open||m.showModal(),m.dispatchEvent(new Event(`opened`))}function ae(){c.querySelectorAll(`[data-open]`).forEach(r=>r.onclick=()=>ie(r.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(r=>r.onclick=()=>r.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(r=>r.addEventListener(`click`,m=>{m.target===r&&r.close()}))}function ge(r,m$1,{onChange:f}={}){let x=Object.fromEntries(Object.entries(m$1).map(([w,u])=>[w,u.value])),t=r.querySelector(`.fields-view`),p=c.createElement(`div`);p.hidden=!0,t.after(p);let N=t.querySelector(`[data-error]`);function E(){p.hidden=!0,t.hidden=!1}function L(){for(let[w,u]of Object.entries(m$1))r.querySelector(`[data-field="${w}"] [data-value]`).textContent=u.format(x[w])}for(let[w,u]of Object.entries(m$1))r.querySelector(`[data-field="${w}"] [data-edit]`).onclick=()=>{N.textContent=``,t.hidden=!0,p.hidden=!1,S(p,m(l({},u),{unit:typeof u.unit==`function`?u.unit():u.unit,value:x[w],onSave(T){x[w]=T,E(),L(),f?.(w,T)},onCancel:E}))};return r.addEventListener(`cancel`,w=>{p.hidden||(w.preventDefault(),E())}),r.addEventListener(`close`,E),L(),{values:x,paint:L,error:w=>N&&(N.textContent=w),closePad:E}}function se(r,m,f,x){let t=f,p=()=>r.querySelectorAll(`[${m}]`).forEach(N=>N.classList.toggle(`active`,N.getAttribute(m)===t));return r.querySelectorAll(`[${m}]`).forEach(N=>N.onclick=()=>{t=N.getAttribute(m),p(),x?.(t)}),p(),{get value(){return t}}}let v=r=>(r<0?`−`:``)+Math.abs(r).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,D=r=>r.toLocaleString(void 0,{maximumFractionDigits:4});function Q(r,m,f,x){let t=c.createElement(`canvas`);t.width=r*f,t.height=m*f;let p=t.getContext(`2d`);p.scale(f,f);let N=7,E=()=>((N=N*16807%2147483647)-1)/2147483646,L=p.createRadialGradient(r/2,m/2,0,r/2,m/2,Math.hypot(r,m)/2);L.addColorStop(0,`#061428`),L.addColorStop(1,`#01050c`),p.fillStyle=L,p.fillRect(0,0,r,m);for(let[T,d,s,y]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let O=p.createRadialGradient(T*r,d*m,0,T*r,d*m,s*Math.max(r,m));O.addColorStop(0,y),O.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=O,p.fillRect(0,0,r,m)}let w=Math.round(r*m/(x*x*5)),u=x/16;for(let T=0;T<w;T++){let d=E();p.fillStyle=`rgba(${200+E()*55}, ${210+E()*45}, 255, ${.15+d*d*.7})`,p.beginPath(),p.arc(E()*r,E()*m,(.3+d**3*1.2)*u,0,Math.PI*2),p.fill()}return t}function W(r){let m=10**Math.floor(Math.log10(r)),f=r/m;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*m}function I(r,m,f,x){if(![...r,...m].every(Number.isFinite))return null;let t=m[0]-r[0],p=m[1]-r[1],N=0,E=1,L=[-t,t,-p,p],w=[r[0],f-r[0],r[1],x-r[1]];for(let u=0;u<4;u++){if(L[u]===0){if(w[u]<0)return null;continue}let T=w[u]/L[u];if(L[u]<0?N=Math.max(N,T):E=Math.min(E,T),N>E)return null}return[r[0]+N*t,r[1]+N*p,r[0]+E*t,r[1]+E*p]}function Y(r,m,{width:f,height:x,rem:t,avoid:p=[],keepClear:N=null}){let E=(u,T=400)=>`${T} ${u*t}px system-ui, -apple-system, "Segoe UI", sans-serif`,L=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(u=>{let T=u.getBoundingClientRect();return{x:T.left,y:T.top,w:T.width,h:T.height}});for(let u of m)L.push({x:u.x-t*.45,y:u.y-t*.45,w:t*.9,h:t*.9});let w=t*1.05;m.sort((u,T)=>T.priority-u.priority),r.textAlign=`left`,r.textBaseline=`alphabetic`;for(let u of m){r.font=E(.84,500);let T=r.measureText(u.name).width;r.font=E(.76);let d=u.detail?r.measureText(u.detail).width:0,s=Math.max(T,d),y=u.detail?w*2:w,O=u.radius+t*.55,g=[[u.x+O,u.y-w*.75],[u.x-O-s,u.y-w*.75],[u.x-s/2,u.y-O-y],[u.x-s/2,u.y+O]].find(([le,de])=>le<t*.3||de<t*.3||le+s>f-t*.3||de+y>x-t*.3||p.some(ue=>le<ue.x+ue.w&&le+s>ue.x&&de<ue.y+ue.h&&de+y>ue.y)||N&&!u.insideHub&&Math.hypot(B(N.cx,le,le+s)-N.cx,B(N.cy,de,de+y)-N.cy)<N.r?!1:!L.some(ue=>le<ue.x+ue.w+t*.3&&le+s+t*.3>ue.x&&de<ue.y+ue.h+t*.2&&de+y+t*.2>ue.y));if(!g)continue;let[q,ee]=g,Ce={x:q,y:ee,w:s,h:y};L.push(Ce),u.contact&&(u.contact.labelBox=Ce),r.save(),r.shadowColor=`rgba(0, 0, 0, 0.9)`,r.shadowBlur=t*.35,r.font=E(.84,500),r.fillStyle=`#eef7ff`,r.fillText(u.name,q,ee+w*.8),u.detail&&(r.font=E(.76),r.fillStyle=`#9fbad1`,r.fillText(u.detail,q,ee+w*1.82)),r.restore()}}function k(){c.addEventListener(`contextmenu`,r=>{r.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&r.preventDefault()})}function H(){let r=new ut,m=f=>String(f).padStart(2,`0`);n(`stardate`).textContent=`${r.getFullYear()+500}.${m(r.getMonth()+1)}.${m(r.getDate())}`,n(`clock`).textContent=`${m(r.getHours())}:${m(r.getMinutes())}:${m(r.getSeconds())}`}return{$:n,clamp:B,rem:te,say:K,units:re,unitFor:j,formatDistance:$,distanceWords:i,courseLabel:z,turnLabel:V,verticalSlider:X,keypad:S,searchKeyboard:Z,openDialog:ie,wireDialogs:ae,fieldForm:ge,segmented:se,angleFormat:v,numberFormat:D,buildStarfield:Q,niceStep:W,clipSegment:I,placeLabels:Y,guardTouch:k,paintClock:H,startClock:C}})();P.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ye=(function(){"use strict";let n=typeof ft<`u`&&ft||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],B=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,te=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,C=null,_=n[0].key;function K(){let z=n.flatMap(V=>V.consoles.map(X=>X[0]));return dt.pathname.split(`/`).find(V=>z.includes(V))||``}function F(z,V={},X=``){let S=Object.assign(c.createElement(z),V);return X&&(S.innerHTML=X),S}function re(){let z=n.find(S=>S.key===_),V=K();C.querySelector(`h2`).textContent=z.name.toUpperCase(),C.querySelectorAll(`.qs-tabs button`).forEach(S=>S.setAttribute(`aria-selected`,String(S.dataset.division===_))),C.querySelector(`.qs-list`).replaceChildren(...z.consoles.map(([S,Z,ie])=>{let ae=S===V?F(`div`,{className:`qs-here`},`<b>${Z} <em>YOU ARE HERE</em></b><span>${ie}</span>`):F(`a`,{href:`../${S}/index.html`},`<b>${Z}</b><span>${ie}</span>`);return ae.setAttribute(`role`,`listitem`),ae.dataset.console=S,S===V&&ae.setAttribute(`aria-current`,`page`),ae}))}function j(){C=F(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),C.setAttribute(`aria-labelledby`,`quickSwitchTitle`),C.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${te}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${n.map(z=>`<button type="button" role="tab" data-division="${z.key}">${z.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,C.querySelector(`.mhead button`).addEventListener(`click`,()=>C.close()),C.querySelectorAll(`.qs-tabs button`).forEach(z=>z.addEventListener(`click`,()=>{_=z.dataset.division,re()})),C.addEventListener(`click`,z=>{z.target===C&&C.close()}),c.body.appendChild(C)}function $(z){_=z,re(),c.getElementById(`menuDialog`)?.close(),C.open||C.showModal()}function i(){let z=c.getElementById(`menuMain`);if(!z||z.querySelector(`.qs-menu`))return;c.head.appendChild(F(`style`,{textContent:B}));let V=K(),X=F(`div`,{className:`qs-menu`});X.setAttribute(`role`,`group`),X.setAttribute(`aria-labelledby`,`quickSwitchHeading`),X.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let S of n){let Z=F(`button`,{type:`button`},`<b>${S.name}</b><span>${S.consoles.length} consoles</span>`);Z.dataset.division=S.key,Z.setAttribute(`aria-haspopup`,`dialog`),S.consoles.some(ie=>ie[0]===V)&&Z.classList.add(`qs-current`),Z.addEventListener(`click`,()=>$(S.key)),X.querySelector(`.qs-divisions`).appendChild(Z)}z.prepend(X),j()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,i):i(),{divisions:n,open:$}})();P.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Xe=(function(){"use strict";let n=`fullscreenToggle`,B=`fullscreenNotice`,C={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},_=`
#${B} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${B}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,K=c.documentElement,F=!1,re=0,j=()=>c.fullscreenElement||c.webkitFullscreenElement||null,$=()=>j()!==null,i=()=>(typeof K.requestFullscreen==`function`||typeof K.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),z=()=>K.requestFullscreen?K.requestFullscreen({navigationUI:`hide`}):K.webkitRequestFullscreen(),V=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),X=(I,Y)=>{I&&typeof I.catch==`function`&&I.catch(Y)};function S(I,Y={},k=``){let H=Object.assign(c.createElement(I),Y);return k&&(H.innerHTML=k),H}function Z(I,Y=`info`){let k=c.getElementById(B);k||(k=S(`div`,{id:B}),c.body.appendChild(k)),k.setAttribute(`role`,Y===`error`?`alert`:`status`),k.dataset.kind=Y,k.textContent=I,k.hidden=!1,mt(re),re=Pe(()=>{k.hidden=!0},7e3)}function ie(){F&&(F=!1,Z(C.refused,`error`))}function ae(){let I=c.getElementById(`menuDialog`);I?.open&&I.close()}function ge(){if(ae(),!i()){Z(C.unsupported,`error`);return}F=!0;try{X(z(),ie)}catch{ie()}}function se(){ae();try{X(V(),()=>{})}catch{}}function v(){let I=c.getElementById(n);if(!I)return;let[Y,k]=$()?C.exit:C.enter;I.querySelector(`b`).textContent=Y,I.querySelector(`span`).textContent=k}function D(){$()&&F&&Z(C.on),F=!1,v()}function Q(){let I=c.getElementById(`menuMain`);if(!I||c.getElementById(n))return;c.head.appendChild(S(`style`,{textContent:_}));let Y=S(`button`,{type:`button`,id:n},`<b></b><span></span>`);Y.addEventListener(`click`,()=>$()?se():ge());let k=I.querySelector(`:scope > .qs-menu`);k?k.after(Y):I.prepend(Y),v(),c.addEventListener(`fullscreenchange`,D),c.addEventListener(`webkitfullscreenchange`,D),c.addEventListener(`fullscreenerror`,ie),c.addEventListener(`webkitfullscreenerror`,ie)}return typeof gt<`u`&&gt.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,Q):Q()),{isFullscreen:$,supported:i}})();P.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ze=(function(){"use strict";let n=`mps-app-mode`,B=`mpsBackToStations`,C=new URL(`../`,dt.href),_=new URL(`app/`,C).href,K=new Set([C.href,new URL(`index.html`,C).href]),F=v=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${v})`).matches;function re(){return F(`standalone`)||navigator.standalone===!0?!0:F(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function j(){try{return ct.getItem(n)===`1`}catch{return!1}}function $(){try{ct.setItem(n,`1`)}catch{}}let i=v=>v.startsWith(C.href);function z(v){if(!v.href||v.id===B)return!1;let D=v.href.split(`#`)[0];return K.has(D)?(v.href=_,v.removeAttribute(`target`),!0):v.target===`_blank`&&i(v.href)?(v.removeAttribute(`target`),!0):!1}let V=`
#${B} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${B}:hover, #${B}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${B} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function X(){let v=c.createElement(`a`);return v.id=B,v.href=_,v.setAttribute(`aria-label`,`Back to stations`),v.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,v}function S(v){if(v.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...v.childNodes].some(W=>W.nodeType===Node.TEXT_NODE&&W.textContent.trim()))return!0;let D=getComputedStyle(v);return(W=>W&&W!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(W))(D.backgroundColor)||D.backgroundImage!==`none`||parseFloat(D.borderTopWidth)>0||parseFloat(D.borderLeftWidth)>0}function Z(v,D,Q){if(v.left<0||v.top<0||v.right>innerWidth||v.bottom>innerHeight)return!0;let W=[v.left+2,(v.left+v.right)/2,v.right-2],I=[v.top+2,(v.top+v.bottom)/2,v.bottom-2];for(let Y of W)for(let k of I)for(let H of c.elementsFromPoint(Y,k)){if(H===D||D.contains(H)||Q&&H.contains(Q))continue;if(H===c.documentElement||H===c.body)break;let r=H.getBoundingClientRect();if(!(r.width>=innerWidth*.6||r.height>=innerHeight*.6)&&S(H))return!0}return!1}function ie(v){let D=[v,...v.querySelectorAll(`*`)].filter(k=>k!==v||k.childElementCount===0).filter(k=>k.matches(`img, svg, canvas`)||[...k.childNodes].some(H=>H.nodeType===Node.TEXT_NODE&&H.textContent.trim())).map(k=>k.getBoundingClientRect()).filter(k=>k.width&&k.height);if(!D.length)return v.getBoundingClientRect();let Q=Math.min(...D.map(k=>k.left)),W=Math.max(...D.map(k=>k.right)),I=Math.min(...D.map(k=>k.top)),Y=Math.max(...D.map(k=>k.bottom));return{left:Q,right:W,top:I,bottom:Y,width:W-Q,height:Y-I}}function ae(v){let D=v.offsetWidth,Q=v.offsetHeight,W=c.querySelector(`.brand`),I=[];if(W){let k=ie(W),H=Math.max(8,k.top+(k.height-Q)/2);I.push({left:k.right+8,top:H},{left:k.left-8-D,top:H})}I.push({left:8,top:innerHeight-Q-8},{left:8,top:8});for(let k of I){let H={left:k.left,top:k.top,right:k.left+D,bottom:k.top+Q};if(v.style.left=`${k.left}px`,v.style.top=`${k.top}px`,!Z(H,v,W))return k}let Y=I[I.length-2];return v.style.left=`${Y.left}px`,v.style.top=`${Y.top}px`,Y}function ge(){$(),c.querySelectorAll(`a[href]`).forEach(z),c.addEventListener(`click`,Q=>{let W=Q.target instanceof Element?Q.target.closest(`a[href]`):null;W&&z(W)},!0);let v=c.createElement(`style`);v.textContent=V,c.head.appendChild(v);let D=X();c.body.appendChild(D),ae(D),Le(`load`,()=>ae(D)),Pe(()=>ae(D),600),Le(`resize`,()=>ae(D)),Le(`orientationchange`,()=>Pe(()=>ae(D),200))}let se=re()||j();return se&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,ge):ge()),{active:se,picker:_}})();P.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var pe=(function(){"use strict";let n={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},B=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],te=1e4,C=`shipsim.demo.combat`,_={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},K=()=>({critical:{},places:Object.fromEntries(Object.entries(_).filter(([,d])=>d).map(([d])=>[d,{raised:!0,strength:te}]))}),F=[],re=B.map(d=>d.key),j=$();function $(){try{let d=JSON.parse(Ie.getItem(C)||`null`);if(d&&typeof d==`object`)return{critical:d.critical||{},places:d.places||{}}}catch{}return K()}function i(){try{Ie.setItem(C,JSON.stringify(j))}catch{}z()}function z(){for(let d of F)try{d(j)}catch(s){console.error(s)}L()}De.addEventListener(`storage`,d=>{d.key===C&&(j=$(),z())});let V=d=>n[d]??d,X=d=>B.find(s=>s.key===d),S=d=>(j.critical[d]||[]).filter(s=>X(d)?.effects.includes(s)),Z=(d,s)=>S(d).includes(s),ie=d=>{let s=S(d);return s.length?`CRITICAL: ${s.map(V).join(`; `)}`:``},ae=d=>d.filter(s=>S(s).length).map(s=>`CRITICAL \xB7 ${X(s).name}: ${S(s).map(V).join(`; `)}`);function ge(d,s){let y=(s||[]).filter(O=>X(d)?.effects.includes(O));y.length?j.critical[d]=y:delete j.critical[d],i()}function se(d,s){let y=S(d);ge(d,y.includes(s)?y.filter(O=>O!==s):[...y,s])}function v(){j.critical={},i()}function D(d,s=3){let y=j.places[d];return!y||!y.raised&&y.strength>=te?null:{name:d,raised:!!y.raised,strength:y.strength,maxStrength:te,radiusKm:s}}let Q=d=>{let s=`${Math.round(d.maxStrength>0?d.strength/d.maxStrength*100:0)}%`;return d.raised&&d.strength>0?`SHIELD UP ${s}`:d.raised?`SHIELD DRAINED`:`SHIELD DOWN ${s}`},W=d=>{let s=D(d);return!!s&&s.raised&&s.strength>0};function I(d,s,y=te){j.places[d]={raised:!!s,strength:Math.max(0,Math.min(te,y))},i()}function Y(d,s=!1){d in _||(_[d]=!!s,s&&!(d in j.places)?(j.places[d]={raised:!0,strength:te},i()):L())}function k(){j=K(),i()}function H(d){return F.push(d),()=>F.splice(F.indexOf(d),1)}function r(d){re=d.filter(X),L()}let m$2=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,f=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,x=null,t=``;function p(d,s={},y=``){let O=Object.assign(c.createElement(d),s);return y&&(O.innerHTML=y),O}function N(d){let s=p(`div`,{className:`dc-comp`+(S(d.key).length?` dc-hit`:``)});s.dataset.component=d.key,s.appendChild(p(`b`,{textContent:d.name.toUpperCase()}));let y=p(`div`,{className:`dc-effects`});for(let O of d.effects){let J=p(`button`,{type:`button`,textContent:V(O)});J.dataset.effect=O,J.setAttribute(`aria-pressed`,String(Z(d.key,O))),J.addEventListener(`click`,()=>se(d.key,O)),y.appendChild(J)}return s.appendChild(y),s}function E(d){let s=j.places[d]||{raised:!1,strength:te},y=p(`div`,{className:`dc-comp`});y.dataset.place=d,y.appendChild(p(`b`,{textContent:`${d.toUpperCase()} \xB7 ${Q(m(l({},s),{maxStrength:te}))}`}));let O=p(`div`,{className:`dc-effects`});for(let[J,g,q]of[[`Raise`,!0,te],[`Drain`,!0,0],[`Lower`,!1,te]]){let ee=p(`button`,{type:`button`,textContent:J});ee.dataset.shield=J.toLowerCase(),ee.setAttribute(`aria-pressed`,String(!!s.raised===g&&s.strength===q)),ee.addEventListener(`click`,()=>I(d,g,q)),O.appendChild(ee)}return y.appendChild(O),y}function L(){if(!x)return;let d=JSON.stringify([j,re,Object.keys(_)]);if(d===t)return;t=d;let s=x.querySelector(`.dc-list`),y=B.filter(g=>re.includes(g.key)),O=B.filter(g=>!re.includes(g.key)),J=[...new Set([...Object.keys(_),...Object.keys(j.places)])];s.replaceChildren(...y.map(N),...O.length?[p(`h3`,{textContent:y.length?`OTHER COMPONENTS`:`COMPONENTS`}),...O.map(N)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...J.map(E))}function w(){L(),c.getElementById(`menuDialog`)?.close(),x.open||x.showModal()}function u(){let d=c.getElementById(`menuMain`);if(!d||d.querySelector(`#openCritical`))return;c.head.appendChild(p(`style`,{textContent:m$2})),x=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),x.setAttribute(`aria-labelledby`,`criticalTitle`),x.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${f}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,x.querySelector(`.mhead button`).addEventListener(`click`,()=>x.close()),x.querySelector(`#criticalClear`).addEventListener(`click`,v),x.querySelector(`#criticalReset`).addEventListener(`click`,()=>{j.places=K().places,i()}),x.addEventListener(`click`,O=>{O.target===x&&x.close()}),c.body.appendChild(x);let s=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);s.setAttribute(`aria-haspopup`,`dialog`),s.addEventListener(`click`,w);let y=d.querySelector(`.qs-menu`);y?y.after(s):d.prepend(s)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,u):u();let T={EFFECTS:n,COMPONENTS:B,PLACE_MAX:te,text:V,component:X,critical:S,has:Z,banner:ie,lines:ae,set:ge,toggle:se,clearCritical:v,placeShield:D,placeShieldText:Q,shielded:W,setPlaceShield:I,registerPlace:Y,reset:k,onChange:H,page:r,open:w};return De.DemoCombat=T,T})();De.DemoCombat!==void 0&&(pe=De.DemoCombat),P.script(`Transporter/transporter.js`,{src:`transporter.js?v=20261109`});var Qe=(function(){"use strict";let{$:n,clamp:B,say:te,verticalSlider:C,fieldForm:_,numberFormat:K}=xe,F=.1,re=`http://www.w3.org/2000/svg`,j={1:`I`,2:`II`,3:`III`},$={1:[1e4,160,320],2:[12e3,320,480],3:[14e3,480,960]},i={mark:1,range:1e4,maxMass:160,maxCargoMass:320,lockSeconds:3,minPower:1,maxPower:12,bus:12,restrictor:100,fastest:12.5,shields:!1,remoteShields:!1,bearing:202.5,altitude:1e3},z=[[`Oxygen`,`21%`],[`Nitrogen`,`78%`],[`Trace gases`,`1%`]],V=[{id:`pad`,name:`Transporter Pad`,kind:`pad`,where:`On board · Deck 4`,kelvin:294,gases:z,breathable:!0},{id:`cargo`,name:`Cargo Bay`,kind:`cargo`,where:`On board · Deck 6`,kelvin:289,gases:z,breathable:!0},{id:`station`,name:`Earth Orbital Station`,kind:`station`,where:`Space station`,kelvin:295,gases:[[`Oxygen`,`20.9%`],[`Nitrogen`,`78.1%`],[`Trace gases`,`1%`]],breathable:!0},{id:`ship`,name:`TNS Resolute`,kind:`ship`,where:`Starship`,kelvin:293,gases:z,breathable:!0},{id:`outpost`,name:`Delta Survey Outpost`,kind:`outpost`,where:`Survey moon surface`,kelvin:243,gases:[[`Carbon dioxide`,`95%`],[`Nitrogen`,`4%`],[`Trace gases`,`1%`]],breathable:!1}],X=[`Paris`,`Jerusalem`,`Moscow`,`Hong Kong`,`Tokyo`,`San Francisco`,`St. Louis`,`Port Canaveral`];X.forEach((e,a)=>V.push({id:`earth-settlement-`+a,name:e+` Settlement`,kind:`settlement`,where:`Earth surface`,surfaceBearing:a*45+22.5,kelvin:291,gases:z,breathable:!0}));let S=e=>V.find(a=>a.id===e),Z=e=>e===`pad`||e===`cargo`,ie=()=>pe.has(`transporter`,`range-halved`),ae=()=>pe.has(`transporter`,`buffer-halved`),ge=()=>i.range*(ie()?.5:1),se=e=>e&&[`station`,`settlement`,`outpost`].includes(e.kind)&&pe.shielded(e.name)?pe.placeShield(e.name):null,v=(e,a)=>({x:e*Math.sin(a*Math.PI/180),y:e*Math.cos(a*Math.PI/180)}),D={name:`Earth`,x:0,y:0,radius:6371},Q=()=>v(D.radius+i.altitude,316+i.bearing),W=Q(),I={name:`the survey moon`,x:W.x+5e3,y:W.y,radius:500},Y=[D,I];for(let e of V.filter(a=>a.kind===`settlement`))Object.assign(e,v(D.radius,316+e.surfaceBearing));Object.assign(S(`station`),{x:W.x+19.4,y:W.y}),Object.assign(S(`ship`),{x:W.x,y:W.y+48.2}),Object.assign(S(`outpost`),{x:I.x+I.radius,y:I.y});function k(e,a,o){let l=a.x-e.x,h=a.y-e.y,b=l*l+h*h;if(!b)return!1;let R=B(((o.x-e.x)*l+(o.y-e.y)*h)/b,0,1);return Math.hypot(e.x+R*l-o.x,e.y+R*h-o.y)<o.radius-1e-6}let H=e=>Math.hypot(e.x-Q().x,e.y-Q().y);function r(e){if(!e)return`none`;if(Z(e.id))return null;if(H(e)>ge()+1e-6)return`range`;let a=Y.find(o=>k(Q(),e,o));return a?`blocked:`+a.name:null}let m$3=e=>r(e)===null,f=()=>V.filter(e=>!Z(e.id)&&m$3(e)),x=[[`mara`,`Lt. Mara Venn`,`Navigation officer`,`bio`,`pad`,74],[`keon`,`Ens. Keon Pell`,`Engineering liaison`,`bio`,`pad`,81],[`ilyra`,`Dr. Ilyra Moss`,`Medical officer`,`bio`,`pad`,63],[`chen`,`Ari Chen`,`Cargo specialist`,`bio`,`cargo`,77],[`olan`,`Kira Olan`,`Station liaison`,`bio`,`station`,69],[`rhea`,`Rhea Tor`,`Science officer`,`bio`,`ship`,72],[`dalen`,`Dalen Rusk`,`Survey lead · sealed suit`,`bio`,`outpost`,106],[`medkit`,`Field medical kit`,`Mission supply`,`nonbio`,`pad`,18],[`case`,`Medical case 7B`,`Mission cargo · sealed`,`nonbio`,`cargo`,120],[`core`,`Navigation core`,`Mission cargo · secured`,`nonbio`,`cargo`,86],[`supplies`,`Colony supply case`,`Mission cargo · outbound`,`nonbio`,`station`,94],[`probe`,`Survey probe`,`Mission cargo · recovery`,`nonbio`,`ship`,58],[`sample`,`Geological samples`,`Mission cargo · recovery`,`nonbio`,`outpost`,46],[`holt`,`Sgt. Dara Holt`,`Troop`,`bio`,`earth-settlement-4`,104,92],[`brandt`,`Cpl. Ivo Brandt`,`Troop`,`bio`,`earth-settlement-4`,98,18],[`reyes`,`Pvt. Tomas Reyes`,`Troop`,`bio`,`station`,101,64]];X.forEach((e,a)=>{x.push([`delegate-`+a,e+` delegate`,`Diplomatic mission · personnel`,`bio`,`earth-settlement-`+a,80]),x.push([`settlement-cargo-`+a,e+` supply case`,`Mission cargo · surface pickup`,`nonbio`,`earth-settlement-`+a,90])});let t,p={demat:0,mat:0};function N(){t={targets:x.map(([e,a,o,l$1,h,b,R])=>l({id:e,name:a,detail:o,kind:l$1,place:h,mass:b,lock:0},R===void 0?{}:{troop:!0,health:R})),selected:new Set,kind:`bio`,sourceType:`pad`,sourceOther:`station`,destinationType:`cargo`,destinationOther:`station`,scanned:!1,phase:`ready`,progress:0,loaded:0,batch:[],delivered:[],lockedDestination:null,completed:``},p.demat=0,p.mat=0}N();let E=()=>t.sourceType===`other`?t.sourceOther:t.sourceType,L=()=>t.lockedDestination&&w()?t.lockedDestination:t.destinationType===`other`?t.destinationOther:t.destinationType,w=()=>[`dematerializing`,`buffered`,`materializing`].includes(t.phase),u=e=>t.targets.find(a=>a.id===e),T=()=>[...t.selected].map(u),d=()=>t.kind===`nonbio`&&(E()===`cargo`||L()===`cargo`),s=()=>(d()?i.maxCargoMass:i.maxMass)*(ae()?.5:1),y=()=>T().filter(e=>e.lock>=100&&e.place!==`buffer`),O=()=>y().reduce((e,a)=>e+a.mass,0),J=()=>T().find(e=>e.lock<100&&e.mass<=s()-O()),g=()=>T().forEach(e=>e.lock=0),q=()=>t.batch.reduce((e,a)=>e+a.mass,0),ee=()=>t.batch.length?B(t.loaded*q()/s(),0,100):0,Ce=e=>t.phase===e?t.progress:e===`dematerializing`&&[`buffered`,`materializing`].includes(t.phase)?100:0,le=()=>Math.min(i.bus,i.maxPower*i.restrictor/100),de=()=>le()>=i.minPower,ue=()=>!Z(E())||!Z(L()),Gt=()=>E()===`ship`||L()===`ship`,Te=()=>ue()&&(i.shields||Gt()&&i.remoteShields),Ae=()=>[S(E()),S(L())].find(se)||null,_e=()=>m$3(S(E()))&&m$3(S(L())),et=()=>t.phase===`dematerializing`?p.demat:t.phase===`materializing`?p.mat:0;function Me(){let e=et();return Math.min(le(),e>0?i.minPower+(i.maxPower-i.minPower)*e/100:i.minPower)}function ke(){return!et()||!de()||Te()||Ae()||!_e()?0:i.fastest*(.1+.9*B((Me()-i.minPower)/(i.maxPower-i.minPower),0,1))}function ht(){let e=f();for(let a of[`sourceOther`,`destinationOther`]){if(e.some(l=>l.id===t[a]))continue;let o=t[a];t[a]=e[0]?.id||``,!(o===t[a]||w())&&(g(),a===`sourceOther`&&t.sourceType===`other`&&(t.selected.clear(),t.scanned=!1))}}function tt(e){w()||(e(),t.selected.clear(),t.scanned=!1,t.phase=`ready`,t.progress=0,ce())}function bt(e){w()||(e(),g(),ce())}function Wt(e){if(w())return;let a=u(e);a.lock=0,t.selected.has(e)?t.selected.delete(e):t.selected.add(e),t.phase=`ready`,t.progress=0,ce()}function ze(){return de()?Te()?i.shields?`Lower our shields for an external transport.`:`The other ship must lower its shields.`:Ae()?`${Ae().name}'s shield is raised: transporters cannot beam through it.`:_e()?null:`Choose locations within range and clear of planetary obstruction.`:`Not enough power to transport.`}function at(){if(t.phase===`dematerializing`)return ze();if(t.phase===`buffered`||t.phase===`materializing`)return`Patterns are in the buffer. Materialize them first.`;return ze()||(t.selected.size?E()===L()?`Choose a destination different from the source.`:y().length?null:J()?`Wait for a target lock.`:`The selected targets exceed the buffer mass limit.`:`Scan a location and select targets first.`)}function nt(){return t.phase===`materializing`?ze():t.phase!==`buffered`?t.phase===`dematerializing`?`Dematerialization must finish first.`:`Nothing is in the pattern buffer.`:p.demat>0?`Lower the dematerialize lever first.`:ze()}function Kt(e,a){if(e===`demat`){if(a>0&&t.phase===`ready`){let o=at();if(o)return p.demat=0,te(o),ce();t.batch=[...y()],T().filter(l=>!t.batch.includes(l)).forEach(l=>l.lock=0),t.lockedDestination=t.destinationType===`other`?t.destinationOther:t.destinationType,t.phase=`dematerializing`,t.progress=0}p.demat=a}else{if(a>0&&t.phase===`buffered`){let o=nt();if(o)return p.mat=0,te(o),ce();t.phase=`materializing`,t.progress=0}p.mat=a}ce()}function Vt(){if(w())return te(`Clear is not available during a transport cycle.`);g(),Object.assign(t,{selected:new Set,delivered:[],batch:[],progress:0,loaded:0,phase:`ready`,lockedDestination:null,completed:``,scanned:!1,sourceType:`pad`,destinationType:`cargo`}),p.demat=p.mat=0,ce()}function rt(e,a){i.shields=e,i.remoteShields=a,Te()&&(p.demat=p.mat=0),ce()}function Yt(){Ae()&&(p.demat=p.mat=0),w()||g(),He=``,ce()}function vt(e=F){if(ht(),t.phase===`ready`&&de()){let o=J();o&&(o.lock=o.lock+e/i.lockSeconds*100>99.999999?100:o.lock+e/i.lockSeconds*100)}let a=ke();a&&(t.progress=t.progress+e*a>99.999999?100:t.progress+e*a,t.loaded=t.phase===`dematerializing`?t.progress:100-t.progress,!(t.progress<100)&&(t.phase===`dematerializing`?(t.phase=`buffered`,p.demat=0,t.batch.forEach(o=>o.place=`buffer`)):(t.completed=t.batch.map(o=>o.name).join(`, `),t.batch.forEach(o=>{o.place=t.lockedDestination,t.selected.delete(o.id)}),t.delivered=[...new Set([...t.delivered,...t.batch])],t.batch=[],p.demat=p.mat=0,t.phase=t.selected.size?`ready`:`complete`,t.loaded=0,t.progress=0,t.phase===`complete`&&(t.lockedDestination=null))))}function yt(e,a){let o=C(n(e),{min:0,max:100,step:1,keyStep:5,value:0,format:l=>Math.round(l)+` percent power`,onInput:l=>Kt(a,l)});return o.setTicks([0,25,50,75,100].map(l=>({value:l,label:l+`%`}))),n(e).addEventListener(`pointerdown`,()=>{let l=a===`demat`?at():nt();n(e).getAttribute(`aria-disabled`)===`true`&&l&&te(l)}),o}let Be={demat:yt(`dematSlider`,`demat`),mat:yt(`matSlider`,`mat`)},M=(e,a,o)=>{let l=c.createElementNS(re,e);for(let[h,b]of Object.entries(a))l.setAttribute(h,b);return o?.append(l),l},xt={};function wt(e,a,o,l,h){let b=ne=>[e+o*Math.cos(ne*Math.PI/180),a+o*Math.sin(ne*Math.PI/180)],[R,me]=b(l),[A,U]=b(h);return`M${R.toFixed(1)} ${me.toFixed(1)} A${o} ${o} 0 ${h-l>180?1:0} 1 ${A.toFixed(1)} ${U.toFixed(1)}`}[[`buffer`,`BUFFER OCCUPANCY`],[`speed`,`TRANSFER SPEED`],[`power`,`POWER IN USE`],[`mass`,`PATTERN MASS`]].forEach(([e,a],o)=>{let l=125+o*250,h=104,b=M(`g`,{id:e+`Gauge`,role:`meter`,"aria-label":a},n(`gauges`));M(`path`,{d:wt(l,h,70,150,390),class:`g-track`},b);let R=M(`path`,{d:wt(l,h,70,150,390),class:`g-fill`,pathLength:100,"stroke-dasharray":`0 100`},b),me=M(`text`,{x:l,y:112,class:`g-value`,"text-anchor":`middle`},b),A=M(`text`,{x:l,y:134,class:`g-unit`,"text-anchor":`middle`},b);M(`text`,{x:l,y:180,class:`g-label`,"text-anchor":`middle`},b).textContent=a,xt[e]={group:b,fill:R,value:me,unit:A}});function qe(e,a,o,l,h){let b=xt[e];b.fill.setAttribute(`stroke-dasharray`,`${(B(a,0,1)*100).toFixed(2)} 100`),b.fill.style.stroke=h,b.value.textContent=o,b.unit.textContent=l,b.group.setAttribute(`aria-valuenow`,o),b.group.setAttribute(`aria-valuetext`,o+` `+l)}let it=`#4fd6ff`,Xt=`#ffb648`,kt=`#ff4f4f`,Zt=`#4fe08d`;for(let e=318;e<578;e+=26)M(`line`,{x1:398,y1:e,x2:602,y2:e},n(`bufferGrid`));for(let e=424;e<602;e+=26)M(`line`,{x1:e,y1:282,x2:e,y2:578},n(`bufferGrid`));let Qt=Array.from({length:26},(e,a)=>({node:M(`circle`,{r:2+a%3,class:`s-spark`},n(`bufferSparks`)),x:410+a*53%180,phase:a*37%100}));function St(e,a){if(e.dataset.kind!==a)if(e.dataset.kind=a,e.replaceChildren(),M(`ellipse`,{rx:92,ry:30,cy:34,class:`p-glow`},e),a===`pad`){M(`ellipse`,{rx:84,ry:28,cy:34,class:`p-base`},e),M(`ellipse`,{rx:84,ry:28,cy:24,class:`p-top`},e);for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/6;M(`ellipse`,{cx:Math.cos(l)*50,cy:24+Math.sin(l)*16,rx:15,ry:5,class:`p-emitter`},e)}M(`ellipse`,{cy:24,rx:15,ry:5,class:`p-emitter`},e)}else if(a===`cargo`){M(`path`,{d:`M-84 34 L0 6 L84 34 L0 62 Z`,class:`p-base`},e);for(let[o,l,h]of[[-38,-26,46],[8,-36,40],[-14,-70,38]])M(`rect`,{x:o,y:l,width:h,height:h*.8,rx:3,class:`p-crate`},e),M(`path`,{d:`M${o} ${l+h*.4} H${o+h}`,class:`p-line`},e)}else a===`settlement`||a===`outpost`?(M(`path`,{d:`M-96 60 Q0 -10 96 60 Z`,class:a===`outpost`?`p-moon`:`p-planet`},e),M(`circle`,{cx:0,cy:25,r:7,class:`p-site`},e),M(`path`,{d:`M0 18 V-24 M-6 -18 H6`,class:`p-line`},e)):a===`ship`?(M(`path`,{d:`M-80 30 L40 10 Q86 22 40 40 Z`,class:`p-hull`},e),M(`path`,{d:`M-62 12 L-30 -6 H10 L-14 16`,class:`p-hull`},e)):(M(`circle`,{r:30,cy:22,class:`p-hull`},e),M(`ellipse`,{rx:86,ry:16,cy:22,class:`p-ring`},e),M(`path`,{d:`M0 -8 V-34`,class:`p-line`},e))}let $e=5,Et=610,Ct=50;function Tt(e,a){return Array.from({length:$e},(o,l)=>{let h=Et+l*Ct,b=M(`g`,{class:`m-row`},e),R=M(`text`,{x:a-100,y:h,class:`m-name`},b),me=M(`text`,{x:a-100,y:h+18,class:`m-state`},b);M(`rect`,{x:a-100,y:h+25,width:200,height:4,rx:2,class:`m-track`},b);return{row:b,name:R,state:me,bar:M(`rect`,{x:a-100,y:h+25,width:0,height:4,rx:2,class:`m-bar`},b)}})}let Jt=Tt(n(`manifest`),150),_t=Tt(n(`deliveredList`),850),At=(e,a)=>M(`text`,{x:a,y:856,class:`s-caption`,"text-anchor":`middle`},e),ea=At(n(`manifest`),150),ta=At(n(`deliveredList`),850),Fe=(e,a)=>e.length>a?e.slice(0,a-1)+`…`:e;function Mt(e,a,o,l){e.forEach((h,b)=>{let R=o[b];if(h.row.style.display=R?``:`none`,!R)return;let{state:me,lock:A,level:U}=l(R);h.name.textContent=Fe(R.name,24),h.state.textContent=Fe(me,26),h.state.dataset.level=U||``,h.bar.setAttribute(`width`,(B(A,0,100)*2).toFixed(1)),h.bar.dataset.level=U||``}),a.textContent=o.length>$e?`+${o.length-$e} MORE`:``}let je={demat:0,mat:0},Lt=Ht.now();function Ot(e){let a=Math.min(.1,(e-Lt)/1e3);Lt=e;let o=ke()/i.fastest,l=t.phase===`dematerializing`?o:0,h=t.phase===`materializing`?o:0;je.demat-=l*160*a,je.mat-=h*160*a,n(`dematStream`).style.strokeDashoffset=je.demat,n(`matStream`).style.strokeDashoffset=je.mat;let b=.75+.25*Math.sin(e/90);n(`sourceBeam`).setAttribute(`opacity`,l?(.35+l*.5)*b:0),n(`destinationBeam`).setAttribute(`opacity`,h?(.35+h*.5)*b:0);let R=ee()/100,me=578-R*296,A=l||h;for(let U of Qt){let ne=R>.02&&de();if(U.node.style.display=ne?``:`none`,!ne)continue;let G=(e/1e3*(A?.35:.08)+U.phase/100)%1;U.node.setAttribute(`cx`,(U.x+Math.sin(e/700+U.phase)*8).toFixed(1)),U.node.setAttribute(`cy`,(578-G*(578-me)).toFixed(1)),U.node.setAttribute(`opacity`,(.3+.7*Math.sin(G*Math.PI)).toFixed(2))}pt(Ot)}let fe=e=>e.toFixed(1)+` PU`,be=e=>Math.round(e).toLocaleString()+` km`,ve=e=>Math.floor(e)+`%`,Ue=e=>e?Z(e.id)?e.where.toUpperCase():`${e.where.toUpperCase()} \xB7 ${be(H(e)).toUpperCase()}`:`NO REACHABLE LOCATION`;function aa(){if(!de())return[`NO POWER`,`bad`];if((Te()||Ae())&&(w()||t.selected.size))return[`BLOCKED`,`warn`];switch(t.phase){case`dematerializing`:return p.demat?[`DEMATERIALIZING`,``]:[`PAUSED`,`warn`];case`buffered`:return[`BUFFER HOLD`,``];case`materializing`:return p.mat?[`MATERIALIZING`,``]:[`PAUSED`,`warn`];case`complete`:return[`COMPLETE`,`good`];default:return J()?[`LOCKING`,``]:y().length?[`LOCKED`,`good`]:[`STANDBY`,`off`]}}function Rt(e){return t.batch.includes(e)?{state:{dematerializing:`DEMATERIALIZING`,buffered:`IN BUFFER`,materializing:`MATERIALIZING`}[t.phase]||`LOCKED`,lock:100,level:`good`}:e.lock>=100?{state:`LOCKED`,lock:100,level:`good`}:e.mass>s()?{state:`EXCEEDS LIMIT`,lock:0,level:`bad`}:w()||e.mass>s()-O()?{state:`BUFFER FULL`,lock:e.lock,level:`warn`}:e===J()?{state:de()?`LOCK `+Math.floor(e.lock)+`%`:`NO POWER`,lock:e.lock,level:``}:{state:`WAITING`,lock:e.lock,level:`off`}}function na(){let e=S(L());if(!de())return[`INSUFFICIENT POWER \xB7 At least ${fe(i.minPower)} required; ${fe(le())} available. Buffered patterns are held.`,`bad`];if(!_e())return[`Select reachable locations within range and clear of planetary obstruction.`,`warn`];if(Te())return[`TRANSPORT BLOCKED · `+(i.shields?`Lower our shields for external transport.`:`The other ship must lower its shields.`)+(t.batch.length?` Current patterns are held.`:``),`warn`];let a=Ae();if(a)return w()?[`TRANSPORT BLOCKED \xB7 ${a.name}'s shield is raised: transporters cannot beam through it. Current patterns are held.`,`warn`]:[`${a.name}'s shield is raised: transporters cannot beam through it. Bring it down first.`,`bad`];switch(t.phase){case`dematerializing`:return p.demat?[`Loading patterns into the buffer. More power increases transfer speed.`,``]:[`Dematerialization paused. Raise the dematerialize lever to continue.`,`warn`];case`buffered`:return[`Patterns secured. Raise the materialize lever to deliver them to `+(e?.name||`the destination`)+`.`,``];case`materializing`:return p.mat?[`Materializing at the destination. More power increases transfer speed.`,``]:[`Materialization paused. Raise the materialize lever to continue.`,`warn`];case`complete`:return[t.completed+` delivered to `+(S(t.delivered.at(-1)?.place)?.name||`the destination`)+`.`,`good`]}return t.selected.size?E()===L()?[`Choose a destination different from the source.`,`warn`]:t.kind===`bio`&&e&&!e.breathable?[`${e.name} is not breathable. Terran personnel need sealed environmental protection.`,`warn`]:y().length?[J()?`Raise the dematerialize lever to transport locked targets, or wait for more locks.`:`Raise the dematerialize lever to transport the locked targets. Others wait for buffer space.`,``]:J()?[`Acquiring targets in order \xB7 ${K(i.lockSeconds)} seconds per target.`,``]:[`The selected targets exceed the buffer mass limit.`,`warn`]:[t.scanned?`Select targets to add them to the transport.`:`Scan a location, then select targets to transport.`,`off`]}let He=``;function ra(){let e=t.scanned?t.targets.filter(o=>o.kind===t.kind&&o.place===E()):[],a=[t.scanned,w(),...e.map(o=>o.id+(t.selected.has(o.id)?`+`:``)+(o.troop?`T`+Math.round(o.health):``))].join(`|`);a!==He&&(He=a,n(`targetList`).replaceChildren(...e.map(o=>{let l=Object.assign(c.createElement(`button`),{type:`button`,className:`target-item`,disabled:w()});return l.dataset.target=o.id,l.setAttribute(`role`,`listitem`),l.setAttribute(`aria-pressed`,String(t.selected.has(o.id))),l.innerHTML=`<i class="tk ${o.kind}" aria-hidden="true"></i><span><b></b><small></small></span><em class="tstate"></em><span class="tbar"><i></i></span>`,l.querySelector(`b`).textContent=o.name,l.querySelector(`small`).textContent=`${o.detail} \xB7 ${o.mass} kg`,o.troop&&ia(l,o),l.onclick=()=>Wt(o.id),l})));for(let o of n(`targetList`).children){let l=u(o.dataset.target),h=t.selected.has(l.id),b=h?Rt(l):null,R=o.querySelector(`.tstate`);R.textContent=b?b.state:``,R.dataset.level=b?.level||``,o.querySelector(`.tbar`).hidden=!h,o.querySelector(`.tbar i`).style.width=(b?b.lock:0)+`%`}n(`scanCount`).textContent=t.scanned?String(e.length):`—`,n(`scanNote`).hidden=!!e.length,n(`scanNote`).textContent=t.scanned?`No matching targets at this location.`:`Scan the selected location to acquire targets.`}function ia(e,a){let o=a.health<25;e.classList.add(`troop`),e.classList.toggle(`out-of-action`,o),e.dataset.testid=`troop-target`,e.querySelector(`b`).prepend(Object.assign(c.createElement(`i`),{className:`troop-tag`,textContent:`TROOP`}),` `),e.querySelector(`small`).textContent=`HEALTH ${Math.round(a.health)}%${o?` · OUT OF ACTION`:``} \xB7 ${a.mass} kg`}function Nt(e,a,o){let l=f(),h=l.map(b=>b.id+(se(b)?`S`:``)).join(`|`)+`#`+a+`#`+w();e.dataset.key!==h&&(e.dataset.key=h,e.replaceChildren(...l.length?l.map(b=>{let R=Object.assign(c.createElement(`button`),{type:`button`,className:`place`,disabled:w()});return R.setAttribute(`role`,`listitem`),R.setAttribute(`aria-pressed`,String(b.id===a)),R.dataset.place=b.id,R.innerHTML=`<b></b><small></small>`,R.querySelector(`b`).textContent=b.name,R.querySelector(`small`).textContent=Ue(b),se(b)&&(R.classList.add(`shielded`),R.querySelector(`small`).append(` · `,Object.assign(c.createElement(`em`),{className:`shield-tag`,textContent:`SHIELDED`}))),R.onclick=()=>o(b.id),R}):[Object.assign(c.createElement(`p`),{className:`mnote`,textContent:`No locations in range and line of sight.`})]))}function ce(){ht();let e=!de(),a=w(),o=S(E()),l$2=S(L());c.body.classList.toggle(`unavailable`,e),c.querySelectorAll(`.offline-screen`).forEach(G=>G.hidden=!e),n(`sourceControls`).hidden=e,n(`sourceControls`).inert=e,c.querySelector(`.slider-pair`).hidden=e,n(`stations`).style.display=e?`none`:``,n(`offline`).toggleAttribute(`hidden`,!e),n(`offlineNote`).textContent=`${fe(le())} AVAILABLE \xB7 ${fe(i.minPower)} REQUIRED`;let[h,b]=aa();n(`state`).textContent=h,n(`stateBox`).dataset.level=b,n(`shieldState`).textContent=i.shields?`SHIELDS UP`:`SHIELDS DOWN`,n(`shieldBox`).dataset.level=Te()&&i.shields?`bad`:i.shields?`warn`:``,n(`caption`).textContent=`COMPACT TRANSPORTER \xB7 MARK ${j[i.mark]} \xB7 RANGE ${ge().toLocaleString()} KM${ie()?` (HALVED)`:``} \xB7 POWER IN PU`,oa(),da.paint(t.kind),ca.paint(t.sourceType),c.querySelectorAll(`#sourceControls .seg button`).forEach(G=>G.disabled=a),n(`sourceOther`).hidden=t.sourceType!==`other`,n(`sourceOther`).disabled=a,n(`sourceOtherName`).textContent=t.sourceOther?`${S(t.sourceOther).name} \xB7 ${be(H(S(t.sourceOther)))}`:`No locations in range`,n(`scan`).disabled=a||!o,n(`scan`).textContent=t.scanned?`RESCAN LOCATION`:`SCAN LOCATION`,n(`targetNote`).textContent=a?`LOCKED · CYCLE ACTIVE`:`01 · ACQUIRE`,ra(),Be.demat.set(p.demat),Be.mat.set(p.mat),Be.demat.setDisabled(!!at()),Be.mat.setDisabled(!!nt()),n(`dematValue`).textContent=Math.round(p.demat)+`%`,n(`matValue`).textContent=Math.round(p.mat)+`%`,n(`transferNote`).textContent={dematerializing:`STAGE 1 · LOAD`,buffered:`STAGE 2 · READY`,materializing:`STAGE 2 · DELIVER`}[t.phase]||``,n(`minimumReading`).textContent=fe(i.minPower),n(`powerUsed`).textContent=fe(Me()),n(`powerAvailable`).textContent=fe(le()),n(`powerAvailable`).className=e?`bad`:le()<i.maxPower?`warn`:``,n(`speedReading`).textContent=ve(ke()/i.fastest*100);let R=ke()/i.fastest,me=t.batch.length?q()*t.loaded/100:O();qe(`buffer`,ee()/100,ve(ee()),t.batch.length?`${t.batch.length} PATTERN${t.batch.length===1?``:`S`}`:`EMPTY`,it),qe(`speed`,R,ve(R*100),et()?`OF FULL SPEED`:`IDLE`,R?it:`#5c7b97`),qe(`power`,Me()/i.maxPower,Me().toFixed(1),`PU OF ${i.maxPower.toFixed(1)}`,e?kt:le()<i.maxPower?Xt:it),qe(`mass`,me/s(),Math.round(me).toString(),`KG OF ${s()} \xB7 ${d()?`CARGO`:`PAD`}${ae()?` · HALVED`:``}`,me>s()?kt:Zt),St(c.querySelector(`#sourceNode .pad-art`),o?.kind||`none`),St(c.querySelector(`#destinationNode .pad-art`),l$2?.kind||`none`),n(`sourceName`).textContent=Fe(o?.name||`No source`,22),n(`sourceWhere`).textContent=Ue(o),n(`destinationName`).textContent=Fe(l$2?.name||`No destination`,22),n(`destinationWhere`).textContent=Ue(l$2),n(`destinationNode`).dataset.problem=String(!!l$2&&!m$3(l$2)),n(`destinationAir`).textContent=l$2?`${l$2.breathable?`BREATHABLE`:`NOT BREATHABLE`} \xB7 ${l$2.kelvin} K`:``,n(`destinationAir`).dataset.level=l$2&&!l$2.breathable?`warn`:``;for(let[G,oe]of[[`sourceShield`,o],[`destinationShield`,l$2]]){let ye=n(G),he=se(oe);ye.toggleAttribute(`hidden`,oe?.id!==`ship`&&!he),ye.textContent=he?`SHIELDED \xB7 ${Math.round(he.strength/Math.max(1e-9,he.maxStrength)*100)}%`:i.remoteShields?`SHIELDS UP`:`SHIELDS DOWN`,ye.dataset.level=he||i.remoteShields?`bad`:``}n(`dematReading`).textContent=ve(Ce(`dematerializing`))+` COMPLETE`,n(`matReading`).textContent=ve(Ce(`materializing`))+` COMPLETE`,n(`stageReading`).textContent=t.phase===`materializing`?`MAT `+ve(t.progress):w()?`DEMAT `+ve(Ce(`dematerializing`)):`—`,n(`dematPipe`).dataset.active=String(t.phase===`dematerializing`&&ke()>0),n(`matPipe`).dataset.active=String(t.phase===`materializing`&&ke()>0),n(`bufferFill`).setAttribute(`y`,(578-ee()/100*296).toFixed(1)),n(`bufferFill`).setAttribute(`height`,(ee()/100*296).toFixed(1)),n(`bufferPercent`).textContent=ve(ee()),n(`bufferCount`).textContent=t.loaded>0?`${t.batch.length} PATTERN${t.batch.length===1?``:`S`}`:`EMPTY`,n(`bufferState`).textContent={dematerializing:`ACQUIRING PATTERNS`,buffered:`PATTERNS HELD`,materializing:`DELIVERING PATTERNS`}[t.phase]||`AWAITING PATTERNS`,n(`routeLine`).textContent=t.selected.size||a?`${(o?.name||`No source`).toUpperCase()} \u2192 ${(l$2?.name||`No destination`).toUpperCase()}`:`NO TARGETS SELECTED`;let A=T().filter(G=>G.place!==`buffer`).map(G=>G.troop?m(l({},G),{name:`TROOP · `+G.name}):G);n(`manifestCount`).textContent=A.length,Mt(Jt,ea,A,G=>Rt(u(G.id))),n(`deliveredCount`).textContent=t.delivered.length,Mt(_t,ta,t.delivered,G=>({state:`AT `+(S(G.place)?.name.toUpperCase()||``),lock:100,level:`good`}));let[U,ne]=na();n(`advisory`).textContent=U,n(`advisory`).dataset.level=ne,n(`clearTransport`).disabled=a||e,n(`destinationBtn`).disabled=e,n(`rangeBtn`).disabled=e,zt()}let Dt=null;function oa(){let e=pe.critical(`transporter`),a=e.length?`Transporter: ${e.map(pe.text).join(`; `)}`:``;if(a===Dt)return;Dt=a;let o=n(`criticalBanner`);o.replaceChildren(),o.hidden=!a,a&&o.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${a}`)}function sa(){let e=w(),a=S(L());ma.paint(t.destinationType),c.querySelectorAll(`#destinationDialog .seg button`).forEach(h=>h.disabled=e),n(`destinationLock`).textContent=e?`LOCKED DURING TRANSPORT`:``,n(`destinationList`).hidden=t.destinationType!==`other`,Nt(n(`destinationList`),t.destinationOther,h=>bt(()=>t.destinationOther=h)),n(`dlgDestinationName`).textContent=a?.name||`No reachable destination`,n(`dlgDestinationWhere`).textContent=a?Ue(a)+(Z(a.id)?``:` · CLEAR LINE OF SIGHT`):`MOVE WITHIN RANGE WITH A CLEAR PATH`,n(`breathability`).classList.toggle(`unsafe`,!!a&&!a.breathable),n(`breathability`).querySelector(`b`).textContent=a?a.breathable?`BREATHABLE`:`NOT BREATHABLE`:`UNKNOWN`;let o=a?[...a.gases,[`Temperature`,`${a.kelvin} K / ${(a.kelvin-273.15).toFixed(0)} \xB0C`]]:[],l=o.flat().join(`|`);n(`atmosphere`).dataset.key!==l&&(n(`atmosphere`).dataset.key=l,n(`atmosphere`).replaceChildren(...o.map(([h,b])=>{let R=c.createElement(`div`);return R.append(Object.assign(c.createElement(`dt`),{textContent:h.toUpperCase()}),Object.assign(c.createElement(`dd`),{textContent:b})),R}))),n(`environmentNote`).textContent=a?a.breathable?`Atmosphere suitable for unprotected Terran personnel.`:`Terran personnel require sealed environmental protection.`:``}let Oe=null;function It(e){Oe=Oe===e?null:e,Pt()}function Pt(){let e=ge(),a=n(`rangeMap`),o=Q(),l=440/(e*1.12),h=A=>[+((A.x-o.x)*l).toFixed(1),+(-(A.y-o.y)*l).toFixed(1)],b=[e,i.bearing,i.altitude,E(),L(),Oe,V.filter(se).map(A=>A.id).join(`,`)].join(`|`);if(n(`rangeNote`).textContent=`RANGE ${e.toLocaleString()} KM${ie()?` · HALVED`:``} \xB7 ALTITUDE ${i.altitude.toLocaleString()} KM`,a.dataset.key===b)return;a.dataset.key=b,a.replaceChildren(),M(`rect`,{x:-500,y:-500,width:1e3,height:1e3,class:`r-bg`},a);for(let A of Y){let[U,ne]=h(A);M(`circle`,{cx:U,cy:ne,r:A.radius*l,class:A===D?`r-earth`:`r-moon`},a),M(`text`,{x:U,y:ne+(A===D?0:A.radius*l+22),class:`r-body`,"text-anchor":`middle`},a).textContent=A===D?`EARTH`:`SURVEY MOON`}M(`circle`,{cx:0,cy:0,r:e*l,class:`r-range`},a),M(`text`,{x:0,y:e*l+26,class:`r-body`,"text-anchor":`middle`},a).textContent=be(e).toUpperCase();let R=[],me=null;for(let A of V.filter(U=>!Z(U.id))){let U=r(A),[ne,G]=h(A),oe=A.id===E()?`source`:A.id===L()?`destination`:``,ye=(U?`blocked`:`clear`)+(oe?` `+oe:``);M(`line`,{x1:0,y1:0,x2:ne,y2:G,class:`r-path `+ye},a),M(`circle`,{cx:ne,cy:G,r:oe?9:6,class:`r-place `+ye,"data-place":A.id},a).append(Object.assign(c.createElementNS(re,`title`),{textContent:A.name})),A.id===Oe&&(me={place:A,problem:U,x:ne,y:G}),R.push({place:A,problem:U,role:oe})}if(M(`path`,{d:`M0 -14 L10 10 L0 5 L-10 10 Z`,class:`r-ship`},a),me){let{place:A,problem:U,x:ne,y:G}=me,oe=470,ye=Math.max(Math.abs(ne),Math.abs(G))>oe,[he,Se]=ye?[ne*oe/Math.max(Math.abs(ne),Math.abs(G)),G*oe/Math.max(Math.abs(ne),Math.abs(G))]:[ne,G],Ee=M(`g`,{class:`r-pick`+(U?` blocked`:``),id:`rangePick`},a);if(M(`line`,{x1:0,y1:0,x2:he,y2:Se,class:`r-pick-path`},Ee),ye){let ba=Math.atan2(Se,he)*180/Math.PI;M(`path`,{d:`M12 0 L-10 -10 L-5 0 L-10 10 Z`,transform:`translate(${he} ${Se}) rotate(${ba.toFixed(1)})`,class:`r-pick-arrow`},Ee)}else M(`circle`,{cx:he,cy:Se,r:16,class:`r-pick-ring`},Ee),M(`circle`,{cx:he,cy:Se,r:16,class:`r-pick-pulse`},Ee),M(`circle`,{cx:he,cy:Se,r:7,class:`r-pick-dot`},Ee);let st=Math.max(A.name.length*12.5,130)/2,lt=B(he,-480+st,480-st),Ke=Se-50,ga=Math.abs(lt)<st+16&&Ke-22<18&&Ke+26>-18,jt=Ke-22<-480||ga?Se+44:Ke,ha=M(`text`,{x:lt,y:jt,class:`r-pick-label`,"text-anchor":`middle`},Ee);ha.textContent=A.name,M(`text`,{x:lt,y:jt+21,class:`r-pick-detail`,"text-anchor":`middle`},Ee).textContent=be(H(A)).toUpperCase()+(ye?` · OFF MAP`:``)}n(`rangeList`).replaceChildren(...R.sort((A,U)=>!!A.problem-!!U.problem||H(A.place)-H(U.place)).map(({place:A,problem:U,role:ne})=>{let G=!!se(A),oe=Object.assign(c.createElement(`button`),{type:`button`,className:`range-row`+(U?` blocked`:``)+(G?` shielded`:``)});return oe.dataset.place=A.id,oe.setAttribute(`aria-pressed`,String(A.id===Oe)),oe.innerHTML=`<b></b><small></small><em></em>`,oe.querySelector(`b`).textContent=A.name+(ne?` \xB7 ${ne.toUpperCase()}`:``),oe.querySelector(`small`).textContent=be(H(A)),oe.querySelector(`em`).textContent=(U?U===`range`?`OUT OF RANGE`:`BEHIND `+U.slice(8).toUpperCase():`IN RANGE`)+(G?` · SHIELDED`:``),oe.onclick=()=>It(A.id),oe}))}n(`rangeMap`).addEventListener(`click`,e=>{let a=e.target.closest(`[data-place]`);a&&It(a.dataset.place)});function la(){let e=S(E()),a=S(L()),o=[[`Module`,`Compact Transporter Mark ${j[i.mark]}`],[`Range`,be(ge())+(ie()?` (halved from ${be(i.range)})`:``)],[`Pad mass limit`,i.maxMass*(ae()?.5:1)+` kg`+(ae()?` (buffer halved)`:``)],[`Cargo mass limit`,i.maxCargoMass*(ae()?.5:1)+` kg`+(ae()?` (buffer halved)`:``)],[`Critical damage`,pe.critical(`transporter`).map(pe.text).join(`; `)||`None`],[`Active limit`,`${s()} kg \xB7 ${d()?`cargo`:`pad`}`],[`Locked mass`,O()+` kg`],[`Target lock time`,K(i.lockSeconds)+` s per target`],[`Minimum / idle power`,fe(i.minPower)],[`Power in use`,fe(Me())],[`Available power`,fe(le())],[`Max variable power`,fe(i.maxPower)],[`Bus supply · restrictor`,`${fe(i.bus)} \xB7 ${i.restrictor}%`],[`Stage rate`,`${K(i.fastest/10)}\u2013${K(i.fastest)}% per s`],[`Transfer speed`,`${K(+ke().toFixed(2))}% per s`],[`Stage progress`,ve(t.progress)],[`Buffer occupancy`,`${ve(ee())} \xB7 ${Math.round(q()*t.loaded/100)} of ${s()} kg`],[`Our shields`,i.shields?`Up`:`Down`],[`TNS Resolute shields`,i.remoteShields?`Up`:`Down`],[`Shielded places`,V.filter(se).map(l=>`${l.name} ${pe.placeShieldText(se(l))}`).join(` · `)||`None`],[`Ship bearing · altitude`,`${K(i.bearing)}\xB0 \xB7 ${be(i.altitude)}`],[`Route`,`${e?.name||`No source`} \u2192 ${a?.name||`No destination`}`]];n(`diagnostics`).replaceChildren(...o.map(([l,h])=>{let b=c.createElement(`div`);return b.append(Object.assign(c.createElement(`dt`),{textContent:l.toUpperCase()}),Object.assign(c.createElement(`dd`),{textContent:h})),b}))}function zt(){n(`destinationDialog`).open&&sa(),n(`sourceDialog`).open&&Nt(n(`sourceList`),t.sourceOther,e=>{tt(()=>t.sourceOther=e),n(`sourceDialog`).close()}),n(`rangeDialog`).open&&Pt(),n(`diagnosticsDialog`).open&&la(),n(`menuDialog`).open&&Bt()}for(let e of[`destinationDialog`,`sourceDialog`,`rangeDialog`,`diagnosticsDialog`])n(e).addEventListener(`opened`,()=>{n(e).querySelectorAll(`[data-key]`).forEach(a=>delete a.dataset.key),e===`rangeDialog`&&delete n(`rangeMap`).dataset.key,zt()});function Ge(e,a,o){let l=[...c.querySelectorAll(`${e} [${a}]`)];return l.forEach(h=>h.onclick=()=>o(h.getAttribute(a))),{paint:h=>l.forEach(b=>{let R=b.getAttribute(a)===String(h);b.classList.toggle(`active`,R),b.setAttribute(`aria-pressed`,String(R))})}}let da=Ge(`#sourceControls`,`data-kind`,e=>tt(()=>t.kind=e)),ca=Ge(`#sourceControls`,`data-source`,e=>tt(()=>t.sourceType=e)),ma=Ge(`#destinationDialog`,`data-destination`,e=>bt(()=>t.destinationType=e)),pa=Ge(`#demoControls`,`data-mark`,e=>{w()||(i.mark=+e,[i.range,i.maxMass,i.maxCargoMass]=$[e],Object.assign(Re.values,{range:i.range,maxMass:i.maxMass,maxCargoMass:i.maxCargoMass}),Re.paint(),g(),ce())}),We=e=>e>0?null:`Enter a value above zero.`,Re=_(n(`menuDialog`),{range:{title:`TRANSPORTER RANGE`,unit:`km`,value:i.range,decimals:0,format:be,validate:e=>e<1e4||e>15e3?`Range must be 10,000 to 15,000 km.`:null},lockSeconds:{title:`TARGET LOCK TIME`,unit:`s`,value:i.lockSeconds,decimals:1,format:e=>K(e)+` s`,validate:e=>e<.1?`Enter at least 0.1 seconds.`:null},maxMass:{title:`PAD MAX MASS`,unit:`kg`,value:i.maxMass,decimals:0,format:e=>e+` kg`,validate:We},maxCargoMass:{title:`CARGO MAX MASS`,unit:`kg`,value:i.maxCargoMass,decimals:0,format:e=>e+` kg`,validate:We},minPower:{title:`MINIMUM / IDLE POWER`,unit:`PU`,value:i.minPower,decimals:1,format:fe,validate:e=>e<=0||e>=i.maxPower?`Idle must be above zero and below the maximum.`:null},maxPower:{title:`MAX VARIABLE POWER`,unit:`PU`,value:i.maxPower,decimals:1,format:fe,validate:e=>e<=i.minPower?`The maximum must be above idle power.`:null},bus:{title:`BUS SUPPLY`,unit:`PU`,value:i.bus,decimals:1,format:fe,validate:e=>e<0?`Supply cannot be negative.`:null},restrictor:{title:`RESTRICTOR`,unit:`%`,value:i.restrictor,decimals:0,format:e=>e+`%`,validate:e=>e<0||e>100?`Enter 0 to 100%.`:null},fastest:{title:`FASTEST STAGE RATE`,unit:`% / s`,value:i.fastest,decimals:2,format:e=>K(e)+`% / s`,validate:We},slowest:{title:`LOWEST STAGE RATE`,unit:`% / s`,value:i.fastest/10,decimals:3,format:e=>K(e)+`% / s`,validate:We},bearing:{title:`BEARING AROUND EARTH`,unit:`°`,value:i.bearing,decimals:2,format:e=>K(e)+`°`,validate:e=>e<0||e>=360?`Enter 0 to 359.99°.`:null},altitude:{title:`ALTITUDE`,unit:`km`,value:i.altitude,decimals:0,format:be,validate:e=>e<1?`Enter at least 1 km.`:null}},{onChange(e,a){e===`slowest`?i.fastest=a*10:i[e]=a,Re.values.fastest=i.fastest,Re.values.slowest=i.fastest/10,[`range`,`maxMass`,`maxCargoMass`,`bearing`,`altitude`].includes(e)&&g(),Re.paint(),ce()}}),ua=[`range`,`maxMass`,`maxCargoMass`,`bearing`,`altitude`];function Bt(){let e=w();pa.paint(i.mark),c.querySelectorAll(`#demoControls [data-mark]`).forEach(a=>a.disabled=e);for(let a of ua){let o=c.querySelector(`#demoControls [data-field="${a}"]`);o.classList.toggle(`disabled`,e),o.querySelector(`[data-edit]`).disabled=e}n(`lockedNote`).classList.toggle(`mstatus`,e),n(`ourShields`).checked=i.shields,n(`remoteShields`).checked=i.remoteShields}function ot(e){n(`menuMain`).hidden=e!==`main`,n(`demoControls`).hidden=e!==`demo`,n(`menuBack`).hidden=e===`main`,n(`menuTitle`).textContent=e===`main`?`MENU`:`DEMO CONTROLS`}n(`menuBtn`).onclick=()=>{ot(`main`),xe.openDialog(`menuDialog`)},n(`openDemoControls`).onclick=()=>{ot(`demo`),Bt()},n(`menuBack`).onclick=()=>ot(`main`),n(`ourShields`).onchange=()=>rt(n(`ourShields`).checked,i.remoteShields),n(`remoteShields`).onchange=()=>rt(i.shields,n(`remoteShields`).checked),n(`resetDemo`).onclick=()=>{N(),He=``,n(`menuDialog`).close(),te(`Demo reset. Every person and item is back at its starting location.`),ce()},xe.wireDialogs(),n(`scan`).onclick=()=>{t.scanned=!0,ce()},n(`clearTransport`).onclick=Vt;let qt=()=>xe.openDialog(`destinationDialog`);n(`destinationNode`).addEventListener(`click`,qt),n(`destinationNode`).addEventListener(`keydown`,e=>(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),qt())),pe.page([`transporter`]),pe.onChange(Yt),ce();let $t=Ve(Ft,F*1e3);function Ft(){vt(),ce()}return pt(Ot),xe.startClock(),xe.guardTouch(),{state:()=>m(l({occupancy:ee()},t),{selected:[...t.selected],batch:t.batch.map(e=>e.id),delivered:t.delivered.map(e=>e.id),targets:t.targets.map(e=>l({},e)),levers:l({},p),settings:l({},i),source:E(),destination:L(),power:Me(),speed:ke(),limit:s(),reachable:f().map(e=>e.id)}),step:e=>{for(let a=0;a<e-1e-9;a+=F)vt(F);ce()},pause:e=>{Ut($t),e||($t=Ve(Ft,F*1e3))},configure:e=>{Object.assign(i,e),(`shields`in e||`remoteShields`in e)&&rt(i.shields,i.remoteShields),ce()}}})();P.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Je=(function(){"use strict";let n=`xmps-demo-habitability`;function B(){try{let $=JSON.parse(Ie.getItem(n)||`null`);return $&&typeof $.habitable==`boolean`?$:{habitable:!0}}catch{return{habitable:!0}}}function te($,i=``){let z=B();if(!(z.habitable===$&&($||z.cause===i))){try{Ie.setItem(n,JSON.stringify({habitable:$,cause:i,at:ut.now()}))}catch{}F()}}let C=null,_=null;function K(){let $=c.createElement(`style`);$.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append($),C=c.createElement(`div`),C.className=`non-habitable`,C.id=`nonHabitable`,C.setAttribute(`role`,`alertdialog`),C.setAttribute(`aria-modal`,`true`),C.setAttribute(`aria-labelledby`,`nonHabitableTitle`),C.hidden=!0,C.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(C)}function F(){if(!C)return;let $=B();if(C.hidden=$.habitable,C.querySelector(`#nonHabitableCause`).textContent=$.cause?$.cause.toUpperCase():``,C.querySelectorAll(`button, a`).forEach(i=>i.remove()),_){let i=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});i.onclick=_,C.append(i)}else C.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));$.habitable||c.querySelectorAll(`dialog[open]`).forEach(i=>i.close())}let re=!1;function j({onRestart:$}={}){_=$||_,C||K(),re||(re=!0,Le(`storage`,i=>{(i.key===n||i.key===null)&&F()})),F()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?j():Le(`DOMContentLoaded`,()=>j())),{KEY:n,read:B,report:te,watch:j}})();return{ConsoleUI:[()=>xe,n=>{xe=n}],QuickSwitch:[()=>Ye,n=>{Ye=n}],FullscreenMenu:[()=>Xe,n=>{Xe=n}],AppShell:[()=>Ze,n=>{Ze=n}],DemoCombat:[()=>pe,n=>{pe=n}],TransporterControl:[()=>Qe,n=>{Qe=n}],Habitability:[()=>Je,n=>{Je=n}]}}export{Ba as background,Fa as css,Pa as folder,ja as markup,$a as rootAttributes,Ha as run,Ua as scripts,za as slug,qa as webgl};