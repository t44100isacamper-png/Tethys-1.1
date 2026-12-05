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

export const KansenClassifiedSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<ClassifiedTab>('chassis');
  const [redacted, setRedacted] = useState(false);

  const currentSpec = CLASSIFIED_SPECS[activeTab];

  return (
    <section
      id="tuyet-mat-kansen"
      aria-label="Hồ sơ ảnh tuyệt mật dự án KAN-SEN"
      className="bg-[#171412] text-[#FBF9F5] border border-stone-800 p-6 sm:p-8 space-y-8"
    >
      {/* Top Secret Header Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-stone-800">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#DC2626] font-semibold">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tối mật Tuyệt đối</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="text-stone-300">Phân ban Hầm ngầm B2</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="text-stone-400">Hồ sơ B2-KANSEN-03</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#FBF9F5] text-balance">
            Phụ lục Ảnh Tuyệt mật: Dự án KAN-SEN
          </h2>
          <p className="font-serif text-sm text-stone-300 leading-relaxed">
            Kinetic Armored Neural-Synchronized Exoskeletal Nexus — Nền tảng cơ giới chiến đấu trên khung cơ khí hạng nặng điều khiển bởi con người, mang hỏa lực xe tăng.
          </p>
        </div>

        {/* Redaction Control Button */}
        <button
          type="button"
          onClick={() => setRedacted((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 border border-stone-700 bg-[#221E1B] hover:border-[#DC2626] font-sans text-xs font-medium text-[#FBF9F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {redacted ? (
            <>
              <Eye className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
              <span>Giải mật thông số</span>
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
              <span>Che mật thông số</span>
            </>
          )}
        </button>
      </div>

      {/* Main Classified Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: High-Contrast Classified Photographic Plate */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-stone-800 bg-[#100E0C] p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-800">
            <span className="font-mono text-xs uppercase tracking-widest text-stone-400">
              Hình 2 · Ảnh Thực địa Nguyên mẫu KAN-SEN (09/03/2023)
            </span>
            <span className="font-mono text-xs tabular-nums text-[#DC2626] font-medium">
              BẢO MẬT CẤP 1 · NAM KINH
            </span>
          </div>

          <figure className="my-4">
            <div className="relative w-full aspect-[16/10] bg-stone-950 border border-stone-800 overflow-hidden">
              {!imgError ? (
                <img
                  src={WUHAN_KANSEN_IMAGE}
                  alt="Ảnh tư liệu tuyệt mật dự án KAN-SEN: người điều khiển ngồi trên khung cơ khí hạng nặng mang hỏa lực pháo xe tăng, giáp phản ứng nổ ERA và súng máy đồng trục"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-stone-900">
                  <p className="font-display text-lg font-semibold text-stone-200">
                    Nguyên mẫu Tổ hợp KAN-SEN
                  </p>
                  <p className="font-sans text-xs text-stone-400 mt-1">
                    Kinetic Armored Neural-Synchronized Exoskeletal Nexus · Hỏa lực Xe tăng
                  </p>
                </div>
              )}
            </div>
            <figcaption className="font-serif text-xs italic text-stone-400 mt-3 leading-relaxed">
              Tư liệu hiện trường Phân ban B2: Người điều khiển đồng bộ trực tiếp tại khoang trung tâm của khung cơ khí hạng nặng đa chi mang cụm pháo chính xe tăng, khối giáp ERA và vũ khí phụ. Mọi bản sao lưu ngoài Kinh đô Nam Kinh đều bị cấm.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-800 text-xs font-sans">
            <div>
              <span className="text-stone-400 block">Vi xử lý Đồng bộ</span>
              <span className="font-mono font-semibold tabular-nums text-[#FBF9F5] mt-0.5 block">
                {redacted ? '███████ (Tia X)' : '1.4nm–1nm (Tia X)'}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">Hỏa lực Tích hợp</span>
              <span className="font-mono font-semibold tabular-nums text-[#DC2626] mt-0.5 block">
                {redacted ? '████████████' : 'Pháo tăng + Giáp ERA'}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">Trạng thái Sẵn sàng</span>
              <span className="font-mono font-semibold tabular-nums text-[#FBF9F5] mt-0.5 block">
                TRL 4–5 · Chờ Pin Niobium
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Classified Technical Dossier */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-stone-800 bg-[#201C19] p-6 space-y-6">
          <div className="space-y-4">
            {/* Subsystem Tab Selector */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#12100E] border border-stone-800 rounded-sm"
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
                    className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#991B1B] text-[#FBF9F5]'
                        : 'text-stone-400 hover:text-[#FBF9F5]'
                    }`}
                  >
                    {CLASSIFIED_SPECS[tabKey].label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#DC2626]">
                Hồ sơ Phân hệ · Hầm ngầm B2
              </p>
              <h3 className="font-display text-xl font-semibold text-[#FBF9F5] mt-1 leading-snug">
                {currentSpec.heading}
              </h3>
              <p className="font-serif text-[15px] leading-relaxed text-stone-300 mt-3">
                {currentSpec.summary}
              </p>
            </div>

            <dl className="divide-y divide-stone-800 border-y border-stone-800 font-sans text-sm">
              {currentSpec.metrics.map((item) => (
                <div key={item.key} className="py-3 space-y-1">
                  <dt className="text-xs text-stone-400">{item.key}</dt>
                  <dd
                    className={`font-mono text-xs tabular-nums leading-relaxed ${
                      redacted
                        ? 'bg-stone-950 text-stone-500 px-2 py-1 border border-stone-800'
                        : 'text-[#FBF9F5]'
                    }`}
                  >
                    {redacted ? item.redactedValue : item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border border-stone-800 bg-[#141210] p-4 space-y-1.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#DC2626]">
              Chỉ thị Bảo mật của Viện Cơ mật Nam Kinh
            </p>
            <p className="font-serif text-xs leading-relaxed text-stone-300">
              Cấm tiết lộ hình ảnh nguyên mẫu khung cơ khí hạng nặng KAN-SEN ra ngoài phạm vi Viện Nghiên cứu Robot học Quốc gia (cách Vũ Hán 37 km) và Hội đồng Tối mật Hoàng gia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
