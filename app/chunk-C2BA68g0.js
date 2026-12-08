import{n as m,t as l}from"./main-3FGQLQWZ.js";var an=`Shields`;var rn=`shields`;var on=!1;var sn=!1;var ln={class:`shields`};var dn=`/* Shared/console.css */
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
  left: calc(var(--pad) * 2 + var(--left-w)); top: calc(var(--top-h) + 0.5rem);
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(100dvh - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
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
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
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
</dialog>`;var mn=[`Shared/console-ui.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`,`Shields/shields.js`,`Shared/habitability.js`];function un($){var ze=$.globals.window;$.globals.self;$.globals.globalThis;$.globals.top;$.globals.parent;var c=$.globals.document,ot=$.globals.location;$.globals.history;var Be=$.globals.localStorage,st=$.globals.sessionStorage,qe=$.globals.setTimeout,Ge=$.globals.setInterval,lt=$.globals.clearTimeout,Tt=$.globals.clearInterval,dt=$.globals.requestAnimationFrame;$.globals.cancelAnimationFrame;var Ne=$.globals.addEventListener;$.globals.removeEventListener;$.globals.dispatchEvent;$.globals.open;$.globals.Audio;$.globals.AudioContext;$.globals.webkitAudioContext;$.globals.fetch;var Re=$.globals.performance,ct=$.globals.Date;$.globals.MPS_CLOCK;var mt=$.globals.MPS_STATIONS,ut=$.globals.MPS_DISPLAY;$.globals.module;$.globals.exports;$.globals.define;var Le,We,Ue,Ye,Ee,Ve,Ke;$.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var Le=(function(){"use strict";let a=t=>c.getElementById(t),j=(t,l,m)=>Math.min(m,Math.max(l,t)),ee=()=>parseFloat(getComputedStyle(c.documentElement).fontSize)||16;function E(){_(),Ge(_,1e3)}let Z=null;function C(t){let l=a(`notice`);l.textContent!==t&&(l.textContent=t),l.classList.add(`show`),lt(Z),Z=qe(()=>l.classList.remove(`show`),4500)}let K=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,te={LY:K,BKM:1e9,MKM:1e6,KM:1};function G(t){return t>=K*.01?`LY`:t>=1e9?`BKM`:t>=1e6?`MKM`:`KM`}function L(t){let l=G(t),m=t/te[l];return(m>=100?m.toLocaleString(void 0,{maximumFractionDigits:0}):m.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:l===`LY`?3:1}))+` `+l}function U(t){let l=G(t),m=t/te[l],b={LY:m===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[l];return m.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:l===`LY`?3:1})+` `+b}let R=t=>NavWorld.courseLabel(t),ae=t=>NavWorld.turnLabel(Math.abs(t)<.05?0:t);function i(t,l){let{min:m,max:b,step:x}=l,p=l.value,M=Infinity,O=-Infinity,B=!1,D=!1;t.tabIndex=0,t.setAttribute(`role`,`slider`),t.setAttribute(`aria-orientation`,`vertical`),t.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=w=>t.querySelector(`.vs-`+w),I=w=>b===m?0:(w-m)/(b-m);function s(w){let H=x?Math.round((w-m)/x)*x+m:w;return j(+H.toFixed(6),Math.max(m,O),Math.min(b,M))}function o(){let w=I(p)*100;d(`thumb`).style.bottom=w+`%`,d(`fill`).style.height=w+`%`,d(`limit`).hidden=!(M<b),M<b&&(d(`limit`).style.height=(1-I(M))*100+`%`),d(`floor`).hidden=!(O>m),O>m&&(d(`floor`).style.height=I(O)*100+`%`),d(`value`).textContent=l.label?l.label(p):``,t.setAttribute(`aria-valuemin`,m),t.setAttribute(`aria-valuemax`,b),t.setAttribute(`aria-valuenow`,+p.toFixed(4)),t.setAttribute(`aria-valuetext`,l.format?l.format(p):String(p)),t.setAttribute(`aria-disabled`,String(B)),t.tabIndex=B?-1:0,t.querySelectorAll(`.vs-tick`).forEach(H=>H.classList.toggle(`current`,Math.abs(+H.dataset.value-p)<1e-6))}function v(w,H){if(w=s(w),w===p)return o();p=w,o(),H&&l.onInput?.(p)}function A(w){let H=d(`body`).getBoundingClientRect();v(m+j(1-(w.clientY-H.top)/H.height,0,1)*(b-m),!0)}t.addEventListener(`pointerdown`,w=>{B||(w.preventDefault(),t.focus({preventScroll:!0}),t.setPointerCapture(w.pointerId),D=!0,A(w))}),t.addEventListener(`pointermove`,w=>D&&A(w));for(let w of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(w,()=>D=!1);t.addEventListener(`keydown`,w=>{if(B)return;let H=l.keyStep||x,ue={ArrowUp:H,ArrowRight:H,ArrowDown:-H,ArrowLeft:-H,PageUp:H*5,PageDown:-H*5};if(w.key in ue)v(p+ue[w.key],!0);else if(w.key===`Home`)v(m,!0);else if(w.key===`End`)v(b,!0);else return;w.preventDefault()});function re(w){d(`scale`).replaceChildren(...w.map(H=>{let ue=c.createElement(`div`);return ue.className=`vs-tick`+(H.label?` major`:``),ue.style.bottom=I(H.value)*100+`%`,ue.dataset.value=H.value,H.label&&ue.append(Object.assign(c.createElement(`b`),{textContent:H.label})),ue})),o()}return o(),{get value(){return p},set:w=>v(w,!1),setRange(w,H){m=w,b=H,p=s(p),o()},setLimit(w){w!==M&&(M=w,p=s(p),o())},setFloor(w){w!==O&&(O=w,p=s(p),o())},setDisabled(w){w!==B&&(B=w,o())},setTicks:re}}function r(t,l){let m=String(l.value??``),b=!0;t.innerHTML=`<div class="keypad"><div class="keypad-label">${l.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${l.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${l.saveLabel||`SAVE VALUE`}</button></div></div>`;let x=t.querySelector(`[data-entry]`),p=t.querySelector(`.keypad-error`),M=()=>x.textContent=m||`0`;function O(d){p.textContent=``,d===`CLR`?m=``:d===`⌫`?m=b?``:m.slice(0,-1):d===`±`?l.signed&&(m=m.startsWith(`-`)?m.slice(1):`-`+m):(b&&(m=m.startsWith(`-`)&&l.signed?`-`:``),d===`.`?!m.includes(`.`)&&(l.decimals??3)>0&&(m+=m.replace(`-`,``)?`.`:`0.`):m.replace(/[-.]/g,``).length<10&&(!m.includes(`.`)||m.split(`.`)[1].length<(l.decimals??3))&&(m+=d)),b=!1,M()}let B=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,l.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];t.querySelector(`.keypad-keys`).replaceChildren(...B.map(d=>{if(!d)return c.createElement(`span`);let I=Object.assign(c.createElement(`button`),{type:`button`,textContent:d});return I.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),I.onclick=()=>O(d),d===`⌫`&&(I.style.gridColumn=`span 2`),I}));function D(){let d=Number(m),I=m===``||m===`-`||!Number.isFinite(d)?`Enter a number.`:l.validate?.(d);if(I)return p.textContent=I;l.onSave(d)}t.querySelector(`[data-save]`).onclick=D,t.querySelector(`[data-cancel]`).onclick=()=>l.onCancel(),t.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))O(d.key);else if(d.key===`Backspace`)O(`⌫`);else if(d.key===`-`&&l.signed)O(`±`);else if(d.key===`Enter`)D();else return;d.preventDefault()},M(),t.querySelector(`[data-save]`).focus()}function ie(t,l,m={}){t.setAttribute(`inputmode`,`none`);let b=Object.assign(c.createElement(`div`),{className:`search-keys`,hidden:!0});b.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let x=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],p=b.querySelector(`.search-status`),M=()=>p.textContent=m.status?m.status():``;function O(o){let v=t.selectionStart??t.value.length,A=t.selectionEnd??t.value.length;t.setRangeText(o,v,A,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function B(){let o=t.selectionStart??t.value.length,v=t.selectionEnd??t.value.length;o===v&&o>0?t.setRangeText(``,o-1,v,`end`):o!==v&&t.setRangeText(``,o,v,`end`),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}function D(o){if(o===`DONE`)return I();o===`CLEAR`?(t.value=``,t.dispatchEvent(new Event(`input`,{bubbles:!0}))):o===`⌫`?B():O(o===`SPACE`?` `:m.upper?o:o.toLowerCase())}b.querySelector(`.search-rows`).replaceChildren(...x.map(o=>{let v=Object.assign(c.createElement(`div`),{className:`search-row`});return v.replaceChildren(...[...o].map(A=>{let re=Object.assign(c.createElement(`button`),{type:`button`,textContent:A===`SPACE`?``:A});return re.dataset.key=A,re.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[A]||A),A===`DONE`&&(re.className=`primary`),re.addEventListener(`pointerdown`,w=>w.preventDefault()),re.addEventListener(`mousedown`,w=>w.preventDefault()),re.onclick=()=>D(A),re})),v})),l.after(b);function d(){!b.hidden||m.enabled&&!m.enabled()||(l.hidden=!0,b.hidden=!1,M())}function I(){b.hidden=!0,l.hidden=!1,t.blur(),m.onDone?.()}return t.addEventListener(`focus`,d),t.addEventListener(`click`,d),t.addEventListener(`input`,()=>queueMicrotask(M)),t.addEventListener(`keydown`,o=>{o.key===`Enter`&&(o.preventDefault(),I())}),{show:d,hide:I,reset:()=>{b.hidden=!0,l.hidden=!1},element:b}}function ce(t){let l=a(t);l.open||l.showModal(),l.dispatchEvent(new Event(`opened`))}function me(){c.querySelectorAll(`[data-open]`).forEach(t=>t.onclick=()=>ce(t.dataset.open)),c.querySelectorAll(`dialog [data-close]`).forEach(t=>t.onclick=()=>t.closest(`dialog`).close()),c.querySelectorAll(`dialog.modal`).forEach(t=>t.addEventListener(`click`,l=>{l.target===t&&t.close()}))}function we(t,l$1,{onChange:m$1}={}){let b=Object.fromEntries(Object.entries(l$1).map(([D,d])=>[D,d.value])),x=t.querySelector(`.fields-view`),p=c.createElement(`div`);p.hidden=!0,x.after(p);let M=x.querySelector(`[data-error]`);function O(){p.hidden=!0,x.hidden=!1}function B(){for(let[D,d]of Object.entries(l$1))t.querySelector(`[data-field="${D}"] [data-value]`).textContent=d.format(b[D])}for(let[D,d]of Object.entries(l$1))t.querySelector(`[data-field="${D}"] [data-edit]`).onclick=()=>{M.textContent=``,x.hidden=!0,p.hidden=!1,r(p,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:b[D],onSave(I){b[D]=I,O(),B(),m$1?.(D,I)},onCancel:O}))};return t.addEventListener(`cancel`,D=>{p.hidden||(D.preventDefault(),O())}),t.addEventListener(`close`,O),B(),{values:b,paint:B,error:D=>M&&(M.textContent=D),closePad:O}}function ge(t,l,m,b){let x=m,p=()=>t.querySelectorAll(`[${l}]`).forEach(M=>M.classList.toggle(`active`,M.getAttribute(l)===x));return t.querySelectorAll(`[${l}]`).forEach(M=>M.onclick=()=>{x=M.getAttribute(l),p(),b?.(x)}),p(),{get value(){return x}}}let y=t=>(t<0?`−`:``)+Math.abs(t).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,z=t=>t.toLocaleString(void 0,{maximumFractionDigits:4});function ne(t,l,m,b){let x=c.createElement(`canvas`);x.width=t*m,x.height=l*m;let p=x.getContext(`2d`);p.scale(m,m);let M=7,O=()=>((M=M*16807%2147483647)-1)/2147483646,B=p.createRadialGradient(t/2,l/2,0,t/2,l/2,Math.hypot(t,l)/2);B.addColorStop(0,`#061428`),B.addColorStop(1,`#01050c`),p.fillStyle=B,p.fillRect(0,0,t,l);for(let[I,s,o,v]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let A=p.createRadialGradient(I*t,s*l,0,I*t,s*l,o*Math.max(t,l));A.addColorStop(0,v),A.addColorStop(1,`rgba(0, 0, 0, 0)`),p.fillStyle=A,p.fillRect(0,0,t,l)}let D=Math.round(t*l/(b*b*5)),d=b/16;for(let I=0;I<D;I++){let s=O();p.fillStyle=`rgba(${200+O()*55}, ${210+O()*45}, 255, ${.15+s*s*.7})`,p.beginPath(),p.arc(O()*t,O()*l,(.3+s**3*1.2)*d,0,Math.PI*2),p.fill()}return x}function X(t){let l=10**Math.floor(Math.log10(t)),m=t/l;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*l}function T(t,l,m,b){if(![...t,...l].every(Number.isFinite))return null;let x=l[0]-t[0],p=l[1]-t[1],M=0,O=1,B=[-x,x,-p,p],D=[t[0],m-t[0],t[1],b-t[1]];for(let d=0;d<4;d++){if(B[d]===0){if(D[d]<0)return null;continue}let I=D[d]/B[d];if(B[d]<0?M=Math.max(M,I):O=Math.min(O,I),M>O)return null}return[t[0]+M*x,t[1]+M*p,t[0]+O*x,t[1]+O*p]}function Y(t,l,{width:m,height:b,rem:x,avoid:p=[],keepClear:M=null}){let O=(d,I=400)=>`${I} ${d*x}px system-ui, -apple-system, "Segoe UI", sans-serif`,B=[...c.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let I=d.getBoundingClientRect();return{x:I.left,y:I.top,w:I.width,h:I.height}});for(let d of l)B.push({x:d.x-x*.45,y:d.y-x*.45,w:x*.9,h:x*.9});let D=x*1.05;l.sort((d,I)=>I.priority-d.priority),t.textAlign=`left`,t.textBaseline=`alphabetic`;for(let d of l){t.font=O(.84,500);let I=t.measureText(d.name).width;t.font=O(.76);let s=d.detail?t.measureText(d.detail).width:0,o=Math.max(I,s),v=d.detail?D*2:D,A=d.radius+x*.55,w=[[d.x+A,d.y-D*.75],[d.x-A-o,d.y-D*.75],[d.x-o/2,d.y-A-v],[d.x-o/2,d.y+A]].find(([ye,oe])=>ye<x*.3||oe<x*.3||ye+o>m-x*.3||oe+v>b-x*.3||p.some(pe=>ye<pe.x+pe.w&&ye+o>pe.x&&oe<pe.y+pe.h&&oe+v>pe.y)||M&&!d.insideHub&&Math.hypot(j(M.cx,ye,ye+o)-M.cx,j(M.cy,oe,oe+v)-M.cy)<M.r?!1:!B.some(pe=>ye<pe.x+pe.w+x*.3&&ye+o+x*.3>pe.x&&oe<pe.y+pe.h+x*.2&&oe+v+x*.2>pe.y));if(!w)continue;let[H,ue]=w,Ce={x:H,y:ue,w:o,h:v};B.push(Ce),d.contact&&(d.contact.labelBox=Ce),t.save(),t.shadowColor=`rgba(0, 0, 0, 0.9)`,t.shadowBlur=x*.35,t.font=O(.84,500),t.fillStyle=`#eef7ff`,t.fillText(d.name,H,ue+D*.8),d.detail&&(t.font=O(.76),t.fillStyle=`#9fbad1`,t.fillText(d.detail,H,ue+D*1.82)),t.restore()}}function S(){c.addEventListener(`contextmenu`,t=>{t.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&t.preventDefault()})}function _(){let t=new ct,l=m=>String(m).padStart(2,`0`);a(`stardate`).textContent=`${t.getFullYear()+500}.${l(t.getMonth()+1)}.${l(t.getDate())}`,a(`clock`).textContent=`${l(t.getHours())}:${l(t.getMinutes())}:${l(t.getSeconds())}`}return{$:a,clamp:j,rem:ee,say:C,units:te,unitFor:G,formatDistance:L,distanceWords:U,courseLabel:R,turnLabel:ae,verticalSlider:i,keypad:r,searchKeyboard:ie,openDialog:ce,wireDialogs:me,fieldForm:we,segmented:ge,angleFormat:y,numberFormat:z,buildStarfield:ne,niceStep:X,clipSegment:T,placeLabels:Y,guardTouch:S,paintClock:_,startClock:E}})();$.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var We=(function(){"use strict";let a=typeof mt<`u`&&mt||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],j=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,ee=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,E=null,Z=a[0].key;function C(){let R=a.flatMap(ae=>ae.consoles.map(i=>i[0]));return ot.pathname.split(`/`).find(ae=>R.includes(ae))||``}function K(R,ae={},i=``){let r=Object.assign(c.createElement(R),ae);return i&&(r.innerHTML=i),r}function te(){let R=a.find(r=>r.key===Z),ae=C();E.querySelector(`h2`).textContent=R.name.toUpperCase(),E.querySelectorAll(`.qs-tabs button`).forEach(r=>r.setAttribute(`aria-selected`,String(r.dataset.division===Z))),E.querySelector(`.qs-list`).replaceChildren(...R.consoles.map(([r,ie,ce])=>{let me=r===ae?K(`div`,{className:`qs-here`},`<b>${ie} <em>YOU ARE HERE</em></b><span>${ce}</span>`):K(`a`,{href:`../${r}/index.html`},`<b>${ie}</b><span>${ce}</span>`);return me.setAttribute(`role`,`listitem`),me.dataset.console=r,r===ae&&me.setAttribute(`aria-current`,`page`),me}))}function G(){E=K(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),E.setAttribute(`aria-labelledby`,`quickSwitchTitle`),E.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${ee}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${a.map(R=>`<button type="button" role="tab" data-division="${R.key}">${R.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,E.querySelector(`.mhead button`).addEventListener(`click`,()=>E.close()),E.querySelectorAll(`.qs-tabs button`).forEach(R=>R.addEventListener(`click`,()=>{Z=R.dataset.division,te()})),E.addEventListener(`click`,R=>{R.target===E&&E.close()}),c.body.appendChild(E)}function L(R){Z=R,te(),c.getElementById(`menuDialog`)?.close(),E.open||E.showModal()}function U(){let R=c.getElementById(`menuMain`);if(!R||R.querySelector(`.qs-menu`))return;c.head.appendChild(K(`style`,{textContent:j}));let ae=C(),i=K(`div`,{className:`qs-menu`});i.setAttribute(`role`,`group`),i.setAttribute(`aria-labelledby`,`quickSwitchHeading`),i.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let r of a){let ie=K(`button`,{type:`button`},`<b>${r.name}</b><span>${r.consoles.length} consoles</span>`);ie.dataset.division=r.key,ie.setAttribute(`aria-haspopup`,`dialog`),r.consoles.some(ce=>ce[0]===ae)&&ie.classList.add(`qs-current`),ie.addEventListener(`click`,()=>L(r.key)),i.querySelector(`.qs-divisions`).appendChild(ie)}R.prepend(i),G()}return c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,U):U(),{divisions:a,open:L}})();$.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Ue=(function(){"use strict";let a=`fullscreenToggle`,j=`fullscreenNotice`,E={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},Z=`
#${j} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${j}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,C=c.documentElement,K=!1,te=0,G=()=>c.fullscreenElement||c.webkitFullscreenElement||null,L=()=>G()!==null,U=()=>(typeof C.requestFullscreen==`function`||typeof C.webkitRequestFullscreen==`function`)&&(c.fullscreenEnabled===!0||c.webkitFullscreenEnabled===!0),R=()=>C.requestFullscreen?C.requestFullscreen({navigationUI:`hide`}):C.webkitRequestFullscreen(),ae=()=>c.exitFullscreen?c.exitFullscreen():c.webkitExitFullscreen?.(),i=(T,Y)=>{T&&typeof T.catch==`function`&&T.catch(Y)};function r(T,Y={},S=``){let _=Object.assign(c.createElement(T),Y);return S&&(_.innerHTML=S),_}function ie(T,Y=`info`){let S=c.getElementById(j);S||(S=r(`div`,{id:j}),c.body.appendChild(S)),S.setAttribute(`role`,Y===`error`?`alert`:`status`),S.dataset.kind=Y,S.textContent=T,S.hidden=!1,lt(te),te=qe(()=>{S.hidden=!0},7e3)}function ce(){K&&(K=!1,ie(E.refused,`error`))}function me(){let T=c.getElementById(`menuDialog`);T?.open&&T.close()}function we(){if(me(),!U()){ie(E.unsupported,`error`);return}K=!0;try{i(R(),ce)}catch{ce()}}function ge(){me();try{i(ae(),()=>{})}catch{}}function y(){let T=c.getElementById(a);if(!T)return;let[Y,S]=L()?E.exit:E.enter;T.querySelector(`b`).textContent=Y,T.querySelector(`span`).textContent=S}function z(){L()&&K&&ie(E.on),K=!1,y()}function ne(){let T=c.getElementById(`menuMain`);if(!T||c.getElementById(a))return;c.head.appendChild(r(`style`,{textContent:Z}));let Y=r(`button`,{type:`button`,id:a},`<b></b><span></span>`);Y.addEventListener(`click`,()=>L()?ge():we());let S=T.querySelector(`:scope > .qs-menu`);S?S.after(Y):T.prepend(Y),y(),c.addEventListener(`fullscreenchange`,z),c.addEventListener(`webkitfullscreenchange`,z),c.addEventListener(`fullscreenerror`,ce),c.addEventListener(`webkitfullscreenerror`,ce)}return typeof ut<`u`&&ut.installed||(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,ne):ne()),{isFullscreen:L,supported:U}})();$.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Ye=(function(){"use strict";let a=`mps-app-mode`,j=`mpsBackToStations`,E=new URL(`../`,ot.href),Z=new URL(`app/`,E).href,C=new Set([E.href,new URL(`index.html`,E).href]),K=y=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${y})`).matches;function te(){return K(`standalone`)||navigator.standalone===!0?!0:K(`fullscreen`)&&!c.fullscreenElement&&!!navigator.serviceWorker?.controller}function G(){try{return st.getItem(a)===`1`}catch{return!1}}function L(){try{st.setItem(a,`1`)}catch{}}let U=y=>y.startsWith(E.href);function R(y){if(!y.href||y.id===j)return!1;let z=y.href.split(`#`)[0];return C.has(z)?(y.href=Z,y.removeAttribute(`target`),!0):y.target===`_blank`&&U(y.href)?(y.removeAttribute(`target`),!0):!1}let ae=`
#${j} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${j}:hover, #${j}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${j} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function i(){let y=c.createElement(`a`);return y.id=j,y.href=Z,y.setAttribute(`aria-label`,`Back to stations`),y.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,y}function r(y){if(y.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...y.childNodes].some(X=>X.nodeType===Node.TEXT_NODE&&X.textContent.trim()))return!0;let z=getComputedStyle(y);return(X=>X&&X!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(X))(z.backgroundColor)||z.backgroundImage!==`none`||parseFloat(z.borderTopWidth)>0||parseFloat(z.borderLeftWidth)>0}function ie(y,z,ne){if(y.left<0||y.top<0||y.right>innerWidth||y.bottom>innerHeight)return!0;let X=[y.left+2,(y.left+y.right)/2,y.right-2],T=[y.top+2,(y.top+y.bottom)/2,y.bottom-2];for(let Y of X)for(let S of T)for(let _ of c.elementsFromPoint(Y,S)){if(_===z||z.contains(_)||ne&&_.contains(ne))continue;if(_===c.documentElement||_===c.body)break;let t=_.getBoundingClientRect();if(!(t.width>=innerWidth*.6||t.height>=innerHeight*.6)&&r(_))return!0}return!1}function ce(y){let z=[y,...y.querySelectorAll(`*`)].filter(S=>S!==y||S.childElementCount===0).filter(S=>S.matches(`img, svg, canvas`)||[...S.childNodes].some(_=>_.nodeType===Node.TEXT_NODE&&_.textContent.trim())).map(S=>S.getBoundingClientRect()).filter(S=>S.width&&S.height);if(!z.length)return y.getBoundingClientRect();let ne=Math.min(...z.map(S=>S.left)),X=Math.max(...z.map(S=>S.right)),T=Math.min(...z.map(S=>S.top)),Y=Math.max(...z.map(S=>S.bottom));return{left:ne,right:X,top:T,bottom:Y,width:X-ne,height:Y-T}}function me(y){let z=y.offsetWidth,ne=y.offsetHeight,X=c.querySelector(`.brand`),T=[];if(X){let S=ce(X),_=Math.max(8,S.top+(S.height-ne)/2);T.push({left:S.right+8,top:_},{left:S.left-8-z,top:_})}T.push({left:8,top:innerHeight-ne-8},{left:8,top:8});for(let S of T){let _={left:S.left,top:S.top,right:S.left+z,bottom:S.top+ne};if(y.style.left=`${S.left}px`,y.style.top=`${S.top}px`,!ie(_,y,X))return S}let Y=T[T.length-2];return y.style.left=`${Y.left}px`,y.style.top=`${Y.top}px`,Y}function we(){L(),c.querySelectorAll(`a[href]`).forEach(R),c.addEventListener(`click`,ne=>{let X=ne.target instanceof Element?ne.target.closest(`a[href]`):null;X&&R(X)},!0);let y=c.createElement(`style`);y.textContent=ae,c.head.appendChild(y);let z=i();c.body.appendChild(z),me(z),Ne(`load`,()=>me(z)),qe(()=>me(z),600),Ne(`resize`,()=>me(z)),Ne(`orientationchange`,()=>qe(()=>me(z),200))}let ge=te()||G();return ge&&(c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,we):we()),{active:ge,picker:Z}})();$.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var Ee=(function(){"use strict";let a={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},j=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],ee=1e4,E=`shipsim.demo.combat`,Z={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},C=()=>({critical:{},places:Object.fromEntries(Object.entries(Z).filter(([,s])=>s).map(([s])=>[s,{raised:!0,strength:ee}]))}),K=[],te=j.map(s=>s.key),G=L();function L(){try{let s=JSON.parse(Be.getItem(E)||`null`);if(s&&typeof s==`object`)return{critical:s.critical||{},places:s.places||{}}}catch{}return C()}function U(){try{Be.setItem(E,JSON.stringify(G))}catch{}R()}function R(){for(let s of K)try{s(G)}catch(o){console.error(o)}B()}ze.addEventListener(`storage`,s=>{s.key===E&&(G=L(),R())});let ae=s=>a[s]??s,i=s=>j.find(o=>o.key===s),r=s=>(G.critical[s]||[]).filter(o=>i(s)?.effects.includes(o)),ie=(s,o)=>r(s).includes(o),ce=s=>{let o=r(s);return o.length?`CRITICAL: ${o.map(ae).join(`; `)}`:``},me=s=>s.filter(o=>r(o).length).map(o=>`CRITICAL \xB7 ${i(o).name}: ${r(o).map(ae).join(`; `)}`);function we(s,o){let v=(o||[]).filter(A=>i(s)?.effects.includes(A));v.length?G.critical[s]=v:delete G.critical[s],U()}function ge(s,o){let v=r(s);we(s,v.includes(o)?v.filter(A=>A!==o):[...v,o])}function y(){G.critical={},U()}function z(s,o=3){let v=G.places[s];return!v||!v.raised&&v.strength>=ee?null:{name:s,raised:!!v.raised,strength:v.strength,maxStrength:ee,radiusKm:o}}let ne=s=>{let o=`${Math.round(s.maxStrength>0?s.strength/s.maxStrength*100:0)}%`;return s.raised&&s.strength>0?`SHIELD UP ${o}`:s.raised?`SHIELD DRAINED`:`SHIELD DOWN ${o}`},X=s=>{let o=z(s);return!!o&&o.raised&&o.strength>0};function T(s,o,v=ee){G.places[s]={raised:!!o,strength:Math.max(0,Math.min(ee,v))},U()}function Y(s,o=!1){s in Z||(Z[s]=!!o,o&&!(s in G.places)?(G.places[s]={raised:!0,strength:ee},U()):B())}function S(){G=C(),U()}function _(s){return K.push(s),()=>K.splice(K.indexOf(s),1)}function t(s){te=s.filter(i),B()}let l$2=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,m$2=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,b=null,x=``;function p(s,o={},v=``){let A=Object.assign(c.createElement(s),o);return v&&(A.innerHTML=v),A}function M(s){let o=p(`div`,{className:`dc-comp`+(r(s.key).length?` dc-hit`:``)});o.dataset.component=s.key,o.appendChild(p(`b`,{textContent:s.name.toUpperCase()}));let v=p(`div`,{className:`dc-effects`});for(let A of s.effects){let re=p(`button`,{type:`button`,textContent:ae(A)});re.dataset.effect=A,re.setAttribute(`aria-pressed`,String(ie(s.key,A))),re.addEventListener(`click`,()=>ge(s.key,A)),v.appendChild(re)}return o.appendChild(v),o}function O(s){let o=G.places[s]||{raised:!1,strength:ee},v=p(`div`,{className:`dc-comp`});v.dataset.place=s,v.appendChild(p(`b`,{textContent:`${s.toUpperCase()} \xB7 ${ne(m(l({},o),{maxStrength:ee}))}`}));let A=p(`div`,{className:`dc-effects`});for(let[re,w,H]of[[`Raise`,!0,ee],[`Drain`,!0,0],[`Lower`,!1,ee]]){let ue=p(`button`,{type:`button`,textContent:re});ue.dataset.shield=re.toLowerCase(),ue.setAttribute(`aria-pressed`,String(!!o.raised===w&&o.strength===H)),ue.addEventListener(`click`,()=>T(s,w,H)),A.appendChild(ue)}return v.appendChild(A),v}function B(){if(!b)return;let s=JSON.stringify([G,te,Object.keys(Z)]);if(s===x)return;x=s;let o=b.querySelector(`.dc-list`),v=j.filter(w=>te.includes(w.key)),A=j.filter(w=>!te.includes(w.key)),re=[...new Set([...Object.keys(Z),...Object.keys(G.places)])];o.replaceChildren(...v.map(M),...A.length?[p(`h3`,{textContent:v.length?`OTHER COMPONENTS`:`COMPONENTS`}),...A.map(M)]:[],p(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...re.map(O))}function D(){B(),c.getElementById(`menuDialog`)?.close(),b.open||b.showModal()}function d(){let s=c.getElementById(`menuMain`);if(!s||s.querySelector(`#openCritical`))return;c.head.appendChild(p(`style`,{textContent:l$2})),b=p(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),b.setAttribute(`aria-labelledby`,`criticalTitle`),b.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${m$2}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,b.querySelector(`.mhead button`).addEventListener(`click`,()=>b.close()),b.querySelector(`#criticalClear`).addEventListener(`click`,y),b.querySelector(`#criticalReset`).addEventListener(`click`,()=>{G.places=C().places,U()}),b.addEventListener(`click`,A=>{A.target===b&&b.close()}),c.body.appendChild(b);let o=p(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);o.setAttribute(`aria-haspopup`,`dialog`),o.addEventListener(`click`,D);let v=s.querySelector(`.qs-menu`);v?v.after(o):s.prepend(o)}c.readyState===`loading`?c.addEventListener(`DOMContentLoaded`,d):d();let I={EFFECTS:a,COMPONENTS:j,PLACE_MAX:ee,text:ae,component:i,critical:r,has:ie,banner:ce,lines:me,set:we,toggle:ge,clearCritical:y,placeShield:z,placeShieldText:ne,shielded:X,setPlaceShield:T,registerPlace:Y,reset:S,onChange:_,page:t,open:D};return ze.DemoCombat=I,I})();ze.DemoCombat!==void 0&&(Ee=ze.DemoCombat),$.script(`Shields/shields.js`,{src:`shields.js?v=20261109`});var Ve=(function(){"use strict";let{$:a,clamp:j,say:ee,verticalSlider:E,fieldForm:Z,numberFormat:C,niceStep:K}=Le,te=.1,G=`http://www.w3.org/2000/svg`,L=[`Forward`,`Starboard`,`Aft`,`Port`],U=[`FWD`,`STBD`,`AFT`,`PORT`],R=40,ae={maxSeo:400,extension:20,hullLength:120,recoveryMs:1e3,recoveryValue:10,recover:!0,damageAmount:40,integrity:100,minimumIntegrity:20,extensionRetention:40,enemyFire:!0,enemyFireSeconds:4,enemyDrift:!0},i=l({},ae),r;function ie(){Object.assign(i,ae),r={shields:!0,quadrants:L.map(e=>({name:e,allocation:25,drain:0})),ships:[ce(0,30)],enemies:[],recoveryElapsed:0}}function ce(e,n){let g=e*Math.PI/3,h=180+e*45;return{name:`Rescue ship `+(e+1),x:Math.cos(g)*h,y:Math.sin(g)*h,length:90+e*10,heading:n}}let me=[[300,12],[75,9],[200,15],[130,11],[20,18],[250,8]];function we(e){let[n,g]=me[e];return{name:`Raider `+(e+1),bearing:n,range:g,drift:e%2?-1.5:1.5,fireIn:i.enemyFireSeconds*(.5+e*.17),firedAt:-1e9}}ie();let ge=()=>Ee.critical(`shields`),y=()=>ge().includes(`seo-halved`)?.5:1,z=null,ne=null;function X(){return ge().includes(`quadrant-disabled`)?(z===null&&(z=ne??2),z):z=null}let T=e=>r.quadrants.indexOf(e)===X(),Y=()=>i.maxSeo*y(),S=()=>Y()*(1-(i.extension-20)/480*(1-i.extensionRetention/100)),_=()=>{let e=X();return e===null?1:Math.max(0,100-r.quadrants[e].allocation)/100},t=()=>S()*_(),l$3=()=>i.hullLength/2+i.extension,m$3=()=>r.shields&&i.integrity>0&&i.integrity>=i.minimumIntegrity,b=e=>T(e)?0:S()*e.allocation/100,x=e=>m$3()&&!T(e)?Math.max(0,b(e)-e.drain):0,p=()=>r.quadrants.reduce((e,n)=>e+x(n),0);function M(e){if(T(e))return`disabled`;if(!m$3())return`off`;let n=b(e)>0?x(e)/b(e):0;return x(e)<=0?`down`:n<.1?`bad`:n<.5?`warn`:`good`}let O={good:`#58aaff`,warn:`#f4ca59`,bad:`#ff5968`,down:`#ff5968`,off:`#5c7b97`,disabled:`#a24a58`},B=(e,n)=>Math.floor(((Math.atan2(e,-n)*180/Math.PI+360)%360+45)%360/90);function D(e){let n=(e.heading||0)*Math.PI/180,g=Math.cos(n),h=Math.sin(n);return[-40/2,R/2].flatMap(N=>[-e.length/2,e.length/2].map(V=>[e.x+N*g-V*h,e.y+N*h+V*g]))}let d=e=>B(Math.sin(e*Math.PI/180),-Math.cos(e*Math.PI/180)),I=1e9,s=()=>r.enemies.filter(e=>e.range<=I),o=()=>L.map((e,n)=>s().filter(g=>d(g.bearing)===n).length),v=e=>m$3()&&D(e).every(([n,g])=>Math.hypot(n,g)<=l$3()&&x(r.quadrants[B(n,g)])>0),A=e=>Math.ceil(Math.max(...D(e).map(([n,g])=>Math.hypot(n,g)))-i.hullLength/2);function re(){return i.integrity<=0?`The shield generator is destroyed.`:i.integrity<i.minimumIntegrity?`Module integrity ${C(i.integrity)}% is below the ${C(i.minimumIntegrity)}% needed to raise shields.`:null}function w(){if(!r.shields){let e=re();if(e)return ee(e),le()}r.shields=!r.shields,ee(r.shields?`Shields raised.`:`Shields lowered.`),le()}function H(){r.quadrants.forEach(e=>e.allocation=25),ee(`Facings balanced at 25% each.`),le()}function ue(e,n){n=j(Number(n)||0,0,100);let g=r.quadrants.reduce((h,N,V)=>h+(V===e?0:N.allocation),0);r.quadrants.forEach((h,N)=>h.allocation=N===e?n:g?(100-n)*h.allocation/g:(100-n)/3),le()}let Ce=[],ye=2500,oe=null,pe=e=>!!oe&&oe.index===e&&Re.now()-oe.at<ye;function ht(e,{bearing:n=e*90,enemy:g=null}={}){let h=r.quadrants[e],N=i.damageAmount;if(!(N>0))return;let V=x(h)<=0;V||(h.drain+=N);let fe=Re.now();Ce.push({index:e,bearing:n,at:fe,bypass:V,enemy:g}),ne=e,oe={index:e,at:fe},g||ee(T(h)?`${h.name} facing is disabled: the hit reached the hull.`:V?`${h.name} facing is down: the hit reached the hull.`:`${h.name} facing hit: ${C(N)} SEO drained.`),le()}function At(){r.ships.length>=6||(r.ships.push(ce(r.ships.length,Math.floor(Math.random()*360))),le())}function Lt(){r.enemies.length>=6||(r.enemies.push(we(r.enemies.length)),le())}function gt(e=te){for(let h of r.enemies)i.enemyDrift&&(h.bearing=(h.bearing+h.drift*e+360)%360),i.enemyFire&&(h.fireIn-=e,!(h.fireIn>1e-6)&&(h.fireIn+=Math.max(.5,i.enemyFireSeconds),h.firedAt=Re.now(),ht(d(h.bearing),{bearing:h.bearing,enemy:h.name})));if(!i.recover||!m$3())return void(r.recoveryElapsed=0);r.recoveryElapsed+=e*1e3;let n=Math.max(100,i.recoveryMs);if(r.recoveryElapsed+1e-6<n)return;let g=Math.floor((r.recoveryElapsed+1e-6)/n);r.recoveryElapsed=Math.max(0,r.recoveryElapsed-g*n),r.quadrants.forEach(h=>h.drain=Math.max(0,h.drain-Math.max(0,i.recoveryValue)*g))}let pt=E(a(`extensionSlider`),{min:20,max:500,step:1,keyStep:5,value:i.extension,format:e=>e+` metres`,onInput:e=>{i.extension=e,le()}});pt.setTicks([20,100,200,300,400,500].map(e=>({value:e,label:e+` m`})));let It=L.map((e,n)=>{let g=c.createElement(`div`);g.className=`facing-control`,g.innerHTML=`<small><i></i>${U[n]}</small><b>25%</b><div class="vslider range-slider facing-slider" aria-label="${e} allocation"></div>`,a(`facingSliders`).append(g);let h=E(g.querySelector(`.vslider`),{min:0,max:100,step:0,keyStep:1,value:25,format:N=>N.toFixed(1)+` percent`,onInput:N=>ue(n,N)});return h.setTicks([0,25,50,75,100].map(N=>({value:N}))),{column:g,slider:h}});a(`facingRows`).replaceChildren(...L.map(e=>{let n=c.createElement(`tr`);return n.innerHTML=`<th><i></i>${e.toUpperCase()}<em class="threat"></em></th><td></td><td></td><td></td>`,n}));let se=(e,n,g)=>{let h=c.createElementNS(G,e);for(let[N,V]of Object.entries(n))h.setAttribute(N,V);return g?.append(h),h},ft=()=>{let e=Math.max(0,...r.ships.flatMap(n=>D(n).map(([g,h])=>Math.hypot(g,h))));return j(Math.max(l$3()*1.3,e*1.12,160),160,640)},$e=ft(),Dt=()=>370/$e,ve=474,Pe=428,k=e=>e.toFixed(1);function He(e,n,g){let h=he=>[e*Math.cos(he*Math.PI/180),e*Math.sin(he*Math.PI/180)],[N,V]=h(n),[fe,Me]=h(g);return`M${k(N)} ${k(V)} A${k(e)} ${k(e)} 0 0 1 ${k(fe)} ${k(Me)}`}let Xe=a(`compass`);se(`circle`,{r:ve,class:`c-ring`},Xe);for(let e=0;e<360;e+=10){let n=(e-90)*Math.PI/180,g=e%30===0,h=ve-(g?16:8);se(`line`,{x1:k(Math.cos(n)*h),y1:k(Math.sin(n)*h),x2:k(Math.cos(n)*ve),y2:k(Math.sin(n)*ve),class:`c-tick`+(g?` major`:``)},Xe),g&&(se(`text`,{x:k(Math.cos(n)*(ve-34)),y:k(Math.sin(n)*(ve-34)+5),class:`c-num`,"text-anchor":`middle`},Xe).textContent=String(e).padStart(3,`0`))}let je=(e,n)=>[Math.sin(e*Math.PI/180)*n,-Math.cos(e*Math.PI/180)*n];function Ot(e){let n=Dt(),g=l$3()*n,h=a(`grid`);h.replaceChildren();let N=K($e/3);for(let u=N;u*n<=Pe-10;u+=N)se(`circle`,{r:k(u*n),class:`g-ring`},h),se(`text`,{x:k(u*n*.71+6),y:k(-u*n*.71-6),class:`g-ring-label`},h).textContent=C(u)+` M`;se(`path`,{d:`M-${ve-40} 0H${ve-40}M0 -${ve-40}V${ve-40}`,class:`g-axis`},h);let V=k((ve-40)/Math.SQRT2);se(`path`,{d:`M-${V} -${V}L${V} ${V}M-${V} ${V}L${V} -${V}`,class:`g-boundary`},h);let fe=a(`facings`),Me=o();if(fe.replaceChildren(),m$3()?r.quadrants.forEach((u,F)=>{let P=F*90-135,f=P+90,W=M(u),Q=O[W],de=Ce.some(be=>be.index===F&&!be.bypass&&e-be.at<450),J=se(`g`,{class:`facing `+W+(de?` flash`:``),"data-facing":u.name},fe);W!==`down`&&W!==`disabled`&&se(`path`,{d:`M0 0 L${He(g,P,f).slice(1)} Z`,fill:Q,class:`f-wedge`},J),se(`path`,{d:He(g,P+1.5,f-1.5),stroke:Q,class:`f-arc`+(W===`down`?` down`:W===`disabled`?` down disabled`:``)},J),Me[F]&&se(`path`,{d:He(g+11,P+3,f-3),class:`f-threat`},J)}):se(`circle`,{r:k(g),class:`f-offline`},fe),oe&&e-oe.at<ye){let u=oe.index*90-135;se(`path`,{d:He(g+22,u+4,u+86),class:`f-lasthit`,"data-last-hit":L[oe.index],opacity:Math.floor((e-oe.at)/250)%2?.3:1},fe)}let he=a(`ships`);he.replaceChildren();let q=u=>{let F=u.map(([f])=>f),P=u.map(([,f])=>f);return{x:Math.min(...F)-4,y:Math.min(...P)-4,w:Math.max(...F)-Math.min(...F)+8,h:Math.max(...P)-Math.min(...P)+8}},xe=[{x:-20*n,y:-(i.hullLength/2)*n,w:R*n,h:i.hullLength*n}],Fe=r.ships.map(u=>{let F=v(u),P=u.x*n,f=u.y*n,W=u.length*1.04*n,Q=R*n,de=u.length*n,J=se(`g`,{class:`ship `+(F?`safe`:`exposed`),"data-ship":u.name},he);se(`image`,{href:`../Helm/assets/terran-escort-top.png`,x:k(P-W/2),y:k(f-W/2),width:k(W),height:k(W),transform:`rotate(${90+u.heading} ${k(P)} ${k(f)})`,filter:`url(#tintBlue)`},J),se(`rect`,{x:k(P-Q/2-4),y:k(f-de/2-4),width:k(Q+8),height:k(de+8),rx:4,class:`s-box`,transform:`rotate(${u.heading} ${k(P)} ${k(f)})`},J);let be=q(D(u).map(([Se,De])=>[Se*n,De*n]));return xe.push(be),{ship:u,safe:F,group:J,box:be}});a(`ownShip`).setAttribute(`transform`,`scale(${n.toFixed(4)})`);let Te=[],Ae=(u,F)=>u.x<F.x+F.w&&F.x<u.x+u.w&&u.y<F.y+F.h&&F.y<u.y+u.h,Ie=u=>[[u.x,u.y],[u.x+u.w,u.y],[u.x,u.y+u.h],[u.x+u.w,u.y+u.h]].every(([F,P])=>Math.hypot(F,P)<=Pe);function Et(u,F,P,f,W){let Q=Math.max(...f.map(([J,,be])=>Nt(J,be)))+8,de=f[0][1]+W*(f.length-1)+f[f.length-1][1]*.35+4;return{x:P===`middle`?u-Q/2:P===`end`?u-Q:u,y:F-f[0][1]-2,w:Q,h:de}}function nt(u,F,P){let f=([de,J,be])=>{let Se=Et(de,J,be,F,P);return(Ie(Se)?0:1e3)+Te.filter(De=>Ae(Se,De)).length*100+xe.filter(De=>Ae(Se,De)).length},W=u[0],Q=Infinity;for(let de of u){let J=f(de);if(J<Q&&([W,Q]=[de,J]),!J)break}return Te.push(Et(W[0],W[1],W[2],F,P)),W}function at(u,[F,P,f],W,Q,de={}){W.forEach(([J,,be],Se)=>se(`text`,l({x:k(F),y:k(P+Se*Q),class:be,"text-anchor":f},Se?de:{}),u).textContent=J)}let Ct=a(`labels`);Ct.replaceChildren(),r.quadrants.forEach((u,F)=>{let P=M(u),f=P===`disabled`?`DISABLED`:P===`off`?`OFFLINE`:P===`down`?`DOWN`:`${k(x(u))} / ${k(b(u))}`,W=[[u.name.toUpperCase(),16,`l-name`],[f,19,`l-value`]],Q=J=>[[0,-J-13,`middle`],[J,0,`start`],[0,J+16,`middle`],[-J,0,`end`]][F],de=[];for(let J=g+28;J<=Pe;J+=10)de.push(Q(J));de.push(Q(Math.min(g,Pe)-(F%2?150:60))),at(Ct,nt(de,W,24),W,24,{fill:O[P],"data-facing":u.name})});for(let{ship:u,safe:F,group:P,box:f}of Fe){let W=[[u.name,16,`s-name`],[`${C(Math.round(Math.hypot(u.x,u.y)))} M \xB7 ${F?`PROTECTED`:`EXPOSED`}`,13,`s-detail`]],Q=f.y+f.h/2;at(P,nt([[f.x+f.w+10,Q-2,`start`],[f.x-10,Q-2,`end`],[f.x+f.w/2,f.y-26,`middle`],[f.x+f.w/2,f.y+f.h+18,`middle`],[f.x+f.w+10,f.y+4,`start`],[f.x-10,f.y+f.h,`end`],[f.x+f.w+10,f.y+f.h+18,`start`],[f.x-10,f.y-26,`end`],[f.x+f.w/2,f.y-60,`middle`],[f.x+f.w/2,f.y+f.h+52,`middle`],[f.x+f.w+50,Q-2,`start`],[f.x-50,Q-2,`end`]],W,20),W,20)}let Mt=a(`enemies`);Mt.replaceChildren();for(let u of s()){let[F,P]=je(u.bearing,ve),f=e-u.firedAt<400,W=se(`g`,{class:`enemy`+(f?` firing`:``),"data-enemy":u.name},Mt);se(`circle`,{cx:k(F),cy:k(P),r:f?13:9,class:`e-dot`},W);let Q=[[u.name.toUpperCase(),14,`e-name`],[`${C(u.range)} KM \xB7 ${String(Math.round(u.bearing)%360).padStart(3,`0`)}\xB0`,12,`e-detail`]],de=Math.sin(u.bearing*Math.PI/180),J=de>.35?`end`:de<-.35?`start`:`middle`;at(W,nt([380,355,330,305].map(Se=>{let[De,qt]=je(u.bearing,Se);return[De,qt+(Math.cos(u.bearing*Math.PI/180)<-.35?12:0),J]}),Q,17),Q,17)}let rt=a(`hits`);for(rt.replaceChildren();Ce.length&&e-Ce[0].at>900;)Ce.shift();let it=0;for(let u of Ce){let F=(e-u.at)/900,[P,f]=je(u.bearing,u.bypass?0:g);if(u.bypass&&(it=Math.max(it,1-F)),u.enemy&&F<.5){let[W,Q]=je(u.bearing,ve);se(`line`,{x1:k(W),y1:k(Q),x2:k(P),y2:k(f),class:`shot-trace`,opacity:(1-F*2).toFixed(2)},rt)}se(`circle`,{cx:k(P),cy:k(f),r:k(8+F*46),class:`hit-ripple`+(u.bypass?` bypass`:``),opacity:(1-F).toFixed(2)},rt)}a(`hullHit`).setAttribute(`opacity`,(it*.8).toFixed(2))}let Je=new Map,Qe=se(`text`,{class:`ruler`,"aria-hidden":`true`,x:0,y:-2e3},a(`envelope`));function Nt(e,n){let g=n+`|`+e;if(!Je.has(g)){Qe.setAttribute(`class`,n),Qe.textContent=e;let h=Qe.getComputedTextLength();if(!h)return e.length*11;Je.set(g,h)}return Je.get(g)}let bt=Re.now();function vt(e){let n=Math.min(.1,(e-bt)/1e3);bt=e,$e+=(ft()-$e)*Math.min(1,n*6),Ot(e),dt(vt)}let yt=e=>k(e)+` SEO`;function Rt(){return i.integrity<=0?[`DESTROYED`,`bad`]:r.shields?m$3()?r.quadrants.some(e=>x(e)<=0&&!T(e))?[`FACING DOWN`,`bad`]:r.quadrants.some(T)?[`FACING DISABLED`,`bad`]:[`SHIELDS UP`,``]:[`OFFLINE`,`bad`]:[`SHIELDS DOWN`,`warn`]}function $t(){if(i.integrity<=0)return[`Shield generator destroyed. The ship has no shields.`,`bad`];if(i.integrity<i.minimumIntegrity)return[`Module integrity ${C(i.integrity)}% is below the ${C(i.minimumIntegrity)}% minimum. Shields cannot hold.`,`bad`];let e=o(),n=r.enemies.length;if(!r.shields)return n?[`Shields down with ${n} enem${n===1?`y`:`ies`} in range. Raise shields.`,`bad`]:[`Shields down. Raise shields to protect the ship.`,`warn`];let g=r.quadrants.filter(q=>x(q)<=0&&!T(q));if(g.length)return[`${g.map(q=>q.name).join(`, `)} facing down. Hits there reach the hull.`,`bad`];let h=r.quadrants.find(T);if(h)return[`${h.name} facing disabled by critical damage: hits there reach the hull`+(h.allocation>.05?`. Move its ${h.allocation.toFixed(0)}% to the other facings.`:` until the generator is fully repaired.`),`bad`];if(n){let q=e.indexOf(Math.max(...e)),xe=L[q],Fe=r.quadrants[q].allocation;if(r.quadrants.some((Ae,Ie)=>e[Ie]<e[q]&&Ae.allocation>=Fe-.05))return[`Enemy fire on the ${xe} facing (${e[q]} contact${e[q]===1?``:`s`}). Move allocation to ${xe}.`,`warn`]}let N=r.quadrants.filter(q=>M(q)===`bad`),V=r.quadrants.filter(q=>M(q)===`warn`),fe=i.recover&&i.recoveryValue>0?` Recovering ${C(i.recoveryValue)} SEO every ${C(i.recoveryMs/1e3)} s.`:` Recovery is off.`;if(N.length)return[`${N.map(q=>q.name).join(`, `)} facing below 10%.`+fe,`bad`];if(V.length)return[`${V.map(q=>q.name).join(`, `)} facing below 50%.`+fe,`warn`];let Me=r.ships.filter(q=>!v(q));if(Me.length){let q=A(Me[0]);return[`${Me[0].name} is not fully protected. `+(q<=500?`Extend shields to ${q} m.`:`It is beyond the 500 m reach.`),`warn`]}let he=n?` \xB7 ${L[e.indexOf(Math.max(...e))]} reinforced against ${n} enem${n===1?`y`:`ies`}`:``;return[(r.ships.length?`Shields up \xB7 all facings holding \xB7 ${r.ships.length} nearby ship${r.ships.length===1?``:`s`} protected`:`Shields up · all facings holding`)+he+`.`,`good`]}function le(){let e=m$3(),[n,g]=Rt();a(`state`).textContent=n,a(`stateBox`).dataset.level=g,a(`emitterState`).textContent=i.integrity<=0?`DESTROYED`:r.shields?e?`ONLINE`:`OFFLINE`:`STANDBY`,a(`emitterState`).dataset.level=i.integrity<=0||r.shields&&!e?`bad`:r.shields?``:`warn`,a(`maxSeo`).textContent=C(Y()),a(`availableSeo`).textContent=k(t()),pt.set(i.extension),a(`extensionValue`).textContent=i.extension+` m`,a(`radiusNote`).textContent=`radius ${C(l$3())} m`,a(`radiusReading`).textContent=C(l$3())+` m`,a(`totalReading`).textContent=yt(p()),a(`integrityReading`).textContent=C(i.integrity)+`%`,a(`integrityReading`).className=i.integrity<i.minimumIntegrity?`bad`:i.integrity<50?`warn`:``;let h=r.quadrants.reduce((he,q)=>he+q.allocation,0),N=o();a(`allocationNote`).textContent=`ALLOCATED ${Math.round(h)}%`,r.quadrants.forEach((he,q)=>{let{column:xe,slider:Fe}=It[q],Te=M(he);Fe.set(he.allocation),xe.dataset.level=Te,xe.querySelector(`b`).textContent=k(he.allocation)+`%`;let Ae=a(`facingRows`).children[q],Ie=Ae.querySelectorAll(`td`);Ae.dataset.level=Te,Ie[0].textContent=k(b(he)),Ie[1].textContent=k(he.drain),Ie[2].textContent=Te===`disabled`?`DISABLED`:Te===`off`?`—`:k(x(he)),Ae.dataset.lastHit=String(pe(q)),xe.dataset.lastHit=String(pe(q)),xe.title=Te===`disabled`?`${he.name} facing disabled (critical damage): its allocation holds nothing.`:``,Ae.querySelector(`.threat`).textContent=N[q]?`◆ `+N[q]:``,xe.dataset.threat=String(N[q]||0)}),Ft(),a(`recoveryNote`).textContent=i.recover?`Recovery: ${C(i.recoveryValue)} SEO per facing every ${C(i.recoveryMs/1e3)} s while the shields hold.`:`Recovery is off.`;let V=!r.shields&&re();a(`toggleLabel`).textContent=r.shields?`LOWER SHIELDS`:`RAISE SHIELDS`,a(`shieldToggle`).classList.toggle(`blocked`,!!V),a(`shieldToggle`).setAttribute(`aria-disabled`,String(!!V)),a(`shieldToggle`).dataset.state=r.shields?`up`:`down`,a(`coverageBtn`).dataset.alert=String(r.ships.some(he=>!v(he)));let[fe,Me]=$t();a(`advisory`).textContent=fe,a(`advisory`).dataset.level=Me,a(`coverageDialog`).open&&zt(),a(`diagnosticsDialog`).open&&Bt(),a(`menuDialog`).open&&xt()}let wt=null;function Ft(){let e=ge(),n=X();a(`seoHalved`).hidden=!e.includes(`seo-halved`);let g=e.length?`Shield generator: ${e.map(V=>Ee.text(V)+(V===`quadrant-disabled`&&n!==null?` (${L[n]})`:``)).join(`; `)}`:``;if(g===wt)return;wt=g;let h=a(`criticalBanner`);h.hidden=!g;let N=c.createElement(`div`);N.append(Object.assign(c.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${g}`),h.replaceChildren(...g?[N]:[])}function zt(){let e=r.ships.filter(v).length;a(`coverageCount`).textContent=r.ships.length?`${e} OF ${r.ships.length} PROTECTED`:``,a(`coverageList`).replaceChildren(...r.ships.length?r.ships.map(n=>{let g=v(n),h=A(n),N=c.createElement(`div`);return N.className=`coverage-row `+(g?`safe`:`exposed`),N.dataset.ship=n.name,N.innerHTML=`<b></b><small></small><em></em>`,N.querySelector(`b`).textContent=n.name,N.querySelector(`small`).textContent=`${C(Math.round(Math.hypot(n.x,n.y)))} m away \xB7 ${n.length} m hull \xB7 heading ${String(n.heading).padStart(3,`0`)}\xB0 \xB7 ${L[B(n.x,n.y)]} facing`,N.querySelector(`em`).textContent=g?`PROTECTED`:m$3()?h>i.extension?h<=500?`EXTEND TO ${h} M`:`BEYOND REACH`:`FACING DOWN`:`SHIELDS NOT HOLDING`,N}):[Object.assign(c.createElement(`p`),{className:`mnote`,textContent:`No ships nearby.`})])}function Bt(){let e=[[`Max SEO`,C(Y())+(y()<1?` (halved from ${C(i.maxSeo)}: critical damage)`:``)],[`Critical damage`,ge().length?ge().map(Ee.text).join(`; `):`None`],[`Available SEO`,k(t())],[`Shield extension`,i.extension+` m`],[`Envelope radius`,C(l$3())+` m`],[`Hull`,`${i.hullLength} \xD7 ${R} m`],[`SEO kept at 500 m`,C(i.extensionRetention)+`%`],[`Shields raised`,r.shields?`Yes`:`No`],[`Shields holding`,m$3()?`Yes`:`No`],[`Module integrity`,C(i.integrity)+`%`],[`Minimum integrity`,C(i.minimumIntegrity)+`%`],[`Recovery`,i.recover?`${C(i.recoveryValue)} SEO every ${C(i.recoveryMs)} ms`:`Off`],[`Total remaining`,yt(p())],...r.quadrants.map(n=>[n.name,T(n)?`${k(n.allocation)}% \xB7 DISABLED (critical damage)`:`${k(n.allocation)}% \xB7 ${k(b(n))} SEO \xB7 drain ${k(n.drain)} \xB7 left ${k(x(n))}`]),[`Nearby ships`,r.ships.length?`${r.ships.filter(v).length} of ${r.ships.length} protected`:`None`],[`Enemies`,r.enemies.length?r.enemies.map(n=>`${n.name} ${String(Math.round(n.bearing)%360).padStart(3,`0`)}\xB0`).join(` · `):`None`],[`Enemy fire`,i.enemyFire?`Every ${C(i.enemyFireSeconds)} s at hit strength ${C(i.damageAmount)}`:`Off`]];a(`diagnostics`).replaceChildren(...e.map(([n,g])=>{let h=c.createElement(`div`);return h.append(Object.assign(c.createElement(`dt`),{textContent:n.toUpperCase()}),Object.assign(c.createElement(`dd`),{textContent:g})),h}))}for(let e of[`coverageDialog`,`diagnosticsDialog`])a(e).addEventListener(`opened`,le);let Ze=(e,n,g)=>({title:e,unit:`%`,value:i[n],decimals:0,format:h=>C(h)+`%`,validate:h=>h<g||h>100?`Enter ${g} to 100%.`:null}),_e=Z(a(`menuDialog`),{damageAmount:{title:`HIT STRENGTH`,unit:`SEO`,value:i.damageAmount,decimals:1,format:e=>C(e)+` SEO`,validate:e=>e<=0?`Enter a strength above zero.`:null},recoveryMs:{title:`RECOVERY INTERVAL`,unit:`ms`,value:i.recoveryMs,decimals:0,format:e=>C(e)+` ms`,validate:e=>e<100?`Enter at least 100 ms.`:null},recoveryValue:{title:`RECOVERY PER FACING`,unit:`SEO`,value:i.recoveryValue,decimals:1,format:e=>C(e)+` SEO`,validate:e=>e<0?`Recovery cannot be negative.`:null},maxSeo:{title:`MAX SEO`,unit:`SEO`,value:i.maxSeo,decimals:0,format:C,validate:e=>e<0?`Output cannot be negative.`:null},extensionRetention:Ze(`SEO KEPT AT 500 M`,`extensionRetention`,0),integrity:Ze(`MODULE INTEGRITY`,`integrity`,0),minimumIntegrity:Ze(`MINIMUM INTEGRITY`,`minimumIntegrity`,1),enemyFireSeconds:{title:`ENEMY FIRE INTERVAL`,unit:`s`,value:i.enemyFireSeconds,decimals:1,format:e=>C(e)+` s`,validate:e=>e<.5?`Enter at least 0.5 seconds.`:null}},{onChange(e,n){i[e]=n,le()}});function et(){for(let e of Object.keys(_e.values))_e.values[e]=i[e];_e.paint()}function xt(){a(`recover`).checked=i.recover,a(`enemyFire`).checked=i.enemyFire,a(`enemyDrift`).checked=i.enemyDrift,a(`addEnemy`).disabled=r.enemies.length>=6,a(`clearEnemies`).disabled=!r.enemies.length,a(`addShip`).disabled=r.ships.length>=6,a(`clearShips`).disabled=!r.ships.length}function tt(e){a(`menuMain`).hidden=e!==`main`,a(`demoControls`).hidden=e!==`demo`,a(`menuBack`).hidden=e===`main`,a(`menuTitle`).textContent=e===`main`?`MENU`:`DEMO CONTROLS`}a(`menuBtn`).onclick=()=>{tt(`main`),Le.openDialog(`menuDialog`)},a(`openDemoControls`).onclick=()=>{et(),tt(`demo`),xt()},a(`menuBack`).onclick=()=>tt(`main`),c.querySelectorAll(`[data-hit]`).forEach(e=>e.onclick=()=>ht(+e.dataset.hit)),a(`recover`).onchange=()=>{i.recover=a(`recover`).checked,le()},a(`addShip`).onclick=At,a(`addEnemy`).onclick=Lt,a(`clearEnemies`).onclick=()=>{r.enemies=[],le()},a(`enemyFire`).onchange=()=>{i.enemyFire=a(`enemyFire`).checked,le()},a(`enemyDrift`).onchange=()=>{i.enemyDrift=a(`enemyDrift`).checked,le()},a(`clearShips`).onclick=()=>{r.ships=[],le()},a(`resetDemo`).onclick=()=>{ie(),ne=oe=null,et(),a(`menuDialog`).close(),ee(`Demo reset. Shields up, facings balanced, no drain, one rescue ship and no enemies.`),le()},Le.wireDialogs(),a(`shieldToggle`).onclick=w,a(`balance`).onclick=H,Ee.page([`shields`]),Ee.onChange(le),le();let St=Ge(kt,te*1e3);function kt(){gt(),le()}return dt(vt),Le.startClock(),Le.guardTouch(),{state:()=>m(l({},r),{quadrants:r.quadrants.map(e=>m(l({},e),{seo:b(e),remaining:x(e),level:M(e)})),ships:r.ships.map(e=>m(l({},e),{covered:v(e),extensionNeeded:A(e)})),enemies:r.enemies.map(e=>m(l({},e),{facing:L[d(e.bearing)]})),threats:o(),settings:l({},i),effectiveSeo:t(),radius:l$3(),functioning:m$3(),view:$e,critical:ge(),disabled:X(),maxSeo:Y(),lastHit:oe&&Re.now()-oe.at<ye?L[oe.index]:null}),step:e=>{for(let n=0;n<e-1e-9;n+=te)gt(te);le()},pause:e=>{Tt(St),e||(St=Ge(kt,te*1e3))},configure:e=>{Object.assign(i,e),et(),le()}}})();$.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ke=(function(){"use strict";let a=`xmps-demo-habitability`;function j(){try{let L=JSON.parse(Be.getItem(a)||`null`);return L&&typeof L.habitable==`boolean`?L:{habitable:!0}}catch{return{habitable:!0}}}function ee(L,U=``){let R=j();if(!(R.habitable===L&&(L||R.cause===U))){try{Be.setItem(a,JSON.stringify({habitable:L,cause:U,at:ct.now()}))}catch{}K()}}let E=null,Z=null;function C(){let L=c.createElement(`style`);L.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,c.head.append(L),E=c.createElement(`div`),E.className=`non-habitable`,E.id=`nonHabitable`,E.setAttribute(`role`,`alertdialog`),E.setAttribute(`aria-modal`,`true`),E.setAttribute(`aria-labelledby`,`nonHabitableTitle`),E.hidden=!0,E.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,c.body.append(E)}function K(){if(!E)return;let L=j();if(E.hidden=L.habitable,E.querySelector(`#nonHabitableCause`).textContent=L.cause?L.cause.toUpperCase():``,E.querySelectorAll(`button, a`).forEach(U=>U.remove()),Z){let U=Object.assign(c.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});U.onclick=Z,E.append(U)}else E.append(Object.assign(c.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));L.habitable||c.querySelectorAll(`dialog[open]`).forEach(U=>U.close())}let te=!1;function G({onRestart:L}={}){Z=L||Z,E||C(),te||(te=!0,Ne(`storage`,U=>{(U.key===a||U.key===null)&&K()})),K()}return c.currentScript?.hasAttribute(`data-watch`)&&(c.body?G():Ne(`DOMContentLoaded`,()=>G())),{KEY:a,read:j,report:ee,watch:G}})();return{ConsoleUI:[()=>Le,a=>{Le=a}],QuickSwitch:[()=>We,a=>{We=a}],FullscreenMenu:[()=>Ue,a=>{Ue=a}],AppShell:[()=>Ye,a=>{Ye=a}],DemoCombat:[()=>Ee,a=>{Ee=a}],ShieldControl:[()=>Ve,a=>{Ve=a}],Habitability:[()=>Ke,a=>{Ke=a}]}}export{on as background,dn as css,an as folder,cn as markup,ln as rootAttributes,un as run,mn as scripts,rn as slug,sn as webgl};