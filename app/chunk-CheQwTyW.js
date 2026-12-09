import{n as m,t as l}from"./main-3FGQLQWZ.js";var ln=`WarpField`;var dn=`warpfield`;var cn=!1;var mn=!1;var pn={class:`warpfield`};var un=`/* Shared/console.css */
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

/* WarpField/styles.css */
/* Warp Field Control. The shared console look is in ../Shared/console.css; this adds the field map, the field and
   drive panels and the dialogs only this console has. The console is used in landscape. */
:root { --left-w: 17rem; --right-w: 19rem; --advisory-h: 2.6rem; }

.title-pill { min-width: 17rem; padding: 0.5rem 1.4rem; border: 1px solid #63b4ff; border-radius: 0.7rem; background: linear-gradient(180deg, var(--blue-hi), var(--blue)); box-shadow: 0 0 0.9rem rgba(40, 130, 255, 0.5); font-size: 0.95rem; font-weight: 600; letter-spacing: 0.16em; text-align: center; }
.ship-state { white-space: nowrap; }
.warp-state[data-level="off"] { color: var(--muted); }
.warp-state[data-level="ok"] { color: #9fd0ff; text-shadow: 0 0 0.5rem var(--blue-hi); }
.warp-state[data-level="warn"] { color: var(--amber); }
.warp-state[data-level="bad"] { color: var(--red); }

.mps-console.warpfield {
  background:
    radial-gradient(ellipse at 50% 55%, rgba(30, 90, 160, 0.18), transparent 60%),
    linear-gradient(rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    linear-gradient(90deg, rgba(80, 160, 235, 0.06) 1px, transparent 1px) 0 0 / 3rem 3rem,
    var(--bg);
}

/* \u2500\u2500 Field map \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#field {
  position: fixed; z-index: 1;
  left: calc(var(--pad) * 2 + var(--left-w)); top: calc(var(--top-h) + 0.5rem);
  width: calc(100vw - var(--pad) * 4 - var(--left-w) - var(--right-w));
  height: calc(100dvh - var(--top-h) - 0.5rem - var(--dock-h) - var(--advisory-h) - 1rem);
  stroke: none; /* the console's default SVG stroke is for icons */
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
#field text { font-variant-numeric: tabular-nums; paint-order: stroke; stroke: rgba(2, 8, 18, 0.85); stroke-width: 4px; stroke-linejoin: round; }
.ruler { visibility: hidden; }
.g-ring { fill: none; stroke: rgba(79, 214, 255, 0.13); stroke-width: 1.5; stroke-dasharray: 6 8; }
.g-label { fill: var(--dim); font-size: 14px; letter-spacing: 1.2px; }
.g-axis { stroke: rgba(79, 214, 255, 0.12); stroke-width: 1.5; }
.r-max { fill: none; stroke: rgba(255, 182, 72, 0.7); stroke-width: 2; stroke-dasharray: 2 7; stroke-linecap: round; }
.r-normal { fill: none; stroke: rgba(79, 214, 255, 0.75); stroke-width: 1.5; stroke-dasharray: 8 6; }
.r-fit { fill: none; stroke: rgba(79, 224, 141, 0.55); stroke-width: 1.5; stroke-dasharray: 3 5; }
.r-bubble { fill: url(#bubble); }
.r-edge { fill: none; stroke: #8fe9ff; stroke-width: 4; stroke-dasharray: 26 10 6 10; filter: drop-shadow(0 0 6px #4fd6ff); }
.at-warp .r-edge { stroke: #c8f3ff; stroke-width: 5; filter: drop-shadow(0 0 10px #4fd6ff); }
.streak { stroke: rgba(170, 220, 255, 0.55); stroke-width: 2; stroke-linecap: round; }
.l-max { fill: #ffcf87; font-size: 14px; font-weight: 600; letter-spacing: 1.6px; }
.l-field { fill: #bff1ff; font-size: 14px; font-weight: 600; letter-spacing: 1.6px; }
.l-normal { fill: var(--cyan); font-size: 13px; letter-spacing: 1.4px; }
.s-hull { fill: none; stroke-width: 1.5; }
.ship.in .s-hull { stroke: rgba(79, 224, 141, 0.85); }
.ship.cut .s-hull { stroke: #ff9a4f; stroke-dasharray: 5 4; }
.ship.out .s-hull { stroke: rgba(150, 170, 190, 0.5); stroke-dasharray: 3 5; }
.s-name { fill: var(--text); font-size: 15px; font-weight: 600; }
.s-detail { font-size: 12px; letter-spacing: 1.1px; }
.ship.in .s-detail { fill: var(--green); }
.ship.cut .s-detail { fill: #ffab6b; }
.ship.out .s-detail { fill: var(--muted); }

/* What the field needs, under the map */
.advisory {
  position: fixed; z-index: 2; margin: 0;
  left: calc(var(--pad) * 2 + var(--left-w)); right: calc(var(--pad) * 2 + var(--right-w));
  bottom: calc(var(--dock-h) + 0.5rem); min-height: var(--advisory-h);
  display: flex; align-items: center; justify-content: center; padding: 0.3rem 1rem;
  border: 1px solid var(--edge-soft); border-radius: 2rem; background: var(--panel);
  font-size: 0.82rem; line-height: 1.3; letter-spacing: 0.03em; text-align: center; color: var(--cyan);
}
.advisory[data-level="ok"] { color: #9fd0ff; }
.advisory[data-level="warn"] { color: var(--amber); border-color: rgba(255, 182, 72, 0.5); }
.advisory[data-level="bad"] { color: #ff8f9b; border-color: rgba(255, 79, 79, 0.6); box-shadow: 0 0 1rem rgba(255, 60, 60, 0.25); }

/* \u2500\u2500 Panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.controls { flex: 1; min-height: 0; width: 100%; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.9rem 1rem 1rem; }
.thead { flex: none; }
.thead h2 { white-space: nowrap; font-size: 0.85rem; }
.thead small { font-size: 0.6rem; letter-spacing: 0.12em; white-space: nowrap; color: var(--cyan); }
.thead small[data-level="ok"] { color: #9fd0ff; }
.controls .rows { flex: none; }
.rows dd.warn { color: var(--amber); }
.pair { flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.pair div { display: grid; gap: 0.1rem; }
.pair small { font-size: 0.6rem; }
.pair b { font-size: 1.45rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control { flex: 1; min-height: 0; display: grid; grid-template-rows: auto auto 1fr; justify-items: start; gap: 0.15rem; }
.control small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.control b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.control em { font-style: normal; font-size: 0.7rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.control em.bad { color: #ff8f9b; }
.control .vslider { width: 100%; height: 100%; min-height: 8rem; }
/* The green mark on the extension slider: the field that fits round the ships near us. */
.vs-target { position: absolute; left: 0; width: 2.2rem; height: 2px; margin-bottom: -1px; pointer-events: none; }
.vs-target::before { content: ''; position: absolute; left: -0.1rem; right: 0; top: 0; height: 2px; background: var(--green); box-shadow: 0 0 0.5rem var(--green); }
.vs-target::after { content: ''; position: absolute; right: -0.55rem; top: calc(1px - 0.35rem); border: 0.35rem solid transparent; border-right-color: var(--green); }

/* Drive: the Warp Limit gauge beside the core load bar */
.limit { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr; justify-items: start; gap: 0.15rem; }
.limit small { font-size: 0.62rem; letter-spacing: 0.12em; white-space: nowrap; }
.limit b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.limit b.bad, .limit em.bad { color: #ff8f9b; }
.limit em { font-style: normal; font-size: 0.68rem; color: var(--muted); margin-bottom: 0.4rem; white-space: nowrap; }
.limit-bar { position: relative; width: 2.4rem; height: 100%; min-height: 6rem; margin-left: 2.3rem; border: 1px solid var(--edge); border-radius: 0.6rem; background: linear-gradient(180deg, rgba(10, 35, 66, 0.75), rgba(3, 12, 24, 0.85)); }
.limit-bar i { position: absolute; left: 0; right: 0; }
.limit-bar .avail { bottom: 0; border-radius: 0 0 0.55rem 0.55rem; background: linear-gradient(0deg, var(--blue), var(--cyan)); box-shadow: 0 0 0.6rem var(--cyan); }
.limit-bar .avail.bad { background: linear-gradient(0deg, #7a1f2a, #ff5968); box-shadow: 0 0 0.6rem #ff5968; }
.limit-bar .lost { top: 0; border-radius: 0.55rem 0.55rem 0 0; background: repeating-linear-gradient(135deg, rgba(255, 182, 72, 0.55) 0 0.35rem, rgba(120, 70, 10, 0.4) 0.35rem 0.7rem); }
.limit-scale { position: absolute; left: calc(100% + 0.5rem); top: 0; bottom: 0; width: 2rem; pointer-events: none; }
.limit-scale span { position: absolute; left: 0; transform: translateY(50%); font-size: 0.7rem; color: var(--muted); font-variant-numeric: tabular-nums; }
.limit-scale span::before { content: ''; position: absolute; left: -0.5rem; top: 50%; width: 0.35rem; height: 1px; background: rgba(190, 220, 245, 0.6); }
.helm-mark { position: absolute; left: -0.45rem; right: -0.45rem; height: 2px; margin-bottom: -1px; background: #fff; box-shadow: 0 0 0.5rem #fff; pointer-events: none; }
.helm-mark em { position: absolute; right: calc(100% + 0.25rem); top: 50%; transform: translateY(-50%); font-style: normal; font-size: 0.5rem; letter-spacing: 0.1em; color: #fff; }
.drive-row { flex: 1; min-height: 12rem; display: grid; grid-template-columns: 1fr 6.2rem; gap: 0.6rem; }
.core { min-height: 0; display: grid; grid-template-rows: auto auto auto 1fr auto; justify-items: center; gap: 0.15rem; text-align: center; }
.core small { font-size: 0.62rem; letter-spacing: 0.12em; }
.core b { font-size: 1.55rem; font-weight: 500; color: var(--cyan); font-variant-numeric: tabular-nums; line-height: 1.15; }
.core em { font-style: normal; font-size: 0.62rem; color: var(--muted); margin-bottom: 0.4rem; }
.core-bar { position: relative; width: 2.4rem; height: 100%; min-height: 6rem; border: 1px solid var(--edge); border-radius: 0.6rem; background: linear-gradient(180deg, rgba(10, 35, 66, 0.75), rgba(3, 12, 24, 0.85)); overflow: hidden; }
.core-bar i { position: absolute; left: 0; right: 0; height: 0; }
.core-bar .base { bottom: 0; background: linear-gradient(0deg, var(--blue), var(--cyan)); box-shadow: 0 0 0.6rem var(--cyan); }
.core-bar .stretch { bottom: var(--base, 0); background: repeating-linear-gradient(135deg, #ffb648 0 0.35rem, #d98a20 0.35rem 0.7rem); }
.core-bar .supply { position: absolute; left: -2px; right: -2px; height: 2px; background: var(--red); box-shadow: 0 0 0.4rem var(--red); }
.core-key { display: flex; gap: 0.5rem; font-size: 0.5rem; letter-spacing: 0.08em; color: var(--muted); }
.core-key span::before { content: ''; display: inline-block; width: 0.5rem; height: 0.5rem; margin-right: 0.2rem; border-radius: 0.1rem; vertical-align: -0.05rem; }
.core-key .base::before { background: var(--cyan); }
.core-key .stretch::before { background: #ffb648; }

/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dock button.blocked { opacity: 0.4; cursor: not-allowed; }
.dock button.blocked:hover .ring { border-color: var(--edge); box-shadow: 0 0 0.8rem rgba(40, 140, 255, 0.35), inset 0 0 0.8rem rgba(40, 140, 255, 0.25); }
#shipsBtn[data-alert="true"] { color: var(--amber); }
#shipsBtn[data-alert="true"] .ring { border-color: var(--amber); }

/* \u2500\u2500 Dialogs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.mhead small { font-size: 0.65rem; color: var(--cyan); }
.ship-list { display: grid; gap: 0.45rem; margin-bottom: 0.8rem; max-height: min(52dvh, 32rem); overflow-y: auto; scrollbar-width: thin; }
.ship-row { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 0.8rem; padding: 0.6rem 0.8rem; border: 1px solid var(--edge-soft); border-radius: 0.6rem; background: rgba(9, 28, 52, 0.45); }
.ship-row b { font-size: 0.9rem; font-weight: 500; }
.ship-row small { grid-column: 1; font-size: 0.66rem; }
.ship-row em { grid-row: 1 / 3; grid-column: 2; align-self: center; max-width: 14rem; text-align: right; font-style: normal; font-size: 0.62rem; font-weight: 600; letter-spacing: 0.08em; }
.ship-row.in em { color: var(--green); }
.ship-row.cut { border-color: rgba(255, 154, 79, 0.55); }
.ship-row.cut em { color: #ffab6b; }
.ship-row.out em { color: var(--muted); }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.field-grid .field { padding: 0.55rem 0.8rem; }
.field-grid .field b { font-size: 1.1rem; }
.field-grid .field button { min-height: 2.4rem; padding: 0.4rem 0.7rem; }
#menuDialog { width: min(42rem, 94vw); }
#diagnosticsDialog { width: min(52rem, 94vw); }
.diag-rows { grid-template-columns: 1fr 1fr; column-gap: 2rem; }
.diag-rows div { padding: 0.4rem 0; }
.diag-rows dd { max-width: 65%; }
.rule { margin-top: 0.8rem; color: var(--text); }

/* \u2500\u2500 Critical damage and combat contacts (Combat, Beta9; the live console's) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.crit-banner { flex: none; align-self: stretch; margin: 0; pointer-events: auto; padding: 0.45rem 0.7rem; border: 1px solid var(--red); border-radius: 4px; background: linear-gradient(rgba(255, 79, 79, 0.14), rgba(255, 79, 79, 0.14)), var(--panel-solid); color: #ffb3b3; font-weight: 600; font-size: 0.8rem; letter-spacing: 0.05em; line-height: 1.35; }
.crit-banner[hidden] { display: none; }
.crit-banner b { color: var(--red); }
#capNote.crit { color: #ffb3b3; }
.ship.hostile .s-hull { stroke: var(--red); stroke-dasharray: none; }
.ship.hostile .s-name { fill: #ff8a8a; }
.ship.wreck { opacity: 0.45; }
.ship.wreck .s-hull { stroke: rgba(150, 160, 170, 0.7); stroke-dasharray: 2 3; }
.ship.wreck .s-name, .ship.wreck .s-detail { fill: var(--dim); }
.ship-row.hostile { border-color: rgba(255, 79, 79, 0.65); }
.ship-row.hostile b { color: #ff8a8a; }
.ship-row.wreck { opacity: 0.55; }
`;var hn=`<!-- The field fills the space between the side panels: our ship, the normal and largest fields, the field as set,
     and the ships around us, from above and to scale. -->
<svg id="field" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The warp field around our ship and the ships near us, from above">
  <defs>
    <radialGradient id="bubble"><stop offset="0.55" stop-color="#3b97ff" stop-opacity="0.04"/><stop offset="0.92" stop-color="#4fd6ff" stop-opacity="0.18"/><stop offset="1" stop-color="#bff1ff" stop-opacity="0.32"/></radialGradient>
    <filter id="tintIn" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.2 0 0 0 0.05  0 0.85 0 0 0.25  0 0 0.45 0 0.1  0 0 0 1 0"/></filter>
    <filter id="tintCut" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.95 0 0 0 0.25  0 0.6 0 0 0.12  0 0 0.2 0 0  0 0 0 1 0"/></filter>
    <filter id="tintOut" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.42 0 0 0 0  0 0.48 0 0 0  0 0 0.55 0 0  0 0 0 0.85 0"/></filter>
  </defs>
  <g id="streaks"></g>
  <g id="grid"></g>
  <g id="rings"></g>
  <g id="ships"></g>
  <g id="ownShip"><image id="ownHull" href="../Helm/assets/terran-escort-top.png" preserveAspectRatio="xMidYMid meet"/></g>
  <g id="labels"></g>
</svg>

<header class="topbar">
  <a class="brand" href="../index.html" aria-label="Back to demo selector"><img src="../brand/xelseor-emblem.png" alt="" width="64" height="64"><span title="Xelseor Mission Protocol Sim">XMPS</span></a>
  <div class="scan">
    <div class="title-pill">WARP FIELD CONTROL</div>
    <div class="scan-caption" id="caption">WARP DRIVE \xB7 MARK I \xB7 140 PU \xB7 MAX WARP 6 \xB7 DISTANCES IN M</div>
  </div>
  <div class="topright">
    <div class="clock"><small>STARDATE <span id="stardate"></span></small><b id="clock">00:00:00</b></div>
    <div class="ship-state warp-state" id="stateBox" title="Warp state"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="9.5" ry="5"/><path d="M12 7.5v9M8 12h8"/></svg><span id="state">STANDBY</span></div>
    <button type="button" id="menuBtn" class="icon-btn" aria-label="Menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</header>

<!-- Left: how far the field reaches -->
<div class="col left">
  <section class="panel controls" aria-label="Warp field">
    <div class="thead"><h2>WARP FIELD</h2><small id="fieldNote">NORMAL</small></div>
    <div class="pair">
      <div><small>RADIUS</small><b id="radiusValue">80 m</b></div>
      <div><small>EXTENSION</small><b id="extensionValue">+0 m</b></div>
    </div>
    <div class="control" id="extensionControl">
      <small>FIELD EXTENSION</small><em id="extensionNote">of 500 m \xB7 width 160 m</em>
      <div id="extensionSlider" class="vslider range-slider" aria-label="Warp field extension in metres"></div>
    </div>
    <dl class="rows">
      <div><dt>NORMAL FIELD</dt><dd id="normalReading">\u2014</dd></div>
      <div><dt>STRETCH</dt><dd id="stretchReading">\u2014</dd></div>
      <div><dt>FIELD LOAD</dt><dd id="loadReading">\u2014</dd></div>
    </dl>
  </section>
</div>

<!-- Right: how fast the drive can push this field, and what it costs -->
<div class="col right">
  <div id="criticalBanner" class="crit-banner" data-testid="critical-banner" role="alert" hidden></div>
  <section class="panel controls" aria-label="Warp drive">
    <div class="thead"><h2>WARP DRIVE</h2><small id="driveNote">STANDBY</small></div>
    <div class="drive-row">
      <div class="limit" id="limitGauge" role="meter" aria-label="Warp limit: the most warp this field allows">
        <small>WARP LIMIT</small><b id="capValue">6.0</b><em id="capNote">of 6 \xB7 no limit</em>
        <div class="limit-bar" id="limitBar"><div class="limit-scale" id="limitScale"></div><i class="avail" id="availFill"></i><i class="lost" id="lostFill"></i><span class="helm-mark" id="helmMark"><em>HELM</em></span></div>
      </div>
      <div class="core" aria-label="Warp core load">
        <small>CORE LOAD</small><b id="coreValue">0%</b><em id="corePu">0 of 140 PU</em>
        <div class="core-bar" id="coreBar"><i class="base" id="baseFill"></i><i class="stretch" id="stretchFill"></i><span class="supply" id="supplyMark"></span></div>
        <div class="core-key"><span class="base">DRIVE</span><span class="stretch">FIELD</span></div>
      </div>
    </div>
    <dl class="rows">
      <div><dt>HELM WARP</dt><dd id="helmReading">\u2014</dd></div>
      <div><dt>SPEED</dt><dd id="speedReading">\u2014</dd></div>
      <div><dt>SUPPLY</dt><dd id="supplyReading">\u2014</dd></div>
    </dl>
  </section>
</div>

<p id="advisory" class="advisory" role="status" aria-live="polite"></p>
<div id="notice" class="toast" role="status" aria-live="polite"></div>

<nav class="dock" aria-label="Warp field functions">
  <button type="button" id="fitBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3"/></svg></span>FIT TO SHIPS</button>
  <button type="button" id="normalBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9" stroke-dasharray="2 3"/></svg></span>NORMAL FIELD</button>
  <span class="dock-sep" aria-hidden="true"></span>
  <button type="button" data-open="shipsDialog" id="shipsBtn"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><rect x="10.5" y="6.5" width="3" height="11" rx="1"/><rect x="16" y="9" width="2" height="5" rx="0.8"/></svg></span>SHIPS</button>
  <button type="button" data-open="diagnosticsDialog"><span class="ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>DIAGNOSTICS</button>
</nav>

<!-- Ships: which are inside the field, cut by it, or outside -->
<dialog id="shipsDialog" class="modal" aria-labelledby="shipsTitle">
  <div class="mhead"><h2 id="shipsTitle">SHIPS NEAR US</h2><small id="shipsCount"></small><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="shipsList" class="ship-list"></div>
  <p class="mnote">A ship goes to warp with us only when all of its hull is inside the field. One cut by the field's edge blocks the jump; ships outside are left behind.</p>
</dialog>

<!-- Diagnostics: every reading, and the field rule -->
<dialog id="diagnosticsDialog" class="modal" aria-labelledby="diagnosticsTitle">
  <div class="mhead"><h2 id="diagnosticsTitle">DIAGNOSTICS</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <dl class="rows diag-rows" id="diagnostics"></dl>
  <p class="mnote rule">Every drive: power = max power \xD7 warp \xF7 max warp \xD7 (1 + (max warp \u2212 1) \xD7 stretch\xB2), where stretch is the extension over the most the drive can add (3.57 m per PU of max power). At full stretch even warp 1 takes all of the drive's power.</p>
</dialog>

<!-- Menu and demo controls -->
<dialog id="menuDialog" class="modal" aria-labelledby="menuTitle">
  <div class="mhead"><button type="button" class="icon-btn small" id="menuBack" aria-label="Back to menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><h2 id="menuTitle">MENU</h2><button type="button" class="icon-btn small" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
  <div id="menuMain" class="menu-list">
    <button type="button" id="openDemoControls"><b>Demo controls</b><span>Warp drive, supply, the Helm's warp factor and engage, the universal stretch rate, ships (hostile and wrecked too) and reset</span></button>
    <a href="../index.html"><b>All demos</b><span>Back to the demo selector</span></a>
  </div>
  <div id="demoControls" hidden>
    <div class="fields-view">
      <div class="msection">
        <h3>WARP DRIVE</h3>
        <div class="seg" role="group" aria-label="Drive"><button type="button" data-drive="courier">COURIER</button><button type="button" data-drive="mark1">MARK I</button><button type="button" data-drive="mark2">MARK II</button></div>
        <div class="field-grid">
          <div class="field" data-field="maxPower"><div><small>MAX POWER</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="maxWarp"><div><small>MAX WARP</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="hullLength"><div><small>OUR HULL</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
          <div class="field" data-field="supply"><div><small>SUPPLY</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">The normal field is half the hull plus 20 m. Supply is what the bus gives the drive; less than its max power lowers the warp it can reach.</p>
      </div>
      <div class="msection">
        <h3>HELM</h3>
        <div class="field" data-field="helmWarp"><div><small>HELM WARP FACTOR</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        <div class="mrow"><button type="button" id="engageBtn" class="primary">ENGAGE WARP</button></div>
        <p class="mnote">Stand-ins for the Helm, which sets the warp factor and goes to warp. This console only shows the limit its field puts on the drive, and which ships the field will carry.</p>
      </div>
      <div class="msection">
        <h3>UNIVERSAL RULE</h3>
        <div class="field-grid">
          <div class="field" data-field="stretchPerPu"><div><small>STRETCH PER PU</small><b data-value></b></div><button type="button" data-edit>SET</button></div>
        </div>
        <p class="mnote">The same for every warp drive: how many metres of extension each PU of max power buys. 3.57 m gives the 140 PU Mark I its 500 m.</p>
      </div>
      <div class="msection">
        <h3>SHIPS</h3>
        <div class="mrow"><button type="button" id="addShip">ADD SHIP NEARBY</button><button type="button" id="clearShips">CLEAR SHIPS</button></div>
        <div class="mrow"><button type="button" id="addHostile">ADD HOSTILE SHIP</button><button type="button" id="addWreck">ADD WRECK</button></div>
        <p class="mnote">Hostile ships show red and wrecks dim, named \xB7 HOSTILE or \xB7 WRECK, on the field and in Ships.</p>
        <div class="mrow"><button type="button" id="resetDemo" class="danger">RESET DEMO</button></div>
      </div>
      <p class="mnote" data-error role="alert"></p>
    </div>
  </div>
</dialog>`;var fn=[`Shared/console-ui.js`,`WarpField/warpfield.js`,`Shared/habitability.js`,`Shared/quick-switch.js`,`Shared/fullscreen.js`,`Shared/app-shell.js`,`Shared/demo-combat.js`];function gn($){var $e=$.globals.window;$.globals.self;$.globals.globalThis;$.globals.top;$.globals.parent;var m$1=$.globals.document,at=$.globals.location;$.globals.history;var Oe=$.globals.localStorage,it=$.globals.sessionStorage,We=$.globals.setTimeout,ot=$.globals.setInterval,st=$.globals.clearTimeout;$.globals.clearInterval;var lt=$.globals.requestAnimationFrame;$.globals.cancelAnimationFrame;var De=$.globals.addEventListener;$.globals.removeEventListener;$.globals.dispatchEvent;$.globals.open;$.globals.Audio;$.globals.AudioContext;$.globals.webkitAudioContext;$.globals.fetch;var At=$.globals.performance,dt=$.globals.Date;$.globals.MPS_CLOCK;var ct=$.globals.MPS_STATIONS,mt=$.globals.MPS_DISPLAY;$.globals.module;$.globals.exports;$.globals.define;var Se,Ve,Ke,Ge,Ye,Xe,Te;$.script(`Shared/console-ui.js`,{src:`../Shared/console-ui.js?v=6`});var Se=(function(){"use strict";let o=n=>m$1.getElementById(n),M=(n,a,l)=>Math.min(l,Math.max(a,n)),z=()=>parseFloat(getComputedStyle(m$1.documentElement).fontSize)||16;function w(){F(),ot(F,1e3)}let J=null;function _(n){let a=o(`notice`);a.textContent!==n&&(a.textContent=n),a.classList.add(`show`),st(J),J=We(()=>a.classList.remove(`show`),4500)}let V=typeof NavWorld>`u`?94607e8:NavWorld.LY_KM,ne={LY:V,BKM:1e9,MKM:1e6,KM:1};function U(n){return n>=V*.01?`LY`:n>=1e9?`BKM`:n>=1e6?`MKM`:`KM`}function O(n){let a=U(n),l=n/ne[a];return(l>=100?l.toLocaleString(void 0,{maximumFractionDigits:0}):l.toLocaleString(void 0,{maximumSignificantDigits:3,minimumSignificantDigits:a===`LY`?3:1}))+` `+a}function H(n){let a=U(n),l=n/ne[a],f={LY:l===1?`Light Year`:`Light Years`,BKM:`Billion km`,MKM:`Million km`,KM:`km`}[a];return l.toLocaleString(void 0,{maximumSignificantDigits:4,minimumSignificantDigits:a===`LY`?3:1})+` `+f}let W=n=>NavWorld.courseLabel(n),g=n=>NavWorld.turnLabel(Math.abs(n)<.05?0:n);function k(n,a){let{min:l,max:f,step:y}=a,u=a.value,x=Infinity,A=-Infinity,P=!1,I=!1;n.tabIndex=0,n.setAttribute(`role`,`slider`),n.setAttribute(`aria-orientation`,`vertical`),n.innerHTML=`<div class="vs-value"></div><div class="vs-body"><div class="vs-tube"></div><div class="vs-limit" hidden></div><div class="vs-floor" hidden></div><div class="vs-fill"></div><div class="vs-scale"></div><div class="vs-thumb"><i></i></div></div>`;let d=b=>n.querySelector(`.vs-`+b),L=b=>f===l?0:(b-l)/(f-l);function s(b){let B=y?Math.round((b-l)/y)*y+l:b;return M(+B.toFixed(6),Math.max(l,A),Math.min(f,x))}function r(){let b=L(u)*100;d(`thumb`).style.bottom=b+`%`,d(`fill`).style.height=b+`%`,d(`limit`).hidden=!(x<f),x<f&&(d(`limit`).style.height=(1-L(x))*100+`%`),d(`floor`).hidden=!(A>l),A>l&&(d(`floor`).style.height=L(A)*100+`%`),d(`value`).textContent=a.label?a.label(u):``,n.setAttribute(`aria-valuemin`,l),n.setAttribute(`aria-valuemax`,f),n.setAttribute(`aria-valuenow`,+u.toFixed(4)),n.setAttribute(`aria-valuetext`,a.format?a.format(u):String(u)),n.setAttribute(`aria-disabled`,String(P)),n.tabIndex=P?-1:0,n.querySelectorAll(`.vs-tick`).forEach(B=>B.classList.toggle(`current`,Math.abs(+B.dataset.value-u)<1e-6))}function h(b,B){if(b=s(b),b===u)return r();u=b,r(),B&&a.onInput?.(u)}function T(b){let B=d(`body`).getBoundingClientRect();h(l+M(1-(b.clientY-B.top)/B.height,0,1)*(f-l),!0)}n.addEventListener(`pointerdown`,b=>{P||(b.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(b.pointerId),I=!0,T(b))}),n.addEventListener(`pointermove`,b=>I&&T(b));for(let b of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(b,()=>I=!1);n.addEventListener(`keydown`,b=>{if(P)return;let B=a.keyStep||y,re={ArrowUp:B,ArrowRight:B,ArrowDown:-B,ArrowLeft:-B,PageUp:B*5,PageDown:-B*5};if(b.key in re)h(u+re[b.key],!0);else if(b.key===`Home`)h(l,!0);else if(b.key===`End`)h(f,!0);else return;b.preventDefault()});function Z(b){d(`scale`).replaceChildren(...b.map(B=>{let re=m$1.createElement(`div`);return re.className=`vs-tick`+(B.label?` major`:``),re.style.bottom=L(B.value)*100+`%`,re.dataset.value=B.value,B.label&&re.append(Object.assign(m$1.createElement(`b`),{textContent:B.label})),re})),r()}return r(),{get value(){return u},set:b=>h(b,!1),setRange(b,B){l=b,f=B,u=s(u),r()},setLimit(b){b!==x&&(x=b,u=s(u),r())},setFloor(b){b!==A&&(A=b,u=s(u),r())},setDisabled(b){b!==P&&(P=b,r())},setTicks:Z}}function R(n,a){let l=String(a.value??``),f=!0;n.innerHTML=`<div class="keypad"><div class="keypad-label">${a.title}</div><div class="keypad-display" aria-live="polite"><span data-entry></span><em>${a.unit||``}</em></div><div class="keypad-keys"></div><p class="keypad-error" role="alert"></p><div class="mrow"><button type="button" data-cancel>CANCEL</button><button type="button" class="primary" data-save>${a.saveLabel||`SAVE VALUE`}</button></div></div>`;let y=n.querySelector(`[data-entry]`),u=n.querySelector(`.keypad-error`),x=()=>y.textContent=l||`0`;function A(d){u.textContent=``,d===`CLR`?l=``:d===`⌫`?l=f?``:l.slice(0,-1):d===`±`?a.signed&&(l=l.startsWith(`-`)?l.slice(1):`-`+l):(f&&(l=l.startsWith(`-`)&&a.signed?`-`:``),d===`.`?!l.includes(`.`)&&(a.decimals??3)>0&&(l+=l.replace(`-`,``)?`.`:`0.`):l.replace(/[-.]/g,``).length<10&&(!l.includes(`.`)||l.split(`.`)[1].length<(a.decimals??3))&&(l+=d)),f=!1,x()}let P=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`,a.signed?`±`:``,`0`,`.`,`CLR`,`⌫`];n.querySelector(`.keypad-keys`).replaceChildren(...P.map(d=>{if(!d)return m$1.createElement(`span`);let L=Object.assign(m$1.createElement(`button`),{type:`button`,textContent:d});return L.setAttribute(`aria-label`,{"⌫":`Backspace`,"±":`Change sign`,CLR:`Clear`}[d]||d),L.onclick=()=>A(d),d===`⌫`&&(L.style.gridColumn=`span 2`),L}));function I(){let d=Number(l),L=l===``||l===`-`||!Number.isFinite(d)?`Enter a number.`:a.validate?.(d);if(L)return u.textContent=L;a.onSave(d)}n.querySelector(`[data-save]`).onclick=I,n.querySelector(`[data-cancel]`).onclick=()=>a.onCancel(),n.onkeydown=d=>{if(/^[0-9.]$/.test(d.key))A(d.key);else if(d.key===`Backspace`)A(`⌫`);else if(d.key===`-`&&a.signed)A(`±`);else if(d.key===`Enter`)I();else return;d.preventDefault()},x(),n.querySelector(`[data-save]`).focus()}function ee(n,a,l={}){n.setAttribute(`inputmode`,`none`);let f=Object.assign(m$1.createElement(`div`),{className:`search-keys`,hidden:!0});f.innerHTML=`<p class="search-status" aria-live="polite"></p><div class="search-rows"></div>`;let y=[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL⌫`,`ZXCVBNM-'.`,[`CLEAR`,`SPACE`,`DONE`]],u=f.querySelector(`.search-status`),x=()=>u.textContent=l.status?l.status():``;function A(r){let h=n.selectionStart??n.value.length,T=n.selectionEnd??n.value.length;n.setRangeText(r,h,T,`end`),n.dispatchEvent(new Event(`input`,{bubbles:!0}))}function P(){let r=n.selectionStart??n.value.length,h=n.selectionEnd??n.value.length;r===h&&r>0?n.setRangeText(``,r-1,h,`end`):r!==h&&n.setRangeText(``,r,h,`end`),n.dispatchEvent(new Event(`input`,{bubbles:!0}))}function I(r){if(r===`DONE`)return L();r===`CLEAR`?(n.value=``,n.dispatchEvent(new Event(`input`,{bubbles:!0}))):r===`⌫`?P():A(r===`SPACE`?` `:l.upper?r:r.toLowerCase())}f.querySelector(`.search-rows`).replaceChildren(...y.map(r=>{let h=Object.assign(m$1.createElement(`div`),{className:`search-row`});return h.replaceChildren(...[...r].map(T=>{let Z=Object.assign(m$1.createElement(`button`),{type:`button`,textContent:T===`SPACE`?``:T});return Z.dataset.key=T,Z.setAttribute(`aria-label`,{"⌫":`Backspace`,SPACE:`Space`,CLEAR:`Clear the search`,DONE:`Done`}[T]||T),T===`DONE`&&(Z.className=`primary`),Z.addEventListener(`pointerdown`,b=>b.preventDefault()),Z.addEventListener(`mousedown`,b=>b.preventDefault()),Z.onclick=()=>I(T),Z})),h})),a.after(f);function d(){!f.hidden||l.enabled&&!l.enabled()||(a.hidden=!0,f.hidden=!1,x())}function L(){f.hidden=!0,a.hidden=!1,n.blur(),l.onDone?.()}return n.addEventListener(`focus`,d),n.addEventListener(`click`,d),n.addEventListener(`input`,()=>queueMicrotask(x)),n.addEventListener(`keydown`,r=>{r.key===`Enter`&&(r.preventDefault(),L())}),{show:d,hide:L,reset:()=>{f.hidden=!0,a.hidden=!1},element:f}}function oe(n){let a=o(n);a.open||a.showModal(),a.dispatchEvent(new Event(`opened`))}function p(){m$1.querySelectorAll(`[data-open]`).forEach(n=>n.onclick=()=>oe(n.dataset.open)),m$1.querySelectorAll(`dialog [data-close]`).forEach(n=>n.onclick=()=>n.closest(`dialog`).close()),m$1.querySelectorAll(`dialog.modal`).forEach(n=>n.addEventListener(`click`,a=>{a.target===n&&n.close()}))}function ge(n,a,{onChange:l$1}={}){let f=Object.fromEntries(Object.entries(a).map(([I,d])=>[I,d.value])),y=n.querySelector(`.fields-view`),u=m$1.createElement(`div`);u.hidden=!0,y.after(u);let x=y.querySelector(`[data-error]`);function A(){u.hidden=!0,y.hidden=!1}function P(){for(let[I,d]of Object.entries(a))n.querySelector(`[data-field="${I}"] [data-value]`).textContent=d.format(f[I])}for(let[I,d]of Object.entries(a))n.querySelector(`[data-field="${I}"] [data-edit]`).onclick=()=>{x.textContent=``,y.hidden=!0,u.hidden=!1,R(u,m(l({},d),{unit:typeof d.unit==`function`?d.unit():d.unit,value:f[I],onSave(L){f[I]=L,A(),P(),l$1?.(I,L)},onCancel:A}))};return n.addEventListener(`cancel`,I=>{u.hidden||(I.preventDefault(),A())}),n.addEventListener(`close`,A),P(),{values:f,paint:P,error:I=>x&&(x.textContent=I),closePad:A}}function be(n,a,l,f){let y=l,u=()=>n.querySelectorAll(`[${a}]`).forEach(x=>x.classList.toggle(`active`,x.getAttribute(a)===y));return n.querySelectorAll(`[${a}]`).forEach(x=>x.onclick=()=>{y=x.getAttribute(a),u(),f?.(y)}),u(),{get value(){return y}}}let t=n=>(n<0?`−`:``)+Math.abs(n).toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:3})+`°`,N=n=>n.toLocaleString(void 0,{maximumFractionDigits:4});function Y(n,a,l,f){let y=m$1.createElement(`canvas`);y.width=n*l,y.height=a*l;let u=y.getContext(`2d`);u.scale(l,l);let x=7,A=()=>((x=x*16807%2147483647)-1)/2147483646,P=u.createRadialGradient(n/2,a/2,0,n/2,a/2,Math.hypot(n,a)/2);P.addColorStop(0,`#061428`),P.addColorStop(1,`#01050c`),u.fillStyle=P,u.fillRect(0,0,n,a);for(let[L,s,r,h]of[[.82,.62,.3,`rgba(120, 70, 160, 0.10)`],[.88,.7,.18,`rgba(200, 120, 90, 0.06)`],[.2,.25,.25,`rgba(40, 90, 170, 0.08)`],[.35,.8,.22,`rgba(60, 60, 150, 0.06)`]]){let T=u.createRadialGradient(L*n,s*a,0,L*n,s*a,r*Math.max(n,a));T.addColorStop(0,h),T.addColorStop(1,`rgba(0, 0, 0, 0)`),u.fillStyle=T,u.fillRect(0,0,n,a)}let I=Math.round(n*a/(f*f*5)),d=f/16;for(let L=0;L<I;L++){let s=A();u.fillStyle=`rgba(${200+A()*55}, ${210+A()*45}, 255, ${.15+s*s*.7})`,u.beginPath(),u.arc(A()*n,A()*a,(.3+s**3*1.2)*d,0,Math.PI*2),u.fill()}return y}function G(n){let a=10**Math.floor(Math.log10(n)),l=n/a;return(l<=1?1:l<=2?2:l<=2.5?2.5:l<=5?5:10)*a}function D(n,a,l,f){if(![...n,...a].every(Number.isFinite))return null;let y=a[0]-n[0],u=a[1]-n[1],x=0,A=1,P=[-y,y,-u,u],I=[n[0],l-n[0],n[1],f-n[1]];for(let d=0;d<4;d++){if(P[d]===0){if(I[d]<0)return null;continue}let L=I[d]/P[d];if(P[d]<0?x=Math.max(x,L):A=Math.min(A,L),x>A)return null}return[n[0]+x*y,n[1]+x*u,n[0]+A*y,n[1]+A*u]}function X(n,a,{width:l,height:f,rem:y,avoid:u=[],keepClear:x=null}){let A=(d,L=400)=>`${L} ${d*y}px system-ui, -apple-system, "Segoe UI", sans-serif`,P=[...m$1.querySelectorAll(`.panel:not([hidden]):not(.collapsed), .dock, .topbar, .target-chip:not([hidden])`)].map(d=>{let L=d.getBoundingClientRect();return{x:L.left,y:L.top,w:L.width,h:L.height}});for(let d of a)P.push({x:d.x-y*.45,y:d.y-y*.45,w:y*.9,h:y*.9});let I=y*1.05;a.sort((d,L)=>L.priority-d.priority),n.textAlign=`left`,n.textBaseline=`alphabetic`;for(let d of a){n.font=A(.84,500);let L=n.measureText(d.name).width;n.font=A(.76);let s=d.detail?n.measureText(d.detail).width:0,r=Math.max(L,s),h=d.detail?I*2:I,T=d.radius+y*.55,b=[[d.x+T,d.y-I*.75],[d.x-T-r,d.y-I*.75],[d.x-r/2,d.y-T-h],[d.x-r/2,d.y+T]].find(([ye,we])=>ye<y*.3||we<y*.3||ye+r>l-y*.3||we+h>f-y*.3||u.some(ue=>ye<ue.x+ue.w&&ye+r>ue.x&&we<ue.y+ue.h&&we+h>ue.y)||x&&!d.insideHub&&Math.hypot(M(x.cx,ye,ye+r)-x.cx,M(x.cy,we,we+h)-x.cy)<x.r?!1:!P.some(ue=>ye<ue.x+ue.w+y*.3&&ye+r+y*.3>ue.x&&we<ue.y+ue.h+y*.2&&we+h+y*.2>ue.y));if(!b)continue;let[B,re]=b,Ie={x:B,y:re,w:r,h};P.push(Ie),d.contact&&(d.contact.labelBox=Ie),n.save(),n.shadowColor=`rgba(0, 0, 0, 0.9)`,n.shadowBlur=y*.35,n.font=A(.84,500),n.fillStyle=`#eef7ff`,n.fillText(d.name,B,re+I*.8),d.detail&&(n.font=A(.76),n.fillStyle=`#9fbad1`,n.fillText(d.detail,B,re+I*1.82)),n.restore()}}function v(){m$1.addEventListener(`contextmenu`,n=>{n.target.closest(`button, [role="slider"], #map, .dock, .panel`)&&n.preventDefault()})}function F(){let n=new dt,a=l=>String(l).padStart(2,`0`);o(`stardate`).textContent=`${n.getFullYear()+500}.${a(n.getMonth()+1)}.${a(n.getDate())}`,o(`clock`).textContent=`${a(n.getHours())}:${a(n.getMinutes())}:${a(n.getSeconds())}`}return{$:o,clamp:M,rem:z,say:_,units:ne,unitFor:U,formatDistance:O,distanceWords:H,courseLabel:W,turnLabel:g,verticalSlider:k,keypad:R,searchKeyboard:ee,openDialog:oe,wireDialogs:p,fieldForm:ge,segmented:be,angleFormat:t,numberFormat:N,buildStarfield:Y,niceStep:G,clipSegment:D,placeLabels:X,guardTouch:v,paintClock:F,startClock:w}})();$.script(`WarpField/warpfield.js`,{src:`warpfield.js?v=20261109`});var Ve=(function(){"use strict";let{$:o,clamp:M,say:z,verticalSlider:w,fieldForm:J,numberFormat:_,niceStep:V}=Se,ne=.1,U=`http://www.w3.org/2000/svg`,O=.33,H=299792.458,W=e=>H*8766e5**((e-1)/8),g=(e,i=1)=>e.toLocaleString(void 0,{minimumFractionDigits:i,maximumFractionDigits:i}),k=e=>_(Math.round(e))+` m`,R={courier:{label:`COURIER`,maxPower:80,maxWarp:8,hullLength:60},mark1:{label:`MARK I`,maxPower:140,maxWarp:6,hullLength:120},mark2:{label:`MARK II`,maxPower:200,maxWarp:7.5,hullLength:180}},ee=500/140,oe=()=>m(l({drive:`mark1`},R.mark1),{supply:140,stretchPerPu:ee}),p=oe(),ge=[{name:`Freighter Meridian`,note:`Under tow`,bearing:72,distance:240,length:180,heading:0},{name:`Shuttle Kestrel`,note:`Adrift`,bearing:218,distance:140,length:40,heading:30}],be=[`Courier Vega`,`Tug Brannock`,`Runabout Iris`,`Hauler Tamsin`,`Scout Orrin`,`Barge Calder`],t;function N(){t={extension:0,warp:2,atWarp:!1,ships:ge.map(e=>l({},e)),carried:[]}}N();let Y=()=>typeof Te>`u`?null:Te,G=()=>Y()?.critical(`warp`)??[],D=()=>G().includes(`max-warp-halved`),X=()=>G().includes(`coil-charge-slowed`),v=e=>Y()?.text(e)??e,F=()=>p.maxWarp*(D()?.5:1),n=e=>g(e,e%1?1:0),a=()=>p.hullLength/2+20,l$2=()=>Math.max(0,p.stretchPerPu*p.maxPower),f=()=>a()+t.extension,y=e=>l$2()>0?M(e/l$2(),0,1):0,u=e=>1+(p.maxWarp-1)*e*e,x=(e,i)=>p.maxPower*(e/p.maxWarp)*u(i),A=()=>M(p.supply/p.maxPower,0,1),P=(e=y(t.extension))=>F()*A()/u(e),I=e=>[Math.sin(e.bearing*Math.PI/180)*e.distance,-Math.cos(e.bearing*Math.PI/180)*e.distance];function d(e){let[i,c]=I(e),S=e.heading*Math.PI/180,q=Math.cos(S),K=Math.sin(S),me=e.length*O/2,j=e.length/2;return[[-me,-j],[me,-j],[me,j],[-me,j]].map(([le,fe])=>[i+le*q-fe*K,c+le*K+fe*q])}let L=e=>Math.max(...d(e).map(([i,c])=>Math.hypot(i,c)));function s(e){let[i,c]=I(e),S=e.heading*Math.PI/180,q=-i,K=-c,me=q*Math.cos(S)+K*Math.sin(S),j=-q*Math.sin(S)+K*Math.cos(S),le=e.length*O/2,fe=e.length/2;return Math.hypot(me-M(me,-le,le),j-M(j,-fe,fe))}function r(e,i=f()){return L(e)<=i?`in`:s(e)>=i?`out`:`cut`}let h=e=>Math.max(0,Math.ceil(L(e)-a())),T=e=>Math.floor(s(e)-a());function Z(){let e=[...t.ships].sort((i,c)=>h(i)-h(c));for(let i=e.length;i>=0;i--){let c=i?Math.min(l$2(),h(e[i-1])+5):0;if(i&&h(e[i-1])>l$2())continue;let S=a()+c;if(e.slice(i).every(q=>r(q,S)===`out`))return{extension:c,ships:e.slice(0,i)}}return{extension:0,ships:[]}}let b=()=>t.atWarp?Math.max(0,...t.ships.filter(e=>t.carried.includes(e.name)).map(h)):0;function B(e){t.extension=M(Math.round(e),b(),l$2()),t.warp=Math.max(1,Math.min(t.warp,P())),se()}function re(){if(t.atWarp)return null;if(P()<1)return p.supply<p.maxPower?`Not enough supply to push a field this size: ${g(x(1,y(t.extension)),0)} PU needed for warp 1, ${g(p.supply,0)} PU supplied.`:`The field is too big for the drive to reach warp 1.`;let e=t.ships.filter(i=>r(i)===`cut`);return e.length?`${e[0].name} is cut by the field's edge. Extend to ${k(a()+h(e[0]))} or pull in to ${k(Math.max(a(),a()+T(e[0])))}.`:null}function Ie(){if(t.atWarp){let i=t.ships.length-t.carried.length;return t.ships=t.ships.filter(c=>t.carried.includes(c.name)),t.atWarp=!1,z(`Dropped out of warp. ${t.carried.length?t.carried.length+` ship`+(t.carried.length===1?``:`s`)+` came with us`:`No ships came with us`}${i?`; ${i} left behind.`:`.`}`),t.carried=[],se()}let e=re();if(e)return z(e),se();t.warp=Math.max(1,Math.min(t.warp,P())),t.carried=t.ships.filter(i=>r(i)===`in`).map(i=>i.name),t.atWarp=!0,z(`Warp ${g(t.warp)} engaged${t.carried.length?` with ${_e(t.carried)} in the field`:``}.`),se()}function ye(){if(t.atWarp)return z(`The field cannot be refitted at warp.`);let{extension:e,ships:i}=Z(),c=t.ships.length-i.length;B(e),z(i.length?`Field fitted round ${i.length} ship${i.length===1?``:`s`} at ${k(f())}${c?`; ${c} out of reach.`:`.`}`:`No ship can be taken into the field.`)}function we(){if(t.atWarp&&b()>0)return z(`The field is carrying ships; it cannot go back to normal at warp.`);B(0),z(`Field back to its normal size.`)}let ue=[`Corsair Black Pearl`,`Raider Ashfang`,`Corsair Vex`],Pt=[`Freighter Halcyon`,`Escort Larkspur`,`Hauler Mirren`];function Ne(e=`ship`){if(t.atWarp)return z(`Drop out of warp first.`);if(t.ships.length>=8)return z(`That is enough ships for the demo.`);let c=(e===`hostile`?ue:e===`wreck`?Pt:be).find(S=>!t.ships.some(q=>q.name===S))||`Ship `+(t.ships.length+1);t.ships.push({name:c,note:e===`wreck`?`Destroyed`:e===`hostile`?`Hostile`:`Holding station`,hostile:e===`hostile`,wreck:e===`wreck`,bearing:Math.round(Math.random()*360),distance:Math.round(150+Math.random()*520),length:Math.round(40+Math.random()*220),heading:Math.round(Math.random()*360)}),z(`${c}${e===`hostile`?`, hostile,`:e===`wreck`?`, a wreck,`:``} added nearby.`),se()}let Je=e=>e.wreck?` · WRECK`:e.hostile?` · HOSTILE`:``,pt=e=>e.wreck?` wreck`:e.hostile?` hostile`:``,Be=w(o(`extensionSlider`),{min:0,max:l$2(),step:1,keyStep:10,value:0,format:e=>`${Math.round(e)} metres`,onInput:B}),ze=Object.assign(m$1.createElement(`div`),{className:`vs-target`,hidden:!0});o(`extensionSlider`).querySelector(`.vs-body`).append(ze);let ut=``;function Dt(){let e=[F(),l$2()].join();if(e===ut)return;ut=e,Be.setRange(0,l$2());let i=V(l$2()/5),c=[];for(let K=0;K<=l$2()+1e-6;K+=i)c.push(K);l$2()-c[c.length-1]>i*.4&&c.push(l$2()),Be.setTicks(c.map(K=>({value:K,label:`+`+_(Math.round(K))})));let S=[],q=F();for(let K=0;K<=q+1e-6;K+=1)S.push(`<span style="bottom:${K/q*100}%">${K}</span>`);q%1&&S.push(`<span style="bottom:100%">${g(q)}</span>`),o(`limitScale`).innerHTML=S.join(``)}let he=(e,i,c)=>{let S=m$1.createElementNS(U,e);for(let[q,K]of Object.entries(i))S.setAttribute(q,K);return c?.append(S),S},te=e=>e.toFixed(1),ht=()=>Math.max((a()+l$2())*1.08,...t.ships.filter(e=>!t.atWarp||t.carried.includes(e.name)).map(e=>L(e)*1.1),200),Fe=ht(),It=()=>440/Fe,Qe=new Map,Ze=he(`text`,{class:`ruler`,x:0,y:-2e3},o(`field`));function Rt(e,i){let c=i+`|`+e;if(!Qe.has(c)){Ze.setAttribute(`class`,`ruler `+i),Ze.textContent=e;let S=Ze.getComputedTextLength();if(!S)return e.length*10;Qe.set(c,S)}return Qe.get(c)}let $t=Array.from({length:70},(e,i)=>({x:i*137.5%1e3-500,y:i*263.1%1e3-500,length:30+i%5*18})),ft=0,gt=0;function bt(e){let i=r(e),c=h(e);if(t.atWarp)return t.carried.includes(e.name)?`IN FIELD · AT WARP`:`LEFT BEHIND`;if(i===`in`)return`IN FIELD`;if(c>l$2())return i===`cut`?`CUT · BEYOND REACH`:`OUTSIDE · BEYOND REACH`;let S=k(a()+c).toUpperCase();return i===`cut`?`CUT \xB7 EXTEND TO ${S}`:`OUTSIDE \xB7 EXTEND TO ${S}`}function Ot(e,i){let c=It(),S=f()*c,q=a()*c,K=(a()+l$2())*c;o(`field`).classList.toggle(`at-warp`,t.atWarp);let j=o(`streaks`);if(j.replaceChildren(),t.atWarp){ft+=i*(300+120*t.warp);for(let E of $t){let Q=(E.y+ft+500)%1e3-500;Math.hypot(E.x,Q)<S+12||he(`line`,{x1:te(E.x),y1:te(Q-E.length),x2:te(E.x),y2:te(Q),class:`streak`},j)}}let le=o(`grid`);le.replaceChildren();let fe=V(Fe/3);for(let E=fe;E*c<470;E+=fe)he(`circle`,{r:te(E*c),class:`g-ring`},le),he(`text`,{x:te(E*c*.71+5),y:te(-E*c*.71-5),class:`g-label`},le).textContent=_(E)+` M`;he(`path`,{d:`M-480 0H480M0 -480V480`,class:`g-axis`},le);let xe=o(`rings`);xe.replaceChildren(),gt+=i*(t.atWarp?120:30),he(`circle`,{r:te(K),class:`r-max`},xe),he(`circle`,{r:te(S),class:`r-bubble`},xe),he(`circle`,{r:te(S),class:`r-edge`,"stroke-dashoffset":te(-gt)},xe),he(`circle`,{r:te(q),class:`r-normal`},xe);let Ce=Z();!t.atWarp&&Ce.ships.length&&Math.abs(Ce.extension-t.extension)>2&&he(`circle`,{r:te((a()+Ce.extension)*c),class:`r-fit`},xe);let Re=o(`ships`);Re.replaceChildren();let qe=[{x:-(p.hullLength*O*c)/2,y:-p.hullLength*c/2,w:p.hullLength*O*c,h:p.hullLength*c}],He=[];for(let E of t.ships){if(t.atWarp&&!t.carried.includes(E.name))continue;let Q=r(E),[C,ie]=I(E),de=C*c,pe=ie*c,ce=Math.max(10,E.length*1.04*c),Ee=he(`g`,{class:`ship `+Q+pt(E),"data-ship":E.name},Re);he(`image`,{href:`../Helm/assets/terran-escort-top.png`,x:te(de-ce/2),y:te(pe-ce/2),width:te(ce),height:te(ce),transform:`rotate(${90+E.heading} ${te(de)} ${te(pe)})`,filter:`url(#${{in:`tintIn`,cut:`tintCut`,out:`tintOut`}[Q]})`},Ee);let ve=d(E).map(([Le,Ht])=>[Le*c,Ht*c]);he(`polygon`,{points:ve.map(Le=>Le.map(te).join(`,`)).join(` `),class:`s-hull`},Ee);let Me=ve.map(Le=>Le[0]),rt=ve.map(Le=>Le[1]),Tt={x:Math.min(...Me)-4,y:Math.min(...rt)-4,w:Math.max(...Me)-Math.min(...Me)+8,h:Math.max(...rt)-Math.min(...rt)+8};qe.push(Tt),He.push({ship:E,group:Ee,box:Tt})}let je=o(`ownHull`),Ue=p.hullLength*1.04*c;for(let[E,Q]of Object.entries({x:-Ue/2,y:-Ue/2,width:Ue,height:Ue}))je.setAttribute(E,te(Q));je.setAttribute(`transform`,`rotate(90)`);let kt=o(`labels`);kt.replaceChildren();let St=[],Et=(E,Q)=>E.x<Q.x+Q.w&&Q.x<E.x+E.w&&E.y<Q.y+Q.h&&Q.y<E.y+E.h,Ct=(E,Q,C,ie,de)=>{let pe=Math.max(...ie.map(([Ee,,ve])=>Rt(Ee,ve)))+8,ce=ie[0][1]+de*(ie.length-1)+ie[ie.length-1][1]*.35+4;return{x:C===`middle`?E-pe/2:C===`end`?E-pe:E,y:Q-ie[0][1]-2,w:pe,h:ce}};function Mt(E,Q,C){let ie=E[0],de=Infinity;for(let pe of E){let ce=Ct(pe[0],pe[1],pe[2],Q,C),ve=(ce.x>-495&&ce.y>-495&&ce.x+ce.w<495&&ce.y+ce.h<495?0:1e3)+St.filter(Me=>Et(ce,Me)).length*100+qe.filter(Me=>Et(ce,Me)).length;if(ve<de&&([ie,de]=[pe,ve]),!ve)break}return St.push(Ct(ie[0],ie[1],ie[2],Q,C)),ie}function Lt(E,[Q,C,ie],de,pe){de.forEach(([ce,,Ee],ve)=>he(`text`,{x:te(Q),y:te(C+ve*pe),class:Ee,"text-anchor":ie},E).textContent=ce)}let nt=(E,Q,C,ie)=>{let de=[[E,14,Q]];Lt(kt,Mt(ie.map(pe=>[Math.cos(pe)*C,Math.sin(pe)*C-6,`middle`]),de,0),de,0)};nt(`MAX +${k(l$2()).toUpperCase()}`,`l-max`,K,[-Math.PI/2,Math.PI/2,-Math.PI/4]),nt(`FIELD ${k(f()).toUpperCase()}`,`l-field`,S,[Math.PI/2-.25,-Math.PI/2+.25,Math.PI/4]),(q*1.6<S||t.extension===0)&&nt(`NORMAL ${k(a()).toUpperCase()}`,`l-normal`,q+16,[Math.PI*.75,Math.PI*.25,-Math.PI*.75]);for(let{ship:E,group:Q,box:C}of He){let ie=[[E.name+Je(E),15,`s-name`],[`${k(E.distance).toUpperCase()} \xB7 ${bt(E)}`,12,`s-detail`]],de=C.y+C.h/2;Lt(Q,Mt([[C.x+C.w+10,de-2,`start`],[C.x-10,de-2,`end`],[C.x+C.w/2,C.y-24,`middle`],[C.x+C.w/2,C.y+C.h+18,`middle`],[C.x+C.w+10,C.y+6,`start`],[C.x-10,C.y+C.h,`end`],[C.x+C.w+10,C.y+C.h+16,`start`],[C.x-10,C.y-22,`end`],[C.x+C.w/2,C.y-56,`middle`],[C.x+C.w/2,C.y+C.h+50,`middle`],[C.x+C.w+46,de-2,`start`],[C.x-46,de-2,`end`]],ie,18),ie,18)}}let vt=At.now();function yt(e){let i=Math.min(.1,(e-vt)/1e3);vt=e,Fe+=(ht()-Fe)*Math.min(1,i*5),Ot(e,i),lt(yt)}let ae=(e,i)=>{let c=o(e);c.textContent!==i&&(c.textContent=i)};function Wt(){return t.atWarp?[`WARP ${g(t.warp)}`,`ok`]:P()<1?[`NO WARP`,`bad`]:t.ships.some(e=>r(e)===`cut`)?[`FIELD CUTS SHIP`,`warn`]:[`STANDBY`,`off`]}let _e=e=>e.length<=2?e.join(` and `):`${e.length} ships`;function Nt(){let e=P(),i=y(t.extension),c=t.ships.filter(j=>r(j)===`in`);if(t.atWarp){let j=t.warp>=e-.05?` at the most this field allows`:``;return[`At warp ${g(t.warp)}${j}, carrying ${t.carried.length?_e(t.carried):`no other ships`}. Core at ${g(x(t.warp,i)/p.maxPower*100,0)}%.`,`ok`]}let S=re();if(S)return[S,P()<1?`bad`:`warn`];let q=t.ships.filter(j=>r(j)===`out`&&h(j)<=l$2());if(q.length)return[`${q[0].name} is outside the field and would be left behind. Extend to ${k(a()+h(q[0]))} to take it.`,`warn`];let K=t.ships.filter(j=>h(j)>l$2()),me=p.supply<p.maxPower?` Supply ${g(p.supply,0)} of ${g(p.maxPower,0)} PU limits it.`:``;return[`Field ${k(f())}${c.length?` round ${_e(c.map(j=>j.name))}`:``} \xB7 max warp ${g(e)} at this size.${K.length?` ${K[0].name} is beyond the field's reach.`:``}${me}`,`busy`]}function se(){Dt();let e=y(t.extension),i=P(e),c=x(t.warp,e),S=x(t.warp,0),[q,K]=Wt();ae(`state`,q),o(`stateBox`).dataset.level=K,ae(`caption`,`WARP DRIVE \xB7 ${R[p.drive]?.label??`CUSTOM`} \xB7 ${g(p.maxPower,0)} PU \xB7 MAX WARP ${n(F())}${D()?` (HALVED)`:``} \xB7 DISTANCES IN M`),Bt(),Be.setFloor(b()),Be.set(t.extension),ae(`radiusValue`,k(f())),ae(`extensionValue`,`+`+k(t.extension)),ae(`extensionNote`,`of ${k(l$2())} \xB7 width ${k(f()*2)}`),ae(`fieldNote`,t.atWarp&&b()>0?`HOLDING SHIPS`:t.extension?`EXTENDED`:`NORMAL`),ae(`normalReading`,k(a())),ae(`stretchReading`,g(e*100,0)+`%`),ae(`loadReading`,`×`+g(u(e),2));let me=Z();ze.hidden=!me.ships.length||t.atWarp,ze.hidden||(ze.style.bottom=me.extension/Math.max(1,l$2())*100+`%`),t.warp=Math.max(1,Math.min(t.warp,Math.max(1,i)));let j=F(),le=Math.min(j,i),fe=j-le,xe=D()?` · HALVED`:``;ae(`capValue`,i<1?`< 1`:g(le)),ae(`capNote`,i<1?`cannot reach warp 1${xe}`:fe<.05?`of ${n(j)}${xe} \xB7 no limit`:`of ${n(j)}${xe} \xB7 field takes ${g(fe)}`),o(`capNote`).classList.toggle(`crit`,D()),o(`capNote`).classList.toggle(`bad`,i<1),o(`capValue`).classList.toggle(`bad`,i<1),o(`availFill`).style.height=M(le,0,j)/j*100+`%`,o(`availFill`).classList.toggle(`bad`,i<1),o(`lostFill`).style.height=M(fe,0,j)/j*100+`%`,o(`helmMark`).style.bottom=M(t.warp,0,j)/j*100+`%`,o(`limitGauge`).setAttribute(`aria-valuenow`,g(le)),o(`limitGauge`).setAttribute(`aria-valuetext`,i<1?`below warp 1`:`warp ${g(le)} of ${g(j)}`),ae(`driveNote`,t.atWarp?`AT WARP`:`STANDBY`),o(`driveNote`).dataset.level=t.atWarp?`ok`:``,ae(`coreValue`,g(c/p.maxPower*100,0)+`%`),ae(`corePu`,`${g(c,0)} of ${g(p.maxPower,0)} PU${t.atWarp?``:` at helm warp`}`);let Ce=M(S/p.maxPower*100,0,100);o(`baseFill`).style.height=Ce+`%`,o(`stretchFill`).style.bottom=Ce+`%`,o(`stretchFill`).style.height=M((c-S)/p.maxPower*100,0,100-Ce)+`%`,o(`supplyMark`).style.bottom=M(A()*100,0,100)+`%`,o(`supplyMark`).hidden=A()>=1,ae(`helmReading`,`warp ${g(t.warp)}${t.warp>=le-.05&&fe>=.05?` · held to the limit`:``}`),ae(`speedReading`,`${_(Math.round(W(t.warp)/H))} \xD7 light`),ae(`supplyReading`,`${g(p.supply,0)} PU`),o(`supplyReading`).className=p.supply<p.maxPower?`warn`:``;let Re=re();ae(`engageBtn`,t.atWarp?`DROP TO IMPULSE`:`ENGAGE WARP`),o(`engageBtn`).classList.toggle(`blocked`,!!Re),o(`engageBtn`).setAttribute(`aria-disabled`,String(!!Re)),o(`fitBtn`).classList.toggle(`blocked`,t.atWarp),o(`normalBtn`).classList.toggle(`blocked`,t.atWarp&&b()>0),o(`shipsBtn`).dataset.alert=String(t.ships.some(je=>r(je)===`cut`));let[qe,He]=Nt();ae(`advisory`,qe),o(`advisory`).dataset.level=He,o(`shipsDialog`).open&&zt(),o(`diagnosticsDialog`).open&&Ft(),o(`menuDialog`).open&&qt()}let wt=``;function Bt(){let e=G(),i=e.length?[{name:Y().component(`warp`).name,effects:e}]:[],c=JSON.stringify(i);if(c===wt)return;wt=c;let S=o(`criticalBanner`);S.replaceChildren(...i.map(q=>{let K=m$1.createElement(`div`),me=m$1.createElement(`b`);return me.textContent=`CRITICAL`,K.append(me,` \xB7 ${q.name}: ${q.effects.map(v).join(`; `)}`),K})),S.hidden=!i.length}function zt(){let e=t.ships.filter(i=>r(i)===`in`).length;ae(`shipsCount`,t.ships.length?`${e} OF ${t.ships.length} IN THE FIELD`:``),o(`shipsList`).replaceChildren(...t.ships.length?t.ships.map(i=>{let c=m$1.createElement(`div`);return c.className=`ship-row `+r(i)+pt(i),c.dataset.ship=i.name,c.innerHTML=`<b></b><small></small><em></em>`,c.querySelector(`b`).textContent=i.name+Je(i),c.querySelector(`small`).textContent=`${k(i.distance)} away \xB7 ${i.length} m hull \xB7 heading ${String(i.heading).padStart(3,`0`)}\xB0 \xB7 needs ${k(a()+h(i))} of field`,c.querySelector(`em`).textContent=bt(i),c}):[Object.assign(m$1.createElement(`p`),{className:`mnote`,textContent:`No ships nearby.`})])}function Ft(){let e=y(t.extension),i=[[`Drive`,`${R[p.drive]?.label??`Custom`} \xB7 ${g(p.maxPower,0)} PU \xB7 max warp ${g(F())}${D()?` (halved from ${g(p.maxWarp)})`:``}`],[`Our hull`,k(p.hullLength)],[`Normal field`,k(a())+` (half the hull + 20 m)`],[`Most extra field`,`${k(l$2())} (${g(p.stretchPerPu,2)} m per PU)`],[`Field`,`${k(f())} radius \xB7 +${k(t.extension)} \xB7 stretch ${g(e*100,1)}%`],[`Field load`,`×`+g(u(e),3)],[`Max warp now`,g(Math.min(F(),P()),2)],[`Helm warp factor`,`${g(t.warp)} \xB7 ${_(Math.round(W(t.warp)/H))} \xD7 light`],[`Core load`,`${g(x(t.warp,e))} PU of ${g(p.maxPower,0)} (${g(x(t.warp,0))} PU at normal field)`],[`Supply`,`${g(p.supply,0)} PU`],[`Coil charge`,`Charged from the Helm before Engage${X()?` · six times as long (critical)`:``}`],[`Critical damage`,G().map(v).join(`; `)||`None`],[`State`,t.atWarp?`At warp, carrying ${t.carried.join(`, `)||`no ships`}`:`Standby`],[`Ships`,t.ships.map(c=>`${c.name}${Je(c)}: ${r(c)}`).join(` · `)||`None`]];o(`diagnostics`).replaceChildren(...i.map(([c,S])=>{let q=m$1.createElement(`div`);return q.append(Object.assign(m$1.createElement(`dt`),{textContent:c.toUpperCase()}),Object.assign(m$1.createElement(`dd`),{textContent:S})),q}))}for(let e of[`shipsDialog`,`diagnosticsDialog`])o(e).addEventListener(`opened`,se);let et=J(o(`menuDialog`),{maxPower:{title:`MAX POWER`,unit:`PU`,value:p.maxPower,decimals:0,format:e=>g(e,0)+` PU`,validate:e=>e<1?`Enter at least 1 PU.`:null},maxWarp:{title:`MAX WARP`,unit:``,value:p.maxWarp,decimals:1,format:e=>g(e),validate:e=>e<1.5||e>9.9?`Enter 1.5 to 9.9.`:null},hullLength:{title:`OUR HULL LENGTH`,unit:`m`,value:p.hullLength,decimals:0,format:k,validate:e=>e<10?`Enter at least 10 m.`:null},supply:{title:`SUPPLY TO THE DRIVE`,unit:`PU`,value:p.supply,decimals:0,format:e=>g(e,0)+` PU`,validate:e=>e<0?`Supply cannot be negative.`:null},helmWarp:{title:`HELM WARP FACTOR`,unit:``,value:2,decimals:1,format:e=>g(e),validate:e=>e<1||e>F()?`Enter 1 to ${g(F())}.`:null},stretchPerPu:{title:`STRETCH PER PU (ALL DRIVES)`,unit:`m`,value:p.stretchPerPu,decimals:2,format:e=>g(e,2)+` m`,validate:e=>e<0?`Enter zero or more.`:null}},{onChange(e,i){if(e===`helmWarp`)return t.warp=Math.max(1,Math.min(i,P())),t.warp<i-.05&&z(`The field holds the Helm to warp ${g(t.warp)}.`),Ae(),se();if(t.atWarp&&e!==`supply`)return z(`Drop out of warp to change the drive.`),Ae();p[e]=i,e!==`supply`&&e!==`stretchPerPu`&&(p.drive=`custom`),t.extension=M(t.extension,0,l$2()),se()}});function Ae(){for(let e of Object.keys(et.values))et.values[e]=e===`helmWarp`?+t.warp.toFixed(1):p[e];et.paint()}let xt=[...m$1.querySelectorAll(`[data-drive]`)];xt.forEach(e=>e.onclick=()=>{if(t.atWarp)return z(`Drop out of warp to change the drive.`);Object.assign(p,l({drive:e.dataset.drive},R[e.dataset.drive])),p.supply=p.maxPower,t.extension=M(t.extension,0,l$2()),Ae(),se()});function qt(){xt.forEach(e=>e.classList.toggle(`active`,e.dataset.drive===p.drive));for(let e of[`addShip`,`addHostile`,`addWreck`])o(e).disabled=t.atWarp||t.ships.length>=8;o(`clearShips`).disabled=t.atWarp||!t.ships.length}function tt(e){o(`menuMain`).hidden=e!==`main`,o(`demoControls`).hidden=e!==`demo`,o(`menuBack`).hidden=e===`main`,ae(`menuTitle`,e===`main`?`MENU`:`DEMO CONTROLS`)}return o(`menuBtn`).onclick=()=>{tt(`main`),Se.openDialog(`menuDialog`)},o(`openDemoControls`).onclick=()=>{Ae(),tt(`demo`),se()},o(`menuBack`).onclick=()=>tt(`main`),o(`addShip`).onclick=()=>Ne(),o(`addHostile`).onclick=()=>Ne(`hostile`),o(`addWreck`).onclick=()=>Ne(`wreck`),o(`clearShips`).onclick=()=>{if(t.atWarp)return z(`Drop out of warp first.`);t.ships=[],se()},o(`resetDemo`).onclick=()=>{Object.assign(p,oe()),N(),Ae(),o(`menuDialog`).close(),z(`Demo reset.`),se()},Se.wireDialogs(),o(`engageBtn`).onclick=()=>{Ie(),Ae()},o(`fitBtn`).onclick=ye,o(`normalBtn`).onclick=we,se(),ot(se,ne*1e3),lt(yt),m$1.addEventListener(`DOMContentLoaded`,()=>{Y()?.page([`warp`]),Y()?.onChange(se),se()}),Se.startClock(),Se.guardTouch(),{state:()=>m(l({},t),{ships:t.ships.map(e=>m(l({},e),{status:r(e),enclose:h(e)})),settings:l({},p),normalRadius:a(),maxExtension:l$2(),radius:f(),stretch:y(t.extension),load:u(y(t.extension)),power:x(t.warp,y(t.extension)),cap:P(),fit:Z().extension,maxWarp:F(),critical:G()}),rule:{power:(e,i,c)=>{let S=c.stretchPerPu??ee,q=M(i/(S*c.maxPower),0,1)**2;return c.maxPower*(e/c.maxWarp)*(1+(c.maxWarp-1)*q)},maxWarp:(e,i)=>{let c=i.stretchPerPu??ee,S=M(e/(c*i.maxPower),0,1)**2;return i.maxWarp/(1+(i.maxWarp-1)*S)}},setExtension:B,engage:Ie,setWarp:e=>{t.warp=e,se()},configure:e=>{Object.assign(p,e),t.extension=M(t.extension,0,l$2()),se()},addShip:Ne,ships:e=>{t.ships=e.map(i=>l({note:`Test`},i)),se()}}})();$.script(`Shared/habitability.js`,{src:`../Shared/habitability.js?v=2`,"data-watch":``});var Ke=(function(){"use strict";let o=`xmps-demo-habitability`;function M(){try{let O=JSON.parse(Oe.getItem(o)||`null`);return O&&typeof O.habitable==`boolean`?O:{habitable:!0}}catch{return{habitable:!0}}}function z(O,H=``){let W=M();if(!(W.habitable===O&&(O||W.cause===H))){try{Oe.setItem(o,JSON.stringify({habitable:O,cause:H,at:dt.now()}))}catch{}V()}}let w=null,J=null;function _(){let O=m$1.createElement(`style`);O.textContent=`.non-habitable{position:fixed;inset:0;z-index:50;display:grid;place-content:center;gap:1.2rem;padding:2rem;text-align:center;background:radial-gradient(ellipse at 50% 45%,rgba(90,10,18,.92),rgba(8,2,4,.97) 70%);color:#ffd0d4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none}.non-habitable[hidden]{display:none}.non-habitable h1{margin:0;font-size:clamp(2rem,6vw,5.5rem);letter-spacing:.22em;font-weight:700;color:#ff5968;text-shadow:0 0 2rem rgba(255,60,80,.6)}.non-habitable p{margin:0;font-size:clamp(.9rem,1.6vw,1.5rem);letter-spacing:.06em;color:#f3b8bf}.non-habitable small{font-size:clamp(.7rem,1.1vw,1rem);letter-spacing:.16em;color:#c98a92}.non-habitable button,.non-habitable a{justify-self:center;margin-top:1rem;padding:.7rem 1.4rem;border:1px solid #ff5968;border-radius:.6rem;background:rgba(60,8,14,.9);color:#ffd0d4;font:inherit;font-size:clamp(.75rem,1.1vw,1rem);letter-spacing:.14em;text-decoration:none;cursor:pointer}`,m$1.head.append(O),w=m$1.createElement(`div`),w.className=`non-habitable`,w.id=`nonHabitable`,w.setAttribute(`role`,`alertdialog`),w.setAttribute(`aria-modal`,`true`),w.setAttribute(`aria-labelledby`,`nonHabitableTitle`),w.hidden=!0,w.innerHTML=`<h1 id="nonHabitableTitle">NON-HABITABLE</h1><p>Everyone aboard has died. The ship can no longer support life.</p><small id="nonHabitableCause"></small>`,m$1.body.append(w)}function V(){if(!w)return;let O=M();if(w.hidden=O.habitable,w.querySelector(`#nonHabitableCause`).textContent=O.cause?O.cause.toUpperCase():``,w.querySelectorAll(`button, a`).forEach(H=>H.remove()),J){let H=Object.assign(m$1.createElement(`button`),{type:`button`,textContent:`RESTART DEMO`,id:`restartDemo`});H.onclick=J,w.append(H)}else w.append(Object.assign(m$1.createElement(`a`),{href:`../LifeSupport/index.html`,textContent:`RESTART FROM LIFE SUPPORT CONTROL`,id:`restartLink`}));O.habitable||m$1.querySelectorAll(`dialog[open]`).forEach(H=>H.close())}let ne=!1;function U({onRestart:O}={}){J=O||J,w||_(),ne||(ne=!0,De(`storage`,H=>{(H.key===o||H.key===null)&&V()})),V()}return m$1.currentScript?.hasAttribute(`data-watch`)&&(m$1.body?U():De(`DOMContentLoaded`,()=>U())),{KEY:o,read:M,report:z,watch:U}})();$.script(`Shared/quick-switch.js`,{src:`../Shared/quick-switch.js?v=20261103b`});var Ge=(function(){"use strict";let o=typeof ct<`u`&&ct||[{key:`command`,name:`Command`,consoles:[[`Command`,`Command Control`,`The captain's pocket console: damage, the DOTs and the view screen.`],[`ViewScreen`,`View Screen`,`The forward scope with both scanners.`],[`Communications`,`Communications`,`Hail ships and stations, and talk with them.`]]},{key:`engineering`,name:`Engineering`,consoles:[[`Reactor`,`Reactor Control`,`Run the fusion reactor: fuel, confinement, collectors and coolant.`],[`Battery`,`Battery Control`,`Watch the backup battery charge and supply the bus; recharge and bus power.`],[`PowerDistribution`,`Power Distribution`,`Switch and regulate every powered subsystem; the hull bus temperature and load.`],[`LifeSupport`,`Life Support Control`,`Oxygen, CO₂, the plant, cabin temperature and gravity.`],[`DotBay`,`DOT Bay Control`,`Send the technicians to repair damaged components.`],[`Docking`,`Docking Control`,`Moorings and clamps, the umbilical, fuel and station power.`],[`WarpField`,`Warp Field Control`,`Stretch the warp field round other ships and see what it costs.`]]},{key:`science`,name:`Science`,consoles:[[`Science`,`Science Console`,`The library, electronic warfare and probe telemetry.`],[`Transporter`,`Transporter Control`,`Beam people and cargo: scan, lock, dematerialize and materialize.`],[`CargoBay`,`Cargo Bay`,`The crates aboard and their manifests: compare, inspect, log discrepancies.`],[`TractorBeam`,`Tractor Beam Control`,`Lock a ship, pull, push or hold it.`]]},{key:`tactical`,name:`Tactical`,consoles:[[`TacticalOfficer`,`Tactical Officer Control`,`Track contacts, scan subsystems, fire weapons and point the view screen.`],[`Shields`,`Shield System Control`,`Four facings, extension and allocation, hits and recovery.`],[`TorpedoAssembly`,`Torpedo Assembly`,`Prepare warheads, probes and beacons.`],[`TorpedoLaunch`,`Torpedo Launch Control`,`Load, arm, aim and launch prepared torpedoes.`],[`PhaseCannon`,`Phase Cannon · EPW`,`Aim and fire travelling energy pulses.`],[`PhaserArray`,`Phaser Array · EBW`,`Beam targeting, charge and power.`]]},{key:`piloting`,name:`Piloting`,consoles:[[`Helm`,`Helm Control`,`Fly the ship from a full-screen scanner: impulse and warp, heading, docking.`],[`Navigation`,`Navigation Control`,`Set destinations from the system map and plot courses for other ships.`],[`Fighter`,`Fighter Control`,`Fly a single-seat fighter along its nose.`]]}],M=`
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
@media (max-width: 32rem) { .qs-overlay .qs-tabs { grid-template-columns: repeat(3, 1fr); } }`,z=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,w=null,J=o[0].key;function _(){let W=o.flatMap(g=>g.consoles.map(k=>k[0]));return at.pathname.split(`/`).find(g=>W.includes(g))||``}function V(W,g={},k=``){let R=Object.assign(m$1.createElement(W),g);return k&&(R.innerHTML=k),R}function ne(){let W=o.find(R=>R.key===J),g=_();w.querySelector(`h2`).textContent=W.name.toUpperCase(),w.querySelectorAll(`.qs-tabs button`).forEach(R=>R.setAttribute(`aria-selected`,String(R.dataset.division===J))),w.querySelector(`.qs-list`).replaceChildren(...W.consoles.map(([R,ee,oe])=>{let p=R===g?V(`div`,{className:`qs-here`},`<b>${ee} <em>YOU ARE HERE</em></b><span>${oe}</span>`):V(`a`,{href:`../${R}/index.html`},`<b>${ee}</b><span>${oe}</span>`);return p.setAttribute(`role`,`listitem`),p.dataset.console=R,R===g&&p.setAttribute(`aria-current`,`page`),p}))}function U(){w=V(`dialog`,{className:`modal qs-overlay`,id:`quickSwitch`}),w.setAttribute(`aria-labelledby`,`quickSwitchTitle`),w.innerHTML=`<div class="mhead"><h2 id="quickSwitchTitle"></h2><button type="button" class="icon-btn small" aria-label="Close">${z}</button></div><div class="seg qs-tabs" role="tablist" aria-label="Divisions">${o.map(W=>`<button type="button" role="tab" data-division="${W.key}">${W.name}</button>`).join(``)}</div><div class="menu-list qs-list" role="list"></div>`,w.querySelector(`.mhead button`).addEventListener(`click`,()=>w.close()),w.querySelectorAll(`.qs-tabs button`).forEach(W=>W.addEventListener(`click`,()=>{J=W.dataset.division,ne()})),w.addEventListener(`click`,W=>{W.target===w&&w.close()}),m$1.body.appendChild(w)}function O(W){J=W,ne(),m$1.getElementById(`menuDialog`)?.close(),w.open||w.showModal()}function H(){let W=m$1.getElementById(`menuMain`);if(!W||W.querySelector(`.qs-menu`))return;m$1.head.appendChild(V(`style`,{textContent:M}));let g=_(),k=V(`div`,{className:`qs-menu`});k.setAttribute(`role`,`group`),k.setAttribute(`aria-labelledby`,`quickSwitchHeading`),k.innerHTML=`<h3 id="quickSwitchHeading">QUICK SWITCH</h3><div class="qs-divisions"></div>`;for(let R of o){let ee=V(`button`,{type:`button`},`<b>${R.name}</b><span>${R.consoles.length} consoles</span>`);ee.dataset.division=R.key,ee.setAttribute(`aria-haspopup`,`dialog`),R.consoles.some(oe=>oe[0]===g)&&ee.classList.add(`qs-current`),ee.addEventListener(`click`,()=>O(R.key)),k.querySelector(`.qs-divisions`).appendChild(ee)}W.prepend(k),U()}return m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,H):H(),{divisions:o,open:O}})();$.script(`Shared/fullscreen.js`,{src:`../Shared/fullscreen.js?v=20261123`});var Ye=(function(){"use strict";let o=`fullscreenToggle`,M=`fullscreenNotice`,w={enter:[`Enter Fullscreen`,`Hide the browser's address bar and tabs`],exit:[`Exit Fullscreen`,`Show the browser bar again (Back also leaves)`],on:`Fullscreen. Android may show its system bars when you swipe from an edge; Back or the menu leaves.`,unsupported:`This browser can't show a web page fullscreen. The console works as it is.`,refused:`The browser didn't allow fullscreen. The console works as it is; try again from the menu.`},J=`
#${M} { position: fixed; z-index: 2147483001; left: 50%; bottom: 1rem; transform: translateX(-50%); max-width: min(32rem, calc(100vw - 2rem));
  padding: 0.7rem 1rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55)); border-radius: 0.6rem; background: var(--panel-solid, #06111f);
  color: var(--text, #e4f2ff); box-shadow: 0 0 0.8rem rgba(0, 0, 0, 0.5); font: 500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; pointer-events: none; }
#${M}[data-kind="error"] { border-color: var(--amber, #ffb648); }`,_=m$1.documentElement,V=!1,ne=0,U=()=>m$1.fullscreenElement||m$1.webkitFullscreenElement||null,O=()=>U()!==null,H=()=>(typeof _.requestFullscreen==`function`||typeof _.webkitRequestFullscreen==`function`)&&(m$1.fullscreenEnabled===!0||m$1.webkitFullscreenEnabled===!0),W=()=>_.requestFullscreen?_.requestFullscreen({navigationUI:`hide`}):_.webkitRequestFullscreen(),g=()=>m$1.exitFullscreen?m$1.exitFullscreen():m$1.webkitExitFullscreen?.(),k=(D,X)=>{D&&typeof D.catch==`function`&&D.catch(X)};function R(D,X={},v=``){let F=Object.assign(m$1.createElement(D),X);return v&&(F.innerHTML=v),F}function ee(D,X=`info`){let v=m$1.getElementById(M);v||(v=R(`div`,{id:M}),m$1.body.appendChild(v)),v.setAttribute(`role`,X===`error`?`alert`:`status`),v.dataset.kind=X,v.textContent=D,v.hidden=!1,st(ne),ne=We(()=>{v.hidden=!0},7e3)}function oe(){V&&(V=!1,ee(w.refused,`error`))}function p(){let D=m$1.getElementById(`menuDialog`);D?.open&&D.close()}function ge(){if(p(),!H()){ee(w.unsupported,`error`);return}V=!0;try{k(W(),oe)}catch{oe()}}function be(){p();try{k(g(),()=>{})}catch{}}function t(){let D=m$1.getElementById(o);if(!D)return;let[X,v]=O()?w.exit:w.enter;D.querySelector(`b`).textContent=X,D.querySelector(`span`).textContent=v}function N(){O()&&V&&ee(w.on),V=!1,t()}function Y(){let D=m$1.getElementById(`menuMain`);if(!D||m$1.getElementById(o))return;m$1.head.appendChild(R(`style`,{textContent:J}));let X=R(`button`,{type:`button`,id:o},`<b></b><span></span>`);X.addEventListener(`click`,()=>O()?be():ge());let v=D.querySelector(`:scope > .qs-menu`);v?v.after(X):D.prepend(X),t(),m$1.addEventListener(`fullscreenchange`,N),m$1.addEventListener(`webkitfullscreenchange`,N),m$1.addEventListener(`fullscreenerror`,oe),m$1.addEventListener(`webkitfullscreenerror`,oe)}return typeof mt<`u`&&mt.installed||(m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,Y):Y()),{isFullscreen:O,supported:H}})();$.script(`Shared/app-shell.js`,{src:`../Shared/app-shell.js?v=20261121`});var Xe=(function(){"use strict";let o=`mps-app-mode`,M=`mpsBackToStations`,w=new URL(`../`,at.href),J=new URL(`app/`,w).href,_=new Set([w.href,new URL(`index.html`,w).href]),V=t=>typeof matchMedia==`function`&&matchMedia(`(display-mode: ${t})`).matches;function ne(){return V(`standalone`)||navigator.standalone===!0?!0:V(`fullscreen`)&&!m$1.fullscreenElement&&!!navigator.serviceWorker?.controller}function U(){try{return it.getItem(o)===`1`}catch{return!1}}function O(){try{it.setItem(o,`1`)}catch{}}let H=t=>t.startsWith(w.href);function W(t){if(!t.href||t.id===M)return!1;let N=t.href.split(`#`)[0];return _.has(N)?(t.href=J,t.removeAttribute(`target`),!0):t.target===`_blank`&&H(t.href)?(t.removeAttribute(`target`),!0):!1}let g=`
#${M} { position: fixed; z-index: 2147483000; display: inline-flex; align-items: center; gap: 0.35rem;
  min-width: 44px; min-height: 44px; padding: 0 0.85rem 0 0.6rem; border: 1px solid var(--edge, rgba(70, 160, 240, 0.55));
  border-radius: 999px; background: var(--panel-solid, #06111f); color: var(--text, #e4f2ff); box-shadow: 0 0 0.6rem rgba(47, 184, 255, 0.25);
  font: 600 12px/1 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
#${M}:hover, #${M}:focus-visible { border-color: var(--cyan, #4fd6ff); outline: none; }
#${M} svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }`;function k(){let t=m$1.createElement(`a`);return t.id=M,t.href=J,t.setAttribute(`aria-label`,`Back to stations`),t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Stations</span>`,t}function R(t){if(t.matches(`a, button, input, select, textarea, img, svg, canvas, video, [role="button"], [role="tab"]`)||[...t.childNodes].some(G=>G.nodeType===Node.TEXT_NODE&&G.textContent.trim()))return!0;let N=getComputedStyle(t);return(G=>G&&G!==`transparent`&&!/rgba\([^)]*,\s*0\)$/.test(G))(N.backgroundColor)||N.backgroundImage!==`none`||parseFloat(N.borderTopWidth)>0||parseFloat(N.borderLeftWidth)>0}function ee(t,N,Y){if(t.left<0||t.top<0||t.right>innerWidth||t.bottom>innerHeight)return!0;let G=[t.left+2,(t.left+t.right)/2,t.right-2],D=[t.top+2,(t.top+t.bottom)/2,t.bottom-2];for(let X of G)for(let v of D)for(let F of m$1.elementsFromPoint(X,v)){if(F===N||N.contains(F)||Y&&F.contains(Y))continue;if(F===m$1.documentElement||F===m$1.body)break;let n=F.getBoundingClientRect();if(!(n.width>=innerWidth*.6||n.height>=innerHeight*.6)&&R(F))return!0}return!1}function oe(t){let N=[t,...t.querySelectorAll(`*`)].filter(v=>v!==t||v.childElementCount===0).filter(v=>v.matches(`img, svg, canvas`)||[...v.childNodes].some(F=>F.nodeType===Node.TEXT_NODE&&F.textContent.trim())).map(v=>v.getBoundingClientRect()).filter(v=>v.width&&v.height);if(!N.length)return t.getBoundingClientRect();let Y=Math.min(...N.map(v=>v.left)),G=Math.max(...N.map(v=>v.right)),D=Math.min(...N.map(v=>v.top)),X=Math.max(...N.map(v=>v.bottom));return{left:Y,right:G,top:D,bottom:X,width:G-Y,height:X-D}}function p(t){let N=t.offsetWidth,Y=t.offsetHeight,G=m$1.querySelector(`.brand`),D=[];if(G){let v=oe(G),F=Math.max(8,v.top+(v.height-Y)/2);D.push({left:v.right+8,top:F},{left:v.left-8-N,top:F})}D.push({left:8,top:innerHeight-Y-8},{left:8,top:8});for(let v of D){let F={left:v.left,top:v.top,right:v.left+N,bottom:v.top+Y};if(t.style.left=`${v.left}px`,t.style.top=`${v.top}px`,!ee(F,t,G))return v}let X=D[D.length-2];return t.style.left=`${X.left}px`,t.style.top=`${X.top}px`,X}function ge(){O(),m$1.querySelectorAll(`a[href]`).forEach(W),m$1.addEventListener(`click`,Y=>{let G=Y.target instanceof Element?Y.target.closest(`a[href]`):null;G&&W(G)},!0);let t=m$1.createElement(`style`);t.textContent=g,m$1.head.appendChild(t);let N=k();m$1.body.appendChild(N),p(N),De(`load`,()=>p(N)),We(()=>p(N),600),De(`resize`,()=>p(N)),De(`orientationchange`,()=>We(()=>p(N),200))}let be=ne()||U();return be&&(m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,ge):ge()),{active:be,picker:J}})();$.script(`Shared/demo-combat.js`,{src:`../Shared/demo-combat.js?v=20261109`});var Te=(function(){"use strict";let o={"confinement-locked":`Confinement locked below 50 % — retune the plasma within the new limit`,"collectors-locked":`Collectors locked below 30°`,"coolant-locked":`Coolant pressure locked below 50 %`,"injectors-locked":`Fuel injectors locked in place`,"max-warp-halved":`Maximum warp halved`,"coil-charge-slowed":`Coil charge takes six times as long`,"max-speed-halved":`Maximum impulse halved`,"quadrant-disabled":`One shield quadrant disabled`,"seo-halved":`Shield SEO halved`,"cannot-recharge":`Battery cannot recharge`,"cannot-supply":`Battery cannot supply power`,"no-auto-target":`Auto target unavailable`,"targeting-computer-offline":`Targeting computer offline — no guidance reticle`,"range-halved":`Range halved`,"dot-count-halved":`Half the DOT units out of action`,"buffer-halved":`Pattern buffer halved`,"no-rf":`No RF communications`,"no-subspace":`No subspace communications`,"subspace-range-halved":`Subspace range halved`,"course-lock-slowed":`Course lock takes four times as long`},M=[{key:`reactor`,name:`Reactor`,effects:[`confinement-locked`,`collectors-locked`,`coolant-locked`,`injectors-locked`]},{key:`battery`,name:`Support battery`,effects:[`cannot-recharge`,`cannot-supply`]},{key:`impulse`,name:`Impulse drive`,effects:[`max-speed-halved`]},{key:`warp`,name:`Warp drive`,effects:[`max-warp-halved`,`coil-charge-slowed`]},{key:`navigation`,name:`Navigation computer`,effects:[`course-lock-slowed`]},{key:`shields`,name:`Shield generator`,effects:[`quadrant-disabled`,`seo-halved`]},{key:`srs`,name:`Short-range sensors`,effects:[`range-halved`]},{key:`lrs`,name:`Long-range sensors`,effects:[`range-halved`]},{key:`targeting`,name:`Targeting sensors`,effects:[`no-auto-target`,`targeting-computer-offline`]},{key:`EPW1`,name:`Phase cannon EPW1`,effects:[`range-halved`]},{key:`EPW2`,name:`Phase cannon EPW2`,effects:[`range-halved`]},{key:`EPW3`,name:`Phase cannon EPW3 (aft)`,effects:[`range-halved`]},{key:`EBW1`,name:`Phaser array EBW1`,effects:[`range-halved`]},{key:`TPD1`,name:`Torpedo launcher TPD1 (forward)`,effects:[`range-halved`]},{key:`TPD2`,name:`Torpedo launcher TPD2 (aft)`,effects:[`range-halved`]},{key:`transporter`,name:`Transporter`,effects:[`buffer-halved`,`range-halved`]},{key:`tractor`,name:`Tractor beam`,effects:[`range-halved`]},{key:`comms`,name:`Communications array`,effects:[`no-rf`,`no-subspace`,`subspace-range-halved`]},{key:`repair`,name:`Repair bay`,effects:[`dot-count-halved`]}],z=1e4,w=`shipsim.demo.combat`,J={"Earth Orbital Station":!0,"Cislunar Relay Station":!0},_=()=>({critical:{},places:Object.fromEntries(Object.entries(J).filter(([,s])=>s).map(([s])=>[s,{raised:!0,strength:z}]))}),V=[],ne=M.map(s=>s.key),U=O();function O(){try{let s=JSON.parse(Oe.getItem(w)||`null`);if(s&&typeof s==`object`)return{critical:s.critical||{},places:s.places||{}}}catch{}return _()}function H(){try{Oe.setItem(w,JSON.stringify(U))}catch{}W()}function W(){for(let s of V)try{s(U)}catch(r){console.error(r)}P()}$e.addEventListener(`storage`,s=>{s.key===w&&(U=O(),W())});let g=s=>o[s]??s,k=s=>M.find(r=>r.key===s),R=s=>(U.critical[s]||[]).filter(r=>k(s)?.effects.includes(r)),ee=(s,r)=>R(s).includes(r),oe=s=>{let r=R(s);return r.length?`CRITICAL: ${r.map(g).join(`; `)}`:``},p=s=>s.filter(r=>R(r).length).map(r=>`CRITICAL \xB7 ${k(r).name}: ${R(r).map(g).join(`; `)}`);function ge(s,r){let h=(r||[]).filter(T=>k(s)?.effects.includes(T));h.length?U.critical[s]=h:delete U.critical[s],H()}function be(s,r){let h=R(s);ge(s,h.includes(r)?h.filter(T=>T!==r):[...h,r])}function t(){U.critical={},H()}function N(s,r=3){let h=U.places[s];return!h||!h.raised&&h.strength>=z?null:{name:s,raised:!!h.raised,strength:h.strength,maxStrength:z,radiusKm:r}}let Y=s=>{let r=`${Math.round(s.maxStrength>0?s.strength/s.maxStrength*100:0)}%`;return s.raised&&s.strength>0?`SHIELD UP ${r}`:s.raised?`SHIELD DRAINED`:`SHIELD DOWN ${r}`},G=s=>{let r=N(s);return!!r&&r.raised&&r.strength>0};function D(s,r,h=z){U.places[s]={raised:!!r,strength:Math.max(0,Math.min(z,h))},H()}function X(s,r=!1){s in J||(J[s]=!!r,r&&!(s in U.places)?(U.places[s]={raised:!0,strength:z},H()):P())}function v(){U=_(),H()}function F(s){return V.push(s),()=>V.splice(V.indexOf(s),1)}function n(s){ne=s.filter(k),P()}let a=`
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
.dc-overlay .dc-note { margin: 0 0 0.6rem; font-size: 0.78rem; color: var(--muted, #8aa); }`,l$3=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>`,f=null,y=``;function u(s,r={},h=``){let T=Object.assign(m$1.createElement(s),r);return h&&(T.innerHTML=h),T}function x(s){let r=u(`div`,{className:`dc-comp`+(R(s.key).length?` dc-hit`:``)});r.dataset.component=s.key,r.appendChild(u(`b`,{textContent:s.name.toUpperCase()}));let h=u(`div`,{className:`dc-effects`});for(let T of s.effects){let Z=u(`button`,{type:`button`,textContent:g(T)});Z.dataset.effect=T,Z.setAttribute(`aria-pressed`,String(ee(s.key,T))),Z.addEventListener(`click`,()=>be(s.key,T)),h.appendChild(Z)}return r.appendChild(h),r}function A(s){let r=U.places[s]||{raised:!1,strength:z},h=u(`div`,{className:`dc-comp`});h.dataset.place=s,h.appendChild(u(`b`,{textContent:`${s.toUpperCase()} \xB7 ${Y(m(l({},r),{maxStrength:z}))}`}));let T=u(`div`,{className:`dc-effects`});for(let[Z,b,B]of[[`Raise`,!0,z],[`Drain`,!0,0],[`Lower`,!1,z]]){let re=u(`button`,{type:`button`,textContent:Z});re.dataset.shield=Z.toLowerCase(),re.setAttribute(`aria-pressed`,String(!!r.raised===b&&r.strength===B)),re.addEventListener(`click`,()=>D(s,b,B)),T.appendChild(re)}return h.appendChild(T),h}function P(){if(!f)return;let s=JSON.stringify([U,ne,Object.keys(J)]);if(s===y)return;y=s;let r=f.querySelector(`.dc-list`),h=M.filter(b=>ne.includes(b.key)),T=M.filter(b=>!ne.includes(b.key)),Z=[...new Set([...Object.keys(J),...Object.keys(U.places)])];r.replaceChildren(...h.map(x),...T.length?[u(`h3`,{textContent:h.length?`OTHER COMPONENTS`:`COMPONENTS`}),...T.map(x)]:[],u(`h3`,{textContent:`STATION AND SETTLEMENT SHIELDS`}),...Z.map(A))}function I(){P(),m$1.getElementById(`menuDialog`)?.close(),f.open||f.showModal()}function d(){let s=m$1.getElementById(`menuMain`);if(!s||s.querySelector(`#openCritical`))return;m$1.head.appendChild(u(`style`,{textContent:a})),f=u(`dialog`,{className:`modal dc-overlay`,id:`criticalDialog`}),f.setAttribute(`aria-labelledby`,`criticalTitle`),f.innerHTML=`<div class="mhead"><h2 id="criticalTitle">CRITICAL DAMAGE</h2><button type="button" class="icon-btn small" aria-label="Close">${l$3}</button></div><p class="dc-note">Demo stand-in for hits the simulator would deal: a component keeps its critical damage until it is fully repaired. Shared by every console in this browser.</p><div class="dc-actions"><button type="button" id="criticalClear">Repair all critical damage</button><button type="button" id="criticalReset">Reset shields</button></div><div class="dc-list"></div>`,f.querySelector(`.mhead button`).addEventListener(`click`,()=>f.close()),f.querySelector(`#criticalClear`).addEventListener(`click`,t),f.querySelector(`#criticalReset`).addEventListener(`click`,()=>{U.places=_().places,H()}),f.addEventListener(`click`,T=>{T.target===f&&f.close()}),m$1.body.appendChild(f);let r=u(`button`,{type:`button`,id:`openCritical`},`<b>Critical damage</b><span>Demo: give components critical damage; raise or drain station shields</span>`);r.setAttribute(`aria-haspopup`,`dialog`),r.addEventListener(`click`,I);let h=s.querySelector(`.qs-menu`);h?h.after(r):s.prepend(r)}m$1.readyState===`loading`?m$1.addEventListener(`DOMContentLoaded`,d):d();let L={EFFECTS:o,COMPONENTS:M,PLACE_MAX:z,text:g,component:k,critical:R,has:ee,banner:oe,lines:p,set:ge,toggle:be,clearCritical:t,placeShield:N,placeShieldText:Y,shielded:G,setPlaceShield:D,registerPlace:X,reset:v,onChange:F,page:n,open:I};return $e.DemoCombat=L,L})();return $e.DemoCombat!==void 0&&(Te=$e.DemoCombat),{ConsoleUI:[()=>Se,o=>{Se=o}],WarpFieldControl:[()=>Ve,o=>{Ve=o}],Habitability:[()=>Ke,o=>{Ke=o}],QuickSwitch:[()=>Ge,o=>{Ge=o}],FullscreenMenu:[()=>Ye,o=>{Ye=o}],AppShell:[()=>Xe,o=>{Xe=o}],DemoCombat:[()=>Te,o=>{Te=o}]}}export{cn as background,un as css,ln as folder,hn as markup,pn as rootAttributes,gn as run,fn as scripts,dn as slug,mn as webgl};