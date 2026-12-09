import{n as m,t as l}from"./main-3FGQLQWZ.js";var Dt=`DotBay`;var Ot=`dotbay`;var At=!0;var $t=!1;var Lt={class:`dotbay`};var Mt=`/* Shared/console.css */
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

/* DotBay/styles.css */
/* DOT Bay Control. The shared console look is in ../Shared/console.css; this adds the bay schematic (in the
   drawing style of Battery and Docking Control), the bay, DOT and components panels, and the dialogs. Landscape. */
:root { --left-w: 17rem; --right-w: 18rem; --advisory-h: 2.4rem; }
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.thead h2, .thead small { white-space: nowrap; }
.thead { gap: 0.6rem; }
.bay-state span { white-space: nowrap; }
[data-level="ok"]:is(.bay-state, .chip) { color: var(--green); }
[data-level="off"]:is(.bay-state, .chip), [data-level="bad"]:is(.bay-state, .chip) { color: #ff8f9b; }
[data-level="warn"].chip { color: var(--amber); }
[data-level="busy"].chip { color: var(--cyan); }

.mps-console.dotbay {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 Bay schematic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#schematic {
  position: fixed; z-index: 1;
  left: calc(var(--pad) * 2 + var(--left-w)); top: calc(var(--top-h) + 0.5rem);
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(100dvh - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#schematic text { font-variant-numeric: tabular-nums; }
.s-label { fill: var(--muted); font-size: 17px; font-weight: 600; letter-spacing: 2.4px; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; transition: stroke 0.3s; }
.s-pipe { fill: #11304f; stroke: #4b86b8; stroke-width: 2; }
.s-channel { fill: #020a14; }
.s-stream { fill: none; stroke-width: 8; stroke-linecap: round; stroke-dasharray: 8 16; transition: opacity 0.3s; }
.s-stream.power { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
.s-stream.idle { opacity: 0; }
.feed { fill: none; stroke: #20476d; stroke-width: 14; }
.cradle { cursor: pointer; outline: none; }
/* Only the cradle takes the tap: WebKit lets a hidden label in one cradle cover its neighbour. */
.cradle text, .cradle .dot, .cradle .pad, .cradle .battery-track, .cradle .battery-fill { pointer-events: none; }
.cradle:focus-visible .cradle-shell { stroke: var(--cyan); stroke-width: 3; }
.cradle[data-selected="true"] .cradle-shell { stroke: var(--cyan); stroke-width: 3; filter: drop-shadow(0 0 8px rgba(79, 214, 255, 0.5)); }
.cradle[data-selected="true"] .s-label { fill: var(--cyan); }
.pad { fill: url(#padGlow); stroke: rgba(79, 214, 255, 0.5); stroke-width: 1.5; }
.beam { fill: url(#beamGlow); opacity: 0; pointer-events: none; }
.dot { transition: opacity 0.2s; }
.dot-body { fill: #1a4a78; stroke: #7cc8ff; stroke-width: 3; }
.visor { fill: #7ff0ff; filter: drop-shadow(0 0 4px #4fd6ff); }
.arms { stroke: #7cc8ff; stroke-width: 6; stroke-linecap: round; }
.dot-lamp { fill: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.cradle[data-state="charging"] .dot-lamp { fill: var(--amber); filter: drop-shadow(0 0 4px var(--amber)); }
.empty-label { fill: var(--cyan); font-size: 16px; font-weight: 700; letter-spacing: 2.4px; opacity: 0; }
.cradle[data-state="stranded"] .empty-label { fill: #ff8f9b; }
.battery-track { fill: rgba(90, 140, 190, 0.22); }
.battery-fill { fill: var(--green); transition: width 0.3s; }
.battery-fill[data-level="low"] { fill: var(--red); }
.cradle[data-state="charging"] .battery-fill { fill: var(--amber); }
.state-text { fill: var(--text); font-size: 16px; font-weight: 700; letter-spacing: 2px; }
.cradle[data-state="repairing"] .state-text, .cradle[data-state="beaming"] .state-text { fill: var(--cyan); }
.cradle[data-state="charging"] .state-text { fill: var(--amber); }
.cradle[data-state="ready"] .state-text { fill: var(--green); }
.cradle[data-state="stranded"] .state-text { fill: #ff8f9b; }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bay, .selected-dot, .components { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.65rem; padding: 0.9rem 1rem 1rem; }
.components { flex: 0 1 auto; min-height: 0; grid-template-rows: auto minmax(0, 1fr); }
.rows div { padding: 0.36rem 0; }
.rows dt { flex: none; }
.rows dd { min-width: 0; overflow-wrap: anywhere; text-align: right; font-size: 0.8rem; }
.group { display: grid; gap: 0.4rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.ghead { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; }
.ghead b { font-size: 1rem; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
.sub { font-size: 0.64rem; color: var(--muted); letter-spacing: 0.03em; }
.meter { position: relative; height: 0.55rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); }
.meter i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 1rem; background: linear-gradient(90deg, var(--blue-hi), var(--cyan)); box-shadow: 0 0 0.5rem var(--cyan); transition: width 0.3s; }
.meter .mark { position: absolute; top: -0.25rem; bottom: -0.25rem; width: 2px; background: var(--muted); }
.battery-bar i { background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.battery-bar i[data-level="low"] { background: var(--red); box-shadow: 0 0 0.5rem var(--red); }
/* Damaged components get a detail line (DOTs on it, time left); repaired ones are a single compact row. */
.component-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.42rem; min-height: 0; overflow: auto; scrollbar-width: none; align-content: start; }
.component-list::-webkit-scrollbar { display: none; }
.component-list li { display: grid; gap: 0.2rem; }
.component-list li[data-level="ok"] .crow.sub { display: none; }
.crow { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; font-size: 0.76rem; }
.crow b { font-size: 0.78rem; font-variant-numeric: tabular-nums; }
.crow.sub { font-size: 0.6rem; }
.cname { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.component-list .bar { height: 0.32rem; }
.component-list li[data-level="ok"] { opacity: 0.6; }
.component-list li[data-level="ok"] .bar i { background: var(--green); box-shadow: none; }
.component-list li[data-level="warn"] b { color: var(--amber); }
.component-list li[data-level="warn"] .bar i { background: var(--amber); box-shadow: 0 0 0.4rem var(--amber); }
.component-list li[data-level="bad"] b { color: #ff8f9b; }
.component-list li[data-level="bad"] .bar i { background: var(--red); box-shadow: 0 0 0.4rem var(--red); }
.cdots { display: flex; gap: 0.25rem; align-items: center; }
.cdots i { display: inline-grid; place-items: center; width: 1rem; height: 1rem; border-radius: 0.25rem; font-style: normal; font-size: 0.56rem; font-weight: 700; color: #02101c; background: var(--cyan); }
.cdots i[data-state="charging"], .cdots i[data-state="ready"] { background: var(--amber); }
.cdots i[data-state="beaming"] { background: #9fd0ff; }
.cdots i[data-state="stranded"] { background: var(--red); }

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
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.25); }
.advisory[data-level="busy"] { color: var(--cyan); border-color: rgba(79, 214, 255, 0.5); }
.dock { padding: 0.75rem 2.1rem 0; }
.dock button { min-width: 5.4rem; }
.col.left, .col.right { bottom: calc(var(--dock-h) + 0.5rem); }
.dock button[data-level="on"] { color: var(--green); }
.dock button[data-level="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[data-level="ready"] { color: var(--cyan); }
.dock button[data-level="ready"] .ring { border-color: var(--cyan); animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { box-shadow: 0 0 1.1rem var(--glow); } 50% { box-shadow: 0 0 0.3rem var(--glow); } }
.dock button[data-level="off"] { color: #ff8f9b; }
.dock button[data-level="off"] .ring { border-color: rgba(255, 90, 90, 0.7); background: radial-gradient(circle, rgba(110, 24, 30, 0.7), rgba(28, 6, 8, 0.85)); box-shadow: 0 0 1rem rgba(255, 70, 85, 0.35); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#assignDialog { width: min(50rem, 94vw); }
.assign-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; padding: 0.4rem 0 1rem; }
.assign { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.6rem; align-items: baseline; padding: 0.7rem 0.8rem; text-align: left; }
.assign span { font-size: 0.85rem; }
.assign b { font-size: 1.1rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.assign small { grid-column: 1 / -1; font-size: 0.64rem; color: var(--muted); letter-spacing: 0.03em; }
.assign[data-level="warn"] b { color: var(--amber); }
.assign[data-level="bad"] b { color: #ff8f9b; }
.assign[aria-pressed="true"] { border-color: var(--cyan); background: rgba(14, 60, 96, 0.9); box-shadow: 0 0 1rem var(--glow); }
.placeholder { grid-column: 1 / -1; margin: 0; padding: 2rem; text-align: center; border: 1px dashed var(--edge-soft); border-radius: 0.7rem; color: var(--muted); }
#diagnosticsDialog { width: min(44rem, 94vw); }
.dot-table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; font-size: 0.82rem; }
.dot-table th { text-align: left; font-size: 0.66rem; letter-spacing: 0.12em; color: var(--muted); font-weight: 600; padding: 0.4rem 0.5rem; border-bottom: 1px solid var(--edge-soft); }
.dot-table td { padding: 0.4rem 0.5rem; border-bottom: 1px solid var(--edge-soft); font-variant-numeric: tabular-nums; }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.field-select { display: grid; gap: 0.3rem; }
.seg button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.5); }

/* \u2500\u2500 Combat (Beta9): critical damage, units out of action, station drones (the live console's look) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.crits { display: flex; flex-wrap: wrap; gap: 0.25rem; min-width: 0; }
.crit { display: inline-block; max-width: 100%; padding: 0.1rem 0.4rem; border: 1px solid rgba(255, 79, 79, 0.7); border-radius: 0.3rem; background: rgba(110, 20, 28, 0.55); font-style: normal; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.04em; line-height: 1.35; color: #ffb3bb; overflow-wrap: anywhere; }
.crits[hidden] { display: none; }
.component-list li[data-critical="true"] .cname { color: #ffb3bb; }
.component-list li[data-critical="true"][data-level="ok"] { opacity: 1; }
.assign .crits { grid-column: 1 / -1; }
.bay-crits { padding-top: 0.2rem; }
.cradle[data-state="disabled"] .state-text { fill: #ff8f9b; }
.cradle[data-state="disabled"] .cradle-shell { stroke: rgba(255, 79, 79, 0.55); stroke-dasharray: 10 8; }
.cradle[data-state="disabled"] .dot-lamp { fill: var(--red); filter: drop-shadow(0 0 4px var(--red)); }
.cradle[data-state="disabled"] .job-text { fill: #ff8f9b; }
.cdots i.station-chip { width: auto; padding: 0 0.25rem; color: var(--amber); background: transparent; border: 1px solid var(--amber); }
.station-drones { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.45rem; padding: 0.8rem 1rem 0.85rem; border-color: rgba(255, 182, 72, 0.55); }
.station-drones[hidden] { display: none; }
.station-drones .chip { color: var(--amber); }
.station-drones .snote { margin: 0; font-size: 0.64rem; letter-spacing: 0.03em; color: var(--amber); }
.station-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.3rem; }
.station-list li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 0.5rem; align-items: baseline; font-size: 0.74rem; }
.station-list .sunits { font-size: 0.62rem; color: var(--muted); white-space: nowrap; }
.station-list b { font-size: 0.74rem; font-weight: 600; color: var(--amber); font-variant-numeric: tabular-nums; white-space: nowrap; }
.station-list .sidle { display: block; font-size: 0.66rem; color: var(--muted); }
`;var Nt=`<!-- The bay: four charging cradles on the bay's power bus. Each holds a DOT (Diagnostic and Operational
     Technician) charging or ready, or stands empty while its DOT is out repairing. Tap a cradle to pick its DOT. -->
<svg id="schematic" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" role="group" aria-label="The DOT bay: four charging cradles on the bay power bus. Select a cradle to pick its DOT.">
  <defs>
    <linearGradient id="padGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(79,214,255,0)"/><stop offset="1" stop-color="rgba(79,214,255,0.45)"/></linearGradient>
    <linearGradient id="beamGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(200,240,255,0)"/><stop offset=".5" stop-color="rgba(200,240,255,0.55)"/><stop offset="1" stop-color="rgba(120,210,255,0.15)"/></linearGradient>
  </defs>
  <text class="s-label" x="500" y="40" text-anchor="middle">DOT BAY \xB7 BAY POWER BUS</text>
  <rect x="40" y="58" width="920" height="40" rx="10" class="s-pipe"/>
  <rect x="40" y="68" width="920" height="20" class="s-channel"/>
  <path id="busStream" d="M44 78H956" class="s-stream power idle"/>
  <g id="cradles"></g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">DOT BAY CONTROL</div>
    <div class="scan-caption" id="caption">DIAGNOSTIC AND OPERATIONAL TECHNICIANS \xB7 REPAIRS</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state bay-state" id="stateBox" title="Bay state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 7.5v9L12 21 4 16.5v-9Z"/><circle cx="12" cy="12" r="2.5"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the bay -->
<div class="col left">
  <section class="panel bay" aria-label="DOT bay">
    <div class="thead"><h2>BAY</h2><small id="bayChip" class="chip">\u2014</small></div>
    <div class="group"><div class="ghead"><small>POWER DRAW</small><b id="powerValue">\u2014</b></div><div class="meter"><i id="powerFill"></i><span class="mark" id="idleMark"></span></div><small class="sub" id="powerNote">\u2014</small></div>
    <dl class="rows">
      <div><dt>READY</dt><dd id="readyCount">\u2014</dd></div>
      <div><dt>CHARGING</dt><dd id="chargingCount">\u2014</dd></div>
      <div><dt>DEPLOYED</dt><dd id="deployedCount">\u2014</dd></div>
      <div><dt>TRANSPORTER</dt><dd id="transporterRow">\u2014</dd></div>
    </dl>
    <div class="crits bay-crits" id="bayCritical" data-testid="bay-critical" aria-label="The bay's critical damage" hidden></div>
  </section>
  <section class="panel selected-dot" id="dotPanel" aria-label="Selected DOT">
    <div class="thead"><h2 id="dotTitle">DOT 1</h2><small id="dotState" class="chip">\u2014</small></div>
    <div class="group"><div class="ghead"><small>BATTERY</small><b id="dotBattery">\u2014</b></div><div class="bar battery-bar"><i id="dotBatteryFill"></i></div><small class="sub" id="dotBatteryNote">\u2014</small></div>
    <dl class="rows">
      <div><dt>ASSIGNED TO</dt><dd id="dotAssignment">\u2014</dd></div>
      <div><dt>LOCATION</dt><dd id="dotLocation">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: the ship's components -->
<div class="col right">
  <!-- A docked ship's station drones (Combat CL-B9-8): the station's, twice as fast, not under the crew's control \u2014 no controls here. -->
  <section class="panel station-drones" id="stationPanel" data-testid="station-drones" aria-label="Station repair drones" hidden>
    <div class="thead"><h2>STATION DRONES</h2><small id="stationChip" class="chip">\u2014</small></div>
    <p class="snote" id="stationNote">\u2014</p>
    <ul class="station-list" id="stationList"></ul>
  </section>
  <section class="panel components" aria-label="Ship components">
    <div class="thead"><h2>COMPONENTS</h2><small id="componentsChip" class="chip">\u2014</small></div>
    <ul class="component-list" id="componentList"></ul>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="DOT bay functions">
  <button type="button" id="assignBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.8-.8-2.2Z"/></svg></span><span id="assignLabel">ASSIGN DOT</span></button>
  <button type="button" id="sendBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h12M11 6l6 6-6 6"/><path d="M20 5v14"/></svg></span><span id="sendLabel">SEND NOW</span></button>
  <button type="button" id="recallBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/></svg></span>RECALL DOT</button>
  <button type="button" id="recallAllBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/><path d="M14 4h6M17 1v6"/></svg></span>RECALL ALL</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="bayBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.3 7.2a8 8 0 1 0 11.4 0"/></svg></span><span id="bayLabel">BAY ONLINE</span></button>
  <button type="button" id="diagnosticsBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Assign the selected DOT to a component -->
<dialog id="assignDialog" class="modal wide-modal" aria-labelledby="assignTitle">
  <div class="mhead"><h2 id="assignTitle">ASSIGN DOT</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <p class="mstatus" id="assignStatus"></p>
  <div class="assign-grid" id="assignGrid"></div>
  <p class="mnote">Repair time is the component's time for one DOT, divided by the DOTs working on it. A DOT repairs for about five minutes on a battery, then beams home to recharge and beams back on its own.</p>
</dialog>

<!-- Diagnostics -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <table class="dot-table"><thead><tr><th>DOT</th><th>STATE</th><th>BATTERY</th><th>ASSIGNED</th></tr></thead><tbody id="dotRows"></tbody></table>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fictional model; times and power are provisional gameplay values.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Damage a component, and the demo clock</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Four DOTs charged in the bay, four components damaged</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>DAMAGE</h3>
        <label class="field-select"><small>COMPONENT</small><select id="demoComponent" aria-label="Component"></select></label>
        <div class="field" data-field="integrity"><div><small>INTEGRITY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <button type="button" id="demoRandom" class="wide">DAMAGE AT RANDOM</button>
        <p class="mnote">Stands in for combat damage, faults and wear.</p>
      </div>
      <div class="msection">
        <h3>STATION</h3>
        <label class="switch"><input type="checkbox" id="demoStation"><span></span>Docked at Earth Orbital Station: its repair drones at work</label>
      </div>
      <div class="msection">
        <h3>DEMO CLOCK</h3>
        <div class="seg" role="group" aria-label="Demo clock"><button type="button" data-speed="1">\xD71</button><button type="button" data-speed="10">\xD710</button><button type="button" data-speed="60">\xD760</button></div>
        <p class="mnote">Repairs take minutes; speed the clock to watch DOTs run down, beam home, recharge and go back.</p>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var Bt=[`Shared/console-ui.js`,`Shared/habitability.js`,`Shared/dot-bay-report.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`DotBay/dotbay.js`];function It(R){var ve=R.globals.window;R.globals.self;R.globals.globalThis;R.globals.top;R.globals.parent;var p=R.globals.document,Fe=R.globals.location;R.globals.history;var we=R.globals.localStorage,He=R.globals.sessionStorage,Ce=R.globals.setTimeout,Ge=R.globals.setInterval,We=R.globals.clearTimeout;R.globals.clearInterval;var Ue=R.globals.requestAnimationFrame;R.globals.cancelAnimationFrame;var he=R.globals.addEventListener,it=R.globals.removeEventListener;R.globals.dispatchEvent;R.globals.open;R.globals.Audio;R.globals.AudioContext;R.globals.webkitAudioContext;R.globals.fetch;var Ee=R.globals.performance,ke=R.globals.Date,Ae=R.globals.MPS_CLOCK,Ye=R.globals.MPS_STATIONS,Ke=R.globals.MPS_DISPLAY,$e=R.globals.module;R.globals.exports;R.globals.define;var me,Me,ge,Ne,Be,Ie,de,De,Le;R.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var me=(function(){"use strict";let a=t=>p.getElementById(t),C=(t,l,g)=>Math.min(g,Math.max(l,t)),te=()=>parseFloat(getComputedStyle(p.documentElement).fontSize)||16;function w(){G(),Ge(G,1e3)}let Y=null;function X(t){let l=a(`notice`);l.textContent!==t&&(l.textContent=t),l.classList.add(`show`),We(Y),Y=Ce(()=>l.classList.remove(`show`),4500)}let H=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,J={LY:H,BKM:1e9,MKM:1e6,KM:1};function P(t){return t>=H*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function k(t){let l=P(t),g=t/J[l];return(g>=100?g.toLocaleString(void 0,{maximumFractionDigits:0}):g.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:l===`LY`?3:1}))+` `+l}function S(t){let l=P(t),g=t/J[l],f={LY:g===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[l];return g.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:l===`LY`?3:1})+` `+f}let D=t=>NavWorld.courseLabel(t),F=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function K(t,l){let{min:g,max:f,step:x}=l,u=l.value,E=Infinity,z=-Infinity,U=!1,M=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=h=>t.querySelector(`.vs-`+h),L=h=>f===g?0:(h-g)/(f-g);function s(h){let T=x?Math.round((h-g)/x)*x+g:h;return C(+T.toFixed(6),Math.max(g,z),Math.min(f,E))}function o(){let h=L(u)*100;d(`thumb`).style.bottom=h+`%`,d(`fill`).style.height=h+`%`,d(`limit`).hidden=!(E<f),E<f&&(d(`limit`).style.height=(1-L(E))*100+`%`),d(`floor`).hidden=!(z>g),z>g&&(d(`floor`).style.height=L(z)*100+`%`),d(`value`).textContent=l.label?l.label(u):``,t.setAttribute(`aria-valuemin`,g),t.setAttribute(`aria-valuemax`,f),t.setAttribute(`aria-valuenow`,+u.toFixed(4)),t.setAttribute(`aria-valuetext`,l.format?l.format(u):String(u)),t.setAttribute(`aria-disabled`,String(U)),t.tabIndex=U?-1:0,t.querySelectorAll(`.vs-tick`).forEach(T=>T.classList.toggle(`current`,Math.abs(+T.dataset.value-u)<1e-6))}function v(h,T){if(h=s(h),h===u)return o();u=h,o(),T&&l.onInput?.(u)}function N(h){let T=d(`body`).getBoundingClientRect();v(g+C(1-(h.clientY-T.top)/T.height,0,1)*(f-g),!0)}t.addEventListener(`pointerdown`,h=>{U||(h.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(h.pointerId),M=!0,N(h))}),t.addEventListener(`pointermove`,h=>M&&N(h));for(let h of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(h,()=>M=!1);t.addEventListener(`keydown`,h=>{if(U)return;let T=l.keyStep||x,ee={ArrowUp:T,ArrowRight:T,ArrowDown:-T,ArrowLeft:-T,PageUp:T*5,PageDown:-T*5};if(h.key in ee)v(u+ee[h.key],!0);else if(h.key===`Home`)v(g,!0);else if(h.key===`End`)v(f,!0);else return;h.preventDefault()});function ne(h){d(`scale`).replaceChildren(...h.map(T=>{let ee=p.createElement(`div`);return ee.className=`vs-tick`+(T.label?` major`:``),ee.style.bottom=L(T.value)*100+`%`,ee.dataset.value=T.value,T.label&&ee.append(Object.assign(p.createElement(`b`),{textContent:T.label})),ee})),o()}return o(),{get value(){return u},set:h=>v(h,!1),setRange(h,T){g=h,f=T,u=s(u),o()},setLimit(h){h!==E&&(E=h,u=s(u),o())},setFloor(h){h!==z&&(z=h,u=s(u),o())},setDisabled(h){h!==U&&(U=h,o())},setTicks:ne}}function I(t,l){let g=String(l.value??``),f=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${l.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${l.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${l.saveLabel||`SAVE VALUE`}</button></div></div>`;let x=t.querySelector(`[data-entry]`),u=t.querySelector(`.keypad-error`),E=()=>x.textContent=g||`0`;function z(d){u.textContent=``,d===`CLR`?g=``:d===`⌫`?g=f?``:g.slice(0,-1):d===`±`?l.signed&&(g=g.startsWith(`-`)?g.slice(1):`-`+g):(f&&(g=g.startsWith(`-`)&&l.signed?`-`:``),d===`.`?!g.includes(`.`)&&(l.decimals??3)>0&&(g+=g.replace(`-`,``)?`.`:`0.`):g.replace(/[-.]/g,``).length<10&&(!g.includes(`.`)||g.split(`.`)[1].length<(l.decimals??3))&&(g+=d)),f=!1,E()}let U=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,l.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...U.map(d=>{if(!d)return p.createElement(`span`);let L=Object.assign(p.createElement(`button`),{type:`button`,textContent:d});return L.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),L.onclick=()=>z(d),d===`⌫`&&(L.style.gridColumn=`span 2`),L}));function M(){let d=Number(g),L=g===``||g===`-`||!Number.isFinite(d)?`Enter a number.`:l.validate?.(d);if(L)return u.textContent=L;l.onSave(d)}t.querySelector(`[data-save]`).onclick=M,t.querySelector(`[data-cancel]`).onclick=()=>l.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))z(d.key);else if(d.key===`Backspace`)z(`⌫`);else if(d.key===`-`&&l.signed)z(`±`);else if(d.key===`Enter`)M();else return;d.preventDefault()},E(),t.querySelector(`[data-save]`).focus()}function O(t,l,g={}){t.setAttribute(`inputmode`,`none`);let f=Object.assign(p.createElement(`div`),{className:`search-keys`,hidden:!0});f.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let x=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],u=f.querySelector(`.search-status`),E=()=>u.textContent=g.status?g.status():``;function z(o){let v=t.selectionStart??t.value.length,N=t.selectionEnd??t.value.length;t.setRangeText(o,v,N,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function U(){let o=t.selectionStart??t.value.length,v=t.selectionEnd??t.value.length;o===v&&o>0?t.setRangeText(``,o-1,v,`end`):o!==v&&t.setRangeText(``,o,v,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function M(o){if(o===`DONE`)return L();o===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):o===`⌫`?U():z(o===`SPACE`?` `:g.upper?o:o.toLowerCase())}f.querySelector(`.search-rows`).replaceChildren(...x.map(o=>{let v=Object.assign(p.createElement(`div`),{className:`search-row`});return v.replaceChildren(...[...o].map(N=>{let ne=Object.assign(p.createElement(`button`),{type:`button`,textContent:N===`SPACE`?``:N});return ne.dataset.key=N,ne.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[N]||N),N===`DONE`&&(ne.className=`primary`),ne.addEventListener(`pointerdown`,h=>h.preventDefault()),ne.addEventListener(`mousedown`,h=>h.preventDefault()),ne.onclick=()=>M(N),ne})),v})),l.after(f);function d(){!f.hidden||g.enabled&&!g.enabled()||(l.hidden=!0,f.hidden=!1,E())}function L(){f.hidden=!0,l.hidden=!1,t.blur(),g.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(E)),t.addEventListener(`keydown`,o=>{o.key===`Enter`&&(o.preventDefault(),L())}),{show:d,hide:L,reset:()=>{f.hidden=!0,l.hidden=!1},element:f}}function Q(t){let l=a(t);l.open||l.showModal(),l.dispatchEvent(new Event(`opened`))}function V(){p.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>Q(t.dataset.open)),p.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),p.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,l=>{l.target===t&&t.close()}))}function ie(t,l$1,{onChange:g}={}){let f=Object.fromEntries(Object.entries(l$1).map(([M,d])=>[M,d.value])),x=t.querySelector(`.fields-view`),u=p.createElement(`div`);u.hidden=!0,x.after(u);let E=x.querySelector(`[data-error]`);function z(){u.hidden=!0,x.hidden=!1}function U(){for(let[M,d]of Object.entries(l$1))t.querySelector(`[data-field="${M}"] [data-value]`).textContent=d.format(f[M])}for(let[M,d]of Object.entries(l$1))t.querySelector(`[data-field="${M}"] [data-edit]`).onclick=()=>{E.textContent=``,x.hidden=!0,u.hidden=!1,I(u,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:f[M],onSave(L){f[M]=L,z(),U(),g?.(M,L)},onCancel:z}))};return t.addEventListener(`cancel`,M=>{u.hidden||(M.preventDefault(),z())}),t.addEventListener(`close`,z),U(),{values:f,paint:U,error:M=>E&&(E.textContent=M),closePad:z}}function r(t,l,g,f){let x=g,u=()=>t.querySelectorAll(`[${l}]`).forEach(E=>E.classList.toggle(`active`,E.getAttribute(l)===x));return t.querySelectorAll(`[${l}]`).forEach(E=>E.onclick=()=>{x=E.getAttribute(l),u(),f?.(x)}),u(),{get value(){return x}}}let m$1=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,A=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function W(t,l,g,f){let x=p.createElement(`canvas`);x.width=t*g,x.height=l*g;let u=x.getContext(`2d`);u.scale(g,g);let E=7,z=()=>((E=E*16807%2147483647)-1)/2147483646,U=u.createRadialGradient(t/2,l/2,0,t/2,l/2,Math.hypot(t,l)/2);U.addColorStop(0,`#061428`),U.addColorStop(1,`#01050c`),u.fillStyle=U,u.fillRect(0,0,t,l);for(let[L,s,o,v]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let N=u.createRadialGradient(L*t,s*l,0,L*t,s*l,o*Math.max(t,l));N.addColorStop(0,v),N.addColorStop(1,`rgba(0, 0, 0, 0)`),u.fillStyle=N,u.fillRect(0,0,t,l)}let M=Math.round(t*l/(f*f*5)),d=f/16;for(let L=0;L<M;L++){let s=z();u.fillStyle=`rgba(${200+z()*55}, ${210+z()*45}, 255, ${.15+s*s*.7})`,u.beginPath(),u.arc(z()*t,z()*l,(.3+s**3*1.2)*d,0,Math.PI*2),u.fill()}return x}function Z(t){let l=10**Math.floor(Math.log10(t)),g=t/l;return(g<=1?1:g<=2?2:g<=2.5?2.5:g<=5?5:10)*l}function q(t,l,g,f){if(![...t,...l].every(Number.isFinite))return null;let x=l[0]-t[0],u=l[1]-t[1],E=0,z=1,U=[-x,x,-u,u],M=[t[0],g-t[0],t[1],f-t[1]];for(let d=0;d<4;d++){if(U[d]===0){if(M[d]<0)return null;continue}let L=M[d]/U[d];if(U[d]<0?E=Math.max(E,L):z=Math.min(z,L),E>z)return null}return[t[0]+E*x,t[1]+E*u,t[0]+z*x,t[1]+z*u]}function $(t,l,{width:g,height:f,rem:x,avoid:u=[],keepClear:E=null}){let z=(d,L=400)=>`${L} ${d*x}px system-ui, -apple-system, "Segoe UI", sans-serif`,U=[...p.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let L=d.getBoundingClientRect();return{x:L.left,y:L.top,w:L.width,h:L.height}});for(let d of l)U.push({x:d.x-x*.45,y:d.y-x*.45,w:x*.9,h:x*.9});let M=x*1.05;l.sort((d,L)=>L.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of l){t.font=z(.84,500);let L=t.measureText(d.name).width;t.font=z(.76);let s=d.detail?t.measureText(d.detail).width:0,o=Math.max(L,s),v=d.detail?M*2:M,N=d.radius+x*.55,h=[[d.x+N,d.y-M*.75],[d.x-N-o,d.y-M*.75],[d.x-o/2,d.y-N-v],[d.x-o/2,d.y+N]].find(([se,pe])=>se<x*.3||pe<x*.3||se+o>g-x*.3||pe+v>f-x*.3||u.some(oe=>se<oe.x+oe.w&&se+o>oe.x&&pe<oe.y+oe.h&&pe+v>oe.y)||E&&!d.insideHub&&Math.hypot(C(E.cx,se,se+o)-E.cx,C(E.cy,pe,pe+v)-E.cy)<E.r?!1:!U.some(oe=>se<oe.x+oe.w+x*.3&&se+o+x*.3>oe.x&&pe<oe.y+oe.h+x*.2&&pe+v+x*.2>oe.y));if(!h)continue;let[T,ee]=h,Oe={x:T,y:ee,w:o,h:v};U.push(Oe),d.contact&&(d.contact.labelBox=Oe),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=x*.35,t.font=z(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,T,ee+M*.8),d.detail&&(t.font=z(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,T,ee+M*1.82)),t.restore()}}function b(){p.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function G(){let t=new ke,l=g=>String(g).padStart(2,`0`);a(`stardate`).textContent=`${t.getFullYear()+500}.${l(t.getMonth()+1)}.${l(t.getDate())}`,a(`clock`).textContent=`${l(t.getHours())}:${l(t.getMinutes())}:${l(t.getSeconds())}`}return{$:a,clamp:C,rem:te,say:X,units:J,unitFor:P,formatDistance:k,distanceWords:S,courseLabel:D,turnLabel:F,verticalSlider:K,keypad:I,searchKeyboard:O,openDialog:Q,wireDialogs:V,fieldForm:ie,segmented:r,angleFormat:m$1,numberFormat:A,buildStarfield:W,niceStep:Z,clipSegment:q,placeLabels:$,guardTouch:b,paintClock:G,startClock:w}})();R.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Me=(function(){"use strict";let a=`xmps-demo-habitability`;function C(){try{let k=JSON.parse(we.getItem(a)||`null`);return k&&typeof k.habitable==`boolean`?k:{habitable:!0}}catch{return{habitable:!0}}}function te(k,S=``){let D=C();if(!(D.habitable===k&&(k||D.cause===S))){try{we.setItem(a,JSON.stringify({habitable:k,cause:S,at:ke.now()}))}catch{}H()}}let w=null,Y=null;function X(){let k=p.createElement(`style`);k.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,p.head.append(k),w=p.createElement(`div`),w.className=`non-habitable`,w.id=`nonHabitable`,w.setAttribute(`role`,`alertdialog`),w.setAttribute(`aria-modal`,`true`),w.setAttribute(`aria-labelledby`,`nonHabitableTitle`),w.hidden=!0,w.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,p.body.append(w)}function H(){if(!w)return;let k=C();if(w.hidden=k.habitable,w.querySelector(`#nonHabitableCause`).textContent=k.cause?k.cause.toUpperCase():``,w.querySelectorAll(`button, a`).forEach(S=>S.remove()),Y){let S=Object.assign(p.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});S.onclick=Y,w.append(S)}else w.append(Object.assign(p.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));k.habitable||p.querySelectorAll(`dialog[open]`).forEach(S=>S.close())}let J=!1;function P({onRestart:k}={}){Y=k||Y,w||X(),J||(J=!0,he(`storage`,S=>{(S.key===a||S.key===null)&&H()})),H()}return p.currentScript?.hasAttribute(`data-watch`)&&(p.body?P():he(`DOMContentLoaded`,()=>P())),{KEY:a,read:C,report:te,watch:P}})();R.script(`Shared/dot-bay-report.js`,{src:`../Shared/dot-bay-report.js?v=20261121`});var ge=(function(){"use strict";let a=`xmps-demo-dot-bay`;function w(k,S){try{we.setItem(a,JSON.stringify(l(l({version:1,at:ke.now()},k),S)))}catch{}}function Y(k){w(k,{closed:!1})}function X(k){w(k,{closed:!0})}function H(k,S=ke.now()){let D=m(l({},k),{dots:k.dots.map(O=>l({},O)),components:k.components.map(O=>l({},O)),continued:!0}),F=Math.max(0,(S-k.at)/1e3),K=k.batterySeconds;if(!(K>0))return D;let I=O=>O.state===`repairing`&&!O.outOfAction&&O.battery>0;for(let O of D.components){let Q=D.dots.filter($=>I($)&&$.location===O.key);if(!Q.length||!(O.seconds>0))continue;let V=100/O.seconds,ie=Q.map($=>$.battery*K),r=Infinity,m=0,A=0,W=[...ie].sort(($,b)=>$-b);for(let $=0;$<W.length;$++){let b=W.length-$,G=V*b*(W[$]-A);if(O.integrity+m+G>=100){r=A+(100-O.integrity-m)/(V*b);break}m+=G,A=W[$]}let Z=Math.min(F,r),q=0;Q.forEach(($,b)=>{let G=Math.min(Z,ie[b]);q+=V*G,$.battery=Math.max(0,$.battery-G/K)}),O.integrity=Z===r?100:Math.min(100,O.integrity+q)}for(let O of D.components){let Q=D.dots.filter(V=>I(V)&&V.location===O.key).length;O.left=Q&&O.integrity<100&&O.seconds>0?(100-O.integrity)/(Q*100/O.seconds):null}return D}function J(k=ke.now()){try{let S=JSON.parse(we.getItem(a)||`null`);return!S||S.version!==1||!Array.isArray(S.dots)||!Array.isArray(S.components)?null:S.closed||k-S.at>5e3?H(S,k):S}catch{return null}}function P(k){let S=D=>{(D.key===a||D.key===null)&&k(J())};return he(`storage`,S),()=>it(`storage`,S)}return{KEY:a,STALE_MS:5e3,write:Y,writeClosed:X,continueReport:H,read:J,subscribe:P}})();typeof $e==`object`&&$e.exports&&($e.exports=ge),R.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ne=(function(){"use strict";let a=typeof Ye<`u`&&Ye||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],C=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,te=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,w=null,Y=a[0].key;function X(){let D=a.flatMap(F=>F.consoles.map(K=>K[0]));return Fe.pathname.split(`/`).find(F=>D.includes(F))||``}function H(D,F={},K=``){let I=Object.assign(p.createElement(D),F);return K&&(I.innerHTML=K),I}function J(){let D=a.find(I=>I.key===Y),F=X();w.querySelector(`h2`).textContent=D.name.toUpperCase(),w.querySelectorAll(`.qs-tabs button`).forEach(I=>I.setAttribute(`aria-selected`,String(I.dataset.division===Y))),w.querySelector(`.qs-list`).replaceChildren(...D.consoles.map(([I,O,Q])=>{let V=I===F?H(`div`,{className:`qs-here`},`<b>${O} <em>YOU ARE HERE</em></b><span>${Q}</span>`):H(`a`,{href:`../${I}/index.html`},`<b>${O}</b><span>${Q}</span>`);return V.setAttribute(`role`,`listitem`),V.dataset.console=I,I===F&&V.setAttribute(`aria-current`,`page`),V}))}function P(){w=H(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),w.setAttribute(`aria-labelledby`,`quickSwitchTitle`),w.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${te}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${a.map(D=>`<button type="button" role="tab" data-division="${D.key}">${D.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,w.querySelector(`.mhead button`).addEventListener(`click`,()=>w.close()),w.querySelectorAll(`.qs-tabs button`).forEach(D=>D.addEventListener(`click`,()=>{Y=D.dataset.division,J()})),w.addEventListener(`click`,D=>{D.target===w&&w.close()}),p.body.appendChild(w)}function k(D){Y=D,J(),p.getElementById(`menuDialog`)?.close(),w.open||w.showModal()}function S(){let D=p.getElementById(`menuMain`);if(!D||D.querySelector(`.qs-menu`))return;p.head.appendChild(H(`style`,{textContent:C}));let F=X(),K=H(`div`,{className:`qs-menu`});K.setAttribute(`role`,`group`),K.setAttribute(`aria-labelledby`,`quickSwitchHeading`),K.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let I of a){let O=H(`button`,{type:`button`},`<b>${I.name}</b><span>${I.consoles.length} consoles</span>`);O.dataset.division=I.key,O.setAttribute(`aria-haspopup`,`dialog`),I.consoles.some(Q=>Q[0]===F)&&O.classList.add(`qs-current`),O.addEventListener(`click`,()=>k(I.key)),K.querySelector(`.qs-divisions`).appendChild(O)}D.prepend(K),P()}return p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,S):S(),{divisions:a,open:k}})();R.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Be=(function(){"use strict";let a=`fullscreenToggle`,C=`fullscreenNotice`,w={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},Y=`
#${C} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${C}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,X=p.documentElement,H=!1,J=0,P=()=>p.fullscreenElement||p.webkitFullscreenElement||null,k=()=>P()!==null,S=()=>(typeof X.requestFullscreen==`function`||typeof X.webkitRequestFullscreen==`function`)&&(p.fullscreenEnabled===!0||p.webkitFullscreenEnabled===!0),D=()=>X.requestFullscreen?X.requestFullscreen({navigationUI:`hide`}):X.webkitRequestFullscreen(),F=()=>p.exitFullscreen?p.exitFullscreen():p.webkitExitFullscreen?.(),K=(q,$)=>{q&&typeof q.catch==`function`&&q.catch($)};function I(q,$={},b=``){let G=Object.assign(p.createElement(q),$);return b&&(G.innerHTML=b),G}function O(q,$=`info`){let b=p.getElementById(C);b||(b=I(`div`,{id:C}),p.body.appendChild(b)),b.setAttribute(`role`,$===`error`?`alert`:`status`),b.dataset.kind=$,b.textContent=q,b.hidden=!1,We(J),J=Ce(()=>{b.hidden=!0},7e3)}function Q(){H&&(H=!1,O(w.refused,`error`))}function V(){let q=p.getElementById(`menuDialog`);q?.open&&q.close()}function ie(){if(V(),!S()){O(w.unsupported,`error`);return}H=!0;try{K(D(),Q)}catch{Q()}}function r(){V();try{K(F(),()=>{})}catch{}}function m(){let q=p.getElementById(a);if(!q)return;let[$,b]=k()?w.exit:w.enter;q.querySelector(`b`).textContent=$,q.querySelector(`span`).textContent=b}function A(){k()&&H&&O(w.on),H=!1,m()}function W(){let q=p.getElementById(`menuMain`);if(!q||p.getElementById(a))return;p.head.appendChild(I(`style`,{textContent:Y}));let $=I(`button`,{type:`button`,id:a},`<b></b><span></span>`);$.addEventListener(`click`,()=>k()?r():ie());let b=q.querySelector(`:scope > .qs-menu`);b?b.after($):q.prepend($),m(),p.addEventListener(`fullscreenchange`,A),p.addEventListener(`webkitfullscreenchange`,A),p.addEventListener(`fullscreenerror`,Q),p.addEventListener(`webkitfullscreenerror`,Q)}return typeof Ke<`u`&&Ke.installed||(p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,W):W()),{isFullscreen:k,supported:S}})();R.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ie=(function(){"use strict";let a=`mps-app-mode`,C=`mpsBackToStations`,w=new URL(`../`,Fe.href),Y=new URL(`app/`,w).href,X=new Set([w.href,new URL(`index.html`,w).href]),H=m=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${m})`).matches;function J(){return H(`standalone`)||navigator.standalone===!0?!0:H(`fullscreen`)&&!p.fullscreenElement&&!!navigator.serviceWorker?.controller}function P(){try{return He.getItem(a)===`1`}catch{return!1}}function k(){try{He.setItem(a,`1`)}catch{}}let S=m=>m.startsWith(w.href);function D(m){if(!m.href||m.id===C)return!1;let A=m.href.split(`#`)[0];return X.has(A)?(m.href=Y,m.removeAttribute(`target`),!0):m.target===`_blank`&&S(m.href)?(m.removeAttribute(`target`),!0):!1}let F=`
#${C} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${C}:hover, #${C}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${C} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function K(){let m=p.createElement(`a`);return m.id=C,m.href=Y,m.setAttribute(`aria-label`,`Back to stations`),m.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,m}function I(m){if(m.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...m.childNodes].some(Z=>Z.nodeType===Node.TEXT_NODE&&Z.textContent.trim()))return!0;let A=getComputedStyle(m);return(Z=>Z&&Z!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(Z))(A.backgroundColor)||A.backgroundImage!==`none`||parseFloat(A.borderTopWidth)>0||parseFloat(A.borderLeftWidth)>0}function O(m,A,W){if(m.left<0||m.top<0||m.right>innerWidth||m.bottom>innerHeight)return!0;let Z=[m.left+2,(m.left+m.right)/2,m.right-2],q=[m.top+2,(m.top+m.bottom)/2,m.bottom-2];for(let $ of Z)for(let b of q)for(let G of p.elementsFromPoint($,b)){if(G===A||A.contains(G)||W&&G.contains(W))continue;if(G===p.documentElement||G===p.body)break;let t=G.getBoundingClientRect();if(!(t.width>=innerWidth*.6||t.height>=innerHeight*.6)&&I(G))return!0}return!1}function Q(m){let A=[m,...m.querySelectorAll(`*`)].filter(b=>b!==m||b.childElementCount===0).filter(b=>b.matches(`img, svg, canvas`)||[...b.childNodes].some(G=>G.nodeType===Node.TEXT_NODE&&G.textContent.trim())).map(b=>b.getBoundingClientRect()).filter(b=>b.width&&b.height);if(!A.length)return m.getBoundingClientRect();let W=Math.min(...A.map(b=>b.left)),Z=Math.max(...A.map(b=>b.right)),q=Math.min(...A.map(b=>b.top)),$=Math.max(...A.map(b=>b.bottom));return{left:W,right:Z,top:q,bottom:$,width:Z-W,height:$-q}}function V(m){let A=m.offsetWidth,W=m.offsetHeight,Z=p.querySelector(`.brand`),q=[];if(Z){let b=Q(Z),G=Math.max(8,b.top+(b.height-W)/2);q.push({left:b.right+8,top:G},{left:b.left-8-A,top:G})}q.push({left:8,top:innerHeight-W-8},{left:8,top:8});for(let b of q){let G={left:b.left,top:b.top,right:b.left+A,bottom:b.top+W};if(m.style.left=`${b.left}px`,m.style.top=`${b.top}px`,!O(G,m,Z))return b}let $=q[q.length-2];return m.style.left=`${$.left}px`,m.style.top=`${$.top}px`,$}function ie(){k(),p.querySelectorAll(`a[href]`).forEach(D),p.addEventListener(`click`,W=>{let Z=W.target instanceof Element?W.target.closest(`a[href]`):null;Z&&D(Z)},!0);let m=p.createElement(`style`);m.textContent=F,p.head.appendChild(m);let A=K();p.body.appendChild(A),V(A),he(`load`,()=>V(A)),Ce(()=>V(A),600),he(`resize`,()=>V(A)),he(`orientationchange`,()=>Ce(()=>V(A),200))}let r=J()||P();return r&&(p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,ie):ie()),{active:r,picker:Y}})();R.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var de=(function(){"use strict";let a={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},C=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],te=1e4,w=`shipsim.demo.combat`,Y={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},X=()=>({critical:{},places:Object.fromEntries(Object.entries(Y).filter(([,s])=>s).map(([s])=>[s,{raised:!0,strength:te}]))}),H=[],J=C.map(s=>s.key),P=k();function k(){try{let s=JSON.parse(we.getItem(w)||`null`);if(s&&typeof s==`object`)return{critical:s.critical||{},places:s.places||{}}}catch{}return X()}function S(){try{we.setItem(w,JSON.stringify(P))}catch{}D()}function D(){for(let s of H)try{s(P)}catch(o){console.error(o)}U()}ve.addEventListener(`storage`,s=>{s.key===w&&(P=k(),D())});let F=s=>a[s]??s,K=s=>C.find(o=>o.key===s),I=s=>(P.critical[s]||[]).filter(o=>K(s)?.effects.includes(o)),O=(s,o)=>I(s).includes(o),Q=s=>{let o=I(s);return o.length?`CRITICAL: ${o.map(F).join(`; `)}`:``},V=s=>s.filter(o=>I(o).length).map(o=>`CRITICAL \xB7 ${K(o).name}: ${I(o).map(F).join(`; `)}`);function ie(s,o){let v=(o||[]).filter(N=>K(s)?.effects.includes(N));v.length?P.critical[s]=v:delete P.critical[s],S()}function r(s,o){let v=I(s);ie(s,v.includes(o)?v.filter(N=>N!==o):[...v,o])}function m$2(){P.critical={},S()}function A(s,o=3){let v=P.places[s];return!v||!v.raised&&v.strength>=te?null:{name:s,raised:!!v.raised,strength:v.strength,maxStrength:te,radiusKm:o}}let W=s=>{let o=`${Math.round(s.maxStrength>0?s.strength/s.maxStrength*100:0)}%`;return s.raised&&s.strength>0?`SHIELD UP ${o}`:s.raised?`SHIELD DRAINED`:`SHIELD DOWN ${o}`},Z=s=>{let o=A(s);return!!o&&o.raised&&o.strength>0};function q(s,o,v=te){P.places[s]={raised:!!o,strength:Math.max(0,Math.min(te,v))},S()}function $(s,o=!1){s in Y||(Y[s]=!!o,o&&!(s in P.places)?(P.places[s]={raised:!0,strength:te},S()):U())}function b(){P=X(),S()}function G(s){return H.push(s),()=>H.splice(H.indexOf(s),1)}function t(s){J=s.filter(K),U()}let l$2=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,g=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,x=``;function u(s,o={},v=``){let N=Object.assign(p.createElement(s),o);return v&&(N.innerHTML=v),N}function E(s){let o=u(`div`,{className:`dc-comp`+(I(s.key).length?` dc-hit`:``)});o.dataset.component=s.key,o.appendChild(u(`b`,{textContent:s.name.toUpperCase()}));let v=u(`div`,{className:`dc-effects`});for(let N of s.effects){let ne=u(`button`,{type:`button`,textContent:F(N)});ne.dataset.effect=N,ne.setAttribute(`aria-pressed`,String(O(s.key,N))),ne.addEventListener(`click`,()=>r(s.key,N)),v.appendChild(ne)}return o.appendChild(v),o}function z(s){let o=P.places[s]||{raised:!1,strength:te},v=u(`div`,{className:`dc-comp`});v.dataset.place=s,v.appendChild(u(`b`,{textContent:`${s.toUpperCase()} \xB7 ${W(m(l({},o),{maxStrength:te}))}`}));let N=u(`div`,{className:`dc-effects`});for(let[ne,h,T]of[[`Raise`,!0,te],[`Drain`,!0,0],[`Lower`,!1,te]]){let ee=u(`button`,{type:`button`,textContent:ne});ee.dataset.shield=ne.toLowerCase(),ee.setAttribute(`aria-pressed`,String(!!o.raised===h&&o.strength===T)),ee.addEventListener(`click`,()=>q(s,h,T)),N.appendChild(ee)}return v.appendChild(N),v}function U(){if(!f)return;let s=JSON.stringify([P,J,Object.keys(Y)]);if(s===x)return;x=s;let o=f.querySelector(`.dc-list`),v=C.filter(h=>J.includes(h.key)),N=C.filter(h=>!J.includes(h.key)),ne=[...new Set([...Object.keys(Y),...Object.keys(P.places)])];o.replaceChildren(...v.map(E),...N.length?[u(`h3`,{textContent:v.length?`OTHER COMPONENTS`:`COMPONENTS`}),...N.map(E)]:[],u(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...ne.map(z))}function M(){U(),p.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function d(){let s=p.getElementById(`menuMain`);if(!s||s.querySelector(`#openCritical`))return;p.head.appendChild(u(`style`,{textContent:l$2})),f=u(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),f.setAttribute(`aria-labelledby`,`criticalTitle`),f.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${g}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelector(`#criticalClear`).addEventListener(`click`,m$2),f.querySelector(`#criticalReset`).addEventListener(`click`,()=>{P.places=X().places,S()}),f.addEventListener(`click`,N=>{N.target===f&&f.close()}),p.body.appendChild(f);let o=u(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);o.setAttribute(`aria-haspopup`,`dialog`),o.addEventListener(`click`,M);let v=s.querySelector(`.qs-menu`);v?v.after(o):s.prepend(o)}p.readyState===`loading`?p.addEventListener(`DOMContentLoaded`,d):d();let L={EFFECTS:a,COMPONENTS:C,PLACE_MAX:te,text:F,component:K,critical:I,has:O,banner:Q,lines:V,set:ie,toggle:r,clearCritical:m$2,placeShield:A,placeShieldText:W,shielded:Z,setPlaceShield:q,registerPlace:$,reset:b,onChange:G,page:t,open:M};return ve.DemoCombat=L,L})();ve.DemoCombat!==void 0&&(de=ve.DemoCombat),R.script(`DotBay/dotbay.js`,{src:`dotbay.js?v=20261121`});var De=()=>typeof Ae==`object`&&!!Ae&&Ae.replaying;return(function(){"use strict";let{$:a,say:C,clamp:te}=me,w=.1,Y=4,X=300,H=120,J=10,P=.3,k=1,S=1.5,D=7,F=[[`reactor`,`Reactor`,40],[`warp`,`Warp drive`,30],[`impulse`,`Impulse engine`,20],[`shields`,`Shield generator`,25],[`life`,`Life support`,15],[`array`,`Phaser array`,12],[`cannon`,`Phase cannon`,12],[`torpedo`,`Torpedo launcher`,15],[`sensors`,`Sensors`,10],[`comms`,`Communications`,8],[`transporter`,`Transporter`,18],[`nav`,`Navigation computer`,10]].map(([e,n,i])=>({key:e,name:n,seconds:i*60})),K={warp:40,shields:65,array:20,sensors:80},I={reactor:[`reactor`],warp:[`warp`],impulse:[`impulse`],shields:[`shields`],array:[`EBW1`],cannon:[`EPW1`,`EPW2`,`EPW3`],torpedo:[`TPD1`,`TPD2`],sensors:[`srs`,`lrs`,`targeting`],comms:[`comms`],transporter:[`transporter`],nav:[`navigation`]},O=`Earth Orbital Station`,Q=2,V=[2,1],ie=()=>({online:!0,speed:1,selected:0,stationDrones:!1,dots:Array.from({length:Y},(e,n)=>({id:n+1,state:`ready`,battery:1,assignment:``,location:`bay`,beamTo:``,beamLeft:0})),integrity:Object.fromEntries(F.map(e=>[e.key,K[e.key]??100]))}),r=ie(),m$3=e=>F.find(n=>n.key===e),A=e=>r.integrity[e]<99.999999999,W=e=>r.dots.filter(n=>n.assignment===e),q=()=>r.dots.filter(e=>e.state===`charging`),$=()=>r.online?k+q().length*S:0,b=e=>[...new Set((I[e]||[]).flatMap(n=>de.critical(n)))],G=()=>de.critical(`repair`),t=e=>G().includes(`dot-count-halved`)&&e.id>Y/2,l$3=e=>String(e).replace(/[&<>"]/g,n=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[n]),g=e=>e.map(n=>`<em class="crit" data-effect="${l$3(n)}" title="${l$3(de.text(n))}">${l$3(de.text(n).split(` — `)[0])}</em>`).join(``);function f(){if(!r.stationDrones)return null;let e=F.filter(n=>A(n.key)).sort((n,i)=>r.integrity[n.key]-r.integrity[i.key]).slice(0,V.length);return{stationName:O,multiplier:Q,systems:e.map((n,i)=>({key:n.key,name:n.name,units:V[i],percentPerSecond:V[i]*Q*100/n.seconds}))}}let x=e=>f()?.systems.find(n=>n.key===e)??null,u=(e,n=W(e).length)=>{let i=n*100/m$3(e).seconds+(x(e)?.percentPerSecond??0);return i>0?(100-r.integrity[e])/i:null};function E(e,n){e.state=`beaming`,e.beamTo=n,e.beamLeft=J}function z(e){e.location=e.beamTo,e.beamTo=``,e.location===`bay`?e.state=e.battery>=1?`ready`:`charging`:e.state=`repairing`}function U(e){for(let n of r.dots)if(n.state===`beaming`){if(!r.online)continue;n.beamLeft-=e,n.beamLeft<=0&&z(n)}else if(n.state===`charging`){if(!r.online)continue;n.battery=Math.min(1,n.battery+e/H),n.battery>=1&&(n.state=`ready`,n.assignment||C(`DOT ${n.id} charged and ready.`))}else if(n.state===`ready`)n.assignment&&A(n.assignment)&&r.online&&!t(n)&&E(n,n.assignment);else if(n.state===`repairing`){let i=n.location;n.battery=Math.max(0,n.battery-e/X),r.integrity[i]=Math.min(100,r.integrity[i]+100/m$3(i).seconds*e),r.integrity[i]>99.999999&&(r.integrity[i]=100),n.battery<=0&&(r.online?(E(n,`bay`),C(`DOT ${n.id} battery empty: beaming home to recharge.`)):(n.state=`stranded`,C(`DOT ${n.id} battery empty at ${m$3(i).name}: the bay is offline.`)))}else n.state===`stranded`&&r.online&&E(n,`bay`);for(let n of f()?.systems??[])r.integrity[n.key]=Math.min(100,r.integrity[n.key]+n.percentPerSecond*e);for(let n of F)if(!(A(n.key)||!W(n.key).length)){for(let i of W(n.key))i.assignment=``,(i.state===`repairing`||i.state===`beaming`&&i.beamTo===n.key)&&(i.state===`beaming`&&(i.location=n.key),E(i,`bay`));C(`${n.name} repaired. Its DOTs are beaming home.`)}}let M=()=>r.dots[r.selected];function d(e){let n=M(),i=m$3(e);if(t(n))return C(`DOT ${n.id} is out of action: the repair bay's critical damage halves its DOT units.`);if(!A(e))return C(`${i.name} needs no repair.`);n.assignment=e,n.state===`repairing`?n.location!==e&&E(n,e):n.state===`beaming`&&n.beamTo!==`bay`?n.beamTo=e:n.state===`ready`&&r.online&&E(n,e),C(n.state===`charging`?`DOT ${n.id} assigned to ${i.name}. It deploys when charged${n.battery>=P?`, or use Send Now.`:`; Send Now from ${Math.round(P*100)}%.`}`:n.state===`beaming`&&n.beamTo===`bay`?`DOT ${n.id} assigned to ${i.name}. It goes there after recharging.`:r.online?`DOT ${n.id} beaming to ${i.name}.`:`DOT ${n.id} assigned to ${i.name}. It deploys when the bay is online.`),a(`assignDialog`).open&&a(`assignDialog`).close(),ae()}let L=e=>t(e)?`DOT ${e.id} is out of action: the bay's critical damage.`:e.state!==`charging`?`Only a charging DOT can be sent early.`:e.assignment?r.online?e.battery<P?`DOT ${e.id} needs ${Math.round(P*100)}% battery to be sent (now ${Math.floor(e.battery*100)}%).`:``:`The bay is offline.`:`Assign DOT ${e.id} first.`;function s(){let e=M(),n=L(e);if(n)return C(n);E(e,e.assignment),C(`DOT ${e.id} sent to ${m$3(e.assignment).name} at ${Math.floor(e.battery*100)}% battery.`),ae()}function o(e){let n=e.assignment;return e.assignment=``,e.state===`repairing`||e.state===`stranded`?r.online&&E(e,`bay`):e.state===`beaming`&&e.beamTo!==`bay`&&(e.beamTo=`bay`),n}function v(){let e=M(),n=o(e);C(n?`DOT ${e.id} recalled from ${m$3(n).name}.`:`DOT ${e.id} has no assignment.`),ae()}function N(){let e=r.dots.filter(n=>o(n)).length;C(e?`${e} DOT${e===1?``:`s`} recalled to the bay.`:`No DOTs are assigned.`),ae()}function ne(){let e=r.dots.filter(n=>t(n)&&o(n));e.length&&C(`${e.map(n=>`DOT ${n.id}`).join(` and `)} out of action: the repair bay's critical damage. Recalled.`)}function h(){r.online=!r.online,C(r.online?`DOT bay online.`:`DOT bay offline: no charging and no transporter. Deployed DOTs work until their batteries run out.`),ae()}let T=(e,n,i)=>{let c=p.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[B,y]of Object.entries(n))c.setAttribute(B,y);return i&&(c.textContent=i),c},ee=212,se=130;r.dots.forEach((e,n)=>{let i=40+n*236,c=i+ee/2,B=T(`g`,{id:`cradle`+n,class:`cradle`,role:`button`,tabindex:`0`,"aria-label":`DOT ${e.id}`}),y=re=>Array.from({length:6},(ye,be)=>{let j=Math.PI/3*be-Math.PI/2;return`${(c+re*Math.cos(j)).toFixed(1)},${(268+re*Math.sin(j)).toFixed(1)}`}).join(` `);B.append(T(`path`,{d:`M${c} 98V${se}`,class:`feed`}),T(`path`,{d:`M${c} 100V${se}`,class:`s-stream power idle feed-stream`}),T(`rect`,{x:i,y:se,width:ee,height:400,rx:18,class:`s-shell cradle-shell`}),T(`text`,{class:`s-label`,x:c,y:164,"text-anchor":`middle`},`DOT ${e.id}`),T(`ellipse`,{cx:c,cy:372,rx:78,ry:16,class:`pad`}),T(`rect`,{x:c-62,y:170,width:124,height:202,class:`beam`}));let ce=T(`g`,{class:`dot`});ce.append(T(`path`,{d:`M${c-58} 268H${c-38}M${c+38} 268H${c+58}`,class:`arms`}),T(`polygon`,{points:y(44),class:`dot-body`}),T(`rect`,{x:c-24,y:256,width:48,height:16,rx:8,class:`visor`}),T(`circle`,{cx:c,cy:300,r:4,class:`dot-lamp`})),B.append(ce,T(`text`,{class:`empty-label`,x:c,y:262,"text-anchor":`middle`},`DEPLOYED`),T(`text`,{class:`empty-where s-caption`,x:c,y:288,"text-anchor":`middle`},``),T(`rect`,{x:i+24,y:418,width:ee-48,height:12,rx:6,class:`battery-track`}),T(`rect`,{x:i+24,y:418,width:ee-48,height:12,rx:6,class:`battery-fill`}),T(`text`,{class:`s-caption battery-text`,x:c,y:452,"text-anchor":`middle`},``),T(`text`,{class:`state-text`,x:c,y:486,"text-anchor":`middle`},``),T(`text`,{class:`s-caption job-text`,x:c,y:512,"text-anchor":`middle`},``)),B.addEventListener(`click`,()=>pe(n)),B.addEventListener(`keydown`,re=>(re.key===`Enter`||re.key===` `)&&(re.preventDefault(),pe(n))),a(`cradles`).append(B)});function pe(e){r.selected=e,ae()}let oe={ready:`READY`,charging:`CHARGING`,beaming:`BEAMING`,repairing:`REPAIRING`,stranded:`STANDING BY`},xe=e=>e.state===`beaming`?e.beamTo===`bay`?`BEAMING HOME`:`BEAMING OUT`:t(e)?`OUT OF ACTION`:e.state===`ready`&&e.assignment&&!r.online?`WAITING`:oe[e.state],Re=0,Ve=Ee.now();function Xe(){let e=Ee.now(),n=Math.min(.25,(e-Ve)/1e3);Ve=e,Re-=40*n,a(`busStream`).classList.toggle(`idle`,!r.online),a(`busStream`).style.strokeDashoffset=Re,r.dots.forEach((i,c)=>{let B=a(`cradle`+c),y=i.location===`bay`&&i.state!==`beaming`,ce=i.state===`beaming`?1-i.beamLeft/J:0;B.dataset.state=t(i)&&i.state!==`beaming`?`disabled`:i.state,B.dataset.selected=String(c===r.selected),B.setAttribute(`aria-pressed`,String(c===r.selected)),B.setAttribute(`aria-label`,`DOT ${i.id}, ${xe(i).toLowerCase()}, battery ${Math.round(i.battery*100)}%${i.assignment?`, assigned to `+m$3(i.assignment).name:``}`);let re=y?1:i.state===`beaming`?i.beamTo===`bay`?ce:1-ce:0;B.querySelector(`.dot`).style.opacity=re*(t(i)?.25:1),B.querySelector(`.beam`).style.opacity=i.state===`beaming`&&r.online?.5+.5*Math.abs(Math.sin(e/160)):0;let ye=!y&&i.state!==`beaming`;B.querySelector(`.empty-label`).style.opacity=ye?1:0,B.querySelector(`.empty-where`).textContent=ye?`AT ${m$3(i.location).name.toUpperCase()}`:``;let be=i.state===`charging`&&r.online;B.querySelector(`.feed-stream`).classList.toggle(`idle`,!be),B.querySelector(`.feed-stream`).style.strokeDashoffset=Re;let j=B.querySelector(`.battery-fill`);j.setAttribute(`width`,Math.max(.001,(ee-48)*i.battery)),j.dataset.level=i.battery<.2?`low`:`ok`,B.querySelector(`.battery-text`).textContent=`BATTERY ${Math.round(i.battery*100)}%`,B.querySelector(`.state-text`).textContent=xe(i),B.querySelector(`.job-text`).textContent=i.assignment?`\u2192 ${m$3(i.assignment).name.toUpperCase()}`:t(i)?`BAY CRITICAL DAMAGE`:`UNASSIGNED`})}let _=(e,n)=>{let i=a(e);i.textContent!==n&&(i.textContent=n)},le=e=>{let n=Math.ceil(e),i=Math.floor(n/3600),c=Math.floor(n%3600/60),B=n%60;return i?`${i}h ${String(c).padStart(2,`0`)}m`:c?`${c}m ${String(B).padStart(2,`0`)}s`:`${B}s`},Je=e=>e>=99.999999999?`ok`:e>=50?`warn`:`bad`;function ae(){let e={ready:0,charging:0,deployed:0,beaming:0};for(let j of r.dots)j.state===`beaming`&&e.beaming++,j.state===`ready`?t(j)||e.ready++:j.state===`charging`?e.charging++:(j.state===`repairing`||j.state===`stranded`)&&e.deployed++;let n=F.filter(j=>A(j.key)).length;_(`state`,r.online?e.deployed||e.beaming?`REPAIRING`:`ONLINE`:`OFFLINE`),a(`stateBox`).dataset.level=r.online?`ok`:`off`,_(`bayChip`,r.online?`ONLINE`:`OFFLINE`),a(`bayChip`).dataset.level=r.online?`ok`:`bad`,_(`powerValue`,`${$().toFixed(1)} PU`),a(`powerFill`).style.width=$()/D*100+`%`,a(`idleMark`).style.left=`14.285714285714285%`,_(`powerNote`,r.online?`Idle ${k.toFixed(1)} PU \xB7 ${S.toFixed(1)} PU per DOT charging \xB7 max ${D.toFixed(1)} PU`:`Offline: no charging, no transporter`);let i=r.dots.filter(t).length;_(`readyCount`,String(e.ready)+(i?` \xB7 ${i} OUT OF ACTION`:``));let c=G(),B=c.join(`,`);a(`bayCritical`).dataset.key!==B&&(a(`bayCritical`).dataset.key=B,a(`bayCritical`).innerHTML=g(c),a(`bayCritical`).hidden=!c.length),_(`chargingCount`,String(e.charging)),_(`deployedCount`,String(e.deployed)),_(`transporterRow`,r.online?e.beaming?`Beaming \xB7 ${e.beaming} DOT${e.beaming===1?``:`s`}`:`Ready`:`Offline`);let y=M();_(`dotTitle`,`DOT ${y.id}`),_(`dotState`,xe(y)),a(`dotState`).dataset.level=t(y)&&y.state!==`beaming`?`bad`:y.state===`repairing`?`busy`:y.state===`stranded`?`bad`:y.state===`charging`||y.state===`beaming`?`warn`:`ok`,_(`dotBattery`,`${Math.round(y.battery*100)}%`),a(`dotBatteryFill`).style.width=y.battery*100+`%`,a(`dotBatteryFill`).dataset.level=y.battery<.2?`low`:`ok`,_(`dotBatteryNote`,t(y)&&y.state!==`beaming`?`Out of action: the bay's critical damage halves its DOT units`:y.state===`repairing`?`${le(y.battery*X)} of repair left on this charge`:y.state===`charging`?r.online?`Full in ${le((1-y.battery)*H)}`:`Charging paused: bay offline`:y.state===`stranded`?`Empty: waiting for the bay to come back online`:y.state===`beaming`?`Transport \xB7 ${le(y.beamLeft)}`:`Charged`),_(`dotAssignment`,y.assignment?m$3(y.assignment).name:`None`),_(`dotLocation`,y.state===`beaming`?`In transport`:y.location===`bay`?`In the bay`:m$3(y.location).name),_(`componentsChip`,n?`${n} DAMAGED`:`ALL OK`),a(`componentsChip`).dataset.level=n?`warn`:`ok`;let ce=F.slice().sort((j,ue)=>r.integrity[j.key]-r.integrity[ue.key]||j.name.localeCompare(ue.name)),re=a(`componentList`),ye=JSON.stringify(ce.map(j=>[j.key,Math.floor(r.integrity[j.key]*10),W(j.key).map(ue=>ue.id+ue.state),Math.ceil(u(j.key)??-1),b(j.key),x(j.key)?.units??0]));re.dataset.key!==ye&&(re.dataset.key=ye,re.innerHTML=ce.map(j=>{let ue=r.integrity[j.key],dt=W(j.key),rt=u(j.key),ze=b(j.key),Se=x(j.key),ct=Se?`<i class="station-chip" data-station-slot="${j.key}" title="Station drones: ${Se.units} unit${Se.units===1?``:`s`}, ${Se.percentPerSecond.toFixed(2)}% a second \u2014 not under crew control">S${Se.units}</i>`:``,mt=ze.length?`<div class="crits" data-testid="critical-${j.key}">${g(ze)}</div>`:``;return`<li data-level="${Je(ue)}" data-slot="${j.key}" data-critical="${ze.length>0}"><div class="crow"><span class="cname">${j.name}</span><b>${Math.floor(ue)}%</b></div><div class="bar"><i style="width:${ue}%"></i></div>${mt}<div class="crow sub"><span class="cdots">${dt.map(je=>`<i data-state="${je.state}" title="DOT ${je.id}">${je.id}</i>`).join(``)+ct||(A(j.key)?`No DOTs`:`OK`)}</span><span>${rt===null?A(j.key)?`${le((100-ue)/100*j.seconds)} for one DOT`:``:`${le(rt)} left`}</span></div></li>`}).join(``)),a(`assignBtn`).disabled=!n||t(y),_(`assignLabel`,`ASSIGN DOT ${y.id}`),a(`recallBtn`).disabled=!y.assignment&&y.state!==`stranded`;let be=L(y);a(`sendBtn`).disabled=!!be,a(`sendBtn`).dataset.level=be?``:`ready`,a(`sendBtn`).title=be,_(`sendLabel`,y.state===`charging`&&y.assignment?`SEND NOW ${Math.floor(y.battery*100)}%`:`SEND NOW`),a(`recallAllBtn`).disabled=!r.dots.some(j=>j.assignment),a(`bayBtn`).dataset.level=r.online?`on`:`off`,a(`bayBtn`).setAttribute(`aria-pressed`,String(r.online)),_(`bayLabel`,r.online?`BAY ONLINE`:`BAY OFFLINE`),_(`caption`,`DIAGNOSTIC AND OPERATIONAL TECHNICIANS \xB7 REPAIRS${r.speed>1?` \xB7 DEMO CLOCK \xD7${r.speed}`:``}`),st(),lt(y,n),ot(),et(),tt(),nt()}let Qe=0,Ze=()=>({online:r.online,batterySeconds:X,dots:r.dots.map(({id:e,state:n,battery:i,assignment:c,location:B,beamTo:y,beamLeft:ce},re)=>({id:e,state:n,battery:i,assignment:c,location:B,beamTo:y,beamLeft:ce,outOfAction:t(r.dots[re])})),components:F.map(e=>({key:e.key,name:e.name,integrity:r.integrity[e.key],seconds:e.seconds,left:u(e.key)})),bayCritical:G(),stationRepair:f()});function ot(){typeof ge>`u`||Ee.now()-Qe<500||(Qe=Ee.now(),ge.write(Ze()))}function _e(){let e=typeof ge>`u`?null:ge.read();if(!e)return!1;let n=new Set(F.map(c=>c.key)),i=c=>c===`bay`||n.has(c);for(let c of e.components)n.has(c.key)&&Number.isFinite(c.integrity)&&(r.integrity[c.key]=te(c.integrity,0,100));return r.dots.forEach((c,B)=>{let y=e.dots[B];!y||![`ready`,`charging`,`beaming`,`repairing`,`stranded`].includes(y.state)||Object.assign(c,{state:y.state,battery:te(Number(y.battery)||0,0,1),assignment:n.has(y.assignment)?y.assignment:``,location:i(y.location)?y.location:`bay`,beamTo:i(y.beamTo)?y.beamTo:``,beamLeft:Math.max(0,Number(y.beamLeft)||0)})}),r.online=e.online!==!1,r.stationDrones=!!e.stationRepair,a(`componentList`).dataset.key=``,!0}he(`pagehide`,()=>{typeof ge<`u`&&ge.writeClosed(Ze())}),he(`pageshow`,e=>{!e.persisted||!_e()||(C(`Resumed from the last DOT Bay report.`),ae())});function st(){let e=f();if(a(`stationPanel`).hidden=!e,!e)return;_(`stationChip`,`\xD7${e.multiplier}`),_(`stationNote`,`${e.stationName} \xB7 not under crew control`);let n=a(`stationList`),i=JSON.stringify(e.systems.map(c=>[c.key,c.units,Math.floor(r.integrity[c.key])]));n.dataset.key!==i&&(n.dataset.key=i,n.innerHTML=e.systems.map(c=>`<li data-station-slot="${c.key}"><span class="cname">${c.name}</span><span class="sunits">${c.units} unit${c.units===1?``:`s`}</span><b>${c.percentPerSecond.toFixed(2)}%/s</b></li>`).join(``)||`<li class="sidle">Standing by: nothing to repair.</li>`)}function lt(e,n){let i,c,B=r.dots.filter(y=>y.state===`stranded`);r.online?e.state===`repairing`?(i=`DOT ${e.id} repairing ${m$3(e.location).name} \xB7 ${le(e.battery*X)} of battery left \xB7 repair done in ${le(u(e.location))}.`,c=`busy`):e.state===`beaming`?(i=`DOT ${e.id} ${e.beamTo===`bay`?`beaming home`:`beaming to ${m$3(e.beamTo).name}`} \xB7 ${le(e.beamLeft)}.`,c=`busy`):t(e)?(i=`DOT ${e.id} out of action: ${de.text(`dot-count-halved`).toLowerCase()} until the bay is fully repaired.`,c=`bad`):e.state===`charging`?(i=e.assignment?`DOT ${e.id} charging \xB7 back to ${m$3(e.assignment).name} in ${le((1-e.battery)*H)}${e.battery>=P?`, or Send Now`:` \xB7 Send Now from ${Math.round(P*100)}%`}.`:`DOT ${e.id} charging \xB7 full in ${le((1-e.battery)*H)}.`,c=`warn`):n?(i=`${n} component${n===1?``:`s`} damaged. Assign DOT ${e.id} to one.${f()?` Station drones from ${O} at work.`:``}`,c=`warn`):(i=`All components at full integrity. DOTs standing by.`,c=`ok`):(i=B.length?`Bay offline \xB7 ${B.length} DOT${B.length===1?``:`s`} standing by with empty batteries.`:`Bay offline: no charging and no transporter.`,c=`bad`),_(`advisory`,i),a(`advisory`).dataset.level=c}function et(){if(!a(`assignDialog`).open)return;let e=M();_(`assignTitle`,`ASSIGN DOT ${e.id}`),_(`assignStatus`,e.assignment?`Now assigned to ${m$3(e.assignment).name}. Pick another to reassign.`:`Battery ${Math.round(e.battery*100)}% \xB7 ${xe(e).toLowerCase()}.`);let n=JSON.stringify([e.id,e.assignment,F.map(c=>[Math.floor(r.integrity[c.key]),W(c.key).length,b(c.key),x(c.key)?.units??0])]),i=a(`assignGrid`);i.dataset.key!==n&&(i.dataset.key=n,i.innerHTML=F.filter(c=>A(c.key)).sort((c,B)=>r.integrity[c.key]-r.integrity[B.key]).map(c=>{let B=W(c.key).length,y=e.assignment===c.key,ce=u(c.key,y?B:B+1),re=x(c.key),ye=re?` \xB7 station drones \xD7${re.units}`:``,be=b(c.key).length?`<span class="crits">${g(b(c.key))}</span>`:``;return`<button type="button" class="assign" data-component="${c.key}" aria-pressed="${y}" data-level="${Je(r.integrity[c.key])}"><span>${c.name}</span><b>${Math.floor(r.integrity[c.key])}%</b>${be}<small>${B} DOT${B===1?``:`s`} on it${ye} \xB7 ${y?``:`with this one: `}${le(ce)}</small></button>`}).join(``)||`<p class="placeholder">Nothing needs repair.</p>`,i.querySelectorAll(`[data-component]`).forEach(c=>c.onclick=()=>d(c.dataset.component)))}function tt(){if(!a(`diagnosticsDialog`).open)return;a(`dotRows`).innerHTML=r.dots.map(n=>`<tr><td>DOT ${n.id}</td><td>${xe(n)}</td><td>${Math.round(n.battery*100)}%</td><td>${n.assignment?m$3(n.assignment).name:`—`}</td></tr>`).join(``);let e=[[`POWER`,`${$().toFixed(1)} of ${D.toFixed(1)} PU`],[`IDLE`,`${k.toFixed(1)} PU`],[`PER DOT CHARGING`,`${S.toFixed(1)} PU`],[`BATTERY`,`${le(X)} of repair`],[`CHARGE`,`${le(H)} empty to full`],[`TRANSPORT`,`${J} s each way`],[`OUT OF ACTION`,String(r.dots.filter(t).length)],[`BAY CRITICAL`,G().length?G().map(n=>l$3(de.text(n))).join(`; `):`None`],[`STATION DRONES`,f()?`${O} \xD7${Q} \xB7 ${f().systems.reduce((n,i)=>n+i.units,0)} units (not under crew control)`:`None`]];a(`diagnostics`).innerHTML=e.map(([n,i])=>`<div><dt>${n}</dt><dd>${i}</dd></div>`).join(``)}me.wireDialogs(),a(`assignBtn`).onclick=()=>{a(`assignGrid`).dataset.key=``,me.openDialog(`assignDialog`),et()},a(`sendBtn`).onclick=s,a(`recallBtn`).onclick=v,a(`recallAllBtn`).onclick=N,a(`bayBtn`).onclick=h,a(`diagnosticsBtn`).onclick=()=>(me.openDialog(`diagnosticsDialog`),tt()),a(`demoComponent`).innerHTML=F.map(e=>`<option value="${e.key}">${e.name}</option>`).join(``);let Pe=me.fieldForm(a(`menuDialog`),{integrity:{title:`INTEGRITY`,unit:`%`,decimals:0,value:100,format:e=>e+`%`,validate:e=>e>=0&&e<=100?null:`Enter 0 to 100%.`}},{onChange(e,n){let i=a(`demoComponent`).value;r.integrity[i]=n,C(`${m$3(i).name} at ${n}% integrity.`),ae()}});a(`demoComponent`).onchange=()=>{Pe.values.integrity=Math.floor(r.integrity[a(`demoComponent`).value]),Pe.paint()},a(`demoRandom`).onclick=()=>{let e=F[Math.floor(Math.random()*F.length)];r.integrity[e.key]=Math.max(0,Math.round(r.integrity[e.key]-20-Math.random()*40)),C(`${e.name} damaged: ${r.integrity[e.key]}% integrity.`),a(`demoComponent`).value=e.key,a(`demoComponent`).onchange(),ae()},a(`demoStation`).onchange=()=>{r.stationDrones=a(`demoStation`).checked,C(r.stationDrones?`Docked at ${O}: its repair drones are at work.`:`Station repair drones withdrawn.`),ae()},p.querySelectorAll(`[data-speed]`).forEach(e=>e.onclick=()=>(r.speed=Number(e.dataset.speed),ae()));function qe(e){a(`menuMain`).hidden=e!==`main`,a(`demoControls`).hidden=e!==`demo`,a(`menuBack`).hidden=e===`main`,_(`menuTitle`,e===`main`?`MENU`:`DEMO CONTROLS`),Pe.closePad()}a(`menuBtn`).onclick=()=>(qe(`main`),me.openDialog(`menuDialog`)),a(`openDemoControls`).onclick=()=>{a(`demoComponent`).onchange(),qe(`demo`),nt()},a(`menuBack`).onclick=()=>qe(`main`),a(`resetDemo`).onclick=()=>{r=ie(),a(`componentList`).dataset.key=``,a(`menuDialog`).close(),C(`Demo reset.`),ae()};function nt(){!a(`menuDialog`).open||a(`demoControls`).hidden||(p.querySelectorAll(`[data-speed]`).forEach(e=>e.setAttribute(`aria-pressed`,String(Number(e.dataset.speed)===r.speed))),a(`demoStation`).checked=r.stationDrones)}de.page([...new Set(Object.values(I).flat()),`repair`]),de.onChange(()=>{ne(),a(`componentList`).dataset.key=``,a(`assignGrid`).dataset.key=``,ae()}),_e()&&C(`Resumed from the last DOT Bay report.`),ne(),ae(),Ge(()=>{for(let e=0;e<r.speed;e++)U(w);De()||ae()},w*1e3);let at=()=>{Xe(),Ue(at)};Ue(at),me.startClock(),me.guardTouch(),ve.DotBay={state:()=>structuredClone(m(l({},r),{power:$()})),step(e){for(let n=0;n<e-1e-9;n+=w)U(w);ae(),Xe()},set(e){Object.assign(r,e),ae()},COMPONENTS:F,BATTERY_S:X,CHARGE_S:H,BEAM_S:J,SEND_MIN:P,IDLE_PU:k,CHARGE_PU:S,MAX_PU:D}})(),ve.DotBay!==void 0&&(Le=ve.DotBay),{ConsoleUI:[()=>me,a=>{me=a}],Habitability:[()=>Me,a=>{Me=a}],DotBayReport:[()=>ge,a=>{ge=a}],QuickSwitch:[()=>Ne,a=>{Ne=a}],FullscreenMenu:[()=>Be,a=>{Be=a}],AppShell:[()=>Ie,a=>{Ie=a}],DemoCombat:[()=>de,a=>{de=a}],replaying:[()=>De,a=>{De=a}],DotBay:[()=>Le,a=>{Le=a}]}}export{At as background,Mt as css,Dt as folder,Nt as markup,Lt as rootAttributes,It as run,Bt as scripts,Ot as slug,$t as webgl};