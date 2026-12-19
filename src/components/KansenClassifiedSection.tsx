import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { WUHAN_KANSEN_IMAGE } from '../data/wuhanBriefingData';

type ClassifiedTab = 'chassis' | 'neural' | 'limits';

const CLASSIFIED_SPECS: Record<
  ClassifiedTab,
  {
    label: string;
    heading: string;
    summary: string;
    metrics: { key: string; value: string; redactedValue: string }[];
  }
> = {
  chassis: {
    label: 'Khung & Hỏa lực Xe tăng',
    heading: 'Kiến trúc Khung Cơ khí Hạng nặng Điều khiển bởi Con người',
    summary:
      'Người điều khiển ngồi trực tiếp tại khoang chỉ huy trung tâm, vận hành toàn bộ khung cơ khí hạng nặng đa chi mang cụm pháo chính xe tăng, giáp phản ứng nổ ERA và súng máy phòng không – đồng trục trên các địa hình hố bom, dốc đá và đô thị đổ nát.',
    metrics: [
      {
        key: 'Mật danh Kỹ thuật',
        value: 'Kinetic Armored Neural-Synchronized Exoskeletal Nexus',
        redactedValue: '[ĐÃ CHE MẬT · CẤP ĐỘ HẦM B2]',
      },
      {
        key: 'Cấu hình Vũ khí',
        value: 'Pháo chính xe tăng · Giáp ERA · Súng máy đồng trục',
        redactedValue: '[ĐÃ CHE MẬT · THÔNG SỐ HỎA LỰC]',
      },
      {
        key: 'Khả năng Vượt Địa hình',
        value: 'Dốc nghiêng 38° · Hào chống tăng 3,2 m (Thử nghiệm 02/2023)',
        redactedValue: '[ĐÃ CHE MẬT · KẾT QUẢ THỰC ĐỊA]',
      },
    ],
  },
  neural: {
    label: 'Đồng bộ Chip 1.4–1nm',
    heading: 'Hệ thống Điều phối Thần kinh – Hỏa lực Tiến trình Tia X',
    summary:
      'Trung tâm xử lý trang bị dòng chip thử nghiệm 1.4nm–1nm chế tạo bằng công nghệ quang khắc tia X nội địa, kết hợp cơ khí siêu chính xác và tự động hóa công suất cao để đồng bộ phản xạ giữa người lái với từng khớp chân hạng nặng và bộ ổn định nòng pháo.',
    metrics: [
      {
        key: 'Tiến trình Bán dẫn',
        value: 'Chip thử nghiệm 1.4nm–1nm (Quang khắc Tia X nội địa)',
        redactedValue: '[ĐÃ CHE MẬT · HẠ TẦNG QUANG KHẮC]',
      },
      {
        key: 'Độ trễ Phản xạ Thần kinh',
        value: '6,5 mili-giây · Khóa đồng thời 16 mục tiêu',
        redactedValue: '[ĐÃ CHE MẬT · ĐỘ TRỄ TÁC CHIẾN]',
      },
      {
        key: 'Chuỗi Chế tạo Cơ khí',
        value: '100% Tự chủ gia công siêu chính xác (Vũ Hán – Nam Kinh)',
        redactedValue: '[ĐÃ CHE MẬT · CHUỖI CUNG ỨNG]',
      },
    ],
  },
  limits: {
    label: 'Giới hạn & Bảo mật',
    heading: 'Điểm nghẽn Vật lý Thuần túy & Quy mô Triển khai Tối mật',
    summary:
      'Phần vi mạch và cơ khí đã vượt yêu cầu; dự án chỉ chờ pin Niobium (kế nhiệm LTO) đạt tỷ lệ xuất xưởng ≥ 92%, giải pháp triệt xung lực giật pháo tăng tại ổ khớp chân trụ trước và mô-đun tản nhiệt giảm dấu vết hồng ngoại trước khi biên chế cho phân đội tinh nhuệ.',
    metrics: [
      {
        key: 'Thời lượng Pin LTO Hiện tại',
        value: '24 phút toàn tải (Cần nâng cấp sang Pin Niobium 168 Wh/kg)',
        redactedValue: '[ĐÃ CHE MẬT · THÔNG SỐ NGUỒN ĐIỆN]',
      },
      {
        key: 'Ứng suất Kết cấu & Nhiệt',
        value: 'Độ rơ khớp trụ 0,4 mm sau loạt bắn toàn tải · Tản nhiệt IR cao',
        redactedValue: '[ĐÃ CHE MẬT · KHUYẾT TẬT VẬT LÝ]',
      },
      {
        key: 'Quy mô Biên chế Dự kiến',
        value: 'Phân đội Đột kích Tuyệt mật 12–24 tổ hợp (Hầm ngầm B2)',
        redactedValue: '[ĐÃ CHE MẬT · BIÊN CHẾ ĐẶC NHIỆM]',
      },
    ],
  },
};

interface KansenClassifiedSectionProps {
  accessLevel?: number;
}

export const KansenClassifiedSection: React.FC<KansenClassifiedSectionProps> = ({
  accessLevel = 3,
}) => {
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<ClassifiedTab>('chassis');
  const [redacted, setRedacted] = useState(false);

  const isClearanceLocked = accessLevel < 3;
  const currentSpec = CLASSIFIED_SPECS[activeTab];

  return (
    <section
      id="tuyet-mat-kansen"
      aria-label="Hồ sơ ảnh tuyệt mật dự án KAN-SEN"
      className="tinted-glass !border-[#521B32] text-slate-100 border cyber-grid-surface p-6 sm:p-8 space-y-8"
    >
      {/* Top Secret Header Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#3A192A]">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#FB7185] font-semibold">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tối mật Tuyệt đối</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">
              {isClearanceLocked ? '██████████████' : 'Phân ban Hầm ngầm B2'}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-[#C084FC]">
              {isClearanceLocked ? '[REDACTED · CẤP 3+]' : 'Hồ sơ B2-KANSEN-03'}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-slate-50 text-balance">
            Phụ lục Ảnh Tuyệt mật: Dự án KAN-SEN
          </h2>
          {isClearanceLocked ? (
            <div className="pt-1 space-y-1.5" aria-hidden="true">
              <div className="h-3.5 w-full max-w-xl bg-[#020306] border border-[#2C1826]" />
              <div className="h-3.5 w-3/4 max-w-md bg-[#020306] border border-[#2C1826]" />
            </div>
          ) : (
            <p className="font-sans text-sm text-slate-300 leading-relaxed">
              Kinetic Armored Neural-Synchronized Exoskeletal Nexus — Nền tảng cơ giới chiến đấu trên khung cơ khí hạng nặng điều khiển bởi con người, mang hỏa lực xe tăng.
            </p>
          )}
        </div>

        {/* Redaction Control Button (Locked for Level 2) */}
        {isClearanceLocked ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#521B32] bg-[#07080E] font-mono text-xs font-semibold text-[#FB7185] whitespace-nowrap shrink-0">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ĐÃ BÔI ĐEN · YÊU CẦU CẤP 3+</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRedacted((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#521B32] bg-[#140F1C] hover:border-[#FB7185] font-sans text-xs font-medium text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs"
          >
            {redacted ? (
              <>
                <Eye className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
                <span>Giải mật thông số</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Che mật thông số</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Main Classified Split Grid */}
      {isClearanceLocked ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Completely Blacked-Out Plate (No Image Rendered in DOM) */}
          <div className="lg:col-span-7 flex flex-col justify-between border !border-[#3A2233] bg-[#05060B]/95 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#2C2038] font-mono text-xs">
              <span className="text-slate-500">████████████████████████████</span>
              <span className="text-[#FB7185] font-medium">[REDACTED · CẤP 3+]</span>
            </div>

            <div className="my-4">
              <div className="relative w-full aspect-[16/10] bg-[#020306] border border-[#3A192A] flex flex-col items-center justify-center p-6 text-center select-none">
                <Lock className="w-8 h-8 text-[#FB7185] mb-3" aria-hidden="true" />
                <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#FB7185]">
                  [████████ · TƯ LIỆU ẢNH ĐÃ BÔI ĐEN · REDACTED]
                </p>
                <p className="font-sans text-xs text-slate-400 mt-2 max-w-md leading-relaxed">
                  Hình ảnh nguyên mẫu và chú thích kỹ thuật của Dự án KAN-SEN bị niêm phong hoàn toàn đối với tài khoản Cấp 2.
                </p>
              </div>
              <div className="mt-3 space-y-1.5" aria-hidden="true">
                <div className="h-3 w-full bg-[#020306] border border-[#241626]" />
                <div className="h-3 w-4/5 bg-[#020306] border border-[#241626]" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#2C2038] text-xs font-mono">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="h-3 w-24 bg-[#020306] border border-[#241626]" aria-hidden="true" />
                  <span className="text-slate-500 block">████████████</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Completely Blacked-Out Technical Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between border !border-[#3A2233] bg-[#05060B]/95 p-6 space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-1.5 p-1 border border-[#3A2233] bg-[#020306]" aria-hidden="true">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="py-1.5 px-2 text-center font-mono text-[11px] text-slate-600 border border-[#241626]"
                  >
                    ███████
                  </div>
                ))}
              </div>

              <div className="pt-2 space-y-2.5" aria-hidden="true">
                <div className="h-3 w-40 bg-[#020306] border border-[#241626]" />
                <div className="h-5 w-5/6 bg-[#020306] border border-[#241626]" />
                <div className="space-y-1.5 pt-2">
                  <div className="h-3.5 w-full bg-[#020306] border border-[#241626]" />
                  <div className="h-3.5 w-11/12 bg-[#020306] border border-[#241626]" />
                  <div className="h-3.5 w-3/4 bg-[#020306] border border-[#241626]" />
                </div>
              </div>

              <dl className="divide-y divide-[#1E1626] border-y border-[#2C2038] font-mono text-xs">
                {[0, 1, 2].map((idx) => (
                  <div key={idx} className="py-3 space-y-1.5">
                    <dt className="text-slate-600">██████████████</dt>
                    <dd className="bg-[#020306] text-[#FB7185]/80 px-2 py-1 border border-[#2C2038]">
                      [████████ · REDACTED · CẤP 3+]
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border !border-[#521B32] bg-[#020306] p-4 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FB7185]">
                [REDACTED · NIÊM PHONG CẤP 3+]
              </p>
              <div className="space-y-1.5" aria-hidden="true">
                <div className="h-3 w-full bg-[#010204] border border-[#241626]" />
                <div className="h-3 w-2/3 bg-[#010204] border border-[#241626]" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: High-Contrast Classified Photographic Plate */}
          <div className="lg:col-span-7 flex flex-col justify-between border !border-[#3A2233] tinted-glass-sub p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#2C2038]">
              <span className="font-mono text-xs text-slate-400">
                Hình 2 · Ảnh Thực địa Nguyên mẫu KAN-SEN (09/03/2023)
              </span>
              <span className="font-mono text-xs tabular-nums text-[#FB7185] font-medium">
                Bảo mật Cấp 1 · Nam Kinh
              </span>
            </div>

            <figure className="my-4">
              <div className="relative w-full aspect-[16/10] bg-[#04050A] border border-[#2C2038] overflow-hidden">
                {!imgError ? (
                  <img
                    src={WUHAN_KANSEN_IMAGE}
                    alt="Ảnh tư liệu tuyệt mật dự án KAN-SEN: người điều khiển ngồi trên khung cơ khí hạng nặng mang hỏa lực pháo xe tăng, giáp phản ứng nổ ERA và súng máy đồng trục"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0D111C]">
                    <p className="font-display text-lg font-semibold text-slate-100">
                      Nguyên mẫu Tổ hợp KAN-SEN
                    </p>
                    <p className="font-mono text-xs text-slate-400 mt-1">
                      Kinetic Armored Neural-Synchronized Exoskeletal Nexus · Hỏa lực Xe tăng
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="font-sans text-xs text-slate-400 mt-3 leading-relaxed">
                Tư liệu hiện trường Phân ban B2: Người điều khiển đồng bộ trực tiếp tại khoang trung tâm của khung cơ khí hạng nặng đa chi mang cụm pháo chính xe tăng, khối giáp ERA và vũ khí phụ. Mọi bản sao lưu ngoài Kinh đô Nam Kinh đều bị cấm.
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#2C2038] text-xs font-sans">
              <div>
                <span className="text-slate-400 block">Vi xử lý Đồng bộ</span>
                <span className="font-mono font-semibold tabular-nums text-slate-100 mt-0.5 block">
                  {redacted ? '███████ (Tia X)' : '1.4nm–1nm (Tia X)'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Hỏa lực Tích hợp</span>
                <span className="font-mono font-semibold tabular-nums text-[#FB7185] mt-0.5 block">
                  {redacted ? '████████████' : 'Pháo tăng + Giáp ERA'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Trạng thái Sẵn sàng</span>
                <span className="font-mono font-semibold tabular-nums text-[#C084FC] mt-0.5 block">
                  TRL 4–5 · Chờ Pin Niobium
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Classified Technical Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between border !border-[#3A2233] tinted-glass-sub p-6 space-y-6">
            <div className="space-y-4">
              {/* Subsystem Tab Selector */}
              <div
                className="flex flex-wrap items-center gap-1 p-1 border !border-[#3A2233] tinted-glass-deep rounded-xs"
                role="tablist"
                aria-label="Phân hệ kỹ thuật tuyệt mật KAN-SEN"
              >
                {(['chassis', 'neural', 'limits'] as ClassifiedTab[]).map((tabKey) => {
                  const active = activeTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tabKey)}
                      className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs ${
                        active
                          ? 'bg-[#BE123C] text-slate-50'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-[#161326]'
                      }`}
                    >
                      {CLASSIFIED_SPECS[tabKey].label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <p className="font-mono text-xs text-[#FB7185]">
                  Hồ sơ Phân hệ · Hầm ngầm B2
                </p>
                <h3 className="font-display text-xl font-semibold text-slate-50 mt-1 leading-snug">
                  {currentSpec.heading}
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-slate-300 mt-3">
                  {currentSpec.summary}
                </p>
              </div>

              <dl className="divide-y divide-[#1E2235] border-y border-[#2C2038] font-sans text-sm">
                {currentSpec.metrics.map((item) => (
                  <div key={item.key} className="py-3 space-y-1">
                    <dt className="text-xs text-slate-400">{item.key}</dt>
                    <dd
                      className={`font-mono text-xs tabular-nums leading-relaxed ${
                        redacted
                          ? 'bg-[#05060B] text-slate-500 px-2 py-1 border border-[#2C2038]'
                          : 'text-slate-100'
                      }`}
                    >
                      {redacted ? item.redactedValue : item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border !border-[#521B32] tinted-glass-deep p-4 space-y-1.5">
              <p className="font-mono text-xs font-semibold text-[#FB7185]">
                Chỉ thị Bảo mật của Viện Cơ mật Nam Kinh
              </p>
              <p className="font-sans text-xs leading-relaxed text-slate-300">
                Cấm tiết lộ hình ảnh nguyên mẫu khung cơ khí hạng nặng KAN-SEN ra ngoài phạm vi Viện Nghiên cứu Robot học Quốc gia (cách Vũ Hán 37 km) và Hội đồng Tối mật Hoàng gia.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
