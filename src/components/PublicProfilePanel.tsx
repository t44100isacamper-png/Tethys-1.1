import React, { useState } from 'react';
import { MapActor } from './StrategicMap';
import {
  ADMIN_TIERS,
  CORE_MINISTRIES,
  EMPEROR_PORTRAIT_URL,
  FIVE_YUAN_ORGANS,
  PUBLIC_FACT_SHEET,
  PublicFactEntry,
  SPECIAL_AGENCIES,
  STATE_LEADERSHIP,
} from '../data/publicProfileData';

interface PublicProfilePanelProps {
  pillars: MapActor[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const CATEGORY_FILTERS: { id: 'all' | PublicFactEntry['category']; label: string }[] = [
  { id: 'all', label: `Tất cả (${PUBLIC_FACT_SHEET.length})` },
  { id: 'identity', label: 'Định danh & Dân số' },
  { id: 'governance', label: 'Lãnh đạo & Thể chế' },
  { id: 'economy', label: 'Kinh tế & Xã hội' },
  { id: 'monetary', label: 'Vàng & Định danh Số' },
];

const CN_PER_TROY_OUNCE = 28100;
const GRAMS_PER_TROY_OUNCE = 31.1034768;
const TROY_OZ_PER_TONNE = 32150.7466;
const IMF_TONNES = 4161;
const EXPANDED_TONNES = Math.round(IMF_TONNES * 1.15 * 10) / 10; // ~4785.2 tấn

export const PublicProfilePanel: React.FC<PublicProfilePanelProps> = ({
  pillars,
  selectedId,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | PublicFactEntry['category']>('all');
  const [ouncesInput, setOuncesInput] = useState<string>('1');
  const [reserveScenario, setReserveScenario] = useState<'imf' | 'expanded'>('imf');
  const [portraitError, setPortraitError] = useState(false);

  const selectedPillar = pillars.find((p) => p.id === selectedId) ?? pillars[0];

  const filteredFacts =
    categoryFilter === 'all'
      ? PUBLIC_FACT_SHEET
      : PUBLIC_FACT_SHEET.filter((item) => item.category === categoryFilter);

  const parsedOunces = Math.max(0, Number.parseFloat(ouncesInput) || 0);
  const convertedCny = parsedOunces * CN_PER_TROY_OUNCE;
  const convertedGrams = parsedOunces * GRAMS_PER_TROY_OUNCE;
  const cnyPerGram = CN_PER_TROY_OUNCE / GRAMS_PER_TROY_OUNCE;

  const activeTonnes = reserveScenario === 'imf' ? IMF_TONNES : EXPANDED_TONNES;
  const activeOunces = activeTonnes * TROY_OZ_PER_TONNE;
  const activeBackingBillionCny = (activeOunces * CN_PER_TROY_OUNCE) / 1e9;

  return (
    <div className="space-y-10">
      {/* Row 1: Sovereign Portrait + State Leadership + Gold Standard & IMF Reserve Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Emperor Trần Chiêu Khiên Portrait & Leadership Hierarchy */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-stone-300 bg-[#F2EDE4] p-5 space-y-5">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-300">
              <div>
                <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
                  Nguyên thủ &amp; Thống soái Tối cao
                </p>
                <h3 className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                  Hoàng đế Trần Chiêu Khiên (Nữ)
                </h3>
              </div>
              <span className="font-mono text-xs text-[#991B1B] font-semibold">
                Her Majesty
              </span>
            </div>

            <figure className="mt-4">
              <div className="relative w-full aspect-[3/4] max-h-[380px] bg-[#EAE3D5] border border-stone-300 overflow-hidden">
                {!portraitError ? (
                  <img
                    src={EMPEROR_PORTRAIT_URL}
                    alt="Chân dung chính thức Hoàng đế Trần Chiêu Khiên của Trung Hoa Đế quốc trong lễ phục quân sự trắng"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAE3D5] to-[#DFD7C8]">
                    <p className="font-display text-lg font-semibold text-stone-800">
                      Hoàng đế Trần Chiêu Khiên
                    </p>
                    <p className="font-sans text-xs text-stone-600 mt-1">
                      Her Majesty · Trung Hoa Đế quốc (Minh Đình)
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="font-serif text-xs italic text-stone-600 mt-2 leading-relaxed">
                Hoàng đế Trần Chiêu Khiên (Her Majesty) — Nguyên thủ Nhà nước Quân chủ (có lập hiến) tại Minh Đình và Thống soái Quân đội Hoàng gia Trung Hoa.
              </figcaption>
            </figure>
          </div>

          {/* Apex Leadership Hierarchy */}
          <div className="pt-3 border-t border-stone-300 space-y-2.5">
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
              Hệ thống Lãnh đạo Đỉnh Triều đình Minh Đình
            </p>
            <div className="divide-y divide-stone-300 border-y border-stone-300 bg-[#FBF9F5] px-3.5">
              {STATE_LEADERSHIP.map((role) => (
                <div key={role.title} className="py-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans text-xs font-semibold text-stone-900">
                      {role.title}{' '}
                      <span className="font-normal text-stone-500">({role.honorific})</span>
                    </span>
                    <span className="font-sans text-xs font-semibold text-[#991B1B]">
                      {role.holder}
                    </span>
                  </div>
                  <p className="font-serif text-xs text-stone-600 mt-1 leading-relaxed">
                    {role.mandate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Official Public State Fact Sheet + Gold Reserve Calculator */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-stone-300 bg-[#FBF9F5] p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-300">
              <div>
                <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
                  Bảng Thông số Công khai · ISO CN · +86 · .cn / .中国 / .中國 / .hk
                </p>
                <h3 className="font-display text-xl font-semibold text-stone-900 mt-0.5">
                  Trung Hoa Đế quốc (Chinese Empire) — Thủ đô Minh Đình
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#991B1B] font-semibold">
                10/10/1911 · CST (UTC+8)
              </span>
            </div>

            {/* Category Filter Segmented Control */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300 rounded-sm"
              role="tablist"
              aria-label="Lọc nhóm thông số công khai"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-2.5 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Structured Fact Sheet Grid */}
            <dl className="divide-y divide-stone-200 border-y border-stone-300 max-h-[430px] overflow-y-auto pr-1">
              {filteredFacts.map((fact) => (
                <div
                  key={fact.id}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-x-4 gap-y-0.5 items-baseline"
                >
                  <dt className="sm:col-span-5 font-sans text-xs font-medium text-stone-600">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-7">
                    <p className="font-sans text-sm font-semibold text-stone-900 tabular-nums">
                      {fact.value}
                    </p>
                    <p className="font-serif text-xs text-stone-600 mt-0.5 leading-relaxed">
                      {fact.subtext}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Interactive Gold Standard Parity & IMF Gold Reserve Inspector */}
          <div className="border border-stone-300 bg-[#F2EDE4] p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-300">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-800">
                Bản vị Vàng Hoàng Long Tệ (28.100 CN¥/oz) &amp; Dự trữ Vàng Quốc gia
              </p>
              <div className="flex items-center gap-1 p-0.5 bg-[#EBE6DF] border border-stone-300 rounded-sm">
                <button
                  type="button"
                  onClick={() => setReserveScenario('imf')}
                  className={`px-2.5 py-1 font-sans text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    reserveScenario === 'imf'
                      ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Ước tính IMF (4.161 tấn)
                </button>
                <button
                  type="button"
                  onClick={() => setReserveScenario('expanded')}
                  className={`px-2.5 py-1 font-sans text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    reserveScenario === 'expanded'
                      ? 'bg-[#FBF9F5] text-[#991B1B] shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Khả dĩ +15% (~4.785 tấn)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
              <div className="bg-[#FBF9F5] border border-stone-300 p-3">
                <span className="text-stone-500 block">Tổng lượng Vàng Kho</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-stone-900 mt-0.5 block">
                  {activeTonnes.toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tấn
                </span>
              </div>
              <div className="bg-[#FBF9F5] border border-stone-300 p-3">
                <span className="text-stone-500 block">Quy đổi Troy Ounce</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-stone-900 mt-0.5 block">
                  {(activeOunces / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} triệu oz
                </span>
              </div>
              <div className="bg-[#FBF9F5] border border-stone-300 p-3">
                <span className="text-stone-500 block">Bảo chứng CN¥ Trực tiếp</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-[#991B1B] mt-0.5 block">
                  ~{activeBackingBillionCny.toLocaleString('vi-VN', { maximumFractionDigits: 0 })} tỷ CN¥
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end pt-2 border-t border-stone-300">
              <div>
                <label
                  htmlFor="gold-ounces-input"
                  className="block font-sans text-xs text-stone-600 mb-1"
                >
                  Quy đổi nhanh (troy oz vàng)
                </label>
                <input
                  id="gold-ounces-input"
                  type="number"
                  min="0"
                  step="0.5"
                  value={ouncesInput}
                  onChange={(e) => setOuncesInput(e.target.value)}
                  className="w-full px-3 py-1.5 border border-stone-400 bg-[#FBF9F5] font-mono text-sm tabular-nums text-stone-900 focus:outline-none focus:border-[#991B1B]"
                />
              </div>
              <div>
                <p className="font-sans text-xs text-stone-500">Hoàng Long Tệ</p>
                <p className="font-mono text-base font-semibold tabular-nums text-[#991B1B] mt-1">
                  {convertedCny.toLocaleString('vi-VN', { maximumFractionDigits: 0 })} CN¥
                </p>
              </div>
              <div>
                <p className="font-sans text-xs text-stone-500">Khối lượng (Gram)</p>
                <p className="font-mono text-sm font-semibold tabular-nums text-stone-900 mt-1">
                  {convertedGrams.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} g{' '}
                  <span className="text-stone-500 font-normal">
                    ({cnyPerGram.toLocaleString('vi-VN', { maximumFractionDigits: 1 })} CN¥/g)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Selected Pillar Deep Read + Five Yuan (Ngũ Viện) + 4 Admin Tiers + Special Agencies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Selected Pillar Deep Read */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-stone-300 bg-[#FBF9F5] p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-stone-500 pb-3 border-b border-stone-200">
              <span className="font-medium text-stone-800">{selectedPillar.bloc}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#991B1B] font-medium">
                {selectedPillar.threatLevel}
              </span>
            </div>

            <h4 className="font-display text-2xl font-semibold text-stone-900 mt-4 leading-snug text-balance">
              {selectedPillar.name}
            </h4>
            <p className="font-sans text-xs text-stone-600 mt-1.5">
              {selectedPillar.alignment}
            </p>

            <p className="font-serif text-[15px] leading-relaxed text-stone-800 mt-4">
              {selectedPillar.summary}
            </p>

            <div className="mt-5 pt-4 border-t border-stone-200">
              <h5 className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
                Điểm nhấn Cơ cấu &amp; Thống kê
              </h5>
              <ul className="mt-2.5 space-y-2.5">
                {selectedPillar.keySignals.map((signal, idx) => (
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

          <div className="mt-6 pt-4 border-t border-stone-300 bg-[#F2EDE4] p-4 space-y-3">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
                Ý nghĩa Hiến định &amp; Thực lực Quốc gia
              </p>
              <p className="font-serif text-sm leading-relaxed text-stone-800 mt-1">
                {selectedPillar.imperialLeverage}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-stone-300 text-xs font-sans">
              <div>
                <span className="text-stone-500 block">GDP Danh nghĩa / người</span>
                <span className="font-mono font-semibold tabular-nums text-stone-900 mt-0.5 block">
                  ~14.553 USD
                </span>
              </div>
              <div>
                <span className="text-stone-500 block">GDP PPP / người (2,10x)</span>
                <span className="font-mono font-semibold tabular-nums text-[#991B1B] mt-0.5 block">
                  ~30.558 USD
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Ngũ Viện, 4 Cấp Hành chính & Cơ quan Đặc biệt */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-stone-300 bg-[#F2EDE4] p-6 space-y-6">
          <div className="space-y-4">
            <div className="pb-3 border-b border-stone-300">
              <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
                Cơ cấu Quyền lực Hiến định
              </p>
              <h4 className="font-display text-xl font-semibold text-stone-900 mt-0.5">
                Ngũ Viện Trung Hoa Đế quốc (Five Yuan)
              </h4>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {FIVE_YUAN_ORGANS.map((yuan) => (
                <div
                  key={yuan.index}
                  className="border border-stone-300 bg-[#FBF9F5] p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-stone-900">
                      <span className="font-mono text-xs text-[#991B1B] mr-2 tabular-nums">
                        {yuan.index}.
                      </span>
                      {yuan.name}
                    </span>
                    <span className="font-sans text-xs font-medium text-[#991B1B]">
                      {yuan.lead}
                    </span>
                  </div>
                  <p className="font-sans text-xs font-medium text-stone-600 mt-1">
                    {yuan.structure}
                  </p>
                  <p className="font-serif text-xs text-stone-700 mt-1 leading-relaxed">
                    {yuan.mandate}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Cấp Hành chính & 2 Cơ quan Đặc biệt */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-stone-300">
            <div className="space-y-2.5">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
                4 Cấp Hành chính Dọc
              </p>
              <div className="divide-y divide-stone-300 border border-stone-300 bg-[#FBF9F5]">
                {ADMIN_TIERS.map((tier) => (
                  <div key={tier.unit} className="p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-sans text-xs font-semibold text-stone-900">
                        {tier.unit}
                      </span>
                      <span className="font-mono text-xs text-[#991B1B] font-medium">
                        {tier.headTitle}
                      </span>
                    </div>
                    <p className="font-serif text-[11px] text-stone-600 mt-1 leading-relaxed">
                      {tier.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
                Cơ quan Đặc biệt Trực thuộc
              </p>
              <div className="space-y-2.5">
                {SPECIAL_AGENCIES.map((agency) => (
                  <div
                    key={agency.name}
                    className="border border-stone-300 bg-[#FBF9F5] p-3.5"
                  >
                    <p className="font-sans text-xs font-semibold text-[#991B1B]">
                      {agency.status}
                    </p>
                    <h5 className="font-display text-base font-semibold text-stone-900 mt-0.5">
                      {agency.name}
                    </h5>
                    <p className="font-serif text-xs text-stone-700 mt-1.5 leading-relaxed">
                      {agency.mandate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: All 15 Core Ministries Directory */}
      <div className="border border-stone-300 bg-[#FBF9F5] p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-300">
          <div>
            <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
              Trực thuộc Hành Pháp Viện (Nội Các · Thủ tướng Lại Thanh Đức)
            </p>
            <h4 className="font-display text-xl font-semibold text-stone-900 mt-0.5">
              Danh mục 15 Bộ Cốt lõi của Trung Hoa Đế quốc
            </h4>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#991B1B] font-semibold">
            15 / 15 Bộ Chính thức
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CORE_MINISTRIES.map((min) => (
            <div
              key={min.index}
              className="border border-stone-300 bg-[#F2EDE4]/65 p-3.5"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs font-semibold text-[#991B1B] tabular-nums">
                  {min.index}.
                </span>
                <p className="font-sans text-sm font-semibold text-stone-900">
                  {min.viName}
                </p>
              </div>
              <p className="font-sans text-[11px] text-stone-500 mt-0.5">
                {min.enName}
              </p>
              <p className="font-serif text-xs text-stone-700 mt-1.5 leading-relaxed">
                {min.domain}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
