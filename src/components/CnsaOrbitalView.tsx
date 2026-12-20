import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface CnsaOrbitalViewProps {
  onBack: () => void;
}

// Geometry constants for the 1200x720 1980s NASA retro vector plot
const EARTH_X = 310;
const EARTH_Y = 395;
const EARTH_R = 76;
const LEO_R = 124;

const MOON_X = 955;
const MOON_Y = 250;
const MOON_R = 26;

// Cubic Bezier control points for Cislunar Injection transfer arc
const TLI_P0 = { x: 400, y: 478 };
const TLI_P1 = { x: 595, y: 585 };
const TLI_P2 = { x: 825, y: 435 };
const TLI_P3 = { x: 928, y: 274 };

function cubicBezierPoint(t: number) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  const x =
    uuu * TLI_P0.x +
    3 * uu * t * TLI_P1.x +
    3 * u * tt * TLI_P2.x +
    ttt * TLI_P3.x;
  const y =
    uuu * TLI_P0.y +
    3 * uu * t * TLI_P1.y +
    3 * u * tt * TLI_P2.y +
    ttt * TLI_P3.y;

  return { x, y };
}

export const CnsaOrbitalView: React.FC<CnsaOrbitalViewProps> = ({ onBack }) => {
  // Initial canonical positions (used immediately and whenever prefers-reduced-motion is active)
  const [leoAngle, setLeoAngle] = useState<number>(-0.78);
  const [tliProgress, setTliProgress] = useState<number>(0.54);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const startMs = performance.now();
    const LEO_PERIOD_MS = 34000;
    const TLI_PERIOD_MS = 48000;
    const INITIAL_LEO_ANGLE = -0.78;
    const INITIAL_TLI_OFFSET = 0.54;

    const step = (now: number) => {
      const elapsed = now - startMs;
      // Counterclockwise orbit on LEO
      const nextAngle =
        INITIAL_LEO_ANGLE - ((elapsed % LEO_PERIOD_MS) / LEO_PERIOD_MS) * Math.PI * 2;
      // Slow outbound glide along Cislunar Injection arc (0.07 -> 0.94)
      const cycle = ((elapsed / TLI_PERIOD_MS) + INITIAL_TLI_OFFSET) % 1;
      const nextT = 0.07 + cycle * 0.87;

      setLeoAngle(nextAngle);
      setTliProgress(nextT);
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Thiên Cung (LEO) coordinates & radial callout anchor
  const tiangongX = EARTH_X + Math.cos(leoAngle) * LEO_R;
  const tiangongY = EARTH_Y + Math.sin(leoAngle) * LEO_R;
  const tgDirX = Math.cos(leoAngle);
  const tgDirY = Math.sin(leoAngle);
  const tgElbowX = tiangongX + tgDirX * 34;
  const tgElbowY = tiangongY + tgDirY * 34;
  const tgAlignRight = tgDirX < 0;
  const tgLabelEndX = tgElbowX + (tgAlignRight ? -24 : 24);

  // Hằng Nga (Cislunar Injection) coordinates & upper-left callout anchor
  const changePos = cubicBezierPoint(tliProgress);
  const changEAlpha =
    tliProgress < 0.13
      ? Math.max(0.25, (tliProgress - 0.07) / 0.06)
      : tliProgress > 0.88
      ? Math.max(0.25, (0.94 - tliProgress) / 0.06)
      : 1;
  const ceElbowX = changePos.x - 24;
  const ceElbowY = changePos.y - 34;
  const ceLabelEndX = ceElbowX - 24;

  // Direction chevrons placed along the Cislunar Injection curve
  const chevronSamples = [0.22, 0.45, 0.72].map((t) => {
    const p = cubicBezierPoint(t);
    const pAhead = cubicBezierPoint(Math.min(1, t + 0.015));
    const deg = (Math.atan2(pAhead.y - p.y, pAhead.x - p.x) * 180) / Math.PI;
    return { x: p.x, y: p.y, deg };
  });

  return (
    <div
      role="region"
      aria-label="Sơ đồ quỹ đạo Trái Đất - Mặt Trăng CNSA"
      className="fixed inset-0 z-50 bg-[#030A06] text-[#4ADE80] overflow-hidden select-none flex flex-col"
    >
      {/* Subtle 1980s CRT Phosphor Scanlines & Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(74, 222, 128, 0.08) 0px, rgba(74, 222, 128, 0.08) 1px, transparent 1px, transparent 4px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(16, 85, 46, 0.14) 0%, rgba(3, 10, 6, 0.4) 68%, rgba(1, 5, 3, 0.88) 100%)',
        }}
      />

      {/* Minimal Top Corners: CNSA Logo & Name (Top-Left) + Quiet Return Button (Top-Right) */}
      <div className="relative z-10 flex items-start justify-between gap-4 px-5 sm:px-8 pt-5 sm:pt-7">
        {/* Top-Left: Retro 1980s Vector CNSA Emblem + Name */}
        <div className="flex items-center gap-3.5">
          <svg
            viewBox="0 0 64 64"
            className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 drop-shadow-[0_0_8px_rgba(74,222,128,0.45)]"
            aria-hidden="true"
          >
            {/* Outer Retro Calibration Frame Circle */}
            <circle
              cx="32"
              cy="32"
              r="29"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            {/* Iconic Slanted Orbital Ellipse Ring */}
            <ellipse
              cx="32"
              cy="34"
              rx="23"
              ry="9.5"
              transform="rotate(-24 32 34)"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.7"
            />
            {/* Inner Secondary Orbital Arc */}
            <ellipse
              cx="32"
              cy="34"
              rx="15"
              ry="5.5"
              transform="rotate(-24 32 34)"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="0.9"
              strokeDasharray="3 2.5"
              strokeOpacity="0.7"
            />
            {/* CNSA Stylized Ascending Space Delta / Arrow */}
            <path
              d="M32 10 L44 47 L32 38 L20 47 Z"
              fill="rgba(74, 222, 128, 0.14)"
              stroke="#86EFAC"
              strokeWidth="1.8"
              strokeLinejoin="miter"
            />
            {/* Central Spine Axis */}
            <line
              x1="32"
              y1="10"
              x2="32"
              y2="38"
              stroke="#4ADE80"
              strokeWidth="1.1"
            />
            {/* Orbital Node Dot */}
            <circle cx="49" cy="24" r="2.2" fill="#86EFAC" />
          </svg>

          <div className="leading-tight">
            <p className="font-mono text-lg sm:text-xl font-bold tracking-[0.26em] text-[#86EFAC] drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">
              CNSA
            </p>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.14em] text-[#4ADE80]/80 mt-0.5">
              CHINA NATIONAL SPACE ADMINISTRATION
            </p>
          </div>
        </div>

        {/* Top-Right: Minimalist Return Button */}
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại hệ thống hồ sơ"
          className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#4ADE80]/45 bg-[#04140B]/80 hover:border-[#86EFAC] hover:bg-[#0A2917] hover:text-[#BBF7D0] font-mono text-xs tracking-[0.12em] text-[#4ADE80] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#86EFAC]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>QUAY LẠI</span>
        </button>
      </div>

      {/* Center Stage: Pure 1980s NASA Retro CRT Vector Earth–Moon Orbital Graphic */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-3 sm:px-6 pb-6">
        <svg
          viewBox="0 0 1200 720"
          className="w-full h-full max-w-[1380px] max-h-[calc(100vh-110px)]"
          role="img"
          aria-label="Quỹ đạo Trái Đất và Mặt Trăng kiểu vector NASA 1980 với vật thể Thiên Cung trên quỹ đạo LEO và Hằng Nga trên đường bay Cislunar Injection"
        >
          <defs>
            {/* CRT Phosphor Vector Glow Filter */}
            <filter id="crt-glow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="crt-dot-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="earth-clip">
              <circle cx={EARTH_X} cy={EARTH_Y} r={EARTH_R} />
            </clipPath>
            <clipPath id="moon-clip">
              <circle cx={MOON_X} cy={MOON_Y} r={MOON_R} />
            </clipPath>
          </defs>

          {/* Subtle 1980s Vector Plotter Graticule Grid */}
          <g stroke="#14532D" strokeWidth="0.7" strokeOpacity="0.45">
            {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
              <line key={`vx-${x}`} x1={x} y1="40" x2={x} y2="680" />
            ))}
            {[120, 240, 360, 480, 600].map((y) => (
              <line key={`hy-${y}`} x1="60" y1={y} x2="1140" y2={y} />
            ))}
          </g>

          {/* Outer Vector Scope Hairline Corner Brackets */}
          <g stroke="#22C55E" strokeWidth="1.1" strokeOpacity="0.45" fill="none">
            <path d="M60 72 L60 40 L92 40" />
            <path d="M1108 40 L1140 40 L1140 72" />
            <path d="M60 648 L60 680 L92 680" />
            <path d="M1108 680 L1140 680 L1140 648" />
          </g>

          {/* Faint Earth-Moon Reference Axis Line */}
          <line
            x1={EARTH_X}
            y1={EARTH_Y}
            x2={MOON_X}
            y2={MOON_Y}
            stroke="#166534"
            strokeWidth="0.9"
            strokeDasharray="4 6"
            strokeOpacity="0.65"
          />

          {/* Lunar Orbital Path Arc (Centered Around Earth) */}
          <path
            d="M 885 75 A 662 662 0 0 1 998 545"
            fill="none"
            stroke="#22C55E"
            strokeWidth="1"
            strokeDasharray="6 6"
            strokeOpacity="0.42"
          />

          {/* Subtle Lunar Capture / Free-Return Loop Behind the Moon */}
          <path
            d="M 928 274 C 958 292, 998 286, 1002 252 C 1006 218, 966 196, 932 216"
            fill="none"
            stroke="#22C55E"
            strokeWidth="1"
            strokeDasharray="3 5"
            strokeOpacity="0.45"
          />

          {/* CISLUNAR INJECTION TRANSFER TRAJECTORY */}
          <g filter="url(#crt-glow)">
            <path
              d={`M ${TLI_P0.x} ${TLI_P0.y} C ${TLI_P1.x} ${TLI_P1.y}, ${TLI_P2.x} ${TLI_P2.y}, ${TLI_P3.x} ${TLI_P3.y}`}
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.65"
              strokeDasharray="9 5"
              strokeOpacity="0.9"
            />
            {/* Retro Directional Chevrons Along Cislunar Injection Arc */}
            {chevronSamples.map((ch, idx) => (
              <path
                key={idx}
                d="M -6 -4 L 3 0 L -6 4"
                fill="none"
                stroke="#86EFAC"
                strokeWidth="1.3"
                transform={`translate(${ch.x}, ${ch.y}) rotate(${ch.deg})`}
              />
            ))}
          </g>

          {/* Injection Burn Point Tick on Parking Orbit */}
          <g transform={`translate(${TLI_P0.x}, ${TLI_P0.y})`}>
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#4ADE80" strokeWidth="1" />
            <line x1="0" y1="-6" x2="0" y2="6" stroke="#4ADE80" strokeWidth="1" />
          </g>

          {/* Trajectory Name Label */}
          <text
            x="675"
            y="505"
            fill="#4ADE80"
            fillOpacity="0.72"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="11.5"
            letterSpacing="2.4"
          >
            CISLUNAR INJECTION
          </text>

          {/* LOW EARTH ORBIT (LEO) RING */}
          <g filter="url(#crt-glow)">
            <circle
              cx={EARTH_X}
              cy={EARTH_Y}
              r={LEO_R}
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.35"
              strokeOpacity="0.82"
            />
            {/* Cardinal Tick Marks on LEO Ring */}
            {[0, 90, 180, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = EARTH_X + Math.cos(rad) * (LEO_R - 4);
              const y1 = EARTH_Y + Math.sin(rad) * (LEO_R - 4);
              const x2 = EARTH_X + Math.cos(rad) * (LEO_R + 4);
              const y2 = EARTH_Y + Math.sin(rad) * (LEO_R + 4);
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#4ADE80"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
              );
            })}
          </g>

          <text
            x={EARTH_X - LEO_R - 6}
            y={EARTH_Y - LEO_R + 18}
            fill="#4ADE80"
            fillOpacity="0.72"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="11"
            letterSpacing="2"
            textAnchor="end"
          >
            LEO
          </text>

          {/* EARTH: 1980s NASA Vector Wireframe Globe */}
          <g filter="url(#crt-glow)">
            {/* Subtle Dark Fill to Mask Grid Behind Earth */}
            <circle cx={EARTH_X} cy={EARTH_Y} r={EARTH_R} fill="#030C07" />

            {/* Wireframe Meridians & Parallels Clipped to Earth */}
            <g
              clipPath="url(#earth-clip)"
              fill="none"
              stroke="#22C55E"
              strokeWidth="0.95"
              strokeOpacity="0.72"
              transform={`rotate(-14 ${EARTH_X} ${EARTH_Y})`}
            >
              {/* Meridians */}
              <line x1={EARTH_X} y1={EARTH_Y - EARTH_R} x2={EARTH_X} y2={EARTH_Y + EARTH_R} />
              <ellipse cx={EARTH_X} cy={EARTH_Y} rx={EARTH_R * 0.38} ry={EARTH_R} />
              <ellipse cx={EARTH_X} cy={EARTH_Y} rx={EARTH_R * 0.74} ry={EARTH_R} />
              {/* Parallels */}
              <line x1={EARTH_X - EARTH_R} y1={EARTH_Y} x2={EARTH_X + EARTH_R} y2={EARTH_Y} />
              <ellipse cx={EARTH_X} cy={EARTH_Y - 30} rx={EARTH_R * 0.92} ry={14} />
              <ellipse cx={EARTH_X} cy={EARTH_Y + 30} rx={EARTH_R * 0.92} ry={14} />
              <ellipse cx={EARTH_X} cy={EARTH_Y - 56} rx={EARTH_R * 0.68} ry={9} />
              <ellipse cx={EARTH_X} cy={EARTH_Y + 56} rx={EARTH_R * 0.68} ry={9} />
            </g>

            {/* Earth Outer Limb */}
            <circle
              cx={EARTH_X}
              cy={EARTH_Y}
              r={EARTH_R}
              fill="none"
              stroke="#86EFAC"
              strokeWidth="1.9"
            />
          </g>

          {/* Earth Label */}
          <text
            x={EARTH_X}
            y={EARTH_Y + EARTH_R + 24}
            fill="#86EFAC"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="13"
            fontWeight="600"
            letterSpacing="3"
            textAnchor="middle"
          >
            TRÁI ĐẤT
          </text>

          {/* MOON: 1980s NASA Vector Wireframe Sphere */}
          <g filter="url(#crt-glow)">
            <circle cx={MOON_X} cy={MOON_Y} r={MOON_R} fill="#030C07" />
            <g
              clipPath="url(#moon-clip)"
              fill="none"
              stroke="#22C55E"
              strokeWidth="0.85"
              strokeOpacity="0.72"
              transform={`rotate(8 ${MOON_X} ${MOON_Y})`}
            >
              <line x1={MOON_X} y1={MOON_Y - MOON_R} x2={MOON_X} y2={MOON_Y + MOON_R} />
              <ellipse cx={MOON_X} cy={MOON_Y} rx={MOON_R * 0.52} ry={MOON_R} />
              <line x1={MOON_X - MOON_R} y1={MOON_Y} x2={MOON_X + MOON_R} y2={MOON_Y} />
              <ellipse cx={MOON_X} cy={MOON_Y - 12} rx={MOON_R * 0.88} ry={5} />
              <ellipse cx={MOON_X} cy={MOON_Y + 12} rx={MOON_R * 0.88} ry={5} />
            </g>
            <circle
              cx={MOON_X}
              cy={MOON_Y}
              r={MOON_R}
              fill="none"
              stroke="#86EFAC"
              strokeWidth="1.65"
            />
          </g>

          {/* Moon Label */}
          <text
            x={MOON_X}
            y={MOON_Y + MOON_R + 24}
            fill="#86EFAC"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="12.5"
            fontWeight="600"
            letterSpacing="2.8"
            textAnchor="middle"
          >
            MẶT TRĂNG
          </text>

          {/* OBJECT 1: THIÊN CUNG (Slowly Moving on LEO) */}
          <g>
            {/* Leader Line */}
            <polyline
              points={`${tiangongX},${tiangongY} ${tgElbowX},${tgElbowY} ${tgLabelEndX},${tgElbowY}`}
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.15"
              strokeOpacity="0.88"
            />
            {/* Reticle + Glowing Vector Dot */}
            <circle
              cx={tiangongX}
              cy={tiangongY}
              r="8.5"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <circle
              cx={tiangongX}
              cy={tiangongY}
              r="3.8"
              fill="#BBF7D0"
              filter="url(#crt-dot-glow)"
            />
            {/* Label */}
            <text
              x={tgLabelEndX + (tgAlignRight ? -8 : 8)}
              y={tgElbowY + 4}
              fill="#BBF7D0"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
              fontSize="13.5"
              fontWeight="700"
              letterSpacing="1.6"
              textAnchor={tgAlignRight ? 'end' : 'start'}
              filter="url(#crt-glow)"
            >
              Thiên Cung
            </text>
          </g>

          {/* OBJECT 2: HẰNG NGA (Slowly Moving Along Cislunar Injection) */}
          <g opacity={changEAlpha}>
            {/* Leader Line */}
            <polyline
              points={`${changePos.x},${changePos.y} ${ceElbowX},${ceElbowY} ${ceLabelEndX},${ceElbowY}`}
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.15"
              strokeOpacity="0.9"
            />
            {/* Retro Diamond Reticle + Glowing Vector Dot */}
            <polygon
              points={`${changePos.x},${changePos.y - 9.5} ${changePos.x + 9.5},${changePos.y} ${changePos.x},${changePos.y + 9.5} ${changePos.x - 9.5},${changePos.y}`}
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1"
              strokeOpacity="0.72"
            />
            <circle
              cx={changePos.x}
              cy={changePos.y}
              r="3.8"
              fill="#BBF7D0"
              filter="url(#crt-dot-glow)"
            />
            {/* Label */}
            <text
              x={ceLabelEndX - 8}
              y={ceElbowY + 4}
              fill="#BBF7D0"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
              fontSize="13.5"
              fontWeight="700"
              letterSpacing="1.6"
              textAnchor="end"
              filter="url(#crt-glow)"
            >
              Hằng Nga
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
