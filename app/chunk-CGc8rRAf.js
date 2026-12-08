import{n as m,t as l}from"./main-3FGQLQWZ.js";var ot=`LifeSupport`;var st=`lifesupport`;var lt=!0;var dt=!1;var ct={class:`life`};var pt=`/* Shared/console.css */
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

/* LifeSupport/styles.css */
/* Life Support Control. The shared console look is in ../Shared/console.css; this adds the system schematic (in
   the drawing style of Battery, Reactor and Docking Control), the atmosphere and systems panels, and the dialogs.
   Landscape only. The NON-HABITABLE notice comes from ../Shared/habitability.js. */
:root { --left-w: 17rem; --right-w: 17rem; --advisory-h: 2.4rem; --station: #c5a8f0; }
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.thead h2, .thead small { white-space: nowrap; }
.thead { gap: 0.6rem; }
.life-state span { white-space: nowrap; }
/* Levels: ok green, degraded or danger amber, lost red, station violet, busy cyan. */
[data-level="ok"]:is(.life-state, .chip, b, dd) { color: var(--green); }
[data-level="degraded"]:is(.life-state, .chip, b, dd), [data-level="danger"]:is(.life-state, .chip, b, dd) { color: var(--amber); }
[data-level="lost"]:is(.life-state, .chip, b, dd) { color: #ff8f9b; }
[data-level="station"]:is(.chip, b, dd) { color: var(--station); }
[data-level="busy"]:is(.chip, b, dd) { color: var(--cyan); }
dd[data-level="freezing"], dd[data-level="cold"] { color: #8fd0ff; }
dd[data-level="warm"] { color: var(--amber); }
dd[data-level="hot"] { color: #ff8f9b; }

.mps-console.life {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 System schematic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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
.s-value.big { font-size: 34px; }
.s-value-sm { fill: #e8fff8; font-size: 16px; font-weight: 600; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-caption.state { font-size: 15px; font-weight: 600; letter-spacing: 2px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; transition: stroke 0.4s; }
.s-backing { fill: rgba(2, 8, 18, 0.84); stroke: var(--edge-soft); stroke-width: 1.5; }
.s-divider { stroke: var(--edge-soft); stroke-width: 1.5; }
.lamp { fill: #3d4f63; }
.duct { fill: none; stroke: #1b3d60; stroke-width: 18; stroke-linejoin: round; }
.s-stream { fill: none; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 10 16; transition: opacity 0.3s; }
.s-stream.station { stroke: var(--station); filter: drop-shadow(0 0 4px var(--station)); }
.s-stream.power { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
.s-stream.air { stroke: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.s-stream.grav { stroke: #8fa8ff; filter: drop-shadow(0 0 4px #6f8fff); }
.s-stream.idle { opacity: 0; }
/* Box states light the lamp and the state caption. */
#stationBox[data-state="on"] .lamp { fill: var(--station); filter: drop-shadow(0 0 5px var(--station)); }
#stationBox[data-state="on"] .state { fill: #e0d0ff; }
#stationBox[data-state="on"] .s-shell { stroke: rgba(197, 168, 240, 0.8); }
#shipBox[data-state="on"] .lamp { fill: var(--cyan); filter: drop-shadow(0 0 5px var(--cyan)); }
#shipBox[data-state="on"] .state { fill: var(--cyan); }
#plantBox[data-state="on"] .lamp { fill: var(--green); filter: drop-shadow(0 0 5px var(--green)); }
#plantBox[data-state="on"] .state { fill: var(--green); }
#plantBox[data-state="weak"] .lamp { fill: var(--amber); filter: drop-shadow(0 0 5px var(--amber)); }
#plantBox[data-state="weak"] .state, #plantBox[data-state="weak"] #plantEffect { fill: var(--amber); }
#plantBox[data-state="standby"] .state { fill: var(--station); }
#plantBox[data-state="off"] .lamp { fill: #ff5968; }
#plantBox[data-state="off"] .state { fill: #ff8f9b; }
#plantBox[data-state="off"] .s-shell { stroke: rgba(255, 90, 100, 0.7); }
.unit-label { fill: #cfe3f5; font-size: 12px; letter-spacing: 0.6px; }
.unit-value { fill: var(--text); font-size: 13px; font-weight: 600; }
.unit-track { fill: rgba(90, 140, 190, 0.22); }
.unit-fill { fill: var(--green); transition: width 0.3s; }
.unit[data-state="on"] .lamp { fill: var(--green); filter: drop-shadow(0 0 4px var(--green)); }
.unit[data-state="weak"] .lamp { fill: var(--amber); filter: drop-shadow(0 0 4px var(--amber)); }
.unit[data-state="weak"] .unit-fill { fill: var(--amber); }
.unit[data-state="off"] .lamp { fill: #ff5968; }
.unit[data-state="off"] .unit-value { fill: #ff8f9b; }
#unit3 .unit-fill { fill: #8fa8ff; }
#cabinBox .state { fill: var(--green); }
#cabinBox[data-state="degraded"] .state, #cabinBox[data-state="danger"] .state { fill: var(--amber); }
#cabinBox[data-state="degraded"] .s-shell, #cabinBox[data-state="danger"] .s-shell { stroke: rgba(255, 182, 72, 0.8); }
#cabinBox[data-state="lost"] .state { fill: #ff8f9b; }
#cabinBox[data-state="lost"] .s-shell { stroke: var(--red); }
#cabinTempValue[data-band="cold"], #cabinTempValue[data-band="freezing"] { fill: #8fd0ff; }
#cabinTempValue[data-band="warm"] { fill: var(--amber); }
#cabinTempValue[data-band="hot"] { fill: #ff8f9b; }
#gravityBox[data-state="on"] .s-shell { stroke: rgba(143, 168, 255, 0.8); }
#gravityBox[data-state="off"] #gravityValue { fill: var(--amber); }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.atmosphere, .systems { width: 100%; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.7rem; padding: 0.9rem 1rem 1rem; }
.rows div { padding: 0.38rem 0; }
.rows dt { flex: none; }
.rows dd { min-width: 0; overflow-wrap: anywhere; text-align: right; font-size: 0.8rem; }
.gas, .group { display: grid; gap: 0.4rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--edge-soft); }
.ghead { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; }
.ghead b { font-size: 0.95rem; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
.sub { font-size: 0.64rem; color: var(--muted); letter-spacing: 0.03em; }
.meter { position: relative; height: 0.55rem; border-radius: 1rem; background: rgba(90, 140, 190, 0.22); }
.meter i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 1rem; background: var(--green); box-shadow: 0 0 0.5rem var(--green); transition: width 0.3s; }
.meter .mark { position: absolute; top: -0.25rem; bottom: -0.25rem; width: 2px; background: var(--amber); }
.gas[data-level="degraded"] .meter i, .gas[data-level="danger"] .meter i { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }
.gas[data-level="lost"] .meter i { background: var(--red); box-shadow: 0 0 0.5rem var(--red); }
.gas[data-level="ok"] b { color: var(--text); }
.gas[data-level="degraded"] b, .gas[data-level="danger"] b { color: var(--amber); }
.gas[data-level="lost"] b { color: #ff8f9b; }
.effect-bar i[data-level="warn"] { background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }
.effect-bar i[data-level="bad"] { background: var(--red); box-shadow: 0 0 0.5rem var(--red); }
.grav-bar i { background: linear-gradient(90deg, #4a6cff, #8fb0ff); box-shadow: 0 0 0.5rem #6f8fff; }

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
.advisory[data-level="busy"] { color: var(--station); border-color: rgba(197, 168, 240, 0.5); }
.dock button { min-width: 6rem; }
.dock button[data-level="on"] { color: var(--green); }
.dock button[data-level="on"] .ring { border-color: var(--green); background: radial-gradient(circle, rgba(30, 120, 80, 0.7), rgba(4, 28, 18, 0.85)); box-shadow: 0 0 1.1rem rgba(79, 224, 141, 0.45), inset 0 0 0.8rem rgba(79, 224, 141, 0.3); }
.dock button[data-level="off"] { color: #ff8f9b; }
.dock button[data-level="off"] .ring { border-color: rgba(255, 90, 90, 0.7); background: radial-gradient(circle, rgba(110, 24, 30, 0.7), rgba(28, 6, 8, 0.85)); box-shadow: 0 0 1rem rgba(255, 70, 85, 0.35); }
.dock button[data-level="station"] { color: var(--station); }
.dock button[data-level="station"] .ring { border-color: var(--station); box-shadow: 0 0 1rem rgba(197, 168, 240, 0.4); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.thermo { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1rem; padding: 0.6rem 0 1rem; text-align: center; }
.thermo b { display: block; font-size: 2.4rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; }
#diagnosticsDialog { width: min(44rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.seg button[aria-pressed="true"] { background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.7rem rgba(40, 130, 255, 0.5); }

/* Critical damage (Combat, Beta9): the banner at the top of the Systems panel (the live console's). */
.crit-banner { margin: 0.4rem 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: rgba(255, 79, 79, 0.14); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
`;var mt=`<!-- The life support system: what feeds it (the station over the umbilical, or ship power) on the left, the plant
     in the middle, and what it supplies (the cabin's air and temperature, and gravity) on the right. -->
<svg id="schematic" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The station feed and ship power supply the life support plant, which supplies the cabin air and gravity">
  <!-- Ducts and their streams -->
  <path d="M260 175H310V255H355" class="duct"/>
  <path id="stationStream" d="M260 175H310V255H355" class="s-stream station idle"/>
  <path d="M260 480H310V420H355" class="duct"/>
  <path id="shipStream" d="M260 480H310V420H355" class="s-stream power idle"/>
  <path d="M645 255H692V215H740" class="duct"/>
  <path id="airStream" d="M645 255H692V215H740" class="s-stream air idle"/>
  <path d="M645 445H692V500H740" class="duct"/>
  <path id="gravityStream" d="M645 445H692V500H740" class="s-stream grav idle"/>

  <!-- Station feed -->
  <g id="stationBox" class="box">
    <text class="s-label" x="140" y="58" text-anchor="middle">STATION FEED</text>
    <rect x="20" y="70" width="240" height="210" rx="18" class="s-shell"/>
    <circle cx="52" cy="104" r="9" class="lamp"/>
    <text id="feedState" class="s-caption state" x="70" y="110">\u2014</text>
    <text class="s-caption" x="140" y="140" text-anchor="middle">OVER THE UMBILICAL</text>
    <line x1="40" y1="156" x2="240" y2="156" class="s-divider"/>
    <text class="s-caption" x="44" y="186">AIR</text><text id="feedAir" class="s-value-sm" x="236" y="186" text-anchor="end">\u2014</text>
    <text class="s-caption" x="44" y="220">HEAT</text><text id="feedHeat" class="s-value-sm" x="236" y="220" text-anchor="end">\u2014</text>
    <text class="s-caption" x="44" y="254">POWER</text><text id="feedPower" class="s-value-sm" x="236" y="254" text-anchor="end">\u2014</text>
  </g>
  <!-- Ship power -->
  <g id="shipBox" class="box">
    <text class="s-label" x="140" y="388" text-anchor="middle">SHIP POWER</text>
    <rect x="20" y="400" width="240" height="160" rx="18" class="s-shell"/>
    <circle cx="52" cy="434" r="9" class="lamp"/>
    <text id="shipState" class="s-caption state" x="70" y="440">\u2014</text>
    <text class="s-caption" x="140" y="478" text-anchor="middle">FROM THE SHIP BUS</text>
    <text id="shipPower" class="s-value big" x="140" y="530" text-anchor="middle">\u2014</text>
  </g>
  <!-- The plant -->
  <g id="plantBox" class="box">
    <text class="s-label" x="500" y="128" text-anchor="middle">LIFE SUPPORT PLANT</text>
    <rect x="355" y="140" width="290" height="400" rx="18" class="s-shell"/>
    <circle cx="387" cy="174" r="9" class="lamp"/>
    <text id="plantState" class="s-caption state" x="405" y="180">\u2014</text>
    <text class="s-caption" x="500" y="216" text-anchor="middle">EFFECTIVENESS</text>
    <text id="plantEffect" class="s-value big" x="500" y="252" text-anchor="middle">\u2014</text>
    <line x1="375" y1="272" x2="625" y2="272" class="s-divider"/>
    <g id="plantUnits"></g>
  </g>
  <!-- Cabin -->
  <g id="cabinBox" class="box">
    <text class="s-label" x="860" y="58" text-anchor="middle">CABIN</text>
    <rect x="740" y="70" width="240" height="300" rx="18" class="s-shell"/>
    <text class="s-caption" x="860" y="104" text-anchor="middle">AMBIENT TEMPERATURE</text>
    <text id="cabinTempValue" class="s-value big" x="860" y="144" text-anchor="middle">\u2014</text>
    <line x1="760" y1="166" x2="960" y2="166" class="s-divider"/>
    <text class="s-caption" x="764" y="200">OXYGEN</text><text id="cabinO2" class="s-value-sm" x="956" y="200" text-anchor="end">\u2014</text>
    <text class="s-caption" x="764" y="236">CO\u2082</text><text id="cabinCO2" class="s-value-sm" x="956" y="236" text-anchor="end">\u2014</text>
    <text class="s-caption" x="764" y="272">CO</text><text id="cabinCO" class="s-value-sm" x="956" y="272" text-anchor="end">\u2014</text>
    <line x1="760" y1="294" x2="960" y2="294" class="s-divider"/>
    <text id="cabinState" class="s-caption state" x="860" y="336" text-anchor="middle">\u2014</text>
  </g>
  <!-- Gravity -->
  <g id="gravityBox" class="box">
    <text class="s-label" x="860" y="428" text-anchor="middle">GRAVITY</text>
    <rect x="740" y="440" width="240" height="120" rx="18" class="s-shell"/>
    <text id="gravityValue" class="s-value big" x="860" y="500" text-anchor="middle">\u2014</text>
    <text id="gravityState" class="s-caption" x="860" y="534" text-anchor="middle">\u2014</text>
  </g>
  <text id="outside" class="s-caption" x="500" y="600" text-anchor="middle">OUTSIDE \xB7 SPACE</text>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">LIFE SUPPORT CONTROL</div>
    <div class="scan-caption" id="caption">ATMOSPHERE \xB7 TEMPERATURE \xB7 GRAVITY</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state life-state" id="stateBox" title="Habitability"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.4-7-10.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 16.6 12 21 12 21Z"/></svg><span id="state">\u2014</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: the air -->
<div class="col left">
  <section class="panel atmosphere" aria-label="Atmosphere">
    <div class="thead"><h2>ATMOSPHERE</h2><small id="habitability" class="chip">\u2014</small></div>
    <div class="gas" id="gasO2"><div class="ghead"><small>OXYGEN</small><b data-value>\u2014</b></div><div class="meter"><i data-fill></i><span class="mark" data-mark></span></div><small class="sub" data-note>\u2014</small></div>
    <div class="gas" id="gasCO2"><div class="ghead"><small>CARBON DIOXIDE</small><b data-value>\u2014</b></div><div class="meter"><i data-fill></i><span class="mark" data-mark></span></div><small class="sub" data-note>\u2014</small></div>
    <div class="gas" id="gasCO"><div class="ghead"><small>CARBON MONOXIDE</small><b data-value>\u2014</b></div><div class="meter"><i data-fill></i><span class="mark" data-mark></span></div><small class="sub" data-note>\u2014</small></div>
    <dl class="rows">
      <div><dt>NON-HABITABLE IN</dt><dd id="timeLeft">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: the systems -->
<div class="col right">
  <section class="panel systems" aria-label="Life support systems">
    <div class="thead"><h2>SYSTEMS</h2><small id="sourceChip" class="chip">\u2014</small></div>
    <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
    <dl class="rows">
      <div><dt>SOURCE</dt><dd id="sourceRow">\u2014</dd></div>
      <div><dt>POWER DRAW</dt><dd id="drawRow">\u2014</dd></div>
      <div><dt>SHIP PLANT</dt><dd id="plantRow">\u2014</dd></div>
    </dl>
    <div class="group"><div class="ghead"><small>EFFECTIVENESS</small><b id="effectRow">\u2014</b></div><div class="bar effect-bar"><i id="effectFill"></i></div><small class="sub" id="effectNote">\u2014</small></div>
    <div class="group"><div class="ghead"><small>GRAVITY</small><b id="gravityRow">\u2014</b></div><div class="bar grav-bar"><i id="gravityFill"></i></div><small class="sub" id="gravityNote">\u2014</small></div>
    <dl class="rows">
      <div><dt>CABIN</dt><dd id="cabinTemp">\u2014</dd></div>
      <div><dt>THERMOSTAT</dt><dd id="setpointRow">\u2014</dd></div>
      <div><dt>OUTSIDE</dt><dd id="outsideRow">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Life support functions">
  <button type="button" id="lifeBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.4-7-10.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 16.6 12 21 12 21Z"/></svg></span><span id="lifeLabel">LIFE SUPPORT ON</span></button>
  <button type="button" id="gravityBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13M7 11l5 5 5-5"/><path d="M4 20h16"/></svg></span><span id="gravityLabel">GRAVITY ON</span></button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="thermostatBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0Z"/><path d="M12 17v-6"/></svg></span>THERMOSTAT</button>
  <button type="button" id="diagnosticsBtn" aria-haspopup="dialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Thermostat -->
<dialog id="thermostatDialog" class="modal narrow" aria-labelledby="thermostatTitle">
  <div class="mhead"><h2 id="thermostatTitle">THERMOSTAT</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="thermo">
    <button type="button" id="setDown" class="icon-btn" aria-label="One degree cooler"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button>
    <div><b id="setpointValue">21 \xB0C</b><small>CABIN SETPOINT</small></div>
    <button type="button" id="setUp" class="icon-btn" aria-label="One degree warmer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button>
  </div>
  <p class="mnote">The cabin temperature the thermal regulator holds, from 16 to 26 \xB0C.</p>
</dialog>

<!-- Diagnostics -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fictional model; rates and limits are provisional gameplay values.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Station feed over the umbilical, damage to the plant, and the demo clock</span></button>
    <button type="button" id="resetDemo"><b>Reset demo</b><span>Docked with the umbilical connected, the plant on and undamaged, air and temperatures normal</span></button>
    <a href="../Docking/index.html" target="_blank" rel="noopener"><b>Docking Control</b><span>Where the umbilical is run out and retracted</span></a>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>STATION</h3>
        <label class="switch"><input type="checkbox" id="demoFeed"><span></span>Docked, umbilical connected</label>
        <p class="mnote">Stands in for Docking Control. While connected, the station feeds air, heat and gravity over the umbilical and the ship's plant is redundant.</p>
      </div>
      <div class="msection">
        <h3>SHIP PLANT</h3>
        <div class="field" data-field="damage"><div><small>DAMAGE</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <p class="mnote">Damage lowers the plant's effectiveness. Below 80% it cannot keep up with the crew and the air slowly gets worse.</p>
      </div>
      <div class="msection">
        <h3>DEMO CLOCK</h3>
        <div class="seg" role="group" aria-label="Demo clock"><button type="button" data-speed="1">\xD71</button><button type="button" data-speed="10">\xD710</button><button type="button" data-speed="60">\xD760</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var ut=[`Shared/console-ui.js`,`Shared/habitability.js`,`LifeSupport/lifesupport.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function gt(A){var pe=A.globals.window;A.globals.self;A.globals.globalThis;A.globals.top;A.globals.parent;var l$1=A.globals.document,Le=A.globals.location;A.globals.history;var fe=A.globals.localStorage,Me=A.globals.sessionStorage,he=A.globals.setTimeout,Ne=A.globals.setInterval,Be=A.globals.clearTimeout;A.globals.clearInterval;var De=A.globals.requestAnimationFrame;A.globals.cancelAnimationFrame;var ue=A.globals.addEventListener;A.globals.removeEventListener;A.globals.dispatchEvent;A.globals.open;A.globals.Audio;A.globals.AudioContext;A.globals.webkitAudioContext;A.globals.fetch;var Re=A.globals.performance,Ie=A.globals.Date,we=A.globals.MPS_CLOCK,Pe=A.globals.MPS_STATIONS,Fe=A.globals.MPS_DISPLAY;A.globals.module;A.globals.exports;A.globals.define;var ie,de,be,ke,Se,Ce,Ee,me;A.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var ie=(function(){"use strict";let a=e=>l$1.getElementById(e),N=(e,i,d)=>Math.min(d,Math.max(i,e)),K=()=>parseFloat(getComputedStyle(l$1.documentElement).fontSize)||16;function v(){G(),Ne(G,1e3)}let j=null;function F(e){let i=a(`notice`);i.textContent!==e&&(i.textContent=e),i.classList.add(`show`),Be(j),j=he(()=>i.classList.remove(`show`),4500)}let z=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,Z={LY:z,BKM:1e9,MKM:1e6,KM:1};function I(e){return e>=z*.01?`LY`:e>=1e9?`BKM`:e>=1e6?`MKM`:`KM`}function D(e){let i=I(e),d=e/Z[i];return(d>=100?d.toLocaleString(void 0,{maximumFractionDigits:0}):d.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:i===`LY`?3:1}))+` `+i}function q(e){let i=I(e),d=e/Z[i],g={LY:d===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[i];return d.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:i===`LY`?3:1})+` `+g}let B=e=>NavWorld.courseLabel(e),X=e=>NavWorld.turnLabel(Math.abs(e)<.05?0:e);function U(e,i){let{min:d,max:g,step:y}=i,c=i.value,E=Infinity,x=-Infinity,R=!1,O=!1;e.tabIndex=0,e.setAttribute(`role`,`slider`),e.setAttribute(`aria-orientation`,`vertical`),e.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let o=m=>e.querySelector(`.vs-`+m),w=m=>g===d?0:(m-d)/(g-d);function r(m){let S=y?Math.round((m-d)/y)*y+d:m;return N(+S.toFixed(6),Math.max(d,x),Math.min(g,E))}function n(){let m=w(c)*100;o(`thumb`).style.bottom=m+`%`,o(`fill`).style.height=m+`%`,o(`limit`).hidden=!(E<g),E<g&&(o(`limit`).style.height=(1-w(E))*100+`%`),o(`floor`).hidden=!(x>d),x>d&&(o(`floor`).style.height=w(x)*100+`%`),o(`value`).textContent=i.label?i.label(c):``,e.setAttribute(`aria-valuemin`,d),e.setAttribute(`aria-valuemax`,g),e.setAttribute(`aria-valuenow`,+c.toFixed(4)),e.setAttribute(`aria-valuetext`,i.format?i.format(c):String(c)),e.setAttribute(`aria-disabled`,String(R)),e.tabIndex=R?-1:0,e.querySelectorAll(`.vs-tick`).forEach(S=>S.classList.toggle(`current`,Math.abs(+S.dataset.value-c)<1e-6))}function u(m,S){if(m=r(m),m===c)return n();c=m,n(),S&&i.onInput?.(c)}function k(m){let S=o(`body`).getBoundingClientRect();u(d+N(1-(m.clientY-S.top)/S.height,0,1)*(g-d),!0)}e.addEventListener(`pointerdown`,m=>{R||(m.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(m.pointerId),O=!0,k(m))}),e.addEventListener(`pointermove`,m=>O&&k(m));for(let m of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(m,()=>O=!1);e.addEventListener(`keydown`,m=>{if(R)return;let S=i.keyStep||y,J={ArrowUp:S,ArrowRight:S,ArrowDown:-S,ArrowLeft:-S,PageUp:S*5,PageDown:-S*5};if(m.key in J)u(c+J[m.key],!0);else if(m.key===`Home`)u(d,!0);else if(m.key===`End`)u(g,!0);else return;m.preventDefault()});function P(m){o(`scale`).replaceChildren(...m.map(S=>{let J=l$1.createElement(`div`);return J.className=`vs-tick`+(S.label?` major`:``),J.style.bottom=w(S.value)*100+`%`,J.dataset.value=S.value,S.label&&J.append(Object.assign(l$1.createElement(`b`),{textContent:S.label})),J})),n()}return n(),{get value(){return c},set:m=>u(m,!1),setRange(m,S){d=m,g=S,c=r(c),n()},setLimit(m){m!==E&&(E=m,c=r(c),n())},setFloor(m){m!==x&&(x=m,c=r(c),n())},setDisabled(m){m!==R&&(R=m,n())},setTicks:P}}function L(e,i){let d=String(i.value??``),g=!0;e.innerHTML=`<div class="keypad"><div class="keypad-label">${i.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${i.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${i.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=e.querySelector(`[data-entry]`),c=e.querySelector(`.keypad-error`),E=()=>y.textContent=d||`0`;function x(o){c.textContent=``,o===`CLR`?d=``:o===`⌫`?d=g?``:d.slice(0,-1):o===`±`?i.signed&&(d=d.startsWith(`-`)?d.slice(1):`-`+d):(g&&(d=d.startsWith(`-`)&&i.signed?`-`:``),o===`.`?!d.includes(`.`)&&(i.decimals??3)>0&&(d+=d.replace(`-`,``)?`.`:`0.`):d.replace(/[-.]/g,``).length<10&&(!d.includes(`.`)||d.split(`.`)[1].length<(i.decimals??3))&&(d+=o)),g=!1,E()}let R=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,i.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];e.querySelector(`.keypad-keys`).replaceChildren(...R.map(o=>{if(!o)return l$1.createElement(`span`);let w=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:o});return w.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[o]||o),w.onclick=()=>x(o),o===`⌫`&&(w.style.gridColumn=`span 2`),w}));function O(){let o=Number(d),w=d===``||d===`-`||!Number.isFinite(o)?`Enter a number.`:i.validate?.(o);if(w)return c.textContent=w;i.onSave(o)}e.querySelector(`[data-save]`).onclick=O,e.querySelector(`[data-cancel]`).onclick=()=>i.onCancel(),e.onkeydown=o=>{if(/^[0-9.]$/.test(o.key))x(o.key);else if(o.key===`Backspace`)x(`⌫`);else if(o.key===`-`&&i.signed)x(`±`);else if(o.key===`Enter`)O();else return;o.preventDefault()},E(),e.querySelector(`[data-save]`).focus()}function Q(e,i,d={}){e.setAttribute(`inputmode`,`none`);let g=Object.assign(l$1.createElement(`div`),{className:`search-keys`,hidden:!0});g.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],c=g.querySelector(`.search-status`),E=()=>c.textContent=d.status?d.status():``;function x(n){let u=e.selectionStart??e.value.length,k=e.selectionEnd??e.value.length;e.setRangeText(n,u,k,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function R(){let n=e.selectionStart??e.value.length,u=e.selectionEnd??e.value.length;n===u&&n>0?e.setRangeText(``,n-1,u,`end`):n!==u&&e.setRangeText(``,n,u,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function O(n){if(n===`DONE`)return w();n===`CLEAR`?(e.value=``,e.dispatchEvent(new Event(`input`,{bubbles:!0}))):n===`⌫`?R():x(n===`SPACE`?` `:d.upper?n:n.toLowerCase())}g.querySelector(`.search-rows`).replaceChildren(...y.map(n=>{let u=Object.assign(l$1.createElement(`div`),{className:`search-row`});return u.replaceChildren(...[...n].map(k=>{let P=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:k===`SPACE`?``:k});return P.dataset.key=k,P.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[k]||k),k===`DONE`&&(P.className=`primary`),P.addEventListener(`pointerdown`,m=>m.preventDefault()),P.addEventListener(`mousedown`,m=>m.preventDefault()),P.onclick=()=>O(k),P})),u})),i.after(g);function o(){!g.hidden||d.enabled&&!d.enabled()||(i.hidden=!0,g.hidden=!1,E())}function w(){g.hidden=!0,i.hidden=!1,e.blur(),d.onDone?.()}return e.addEventListener(`focus`,o),e.addEventListener(`click`,o),e.addEventListener(`input`,()=>queueMicrotask(E)),e.addEventListener(`keydown`,n=>{n.key===`Enter`&&(n.preventDefault(),w())}),{show:o,hide:w,reset:()=>{g.hidden=!0,i.hidden=!1},element:g}}function ee(e){let i=a(e);i.open||i.showModal(),i.dispatchEvent(new Event(`opened`))}function _(){l$1.querySelectorAll(`[data-open]`).forEach(e=>e.onclick=()=>ee(e.dataset.open)),l$1.querySelectorAll(`dialog [data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),l$1.querySelectorAll(`dialog.modal`).forEach(e=>e.addEventListener(`click`,i=>{i.target===e&&e.close()}))}function re(e,i,{onChange:d}={}){let g=Object.fromEntries(Object.entries(i).map(([O,o])=>[O,o.value])),y=e.querySelector(`.fields-view`),c=l$1.createElement(`div`);c.hidden=!0,y.after(c);let E=y.querySelector(`[data-error]`);function x(){c.hidden=!0,y.hidden=!1}function R(){for(let[O,o]of Object.entries(i))e.querySelector(`[data-field="${O}"] [data-value]`).textContent=o.format(g[O])}for(let[O,o]of Object.entries(i))e.querySelector(`[data-field="${O}"] [data-edit]`).onclick=()=>{E.textContent=``,y.hidden=!0,c.hidden=!1,L(c,m(l({},o),{unit:typeof o.unit==`function`?o.unit():o.unit,value:g[O],onSave(w){g[O]=w,x(),R(),d?.(O,w)},onCancel:x}))};return e.addEventListener(`cancel`,O=>{c.hidden||(O.preventDefault(),x())}),e.addEventListener(`close`,x),R(),{values:g,paint:R,error:O=>E&&(E.textContent=O),closePad:x}}function t(e,i,d,g){let y=d,c=()=>e.querySelectorAll(`[${i}]`).forEach(E=>E.classList.toggle(`active`,E.getAttribute(i)===y));return e.querySelectorAll(`[${i}]`).forEach(E=>E.onclick=()=>{y=E.getAttribute(i),c(),g?.(y)}),c(),{get value(){return y}}}let p=e=>(e<0?`−`:``)+Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,M=e=>e.toLocaleString(void 0,{maximumFractionDigits:4});function V(e,i,d,g){let y=l$1.createElement(`canvas`);y.width=e*d,y.height=i*d;let c=y.getContext(`2d`);c.scale(d,d);let E=7,x=()=>((E=E*16807%2147483647)-1)/2147483646,R=c.createRadialGradient(e/2,i/2,0,e/2,i/2,Math.hypot(e,i)/2);R.addColorStop(0,`#061428`),R.addColorStop(1,`#01050c`),c.fillStyle=R,c.fillRect(0,0,e,i);for(let[w,r,n,u]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let k=c.createRadialGradient(w*e,r*i,0,w*e,r*i,n*Math.max(e,i));k.addColorStop(0,u),k.addColorStop(1,`rgba(0, 0, 0, 0)`),c.fillStyle=k,c.fillRect(0,0,e,i)}let O=Math.round(e*i/(g*g*5)),o=g/16;for(let w=0;w<O;w++){let r=x();c.fillStyle=`rgba(${200+x()*55}, ${210+x()*45}, 255, ${.15+r*r*.7})`,c.beginPath(),c.arc(x()*e,x()*i,(.3+r**3*1.2)*o,0,Math.PI*2),c.fill()}return y}function Y(e){let i=10**Math.floor(Math.log10(e)),d=e/i;return(d<=1?1:d<=2?2:d<=2.5?2.5:d<=5?5:10)*i}function T(e,i,d,g){if(![...e,...i].every(Number.isFinite))return null;let y=i[0]-e[0],c=i[1]-e[1],E=0,x=1,R=[-y,y,-c,c],O=[e[0],d-e[0],e[1],g-e[1]];for(let o=0;o<4;o++){if(R[o]===0){if(O[o]<0)return null;continue}let w=O[o]/R[o];if(R[o]<0?E=Math.max(E,w):x=Math.min(x,w),E>x)return null}return[e[0]+E*y,e[1]+E*c,e[0]+x*y,e[1]+x*c]}function $(e,i,{width:d,height:g,rem:y,avoid:c=[],keepClear:E=null}){let x=(o,w=400)=>`${w} ${o*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,R=[...l$1.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(o=>{let w=o.getBoundingClientRect();return{x:w.left,y:w.top,w:w.width,h:w.height}});for(let o of i)R.push({x:o.x-y*.45,y:o.y-y*.45,w:y*.9,h:y*.9});let O=y*1.05;i.sort((o,w)=>w.priority-o.priority),e.textAlign=`left`,e.textBaseline=`alphabetic`;for(let o of i){e.font=x(.84,500);let w=e.measureText(o.name).width;e.font=x(.76);let r=o.detail?e.measureText(o.detail).width:0,n=Math.max(w,r),u=o.detail?O*2:O,k=o.radius+y*.55,m=[[o.x+k,o.y-O*.75],[o.x-k-n,o.y-O*.75],[o.x-n/2,o.y-k-u],[o.x-n/2,o.y+k]].find(([oe,se])=>oe<y*.3||se<y*.3||oe+n>d-y*.3||se+u>g-y*.3||c.some(ne=>oe<ne.x+ne.w&&oe+n>ne.x&&se<ne.y+ne.h&&se+u>ne.y)||E&&!o.insideHub&&Math.hypot(N(E.cx,oe,oe+n)-E.cx,N(E.cy,se,se+u)-E.cy)<E.r?!1:!R.some(ne=>oe<ne.x+ne.w+y*.3&&oe+n+y*.3>ne.x&&se<ne.y+ne.h+y*.2&&se+u+y*.2>ne.y));if(!m)continue;let[S,J]=m,ge={x:S,y:J,w:n,h:u};R.push(ge),o.contact&&(o.contact.labelBox=ge),e.save(),e.shadowColor=`rgba(0, 0, 0, 0.9)`,e.shadowBlur=y*.35,e.font=x(.84,500),e.fillStyle=`#eef7ff`,e.fillText(o.name,S,J+O*.8),o.detail&&(e.font=x(.76),e.fillStyle=`#9fbad1`,e.fillText(o.detail,S,J+O*1.82)),e.restore()}}function h(){l$1.addEventListener(`contextmenu`,e=>{e.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&e.preventDefault()})}function G(){let e=new Ie,i=d=>String(d).padStart(2,`0`);a(`stardate`).textContent=`${e.getFullYear()+500}.${i(e.getMonth()+1)}.${i(e.getDate())}`,a(`clock`).textContent=`${i(e.getHours())}:${i(e.getMinutes())}:${i(e.getSeconds())}`}return{$:a,clamp:N,rem:K,say:F,units:Z,unitFor:I,formatDistance:D,distanceWords:q,courseLabel:B,turnLabel:X,verticalSlider:U,keypad:L,searchKeyboard:Q,openDialog:ee,wireDialogs:_,fieldForm:re,segmented:t,angleFormat:p,numberFormat:M,buildStarfield:V,niceStep:Y,clipSegment:T,placeLabels:$,guardTouch:h,paintClock:G,startClock:v}})();A.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`});var de=(function(){"use strict";let a=`xmps-demo-habitability`;function N(){try{let D=JSON.parse(fe.getItem(a)||`null`);return D&&typeof D.habitable==`boolean`?D:{habitable:!0}}catch{return{habitable:!0}}}function K(D,q=``){let B=N();if(!(B.habitable===D&&(D||B.cause===q))){try{fe.setItem(a,JSON.stringify({habitable:D,cause:q,at:Ie.now()}))}catch{}z()}}let v=null,j=null;function F(){let D=l$1.createElement(`style`);D.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,l$1.head.append(D),v=l$1.createElement(`div`),v.className=`non-habitable`,v.id=`nonHabitable`,v.setAttribute(`role`,`alertdialog`),v.setAttribute(`aria-modal`,`true`),v.setAttribute(`aria-labelledby`,`nonHabitableTitle`),v.hidden=!0,v.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,l$1.body.append(v)}function z(){if(!v)return;let D=N();if(v.hidden=D.habitable,v.querySelector(`#nonHabitableCause`).textContent=D.cause?D.cause.toUpperCase():``,v.querySelectorAll(`button, a`).forEach(q=>q.remove()),j){let q=Object.assign(l$1.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});q.onclick=j,v.append(q)}else v.append(Object.assign(l$1.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));D.habitable||l$1.querySelectorAll(`dialog[open]`).forEach(q=>q.close())}let Z=!1;function I({onRestart:D}={}){j=D||j,v||F(),Z||(Z=!0,ue(`storage`,q=>{(q.key===a||q.key===null)&&z()})),z()}return l$1.currentScript?.hasAttribute(`data-watch`)&&(l$1.body?I():ue(`DOMContentLoaded`,()=>I())),{KEY:a,read:N,report:K,watch:I}})();A.script(`LifeSupport/lifesupport.js`,{src:`lifesupport.js?v=20261109`});var be=()=>typeof we==`object`&&!!we&&we.replaying;(function(){"use strict";let{$:a,say:N,clamp:K,numberFormat:v}=ie,j=.1,F={o2:{name:`Oxygen`,nominal:21,worse:-1,degraded:19.5,danger:16,lethal:10,scale:[0,25],unit:`%`,digits:1,cause:`Oxygen exhausted`},co2:{name:`Carbon dioxide`,nominal:.4,worse:1,degraded:1,danger:3,lethal:8,scale:[0,10],unit:`%`,digits:2,cause:`Carbon dioxide poisoning`},co:{name:`Carbon monoxide`,nominal:2,worse:1,degraded:35,danger:200,lethal:800,scale:[0,1e3],unit:`ppm`,digits:0,cause:`Carbon monoxide poisoning`}},z=600,Z=Object.fromEntries(Object.entries(F).map(([s,b])=>[s,Math.abs(b.lethal-b.nominal)/z])),I=1.25,D=2,q=.08,B=.04,X=-20,U=-270,L=12,Q=.2,ee=2,_=3,re=()=>({station:!0,plantOn:!0,gravityOn:!0,damage:0,setpoint:21,speed:1,o2:F.o2.nominal,co2:F.co2.nominal,co:F.co.nominal,g:1,cabin:21,lost:!1,cause:``,time:0}),t=re(),p=()=>K((100-t.damage)/100,0,1),M=()=>t.station?D:t.plantOn?I*p():0,V=()=>t.station?1:t.plantOn?p():0,Y=()=>t.station?L:U,T=()=>t.cabin,$=()=>(t.plantOn?ee:0)+(t.gravityOn?_:0),h=(s,b=t[s])=>{let f=F[s],C=H=>f.worse<0?b<H:b>H;return C(f.lethal)?`lost`:C(f.danger)?`danger`:C(f.degraded)?`degraded`:`ok`},G={ok:0,degraded:1,danger:2,lost:3},e=()=>t.lost?`lost`:Object.keys(F).map(s=>h(s)).reduce((s,b)=>G[b]>G[s]?b:s,`ok`);function i(){let s=1-M();return s<=0?null:Math.min(...Object.entries(F).map(([b,f])=>Math.abs(f.lethal-t[b])/(Z[b]*s)))}function d(s){if(t.lost)return;t.time+=s;let b=1-M();for(let[te,le]of Object.entries(F)){let ae=le.worse*Z[te]*b*s;t[te]=b>0?t[te]+ae:le.worse<0?Math.min(le.nominal,t[te]+ae):Math.max(le.nominal,t[te]+ae)}let f=q*V(),C=Y(),H=t.cabin;H-=B*Math.min(1,Math.max(0,H-C)/30)*s,H<t.setpoint?H=Math.min(t.setpoint,H+f*s):H>t.setpoint&&(H=Math.max(t.setpoint,H-f*s)),t.cabin=Math.max(C,H),t.g=t.gravityOn?Math.min(1,t.g+Q*s):Math.max(0,t.g-Q*s);let W=Object.entries(F).find(([te])=>h(te)===`lost`);(W||T()<=X)&&g(W?W[1].cause:`Cabin frozen`)}function g(s){t.lost=!0,t.cause=s,de.report(!1,s),S()}function y(){t.lost||(t.plantOn=!t.plantOn,t.plantOn?N(t.station?`Ship life support on. Redundant while the station feeds us.`:`Ship life support on.`):N(t.station?`Ship life support off. The station is feeding us over the umbilical.`:`Ship life support OFF. Nothing is supplying the air.`),S())}function c(){t.lost||(t.gravityOn=!t.gravityOn,N(t.gravityOn?`Gravity on. Ramping to 1 g.`:`Gravity off. Ramping to zero g.`),S())}function E(s){t.setpoint=K(Math.round(s),16,26),S()}let x=(s,b,f)=>{let C=l$1.createElementNS(`http://www.w3.org/2000/svg`,s);for(let[H,W]of Object.entries(b))C.setAttribute(H,W);return f&&(C.textContent=f),C},R=[`O₂ GENERATOR`,`CO₂ SCRUBBER`,`THERMAL REGULATOR`,`GRAVITY GENERATOR`];R.forEach((s,b)=>{let f=292+b*60,C=x(`g`,{class:`unit`,id:`unit`+b});C.append(x(`rect`,{x:371,y:f,width:258,height:48,rx:9,class:`s-backing`}),x(`circle`,{cx:389,cy:f+17,r:6,class:`lamp`}),x(`text`,{class:`unit-label`,x:403,y:f+22},s),x(`text`,{class:`unit-value`,x:619,y:f+22,"text-anchor":`end`},`—`),x(`rect`,{x:383,y:f+32,width:234,height:6,rx:3,class:`unit-track`}),x(`rect`,{x:383,y:f+32,width:234,height:6,rx:3,class:`unit-fill`})),a(`plantUnits`).append(C)});let O=s=>s<5?`freezing`:s<17?`cold`:s<=25?`ok`:s<=30?`warm`:`hot`,o={stationStream:0,shipStream:0,airStream:0,gravityStream:0},w=Re.now();function r(){let s=Re.now(),b=Math.min(.25,(s-w)/1e3),f=!t.lost,C=p();w=s;let H={stationStream:f&&t.station,shipStream:f&&!t.station&&$()>0,airStream:f&&M()>0,gravityStream:f&&t.gravityOn};for(let[ae,ce]of Object.entries(H))a(ae).classList.toggle(`idle`,!ce),o[ae]-=(ce?50:0)*b,a(ae).style.strokeDashoffset=o[ae];let W=(ae,ce)=>a(ae).textContent!==ce&&(a(ae).textContent=ce);a(`stationBox`).dataset.state=t.station?`on`:`off`,W(`feedState`,t.station?`CONNECTED`:`NOT CONNECTED`),W(`feedAir`,t.station?`SUPPLYING`:`—`),W(`feedHeat`,t.station?`SUPPLYING`:`—`),W(`feedPower`,t.station?`${$().toFixed(1)} PU`:`—`);let te=t.station?0:$();a(`shipBox`).dataset.state=te>0?`on`:`off`,W(`shipState`,t.station?`STATION SUPPLYING`:te>0?`SUPPLYING`:`NOTHING DRAWN`),W(`shipPower`,`${te.toFixed(1)} PU`),a(`plantBox`).dataset.state=t.plantOn?C<.8?`weak`:`on`:t.station?`standby`:`off`,W(`plantState`,t.station?t.plantOn?`ON · REDUNDANT`:`STANDBY`:t.plantOn?`ON`:`OFF`),W(`plantEffect`,`${(C*100).toFixed(0)}%`),R.forEach((ae,ce)=>{let Ae=a(`unit`+ce),ve=ce===3,je=ve?t.gravityOn:t.plantOn;Ae.dataset.state=je?!ve&&C<.8?`weak`:`on`:`off`,Ae.querySelector(`.unit-value`).textContent=ve?t.gravityOn?`${_.toFixed(1)} PU`:`OFF`:t.plantOn?`${(C*100).toFixed(0)}%`:`OFF`,Ae.querySelector(`.unit-fill`).setAttribute(`width`,234*(ve?t.g:t.plantOn?C:0))});let le=e();a(`cabinBox`).dataset.state=le,W(`cabinTempValue`,`${t.cabin.toFixed(1)} \xB0C`),a(`cabinTempValue`).dataset.band=O(t.cabin),W(`cabinO2`,P(`o2`)),W(`cabinCO2`,P(`co2`)),W(`cabinCO`,P(`co`)),W(`cabinState`,k[le]),a(`gravityBox`).dataset.state=t.gravityOn?`on`:`off`,W(`gravityValue`,`${t.g.toFixed(2)} g`),W(`gravityState`,t.gravityOn?t.g>=.999?`PLATING ON`:`RAMPING UP`:t.g>.001?`RAMPING DOWN`:`ZERO G`),W(`outside`,t.station?`OUTSIDE \xB7 STATION BAY \xB7 ${L} \xB0C`:`OUTSIDE \xB7 SPACE \xB7 ${U} \xB0C`)}let n=(s,b)=>{let f=a(s);f.textContent!==b&&(f.textContent=b)},u=s=>{let b=Math.ceil(s),f=Math.floor(b/3600),C=Math.floor(b%3600/60),H=b%60;return f?`${f}h ${String(C).padStart(2,`0`)}m`:C?`${C}m ${String(H).padStart(2,`0`)}s`:`${H}s`},k={ok:`HABITABLE`,degraded:`DEGRADED`,danger:`DANGEROUS`,lost:`NON-HABITABLE`},P=(s,b=t[s])=>`${b.toFixed(F[s].digits)}${F[s].unit===`%`?`%`:` ppm`}`;function m$1(s,b){let f=F[s],C=a(b),[H,W]=f.scale,te=ae=>K((ae-H)/(W-H),0,1)*100;C.querySelector(`[data-value]`).textContent=t.lost?`—`:P(s),C.querySelector(`[data-fill]`).style.width=te(t[s])+`%`,C.querySelector(`[data-mark]`).style.left=te(f.danger)+`%`;let le=t.lost?`lost`:h(s);C.dataset.level=le,C.querySelector(`[data-note]`).textContent=`Normal ${P(s,f.nominal)} \xB7 danger ${f.worse<0?`below`:`above`} ${P(s,f.danger)}`}function S(){let s=e(),b=i();n(`state`,k[s]),a(`stateBox`).dataset.level=s,n(`habitability`,k[s]),a(`habitability`).dataset.level=s,m$1(`o2`,`gasO2`),m$1(`co2`,`gasCO2`),m$1(`co`,`gasCO`),n(`timeLeft`,t.lost?`NON-HABITABLE`:b===null?`Air holding`:u(b)),a(`timeLeft`).dataset.level=t.lost?`lost`:b===null?`ok`:b<180?`lost`:`danger`,n(`sourceChip`,t.lost?`NON-HABITABLE`:t.station?`STATION`:t.plantOn?`SHIP`:`NONE`),a(`sourceChip`).dataset.level=t.lost?`lost`:t.station?`station`:t.plantOn?`ok`:`lost`,n(`sourceRow`,t.station?`Station · over the umbilical`:t.plantOn?`Ship plant`:`Nothing`),n(`drawRow`,`${$().toFixed(1)} PU \xB7 ${t.station?`station`:`ship bus`}`),n(`plantRow`,t.station?t.plantOn?`On · redundant`:`Standby`:t.plantOn?`On`:`OFF`),a(`plantRow`).dataset.level=!t.station&&!t.plantOn?`lost`:``;let f=p();n(`effectRow`,`${(f*100).toFixed(0)}%`),a(`effectRow`).dataset.level=f<.8?f<.5?`lost`:`danger`:`ok`,a(`effectFill`).style.width=f*100+`%`,a(`effectFill`).dataset.level=f<.8?f<.5?`bad`:`warn`:`ok`,n(`effectNote`,t.damage?`${t.damage.toFixed(0)}% damage \xB7 ${f<.8?`cannot keep up with the crew`:`keeping up with the crew`}`:`Undamaged`),n(`gravityRow`,`${t.gravityOn?`ON`:`OFF`} \xB7 ${t.g.toFixed(2)} g`),a(`gravityRow`).dataset.level=t.gravityOn?t.g>=.999?`ok`:`busy`:`danger`,a(`gravityFill`).style.width=t.g*100+`%`,n(`gravityNote`,t.gravityOn?t.station?`Plating powered by the station`:`Plating powered by the ship`:`Zero g: secure loose equipment`),n(`cabinTemp`,`${T().toFixed(1)} \xB0C`),a(`cabinTemp`).dataset.level=O(T()),n(`setpointRow`,`${t.setpoint} \xB0C`),n(`outsideRow`,t.station?`Station bay \xB7 ${L} \xB0C`:`Space \xB7 ${U} \xB0C`),n(`setpointValue`,`${t.setpoint} \xB0C`),a(`setDown`).disabled=t.setpoint<=16,a(`setUp`).disabled=t.setpoint>=26;let C=a(`lifeBtn`);C.dataset.level=t.plantOn?`on`:t.station?`station`:`off`,C.setAttribute(`aria-pressed`,String(t.plantOn)),n(`lifeLabel`,t.plantOn?`LIFE SUPPORT ON`:`LIFE SUPPORT OFF`),a(`gravityBtn`).dataset.level=t.gravityOn?`on`:`off`,a(`gravityBtn`).setAttribute(`aria-pressed`,String(t.gravityOn)),n(`gravityLabel`,t.gravityOn?`GRAVITY ON`:`GRAVITY OFF`);for(let H of[`lifeBtn`,`gravityBtn`,`thermostatBtn`,`diagnosticsBtn`])a(H).disabled=t.lost;n(`caption`,t.lost?`NON-HABITABLE`:`ATMOSPHERE \xB7 TEMPERATURE \xB7 GRAVITY${t.speed>1?` \xB7 DEMO CLOCK \xD7${t.speed}`:``}`),se(),ne(s,b),qe(),ze()}let J=()=>typeof me>`u`?null:me,ge=()=>J()?.critical(`life-support`)??[],oe=``;function se(){let s=ge(),b=s.length?[{name:`Life Support`,effects:s}]:[],f=JSON.stringify(b);if(f===oe)return;oe=f;let C=a(`criticalBanner`);C.replaceChildren(...b.map(H=>{let W=l$1.createElement(`div`),te=l$1.createElement(`b`);return te.textContent=`CRITICAL`,W.append(te,` \xB7 ${H.name}: ${H.effects.map(J().text).join(`; `)}`),W})),C.hidden=!b.length}function ne(s,b){let f,C,H=p();t.lost?(f=`Non-habitable \xB7 ${t.cause.toLowerCase()}.`,C=`bad`):!t.station&&!t.plantOn?(f=`LIFE SUPPORT OFF with no station feed \xB7 non-habitable in ${u(b)}. Turn it on.`,C=`bad`):!t.station&&H<.8?(f=`The plant at ${(H*100).toFixed(0)}% cannot keep up \xB7 non-habitable in ${u(b)}.`,C=s===`ok`?`warn`:`bad`):s!==`ok`?(f=`Recovering \xB7 oxygen ${P(`o2`)} \xB7 carbon dioxide ${P(`co2`)}.`,C=`busy`):t.gravityOn?T()<17?(f=`Cabin cold \xB7 ${T().toFixed(1)} \xB0C and warming.`,C=`warn`):t.station?(f=t.plantOn?`The station feeds life support over the umbilical; the ship plant is redundant.`:`Life support provided by the station over the umbilical.`,C=`busy`):(f=`Life support normal \xB7 oxygen ${P(`o2`)} \xB7 cabin ${T().toFixed(1)} \xB0C.`,C=`ok`):(f=`Gravity off \xB7 ${t.g.toFixed(2)} g.`,C=`warn`),n(`advisory`,f),a(`advisory`).dataset.level=C}function qe(){if(!a(`diagnosticsDialog`).open)return;let s=[[`SUPPLY OF CREW NEED`,`${(M()*100).toFixed(0)}%`],[`PLANT CAPACITY`,`${(I*p()*100).toFixed(0)}% of need`],[`OXYGEN`,P(`o2`)],[`CARBON DIOXIDE`,P(`co2`)],[`CARBON MONOXIDE`,P(`co`)],[`CABIN`,`${t.cabin.toFixed(1)} \xB0C \xB7 setpoint ${t.setpoint} \xB0C`],[`HEATING`,`${(q*V()).toFixed(3)} \xB0C/s`],[`GRAVITY`,`${t.g.toFixed(2)} g`],[`CRITICAL DAMAGE`,ge().map(b=>J().text(b)).join(`; `)||`None`],[`POWER DRAW`,`${$().toFixed(1)} PU from the ${t.station?`station`:`ship bus`}`],[`TIME ON THIS CLOCK`,u(t.time)]];a(`diagnostics`).innerHTML=s.map(([b,f])=>`<div><dt>${b}</dt><dd>${f}</dd></div>`).join(``)}ie.wireDialogs(),a(`lifeBtn`).onclick=y,a(`gravityBtn`).onclick=c,a(`thermostatBtn`).onclick=()=>ie.openDialog(`thermostatDialog`),a(`setDown`).onclick=()=>E(t.setpoint-1),a(`setUp`).onclick=()=>E(t.setpoint+1),a(`diagnosticsBtn`).onclick=()=>(ie.openDialog(`diagnosticsDialog`),qe());let Te=ie.fieldForm(a(`menuDialog`),{damage:{title:`PLANT DAMAGE`,unit:`%`,decimals:0,value:0,format:s=>s+`%`,validate:s=>s>=0&&s<=100?null:`Enter 0 to 100%.`}},{onChange(s,b){t.damage=b,S()}});function Oe(s){a(`menuMain`).hidden=s!==`main`,a(`demoControls`).hidden=s!==`demo`,a(`menuBack`).hidden=s===`main`,n(`menuTitle`,s===`main`?`MENU`:`DEMO CONTROLS`),Te.closePad()}a(`menuBtn`).onclick=()=>(Oe(`main`),ie.openDialog(`menuDialog`)),a(`openDemoControls`).onclick=()=>{Te.values.damage=t.damage,Te.paint(),Oe(`demo`),ze()},a(`menuBack`).onclick=()=>Oe(`main`);function $e(){t=re(),de.report(!0),a(`menuDialog`).open&&a(`menuDialog`).close(),N(`Demo reset.`),S()}a(`resetDemo`).onclick=$e,a(`demoFeed`).onchange=()=>{t.station=a(`demoFeed`).checked,t.station?N(`Umbilical connected: the station feeds air, heat and gravity.`):N(t.plantOn?`Station feed lost. The ship plant carries life support.`:`Station feed lost and ship life support is OFF.`),S()},l$1.querySelectorAll(`[data-speed]`).forEach(s=>s.onclick=()=>(t.speed=Number(s.dataset.speed),S()));function ze(){!a(`menuDialog`).open||a(`demoControls`).hidden||(a(`demoFeed`).checked=t.station,l$1.querySelectorAll(`[data-speed]`).forEach(s=>s.setAttribute(`aria-pressed`,String(Number(s.dataset.speed)===t.speed))))}de.read().habitable||(t.lost=!0,t.cause=de.read().cause||`Lost`),de.watch({onRestart:$e}),S(),Ne(()=>(d(j*t.speed),be()||S()),j*1e3);let He=()=>{r(),De(He)};De(He),l$1.addEventListener(`DOMContentLoaded`,()=>{J()?.page([]),J()?.onChange(S)}),ie.startClock(),ie.guardTouch(),pe.LifeSupport={state:()=>structuredClone(m(l({},t),{habitability:e(),secondsLeft:i(),supply:M(),draw:$()})),step(s){for(let b=0;b<s-1e-9&&!t.lost;b+=j)d(j);S(),r()},set(s){Object.assign(t,s),S()},GASES:F,OUTAGE_S:z}})(),pe.LifeSupport!==void 0&&(ke=pe.LifeSupport),A.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Se=(function(){"use strict";let a=typeof Pe<`u`&&Pe||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],N=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,K=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,v=null,j=a[0].key;function F(){let B=a.flatMap(X=>X.consoles.map(U=>U[0]));return Le.pathname.split(`/`).find(X=>B.includes(X))||``}function z(B,X={},U=``){let L=Object.assign(l$1.createElement(B),X);return U&&(L.innerHTML=U),L}function Z(){let B=a.find(L=>L.key===j),X=F();v.querySelector(`h2`).textContent=B.name.toUpperCase(),v.querySelectorAll(`.qs-tabs button`).forEach(L=>L.setAttribute(`aria-selected`,String(L.dataset.division===j))),v.querySelector(`.qs-list`).replaceChildren(...B.consoles.map(([L,Q,ee])=>{let _=L===X?z(`div`,{className:`qs-here`},`<b>${Q} <em>YOU ARE HERE</em></b><span>${ee}</span>`):z(`a`,{href:`../${L}/index.html`},`<b>${Q}</b><span>${ee}</span>`);return _.setAttribute(`role`,`listitem`),_.dataset.console=L,L===X&&_.setAttribute(`aria-current`,`page`),_}))}function I(){v=z(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),v.setAttribute(`aria-labelledby`,`quickSwitchTitle`),v.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${K}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${a.map(B=>`<button type="button" role="tab" data-division="${B.key}">${B.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,v.querySelector(`.mhead button`).addEventListener(`click`,()=>v.close()),v.querySelectorAll(`.qs-tabs button`).forEach(B=>B.addEventListener(`click`,()=>{j=B.dataset.division,Z()})),v.addEventListener(`click`,B=>{B.target===v&&v.close()}),l$1.body.appendChild(v)}function D(B){j=B,Z(),l$1.getElementById(`menuDialog`)?.close(),v.open||v.showModal()}function q(){let B=l$1.getElementById(`menuMain`);if(!B||B.querySelector(`.qs-menu`))return;l$1.head.appendChild(z(`style`,{textContent:N}));let X=F(),U=z(`div`,{className:`qs-menu`});U.setAttribute(`role`,`group`),U.setAttribute(`aria-labelledby`,`quickSwitchHeading`),U.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let L of a){let Q=z(`button`,{type:`button`},`<b>${L.name}</b><span>${L.consoles.length} consoles</span>`);Q.dataset.division=L.key,Q.setAttribute(`aria-haspopup`,`dialog`),L.consoles.some(ee=>ee[0]===X)&&Q.classList.add(`qs-current`),Q.addEventListener(`click`,()=>D(L.key)),U.querySelector(`.qs-divisions`).appendChild(Q)}B.prepend(U),I()}return l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,q):q(),{divisions:a,open:D}})();A.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Ce=(function(){"use strict";let a=`fullscreenToggle`,N=`fullscreenNotice`,v={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},j=`
#${N} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${N}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,F=l$1.documentElement,z=!1,Z=0,I=()=>l$1.fullscreenElement||l$1.webkitFullscreenElement||null,D=()=>I()!==null,q=()=>(typeof F.requestFullscreen==`function`||typeof F.webkitRequestFullscreen==`function`)&&(l$1.fullscreenEnabled===!0||l$1.webkitFullscreenEnabled===!0),B=()=>F.requestFullscreen?F.requestFullscreen({navigationUI:`hide`}):F.webkitRequestFullscreen(),X=()=>l$1.exitFullscreen?l$1.exitFullscreen():l$1.webkitExitFullscreen?.(),U=(T,$)=>{T&&typeof T.catch==`function`&&T.catch($)};function L(T,$={},h=``){let G=Object.assign(l$1.createElement(T),$);return h&&(G.innerHTML=h),G}function Q(T,$=`info`){let h=l$1.getElementById(N);h||(h=L(`div`,{id:N}),l$1.body.appendChild(h)),h.setAttribute(`role`,$===`error`?`alert`:`status`),h.dataset.kind=$,h.textContent=T,h.hidden=!1,Be(Z),Z=he(()=>{h.hidden=!0},7e3)}function ee(){z&&(z=!1,Q(v.refused,`error`))}function _(){let T=l$1.getElementById(`menuDialog`);T?.open&&T.close()}function re(){if(_(),!q()){Q(v.unsupported,`error`);return}z=!0;try{U(B(),ee)}catch{ee()}}function t(){_();try{U(X(),()=>{})}catch{}}function p(){let T=l$1.getElementById(a);if(!T)return;let[$,h]=D()?v.exit:v.enter;T.querySelector(`b`).textContent=$,T.querySelector(`span`).textContent=h}function M(){D()&&z&&Q(v.on),z=!1,p()}function V(){let T=l$1.getElementById(`menuMain`);if(!T||l$1.getElementById(a))return;l$1.head.appendChild(L(`style`,{textContent:j}));let $=L(`button`,{type:`button`,id:a},`<b></b><span></span>`);$.addEventListener(`click`,()=>D()?t():re());let h=T.querySelector(`:scope > .qs-menu`);h?h.after($):T.prepend($),p(),l$1.addEventListener(`fullscreenchange`,M),l$1.addEventListener(`webkitfullscreenchange`,M),l$1.addEventListener(`fullscreenerror`,ee),l$1.addEventListener(`webkitfullscreenerror`,ee)}return typeof Fe<`u`&&Fe.installed||(l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,V):V()),{isFullscreen:D,supported:q}})();A.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ee=(function(){"use strict";let a=`mps-app-mode`,N=`mpsBackToStations`,v=new URL(`../`,Le.href),j=new URL(`app/`,v).href,F=new Set([v.href,new URL(`index.html`,v).href]),z=p=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${p})`).matches;function Z(){return z(`standalone`)||navigator.standalone===!0?!0:z(`fullscreen`)&&!l$1.fullscreenElement&&!!navigator.serviceWorker?.controller}function I(){try{return Me.getItem(a)===`1`}catch{return!1}}function D(){try{Me.setItem(a,`1`)}catch{}}let q=p=>p.startsWith(v.href);function B(p){if(!p.href||p.id===N)return!1;let M=p.href.split(`#`)[0];return F.has(M)?(p.href=j,p.removeAttribute(`target`),!0):p.target===`_blank`&&q(p.href)?(p.removeAttribute(`target`),!0):!1}let X=`
#${N} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${N}:hover, #${N}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${N} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function U(){let p=l$1.createElement(`a`);return p.id=N,p.href=j,p.setAttribute(`aria-label`,`Back to stations`),p.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,p}function L(p){if(p.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...p.childNodes].some(Y=>Y.nodeType===Node.TEXT_NODE&&Y.textContent.trim()))return!0;let M=getComputedStyle(p);return(Y=>Y&&Y!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(Y))(M.backgroundColor)||M.backgroundImage!==`none`||parseFloat(M.borderTopWidth)>0||parseFloat(M.borderLeftWidth)>0}function Q(p,M,V){if(p.left<0||p.top<0||p.right>innerWidth||p.bottom>innerHeight)return!0;let Y=[p.left+2,(p.left+p.right)/2,p.right-2],T=[p.top+2,(p.top+p.bottom)/2,p.bottom-2];for(let $ of Y)for(let h of T)for(let G of l$1.elementsFromPoint($,h)){if(G===M||M.contains(G)||V&&G.contains(V))continue;if(G===l$1.documentElement||G===l$1.body)break;let e=G.getBoundingClientRect();if(!(e.width>=innerWidth*.6||e.height>=innerHeight*.6)&&L(G))return!0}return!1}function ee(p){let M=[p,...p.querySelectorAll(`*`)].filter(h=>h!==p||h.childElementCount===0).filter(h=>h.matches(`img, svg, canvas`)||[...h.childNodes].some(G=>G.nodeType===Node.TEXT_NODE&&G.textContent.trim())).map(h=>h.getBoundingClientRect()).filter(h=>h.width&&h.height);if(!M.length)return p.getBoundingClientRect();let V=Math.min(...M.map(h=>h.left)),Y=Math.max(...M.map(h=>h.right)),T=Math.min(...M.map(h=>h.top)),$=Math.max(...M.map(h=>h.bottom));return{left:V,right:Y,top:T,bottom:$,width:Y-V,height:$-T}}function _(p){let M=p.offsetWidth,V=p.offsetHeight,Y=l$1.querySelector(`.brand`),T=[];if(Y){let h=ee(Y),G=Math.max(8,h.top+(h.height-V)/2);T.push({left:h.right+8,top:G},{left:h.left-8-M,top:G})}T.push({left:8,top:innerHeight-V-8},{left:8,top:8});for(let h of T){let G={left:h.left,top:h.top,right:h.left+M,bottom:h.top+V};if(p.style.left=`${h.left}px`,p.style.top=`${h.top}px`,!Q(G,p,Y))return h}let $=T[T.length-2];return p.style.left=`${$.left}px`,p.style.top=`${$.top}px`,$}function re(){D(),l$1.querySelectorAll(`a[href]`).forEach(B),l$1.addEventListener(`click`,V=>{let Y=V.target instanceof Element?V.target.closest(`a[href]`):null;Y&&B(Y)},!0);let p=l$1.createElement(`style`);p.textContent=X,l$1.head.appendChild(p);let M=U();l$1.body.appendChild(M),_(M),ue(`load`,()=>_(M)),he(()=>_(M),600),ue(`resize`,()=>_(M)),ue(`orientationchange`,()=>he(()=>_(M),200))}let t=Z()||I();return t&&(l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,re):re()),{active:t,picker:j}})();A.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var me=(function(){"use strict";let a={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},N=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],K=1e4,v=`shipsim.demo.combat`,j={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},F=()=>({critical:{},places:Object.fromEntries(Object.entries(j).filter(([,r])=>r).map(([r])=>[r,{raised:!0,strength:K}]))}),z=[],Z=N.map(r=>r.key),I=D();function D(){try{let r=JSON.parse(fe.getItem(v)||`null`);if(r&&typeof r==`object`)return{critical:r.critical||{},places:r.places||{}}}catch{}return F()}function q(){try{fe.setItem(v,JSON.stringify(I))}catch{}B()}function B(){for(let r of z)try{r(I)}catch(n){console.error(n)}R()}pe.addEventListener(`storage`,r=>{r.key===v&&(I=D(),B())});let X=r=>a[r]??r,U=r=>N.find(n=>n.key===r),L=r=>(I.critical[r]||[]).filter(n=>U(r)?.effects.includes(n)),Q=(r,n)=>L(r).includes(n),ee=r=>{let n=L(r);return n.length?`CRITICAL: ${n.map(X).join(`; `)}`:``},_=r=>r.filter(n=>L(n).length).map(n=>`CRITICAL \xB7 ${U(n).name}: ${L(n).map(X).join(`; `)}`);function re(r,n){let u=(n||[]).filter(k=>U(r)?.effects.includes(k));u.length?I.critical[r]=u:delete I.critical[r],q()}function t(r,n){let u=L(r);re(r,u.includes(n)?u.filter(k=>k!==n):[...u,n])}function p(){I.critical={},q()}function M(r,n=3){let u=I.places[r];return!u||!u.raised&&u.strength>=K?null:{name:r,raised:!!u.raised,strength:u.strength,maxStrength:K,radiusKm:n}}let V=r=>{let n=`${Math.round(r.maxStrength>0?r.strength/r.maxStrength*100:0)}%`;return r.raised&&r.strength>0?`SHIELD UP ${n}`:r.raised?`SHIELD DRAINED`:`SHIELD DOWN ${n}`},Y=r=>{let n=M(r);return!!n&&n.raised&&n.strength>0};function T(r,n,u=K){I.places[r]={raised:!!n,strength:Math.max(0,Math.min(K,u))},q()}function $(r,n=!1){r in j||(j[r]=!!n,n&&!(r in I.places)?(I.places[r]={raised:!0,strength:K},q()):R())}function h(){I=F(),q()}function G(r){return z.push(r),()=>z.splice(z.indexOf(r),1)}function e(r){Z=r.filter(U),R()}let i=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,d=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,g=null,y=``;function c(r,n={},u=``){let k=Object.assign(l$1.createElement(r),n);return u&&(k.innerHTML=u),k}function E(r){let n=c(`div`,{className:`dc-comp`+(L(r.key).length?` dc-hit`:``)});n.dataset.component=r.key,n.appendChild(c(`b`,{textContent:r.name.toUpperCase()}));let u=c(`div`,{className:`dc-effects`});for(let k of r.effects){let P=c(`button`,{type:`button`,textContent:X(k)});P.dataset.effect=k,P.setAttribute(`aria-pressed`,String(Q(r.key,k))),P.addEventListener(`click`,()=>t(r.key,k)),u.appendChild(P)}return n.appendChild(u),n}function x(r){let n=I.places[r]||{raised:!1,strength:K},u=c(`div`,{className:`dc-comp`});u.dataset.place=r,u.appendChild(c(`b`,{textContent:`${r.toUpperCase()} \xB7 ${V(m(l({},n),{maxStrength:K}))}`}));let k=c(`div`,{className:`dc-effects`});for(let[P,m,S]of[[`Raise`,!0,K],[`Drain`,!0,0],[`Lower`,!1,K]]){let J=c(`button`,{type:`button`,textContent:P});J.dataset.shield=P.toLowerCase(),J.setAttribute(`aria-pressed`,String(!!n.raised===m&&n.strength===S)),J.addEventListener(`click`,()=>T(r,m,S)),k.appendChild(J)}return u.appendChild(k),u}function R(){if(!g)return;let r=JSON.stringify([I,Z,Object.keys(j)]);if(r===y)return;y=r;let n=g.querySelector(`.dc-list`),u=N.filter(m=>Z.includes(m.key)),k=N.filter(m=>!Z.includes(m.key)),P=[...new Set([...Object.keys(j),...Object.keys(I.places)])];n.replaceChildren(...u.map(E),...k.length?[c(`h3`,{textContent:u.length?`OTHER COMPONENTS`:`COMPONENTS`}),...k.map(E)]:[],c(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...P.map(x))}function O(){R(),l$1.getElementById(`menuDialog`)?.close(),g.open||g.showModal()}function o(){let r=l$1.getElementById(`menuMain`);if(!r||r.querySelector(`#openCritical`))return;l$1.head.appendChild(c(`style`,{textContent:i})),g=c(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),g.setAttribute(`aria-labelledby`,`criticalTitle`),g.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${d}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,g.querySelector(`.mhead button`).addEventListener(`click`,()=>g.close()),g.querySelector(`#criticalClear`).addEventListener(`click`,p),g.querySelector(`#criticalReset`).addEventListener(`click`,()=>{I.places=F().places,q()}),g.addEventListener(`click`,k=>{k.target===g&&g.close()}),l$1.body.appendChild(g);let n=c(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);n.setAttribute(`aria-haspopup`,`dialog`),n.addEventListener(`click`,O);let u=r.querySelector(`.qs-menu`);u?u.after(n):r.prepend(n)}l$1.readyState===`loading`?l$1.addEventListener(`DOMContentLoaded`,o):o();let w={EFFECTS:a,COMPONENTS:N,PLACE_MAX:K,text:X,component:U,critical:L,has:Q,banner:ee,lines:_,set:re,toggle:t,clearCritical:p,placeShield:M,placeShieldText:V,shielded:Y,setPlaceShield:T,registerPlace:$,reset:h,onChange:G,page:e,open:O};return pe.DemoCombat=w,w})();return pe.DemoCombat!==void 0&&(me=pe.DemoCombat),{ConsoleUI:[()=>ie,a=>{ie=a}],Habitability:[()=>de,a=>{de=a}],replaying:[()=>be,a=>{be=a}],LifeSupport:[()=>ke,a=>{ke=a}],QuickSwitch:[()=>Se,a=>{Se=a}],FullscreenMenu:[()=>Ce,a=>{Ce=a}],AppShell:[()=>Ee,a=>{Ee=a}],DemoCombat:[()=>me,a=>{me=a}]}}export{lt as background,pt as css,ot as folder,mt as markup,ct as rootAttributes,gt as run,ut as scripts,st as slug,dt as webgl};