import React from 'react';
import { ChevronRight, Shield } from 'lucide-react';
import type { MapActor } from './StrategicMap';

interface CustomDossierPillarsPanelProps {
  pillars: MapActor[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const CustomDossierPillarsPanel: React.FC<CustomDossierPillarsPanelProps> = ({
  pillars,
  selectedId,
  onSelect,
}) => {
  const selected = pillars.find((item) => item.id === selectedId) ?? pillars[0];

  if (!selected) {
    return (
      <div className="border tinted-glass-sub p-6 text-sm text-slate-400">
        Hồ sơ này chưa có trụ cột phân tích nào. Tài khoản Cấp 4 Empress có thể bổ sung trực tiếp trong trình soạn thảo.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-2.5">
        {pillars.map((pillar) => {
          const active = pillar.id === selected.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelect(pillar.id)}
              className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                active
                  ? 'border-[#A855F7] bg-[#211A33]/75'
                  : 'tinted-glass-sub hover:border-white/30 hover:bg-white/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-sm font-semibold text-slate-50">
                  {pillar.name}
                </p>
                <span className="font-mono text-xs tabular-nums text-[#C084FC] shrink-0">
                  {pillar.riskIndex}/100
                </span>
              </div>
              <p className="font-sans text-xs text-slate-400 mt-1">
                {pillar.bloc} · {pillar.alignment}
              </p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 border tinted-glass-sub p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-white/12">
          <div>
            <p className="font-mono text-xs text-[#C084FC]">
              {selected.bloc} · {selected.alignment}
            </p>
            <h3 className="font-display text-2xl font-semibold text-slate-50 mt-1">
              {selected.name}
            </h3>
          </div>
          <div className="border tinted-glass-deep px-3 py-1.5 text-right shrink-0">
            <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
              Mức độ · Rủi ro
            </p>
            <p className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums mt-0.5">
              {selected.threatLevel} · {selected.riskIndex}/100
            </p>
          </div>
        </div>

        <p className="font-sans text-[15px] leading-relaxed text-slate-200">
          {selected.summary}
        </p>

        {selected.keySignals.length > 0 && (
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold text-slate-300">
              Chỉ dấu &amp; Dữ liệu Trọng tâm
            </p>
            <ul className="space-y-2">
              {selected.keySignals.map((sig, idx) => (
                <li
                  key={idx}
                  className="font-sans text-sm leading-relaxed text-slate-300 flex items-start gap-2"
                >
                  <ChevronRight className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{sig}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border tinted-glass-deep p-4 flex items-start gap-3">
          <Shield className="w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-mono text-xs font-semibold text-[#C084FC]">
              Đòn bẩy &amp; Kiến nghị Chiến lược
            </p>
            <p className="font-sans text-sm leading-relaxed text-slate-200 mt-1">
              {selected.imperialLeverage}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
