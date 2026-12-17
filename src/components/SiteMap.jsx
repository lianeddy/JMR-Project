import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Plus, Minus, CornersOut } from "@phosphor-icons/react";
import { AVAILABLE, BLOCK_LABELS, LOTS, VIEWBOX, lotLabel } from "../data/siteplan";
import { track } from "../lib/track";

const BASE = VIEWBOX;
const MAX_ZOOM = 5;
const DRAG_THRESHOLD = 6;

function clampVb(v) {
  const w = Math.min(BASE.w, Math.max(BASE.w / MAX_ZOOM, v.w));
  const h = (w * BASE.h) / BASE.w;
  return {
    x: Math.min(BASE.x + BASE.w - w, Math.max(BASE.x, v.x)),
    y: Math.min(BASE.y + BASE.h - h, Math.max(BASE.y, v.y)),
    w,
    h,
  };
}

/* Road centre lines (dashed) — straight roads between blocks. */
const ROAD_LINES = [
  [40, 385, 1050, 385], [40, 242, 395, 242], [415, 519, 1046, 519], [405, 240, 405, 690], [274, 400, 274, 690],
  [526, 240, 526, 370], [638, 215, 638, 370], [746, 198, 746, 370], [848, 100, 848, 370], [950, 186, 950, 370],
  [526, 528, 526, 690], [638, 528, 638, 690], [746, 528, 746, 690], [848, 528, 848, 690], [950, 528, 950, 690],
  [778, 400, 778, 510], [728, 400, 728, 510],
];

const Landmarks = memo(function Landmarks() {
  return (
    <g aria-hidden="true">
      <path d="M 404 -30 C 400 130 450 188 540 188 C 635 188 700 120 716 -30" className="sm-river" />
      <text className="sm-label sm-label--river" x="540" y="170">Kali</text>
      <path d="M 300 62 L 1060 -12" className="sm-sutet" />
      <text className="sm-label sm-label--small" x="640" y="20" transform="rotate(-5.6 640 20)">SUTET (Saluran Udara Tegangan Tinggi)</text>
      <line x1="40" y1="385" x2="1050" y2="385" className="sm-boulevard" />
      {ROAD_LINES.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="sm-roadline" />)}
      <rect x="312" y="150" width="83" height="85" rx="4" className="sm-hatch" />
      <rect x="333" y="185" width="40" height="14" rx="7" className="sm-tag" />
      <text className="sm-label" x="353" y="192">Fasos</text>
      <rect x="734" y="400" width="38" height="110" rx="4" className="sm-hatch" />
      <rect x="746" y="433" width="14" height="44" rx="7" className="sm-tag" />
      <text className="sm-label" x="753" y="455" transform="rotate(-90 753 455)">Fasum</text>
      <rect x="332" y="665" width="63" height="25" className="sm-hatch" />
      <rect x="415" y="665" width="52" height="25" className="sm-hatch" />
    </g>
  );
});

const Lot = memo(function Lot({ lot, available, selected, hovered }) {
  const name = lotLabel(lot);
  const cls = `lot ${available ? "lot--avail" : "lot--unavail"}${selected ? " is-selected" : ""}${hovered ? " is-hover" : ""}`;
  const label = (
    <text
      x={lot.cx}
      y={lot.cy}
      fontSize={lot.fs}
      transform={lot.rot ? `rotate(-90 ${lot.cx} ${lot.cy})` : undefined}
    >
      {lot.no}
    </text>
  );
  if (!available) {
    return (
      <g className={cls} role="img" aria-label={`${name}, tidak tersedia`}>
        <path d={lot.d} />
        {label}
      </g>
    );
  }
  return (
    <g
      className={cls}
      data-id={lot.id}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${name}, ${selected ? "dipilih" : "tersedia"}`}
    >
      <path d={lot.d} />
      {label}
    </g>
  );
});

const BlockLabels = memo(function BlockLabels() {
  return (
    <g aria-hidden="true">
      {BLOCK_LABELS.map(([name, x, y]) => {
        const w = 12 + name.length * 6.5;
        return (
          <g key={name} className="sm-block">
            <rect x={x - w / 2} y={y - 6.5} width={w} height="13" rx="6.5" />
            <text x={x} y={y}>{name}</text>
          </g>
        );
      })}
    </g>
  );
});

/**
 * Interactive siteplan: tap/click an available lot to toggle it. Pinch or the +/− buttons zoom,
 * drag pans; Ctrl/⌘ + wheel (and trackpad pinch) zooms on desktop.
 */
export default function SiteMap({ selected, onToggle, onHover, hover }) {
  const svgRef = useRef(null);
  const [vb, setVb] = useState(BASE);
  const vbRef = useRef(vb);
  vbRef.current = vb;
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const moved = useRef(false);

  const toSvg = useCallback((x, y) => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const p = new DOMPoint(x, y).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  }, []);

  const zoomBy = useCallback((f, cx, cy) => {
    setVb((v) => {
      const w = v.w / f;
      const h = v.h / f;
      const px = cx ?? v.x + v.w / 2;
      const py = cy ?? v.y + v.h / 2;
      return clampVb({ x: px - (px - v.x) * (w / v.w), y: py - (py - v.y) * (h / v.h), w, h });
    });
  }, []);

  // Ctrl/⌘ + wheel zoom (trackpad pinch sends ctrlKey). Plain wheel keeps scrolling the page.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const onWheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const p = toSvg(e.clientX, e.clientY);
      zoomBy(Math.exp(-e.deltaY * 0.01), p.x, p.y);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [toSvg, zoomBy]);

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      moved.current = false;
      gesture.current = { type: "pan", sx: e.clientX, sy: e.clientY, vb: vbRef.current, captured: false };
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      moved.current = true;
      gesture.current = {
        type: "pinch",
        d: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        vb: vbRef.current,
        mid: toSvg((a.x + b.x) / 2, (a.y + b.y) / 2),
      };
      try { svgRef.current.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    }
  };

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    const r = svgRef.current.getBoundingClientRect();
    if (g.type === "pan") {
      const dx = e.clientX - g.sx;
      const dy = e.clientY - g.sy;
      if (!g.captured) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
        g.captured = true;
        moved.current = true;
        try { svgRef.current.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
      const u = Math.max(g.vb.w / r.width, g.vb.h / r.height);
      setVb(clampVb({ ...g.vb, x: g.vb.x - dx * u, y: g.vb.y - dy * u }));
    } else if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const f = Math.hypot(a.x - b.x, a.y - b.y) / g.d;
      const w = g.vb.w / f;
      const h = g.vb.h / f;
      setVb(clampVb({ x: g.mid.x - (g.mid.x - g.vb.x) * (w / g.vb.w), y: g.mid.y - (g.mid.y - g.vb.y) * (h / g.vb.h), w, h }));
    }
  };

  const onPointerUp = (e) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 1) {
      const [p] = [...pointers.current.values()];
      gesture.current = { type: "pan", sx: p.x, sy: p.y, vb: vbRef.current, captured: true };
    } else if (pointers.current.size === 0) {
      if (gesture.current?.type === "pinch" || gesture.current?.captured) track("map_zoom", { w: Math.round(vbRef.current.w) });
      gesture.current = null;
    }
  };

  // One delegated handler for all lots (keeps lot elements memoised).
  const lotFromEvent = (e) => e.target.closest?.("[data-id]")?.getAttribute("data-id");
  const onClick = (e) => {
    if (moved.current) { moved.current = false; return; }
    const id = lotFromEvent(e);
    if (id) onToggle(id);
  };
  const onKeyDown = (e) => {
    const id = lotFromEvent(e);
    if (id && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onToggle(id); }
  };
  const onOver = (e) => {
    const id = lotFromEvent(e);
    if (id !== hover) onHover(id || null);
  };

  const zoomed = vb.w < BASE.w - 0.5;
  const maxed = vb.w <= BASE.w / MAX_ZOOM + 0.5;

  return (
    <div className="sitemap">
      <svg
        ref={svgRef}
        className={`sitemap__svg ${zoomed ? "is-zoomed" : ""}`}
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="xMidYMid meet"
        role="group"
        aria-label="Peta kavling Jatimulya Regency. Kavling kuning tersedia dan bisa dipilih. Gunakan tombol perbesar dan perkecil untuk zoom."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onMouseOver={onOver}
        onMouseLeave={() => onHover(null)}
        onFocus={onOver}
        onBlur={() => onHover(null)}
      >
        <defs>
          <pattern id="sm-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="7" height="7" className="sm-hatch__bg" />
            <line x1="0" y1="0" x2="0" y2="7" className="sm-hatch__line" />
          </pattern>
        </defs>
        <Landmarks />
        {LOTS.map((l) => (
          <Lot key={l.id} lot={l} available={AVAILABLE.has(l.id)} selected={selected.has(l.id)} hovered={hover === l.id} />
        ))}
        <BlockLabels />
      </svg>
      <div className="sitemap__controls">
        <button type="button" className="zoom-btn" onClick={() => zoomBy(1.5)} disabled={maxed} aria-label="Perbesar peta"><Plus size={18} weight="bold" /></button>
        <button type="button" className="zoom-btn" onClick={() => zoomBy(1 / 1.5)} disabled={!zoomed} aria-label="Perkecil peta"><Minus size={18} weight="bold" /></button>
        <button type="button" className="zoom-btn" onClick={() => setVb(BASE)} disabled={!zoomed} aria-label="Tampilkan seluruh peta"><CornersOut size={18} weight="bold" /></button>
      </div>
    </div>
  );
}
