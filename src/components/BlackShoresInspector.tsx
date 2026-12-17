import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Layers, Radio } from 'lucide-react';
import { MapActor } from './StrategicMap';
import {
  BLACK_SHORES_TIMELINE,
  CLASSIFIED_INCIDENTS,
  SHADOW_PROTOCOL_LAYERS,
  UNDERGROUND_SUBSECTORS,
} from '../data/blackShoresData';

interface BlackShoresInspectorProps {
  pillars: MapActor[];
  selectedId: string;
  onSelect: (id: string) => void;
}

type VisualMode = 'cross-section' | 'radar';

export const BlackShoresInspector: React.FC<BlackShoresInspectorProps> = ({
  pillars,
  selectedId,
}) => {
  const [viewMode, setViewMode] = useState<VisualMode>('cross-section');
  const [selectedSubsectorId, setSelectedSubsectorId] = useState<string>('u-03');
  const [selectedLayerIdx, setSelectedLayerIdx] = useState<number>(2); // Default highlight Layer 03 (17-19 Hz)
  const [redacted, setRedacted] = useState<boolean>(true);

  const selectedPillar = pillars.find((p) => p.id === selectedId) ?? pillars[0];
  const activeSubsector =
    UNDERGROUND_SUBSECTORS.find((s) => s.id === selectedSubsectorId) ??
    UNDERGROUND_SUBSECTORS[0];
  const activeLayer = SHADOW_PROTOCOL_LAYERS[selectedLayerIdx] ?? SHADOW_PROTOCOL_LAYERS[0];

  return (
    <div className="space-y-10">
      {/* Row 1: Dual-Mode Interactive Visual Stage + Selected Pillar Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Dual-Mode Cross-Section / Stormy Seas 180-nm Radar */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-[#242D42] bg-[#0D111C] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#242D42]">
            <div>
              <p className="font-mono text-xs text-[#C084FC]">
                {viewMode === 'cross-section'
                  ? 'Mô hình 1 · Mặt cắt Hai Tầng (Archipelago ↔ Underground Region)'
                  : 'Mô hình 2 · Vành đai Stormy Seas (180 Hải lý) & 4 Lớp Bóng Tối'}
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-50 mt-0.5">
                Hắc Hải Ngạn (黑海岸) · 6°30′B–8°15′B, 142°40′Đ–145°10′Đ
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* View Mode Switcher */}
              <div
                className="flex items-center gap-1 p-1 bg-[#07090F] border border-[#242D42] rounded-xs"
                role="tablist"
                aria-label="Chọn góc nhìn sơ đồ Hắc Hải Ngạn"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'cross-section'}
                  onClick={() => setViewMode('cross-section')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-sans text-xs font-medium transition-colors whitespace-nowrap cursor-pointer rounded-xs ${
                    viewMode === 'cross-section'
                      ? 'bg-[#9333EA] text-[#FAF5FF]'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mặt cắt 2 Tầng</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'radar'}
                  onClick={() => setViewMode('radar')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-sans text-xs font-medium transition-colors whitespace-nowrap cursor-pointer rounded-xs ${
                    viewMode === 'radar'
                      ? 'bg-[#9333EA] text-[#FAF5FF]'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Radar 180 nm</span>
                </button>
              </div>

              {/* Redaction Toggle */}
              <button
                type="button"
                onClick={() => setRedacted((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#521B32] bg-[#140F1C] hover:border-[#FB7185] font-mono text-[11px] font-medium text-slate-100 transition-colors whitespace-nowrap cursor-pointer rounded-xs"
              >
                {redacted ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
                    <span>Đối chiếu nội bộ</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
                    <span>Bật che mật [REDACTED]</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive SVG Canvas */}
          <div className="relative w-full aspect-[16/10] bg-[#07090F] border border-[#242D42] overflow-hidden">
            {viewMode === 'cross-section' ? (
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full select-none"
                role="img"
                aria-label="Mặt cắt địa tầng hai tầng của quần đảo Hắc Hải Ngạn gồm tầng bề mặt và bốn phân khu ngầm"
              >
                {/* Background Cyber Grid */}
                <g stroke="#171E30" strokeWidth="1" strokeDasharray="3 4">
                  <line x1="0" y1="80" x2="800" y2="80" />
                  <line x1="0" y1="160" x2="800" y2="160" />
                  <line x1="0" y1="240" x2="800" y2="240" />
                  <line x1="0" y1="320" x2="800" y2="320" />
                  <line x1="0" y1="400" x2="800" y2="400" />
                  <line x1="160" y1="0" x2="160" y2="500" />
                  <line x1="320" y1="0" x2="320" y2="500" />
                  <line x1="480" y1="0" x2="480" y2="500" />
                  <line x1="640" y1="0" x2="640" y2="500" />
                </g>

                {/* Stormy Seas Cloud & Fog Canopy */}
                <path
                  d="M 0 0 L 800 0 L 800 92 Q 650 112 500 84 Q 330 118 160 88 Q 70 102 0 86 Z"
                  fill="#13192B"
                  fillOpacity="0.88"
                />
                <path
                  d="M 15 62 Q 210 38 400 66 Q 590 42 785 68"
                  fill="none"
                  stroke="#9333EA"
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                  strokeOpacity="0.65"
                />
                <text x="24" y="28" fill="#C084FC" className="font-mono text-[10.5px] font-semibold">
                  STORMY SEAS · ÁP THẤP BÁN VĨNH CỬU (~180 HẢI LÝ) · SƯƠNG MÙ MẶN &amp; MÂY GIÔNG TẦNG THẤP
                </text>

                {/* Sea Surface Line */}
                <line x1="0" y1="168" x2="800" y2="168" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.55" />
                <rect x="0" y="168" width="800" height="332" fill="#0A1220" fillOpacity="0.55" />
                <text x="18" y="159" fill="#7DD3FC" className="font-mono text-[10px]">
                  MỰC NƯỚC BIỂN · TÂY CAROLINE (0m)
                </text>

                {/* Black Basalt Volcanic Island Mass */}
                <path
                  d="M 75 500 L 118 245 L 170 168 L 235 128 L 370 124 L 460 116 L 560 132 L 635 168 L 690 250 L 725 500 Z"
                  fill="#12141E"
                  stroke="#334155"
                  strokeWidth="1.6"
                />

                {/* Basalt Crust Stratum Indicator */}
                <path
                  d="M 135 210 L 665 210"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text x="530" y="203" fill="#94A3B8" className="font-mono text-[9.5px]">
                  LỚP VỎ ĐÁ BAZAN DÀY &gt;300m
                </text>

                {/* Surface Structures: Black Shores Archipelago */}
                {/* Weather Station & Radar Dome */}
                <rect x="335" y="102" width="46" height="22" fill="#1E293B" stroke="#C084FC" strokeWidth="1.2" />
                <circle cx="358" cy="94" r="9" fill="#0D111C" stroke="#C084FC" strokeWidth="1.2" />
                {/* Short Airstrip */}
                <rect x="405" y="114" width="110" height="6" fill="#334155" stroke="#94A3B8" strokeWidth="0.8" />
                {/* Disguised Pier */}
                <rect x="172" y="158" width="54" height="10" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
                <text x="235" y="108" fill="#E2E8F0" className="font-mono text-[10px] font-semibold">
                  TẦNG 1: BLACK SHORES ARCHIPELAGO (VỎ BỌC TRẠM KHÍ TƯỢNG 1952)
                </text>

                {/* Pressurized Elevator Shaft (Surface -> U-01 -> U-03) */}
                <rect x="352" y="124" width="12" height="152" fill="#1E1633" stroke="#A855F7" strokeWidth="1.2" />
                {/* Inter-Island Maglev Tunnel */}
                <line x1="120" y1="242" x2="680" y2="242" stroke="#A855F7" strokeWidth="2.5" strokeDasharray="8 4" />

                {/* Submerged Submarine Access Tunnel (Left Sea -> U-04) */}
                <path d="M 35 292 L 195 292" stroke="#38BDF8" strokeWidth="3" strokeDasharray="5 3" strokeOpacity="0.8" />

                {/* Hydrothermal Vent Plume at Bottom */}
                <path
                  d="M 355 500 L 385 445 L 415 445 L 445 500 Z"
                  fill="#7C2D12"
                  fillOpacity="0.65"
                  stroke="#FB7185"
                  strokeWidth="1.2"
                />
                <text x="400" y="488" textAnchor="middle" fill="#FDA4AF" className="font-mono text-[10px] font-semibold">
                  MẠCH THỦY NHIỆT ĐÁY BIỂN TÂY CAROLINE
                </text>

                {/* Clickable Underground Sub-Sectors (U-01 to U-04) */}
                {[
                  { id: 'u-01', x: 300, y: 218, w: 195, h: 48, code: 'U-01', label: 'Trục Điều áp & Maglev' },
                  { id: 'u-04', x: 138, y: 274, w: 148, h: 52, code: 'U-04', label: 'Cảng Tàu ngầm Chìm' },
                  { id: 'u-03', x: 310, y: 288, w: 235, h: 66, code: 'U-03', label: 'PTN Năng lượng Cao' },
                  { id: 'u-02', x: 305, y: 376, w: 210, h: 54, code: 'U-02', label: 'Lò Địa nhiệt Thủy nhiệt' },
                ].map((node) => {
                  const active = selectedSubsectorId === node.id;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedSubsectorId(node.id)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Chọn phân khu ngầm ${node.code} ${node.label}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSubsectorId(node.id);
                        }
                      }}
                    >
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="2"
                        fill={active ? '#23153F' : '#0D111C'}
                        stroke={active ? '#C084FC' : node.id === 'u-03' ? '#FB7185' : '#334155'}
                        strokeWidth={active ? 2 : 1.2}
                      />
                      <text
                        x={node.x + 10}
                        y={node.y + 20}
                        fill={active ? '#E9D5FF' : node.id === 'u-03' ? '#FB7185' : '#C084FC'}
                        className="font-mono text-[11px] font-bold"
                      >
                        {node.code}
                      </text>
                      <text
                        x={node.x + 10}
                        y={node.y + 37}
                        fill={active ? '#FAF5FF' : '#CBD5E1'}
                        className="font-sans text-[11px] font-medium"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : (
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full select-none"
                role="img"
                aria-label="Sơ đồ radar vành đai Stormy Seas 180 hải lý và 4 lớp Giao thức Bóng Tối"
              >
                {/* Polar Radar Axes */}
                <g stroke="#1A2236" strokeWidth="1">
                  <line x1="400" y1="20" x2="400" y2="480" />
                  <line x1="120" y1="250" x2="680" y2="250" />
                  <line x1="200" y1="60" x2="600" y2="440" strokeDasharray="3 4" />
                  <line x1="600" y1="60" x2="200" y2="440" strokeDasharray="3 4" />
                </g>

                {/* Ring 1: Stormy Seas ~180 nm diameter (Layer 01 / Layer 04 Outer Anomaly) */}
                <circle
                  cx="400"
                  cy="250"
                  r="212"
                  fill={selectedLayerIdx === 0 || selectedLayerIdx === 3 ? '#1A1330' : '#0B0F1A'}
                  fillOpacity="0.65"
                  stroke={selectedLayerIdx === 0 || selectedLayerIdx === 3 ? '#C084FC' : '#334155'}
                  strokeWidth={selectedLayerIdx === 0 || selectedLayerIdx === 3 ? 2 : 1.2}
                  strokeDasharray="6 4"
                  className="cursor-pointer"
                  onClick={() => setSelectedLayerIdx(3)}
                />

                {/* Ring 2: 50 nm Civil Exclusion & EW Zone (Layer 02) */}
                <circle
                  cx="400"
                  cy="250"
                  r="142"
                  fill={selectedLayerIdx === 1 ? '#23153F' : '#0E1322'}
                  fillOpacity="0.7"
                  stroke={selectedLayerIdx === 1 ? '#A855F7' : '#475569'}
                  strokeWidth={selectedLayerIdx === 1 ? 2.2 : 1.3}
                  className="cursor-pointer"
                  onClick={() => setSelectedLayerIdx(1)}
                />

                {/* Ring 3: 10-15 nm Cognitive Deterrence Array 17-19 Hz + ELF (Layer 03) */}
                <circle
                  cx="400"
                  cy="250"
                  r="78"
                  fill={selectedLayerIdx === 2 ? '#2B1124' : '#151226'}
                  fillOpacity="0.82"
                  stroke={selectedLayerIdx === 2 ? '#FB7185' : '#7E22CE'}
                  strokeWidth={selectedLayerIdx === 2 ? 2.2 : 1.4}
                  strokeDasharray="4 3"
                  className="cursor-pointer"
                  onClick={() => setSelectedLayerIdx(2)}
                />

                {/* Deflected Foreign Vessel Trajectory Example */}
                <path
                  d="M 165 390 Q 275 335 288 262 Q 294 210 235 142"
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth="1.6"
                  strokeDasharray="5 3"
                />
                <text x="112" y="408" fill="#FDA4AF" className="font-mono text-[9.5px]">
                  QUỸ ĐẠO TÀU LẠ BỊ NẮN (GNSS + 18,4 Hz)
                </text>

                {/* Core Black Shores Archipelago + Satellite EW Islands */}
                <polygon
                  points="388,242 408,236 418,252 402,264 384,256"
                  fill="#9333EA"
                  stroke="#F8FAFC"
                  strokeWidth="1.4"
                />
                {[
                  { cx: 360, cy: 230 },
                  { cx: 438, cy: 226 },
                  { cx: 436, cy: 276 },
                  { cx: 365, cy: 278 },
                ].map((sat, idx) => (
                  <circle key={idx} cx={sat.cx} cy={sat.cy} r="4.5" fill="#C084FC" stroke="#07090F" strokeWidth="1" />
                ))}

                {/* Crisp Telemetry Ring Labels */}
                <text x="400" y="56" textAnchor="middle" fill="#CBD5E1" className="font-mono text-[10.5px]">
                  VÀNH ĐAI STORMY SEAS · ĐƯỜNG KÍNH ~180 HẢI LÝ (LỚP 04: GIEO MÂY 20–30 PHÚT)
                </text>
                <text x="400" y="124" textAnchor="middle" fill="#C084FC" className="font-mono text-[10px]">
                  VÙNG CẤM 50 HẢI LÝ (1952) · LỚP 02: MẠNG GÂY NHIỄU EW &amp; GNSS SPOOFING
                </text>
                <text x="400" y="190" textAnchor="middle" fill="#FDA4AF" className="font-mono text-[10px] font-semibold">
                  10–15 HẢI LÝ · LỚP 03: HẠ ÂM 17–19 Hz &amp; ELF
                </text>
                <text x="400" y="284" textAnchor="middle" fill="#FAF5FF" className="font-mono text-[10px] font-bold">
                  HẮC HẢI NGẠN (黑海岸)
                </text>
              </svg>
            )}
          </div>

          {/* Interactive Context Footer inside Visual Stage */}
          {viewMode === 'cross-section' ? (
            <div className="border border-[#242D42] bg-[#131929] p-4 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-sm font-semibold text-slate-50">
                  <span className="font-mono text-xs text-[#C084FC] mr-2">{activeSubsector.code}</span>
                  {activeSubsector.name}
                </p>
                <span className="font-mono text-[11px] tabular-nums text-[#FB7185]">
                  {redacted ? activeSubsector.redactedTimestamp : activeSubsector.depth}
                </span>
              </div>
              <p className="font-sans text-xs text-slate-300 leading-relaxed">
                {activeSubsector.functionSummary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#242D42] font-mono text-[11px]">
                <span className="text-slate-400">Quyền truy cập: {activeSubsector.clearance}</span>
                <span className="text-[#C084FC]">
                  {redacted ? 'Trạng thái kiểm định: [REDACTED]' : activeSubsector.clearedNote}
                </span>
              </div>
            </div>
          ) : (
            <div className="border border-[#242D42] bg-[#131929] p-4 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-sm font-semibold text-slate-50">
                  <span className="font-mono text-xs text-[#C084FC] mr-2">{activeLayer.code}</span>
                  {activeLayer.name}
                </p>
                <span className="font-mono text-[11px] tabular-nums text-[#FB7185]">
                  {activeLayer.range}
                </span>
              </div>
              <p className="font-sans text-xs text-slate-300 leading-relaxed">
                {activeLayer.mechanism}
              </p>
              <p className="font-mono text-[11px] text-[#C084FC] pt-1">
                Nguyên tắc che dấu: {activeLayer.signatureControl}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Selected Pillar Deep Read */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-[#242D42] bg-[#0D111C] p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-slate-400 pb-3 border-b border-[#1E2638]">
              <span className="font-medium text-slate-200">{selectedPillar.bloc}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-mono tabular-nums text-[#FB7185] font-medium">
                {redacted ? 'Ngày lập: [██/██/████]' : 'Đối chiếu Nội bộ'}
              </span>
            </div>

            <h4 className="font-display text-2xl font-semibold text-slate-50 mt-4 leading-snug text-balance">
              {selectedPillar.name}
            </h4>
            <p className="font-sans text-xs text-slate-400 mt-1.5">
              {selectedPillar.alignment}
            </p>

            <p className="font-sans text-[15px] leading-relaxed text-slate-300 mt-4">
              {selectedPillar.summary}
            </p>

            <div className="mt-5 pt-4 border-t border-[#1E2638]">
              <h5 className="font-mono text-xs font-semibold text-slate-300">
                Thông số &amp; Chỉ dấu Kỹ thuật Cốt lõi
              </h5>
              <ul className="mt-2.5 space-y-2.5">
                {selectedPillar.keySignals.map((signal, idx) => (
                  <li
                    key={idx}
                    className="font-sans text-sm leading-relaxed text-slate-300 flex items-start gap-2.5"
                  >
                    <span className="font-mono text-xs text-[#C084FC] mt-0.5 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border border-[#242D42] bg-[#131929] p-4 space-y-2">
            <p className="font-mono text-xs font-semibold text-[#C084FC]">
              Giá trị Chiến lược cho Trung Hoa Đế Quốc
            </p>
            <p className="font-sans text-sm leading-relaxed text-slate-200">
              {selectedPillar.imperialLeverage}
            </p>
          </div>
        </div>
      </div>

      {/* Row 2: 4-Layer Shadow Protocol Matrix + Underground Subsectors & Redacted Incident Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: 4-Layer Shadow Protocol Interactive Matrix */}
        <div className="lg:col-span-6 border border-[#242D42] bg-[#0D111C] p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#242D42]">
            <div>
              <p className="font-mono text-xs text-[#C084FC]">
                Bộ An ninh Đế Quốc · Phòng vệ Đa tầng
              </p>
              <h4 className="font-display text-xl font-semibold text-slate-50 mt-0.5">
                Hệ thống Giữ Bí Mật 4 Lớp (Giao thức Bóng Tối)
              </h4>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Chọn lớp để đối chiếu Radar
            </span>
          </div>

          <div className="space-y-3">
            {SHADOW_PROTOCOL_LAYERS.map((layer, idx) => {
              const active = selectedLayerIdx === idx;
              return (
                <button
                  key={layer.code}
                  type="button"
                  onClick={() => {
                    setSelectedLayerIdx(idx);
                    setViewMode('radar');
                  }}
                  className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#A855F7] bg-[#161229]'
                      : 'border-[#242D42] bg-[#131929] hover:border-[#3B4766]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-slate-50">
                      <span className="font-mono text-xs text-[#C084FC] mr-2">
                        {layer.code}
                      </span>
                      {layer.name}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#FB7185]">
                      {layer.range}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {layer.mechanism}
                  </p>
                  <p className="font-sans text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {layer.countermeasure}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Underground Sub-Sectors + Classified Redacted Incident Logs */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          {/* 4 Underground Sub-Sectors */}
          <div className="border border-[#242D42] bg-[#0D111C] p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#242D42]">
              <div>
                <p className="font-mono text-xs text-[#C084FC]">
                  Black Shores Underground Region · Dưới vỏ Bazan &gt;300m
                </p>
                <h4 className="font-display text-xl font-semibold text-slate-50 mt-0.5">
                  Phân khu Chức năng Khu vực Ngầm (U-01 → U-04)
                </h4>
              </div>
              <span className="font-mono text-xs text-slate-400">
                4 Phân khu
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {UNDERGROUND_SUBSECTORS.map((sub) => {
                const active = selectedSubsectorId === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSelectedSubsectorId(sub.id);
                      setViewMode('cross-section');
                    }}
                    className={`text-left p-3.5 border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#A855F7] bg-[#161229]'
                        : 'border-[#242D42] bg-[#131929] hover:border-[#3B4766]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#C084FC]">
                        {sub.code}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 truncate">
                        {redacted ? '[REDACTED]' : sub.depth.split('(')[0].trim()}
                      </span>
                    </div>
                    <p className="font-display text-sm font-semibold text-slate-100 mt-1 leading-snug">
                      {sub.name}
                    </p>
                    <p className="font-sans text-xs text-slate-400 mt-1 leading-relaxed">
                      {sub.clearance}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Redacted Security Incident Logs */}
          <div className="border border-[#521B32] bg-[#090810] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#3A192A]">
              <div className="flex items-center gap-2 font-mono text-xs text-[#FB7185] font-semibold">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Nhật ký Sự cố Vành đai · Dấu thời gian [REDACTED]</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                2 Hồ sơ Xâm nhập / Trinh sát
              </span>
            </div>

            <div className="space-y-3.5">
              {CLASSIFIED_INCIDENTS.map((inc) => (
                <div
                  key={inc.id}
                  className="border border-[#2C2038] bg-[#0D101B] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#FB7185]">{inc.id}</span>
                    <span
                      className={
                        redacted
                          ? 'bg-[#05060B] border border-[#3A192A] px-2 py-0.5 text-slate-400'
                          : 'text-[#C084FC]'
                      }
                    >
                      {redacted ? inc.redactedDate : inc.clearedPeriod}
                    </span>
                  </div>
                  <p className="font-display text-sm font-semibold text-slate-50">
                    {inc.title}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    Tọa độ / Vành đai: {inc.perimeter}
                  </p>
                  <p className="font-sans text-xs text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-100">Phản ứng: </span>
                    {inc.response}
                  </p>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    <span className="font-semibold text-[#C084FC]">Kết quả: </span>
                    {inc.outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Historical Chronology Strip (1698 -> [REDACTED]) */}
      <div className="border border-[#242D42] bg-[#0D111C] p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#242D42]">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Biên niên Sử Lưu trữ · Văn khố Binh bộ (1698) → Đặc khu Trung Hoa Đế Quốc
            </p>
            <h4 className="font-display text-xl font-semibold text-slate-50 mt-0.5">
              Tiến trình Phát hiện, Niêm phong &amp; Định cư hóa Hắc Hải Ngạn
            </h4>
          </div>
          <span className="font-mono text-xs text-[#FB7185]">
            Cập nhật gần nhất: {redacted ? '[██/██/████ · REDACTED]' : 'Chu kỳ Kiểm định Hiện hành'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BLACK_SHORES_TIMELINE.map((entry) => (
            <div
              key={entry.era}
              className="border border-[#242D42] bg-[#131929] p-4 flex flex-col justify-between space-y-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#C084FC] tabular-nums">{entry.era}</span>
                  <span className="text-slate-400">{entry.status}</span>
                </div>
                <h5 className="font-display text-sm font-semibold text-slate-50 leading-snug">
                  {entry.title}
                </h5>
                <p className="font-sans text-xs text-slate-300 leading-relaxed">
                  {entry.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
