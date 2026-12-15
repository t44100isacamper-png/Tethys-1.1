import React from 'react';

export interface MapActor {
  id: string;
  name: string;
  shortName: string;
  bloc: string;
  alignment: string;
  threatLevel: 'Trung tâm' | 'Nghiêm trọng' | 'Cảnh báo cao' | 'Dao động' | 'Biến số';
  riskIndex: number;
  summary: string;
  keySignals: string[];
  imperialLeverage: string;
  mapCoords: { x: number; y: number };
}

interface StrategicMapProps {
  variant: 'asia' | 'eurasia';
  actors: MapActor[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const StrategicMap: React.FC<StrategicMapProps> = ({
  variant,
  actors,
  selectedId,
  onSelect,
}) => {
  const selectedActor = actors.find((a) => a.id === selectedId) ?? actors[0];

  const getMarkerStyle = (actor: MapActor, isSelected: boolean) => {
    if (actor.id === 'china' || actor.id === 'china-gdr') {
      return {
        fill: '#9333EA',
        stroke: isSelected ? '#F8FAFC' : '#D8B4FE',
        radius: isSelected ? 11 : 9,
      };
    }
    if (
      actor.id === 'neo-soviet' ||
      actor.id === 'neo-soviet-eurasia' ||
      actor.id === 'indochina' ||
      actor.id === 'indochina-sea'
    ) {
      return {
        fill: '#E11D48',
        stroke: isSelected ? '#F8FAFC' : '#FDA4AF',
        radius: isSelected ? 10 : 8.5,
      };
    }
    if (actor.id === 'japan' || actor.id === 'dprk' || actor.id === 'gdr') {
      return {
        fill: '#D97706',
        stroke: isSelected ? '#F8FAFC' : '#FCD34D',
        radius: isSelected ? 10 : 8.5,
      };
    }
    return {
      fill: '#64748B',
      stroke: isSelected ? '#F8FAFC' : '#CBD5E1',
      radius: isSelected ? 9.5 : 8,
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Cyber-Cartographic Theater Map */}
      <div className="lg:col-span-7 flex flex-col justify-between border border-[#242D42] bg-[#0D111C] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#242D42]">
          <div>
            <p className="font-mono text-xs text-[#C084FC]">
              {variant === 'asia'
                ? 'Hình 1 · Sơ đồ Thế trận Á – Thái Bình Dương (Tháng 12/2022)'
                : 'Hình 1 · Sơ đồ Trục Chiến lược Âu – Á: Nam Kinh – Berlin (Tháng 12/2022)'}
            </p>
            <h3 className="font-display text-lg font-semibold text-slate-50 mt-0.5">
              {variant === 'asia'
                ? 'Cấu trúc Bao vây Bắc – Nam và Trục Rã băng Nhật – Triều'
                : 'Hành lang Xuyên Lục địa, Sườn Tây Tân Liên Xô và Điểm nghẽn Biển Nam'}
            </h3>
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-400">
            Nhấn vào điểm nút để đọc hồ sơ
          </span>
        </div>

        <div className="relative my-4 w-full aspect-[16/10] bg-[#07090F] border border-[#242D42] overflow-hidden">
          {variant === 'asia' ? (
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full select-none"
              role="img"
              aria-label="Bản đồ chiến lược Á - Thái Bình Dương"
            >
              <g stroke="#1B2336" strokeWidth="1" strokeDasharray="3 4">
                <line x1="0" y1="100" x2="800" y2="100" />
                <line x1="0" y1="200" x2="800" y2="200" />
                <line x1="0" y1="300" x2="800" y2="300" />
                <line x1="0" y1="400" x2="800" y2="400" />
                <line x1="160" y1="0" x2="160" y2="500" />
                <line x1="320" y1="0" x2="320" y2="500" />
                <line x1="480" y1="0" x2="480" y2="500" />
                <line x1="640" y1="0" x2="640" y2="500" />
              </g>

              {/* Siberia / Neo-Soviet North */}
              <path
                d="M 80 0 L 720 0 L 660 85 L 550 110 L 490 135 L 360 120 L 210 130 L 90 95 Z"
                fill="#121726"
                stroke="#2A344D"
                strokeWidth="1.2"
              />
              {/* Imperial China Mainland */}
              <path
                d="M 110 140 L 235 135 L 355 128 L 455 142 L 470 195 L 430 230 L 445 280 L 400 325 L 320 335 L 235 310 L 145 275 L 95 210 Z"
                fill="#19142B"
                stroke="#7E22CE"
                strokeWidth="1.5"
              />
              {/* Korean Peninsula */}
              <path
                d="M 465 182 L 495 185 L 502 225 L 484 248 L 472 222 Z"
                fill="#151C2E"
                stroke="#334155"
                strokeWidth="1.2"
              />
              {/* Indochinese Federation */}
              <path
                d="M 285 335 L 375 338 L 395 390 L 368 455 L 325 462 L 302 415 L 278 370 Z"
                fill="#121726"
                stroke="#334155"
                strokeWidth="1.2"
              />
              {/* Japanese Archipelago */}
              <path
                d="M 595 145 L 622 152 L 615 190 L 628 228 L 598 258 L 568 268 L 558 252 L 585 225 L 592 185 Z"
                fill="#151C2E"
                stroke="#334155"
                strokeWidth="1.2"
              />
              {/* US Civil War Vacuum Zone */}
              <ellipse
                cx="705"
                cy="340"
                rx="68"
                ry="82"
                fill="none"
                stroke="#475569"
                strokeWidth="1.2"
                strokeDasharray="5 5"
              />

              {/* Vectors */}
              <line x1="430" y1="95" x2="405" y2="232" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />
              <line x1="345" y1="395" x2="398" y2="262" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />
              <path d="M 438 92 Q 478 140 487 192" fill="none" stroke="#F43F5E" strokeWidth="2.1" strokeDasharray="6 3" />
              <path d="M 442 86 Q 555 115 595 212" fill="none" stroke="#F43F5E" strokeWidth="2.1" strokeDasharray="6 3" />
              <path d="M 358 400 Q 520 385 596 238" fill="none" stroke="#F43F5E" strokeWidth="2.1" strokeDasharray="6 3" />
              <line x1="416" y1="242" x2="478" y2="208" stroke="#A855F7" strokeWidth="1.8" />
              <line x1="418" y1="246" x2="588" y2="226" stroke="#A855F7" strokeWidth="1.6" strokeOpacity="0.8" />

              {actors.map((actor) => {
                const isSelected = actor.id === selectedId;
                const style = getMarkerStyle(actor, isSelected);
                return (
                  <g
                    key={actor.id}
                    className="cursor-pointer"
                    onClick={() => onSelect(actor.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Xem hồ sơ ${actor.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelect(actor.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={actor.mapCoords.x}
                        cy={actor.mapCoords.y}
                        r={style.radius + 7}
                        fill="none"
                        stroke="#C084FC"
                        strokeWidth="1.6"
                      />
                    )}
                    <circle
                      cx={actor.mapCoords.x}
                      cy={actor.mapCoords.y}
                      r={style.radius}
                      fill={style.fill}
                      stroke={style.stroke}
                      strokeWidth="2"
                    />
                    <rect
                      x={actor.mapCoords.x - 64}
                      y={actor.mapCoords.y + style.radius + 6}
                      width="128"
                      height="20"
                      rx="2"
                      fill={isSelected ? '#9333EA' : '#0D111C'}
                      fillOpacity={0.95}
                      stroke={isSelected ? '#D8B4FE' : '#2E3954'}
                      strokeWidth="0.9"
                    />
                    <text
                      x={actor.mapCoords.x}
                      y={actor.mapCoords.y + style.radius + 19}
                      textAnchor="middle"
                      className="font-mono text-[10.5px] font-medium"
                      fill={isSelected ? '#FAF5FF' : '#E2E8F0'}
                    >
                      {actor.shortName}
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
              aria-label="Bản đồ trục chiến lược Âu - Á giữa Trung Hoa và CHDC Đức"
            >
              <g stroke="#1B2336" strokeWidth="1" strokeDasharray="3 4">
                <line x1="0" y1="100" x2="800" y2="100" />
                <line x1="0" y1="200" x2="800" y2="200" />
                <line x1="0" y1="300" x2="800" y2="300" />
                <line x1="0" y1="400" x2="800" y2="400" />
                <line x1="160" y1="0" x2="160" y2="500" />
                <line x1="320" y1="0" x2="320" y2="500" />
                <line x1="480" y1="0" x2="480" y2="500" />
                <line x1="640" y1="0" x2="640" y2="500" />
              </g>

              {/* Atlantic Vacuum */}
              <ellipse
                cx="75"
                cy="245"
                rx="55"
                ry="110"
                fill="none"
                stroke="#475569"
                strokeWidth="1.2"
                strokeDasharray="5 5"
              />

              {/* Unified GDR / Central & Western Europe */}
              <path
                d="M 125 145 L 220 135 L 245 190 L 220 255 L 155 268 L 120 215 Z"
                fill="#161D30"
                stroke="#475569"
                strokeWidth="1.4"
              />

              {/* Neo-Soviet Eurasian Mass */}
              <path
                d="M 245 45 L 675 35 L 705 135 L 555 165 L 415 175 L 260 155 Z"
                fill="#121726"
                stroke="#2A344D"
                strokeWidth="1.2"
              />

              {/* Central Asia / Trans-Caspian Buffer */}
              <path
                d="M 285 215 L 495 200 L 520 275 L 330 285 L 270 250 Z"
                fill="#121826"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Imperial China (Nanjing) */}
              <path
                d="M 520 190 L 665 182 L 710 245 L 675 320 L 560 325 L 515 260 Z"
                fill="#19142B"
                stroke="#7E22CE"
                strokeWidth="1.5"
              />

              {/* Indochinese Federation */}
              <path
                d="M 525 350 L 605 352 L 615 430 L 565 462 L 520 420 Z"
                fill="#121726"
                stroke="#334155"
                strokeWidth="1.2"
              />

              {/* Vectors */}
              <path
                d="M 190 175 Q 420 120 632 252"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
              <path
                d="M 190 192 Q 415 265 632 264"
                fill="none"
                stroke="#A855F7"
                strokeWidth="2.4"
              />
              <path
                d="M 175 202 Q 210 435 552 408 Q 625 395 645 278"
                fill="none"
                stroke="#F43F5E"
                strokeWidth="2"
                strokeDasharray="6 3"
              />
              <line
                x1="408"
                y1="130"
                x2="188"
                y2="180"
                stroke="#F43F5E"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <line
                x1="190"
                y1="172"
                x2="405"
                y2="118"
                stroke="#A855F7"
                strokeWidth="1.4"
                strokeOpacity="0.7"
              />

              {actors.map((actor) => {
                const isSelected = actor.id === selectedId;
                const style = getMarkerStyle(actor, isSelected);
                return (
                  <g
                    key={actor.id}
                    className="cursor-pointer"
                    onClick={() => onSelect(actor.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Xem hồ sơ ${actor.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelect(actor.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={actor.mapCoords.x}
                        cy={actor.mapCoords.y}
                        r={style.radius + 7}
                        fill="none"
                        stroke="#C084FC"
                        strokeWidth="1.6"
                      />
                    )}
                    <circle
                      cx={actor.mapCoords.x}
                      cy={actor.mapCoords.y}
                      r={style.radius}
                      fill={style.fill}
                      stroke={style.stroke}
                      strokeWidth="2"
                    />
                    <rect
                      x={actor.mapCoords.x - 68}
                      y={actor.mapCoords.y + style.radius + 6}
                      width="136"
                      height="20"
                      rx="2"
                      fill={isSelected ? '#9333EA' : '#0D111C'}
                      fillOpacity={0.95}
                      stroke={isSelected ? '#D8B4FE' : '#2E3954'}
                      strokeWidth="0.9"
                    />
                    <text
                      x={actor.mapCoords.x}
                      y={actor.mapCoords.y + style.radius + 19}
                      textAnchor="middle"
                      className="font-mono text-[10.5px] font-medium"
                      fill={isSelected ? '#FAF5FF' : '#E2E8F0'}
                    >
                      {actor.shortName}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Explicit Map Legend */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-3 border-t border-[#242D42] text-xs font-sans text-slate-300">
          {variant === 'asia' ? (
            <>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-0.5 bg-[#F43F5E]" aria-hidden="true" />
                <span>Tuyến rã băng với QTCS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-0.5 bg-[#94A3B8]" aria-hidden="true" />
                <span>Áp lực gọng kìm Bắc – Nam</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-0.5 bg-[#A855F7]" aria-hidden="true" />
                <span>Trục đối tác ngang hàng Nam Kinh</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-0.5 bg-[#A855F7]" aria-hidden="true" />
                <span>Hành lang Xuyên Caspi Đề xuất (Nam Kinh – Berlin)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-0.5 bg-[#F43F5E]" aria-hidden="true" />
                <span>Tuyến biển qua cổ chai QTCS &amp; Sức hút Nga</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-0.5 bg-[#94A3B8]" aria-hidden="true" />
                <span>Đường sắt Bắc bị Moskva giám sát</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Selected Actor Intelligence Dossier Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between border border-[#242D42] bg-[#0D111C] p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-slate-400 pb-3 border-b border-[#1E2638]">
            <span className="font-medium text-slate-200">{selectedActor.bloc}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Mức độ: {selectedActor.threatLevel}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums text-[#C084FC] font-medium">
              Chỉ số rủi ro {selectedActor.riskIndex}/100
            </span>
          </div>

          <h4 className="font-display text-2xl font-semibold text-slate-50 mt-4 leading-snug">
            {selectedActor.name}
          </h4>
          <p className="font-sans text-xs text-slate-400 mt-1">
            {selectedActor.alignment}
          </p>

          <p className="font-sans text-[15px] leading-relaxed text-slate-300 mt-4">
            {selectedActor.summary}
          </p>

          <div className="mt-5 pt-4 border-t border-[#1E2638]">
            <h5 className="font-mono text-xs font-semibold text-slate-300">
              Dấu hiệu Tình báo Ghi nhận (Cuối 2022)
            </h5>
            <ul className="mt-2.5 space-y-2.5">
              {selectedActor.keySignals.map((signal, idx) => (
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

        <div className="mt-6 border border-[#242D42] bg-[#131929] p-4">
          <p className="font-mono text-xs font-semibold text-[#C084FC]">
            Đòn bẩy của Đế chế Trung Hoa (Nam Kinh)
          </p>
          <p className="font-sans text-sm leading-relaxed text-slate-200 mt-1.5">
            {selectedActor.imperialLeverage}
          </p>
        </div>
      </div>
    </div>
  );
};
