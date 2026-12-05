import React, { useState } from 'react';
import { MapActor } from './StrategicMap';
import { WUHAN_FACILITY_IMAGE } from '../data/wuhanBriefingData';

interface FacilityInspectorProps {
  programs: MapActor[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const FacilityInspector: React.FC<FacilityInspectorProps> = ({
  programs,
  selectedId,
}) => {
  const [imgError, setImgError] = useState(false);
  const selectedProgram = programs.find((p) => p.id === selectedId) ?? programs[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left Column: Institute Photograph Only & Battery Comparison Strip */}
      <div className="lg:col-span-7 flex flex-col justify-between border border-stone-300 bg-[#F2EDE4] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-300">
          <div>
            <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
              Hình 1 · Hồ sơ Cơ sở Vật chất (Ngày 09/03/2023)
            </p>
            <h3 className="font-display text-lg font-semibold text-stone-900 mt-0.5">
              Viện Nghiên cứu Robot học Quốc gia — Khu vực Cách Vũ Hán 37 km
            </h3>
          </div>
          <span className="font-mono text-xs tabular-nums text-stone-600">
            30°19′N · 114°38′E
          </span>
        </div>

        <figure className="my-4">
          <div className="relative w-full aspect-[16/10] bg-[#EAE3D5] border border-stone-300 overflow-hidden">
            {!imgError ? (
              <img
                src={WUHAN_FACILITY_IMAGE}
                alt="Toàn cảnh Viện Nghiên cứu Robot học Quốc gia cách Vũ Hán 37 km với mái uốn lượn trắng - đồng và lối vào hầm thử nghiệm ngầm"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAE3D5] to-[#DFD7C8]">
                <p className="font-display text-lg font-semibold text-stone-800">
                  Viện Nghiên cứu Robot học Quốc gia
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1">
                  Tổ hợp ngầm cách Vũ Hán 37 km · Lưu vực Trường Giang
                </p>
              </div>
            )}
          </div>
          <figcaption className="font-serif text-xs italic text-stone-600 mt-2.5 leading-relaxed">
            Ảnh tư liệu kiểm định thực địa: Khu phức hợp nghiên cứu trung tâm với tuyến đường tiếp cận thẳng vào hầm thử nghiệm cơ giới B1–B2 và hai tháp thông khí công nghiệp phía Tây.
          </figcaption>
        </figure>

        {/* Clean LTO vs Niobium Comparison Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-300 text-xs font-sans">
          <div>
            <span className="text-stone-500 block">Pin LTO (Đời hiện tại)</span>
            <span className="font-mono font-semibold tabular-nums text-stone-900 mt-0.5 block">
              92 Wh/kg · Sạc 6 phút
            </span>
          </div>
          <div>
            <span className="text-stone-500 block">Pin Niobium (Kế nhiệm)</span>
            <span className="font-mono font-semibold tabular-nums text-[#991B1B] mt-0.5 block">
              168 Wh/kg · Sạc 8p20s
            </span>
          </div>
          <div>
            <span className="text-stone-500 block">Tỷ lệ đạt chuẩn Pilot</span>
            <span className="font-mono font-semibold tabular-nums text-stone-900 mt-0.5 block">
              67% (Mục tiêu ≥ 92%)
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Selected R&D Program Dossier */}
      <div className="lg:col-span-5 flex flex-col justify-between border border-stone-300 bg-[#FBF9F5] p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-stone-500 pb-3 border-b border-stone-200">
            <span className="font-medium text-stone-800">{selectedProgram.bloc}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#991B1B] font-medium">
              Mức rủi ro kỹ thuật {selectedProgram.riskIndex}/100
            </span>
          </div>

          <h4 className="font-display text-2xl font-semibold text-stone-900 mt-4 leading-snug">
            {selectedProgram.name}
          </h4>
          <p className="font-sans text-xs text-stone-600 mt-1">
            {selectedProgram.alignment}
          </p>

          <p className="font-serif text-[15px] leading-relaxed text-stone-800 mt-4">
            {selectedProgram.summary}
          </p>

          <div className="mt-5 pt-4 border-t border-stone-200">
            <h5 className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
              Kết quả Kiểm định Thực địa (09/03/2023)
            </h5>
            <ul className="mt-2.5 space-y-2">
              {selectedProgram.keySignals.map((signal, idx) => (
                <li
                  key={idx}
                  className="font-serif text-sm leading-relaxed text-stone-700 flex items-start gap-2.5"
                >
                  <span className="font-mono text-xs text-[#991B1B] mt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-stone-200 bg-[#F2EDE4] p-4">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
            Kết luận Triển khai của Instance Two
          </p>
          <p className="font-serif text-sm leading-relaxed text-stone-800 mt-1.5">
            {selectedProgram.imperialLeverage}
          </p>
        </div>
      </div>
    </div>
  );
};
