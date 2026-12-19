import React, { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { MapActor } from './StrategicMap';
import {
  SPACETREK_ENDOWMENT_TRUSTS,
  SPACETREK_FIELD_SITES,
  SPACETREK_MEDIA,
  SPACETREK_UNDERCURRENTS,
  type SpacetrekSiteEntry,
} from '../data/spacetrekData';

interface SpacetrekInspectorProps {
  pillars: MapActor[];
  selectedId: string;
  onSelect: (id: string) => void;
  accessLevel: number;
}

export const SpacetrekInspector: React.FC<SpacetrekInspectorProps> = ({
  pillars,
  selectedId,
  accessLevel,
}) => {
  const [activeSiteId, setActiveSiteId] = useState<SpacetrekSiteEntry['id']>('plaza');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedPillar = pillars.find((p) => p.id === selectedId) ?? pillars[0];
  const activeSite =
    SPACETREK_FIELD_SITES.find((site) => site.id === activeSiteId) ?? SPACETREK_FIELD_SITES[0];
  const canViewClassifiedLinks = accessLevel >= 3;

  const markImageError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="space-y-10">
      {/* Row 1: Left (Logo + Chairman Chase C. Briscoe) | Right (Interactive 3-Site Field Viewer) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Collective Emblem & Chairman Portrait */}
        <div className="lg:col-span-5 flex flex-col justify-between border tinted-glass-sub p-5 space-y-5">
          {/* Official Emblem Block */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#242D42]">
              <div>
                <p className="font-mono text-xs text-[#22D3EE]">
                  Biểu trưng Siêu quốc gia · Bảo trợ UNESCO
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-50 mt-0.5">
                  Thâm Không Liên Hiệp
                </h3>
              </div>
              <span className="font-mono text-xs text-[#C084FC] font-semibold tabular-nums">
                14/10/1970
              </span>
            </div>

            <div className="w-full h-36 bg-[#05070B] border border-[#242D42] flex items-center justify-center p-3 overflow-hidden">
              {!failedImages.logo ? (
                <img
                  src={SPACETREK_MEDIA.logo}
                  alt="Biểu trưng chính thức Thâm Không Liên Hiệp (Spacetrek Collective)"
                  referrerPolicy="no-referrer"
                  onError={() => markImageError('logo')}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="text-center">
                  <p className="font-display text-base font-semibold text-slate-100">
                    Spacetrek Collective
                  </p>
                  <p className="font-mono text-xs text-[#22D3EE] mt-0.5">
                    Thâm Không Liên Hiệp · Est. 14/10/1970
                  </p>
                </div>
              )}
            </div>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Tổ chức học thuật – chính trị phi lợi nhuận sáng lập bởi Trung Hoa Đế Quốc, Canada, Úc, Tây Đức và các quốc gia đối tác nhằm khai phá "tiền phương của tri thức".
            </p>
          </div>

          {/* Chairman Chase C. Briscoe Profile */}
          <div className="pt-4 border-t border-[#242D42] space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-xs text-[#C084FC]">
                  Chủ tịch Đương nhiệm · Canada
                </p>
                <h4 className="font-display text-lg font-semibold text-slate-50 mt-0.5">
                  Chase C. Briscoe
                </h4>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Ngoại giao Khoa học
              </span>
            </div>

            <figure className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto sm:min-h-[190px] bg-[#07090F] border border-[#242D42] overflow-hidden">
                {!failedImages.chairman ? (
                  <img
                    src={SPACETREK_MEDIA.chairman}
                    alt="Chân dung Chủ tịch Thâm Không Liên Hiệp Chase C. Briscoe"
                    referrerPolicy="no-referrer"
                    onError={() => markImageError('chairman')}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#0D111C] to-[#1A1330]">
                    <p className="font-display text-sm font-semibold text-slate-100">
                      Chase C. Briscoe
                    </p>
                    <p className="font-mono text-[11px] text-[#22D3EE] mt-1">
                      Chủ tịch Liên Hiệp
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="sm:col-span-7 flex flex-col justify-between space-y-3 font-sans text-xs text-slate-300 leading-relaxed">
                <p>
                  Học giả và nhà ngoại giao khoa học kỳ cựu người Canada, trưởng thành từ giới quản trị nghiên cứu Bắc Mỹ với nhiều năm điều phối các chương trình hợp tác xuyên Thái Bình Dương.
                </p>
                <div className="border tinted-glass-deep p-3 space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold text-[#22D3EE]">
                    Vai trò Biểu tượng Cân bằng
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Giữ trọn niềm tin của các quỹ ủy thác Commonwealth và châu Âu, đồng thời duy trì hợp tác mật thiết với Hội đồng Khoa học Quốc gia Trung Hoa.
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Right Column: Interactive 3-Site Architectural & Field Viewer */}
        <div className="lg:col-span-7 flex flex-col justify-between border tinted-glass-sub p-6 space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-[#242D42]">
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Tư liệu Thực địa Thành phố Học thuật Tây An · 3 Điểm trọng yếu
                </p>
                <h3 className="font-display text-xl font-semibold text-slate-50 mt-0.5 text-balance">
                  {activeSite.name}
                </h3>
              </div>

              {/* Clean Single-Line Segmented Control for 3 Attached Field Sites */}
              <div
                className="flex flex-wrap items-center gap-1 p-1 border tinted-glass-deep rounded-xs"
                role="tablist"
                aria-label="Chọn địa điểm thực địa Thâm Không Liên Hiệp"
              >
                {SPACETREK_FIELD_SITES.map((site) => {
                  const isSelected = site.id === activeSite.id;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveSiteId(site.id)}
                      className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs ${
                        isSelected
                          ? 'bg-[#9333EA] text-[#FAF5FF]'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-[#131929]'
                      }`}
                    >
                      {site.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 16:9 High-Resolution Field Image Stage with Measured Scrim */}
            <figure className="space-y-2.5">
              <div className="relative w-full aspect-[16/9] bg-[#07090F] border border-[#242D42] overflow-hidden">
                {!failedImages[activeSite.id] ? (
                  <img
                    src={activeSite.imageUrl}
                    alt={activeSite.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageError(activeSite.id)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0A0F1C] to-[#17122B]">
                    <p className="font-display text-lg font-semibold text-slate-100">
                      {activeSite.name}
                    </p>
                    <p className="font-mono text-xs text-[#22D3EE] mt-1">
                      {activeSite.coordinates}
                    </p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-10 pb-3 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] text-[#22D3EE]">
                      {activeSite.designation}
                    </p>
                    <p className="font-display text-sm font-semibold text-slate-50">
                      {activeSite.enName}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-slate-300">
                    {activeSite.coordinates}
                  </span>
                </div>
              </div>
              <figcaption className="font-sans text-xs text-slate-400 leading-relaxed">
                {activeSite.caption}
              </figcaption>
            </figure>
          </div>

          {/* Site Specification Grid & Highlights */}
          <div className="space-y-4 pt-2 border-t border-[#242D42]">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {activeSite.specs.map((spec) => (
                <div key={spec.label} className="border tinted-glass-deep p-3">
                  <dt className="font-sans text-slate-400">{spec.label}</dt>
                  <dd className="font-sans text-sm font-semibold text-slate-100 mt-1 leading-snug">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-1.5">
              {activeSite.highlights.map((note, idx) => (
                <li
                  key={idx}
                  className="font-sans text-xs leading-relaxed text-slate-300 flex items-start gap-2"
                >
                  <span className="font-mono text-[#22D3EE] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Row 2: Selected Pillar Deep Read (5/12) + 4 Founding Trusts & 3 Undercurrents with Clearance Redaction (7/12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Selected Pillar Deep Read */}
        <div className="lg:col-span-5 flex flex-col justify-between border tinted-glass-sub p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-slate-400 pb-3 border-b border-[#1E2638]">
              <span className="font-medium text-slate-200">{selectedPillar.bloc}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-mono tabular-nums text-[#22D3EE] font-medium">
                {selectedPillar.threatLevel}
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
                Điểm nhấn Cơ cấu &amp; Hiện trạng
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

          <div className="mt-6 border tinted-glass-deep p-4 space-y-3">
            <div>
              <p className="font-mono text-xs font-semibold text-[#C084FC]">
                Đánh giá Chiến lược cho Trung Hoa Đế Quốc
              </p>
              <p className="font-sans text-sm leading-relaxed text-slate-200 mt-1">
                {selectedPillar.imperialLeverage}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#242D42] text-xs font-sans">
              <div>
                <span className="text-slate-400 block">Chỉ số Biến động</span>
                <span className="font-mono font-semibold tabular-nums text-slate-100 mt-0.5 block">
                  {selectedPillar.riskIndex} / 100
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Chế độ Hiện thị</span>
                <span className="font-mono font-semibold text-[#22D3EE] mt-0.5 block">
                  {canViewClassifiedLinks ? 'Mở khóa Cấp 3–4' : 'Bản Công khai Cấp 1–2'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 4 Multilateral Endowment Trusts + 3 Contemporary Undercurrents */}
        <div className="lg:col-span-7 flex flex-col justify-between border tinted-glass-sub p-6 space-y-6">
          {/* Multilateral Endowment Architecture */}
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-white/12">
              <div>
                <p className="font-mono text-xs text-[#22D3EE]">
                  Nền tảng Tài chính Độc lập Xuyên thế kỷ
                </p>
                <h4 className="font-display text-xl font-semibold text-slate-50 mt-0.5">
                  Mô hình 4 Quỹ Ủy thác Sáng lập (1970)
                </h4>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                4 / 4 Trụ vốn
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SPACETREK_ENDOWMENT_TRUSTS.map((trust) => (
                <div key={trust.index} className="border tinted-glass-deep p-3.5 space-y-1.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs font-semibold text-[#C084FC] tabular-nums shrink-0">
                      {trust.index}.
                    </span>
                    <p className="font-display text-sm font-semibold text-slate-100 leading-snug">
                      {trust.name}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-[#22D3EE]">
                    {trust.originStatus}
                  </p>
                  <p className="font-sans text-xs text-slate-300 leading-relaxed">
                    {trust.role}
                  </p>
                  <p className="font-sans text-[11px] text-slate-400 leading-relaxed pt-1 border-t border-white/10">
                    {trust.governanceNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Contemporary Undercurrents with Clearance-Aware Redaction */}
          <div className="space-y-3.5 pt-3 border-t border-[#242D42]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-xs text-[#C084FC]">
                  Theo dõi Rủi ro &amp; Xung đột Kịch bản Đương đại
                </p>
                <h4 className="font-display text-lg font-semibold text-slate-50 mt-0.5">
                  Ba Mạch Ngầm dưới Kỷ nguyên Chase C. Briscoe
                </h4>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                {canViewClassifiedLinks ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                    <span className="text-[#22D3EE]">Đối chiếu Cấp 3–4: Đã mở</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
                    <span className="text-[#FB7185]">Mục nhạy cảm: Che mật Cấp 1–2</span>
                  </>
                )}
              </span>
            </div>

            <div className="space-y-2.5">
              {SPACETREK_UNDERCURRENTS.map((item) => {
                const isRedactedForUser = Boolean(
                  item.requiresClearanceForDetail && !canViewClassifiedLinks
                );
                const summary = canViewClassifiedLinks
                  ? item.classifiedSummary
                  : item.publicSummary;
                const signal = canViewClassifiedLinks
                  ? item.classifiedSignal
                  : item.publicSignal;

                return (
                  <div
                    key={item.code}
                    className={`border p-3.5 space-y-1.5 ${
                      isRedactedForUser
                        ? 'border-[#7F1D1D]/70 bg-[#1B1016]/85'
                        : 'tinted-glass-deep'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-slate-100">
                        <span className="font-mono text-xs text-[#C084FC] mr-2">
                          {item.code}
                        </span>
                        {item.title}
                      </p>
                      <span
                        className={`font-mono text-[11px] font-medium ${
                          isRedactedForUser ? 'text-[#FB7185]' : 'text-slate-400'
                        }`}
                      >
                        {isRedactedForUser ? 'Đã che mật [REDACTED]' : item.severity}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-slate-300 leading-relaxed">
                      {summary}
                    </p>
                    <p
                      className={`font-mono text-[11px] pt-1 ${
                        isRedactedForUser ? 'text-[#FB7185]' : 'text-[#22D3EE]'
                      }`}
                    >
                      Chỉ dấu: {signal}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
