import{n as m,r as n,t as l}from"./main-3FGQLQWZ.js";var an=`Reactor`;var rn=`reactor`;var on=!1;var sn=!1;var ln={class:`reactor`};var cn=`/* Shared/console.css */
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

/* Reactor/styles.css */
/* Reactor Control. The shared console look is in ../Shared/console.css; this adds the reactor schematic,
   the slider panels and the dialogs only this console has. The console is used in landscape. */
:root { --left-w: 17rem; --right-w: 17rem; --advisory-h: 2.6rem; }

/* Top bar title */
.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.reactor-state[data-level="warn"] { color: var(--amber); }
.reactor-state[data-level="bad"] { color: var(--red); }
.reactor-state[data-level="off"] { color: var(--muted); }

/* A faint chart grid behind the schematic */
.mps-console.reactor {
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
.s-label.fault { fill: #ff6b78; }
.s-value { fill: var(--text); font-size: 22px; font-weight: 600; }
.s-value-sm { fill: #e8fff8; font-size: 16px; font-weight: 600; paint-order: stroke; stroke: rgba(2, 10, 20, 0.6); stroke-width: 3px; }
.s-value.bad { fill: #ff8f9b; }
.s-value.good { fill: #7ff0b4; }
.s-caption { fill: var(--muted); font-size: 13.5px; letter-spacing: 1.4px; }
.s-shell { fill: rgba(8, 24, 44, 0.88); stroke: var(--edge); stroke-width: 2; }
.s-glass { fill: none; stroke: rgba(150, 210, 255, 0.35); stroke-width: 1.5; }
.s-backing { fill: rgba(2, 8, 18, 0.84); }
.s-divider { stroke: var(--edge-soft); stroke-width: 1.5; }
.s-pipe { fill: url(#pipeShell); stroke: #4b86b8; stroke-width: 2; }
.s-channel { fill: #020a14; }
.s-stream { fill: none; stroke-width: 12; stroke-linecap: round; stroke-dasharray: 8 18; }
.s-stream.fuel { stroke: #7cf0c9; filter: drop-shadow(0 0 4px #7cf0c9); }
.s-stream.power { stroke: var(--cyan); filter: drop-shadow(0 0 4px var(--cyan)); }
.s-stream.coolant { stroke: #7bb4ff; stroke-width: 9; filter: drop-shadow(0 0 3px #7bb4ff); }
.s-coolant-shell { fill: none; stroke: #2b5880; stroke-width: 28; stroke-linejoin: round; }
.s-pump { fill: #0e2742; stroke: #4b86b8; stroke-width: 2; }
.s-rotor { fill: #9cc8ff; }
.s-ring-outer { fill: none; stroke: rgba(215, 170, 103, 0.3); stroke-width: 2; }
.s-ring { fill: none; stroke: #d7aa67; stroke-width: 5; transition: stroke 0.3s, stroke-width 0.3s; }
#confinementRing[data-state="unstable"] { filter: drop-shadow(0 0 6px rgba(255, 64, 72, 0.7)); }
#confinementRing[data-state="off"] { filter: drop-shadow(0 0 3px rgba(61, 139, 255, 0.7)); }
.s-core-value { fill: #fff; font-size: 34px; font-weight: 700; paint-order: stroke; stroke: rgba(2, 12, 24, 0.75); stroke-width: 5px; }
.s-core-caption { fill: #eaf8ff; font-size: 13.5px; letter-spacing: 2px; paint-order: stroke; stroke: rgba(2, 12, 24, 0.75); stroke-width: 4px; }
.s-core-out { fill: #ff6b78; font-size: 38px; font-weight: 700; letter-spacing: 3px; }
.blade { fill: #6ee7df; stroke: #bffff1; stroke-width: 1.5; transition: transform 0.25s ease-out; }
.g-track { fill: none; stroke: rgba(90, 140, 190, 0.25); stroke-width: 13; stroke-linecap: round; }
.g-fill { fill: none; stroke: var(--cyan); stroke-width: 13; stroke-linecap: round; transition: stroke 0.3s; }
.g-mark { stroke-width: 3; }
.g-value { fill: var(--text); font-size: 28px; font-weight: 600; }
.g-unit { fill: var(--muted); font-size: 13px; letter-spacing: 1.5px; }
.g-label { fill: var(--muted); font-size: 14px; font-weight: 600; letter-spacing: 2px; }

/* What the reactor is doing, under the schematic */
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
.advisory[data-level="off"] { color: var(--muted); }

/* \u2500\u2500 Slider panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.controls { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.9rem 1rem 1rem; }
.controls .thead { flex: none; }
.thead small { font-size: 0.6rem; letter-spacing: 0.12em; white-space: nowrap; color: var(--amber); }
.thead h2 { white-space: nowrap; font-size: 0.85rem; }
.slider-pair { flex: 1; min-height: 12rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.control { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr; justify-items: start; gap: 0.15rem; }
.control small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.control b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control em { font-style: normal; font-size: 0.7rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.control.fault small { color: #ff6b78; }
.control .vslider { width: 100%; height: 100%; min-height: 8rem; }
.controls .rows { flex: none; }
.controls .rows dd.bad { color: #ff8f9b; }
/* The amber mark on a slider is the value the reactor needs right now. */
.vs-target { position: absolute; left: 0; width: 2.2rem; height: 2px; margin-bottom: -1px; pointer-events: none; }
.vs-target::before { content: ''; position: absolute; left: -0.1rem; right: 0; top: 0; height: 2px; background: var(--amber); box-shadow: 0 0 0.5rem var(--amber); }
.vs-target::after { content: ''; position: absolute; right: -0.55rem; top: calc(1px - 0.35rem); border: 0.35rem solid transparent; border-right-color: var(--amber); }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button:disabled, .dock button.blocked { opacity: 0.4; cursor: not-allowed; }
.dock button.blocked:hover .ring { border-color: var(--edge); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
.dock .eject { color: #ffb4a8; }
.dock .eject .ring { border-color: #a5513f; background: radial-gradient(circle, rgba(110, 30, 24, 0.7), rgba(30, 6, 6, 0.85)); box-shadow: 0 0 0.8rem rgba(255, 70, 50, 0.35), inset 0 0 0.8rem rgba(255, 70, 50, 0.25); }
.dock .eject:hover:not(:disabled) .ring { border-color: #ff8a70; box-shadow: 0 0 1.1rem rgba(255, 90, 60, 0.6); }
#maintenanceBtn[data-alert="true"] { color: #ff9eaa; }
#maintenanceBtn[data-alert="true"] .ring { border-color: #ff6b78; box-shadow: 0 0 1rem rgba(255, 80, 90, 0.55); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.mhead small { font-size: 0.65rem; color: #ff8f9b; }
.damage-line { display: flex; justify-content: space-between; align-items: baseline; font-size: 0.9rem; }
.damage-line b { font-size: 1.3rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.damage-bar { height: 0.6rem; }
.damage-bar i { display: block; height: 100%; width: 0; background: linear-gradient(90deg, var(--amber), var(--red)); box-shadow: 0 0 0.6rem var(--red); }
.components { display: grid; gap: 0.5rem; }
.component { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0.2rem 0.8rem; padding: 0.65rem 0.9rem; border: 1px solid var(--edge-soft); border-radius: 0.7rem; background: rgba(9, 28, 52, 0.45); }
.component b { font-size: 0.9rem; font-weight: 600; }
.component span { grid-column: 1; font-size: 0.75rem; color: var(--green); }
.component[data-state="fault"] { border-color: rgba(255, 90, 100, 0.55); }
.component[data-state="fault"] span { color: #ff8f9b; }
.component[data-state="working"] span { color: var(--amber); }
.component button { grid-row: 1 / 3; grid-column: 2; }
.diag-rows div { padding: 0.5rem 0; }
.eject-row { margin-top: 1rem; }
.narrow .mnote { line-height: 1.6; }
#diagnosticsDialog { width: min(50rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div:last-child { grid-column: 1 / -1; }
.diag-rows dd { max-width: 60%; }

/* Intrusion lock on fuel flow (Science Console spec A.4, O7): a badge over the slider, which refuses touches */
#fuelControl { position: relative; }
.flow-lock { position: absolute; left: 0; right: 0; top: 50%; z-index: 2; transform: translateY(-50%); padding: 0.45rem 0.3rem; border: 1px solid var(--red); border-radius: 0.5rem; background: rgba(58, 6, 8, 0.92); color: #ff8f8f; font-size: 0.62rem; font-weight: 600; letter-spacing: 0.1em; text-align: center; line-height: 1.35; box-shadow: 0 0 1rem rgba(255, 79, 79, 0.45); }
.intrusion-locked b { color: var(--red); }

/* Critical damage (Combat, Beta9): the banner over the left column and the locks on the sliders (the live console's). */
.crit-banner { flex: none; pointer-events: auto; margin: 0; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel-solid); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
.crit-banner div + div { margin-top: 0.2rem; }
.crit-badge { display: inline-block; margin: 0 0 0 0.3rem; padding: 0 0.35rem; border: 1px solid var(--red); border-radius: 3px; color: #ffb3b3; font-size: 0.68rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }
.crit-badge[hidden] { display: none; }
/* The lock note takes its own row under the unit, so a narrow column never widens; the slider keeps the last row. */
.slider-pair { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
.control { grid-template-rows: auto auto auto auto 1fr; }
.control > small { grid-row: 1; }
.control > b { grid-row: 2; }
.control > em { grid-row: 3; margin-bottom: 0.15rem; }
.control > .lock-note { grid-row: 4; justify-self: start; margin: 0 0 0.25rem; font-size: 0.6rem; white-space: nowrap; }
.control > .vslider { grid-row: 5; }
`;var dn=`<!-- The reactor schematic fills the space between the side panels. -->
<svg id="schematic" viewBox="-24 0 1008 880" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Fuel flows from the reserve tank into the magnetically confined fusion chamber; collectors carry the power to the ship bus; a coolant loop runs under the chamber">
  <defs>
    <radialGradient id="plasma"><stop offset="0" stop-color="#f4fffd"/><stop offset=".28" stop-color="#8ff3ff"/><stop offset=".62" stop-color="#2aa7e8"/><stop offset="1" stop-color="#06233f" stop-opacity="0"/></radialGradient>
    <radialGradient id="plasmaHot"><stop offset="0" stop-color="#fff4ec"/><stop offset=".3" stop-color="#ff9a6a"/><stop offset=".65" stop-color="#e2384a"/><stop offset="1" stop-color="#3a0610" stop-opacity="0"/></radialGradient>
    <linearGradient id="pipeShell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5a82"/><stop offset=".45" stop-color="#0e2742"/><stop offset="1" stop-color="#173a5c"/></linearGradient>
    <linearGradient id="fuelLiquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf0c9"/><stop offset="1" stop-color="#1c8f78"/></linearGradient>
    <clipPath id="tankClip"><rect x="22" y="392" width="96" height="236" rx="18"/></clipPath>
  </defs>

  <!-- Gauges across the top -->
  <g id="gauges"></g>

  <!-- Fuel reserve tank -->
  <g id="tank">
    <text class="s-label" x="70" y="372" text-anchor="middle">FUEL RESERVES</text>
    <rect x="14" y="384" width="112" height="252" rx="24" class="s-shell"/>
    <g clip-path="url(#tankClip)"><rect id="tankFill" x="22" y="392" width="96" height="236" fill="url(#fuelLiquid)" opacity="0.85"/></g>
    <rect x="22" y="392" width="96" height="236" rx="18" class="s-glass"/>
    <text id="tankPercent" class="s-value-sm" x="70" y="420" text-anchor="middle">100%</text>
    <rect x="24" y="560" width="92" height="62" rx="8" class="s-backing"/>
    <text id="tankUnits" class="s-value" x="70" y="586" text-anchor="middle">10,800</text>
    <text id="tankTime" class="s-caption" x="70" y="610" text-anchor="middle">\u2014</text>
  </g>

  <!-- Fuel injection pipe -->
  <g id="fuelPipe">
    <text id="fuelLabel" class="s-label" x="214" y="452" text-anchor="middle">FUEL INJECTION</text>
    <rect x="124" y="472" width="186" height="56" rx="10" class="s-pipe"/>
    <rect x="124" y="484" width="186" height="32" class="s-channel"/>
    <line id="fuelStream" x1="126" y1="500" x2="308" y2="500" class="s-stream fuel"/>
    <rect x="152" y="484" width="124" height="32" rx="7" class="s-backing"/>
    <text id="pipeFlow" class="s-value" x="214" y="508" text-anchor="middle">0.600 u/s</text>
    <text id="pipeBurn" class="s-caption" x="214" y="552" text-anchor="middle">BURN 0.60 /s</text>
  </g>

  <!-- Coolant loop under the chamber -->
  <g id="coolantLoop">
    <path d="M405 650 V780 Q405 800 425 800 H535 Q555 800 555 780 V650" class="s-coolant-shell"/>
    <path id="coolantStream" d="M405 650 V780 Q405 800 425 800 H535 Q555 800 555 780 V650" class="s-stream coolant"/>
    <circle cx="480" cy="800" r="20" class="s-pump"/>
    <path id="pumpRotor" d="M480 786 L486 800 L480 814 L474 800 Z" class="s-rotor"/>
    <text id="coolantLabel" class="s-label" x="480" y="842" text-anchor="middle">COOLANT LOOP</text>
    <text id="coolantFlow" class="s-caption" x="480" y="866" text-anchor="middle">FLOW \u2014 \xB7 NEED \u2014</text>
  </g>

  <!-- Chamber: confinement ring, collector blades and the reaction -->
  <g id="chamber">
    <text id="beamLabel" class="s-label" x="480" y="296" text-anchor="middle">MAGNETIC CONFINEMENT</text>
    <circle cx="480" cy="500" r="178" class="s-ring-outer"/>
    <circle id="confinementRing" cx="480" cy="500" r="170" class="s-ring"/>
    <g id="reactionGlow">
      <circle id="coreHalo" cx="480" cy="500" r="150" fill="url(#plasma)" opacity="0.25"/>
      <g id="collectors"></g>
      <circle id="core" cx="480" cy="500" r="112" fill="url(#plasma)"/>
      <text id="reactionValue" class="s-core-value" x="480" y="506" text-anchor="middle">108.0 PU</text>
      <text class="s-core-caption" x="480" y="536" text-anchor="middle">REACTION POWER</text>
    </g>
    <text id="chamberOut" class="s-core-out" x="480" y="512" text-anchor="middle" hidden>CORE EJECTED</text>
  </g>

  <!-- Collector pipe to the ship bus -->
  <g id="busPipe">
    <text id="collectorLabel" class="s-label" x="746" y="452" text-anchor="middle">COLLECTOR</text>
    <rect x="650" y="472" width="186" height="56" rx="10" class="s-pipe"/>
    <rect x="650" y="484" width="186" height="32" class="s-channel"/>
    <line id="busStream" x1="652" y1="500" x2="834" y2="500" class="s-stream power"/>
    <rect x="684" y="484" width="124" height="32" rx="7" class="s-backing"/>
    <text id="pipeOutput" class="s-value" x="746" y="508" text-anchor="middle">67.6 PU</text>
    <text id="pipeGross" class="s-caption" x="746" y="552" text-anchor="middle">GROSS 96.1 PU</text>
  </g>

  <!-- Ship bus -->
  <g id="bus">
    <text class="s-label" x="890" y="372" text-anchor="middle">SHIP BUS</text>
    <rect x="834" y="384" width="112" height="252" rx="16" class="s-shell"/>
    <text class="s-caption" x="890" y="424" text-anchor="middle">OUTPUT PU</text>
    <text id="busOutput" class="s-value" x="890" y="452" text-anchor="middle">67.6</text>
    <line x1="850" y1="474" x2="930" y2="474" class="s-divider"/>
    <text class="s-caption" x="890" y="504" text-anchor="middle">LOAD PU</text>
    <text id="busLoad" class="s-value" x="890" y="532" text-anchor="middle">86</text>
    <line x1="850" y1="554" x2="930" y2="554" class="s-divider"/>
    <text class="s-caption" x="890" y="584" text-anchor="middle">BALANCE</text>
    <text id="busBalance" class="s-value" x="890" y="612" text-anchor="middle">\u221218.4</text>
  </g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">REACTOR CONTROL</div>
    <div class="scan-caption">COMPACT FUSION REACTOR \xB7 DIRECT ENERGY CONVERSION \xB7 POWER IN PU</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state reactor-state" id="stateBox" title="Reactor state"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)"/></svg><span id="state">ONLINE</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<div class="col left">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel controls" aria-label="Reaction control">
    <div class="thead"><h2>REACTION CONTROL</h2><small id="sequenceNote"></small></div>
    <div class="slider-pair">
      <div class="control" id="fuelControl">
        <small>FUEL FLOW</small><b id="flowValue">0.600</b><em>units / s</em><span class="flow-lock" id="flowLock" role="status" hidden>LOCKED: INTRUSION</span><span id="injectorLock" class="crit-badge lock-note" data-testid="flow-lock" hidden>LOCKED</span>
        <div id="flowSlider" class="vslider range-slider" aria-label="Fuel flow in units per second"></div>
      </div>
      <div class="control" id="beamControl">
        <small>CONFINEMENT</small><b id="beamValue">22.0</b><em>PU beam</em><span id="beamLock" class="crit-badge lock-note" data-testid="beam-lock" hidden>LOCKED \u2264 50%</span>
        <div id="beamSlider" class="vslider range-slider" aria-label="Confinement beam power"></div>
      </div>
    </div>
    <dl class="rows">
      <div><dt>REQUIRED BEAM</dt><dd id="requiredBeam">\u2014</dd></div>
      <div><dt>BEAM DELIVERED</dt><dd id="deliveredBeam">\u2014</dd></div>
      <div><dt>BEAM SUPPLY</dt><dd id="beamSource">\u2014</dd></div>
    </dl>
  </section>
</div>

<div class="col right">
  <section class="panel controls" aria-label="Collectors and coolant">
    <div class="thead"><h2>COLLECTORS \xB7 COOLANT</h2></div>
    <div class="slider-pair">
      <div class="control" id="angleControl">
        <small>COLLECTOR ANGLE</small><b id="angleValue">35.0\xB0</b><em>0\xB0 radial</em><span id="angleLock" class="crit-badge lock-note" data-testid="angle-lock" hidden>LOCKED \u2264 30\xB0</span>
        <div id="angleSlider" class="vslider range-slider" aria-label="Collector angle"></div>
      </div>
      <div class="control" id="coolantControl">
        <small>COOLANT VALVE</small><b id="coolantValue">70%</b><em id="coolantActual">actual \u2014</em><span id="coolantLock" class="crit-badge lock-note" data-testid="coolant-lock" hidden>LOCKED \u2264 50%</span>
        <div id="coolantSlider" class="vslider range-slider" aria-label="Coolant pressure valve opening"></div>
      </div>
    </div>
    <dl class="rows">
      <div><dt>BEST ANGLE</dt><dd id="bestAngle">\u2014</dd></div>
      <div><dt>REQUIRED COOLANT</dt><dd id="requiredCoolant">\u2014</dd></div>
      <div><dt>PUMP POWER</dt><dd id="pumpPower">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Reactor functions">
  <button type="button" id="start"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/></svg></span>INITIALIZE</button>
  <button type="button" id="stop"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6c5 0 7 12 16 12"/><path d="M16 18h4v-4"/></svg></span>SHUTDOWN</button>
  <button type="button" id="powerOff"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg></span>CHAMBER OFF</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="maintenanceDialog" id="maintenanceBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3Z"/><path d="M14.5 6.5 17 4l3 3-2.5 2.5"/></svg></span>MAINTENANCE</button>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" id="eject" class="eject"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 4 14h16Z"/><path d="M4 19h16"/></svg></span>EJECT CORE</button>
</nav>

<!-- Maintenance: subsystem faults, component replacement and damage repairs -->
<dialog id="maintenanceDialog" class="modal" aria-labelledby="maintenanceTitle">
  <div class="mhead"><h2 id="maintenanceTitle">MAINTENANCE</h2><small id="faultCount"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div class="msection">
    <h3>DAMAGE CONTROL</h3>
    <div class="damage-line"><span>Reactor damage</span><b id="maintDamage">0%</b></div>
    <div class="bar damage-bar"><i id="maintDamageFill"></i></div>
    <button type="button" id="repair" class="wide">BEGIN REPAIRS</button>
    <p id="repairNote" class="mnote">A repair crew removes 10% damage every 10 seconds, down to what the faulty parts still cause.</p>
  </div>
  <div class="msection">
    <h3>COMPONENT REPLACEMENT</h3>
    <div id="components" class="components"></div>
    <p class="mnote">Fabricating and replacing a part needs a cold, offline reactor and a free DOT. Each replacement removes 10% damage.</p>
  </div>
</dialog>

<!-- Diagnostics: every reading in one place -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote">Fuel saving compares equal output against 55% capture efficiency. Fictional discovery model; values are provisional.</p>
</dialog>

<!-- Ejection confirmation -->
<dialog id="ejectDialog" class="modal narrow" aria-labelledby="ejectTitle">
  <div class="mhead"><h2 id="ejectTitle">EJECT REACTOR CORE?</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <p class="mnote">Ejection path clear. Main generation stops at once and the ship runs on its batteries.</p>
  <div class="mrow eject-row"><button type="button" data-close>CANCEL</button><button type="button" id="confirmEject" class="danger">EJECT CORE</button></div>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Ship load, damage, fuel, station power, cold start and reset</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="field" data-field="load"><div><small>REQUESTED SHIP LOAD</small><b data-value></b></div><button type="button" data-edit>SET LOAD</button></div>
      <div class="field" data-field="fuel"><div><small>AVAILABLE FUEL</small><b data-value></b></div><button type="button" data-edit>SET FUEL</button></div>
      <p class="mnote" data-error role="alert"></p>
    </div>
    <div class="msection">
      <h3>DAMAGE</h3>
      <div class="mrow"><button type="button" id="takeDamage">TAKE 10% DAMAGE</button></div>
      <p id="faultStatus" class="mnote">No subsystem faults</p>
    </div>
    <div class="msection">
      <h3>STATION POWER</h3>
      <label class="switch"><input type="checkbox" id="stationPower"><span></span>Docked with station power<small id="batteryNote"></small></label>
      <div class="mrow"><button type="button" id="refillFuel">REFILL FUEL</button><button type="button" id="installCore">INSTALL NEW CORE</button></div>
      <p class="mnote">Station power charges the support battery and carries confinement while the reactor cannot. Refuelling and a new core need it.</p>
    </div>
    <div class="msection">
      <h3>DEMO</h3>
      <div class="mrow"><button type="button" id="coldStart">COLD START</button><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
      <p class="mnote">Cold start: docked on station power, battery full, reactor cold with every control at zero and no ship load. Reset starts the same way.</p>
    </div>
  </div>
</dialog>`;var un=[`Shared/console-ui.js`,`Shared/science-sim.js`,`Reactor/reactor.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function mn(W){var ct=W.globals.window;W.globals.self;W.globals.globalThis;W.globals.top;W.globals.parent;var h=W.globals.document,St=W.globals.location;W.globals.history;var je=W.globals.localStorage,qe=W.globals.sessionStorage,dt=W.globals.setTimeout,It=W.globals.setInterval,Dt=W.globals.clearTimeout;W.globals.clearInterval;var Nt=W.globals.requestAnimationFrame;W.globals.cancelAnimationFrame;var Ve=W.globals.addEventListener;W.globals.removeEventListener;W.globals.dispatchEvent;W.globals.open;W.globals.Audio;W.globals.AudioContext;W.globals.webkitAudioContext;W.globals.fetch;var qt=W.globals.performance,ut=W.globals.Date;W.globals.MPS_CLOCK;var Ft=W.globals.MPS_STATIONS,Pt=W.globals.MPS_DISPLAY;W.globals.module;W.globals.exports;W.globals.define;var Be,Ue,Et,Ct,Mt,At,Tt,Je;W.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=4`});var Be=(function(){"use strict";let i=a=>h.getElementById(a),Y=(a,p,b)=>Math.min(b,Math.max(p,a)),J=()=>parseFloat(getComputedStyle(h.documentElement).fontSize)||16;function R(){ee(),It(ee,1e3)}let Z=null;function re(a){let p=i(`notice`);p.textContent!==a&&(p.textContent=a),p.classList.add(`show`),Dt(Z),Z=dt(()=>p.classList.remove(`show`),4500)}let I=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,fe={LY:I,BKM:1e9,MKM:1e6,KM:1};function j(a){return a>=I*.01?`LY`:a>=1e9?`BKM`:a>=1e6?`MKM`:`KM`}function $(a){let p=j(a),b=a/fe[p];return(b>=100?b.toLocaleString(void 0,{maximumFractionDigits:0}):b.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:p===`LY`?3:1}))+` `+p}function K(a){let p=j(a),b=a/fe[p],E={LY:b===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[p];return b.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:p===`LY`?3:1})+` `+E}let X=a=>NavWorld.courseLabel(a),U=a=>NavWorld.turnLabel(Math.abs(a)<.05?0:a);function t(a,p){let{min:b,max:E,step:v}=p,y=p.value,F=Infinity,B=-Infinity,Q=!1,q=!1;a.tabIndex=0,a.setAttribute(`role`,`slider`),a.setAttribute(`aria-orientation`,`vertical`),a.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let f=S=>a.querySelector(`.vs-`+S),N=S=>E===b?0:(S-b)/(E-b);function u(S){let H=v?Math.round((S-b)/v)*v+b:S;return Y(+H.toFixed(6),Math.max(b,B),Math.min(E,F))}function l(){let S=N(y)*100;f(`thumb`).style.bottom=S+`%`,f(`fill`).style.height=S+`%`,f(`limit`).hidden=!(F<E),F<E&&(f(`limit`).style.height=(1-N(F))*100+`%`),f(`floor`).hidden=!(B>b),B>b&&(f(`floor`).style.height=N(B)*100+`%`),f(`value`).textContent=p.label?p.label(y):``,a.setAttribute(`aria-valuemin`,b),a.setAttribute(`aria-valuemax`,E),a.setAttribute(`aria-valuenow`,+y.toFixed(4)),a.setAttribute(`aria-valuetext`,p.format?p.format(y):String(y)),a.setAttribute(`aria-disabled`,String(Q)),a.tabIndex=Q?-1:0,a.querySelectorAll(`.vs-tick`).forEach(H=>H.classList.toggle(`current`,Math.abs(+H.dataset.value-y)<1e-6))}function T(S,H){if(S=u(S),S===y)return l();y=S,l(),H&&p.onInput?.(y)}function P(S){let H=f(`body`).getBoundingClientRect();T(b+Y(1-(S.clientY-H.top)/H.height,0,1)*(E-b),!0)}a.addEventListener(`pointerdown`,S=>{Q||(S.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture(S.pointerId),q=!0,P(S))}),a.addEventListener(`pointermove`,S=>q&&P(S));for(let S of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(S,()=>q=!1);a.addEventListener(`keydown`,S=>{if(Q)return;let H=p.keyStep||v,ue={ArrowUp:H,ArrowRight:H,ArrowDown:-H,ArrowLeft:-H,PageUp:H*5,PageDown:-H*5};if(S.key in ue)T(y+ue[S.key],!0);else if(S.key===`Home`)T(b,!0);else if(S.key===`End`)T(E,!0);else return;S.preventDefault()});function de(S){f(`scale`).replaceChildren(...S.map(H=>{let ue=h.createElement(`div`);return ue.className=`vs-tick`+(H.label?` major`:``),ue.style.bottom=N(H.value)*100+`%`,ue.dataset.value=H.value,H.label&&ue.append(Object.assign(h.createElement(`b`),{textContent:H.label})),ue})),l()}return l(),{get value(){return y},set:S=>T(S,!1),setRange(S,H){b=S,E=H,y=u(y),l()},setLimit(S){S!==F&&(F=S,y=u(y),l())},setFloor(S){S!==B&&(B=S,y=u(y),l())},setDisabled(S){S!==Q&&(Q=S,l())},setTicks:de}}function d(a,p){let b=String(p.value??``),E=!0;a.innerHTML=`<div class="keypad"><div class="keypad-label">${p.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${p.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${p.saveLabel||`SAVE VALUE`}</button></div></div>`;let v=a.querySelector(`[data-entry]`),y=a.querySelector(`.keypad-error`),F=()=>v.textContent=b||`0`;function B(f){y.textContent=``,f===`CLR`?b=``:f===`⌫`?b=E?``:b.slice(0,-1):f===`±`?p.signed&&(b=b.startsWith(`-`)?b.slice(1):`-`+b):(E&&(b=b.startsWith(`-`)&&p.signed?`-`:``),f===`.`?!b.includes(`.`)&&(p.decimals??3)>0&&(b+=b.replace(`-`,``)?`.`:`0.`):b.replace(/[-.]/g,``).length<10&&(!b.includes(`.`)||b.split(`.`)[1].length<(p.decimals??3))&&(b+=f)),E=!1,F()}let Q=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,p.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];a.querySelector(`.keypad-keys`).replaceChildren(...Q.map(f=>{if(!f)return h.createElement(`span`);let N=Object.assign(h.createElement(`button`),{type:`button`,textContent:f});return N.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[f]||f),N.onclick=()=>B(f),f===`⌫`&&(N.style.gridColumn=`span 2`),N}));function q(){let f=Number(b),N=b===``||b===`-`||!Number.isFinite(f)?`Enter a number.`:p.validate?.(f);if(N)return y.textContent=N;p.onSave(f)}a.querySelector(`[data-save]`).onclick=q,a.querySelector(`[data-cancel]`).onclick=()=>p.onCancel(),a.onkeydown=f=>{if(/^[0-9.]$/.test(f.key))B(f.key);else if(f.key===`Backspace`)B(`⌫`);else if(f.key===`-`&&p.signed)B(`±`);else if(f.key===`Enter`)q();else return;f.preventDefault()},F(),a.querySelector(`[data-save]`).focus()}function m$1(a,p,b={}){a.setAttribute(`inputmode`,`none`);let E=Object.assign(h.createElement(`div`),{className:`search-keys`,hidden:!0});E.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let v=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],y=E.querySelector(`.search-status`),F=()=>y.textContent=b.status?b.status():``;function B(l){let T=a.selectionStart??a.value.length,P=a.selectionEnd??a.value.length;a.setRangeText(l,T,P,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function Q(){let l=a.selectionStart??a.value.length,T=a.selectionEnd??a.value.length;l===T&&l>0?a.setRangeText(``,l-1,T,`end`):l!==T&&a.setRangeText(``,l,T,`end`),a.dispatchEvent(new Event(`input`,{bubbles:!0}))}function q(l){if(l===`DONE`)return N();l===`CLEAR`?(a.value=``,a.dispatchEvent(new Event(`input`,{bubbles:!0}))):l===`⌫`?Q():B(l===`SPACE`?` `:b.upper?l:l.toLowerCase())}E.querySelector(`.search-rows`).replaceChildren(...v.map(l=>{let T=Object.assign(h.createElement(`div`),{className:`search-row`});return T.replaceChildren(...[...l].map(P=>{let de=Object.assign(h.createElement(`button`),{type:`button`,textContent:P===`SPACE`?``:P});return de.dataset.key=P,de.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[P]||P),P===`DONE`&&(de.className=`primary`),de.addEventListener(`pointerdown`,S=>S.preventDefault()),de.addEventListener(`mousedown`,S=>S.preventDefault()),de.onclick=()=>q(P),de})),T})),p.after(E);function f(){!E.hidden||b.enabled&&!b.enabled()||(p.hidden=!0,E.hidden=!1,F())}function N(){E.hidden=!0,p.hidden=!1,a.blur(),b.onDone?.()}return a.addEventListener(`focus`,f),a.addEventListener(`click`,f),a.addEventListener(`input`,()=>queueMicrotask(F)),a.addEventListener(`keydown`,l=>{l.key===`Enter`&&(l.preventDefault(),N())}),{show:f,hide:N,reset:()=>{E.hidden=!0,p.hidden=!1},element:E}}function _(a){let p=i(a);p.open||p.showModal(),p.dispatchEvent(new Event(`opened`))}function me(){h.querySelectorAll(`[data-open]`).forEach(a=>a.onclick=()=>_(a.dataset.open)),h.querySelectorAll(`dialog [data-close]`).forEach(a=>a.onclick=()=>a.closest(`dialog`).close()),h.querySelectorAll(`dialog.modal`).forEach(a=>a.addEventListener(`click`,p=>{p.target===a&&a.close()}))}function V(a,p,{onChange:b}={}){let E=Object.fromEntries(Object.entries(p).map(([q,f])=>[q,f.value])),v=a.querySelector(`.fields-view`),y=h.createElement(`div`);y.hidden=!0,v.after(y);let F=v.querySelector(`[data-error]`);function B(){y.hidden=!0,v.hidden=!1}function Q(){for(let[q,f]of Object.entries(p))a.querySelector(`[data-field="${q}"] [data-value]`).textContent=f.format(E[q])}for(let[q,f]of Object.entries(p))a.querySelector(`[data-field="${q}"] [data-edit]`).onclick=()=>{F.textContent=``,v.hidden=!0,y.hidden=!1,d(y,m(l({},f),{unit:typeof f.unit==`function`?f.unit():f.unit,value:E[q],onSave(N){E[q]=N,B(),Q(),b?.(q,N)},onCancel:B}))};return a.addEventListener(`cancel`,q=>{y.hidden||(q.preventDefault(),B())}),a.addEventListener(`close`,B),Q(),{values:E,paint:Q,error:q=>F&&(F.textContent=q),closePad:B}}function we(a,p,b,E){let v=b,y=()=>a.querySelectorAll(`[${p}]`).forEach(F=>F.classList.toggle(`active`,F.getAttribute(p)===v));return a.querySelectorAll(`[${p}]`).forEach(F=>F.onclick=()=>{v=F.getAttribute(p),y(),E?.(v)}),y(),{get value(){return v}}}let x=a=>(a<0?`−`:``)+Math.abs(a).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,z=a=>a.toLocaleString(void 0,{maximumFractionDigits:4});function ce(a,p,b,E){let v=h.createElement(`canvas`);v.width=a*b,v.height=p*b;let y=v.getContext(`2d`);y.scale(b,b);let F=7,B=()=>((F=F*16807%2147483647)-1)/2147483646,Q=y.createRadialGradient(a/2,p/2,0,a/2,p/2,Math.hypot(a,p)/2);Q.addColorStop(0,`#061428`),Q.addColorStop(1,`#01050c`),y.fillStyle=Q,y.fillRect(0,0,a,p);for(let[N,u,l,T]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let P=y.createRadialGradient(N*a,u*p,0,N*a,u*p,l*Math.max(a,p));P.addColorStop(0,T),P.addColorStop(1,`rgba(0, 0, 0, 0)`),y.fillStyle=P,y.fillRect(0,0,a,p)}let q=Math.round(a*p/(E*E*5)),f=E/16;for(let N=0;N<q;N++){let u=B();y.fillStyle=`rgba(${200+B()*55}, ${210+B()*45}, 255, ${.15+u*u*.7})`,y.beginPath(),y.arc(B()*a,B()*p,(.3+u**3*1.2)*f,0,Math.PI*2),y.fill()}return v}function ae(a){let p=10**Math.floor(Math.log10(a)),b=a/p;return(b<=1?1:b<=2?2:b<=2.5?2.5:b<=5?5:10)*p}function A(a,p,b,E){if(![...a,...p].every(Number.isFinite))return null;let v=p[0]-a[0],y=p[1]-a[1],F=0,B=1,Q=[-v,v,-y,y],q=[a[0],b-a[0],a[1],E-a[1]];for(let f=0;f<4;f++){if(Q[f]===0){if(q[f]<0)return null;continue}let N=q[f]/Q[f];if(Q[f]<0?F=Math.max(F,N):B=Math.min(B,N),F>B)return null}return[a[0]+F*v,a[1]+F*y,a[0]+B*v,a[1]+B*y]}function te(a,p,{width:b,height:E,rem:v,avoid:y=[],keepClear:F=null}){let B=(f,N=400)=>`${N} ${f*v}px system-ui, -apple-system, "Segoe UI", sans-serif`,Q=[...h.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(f=>{let N=f.getBoundingClientRect();return{x:N.left,y:N.top,w:N.width,h:N.height}});for(let f of p)Q.push({x:f.x-v*.45,y:f.y-v*.45,w:v*.9,h:v*.9});let q=v*1.05;p.sort((f,N)=>N.priority-f.priority),a.textAlign=`left`,a.textBaseline=`alphabetic`;for(let f of p){a.font=B(.84,500);let N=a.measureText(f.name).width;a.font=B(.76);let u=f.detail?a.measureText(f.detail).width:0,l=Math.max(N,u),T=f.detail?q*2:q,P=f.radius+v*.55,S=[[f.x+P,f.y-q*.75],[f.x-P-l,f.y-q*.75],[f.x-l/2,f.y-P-T],[f.x-l/2,f.y+P]].find(([pe,Ee])=>pe<v*.3||Ee<v*.3||pe+l>b-v*.3||Ee+T>E-v*.3||y.some(se=>pe<se.x+se.w&&pe+l>se.x&&Ee<se.y+se.h&&Ee+T>se.y)||F&&!f.insideHub&&Math.hypot(Y(F.cx,pe,pe+l)-F.cx,Y(F.cy,Ee,Ee+T)-F.cy)<F.r?!1:!Q.some(se=>pe<se.x+se.w+v*.3&&pe+l+v*.3>se.x&&Ee<se.y+se.h+v*.2&&Ee+T+v*.2>se.y));if(!S)continue;let[H,ue]=S,Me={x:H,y:ue,w:l,h:T};Q.push(Me),f.contact&&(f.contact.labelBox=Me),a.save(),a.shadowColor=`rgba(0, 0, 0, 0.9)`,a.shadowBlur=v*.35,a.font=B(.84,500),a.fillStyle=`#eef7ff`,a.fillText(f.name,H,ue+q*.8),f.detail&&(a.font=B(.76),a.fillStyle=`#9fbad1`,a.fillText(f.detail,H,ue+q*1.82)),a.restore()}}function C(){h.addEventListener(`contextmenu`,a=>{a.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&a.preventDefault()})}function ee(){let a=new ut,p=b=>String(b).padStart(2,`0`);i(`stardate`).textContent=`${a.getFullYear()+500}.${p(a.getMonth()+1)}.${p(a.getDate())}`,i(`clock`).textContent=`${p(a.getHours())}:${p(a.getMinutes())}:${p(a.getSeconds())}`}return{$:i,clamp:Y,rem:J,say:re,units:fe,unitFor:j,formatDistance:$,distanceWords:K,courseLabel:X,turnLabel:U,verticalSlider:t,keypad:d,searchKeyboard:m$1,openDialog:_,wireDialogs:me,fieldForm:V,segmented:we,angleFormat:x,numberFormat:z,buildStarfield:ce,niceStep:ae,clipSegment:A,placeLabels:te,guardTouch:C,paintClock:ee,startClock:R}})();W.script(`Shared/science-sim.js`,{src:`../Shared/science-sim.js?v=2`});var Ue=(function(){"use strict";let J=299792.458,R=9460730472580.8,Z={power:`xmps-demo-science-power`,ew:`xmps-demo-ew`,probes:`xmps-demo-probes`},re=[100,999.9],I=[0,100],fe={TSC:{key:`TSC`,name:`Terran Space Command`,short:`TSC`},ATLAS:{key:`ATLAS`,name:`Atlas Bulk Transport`,short:`ATLAS`},RMS:{key:`RMS`,name:`Red Meridian Syndicate`,short:`RED MERIDIAN`},ASH:{key:`ASH`,name:`Ash Corsairs`,short:`ASH CORSAIRS`}},j=(e,n)=>({x:e*Math.sin(n*Math.PI/180),y:e*Math.cos(n*Math.PI/180)}),$={escort:m(l({key:`escort`,name:`TNS Cooper`,registry:`TN-02`,design:`Escort Class`,org:`TSC`},j(0,0)),{playable:!0}),cinder:m(l({key:`cinder`,name:`Cinder Vale`,registry:`RMS-117`,design:`Pirate Raider`,org:`RMS`},j(42e3,35)),{playable:!0}),merlin:m(l({key:`merlin`,name:`TCS Merlin`,registry:`ATL-003`,design:`Atlas Class`,org:`ATLAS`},j(68e3,302)),{playable:!1}),riddox:m(l({key:`riddox`,name:`Riddox`,registry:`MLX473AC`,design:`Pirate Raider`,org:`ASH`},j(26e4,141)),{playable:!1})},K={system:`Reactor`,component:{slot:`reactor-1`,name:`Reactor`},control:{key:`flow`,name:`Fuel flow`,unit:`%`,min:0,max:100,presets:{MIN:0,MAX:100}},lockable:!0,lockDurations:[30,60,120,300],requires:[`reactor running`]},X=[`Reactor`,`Shields`,`Impulse engine`,`Weapons`,`Life support`],U={escort:[K],cinder:[K],merlin:[],riddox:[K]},t={library:{key:`library`,name:`Library computer`,area:`library`,range:0},hacking:{key:`hacking`,name:`Signal operations module`,area:`ew`,range:1e5},telemetry:{key:`telemetry`,name:`Telemetry receiver`,area:`telemetry`,range:R},scanner:{key:`scanner`,name:`Advanced science scanner`,area:`scanner`,range:1e6}},d=(e,n={})=>l({id:e+`-`+Math.random().toString(36).slice(2,7),type:e,range:t[e].range,relay:!0,lowPower:!1,damaged:!1},n),m$2=()=>({escort:{slots:3,org:`TSC`,fit:[d(`library`,{id:`escort-library`}),d(`hacking`,{id:`escort-hacking`}),d(`telemetry`,{id:`escort-telemetry`})]},cinder:{slots:2,org:`RMS`,fit:[d(`library`,{id:`cinder-library`}),d(`hacking`,{id:`cinder-hacking`})]}}),_=()=>({v:1,timing:1,tolerance:1.5,holdMs:1500,sessions:[],misses:[],jams:[],recoveries:[],sims:[],seq:1}),me=()=>({v:1,probes:[],next:1}),V={};function we(e,n){try{let o=je.getItem(e);if(o)return JSON.parse(o)}catch{if(V[e])return structuredClone(V[e])}return n()}function x(e,n){V[e]=structuredClone(n);try{je.setItem(e,JSON.stringify(n))}catch{}z.forEach(o=>o(e))}let z=new Set;Ve(`storage`,e=>{(Object.values(Z).includes(e.key)||e.key===null)&&z.forEach(n=>n(e.key))});let ce=e=>(z.add(e),()=>z.delete(e)),ae=()=>we(Z.power,m$2),A=()=>we(Z.ew,_),te=()=>we(Z.probes,me);function C(e,n,o){let r=we(e,n),c=o(r);return x(e,r),c}let ee=e=>C(Z.ew,_,e),a=e=>C(Z.power,m$2,e),p=e=>C(Z.probes,me,e);function b(){for(let e of Object.values(Z)){delete V[e];try{je.removeItem(e)}catch{}}z.forEach(e=>e(null))}let E=0,v=()=>ut.now()+E,y=e=>E+=e,F=()=>A().timing||1;function B(e){let n=2166136261;for(let o=0;o<e.length;o++)n=Math.imul(n^e.charCodeAt(o),16777619);return n^=n>>>13,n=Math.imul(n,1540483477),(n^n>>>15)>>>0}let Q=e=>B(e)/4294967296,q=(e,n,o)=>e+(o===void 0?Math.random():Q(o))*(n-e);function f(){try{let e=qe.getItem(`xmps-sci-officer`);if(!e){let n=(+je.getItem(`xmps-demo-sci-officers`)||0)+1;je.setItem(`xmps-demo-sci-officers`,String(n)),e=`SCI-`+n,qe.setItem(`xmps-sci-officer`,e)}return e}catch{return f.fallback||=`SCI-`+(1+Math.floor(Math.random()*90))}}function N(e){try{return e&&qe.setItem(`xmps-sci-aboard`,e),qe.getItem(`xmps-sci-aboard`)||`escort`}catch{return e&&(N.value=e),N.value||`escort`}}let u=[[`Captain`,`CPT-1`],[`Helm`,`HELM-1`],[`Tactical`,`TAC-1`],[`Engineering`,`ENG-1`]],l$1=e=>$[e]?.playable?[...u,[`Science`,f()]].map(([n,o])=>({position:n,name:o})):[];function T(e,n){let o=$[e],r=$[n],c=r.x-o.x,w=r.y-o.y;return{km:Math.hypot(c,w),bearing:(Math.atan2(c,w)*180/Math.PI+360)%360}}let P=e=>ae()[e]||{slots:0,org:$[e]?.org,fit:[]},de=e=>P(e).org||$[e].org;function S(e){return e.damaged===`destroyed`?{online:!1,reason:`DESTROYED`}:e.relay?e.lowPower?{online:!1,reason:`INSUFFICIENT POWER`}:{online:!0,reason:e.damaged?`DAMAGED`:`ONLINE`,critical:!!e.damaged}:{online:!1,reason:`RELAY OPEN`}}function H(e,n){let o=P(e).fit.filter(D=>D.type===n);if(!o.length)return{fitted:!1,online:!1,reason:`NOT FITTED`,range:0};let r=o.map(D=>l({c:D},S(D))),c=r.filter(D=>D.online);if(!c.length)return{fitted:!0,online:!1,reason:r[0].reason,range:0,components:o};let w=c.reduce((D,M)=>ue(M)>ue(D)?M:D);return{fitted:!0,online:!0,reason:w.reason,critical:w.critical,range:ue(w),components:o}}let ue=e=>e.critical?e.c.range/2:e.c.range;function Me(e,n){a(o=>{o[e]||={slots:2,org:$[e].org,fit:[]},n(o[e]),o[e].fit=o[e].fit.slice(0,o[e].slots)})}let pe=e=>Math.floor(e/3e4),Ee=e=>e*3e4,se=e=>(e+1)*3e4;function Ze(e,n){let o=B(`${e}:${n}`),r=B(`amp:${e}:${n}`);return{ship:e,window:n,id:`IF-`+(o>>>8&4095).toString(16).toUpperCase().padStart(3,`0`),freq:Math.round((150+o%8e3/8e3*800)*10)/10,amp:Math.round((12+r%800/800*80)*10)/10,start:Ee(n),end:se(n)}}function Lt(e,n){let o=Math.floor(n/4e3),r=B(`lock:${e}`),c=B(`drift:${e}:${o}`);return{freq:Math.round(Math.min(980,Math.max(120,200+r%6e3/6e3*600+(c%1e3/1e3-.5)*60))*10)/10,amp:Math.round(Math.min(95,Math.max(10,20+(r>>>12)%600/10+((c>>>10)%1e3/1e3-.5)*12))*10)/10}}function Ne(e,n,o=A().tolerance){let r=Math.abs(e.freq-n.freq)/(re[1]-re[0])*100,c=Math.abs(e.amp-n.amp)/(I[1]-I[0])*100;return{freq:r<=o,amp:c<=o,both:r<=o&&c<=o,freqError:r,ampError:c}}let mt=[`scan`,`target`,`analyze`,`match`,`loading`,`systems`,`access`,`command`,`transmit`,`executed`,`terminated`,`closed`];function ft(e,n){if(n.connectedAt===void 0||n.connectedAt===null)return null;let o=n.transmitAt!=null?n.transmitAt+n.transmitMs:Infinity;return e.jams.filter(r=>r.ship===n.target&&r.window===n.window&&r.at>=n.connectedAt&&r.at<=o).sort((r,c)=>r.at-c.at)[0]||null}function Le(e,n=v(),o=A()){if(e.closedAt!=null&&e.closedAt<=n)return{stage:`closed`,at:e.closedAt};let r=ft(o,e);if(r&&r.at<=n)return{stage:`terminated`,at:r.at,jam:r};if(e.transmitAt!=null){let c=e.transmitAt+e.transmitMs;return n>=c?{stage:`executed`,at:c}:{stage:`transmit`,progress:(n-e.transmitAt)/e.transmitMs,left:c-n}}if(e.accessAt!=null){let c=e.accessAt+e.accessMs;return n>=c?{stage:`command`,since:c}:{stage:`access`,progress:(n-e.accessAt)/e.accessMs,left:c-n}}if(e.connectedAt!=null){let c=e.connectedAt+e.loadMs;return n>=c?{stage:`systems`,since:c}:{stage:`loading`,progress:(n-e.connectedAt)/e.loadMs,left:c-n,elapsed:n-e.connectedAt}}if(e.analyzeAt!=null){let c=e.analyzeAt+e.analyzeMs;return n>=c?{stage:`match`,since:c}:{stage:`analyze`,progress:(n-e.analyzeAt)/e.analyzeMs,left:c-n}}return e.target?{stage:`target`}:e.scanAt!=null&&n<e.scanAt+e.scanMs?{stage:`scan`,progress:(n-e.scanAt)/e.scanMs}:{stage:`target`}}let He=e=>[`loading`,`systems`,`access`,`command`,`transmit`].includes(e);function Xe(e){return ee(n=>{let o=l({id:`S`+n.seq+++`-`+Math.random().toString(36).slice(2,6),createdAt:v()},e);return n.sessions.push(o),gt(n),o})}function ze(e,n){return ee(o=>{let r=o.sessions.find(c=>c.id===e);return r&&n(r,o),r})}let pt={load:[5e3,1e4],access:[5e3,1e4],transmit:[5e3,15e3]},Oe=(e,n)=>Math.round(q(pt[e][0],pt[e][1],n)/F());function gt(e){let n=v(),o=n-10*6e4;e.sessions=e.sessions.filter(r=>{let c=Le(r,n,e);return![`executed`,`terminated`,`closed`].includes(c.stage)||(c.at??n)>o||ht(r,e,n)}),e.misses=e.misses.filter(r=>r.at>o),e.jams=e.jams.filter(r=>r.at>o)}let _e=15e4;function xe(e,n,o){let r=Le(e,o,n);if(r.stage!==`executed`)return null;let c=e.command,w=r.at,D=null;if(c.lock){let M=!H(e.target,`hacking`).fitted;D=w+Math.min(c.lockMs,M?_e/(e.timing||1):Infinity)}return m(l({id:e.id,ship:e.target,from:e.from,by:e.officer,at:w},c),{expiresAt:D})}function ht(e,n,o){let r=xe(e,n,o);return!!(r&&r.lock&&r.expiresAt>o)}function et(e,n=v(),o=A()){return o.sessions.filter(r=>r.target===e).map(r=>xe(r,o,n)).filter(Boolean).sort((r,c)=>r.at-c.at)}function bt(e,n=v(),o=A()){return et(e,n,o).filter(r=>r.lock).map(r=>{let c=o.recoveries.find(M=>M.lockId===r.id&&M.doneAt!=null&&M.doneAt<=n),w=o.sessions.find(M=>M.id===r.id),D=Le(w,n,o);return m(l({},r),{recovered:c?.doneAt??null,expired:r.expiresAt<=n,remaining:Math.max(0,r.expiresAt-n),connection:D.stage,frequency:w.freqId,window:w.window})}).filter(r=>!r.recovered&&!r.expired)}function Ot(e,n,o=v()){let r=bt(e,o).filter(c=>c.control===n).sort((c,w)=>w.at-c.at)[0];return r?{value:r.value,remaining:r.remaining,id:r.id,frequency:r.frequency}:null}function vt(e,n){ee(o=>{o.misses.some(r=>r.session===e.id&&r.window===n)||o.misses.push({ship:e.target,window:n,at:se(n),session:e.id,sim:!!e.sim})})}function ge(e,n,o){return ee(r=>{let c=v(),w=r.sessions.filter(D=>D.target===e&&D.window===n&&He(Le(D,c,r).stage));return r.jams.push({ship:e,window:n,at:c,by:o}),w.length})}function tt(e,n=v(),o=A()){let r=pe(n),c=[];for(let w=r;w>r-10;w--){let D=Ze(e,w),M=o.sessions.filter(ne=>ne.target===e&&ne.window===w),he=M.filter(ne=>He(Le(ne,n,o).stage)).length,ye=o.jams.find(ne=>ne.ship===e&&ne.window===w),le=o.misses.filter(ne=>ne.ship===e&&ne.window===w&&ne.at<=n).length,oe=ye?`JAMMED`:w===r?`ACTIVE`:M.length||le?`RETIRED`:`QUIET`;c.push(m(l({},D),{active:he,connections:M.length,misses:le,status:oe,jammedAt:ye?.at??null}))}return c}let yt=(e,n=v())=>A().misses.filter(o=>o.ship===e&&o.at<=n).sort((o,r)=>r.at-o.at)[0]||null;function wt(e,n){return ee(o=>{let r=o.recoveries.find(c=>c.lockId===e&&c.doneAt==null);return r?r.by=n:(r={lockId:e,by:n,startedAt:v(),needMs:Math.round(q(3e4,6e4)/F()),progressMs:0,doneAt:null},o.recoveries.push(r)),r})}function nt(e,n,o){ee(r=>{let c=r.recoveries.find(w=>w.lockId===e&&w.doneAt==null);c&&(c.progressMs=n,o&&(c.doneAt=v()))})}let at=e=>A().recoveries.find(n=>n.lockId===e&&n.doneAt==null)||null;function rt(e,n={}){return ee(o=>{let r=o.sims.filter(w=>w.kind===e).length+1,c=l({id:`SIM-${e===`attacker`?`A`:`D`}${r}-${Math.random().toString(36).slice(2,5)}`,kind:e,owner:f(),createdAt:v()},n);if(c.name=`SIM ${e===`attacker`?`ATTACKER`:`DEFENDER`} ${r}`,e===`attacker`){let w={id:`S`+o.seq+++`-`+c.id,sim:!0,simId:c.id,officer:c.name,from:n.from||`cinder`,target:n.target||`escort`,createdAt:v(),analyzeAt:n.startAt??v(),analyzeMs:Math.round(3e3/(o.timing||1)),timing:o.timing||1,attempt:0,matchFrom:null,plan:n.plan||null};o.sessions.push(w),c.session=w.id}return o.sims.push(c),c})}function ot(){let e=f(),n=v(),r=A().sims.filter(c=>c.owner===e&&!c.done);if(r.length)for(let c of r)(c.kind===`attacker`?xt:$e)(c,n)}function xt(e,n){let o=A(),r=o.sessions.find(D=>D.id===e.session);if(!r)return it(e.id);let c=Le(r,n,o),w=r.timing||1;if(c.stage===`match`){let D=r.matchFrom??r.analyzeAt+r.analyzeMs,M=pe(D),ye=D+(r.plan?.matchMs??q(4e3,2e4,`${r.id}:${r.attempt}`))/w;if(ye<se(M)&&n>=ye){let le=Ze(r.target,M);ze(r.id,oe=>Object.assign(oe,{connectedAt:ye,window:M,freqId:le.id,loadMs:Oe(`load`,`${oe.id}:load`)}))}else ye>=se(M)&&n>=se(M)&&(vt(r,M),ze(r.id,le=>Object.assign(le,{attempt:le.attempt+1,matchFrom:se(M)})))}else if(c.stage===`systems`)ze(r.id,D=>Object.assign(D,{system:`Reactor`,accessAt:D.connectedAt+D.loadMs,accessMs:Oe(`access`,`${D.id}:access`)}));else if(c.stage===`command`){let D=Math.round(q(10,35,`${r.id}:value`));ze(r.id,M=>Object.assign(M,{command:{system:`Reactor`,component:`Reactor`,slot:`reactor-1`,control:`flow`,controlName:`Fuel flow`,unit:`%`,value:D,lock:!0,lockMs:12e4/w,lockSeconds:120},transmitAt:M.accessAt+M.accessMs+3e3/w,transmitMs:Oe(`transmit`,`${M.id}:transmit`)}))}else[`executed`,`terminated`,`closed`].includes(c.stage)&&it(e.id)}function $e(e,n){let o=A(),r=o.timing||1;if(e.working){if(n<e.working.at)return;let w=tt(e.ship,n,o).find(D=>D.window===e.working.window);return w&&w.active>0&&w.status!==`JAMMED`&&ge(e.ship,e.working.window,e.name),Qe(e.id,D=>(D.working=null,D.restAt=n+2e3))}if(e.restAt&&n<e.restAt)return;let c=tt(e.ship,n,o).filter(w=>w.active>0&&w.status!==`JAMMED`).sort((w,D)=>D.active-w.active)[0];c&&Qe(e.id,w=>w.working={window:c.window,id:c.id,at:n+q(6e3,15e3)/r})}let Qe=(e,n)=>ee(o=>{let r=o.sims.find(c=>c.id===e);r&&n(r)}),it=e=>Qe(e,n=>n.done=!0);function kt(e){let n=v();if(e===`three-on-one`)for(let[o,r]of[[0,{matchMs:5e3}],[1,{matchMs:6e3}],[2,{matchMs:7e3}]]){let c=Ee(pe(n))+o*3e4+500;rt(`attacker`,{from:`cinder`,target:`escort`,startAt:Math.max(n,c),plan:r})}else if(e===`shared`){let o=pe(n+3500)===pe(n)&&se(pe(n))-n>16e3?n:se(pe(n))+200;for(let r of[4e3,6500,9e3])rt(`attacker`,{from:`cinder`,target:`escort`,startAt:o,plan:{matchMs:r}})}}function s(e=v()){let n=A();return n.sessions.map(o=>l({id:o.id,officer:o.officer,sim:!!o.sim,from:o.from,target:o.target,frequency:o.freqId||null},Le(o,e,n))).concat(n.sims.filter(o=>o.kind===`defender`).map(o=>({id:o.id,officer:o.name,sim:!0,from:o.ship,target:o.ship,frequency:o.working?.id||null,stage:o.done?`closed`:o.working?`investigating`:`watching`})))}let g=500,k=30,O=1e3,L=e=>J*Math.pow(8766e5,(e-1)/8);function G(e,n){let o=Math.max(0,(n-e.launchedAt)*(e.timing||1)/1e3),r=e.warp,c,w,D;if(!r?.enabled||o<k)c=g*o,w=`FLYING`,D=g;else{let Ge=L(r.factor),Rt=Math.min(o-k,r.distanceKm/Ge);c=g*k+Ge*Rt,w=o-k<r.distanceKm/Ge?`AT WARP`:`HOLDING`,D=w===`AT WARP`?Ge:0}let M=e.draws.sensors+e.draws.transmitter*(1e3/e.intervalMs),he=r?.enabled?Math.max(0,Math.min(o-k,r.distanceKm/L(r.factor))):0,ye=M*o+e.draws.warp*he,le=Math.max(0,e.battery-ye),oe=e.selfDestructS&&o>=e.selfDestructS,ne=le<=0,Pe=oe?`DESTROYED`:ne?`SPENT`:w,lt=j(c,e.bearing);return{e:o,km:c,bearing:e.bearing,x:lt.x,y:lt.y,phase:w,status:Pe,speed:D,battery:le,draw:M+(w===`AT WARP`?e.draws.warp:0),alive:!oe&&!ne}}function ke(e){let n=H(e,`telemetry`);return{online:n.online,fitted:n.fitted,range:n.range,reason:n.reason}}let Ae=(e,n)=>(e.lost||[]).some(([o,r])=>n>=o&&(r==null||n<r));function Te(e,n){return e.launchedAt+n*e.intervalMs}function Se(e,n){let o=Te(e,n),r=G(e,o),c=e.medium===`RF`?r.km/J*1e3/(e.timing||1):0;return{sent:o,arrives:o+c,delay:c,flight:r}}function Ie(e,n,o){let r=Se(e,n);return r.flight.alive&&o.online&&r.flight.km<=o.range&&!Ae(e,r.sent)?r:null}function We(e,n=v(),o=60){let r=ke(e.ship),c=Math.floor((n-e.launchedAt)/e.intervalMs);if(c<0)return{latest:null,history:[],rx:r};let w=0,D=c;if(Se(e,0).arrives>n)return{latest:null,history:[],rx:r,pending:!0};for(;w<D;){let he=Math.ceil((w+D)/2);Se(e,he).arrives<=n?w=he:D=he-1}let M=[];for(let he=w,ye=0;he>=0&&M.length<o&&ye<4e3;he--,ye++){let le=Ie(e,he,r);le&&M.push(m(l({k:he},le),{readings:be(e,he,le)}))}return{latest:M[0]||null,history:M,rx:r,newestArrived:w}}let Fe=[m(l({name:`Earth`,kind:`Planet`},j(36e3,214)),{radius:6371,atmosphere:!0}),m(l({name:`Moon`,kind:`Moon`},j(372e3,188)),{radius:1737}),m(l({name:`Earth Orbital Station`,kind:`Station`},j(1800,206)),{radius:1}),m(l({name:`TNS Cooper`,kind:`Ship · TSC`},j(0,0)),{radius:.2}),m(l({name:`Cinder Vale`,kind:`Ship · Red Meridian`},j(42e3,35)),{radius:.2,warp:!0}),m(l({name:`TCS Merlin`,kind:`Ship · Atlas`},j(68e3,302)),{radius:.3})];function be(e,n,o){let r=o.flight,c=Math.floor(o.sent/O)*O,w=o.sent-c,D=c/1e3,M=(oe,ne=0)=>Math.sin(D/oe*Math.PI*2+ne+Q(e.id)*6),he=Fe.map(oe=>m(l({},oe),{km:Math.hypot(oe.x-r.x,oe.y-r.y)-(oe.radius||0)})).sort((oe,ne)=>oe.km-ne.km),ye=he.find(oe=>oe.name===`Earth`),le={sampleAge:w};for(let oe of e.sensors)if(oe===`Scan`&&(le.Scan=he.filter(ne=>ne.km<=2e6).map(ne=>({name:ne.name,kind:ne.kind,km:Math.max(0,ne.km),bearing:(Math.atan2(ne.x-r.x,ne.y-r.y)*180/Math.PI+360)%360}))),oe===`Radiation`&&(le.Radiation={dose:+(.42+.06*M(23)+(ye.km<6e4?.9:0)).toFixed(3),bands:{Gamma:+(12+3*M(17)).toFixed(1),"X-ray":+(31+6*M(29,1)).toFixed(1),UV:+(48+9*M(41,2)).toFixed(1)}}),oe===`Weather`&&(le.Weather=ye.km<5e4?{pressure:+(101.2+.4*M(31)).toFixed(1),temperature:+(14.6+1.8*M(47,1)).toFixed(1),wind:Math.round(22+9*M(13,2)),cloud:Math.round(62+12*M(59)),storms:Math.max(0,Math.round(2+2*M(71,3)))}:null),oe===`Molecular`&&(le.Molecular=ye.km<5e4?[[`N₂`,780840],[`O₂`,209460],[`Ar`,9340],[`CO₂`,Math.round(421+4*M(19))],[`H₂O`,Math.round(4100+900*M(37))]]:[[`H₂`,Math.round(840+60*M(17))],[`He`,Math.round(140+15*M(23))],[`H₂O`,Math.round(6+2*M(29))],[`CO`,Math.round(2+M(31))]]),oe===`Bio`&&(le.Bio=ye.km<5e4?[{cls:`Humanoid`,count:`8.1 billion`,confidence:99},{cls:`Animal`,count:`Abundant`,confidence:97},{cls:`Plant`,count:`Abundant`,confidence:98}]:[]),oe===`Atomic particle`&&(le[`Atomic particle`]=[[`H`,+(73.9+.8*M(43)).toFixed(1)],[`He`,+(24+.6*M(37,1)).toFixed(1)],[`O`,+(1.04+.05*M(31)).toFixed(2)],[`C`,+(.46+.03*M(29)).toFixed(2)],[`Fe`,+(.16+.02*M(23)).toFixed(2)]]),oe===`Subatomic particle`){let ne=he.filter(Pe=>Pe.warp&&Pe.km<15e4);le[`Subatomic particle`]={flux:Math.round(3200+400*M(11)+(ne.length?2600:0)),signatures:ne.map(Pe=>`Warp signature \xB7 ${Pe.name} \xB7 ${Math.round(Pe.km).toLocaleString()} km`)}}return le}function De(e){return p(n=>{let o=l({id:`PRB-`+String(n.next++).padStart(2,`0`),ship:e.ship||`escort`,launchedAt:v(),timing:F(),bearing:Math.round(q(0,360)),lost:[]},e);return n.probes.push(o),o})}function Re(e,n){p(o=>{let r=o.probes.find(w=>w.id===e);if(!r)return;let c=(r.lost||[]).find(w=>w[1]==null);n&&!c&&(r.lost||=[]).push([v(),null]),!n&&c&&(c[1]=v())})}return{WINDOW_MS:3e4,LIGHT_KMS:J,LY_KM:R,FREQ_BAND:re,AMP_BAND:I,ORGS:fe,SHIPS:$,SYSTEMS:X,CAPABILITIES:U,TYPES:t,KEYS:Z,STAGES:mt,LOCK_CAP_MS:_e,now:v,advance:y,timing:F,draw:q,drawMs:Oe,seeded:Q,officer:f,aboard:N,crew:l$1,between:T,onChange:ce,reset:b,power:ae,ew:A,fitOf:P,orgOf:de,status:H,setFit:Me,updateEw:ee,updatePower:a,component:d,windowAt:pe,windowStart:Ee,windowEnd:se,pattern:Ze,lockSignature:Lt,matches:Ne,newSession:Xe,patchSession:ze,stageOf:Le,isConnected:He,recordMiss:vt,jam:ge,history:tt,latestMiss:yt,commands:et,locks:bt,lockOn:Ot,startRecovery:wt,saveRecovery:nt,recoveryOf:at,addSim:rt,driveSims:ot,scenario:kt,board:s,probes:e=>te().probes.filter(n=>!e||n.ship===e),launchProbe:De,probeFlight:G,telemetry:We,setProbeLink:Re,receiver:ke,warpSpeedKms:L}})();W.script(`Reactor/reactor.js`,{src:`reactor.js?v=20261109`});var Et=(function(){"use strict";let{$:i,clamp:Y,say:J,verticalSlider:R,fieldForm:Z,numberFormat:re}=Be,I=.1,fe=`http://www.w3.org/2000/svg`,j=1e4,$=2e3,K=.1,U={load:Math.round(70+Math.random()*40),base:3+Math.random()*2,slope:26+Math.random()*8},t={online:!0,ejected:!1,exploded:!1,reaction:108,battery:8600,temperature:40,startup:0,startupDuration:100,shutdown:0,shutdownSeq:null,riskElapsed:0,fuel:10800,fuelCapacity:10800,refilling:!1,repairing:!1,repairElapsed:0,damage:0,station:!1},d={flow:.6,beam:U.base+U.slope*.6,angle:35,coolant:70},m$3={},_=[],me={coolant:`Coolant flow reduced to one third`,beam:`Confinement effectiveness −15%`,collector:`Collector angle limited to 50°`,leak:`Fuel leak: double consumption`,injector:`Injector restriction: half chamber flow`},V=s=>_.includes(s),we=()=>V(`beam`)?.85:1;function x(s){let g=Y(s,0,100);for(let k=30;k<=80;k+=10)if(t.damage<k&&g>=k){let O=[`coolant`,`beam`,`collector`,`fuel`].filter(L=>L===`fuel`?!V(`leak`)&&!V(`injector`):!V(L));if(O.length){let L=O[Math.floor(Math.random()*O.length)];L===`fuel`&&(L=Math.random()<.5?`leak`:`injector`),_.push(L)}}t.damage=g,g>=100&&!t.ejected&&Object.assign(t,{exploded:!0,shutdownSeq:null,online:!1,reaction:0,startup:0,shutdown:0,repairing:!1})}let z=[0,8e3,9e3,9500,9700,1e4];function ce(s,g){for(let k=1;k<z.length&&g>0;k++){if(s>=z[k])continue;let O=(z[k]-z[k-1])/300,L=Math.min(g,(z[k]-s)/O);s+=L*O,g-=L}return Math.min(j,s)}let ae=[{id:`fuel`,label:`Fuel injector`,keys:[`leak`,`injector`],seconds:300},{id:`coolant`,label:`Coolant pressure valve`,keys:[`coolant`],seconds:300},{id:`collector`,label:`Collector panels and control arms`,keys:[`collector`],seconds:600},{id:`beam`,label:`Magnetic confinement producers`,keys:[`beam`],seconds:600}],A=new Map,te=()=>!t.online&&!t.ejected&&!t.exploded&&!t.shutdownSeq&&t.reaction===0&&t.startup===0&&t.shutdown===0&&t.temperature===0&&d.flow===0&&d.beam===0&&d.coolant===0&&d.angle===0,C=()=>t.online&&_.length?40:_.length*10,ee=()=>t.startup>0||!!t.shutdownSeq,a=()=>t.online&&!ee()&&!t.ejected&&!t.exploded;function p(){let s=(m$3.coolantNeeded||0)*(V(`coolant`)?3:1);s>0&&(d.coolant=Math.min(100,Math.max(d.coolant,s+10)))}function b(){let s=t.damage/100;if(t.station||(t.refilling=!1),t.refilling&&(t.fuel=Math.min(t.fuelCapacity,t.fuel+t.fuelCapacity/600*I),t.fuel>=t.fuelCapacity&&(t.refilling=!1)),t.startup>0&&!t.ejected&&!t.exploded){let Ce=Math.min(1,(t.startupDuration-t.startup+I)/t.startupDuration);d.flow=.1*Ce,d.angle=15+60*t.reaction/180,d.beam=(U.base+U.slope*Math.max(d.flow,t.reaction/180))/we(),p()}if(t.shutdownSeq){let Ce=t.shutdownSeq;Ce.elapsed=Math.min(Ce.duration,Ce.elapsed+I);let Ke=Ce.elapsed/Ce.duration,Ye=1-Ke;d.flow=Ce.flow*Ye,d.angle=15+60*t.reaction/180,d.beam=(U.base+U.slope*Math.max(d.flow,t.reaction/180))/we(),p(),Ke>=1&&(Object.assign(t,{online:!1,reaction:0,shutdown:0,startup:0,shutdownSeq:null}),d.flow=d.angle=d.beam=0)}if(t.repairing&&(t.repairElapsed+=I,t.repairElapsed>=10)){t.repairElapsed=0;let Ce=C();x(Math.max(Ce,t.damage-10)),t.damage<=Ce&&(t.repairing=!1)}V(`collector`)&&(d.angle=Math.min(d.angle,50)),Ee(),a()&&(d.flow=Math.max(d.flow,K)),t.station&&(t.battery=ce(t.battery,I));let k=(t.online&&!t.ejected&&!t.exploded?d.flow:0)*(V(`injector`)?.5:1),O=V(`leak`)?2:1,L=Math.min(k,t.fuel/(I*O)),G=L*O;t.fuel=Math.max(0,t.fuel-G*I),t.fuelCapacity=Math.max(t.fuelCapacity,t.fuel),t.startup=Math.max(0,t.startup-I),t.shutdown=Math.max(0,t.shutdown-I);let ke=L*180;t.reaction+=(ke-t.reaction)*.06,L===0&&(t.reaction=0),Math.abs(ke-t.reaction)<.02&&(t.reaction=ke);let Ae=t.online||t.reaction>0||t.shutdown>0,Te=Ae?U.base+U.slope*Math.max(L,t.reaction/180):0,Se=!t.ejected&&!t.exploded?d.beam:0,Ie=15+60*t.reaction/180,We=55+40*Math.cos((d.angle-Ie)*Math.PI/180)**4,Fe=we()*(s>.7?Math.max(.1,1-(s-.7)*2*(.75+.25*Math.sin(ut.now()/1700))):1),be=Se,De=Ce=>Te>0?Math.max(0,100-100*Math.abs(Ce*Fe-Te)/Te):0,Re=De(be),st=t.reaction*We/100*Re/100*(1-s),e=t.startup>0||!t.online||st<Se,n=`MAIN REACTOR`;Se>0&&e&&(n=t.station?`STATION POWER`:`SUPPORT BATTERY`,be=Math.min(Se,t.station?Se:t.battery/I),t.station||(t.battery=Math.max(0,t.battery-be*I))),!Ae&&Se===0&&(n=`OFFLINE`),Re=De(be),t.reaction>0&&Re<30&&!t.ejected&&!t.exploded?(t.riskElapsed+=I,t.riskElapsed>=4.999999999&&(t.riskElapsed=0,Math.floor(Math.random()*6)+1===6&&x(100))):t.riskElapsed=0;let o=We*Re/100;st=t.reaction*o/100*(1-s);let r=d.coolant>0?1+9*(d.coolant/100)**2:0,c=Math.max(0,st-(e?0:be)),w=Math.max(0,r-c),D=t.station?w:Math.min(w,t.battery/I);t.station||(t.battery=Math.max(0,t.battery-D*I));let M=Math.min(r,c+D),he=r>0?d.coolant*M/r*(V(`coolant`)?1/3:1):0,ye=Ae?(100-Re)*.6:0,le=t.reaction>0?Math.max(10+70*t.reaction/180+ye,Re<50?110+(50-Re):0):0,oe=t.reaction>0?Math.max((le-he)*.012+(s>.7?(s-.7)*20*(1-Re/100):0),s>.8?10/300:-Infinity):-20/600-he*.012;t.temperature=Y(t.temperature+oe*I,0,150);let ne=Math.max(0,c-M),Pe=Math.min(Math.max(0,ne-U.load),Math.max(0,j-t.battery)/I);t.battery=Math.min(j,t.battery+Pe*I);let lt=Math.max(0,U.load-ne),Ge=Math.min(lt,Math.max(0,t.battery-$)/I);t.battery=Math.max(0,t.battery-Ge*I);let Rt=Math.max(0,lt-Ge);t.temperature>=100&&!t.ejected&&!t.exploded&&x(t.damage+(.1+(t.temperature-100)*.02)*I);for(let[Ce,Ke]of A)if(te()&&(Ke.remaining=Math.max(0,Ke.remaining-I),Ke.remaining<.001)){for(let Ye=_.length-1;Ye>=0;Ye--)Ke.keys.includes(_[Ye])&&_.splice(Ye,1);x(t.damage-10),A.delete(Ce),J(`${ae.find(Ye=>Ye.id===Ce).label} replaced.`)}m$3={active:Ae,flow:L,burn:G,required:Te,delivered:be,source:n,stability:Re,best:Ie,efficiency:o,gross:st,net:ne,pumpDemand:r,pumpDelivered:M,coolantFlow:he,coolantNeeded:le,charging:Pe,batteryAssist:Ge,unmet:Rt,external:e}}function E(){return t.exploded?`The reactor has exploded.`:t.ejected?`The core has been ejected.`:t.online?`The reactor is already running.`:A.size?`A component is being replaced.`:t.damage>=70?`Reactor damage is 70% or more. Repair it first.`:!t.station&&t.battery<=$?`The support battery is down to its shutdown reserve and there is no station power.`:null}function v(){let s=E();if(s)return J(s);Object.assign(t,{online:!0,startupDuration:100,startup:100,shutdown:0}),J(`Initializing: fuel ramps to idle (10%) over 100 seconds with the controls locked.`)}function y(){return t.exploded?`The reactor has exploded.`:t.ejected?`The core has been ejected.`:t.online?t.startup>0?`Wait for the startup sequence to reach idle.`:t.shutdownSeq?`A controlled shutdown is already running.`:F()[0]??null:`The reactor is not running.`}function F(){let s=[];return d.flow>.1005&&s.push(`Bring fuel flow down to idle, 0.100 units/s (10%).`),m$3.stability>=80||s.push(`Plasma stability must be 80% or more: adjust confinement.`),t.temperature>=80&&s.push(`Chamber temperature must be in the green, below 80.`),s}function B(){let s=y();if(s)return J(s);d.flow=K;let g=Math.max(.1,d.flow*100/.2);t.shutdownSeq={elapsed:0,duration:g,flow:d.flow},t.shutdown=g,J(`Controlled shutdown: fuel ramps from 10% to zero over ${Math.ceil(g)} seconds with the controls locked.`)}let Q=()=>!t.online&&t.reaction===0&&t.temperature===0&&!t.startup&&!t.shutdownSeq&&!t.ejected&&!t.exploded;function q(){Q()&&(d.flow=d.beam=d.coolant=d.angle=0,J(`Chamber off: every control is at zero.`))}function f(){Object.assign(t,{ejected:!0,shutdownSeq:null,online:!1,reaction:0,shutdown:0,startup:0,repairing:!1}),J(`Reactor core ejected.`)}function N(){Object.assign(t,{station:!0,online:!1,ejected:!1,exploded:!1,reaction:0,startup:0,shutdown:0,shutdownSeq:null,temperature:0,riskElapsed:0,refilling:!1,repairing:!1,repairElapsed:0,damage:0,battery:j}),_.length=0,A.clear(),U.load=0,d.flow=d.beam=d.coolant=d.angle=0}function u(s,g,k){let O=R(i(s),m(l({min:0,step:0,value:d[g]},k),{onInput(G){d[g]=G,ge()}}));O.setTicks(k.ticks.map(G=>({value:G,label:k.tickLabel(G)})));let L=Object.assign(h.createElement(`div`),{className:`vs-target`,hidden:!0});return i(s).querySelector(`.vs-body`).append(L),O.target=G=>{L.hidden=G===null,G!==null&&(L.style.bottom=Y(G,0,k.max)/k.max*100+`%`)},O}let l$2={flow:u(`flowSlider`,`flow`,{max:1,keyStep:.01,ticks:[0,.1,.25,.5,.75,1],tickLabel:s=>s?s.toFixed(2).replace(/^0/,``):`0`,format:s=>s.toFixed(3)+` units per second`}),beam:u(`beamSlider`,`beam`,{max:45,keyStep:.5,ticks:[0,15,30,45],tickLabel:String,format:s=>s.toFixed(1)+` PU`}),angle:u(`angleSlider`,`angle`,{max:90,keyStep:1,ticks:[0,30,60,90],tickLabel:s=>s+`°`,format:s=>s.toFixed(1)+` degrees`}),coolant:u(`coolantSlider`,`coolant`,{max:100,keyStep:1,ticks:[0,25,50,75,100],tickLabel:s=>s+`%`,format:s=>Math.round(s)+` percent open`})},P=45*.5,de=30,S=50,H=()=>typeof Je>`u`?null:Je,ue=()=>H()?.critical(`reactor`)??[],Me=s=>ue().includes(s),pe=s=>H()?.text(s)??s;function Ee(){Me(`confinement-locked`)&&(d.beam=Math.min(d.beam,P)),Me(`collectors-locked`)&&(d.angle=Math.min(d.angle,de)),Me(`coolant-locked`)&&(d.coolant=Math.min(d.coolant,S))}let se=``;function Ze(s){let g=s.length?`${H().component(`reactor`).name}: ${s.map(pe).join(`; `)}`:``;if(g===se)return;se=g;let k=i(`criticalBanner`),O=h.createElement(`div`);k.hidden=!g,O.append(Object.assign(h.createElement(`b`),{textContent:`CRITICAL`}),` \xB7 ${g}`),k.replaceChildren(...g?[O]:[])}function Lt(){Ze(ue()),l$2.beam.setLimit(Me(`confinement-locked`)?P:Infinity),l$2.angle.setLimit(Math.min(V(`collector`)?50:Infinity,Me(`collectors-locked`)?de:Infinity)),l$2.coolant.setLimit(Me(`coolant-locked`)?S:Infinity),Me(`injectors-locked`)&&l$2.flow.setDisabled(!0),i(`flowSlider`).title=Me(`injectors-locked`)?pe(`injectors-locked`)+`: flow cannot be changed until the reactor is fully repaired.`:``;for(let[g,k,O]of[[`injectorLock`,`flowSlider`,`injectors-locked`],[`beamLock`,`beamSlider`,`confinement-locked`],[`angleLock`,`angleSlider`,`collectors-locked`],[`coolantLock`,`coolantSlider`,`coolant-locked`]]){let L=Me(O);i(g).hidden=!L,i(g).title=L?pe(O):``,k!==`flowSlider`&&(i(k).title=L?pe(O):``)}}let Ne=(s,g,k)=>{let O=h.createElementNS(fe,s);for(let[L,G]of Object.entries(g))O.setAttribute(L,G);return k?.append(O),O};for(let s=0;s<12;s++)Ne(`rect`,{x:-6,y:-20,width:12,height:40,rx:4,class:`blade`},Ne(`g`,{transform:`translate(480 500) rotate(${s*30}) translate(0 -140)`},i(`collectors`)));let mt={};function ft(s,g,k,O,L){let G=Ie=>[s+k*Math.cos(Ie*Math.PI/180),g+k*Math.sin(Ie*Math.PI/180)],[ke,Ae]=G(O),[Te,Se]=G(L);return`M${ke.toFixed(1)} ${Ae.toFixed(1)} A${k} ${k} 0 ${L-O>180?1:0} 1 ${Te.toFixed(1)} ${Se.toFixed(1)}`}[[`stability`,`PLASMA STABILITY`,`%`],[`efficiency`,`COLLECTOR EFFICIENCY`,`%`],[`temperature`,`CHAMBER TEMPERATURE`,`COCHRANE`],[`damage`,`REACTOR DAMAGE`,`%`]].forEach(([s,g,k],O)=>{let L=120+O*240,G=112,ke=Ne(`g`,{id:s+`Gauge`,role:`meter`,"aria-label":g},i(`gauges`));Ne(`path`,{d:ft(L,G,74,150,390),class:`g-track`},ke);let Ae=Ne(`path`,{d:ft(L,G,74,150,390),class:`g-fill`,pathLength:100,"stroke-dasharray":`0 100`},ke);if(s===`temperature`)for(let[Se,Ie]of[[80,`#ffb648`],[100,`#ff4f4f`]]){let Fe=(150+Se/150*240)*Math.PI/180;Ne(`line`,{x1:L+62*Math.cos(Fe),y1:G+62*Math.sin(Fe),x2:L+87*Math.cos(Fe),y2:G+87*Math.sin(Fe),stroke:Ie,class:`g-mark`},ke)}let Te=Ne(`text`,{x:L,y:120,class:`g-value`,"text-anchor":`middle`},ke);Ne(`text`,{x:L,y:142,class:`g-unit`,"text-anchor":`middle`},ke).textContent=k,Ne(`text`,{x:L,y:190,class:`g-label`,"text-anchor":`middle`},ke).textContent=g,mt[s]={group:ke,fill:Ae,value:Te}});function Le(s,g,k,O){let L=mt[s];L.fill.setAttribute(`stroke-dasharray`,`${(Y(g,0,1)*100).toFixed(2)} 100`),L.fill.style.stroke=O,L.value.textContent=k,L.group.setAttribute(`aria-valuenow`,k)}let He=`#4fd6ff`,Xe=`#ffb648`,ze=`#ff4f4f`,pt=`#4fe08d`,Oe={fuel:0,power:0,coolant:0,rotor:0},gt=qt.now();function _e(s){let g=Math.min(.1,(s-gt)/1e3);gt=s;let k=t.ejected||t.exploded;Oe.fuel-=(k?0:(m$3.flow||0)*140)*g,Oe.power-=(k?0:Math.min(1.5,(m$3.net||0)/120)*140)*g,Oe.coolant-=(m$3.coolantFlow||0)/100*120*g,Oe.rotor+=(m$3.coolantFlow||0)/100*540*g,i(`fuelStream`).style.strokeDashoffset=Oe.fuel,i(`busStream`).style.strokeDashoffset=Oe.power,i(`coolantStream`).style.strokeDashoffset=Oe.coolant,i(`pumpRotor`).setAttribute(`transform`,`rotate(${(Oe.rotor%360).toFixed(1)} 480 800)`),Nt(_e)}let xe=s=>s.toFixed(1)+` PU`,ht=s=>(s>=0?`+`:`−`)+Math.abs(s).toFixed(1);function et(s){if(s===null)return`—`;let g=Math.floor(s);return[Math.floor(g/3600),Math.floor(g/60)%60,g%60].map(k=>String(k).padStart(2,`0`)).join(`:`)}function bt(){return t.shutdownSeq?[`CONTROLLED SHUTDOWN`,`warn`]:t.exploded?[`REACTOR EXPLODED`,`bad`]:t.ejected?[`CORE EJECTED`,`bad`]:t.startup>0?[`INITIALIZING`,`warn`]:t.online?m$3.stability<80?[`UNSTABLE`,`bad`]:[`ONLINE`,`ok`]:m$3.active?[`SHUTTING DOWN`,`warn`]:[`OFFLINE`,`off`]}function Ot(){if(t.exploded)return[`Reactor exploded. A new core can be installed at a starbase on station power.`,`bad`];if(t.ejected)return[`Core ejected. Main generation is gone; the ship is on its batteries.`,`bad`];if(m$3.active&&m$3.stability<50)return[`RUNAWAY: stability below 50%. Maximum coolant cannot stop the heating. Restore confinement or eject the core.`,`bad`];if(t.temperature>=100)return[`Collectors overheating: the core is taking damage.`,`bad`];if(m$3.active&&m$3.stability<80)return[`Plasma stability below 80%: ${m$3.delivered<m$3.required?`increase`:`reduce`} confinement power.`,`warn`];if(t.temperature>=80)return[`Danger: chamber temperature is approaching the damage zone.`,`warn`];if(m$3.pumpDelivered<m$3.pumpDemand)return[`Insufficient pump power for the coolant valve setting.`,`warn`];if(t.reaction>0&&m$3.coolantFlow<m$3.coolantNeeded)return[`Cooling deficit: temperature rising. Open the coolant valve.`,`warn`];if(t.shutdownSeq)return[`Controlled shutdown \xB7 ${Math.ceil(t.shutdownSeq.duration-t.shutdownSeq.elapsed)} s remaining.`,`warn`];if(t.startup>0)return[`Initializing \xB7 ${Math.ceil(t.startup)} s remaining.`,`warn`];if(a()&&d.flow<=.1005){let s=F();return s.length?[`At idle. Before a controlled shutdown: ${s.join(` `)}`,`warn`]:[`At idle (10% fuel). Ready for a controlled shutdown.`,`ok`]}return m$3.unmet>0?[`Ship load not met: ${m$3.unmet.toFixed(1)} PU short after battery support.`,`warn`]:t.online?[`Confinement stable. Tune the collectors for the best energy capture.`,`ok`]:te()?[`Reactor cold. Initialize to start the reaction.`,`off`]:[`Reactor offline.`,`off`]}function vt(s){let g=i(`confinementRing`);if(!(s>0)){g.style.stroke=`#3d8bff`,g.style.strokeWidth=`1.5`,g.dataset.state=`off`;return}let k=Y((80-s)/80,0,1),O=(L,G)=>Math.round(L+(G-L)*k);g.style.stroke=`rgb(${O(215,255)}, ${O(170,64)}, ${O(103,72)})`,g.style.strokeWidth=`5`,g.dataset.state=s>=80?`stable`:`unstable`}function ge(){let[s,g]=bt(),k=t.ejected||t.exploded,O=t.startup>0||!!t.shutdownSeq;i(`state`).textContent=s,i(`stateBox`).dataset.level=g;let[L,G]=Ot();i(`advisory`).textContent=L,i(`advisory`).dataset.level=G,l$2.flow.set(d.flow),l$2.beam.set(d.beam),l$2.angle.set(d.angle),l$2.coolant.set(d.coolant);for(let be of[`flow`,`beam`,`angle`])l$2[be].setDisabled(O||k);l$2.coolant.setDisabled(O),l$2.flow.setFloor(a()?K:-Infinity),Lt(),l$2.beam.target(m$3.active?m$3.required:null),l$2.angle.target(t.reaction>0?m$3.best:null),l$2.coolant.target(t.reaction>0?Math.min(100,m$3.coolantNeeded*(V(`coolant`)?3:1)):null),i(`sequenceNote`).textContent=t.startup>0?`AUTO · STARTUP`:t.shutdownSeq?`AUTO · SHUTDOWN`:a()?`MIN 10% FUEL`:``,i(`flowValue`).textContent=d.flow.toFixed(3),i(`beamValue`).textContent=d.beam.toFixed(1),i(`angleValue`).textContent=d.angle.toFixed(1)+`°`,i(`coolantValue`).textContent=Math.round(d.coolant)+`%`,i(`coolantActual`).textContent=`actual `+m$3.coolantFlow.toFixed(1)+`%`,i(`requiredBeam`).textContent=m$3.active?xe(m$3.required):`—`,i(`deliveredBeam`).textContent=xe(m$3.delivered),i(`beamSource`).textContent=m$3.source,i(`bestAngle`).textContent=t.reaction>0?m$3.best.toFixed(1)+`°`:`—`,i(`requiredCoolant`).textContent=t.reaction>0?m$3.coolantNeeded.toFixed(1)+`%`:`—`,i(`pumpPower`).textContent=xe(m$3.pumpDelivered),i(`pumpPower`).classList.toggle(`bad`,m$3.pumpDelivered<m$3.pumpDemand);for(let[be,De]of[[`fuelControl`,V(`leak`)||V(`injector`)],[`beamControl`,V(`beam`)],[`angleControl`,V(`collector`)],[`coolantControl`,V(`coolant`)]])i(be).classList.toggle(`fault`,De);let ke=m$3.active?m$3.stability<50?ze:m$3.stability<80?Xe:He:He;Le(`stability`,m$3.stability/100,m$3.stability.toFixed(1),ke),Le(`efficiency`,m$3.efficiency/100,m$3.efficiency.toFixed(1),He),Le(`temperature`,t.temperature/150,t.temperature.toFixed(1),t.temperature>=100?ze:t.temperature>=80?Xe:He),Le(`damage`,t.damage/100,t.damage.toFixed(1),t.damage>=70?ze:t.damage>=30||t.damage>0?Xe:pt);let Ae=t.fuelCapacity?t.fuel/t.fuelCapacity:0;i(`tankFill`).setAttribute(`y`,(392+236*(1-Ae)).toFixed(1)),i(`tankFill`).setAttribute(`height`,(236*Ae).toFixed(1)),i(`tankPercent`).textContent=Math.round(Ae*100)+`%`,i(`tankUnits`).textContent=re(Math.round(t.fuel)),i(`tankTime`).textContent=t.refilling?`REFILLING`:et(m$3.burn>0?t.fuel/m$3.burn:null),i(`pipeFlow`).textContent=m$3.flow.toFixed(3)+` u/s`,i(`pipeBurn`).textContent=`BURN `+m$3.burn.toFixed(2)+` u/s`+(V(`leak`)?` · LEAK`:``),i(`pipeOutput`).textContent=xe(m$3.net),i(`pipeGross`).textContent=`GROSS `+xe(m$3.gross),i(`busOutput`).textContent=m$3.net.toFixed(1),i(`busLoad`).textContent=re(U.load);let Te=m$3.net-U.load;i(`busBalance`).textContent=ht(Te),i(`busBalance`).classList.toggle(`bad`,Te<0),i(`busBalance`).classList.toggle(`good`,Te>=0),i(`coolantFlow`).textContent=`FLOW ${m$3.coolantFlow.toFixed(1)}% \xB7 NEED ${m$3.coolantNeeded.toFixed(1)}%`,i(`reactionValue`).textContent=xe(t.reaction);let Se=Y(t.reaction/180,0,1),Ie=m$3.active&&m$3.stability<80;i(`core`).setAttribute(`fill`,Ie?`url(#plasmaHot)`:`url(#plasma)`),i(`coreHalo`).setAttribute(`fill`,Ie?`url(#plasmaHot)`:`url(#plasma)`),i(`core`).style.opacity=(.08+Se*.92).toFixed(3),i(`coreHalo`).style.opacity=(Se*.35).toFixed(3),vt(m$3.stability),h.querySelectorAll(`.blade`).forEach(be=>be.style.transform=`rotate(${d.angle}deg)`),i(`reactionGlow`).style.display=k?`none`:``,i(`chamberOut`).toggleAttribute(`hidden`,!k),i(`chamberOut`).textContent=t.exploded?`REACTOR EXPLODED`:`CORE EJECTED`;for(let[be,De]of[[`fuelLabel`,V(`leak`)||V(`injector`)],[`beamLabel`,V(`beam`)],[`collectorLabel`,V(`collector`)],[`coolantLabel`,V(`coolant`)]])i(be).classList.toggle(`fault`,De);let We=E(),Fe=y();for(let[be,De,Re]of[[`start`,We,`Start the reactor`],[`stop`,Fe,`Controlled shutdown from idle`]])i(be).classList.toggle(`blocked`,!!De),i(be).setAttribute(`aria-disabled`,String(!!De)),i(be).title=De||Re;i(`powerOff`).disabled=!Q(),i(`eject`).disabled=k,i(`maintenanceBtn`).dataset.alert=String(_.length>0||t.damage>0),yt(),wt(),rt()}i(`components`).replaceChildren(...ae.map(s=>{let g=Object.assign(h.createElement(`div`),{className:`component`});return g.dataset.part=s.id,g.innerHTML=`<b></b><span></span><button type="button">REPLACE</button>`,g.querySelector(`b`).textContent=s.label,g.querySelector(`button`).setAttribute(`aria-label`,`Fabricate and replace the ${s.label.toLowerCase()}`),g.querySelector(`button`).onclick=()=>tt(s),g}));function tt(s){if(!te()||!s.keys.some(V)||A.has(s.id))return;let g=[...A.values()].map(O=>O.dot);t.repairing&&g.push(1);let k=[1,2,3,4].find(O=>!g.includes(O));if(!k)return J(`No DOT is available to take the job.`);A.set(s.id,{dot:k,remaining:s.seconds,keys:s.keys}),J(`DOT ${k} is fabricating a new ${s.label.toLowerCase()}.`),ge()}function yt(){if(!i(`maintenanceDialog`).open)return;i(`faultCount`).textContent=_.length?`${_.length} FAULT${_.length>1?`S`:``}`:``,i(`maintDamage`).textContent=t.damage.toFixed(1)+`%`,i(`maintDamageFill`).style.width=t.damage+`%`;let s=C(),g=t.ejected||t.exploded;i(`repair`).textContent=t.repairing?`PAUSE REPAIRS`:`BEGIN REPAIRS`,i(`repair`).disabled=g||t.damage<=s||A.size>0,i(`repairNote`).textContent=g?`Nothing left to repair.`:t.repairing?`Repair crew working: 10% off every 10 seconds, down to ${s}%.`:t.damage<=s&&_.length?`Repairs cannot go below ${s}% while parts are faulty${t.online?` and the reactor runs`:``}. Replace them.`:`A repair crew removes 10% damage every 10 seconds, down to what the faulty parts still cause.`;for(let k of ae){let O=i(`components`).querySelector(`[data-part="${k.id}"]`),L=A.get(k.id),G=k.keys.find(V);O.dataset.state=L?`working`:G?`fault`:`ok`,O.querySelector(`span`).textContent=L?`DOT ${L.dot} replacing \xB7 ${Math.ceil(L.remaining)} s${te()?``:` · paused until the reactor is cold`}`:G?me[G]:`Working`,O.querySelector(`button`).disabled=!G||!!L||!te(),O.querySelector(`button`).title=G?L?`Being replaced`:te()?`Fabricate and replace`:`Needs a cold, offline reactor with every control at zero`:`No fault`}}i(`maintenanceDialog`).addEventListener(`opened`,yt),i(`repair`).onclick=()=>{t.ejected||t.exploded||(t.repairing=!t.repairing,t.repairElapsed=0,ge())};function wt(){if(!i(`diagnosticsDialog`).open)return;let s=[[`REACTION POWER`,xe(t.reaction)],[`GROSS ELECTRICAL OUTPUT`,xe(m$3.gross)],[`CONFINEMENT BEAM`,`${xe(m$3.delivered)} \xB7 ${m$3.source}`],[`COOLANT PUMPS`,xe(m$3.pumpDelivered)],[`BUS OUTPUT`,xe(m$3.net)],[`REQUESTED SHIP LOAD`,xe(U.load)],[`POWER BALANCE`,ht(m$3.net-U.load)+` PU`],[`BATTERY CHARGING`,xe(m$3.charging)],[`BATTERY LOAD SUPPORT`,xe(m$3.batteryAssist)],[`UNMET LOAD`,xe(m$3.unmet)],[`SUPPORT BATTERY`,`${(t.battery/100).toFixed(1)}% \xB7 ${re(Math.round(t.battery))} PU\xB7s`],[`FUEL TO CHAMBER`,m$3.flow.toFixed(3)+` units/s`],[`FUEL BURN`,m$3.burn.toFixed(2)+` units/s`],[`FUEL REMAINING`,`${re(+t.fuel.toFixed(1))} units \xB7 ${et(m$3.burn>0?t.fuel/m$3.burn:null)}`],[`PLASMA STABILITY`,m$3.stability.toFixed(1)+`%`],[`CAPTURE EFFICIENCY`,m$3.efficiency.toFixed(1)+`%`],[`FUEL SAVING`,(m$3.efficiency>55?(1-55/m$3.efficiency)*100:0).toFixed(1)+`%`],[`YIELD PER FUEL UNIT`,m$3.flow>0?(m$3.net/m$3.flow).toFixed(1)+` PU·s`:`—`],[`CHAMBER TEMPERATURE`,t.temperature.toFixed(1)+` Cochrane`],[`REACTOR DAMAGE`,t.damage.toFixed(1)+`%`],[`SUBSYSTEM FAULTS`,[...new Set(_)].map(k=>me[k]).join(` · `)||`None`]],g=i(`diagnostics`);g.children.length!==s.length&&g.replaceChildren(...s.map(()=>Object.assign(h.createElement(`div`),{innerHTML:`<dt></dt><dd></dd>`}))),s.forEach(([k,O],L)=>{let G=g.children[L];G.querySelector(`dt`).textContent=k,G.querySelector(`dd`).textContent=O})}i(`diagnosticsDialog`).addEventListener(`opened`,wt);let nt=Z(i(`menuDialog`),{load:{title:`REQUESTED SHIP LOAD`,unit:`PU`,value:U.load,decimals:1,format:s=>re(s)+` PU`,validate:s=>s<0||s>1e4?`Enter a load from 0 to 10,000 PU.`:null},fuel:{title:`AVAILABLE FUEL`,unit:`units`,value:t.fuel,decimals:2,format:s=>re(s)+` units`,validate:s=>s<0?`Fuel cannot be negative.`:null}},{onChange(s,g){s===`load`?U.load=g:(t.fuel=g,t.refilling=!1,t.fuelCapacity=Math.max(t.fuelCapacity,g)),ge()}});function at(s){i(`menuMain`).hidden=s!==`main`,i(`demoControls`).hidden=s!==`demo`,i(`menuBack`).hidden=s===`main`,i(`menuTitle`).textContent=s===`main`?`MENU`:`DEMO CONTROLS`}i(`menuBtn`).onclick=()=>{at(`main`),Be.openDialog(`menuDialog`)},i(`openDemoControls`).onclick=()=>{nt.values.load=U.load,nt.values.fuel=+t.fuel.toFixed(2),nt.paint(),at(`demo`)},i(`menuBack`).onclick=()=>at(`main`);function rt(){if(!i(`menuDialog`).open)return;let s=t.ejected||t.exploded;i(`takeDamage`).disabled=s,i(`faultStatus`).textContent=t.exploded?`Reactor exploded`:t.ejected?`Core ejected`:[...new Set(_)].map(g=>me[g]).join(` · `)||`No subsystem faults`,i(`stationPower`).checked=t.station,i(`batteryNote`).textContent=`BATTERY ${(t.battery/100).toFixed(0)}%`,i(`refillFuel`).disabled=!t.station||t.refilling||t.fuel>=t.fuelCapacity,i(`refillFuel`).textContent=t.refilling?`REFILLING…`:`REFILL FUEL`,i(`installCore`).disabled=!t.station||!s}i(`takeDamage`).onclick=()=>{t.ejected||t.exploded||(x(t.damage+10),ge())},i(`stationPower`).onchange=()=>{t.station=i(`stationPower`).checked,J(t.station?`Station power connected.`:`Station power disconnected.`),ge()},i(`refillFuel`).onclick=()=>{t.station&&t.fuel<t.fuelCapacity&&(t.refilling=!0),ge()},i(`installCore`).onclick=()=>{!t.station||!(t.ejected||t.exploded)||(N(),J(`New core installed. The reactor is cold.`),ge())},i(`coldStart`).onclick=()=>{N(),i(`menuDialog`).close(),ge()},i(`resetDemo`).onclick=()=>{try{qe.setItem(`reactorColdReset`,`1`)}catch{}St.reload()},Be.wireDialogs(),i(`start`).onclick=()=>{v(),ge()},i(`stop`).onclick=()=>{B(),ge()},i(`powerOff`).onclick=()=>{q(),ge()},i(`eject`).onclick=()=>!(t.ejected||t.exploded)&&Be.openDialog(`ejectDialog`),i(`confirmEject`).onclick=()=>{f(),i(`ejectDialog`).close(),ge()};let ot=`escort`,xt=new Set(typeof Ue>`u`?[]:Ue.commands(ot).map(s=>s.id)),$e=null;function Qe(){if(!(typeof Ue>`u`)){for(let s of Ue.commands(ot))xt.has(s.id)||s.control!==`flow`||(xt.add(s.id),t.online&&!t.ejected&&!t.exploded&&(d.flow=Y(s.value/100,0,1)),J(`Fuel flow set to ${s.value}% by a signal challenge${s.lock?` and locked`:``}.`));$e=Ue.lockOn(ot,`flow`),$e&&t.online&&!t.ejected&&!t.exploded&&(d.flow=Y($e.value/100,0,1))}}function it(){let s=!!$e;i(`fuelControl`).classList.toggle(`intrusion-locked`,s),i(`flowLock`).hidden=!s,s&&(i(`flowLock`).textContent=`HELD: SIGNAL CHALLENGE \xB7 ${Math.floor($e.remaining/6e4)}:${String(Math.ceil($e.remaining/1e3)%60).padStart(2,`0`)}`),s&&l$2.flow.setDisabled(!0)}i(`fuelControl`).addEventListener(`pointerdown`,()=>{$e?J(`Fuel flow is locked by a signal challenge. The science officer can try to recover it.`):Me(`injectors-locked`)&&J(pe(`injectors-locked`)+`: flow cannot be changed until the reactor is fully repaired.`)},!0);let kt=!1;try{kt=qe.getItem(`reactorColdReset`)===`1`,qe.removeItem(`reactorColdReset`)}catch{}return kt&&N(),Qe(),b(),ge(),it(),It(()=>{Qe(),b(),ge(),it()},I*1e3),Nt(_e),h.addEventListener(`DOMContentLoaded`,()=>{H()?.page([`reactor`]),H()?.onChange(()=>{Ee(),ge()}),Ee(),ge()}),Be.startClock(),Be.guardTouch(),{state:()=>m(l({},t),{controls:l({},d),readings:l({},m$3),load:U.load,faults:[..._],jobs:[...A.keys()],critical:ue()}),setDamage:s=>{x(s),ge()},set:(k={})=>{var O=k,{controls:s}=O,g=n(O,[`controls`]);Object.assign(t,g),Object.assign(d,s),b(),ge()},step:s=>{for(let g=0;g<s;g++)b();ge()}}})();W.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ct=(function(){"use strict";let i=`xmps-demo-habitability`;function Y(){try{let $=JSON.parse(je.getItem(i)||`null`);return $&&typeof $.habitable==`boolean`?$:{habitable:!0}}catch{return{habitable:!0}}}function J($,K=``){let X=Y();if(!(X.habitable===$&&($||X.cause===K))){try{je.setItem(i,JSON.stringify({habitable:$,cause:K,at:ut.now()}))}catch{}I()}}let R=null,Z=null;function re(){let $=h.createElement(`style`);$.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,h.head.append($),R=h.createElement(`div`),R.className=`non-habitable`,R.id=`nonHabitable`,R.setAttribute(`role`,`alertdialog`),R.setAttribute(`aria-modal`,`true`),R.setAttribute(`aria-labelledby`,`nonHabitableTitle`),R.hidden=!0,R.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,h.body.append(R)}function I(){if(!R)return;let $=Y();if(R.hidden=$.habitable,R.querySelector(`#nonHabitableCause`).textContent=$.cause?$.cause.toUpperCase():``,R.querySelectorAll(`button, a`).forEach(K=>K.remove()),Z){let K=Object.assign(h.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});K.onclick=Z,R.append(K)}else R.append(Object.assign(h.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));$.habitable||h.querySelectorAll(`dialog[open]`).forEach(K=>K.close())}let fe=!1;function j({onRestart:$}={}){Z=$||Z,R||re(),fe||(fe=!0,Ve(`storage`,K=>{(K.key===i||K.key===null)&&I()})),I()}return h.currentScript?.hasAttribute(`data-watch`)&&(h.body?j():Ve(`DOMContentLoaded`,()=>j())),{KEY:i,read:Y,report:J,watch:j}})();W.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Mt=(function(){"use strict";let i=typeof Ft<`u`&&Ft||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],Y=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,J=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,R=null,Z=i[0].key;function re(){let X=i.flatMap(U=>U.consoles.map(t=>t[0]));return St.pathname.split(`/`).find(U=>X.includes(U))||``}function I(X,U={},t=``){let d=Object.assign(h.createElement(X),U);return t&&(d.innerHTML=t),d}function fe(){let X=i.find(d=>d.key===Z),U=re();R.querySelector(`h2`).textContent=X.name.toUpperCase(),R.querySelectorAll(`.qs-tabs button`).forEach(d=>d.setAttribute(`aria-selected`,String(d.dataset.division===Z))),R.querySelector(`.qs-list`).replaceChildren(...X.consoles.map(([d,m,_])=>{let me=d===U?I(`div`,{className:`qs-here`},`<b>${m} <em>YOU ARE HERE</em></b><span>${_}</span>`):I(`a`,{href:`../${d}/index.html`},`<b>${m}</b><span>${_}</span>`);return me.setAttribute(`role`,`listitem`),me.dataset.console=d,d===U&&me.setAttribute(`aria-current`,`page`),me}))}function j(){R=I(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),R.setAttribute(`aria-labelledby`,`quickSwitchTitle`),R.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${J}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${i.map(X=>`<button type="button" role="tab" data-division="${X.key}">${X.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,R.querySelector(`.mhead button`).addEventListener(`click`,()=>R.close()),R.querySelectorAll(`.qs-tabs button`).forEach(X=>X.addEventListener(`click`,()=>{Z=X.dataset.division,fe()})),R.addEventListener(`click`,X=>{X.target===R&&R.close()}),h.body.appendChild(R)}function $(X){Z=X,fe(),h.getElementById(`menuDialog`)?.close(),R.open||R.showModal()}function K(){let X=h.getElementById(`menuMain`);if(!X||X.querySelector(`.qs-menu`))return;h.head.appendChild(I(`style`,{textContent:Y}));let U=re(),t=I(`div`,{className:`qs-menu`});t.setAttribute(`role`,`group`),t.setAttribute(`aria-labelledby`,`quickSwitchHeading`),t.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let d of i){let m=I(`button`,{type:`button`},`<b>${d.name}</b><span>${d.consoles.length} consoles</span>`);m.dataset.division=d.key,m.setAttribute(`aria-haspopup`,`dialog`),d.consoles.some(_=>_[0]===U)&&m.classList.add(`qs-current`),m.addEventListener(`click`,()=>$(d.key)),t.querySelector(`.qs-divisions`).appendChild(m)}X.prepend(t),j()}return h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,K):K(),{divisions:i,open:$}})();W.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var At=(function(){"use strict";let i=`fullscreenToggle`,Y=`fullscreenNotice`,R={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},Z=`
#${Y} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${Y}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,re=h.documentElement,I=!1,fe=0,j=()=>h.fullscreenElement||h.webkitFullscreenElement||null,$=()=>j()!==null,K=()=>(typeof re.requestFullscreen==`function`||typeof re.webkitRequestFullscreen==`function`)&&(h.fullscreenEnabled===!0||h.webkitFullscreenEnabled===!0),X=()=>re.requestFullscreen?re.requestFullscreen({navigationUI:`hide`}):re.webkitRequestFullscreen(),U=()=>h.exitFullscreen?h.exitFullscreen():h.webkitExitFullscreen?.(),t=(A,te)=>{A&&typeof A.catch==`function`&&A.catch(te)};function d(A,te={},C=``){let ee=Object.assign(h.createElement(A),te);return C&&(ee.innerHTML=C),ee}function m(A,te=`info`){let C=h.getElementById(Y);C||(C=d(`div`,{id:Y}),h.body.appendChild(C)),C.setAttribute(`role`,te===`error`?`alert`:`status`),C.dataset.kind=te,C.textContent=A,C.hidden=!1,Dt(fe),fe=dt(()=>{C.hidden=!0},7e3)}function _(){I&&(I=!1,m(R.refused,`error`))}function me(){let A=h.getElementById(`menuDialog`);A?.open&&A.close()}function V(){if(me(),!K()){m(R.unsupported,`error`);return}I=!0;try{t(X(),_)}catch{_()}}function we(){me();try{t(U(),()=>{})}catch{}}function x(){let A=h.getElementById(i);if(!A)return;let[te,C]=$()?R.exit:R.enter;A.querySelector(`b`).textContent=te,A.querySelector(`span`).textContent=C}function z(){$()&&I&&m(R.on),I=!1,x()}function ce(){let A=h.getElementById(`menuMain`);if(!A||h.getElementById(i))return;h.head.appendChild(d(`style`,{textContent:Z}));let te=d(`button`,{type:`button`,id:i},`<b></b><span></span>`);te.addEventListener(`click`,()=>$()?we():V());let C=A.querySelector(`:scope > .qs-menu`);C?C.after(te):A.prepend(te),x(),h.addEventListener(`fullscreenchange`,z),h.addEventListener(`webkitfullscreenchange`,z),h.addEventListener(`fullscreenerror`,_),h.addEventListener(`webkitfullscreenerror`,_)}return typeof Pt<`u`&&Pt.installed||(h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,ce):ce()),{isFullscreen:$,supported:K}})();W.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Tt=(function(){"use strict";let i=`mps-app-mode`,Y=`mpsBackToStations`,R=new URL(`../`,St.href),Z=new URL(`app/`,R).href,re=new Set([R.href,new URL(`index.html`,R).href]),I=x=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${x})`).matches;function fe(){return I(`standalone`)||navigator.standalone===!0?!0:I(`fullscreen`)&&!h.fullscreenElement&&!!navigator.serviceWorker?.controller}function j(){try{return qe.getItem(i)===`1`}catch{return!1}}function $(){try{qe.setItem(i,`1`)}catch{}}let K=x=>x.startsWith(R.href);function X(x){if(!x.href||x.id===Y)return!1;let z=x.href.split(`#`)[0];return re.has(z)?(x.href=Z,x.removeAttribute(`target`),!0):x.target===`_blank`&&K(x.href)?(x.removeAttribute(`target`),!0):!1}let U=`
#${Y} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${Y}:hover, #${Y}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${Y} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function t(){let x=h.createElement(`a`);return x.id=Y,x.href=Z,x.setAttribute(`aria-label`,`Back to stations`),x.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,x}function d(x){if(x.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...x.childNodes].some(ae=>ae.nodeType===Node.TEXT_NODE&&ae.textContent.trim()))return!0;let z=getComputedStyle(x);return(ae=>ae&&ae!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(ae))(z.backgroundColor)||z.backgroundImage!==`none`||parseFloat(z.borderTopWidth)>0||parseFloat(z.borderLeftWidth)>0}function m(x,z,ce){if(x.left<0||x.top<0||x.right>innerWidth||x.bottom>innerHeight)return!0;let ae=[x.left+2,(x.left+x.right)/2,x.right-2],A=[x.top+2,(x.top+x.bottom)/2,x.bottom-2];for(let te of ae)for(let C of A)for(let ee of h.elementsFromPoint(te,C)){if(ee===z||z.contains(ee)||ce&&ee.contains(ce))continue;if(ee===h.documentElement||ee===h.body)break;let a=ee.getBoundingClientRect();if(!(a.width>=innerWidth*.6||a.height>=innerHeight*.6)&&d(ee))return!0}return!1}function _(x){let z=[x,...x.querySelectorAll(`*`)].filter(C=>C!==x||C.childElementCount===0).filter(C=>C.matches(`img, svg, canvas`)||[...C.childNodes].some(ee=>ee.nodeType===Node.TEXT_NODE&&ee.textContent.trim())).map(C=>C.getBoundingClientRect()).filter(C=>C.width&&C.height);if(!z.length)return x.getBoundingClientRect();let ce=Math.min(...z.map(C=>C.left)),ae=Math.max(...z.map(C=>C.right)),A=Math.min(...z.map(C=>C.top)),te=Math.max(...z.map(C=>C.bottom));return{left:ce,right:ae,top:A,bottom:te,width:ae-ce,height:te-A}}function me(x){let z=x.offsetWidth,ce=x.offsetHeight,ae=h.querySelector(`.brand`),A=[];if(ae){let C=_(ae),ee=Math.max(8,C.top+(C.height-ce)/2);A.push({left:C.right+8,top:ee},{left:C.left-8-z,top:ee})}A.push({left:8,top:innerHeight-ce-8},{left:8,top:8});for(let C of A){let ee={left:C.left,top:C.top,right:C.left+z,bottom:C.top+ce};if(x.style.left=`${C.left}px`,x.style.top=`${C.top}px`,!m(ee,x,ae))return C}let te=A[A.length-2];return x.style.left=`${te.left}px`,x.style.top=`${te.top}px`,te}function V(){$(),h.querySelectorAll(`a[href]`).forEach(X),h.addEventListener(`click`,ce=>{let ae=ce.target instanceof Element?ce.target.closest(`a[href]`):null;ae&&X(ae)},!0);let x=h.createElement(`style`);x.textContent=U,h.head.appendChild(x);let z=t();h.body.appendChild(z),me(z),Ve(`load`,()=>me(z)),dt(()=>me(z),600),Ve(`resize`,()=>me(z)),Ve(`orientationchange`,()=>dt(()=>me(z),200))}let we=fe()||j();return we&&(h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,V):V()),{active:we,picker:Z}})();W.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var Je=(function(){"use strict";let i={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},Y=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],J=1e4,R=`shipsim.demo.combat`,Z={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},re=()=>({critical:{},places:Object.fromEntries(Object.entries(Z).filter(([,u])=>u).map(([u])=>[u,{raised:!0,strength:J}]))}),I=[],fe=Y.map(u=>u.key),j=$();function $(){try{let u=JSON.parse(je.getItem(R)||`null`);if(u&&typeof u==`object`)return{critical:u.critical||{},places:u.places||{}}}catch{}return re()}function K(){try{je.setItem(R,JSON.stringify(j))}catch{}X()}function X(){for(let u of I)try{u(j)}catch(l){console.error(l)}Q()}ct.addEventListener(`storage`,u=>{u.key===R&&(j=$(),X())});let U=u=>i[u]??u,t=u=>Y.find(l=>l.key===u),d=u=>(j.critical[u]||[]).filter(l=>t(u)?.effects.includes(l)),m$4=(u,l)=>d(u).includes(l),_=u=>{let l=d(u);return l.length?`CRITICAL: ${l.map(U).join(`; `)}`:``},me=u=>u.filter(l=>d(l).length).map(l=>`CRITICAL \xB7 ${t(l).name}: ${d(l).map(U).join(`; `)}`);function V(u,l){let T=(l||[]).filter(P=>t(u)?.effects.includes(P));T.length?j.critical[u]=T:delete j.critical[u],K()}function we(u,l){let T=d(u);V(u,T.includes(l)?T.filter(P=>P!==l):[...T,l])}function x(){j.critical={},K()}function z(u,l=3){let T=j.places[u];return!T||!T.raised&&T.strength>=J?null:{name:u,raised:!!T.raised,strength:T.strength,maxStrength:J,radiusKm:l}}let ce=u=>{let l=`${Math.round(u.maxStrength>0?u.strength/u.maxStrength*100:0)}%`;return u.raised&&u.strength>0?`SHIELD UP ${l}`:u.raised?`SHIELD DRAINED`:`SHIELD DOWN ${l}`},ae=u=>{let l=z(u);return!!l&&l.raised&&l.strength>0};function A(u,l,T=J){j.places[u]={raised:!!l,strength:Math.max(0,Math.min(J,T))},K()}function te(u,l=!1){u in Z||(Z[u]=!!l,l&&!(u in j.places)?(j.places[u]={raised:!0,strength:J},K()):Q())}function C(){j=re(),K()}function ee(u){return I.push(u),()=>I.splice(I.indexOf(u),1)}function a(u){fe=u.filter(t),Q()}let p=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,b=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,E=null,v=``;function y(u,l={},T=``){let P=Object.assign(h.createElement(u),l);return T&&(P.innerHTML=T),P}function F(u){let l=y(`div`,{className:`dc-comp`+(d(u.key).length?` dc-hit`:``)});l.dataset.component=u.key,l.appendChild(y(`b`,{textContent:u.name.toUpperCase()}));let T=y(`div`,{className:`dc-effects`});for(let P of u.effects){let de=y(`button`,{type:`button`,textContent:U(P)});de.dataset.effect=P,de.setAttribute(`aria-pressed`,String(m$4(u.key,P))),de.addEventListener(`click`,()=>we(u.key,P)),T.appendChild(de)}return l.appendChild(T),l}function B(u){let l$3=j.places[u]||{raised:!1,strength:J},T=y(`div`,{className:`dc-comp`});T.dataset.place=u,T.appendChild(y(`b`,{textContent:`${u.toUpperCase()} \xB7 ${ce(m(l({},l$3),{maxStrength:J}))}`}));let P=y(`div`,{className:`dc-effects`});for(let[de,S,H]of[[`Raise`,!0,J],[`Drain`,!0,0],[`Lower`,!1,J]]){let ue=y(`button`,{type:`button`,textContent:de});ue.dataset.shield=de.toLowerCase(),ue.setAttribute(`aria-pressed`,String(!!l$3.raised===S&&l$3.strength===H)),ue.addEventListener(`click`,()=>A(u,S,H)),P.appendChild(ue)}return T.appendChild(P),T}function Q(){if(!E)return;let u=JSON.stringify([j,fe,Object.keys(Z)]);if(u===v)return;v=u;let l=E.querySelector(`.dc-list`),T=Y.filter(S=>fe.includes(S.key)),P=Y.filter(S=>!fe.includes(S.key)),de=[...new Set([...Object.keys(Z),...Object.keys(j.places)])];l.replaceChildren(...T.map(F),...P.length?[y(`h3`,{textContent:T.length?`OTHER COMPONENTS`:`COMPONENTS`}),...P.map(F)]:[],y(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...de.map(B))}function q(){Q(),h.getElementById(`menuDialog`)?.close(),E.open||E.showModal()}function f(){let u=h.getElementById(`menuMain`);if(!u||u.querySelector(`#openCritical`))return;h.head.appendChild(y(`style`,{textContent:p})),E=y(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),E.setAttribute(`aria-labelledby`,`criticalTitle`),E.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${b}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,E.querySelector(`.mhead button`).addEventListener(`click`,()=>E.close()),E.querySelector(`#criticalClear`).addEventListener(`click`,x),E.querySelector(`#criticalReset`).addEventListener(`click`,()=>{j.places=re().places,K()}),E.addEventListener(`click`,P=>{P.target===E&&E.close()}),h.body.appendChild(E);let l=y(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);l.setAttribute(`aria-haspopup`,`dialog`),l.addEventListener(`click`,q);let T=u.querySelector(`.qs-menu`);T?T.after(l):u.prepend(l)}h.readyState===`loading`?h.addEventListener(`DOMContentLoaded`,f):f();let N={EFFECTS:i,COMPONENTS:Y,PLACE_MAX:J,text:U,component:t,critical:d,has:m$4,banner:_,lines:me,set:V,toggle:we,clearCritical:x,placeShield:z,placeShieldText:ce,shielded:ae,setPlaceShield:A,registerPlace:te,reset:C,onChange:ee,page:a,open:q};return ct.DemoCombat=N,N})();return ct.DemoCombat!==void 0&&(Je=ct.DemoCombat),{ConsoleUI:[()=>Be,i=>{Be=i}],ScienceSim:[()=>Ue,i=>{Ue=i}],ReactorControl:[()=>Et,i=>{Et=i}],Habitability:[()=>Ct,i=>{Ct=i}],QuickSwitch:[()=>Mt,i=>{Mt=i}],FullscreenMenu:[()=>At,i=>{At=i}],AppShell:[()=>Tt,i=>{Tt=i}],DemoCombat:[()=>Je,i=>{Je=i}]}}export{on as background,cn as css,an as folder,dn as markup,ln as rootAttributes,mn as run,un as scripts,rn as slug,sn as webgl};