"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, Sparkles } from "lucide-react";

interface ChapterItem {
  eyebrow: string;
  title: string;
  desc: string;
}

const RELIEF_CHAPTERS: ChapterItem[] = [
  {
    eyebrow: "Chapter I · Cloud Architecture",
    title: "ZERO-FRICTION DEPLOYMENT",
    desc: "Upload static HTML packages or ZIP bundles cleanly and publish isolated public links in seconds.",
  },
  {
    eyebrow: "Chapter II · Security Engineering",
    title: "20/20 HARDENED DEFENSE",
    desc: "Server-side role validation, PBKDF2 authentication, and rate-limited forms across every edge route.",
  },
  {
    eyebrow: "Chapter III · Browser Utilities",
    title: "PRACTICAL DIGITAL SUITE",
    desc: "Chronographs, unit converters, and instant tools engineered for effortless execution inside any browser.",
  },
  {
    eyebrow: "Chapter IV · MCP Protocol v2",
    title: "AI-NATIVE DISCOVERY API",
    desc: "Structured JSON-RPC 2.0 gateway connecting ecosystem tools directly with automated agent workflows.",
  },
];

/** Draw embossed white alabaster botanical & geometric paper relief artwork. */
function drawAlabasterRelief(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#F5F3EF";
  ctx.fillRect(0, 0, w, h);

  // Soft plaster grain wash
  const wash = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.72);
  wash.addColorStop(0, "#FFFFFF");
  wash.addColorStop(0.65, "#F2EFEA");
  wash.addColorStop(1, "#E5E0D8");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);

  // Sculpted cut-paper white leaf & star motifs with subtle plaster drop shadows
  const motifs = [
    { x: w * 0.14, y: h * 0.24, r: 120, petals: 9, rot: 0.2 },
    { x: w * 0.86, y: h * 0.22, r: 135, petals: 11, rot: 0.5 },
    { x: w * 0.2, y: h * 0.78, r: 145, petals: 10, rot: -0.3 },
    { x: w * 0.82, y: h * 0.76, r: 130, petals: 8, rot: 0.8 },
    { x: w * 0.5, y: h * 0.5, r: 190, petals: 12, rot: 0.1 },
  ];

  motifs.forEach((m) => {
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rot);
    ctx.shadowColor = "rgba(120, 112, 100, 0.22)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 8;

    for (let i = 0; i < m.petals; i++) {
      ctx.rotate((Math.PI * 2) / m.petals);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(m.r * 0.24, -m.r * 0.58, 0, -m.r);
      ctx.quadraticCurveTo(-m.r * 0.24, -m.r * 0.58, 0, 0);
      ctx.fillStyle = "#FAF9F7";
      ctx.fill();
      ctx.strokeStyle = "rgba(190, 182, 170, 0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  });
}

/** Paint jeweled Cartier gold, emerald, sapphire & crimson mosaic hidden underneath the white relief. */
function drawJeweledMosaic(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#121012");
  bg.addColorStop(0.5, "#1E1410");
  bg.addColorStop(1, "#0B1917");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Sunburst gilded architectural marquetry rays
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  for (let i = 0; i < 36; i++) {
    ctx.rotate((Math.PI * 2) / 36);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-28, -Math.max(w, h));
    ctx.lineTo(28, -Math.max(w, h));
    ctx.closePath();
    ctx.fillStyle =
      i % 3 === 0
        ? "rgba(200, 164, 100, 0.34)"
        : i % 3 === 1
        ? "rgba(193, 0, 22, 0.22)"
        : "rgba(21, 147, 111, 0.2)";
    ctx.fill();
  }
  ctx.restore();

  // Jeweled botanical medallions (Emerald, Crimson, Champagne Gold, Sapphire)
  const palette = ["#C8A464", "#E5C78E", "#15936F", "#C10016", "#235789"];
  const clusters = [
    { x: w * 0.14, y: h * 0.24, r: 120, petals: 9, rot: 0.2 },
    { x: w * 0.86, y: h * 0.22, r: 135, petals: 11, rot: 0.5 },
    { x: w * 0.2, y: h * 0.78, r: 145, petals: 10, rot: -0.3 },
    { x: w * 0.82, y: h * 0.76, r: 130, petals: 8, rot: 0.8 },
    { x: w * 0.5, y: h * 0.5, r: 190, petals: 12, rot: 0.1 },
  ];

  clusters.forEach((m, cIdx) => {
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rot);
    for (let i = 0; i < m.petals; i++) {
      ctx.rotate((Math.PI * 2) / m.petals);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(m.r * 0.24, -m.r * 0.58, 0, -m.r);
      ctx.quadraticCurveTo(-m.r * 0.24, -m.r * 0.58, 0, 0);
      ctx.fillStyle = palette[(cIdx + i) % palette.length];
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.strokeStyle = "#F7E6BC";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  });
  ctx.globalAlpha = 1;
}

export function BasReliefRevealCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);
  const mosaicCanvasRef = useRef<HTMLCanvasElement>(null);
  const reliefCanvasRef = useRef<HTMLCanvasElement>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [revealSlider, setRevealSlider] = useState(28);
  const [brushHintVisible, setBrushHintVisible] = useState(true);

  const initCanvases = useCallback((initialPct: number) => {
    const host = hostRef.current;
    const mosaicCanvas = mosaicCanvasRef.current;
    const reliefCanvas = reliefCanvasRef.current;
    if (!host || !mosaicCanvas || !reliefCanvas) return;

    const w = host.clientWidth || 1200;
    const h = host.clientHeight || 620;
    mosaicCanvas.width = w;
    mosaicCanvas.height = h;
    reliefCanvas.width = w;
    reliefCanvas.height = h;

    const mCtx = mosaicCanvas.getContext("2d");
    const rCtx = reliefCanvas.getContext("2d");
    if (!mCtx || !rCtx) return;

    drawJeweledMosaic(mCtx, w, h);
    drawAlabasterRelief(rCtx, w, h);

    // Seed an organic initial watercolor bloom proportional to initialPct
    if (initialPct > 0) {
      rCtx.save();
      rCtx.globalCompositeOperation = "destination-out";
      const radius = (initialPct / 100) * Math.max(w, h) * 0.52;
      const g = rCtx.createRadialGradient(w * 0.22, h * 0.34, radius * 0.15, w * 0.22, h * 0.34, radius);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.65, "rgba(0,0,0,0.8)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(w * 0.22, h * 0.34, radius, 0, Math.PI * 2);
      rCtx.fill();
      rCtx.restore();
    }
  }, []);

  useEffect(() => {
    initCanvases(28);
    const onResize = () => initCanvases(revealSlider);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initCanvases]);

  // Smooth auto-rotating chapters
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setActiveChapter((prev) => (prev + 1) % RELIEF_CHAPTERS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const bloomAtPoint = (clientX: number, clientY: number) => {
    const reliefCanvas = reliefCanvasRef.current;
    if (!reliefCanvas) return;
    const rect = reliefCanvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * reliefCanvas.width;
    const y = ((clientY - rect.top) / rect.height) * reliefCanvas.height;
    const rCtx = reliefCanvas.getContext("2d");
    if (!rCtx) return;

    setBrushHintVisible(false);

    // Paint multi-lobe watercolor eraser mask into the white relief layer
    rCtx.save();
    rCtx.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 3; i++) {
      const ox = x + (Math.random() - 0.5) * 44;
      const oy = y + (Math.random() - 0.5) * 44;
      const rad = 52 + Math.random() * 48;
      const grad = rCtx.createRadialGradient(ox, oy, rad * 0.18, ox, oy, rad);
      grad.addColorStop(0, "rgba(0,0,0,0.42)");
      grad.addColorStop(0.65, "rgba(0,0,0,0.18)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      rCtx.fillStyle = grad;
      rCtx.beginPath();
      rCtx.arc(ox, oy, rad, 0, Math.PI * 2);
      rCtx.fill();
    }
    rCtx.restore();
  };

  const handleSliderChange = (pct: number) => {
    setRevealSlider(pct);
    setBrushHintVisible(false);
    initCanvases(pct);
  };

  const currentChapter = RELIEF_CHAPTERS[activeChapter];

  return (
    <section
      id="bas-relief"
      className="relative overflow-hidden bg-[#F5F3EF] border-b border-[#E5DFD7] py-16 sm:py-24"
    >
      <div
        ref={hostRef}
        onMouseMove={(e) => bloomAtPoint(e.clientX, e.clientY)}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (touch) bloomAtPoint(touch.clientX, touch.clientY);
        }}
        className="relative mx-auto max-w-6xl min-h-[540px] sm:min-h-[600px] border border-[#E5DFD7] shadow-[0_24px_60px_-20px_rgba(29,28,28,0.12)] overflow-hidden flex flex-col justify-between p-6 sm:p-12 cursor-crosshair"
      >
        {/* Bottom Jeweled Gold/Emerald/Crimson Artwork Layer */}
        <canvas
          ref={mosaicCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        />

        {/* Top Alabaster Embossed Cut-Paper Relief Layer (dissolved on brush hover/slider) */}
        <canvas
          ref={reliefCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-[1] pointer-events-none"
        />

        {/* Top Bar Inside Relief Frame */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/92 border border-[#E5DFD7] text-[10px] font-bold uppercase tracking-[0.26em] text-[#1D1C1C]">
            <Sparkles className="w-3.5 h-3.5 text-[#C10016]" />
            <span>
              {brushHintVisible
                ? "Brush Cursor Across Relief to Reveal"
                : "Atelier Relief Interactive"}
            </span>
          </span>

          <button
            type="button"
            onClick={() => handleSliderChange(24)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/92 hover:bg-[#1D1C1C] hover:text-white border border-[#E5DFD7] text-[10px] font-bold uppercase tracking-[0.2em] text-[#1D1C1C] transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Relief</span>
          </button>
        </div>

        {/* Center Cartier White Paper Placard Card (matching fable hero overlay) */}
        <div className="relative z-10 my-8 mx-auto max-w-2xl w-full bg-white/96 border border-[#E5DFD7] px-7 sm:px-12 py-9 sm:py-11 text-center shadow-[0_20px_50px_-15px_rgba(29,28,28,0.14)] space-y-5">
          <div className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#C10016]">
            {currentChapter.eyebrow}
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-[0.16em] text-[#1D1C1C] leading-tight">
            {currentChapter.title}
          </h2>

          <p className="font-editorial-serif italic text-base sm:text-lg text-[#595959] leading-relaxed">
            {currentChapter.desc}
          </p>

          {/* Chapter Dots */}
          <div className="flex items-center justify-center gap-2.5 pt-1">
            {RELIEF_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.eyebrow}
                type="button"
                onClick={() => setActiveChapter(idx)}
                aria-label={`Select ${ch.eyebrow}`}
                className={`h-[2px] transition-all duration-300 cursor-pointer ${
                  idx === activeChapter
                    ? "w-8 bg-[#C10016]"
                    : "w-4 bg-[#D5CEC5] hover:bg-[#C8A464]"
                }`}
              />
            ))}
          </div>

          {/* Drag-to-Reveal Range Slider */}
          <div className="pt-3 border-t border-[#E5DFD7] max-w-sm mx-auto space-y-2">
            <input
              type="range"
              min={0}
              max={100}
              value={revealSlider}
              onChange={(e) => handleSliderChange(Number(e.target.value))}
              aria-label="Reveal digital mosaic depth"
              className="w-full h-[2px] appearance-none bg-[#E5DFD7] accent-[#C10016] cursor-ew-resize"
            />
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.24em] text-[#595959]">
              <span>Drag to Uncover Mosaic</span>
              <span className="text-[#C10016]">{revealSlider}%</span>
            </div>
          </div>
        </div>

        {/* Bottom Narrative Strip & Action */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 bg-white/92 border border-[#E5DFD7] px-5 py-3.5">
          <span className="font-editorial-serif italic text-sm text-[#595959]">
            Connected 4-Stage Hosting Pipeline &mdash; From Upload to Global Edge URL
          </span>
          <Link
            href="/dashboard"
            className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1D1C1C] border-b border-[#1D1C1C] hover:text-[#C10016] hover:border-[#C10016] pb-0.5 transition"
          >
            Open Hosting Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
