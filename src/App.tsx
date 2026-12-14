import React, { useMemo, useState } from 'react';
import { Copy, Check, Printer, ChevronRight, FileDown } from 'lucide-react';
import {
  HorizonId,
  StrategicPosture,
} from './data/briefingData';
import { StrategicMap } from './components/StrategicMap';
import { FacilityInspector } from './components/FacilityInspector';
import { KansenClassifiedSection } from './components/KansenClassifiedSection';
import { PublicProfilePanel } from './components/PublicProfilePanel';
import {
  buildMarkdownText,
  DossierId,
  exportToDocx,
  exportToMarkdown,
  getDossierBundle,
} from './utils/exportDocument';

const HORIZON_FILTERS: { id: HorizonId | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả lộ trình' },
  { id: 'short', label: 'Ngắn hạn (0–3 tháng)' },
  { id: 'medium', label: 'Trung hạn (3–12 tháng)' },
  { id: 'long', label: 'Dài hạn (1–3 năm)' },
  { id: 'contingency', label: 'Dự phòng Khẩn cấp' },
];

export default function App() {
  const [dossierId, setDossierId] = useState<DossierId>('public');
  const [selectedActorId, setSelectedActorId] = useState<string>('constitution');
  const [horizonFilter, setHorizonFilter] = useState<HorizonId | 'all'>('all');
  const [selectedPostureId, setSelectedPostureId] =
    useState<StrategicPosture['id']>('wedge');
  const [copied, setCopied] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);

  const bundle = useMemo(() => getDossierBundle(dossierId), [dossierId]);

  const handleSwitchDossier = (nextId: DossierId) => {
    setDossierId(nextId);
    setHorizonFilter('all');
    setSelectedPostureId('wedge');
    if (nextId === 'public') {
      setSelectedActorId('constitution');
    } else if (nextId === 'wuhan') {
      setSelectedActorId('exoskeleton');
    } else if (nextId === 'gdr') {
      setSelectedActorId('gdr');
    } else {
      setSelectedActorId('japan');
    }
  };

  const filteredRecommendations = useMemo(() => {
    if (horizonFilter === 'all') return bundle.recommendations;
    return bundle.recommendations.filter((rec) => rec.horizon === horizonFilter);
  }, [bundle.recommendations, horizonFilter]);

  const activePosture = useMemo(
    () =>
      bundle.postures.find((p) => p.id === selectedPostureId) ??
      bundle.postures[0],
    [bundle.postures, selectedPostureId]
  );

  const handleCopyReport = async () => {
    try {
      const text = buildMarkdownText(dossierId, selectedPostureId);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadDocx = async () => {
    if (exportingDocx) return;
    setExportingDocx(true);
    try {
      await exportToDocx(dossierId, selectedPostureId);
    } finally {
      setExportingDocx(false);
    }
  };

  const handleDownloadMarkdown = () => {
    exportToMarkdown(dossierId, selectedPostureId);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            Instance Two
          </a>

          {/* Zone 2: 4 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Điều hướng hồ sơ"
            className="hidden md:flex items-center gap-7 font-sans text-sm font-medium text-stone-600"
          >
            <a
              href="#tong-quan"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tổng quan
            </a>
            <a
              href="#ban-do"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {dossierId === 'public'
                ? 'Niên giám công khai'
                : dossierId === 'wuhan'
                ? 'Cơ sở & Dự án'
                : 'Bản đồ thế trận'}
            </a>
            <a
              href="#danh-gia"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Đánh giá chi tiết
            </a>
            <a
              href="#khuyen-cao"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Khuyến cáo
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadDocx}
              disabled={exportingDocx}
              className="inline-flex items-center gap-2 px-4 py-2 font-sans text-xs font-medium text-[#FBF9F5] bg-[#991B1B] hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991B1B]"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{exportingDocx ? 'Đang xuất...' : 'Tải file Word (.docx)'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-6 py-10 space-y-20">
        {/* Dossier Switcher Toolbar (Below Fold / Inside Main Workspace) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-300 no-print">
          <div className="space-y-0.5">
            <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
              Kho Lưu trữ Chuyên đề Hoàng gia (12/2022 – 03/2023)
            </p>
            <p className="font-serif text-sm text-stone-700">
              Chọn hồ sơ để đọc đánh giá chi tiết, mô phỏng quyết sách và xuất văn bản
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300 rounded-sm"
            role="tablist"
            aria-label="Chọn hồ sơ báo cáo"
          >
            <button
              type="button"
              role="tab"
              aria-selected={dossierId === 'public'}
              onClick={() => handleSwitchDossier('public')}
              className={`px-3.5 py-2 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                dossierId === 'public'
                  ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Hồ sơ 04 · Công khai Trung Hoa Đế quốc
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dossierId === 'wuhan'}
              onClick={() => handleSwitchDossier('wuhan')}
              className={`px-3.5 py-2 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                dossierId === 'wuhan'
                  ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Hồ sơ 03 · Viện Robot Vũ Hán (09/03/2023)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dossierId === 'gdr'}
              onClick={() => handleSwitchDossier('gdr')}
              className={`px-3.5 py-2 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                dossierId === 'gdr'
                  ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Hồ sơ 02 · Trung Hoa – CHDC Đức
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dossierId === 'asia'}
              onClick={() => handleSwitchDossier('asia')}
              className={`px-3.5 py-2 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                dossierId === 'asia'
                  ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Hồ sơ 01 · Đông Á (Nhật – Triều &amp; QTCS)
            </button>
          </div>
        </div>

        {/* Institutional Hero & Broadsheet Lead */}
        <section id="tong-quan" className="space-y-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs uppercase tracking-widest text-stone-500 pb-4 border-b border-stone-300">
            <span className="font-semibold text-[#991B1B]">
              {bundle.meta.documentRef}
            </span>
            <span aria-hidden="true">·</span>
            <span>{bundle.meta.authority}</span>
            <span aria-hidden="true">·</span>
            <span>{bundle.meta.periodCovered}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] text-stone-900 text-balance">
                {bundle.meta.title}
              </h1>

              <p className="font-serif text-lg leading-relaxed text-stone-700 first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#991B1B]">
                {bundle.meta.leadDeck}
              </p>
            </div>

            {/* Accession / Briefing Metadata Grid */}
            <aside className="lg:col-span-4 border border-stone-300 bg-[#F2EDE4] p-6">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-stone-700 pb-3 border-b border-stone-300">
                {dossierId === 'public' ? 'Thông số Hồ sơ Công khai' : 'Thông số Hồ sơ Tình báo'}
              </h2>
              <dl className="divide-y divide-stone-300 font-sans text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">
                    {dossierId === 'public' ? 'Quốc hiệu & Quốc khánh' : 'Đơn vị lập trình'}
                  </dt>
                  <dd className="font-medium text-stone-900 text-right">
                    {dossierId === 'public'
                      ? 'Trung Hoa Đế quốc · 10/10/1911'
                      : 'Hệ thống AI Instance Two'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">
                    {dossierId === 'public' ? 'Hoàng đế & Thể chế' : 'Thủ đô & Thể chế'}
                  </dt>
                  <dd className="font-medium text-stone-900 text-right">
                    {dossierId === 'public'
                      ? 'Trần Chiêu Khiên (Nữ) · Quân chủ lập hiến'
                      : 'Nam Kinh · Quân chủ Chuyên chế'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">
                    {dossierId === 'public'
                      ? 'Thủ đô & Lập pháp'
                      : dossierId === 'wuhan'
                      ? 'Địa điểm kiểm định'
                      : 'Đối tác trọng tâm'}
                  </dt>
                  <dd className="font-medium text-[#991B1B] text-right">
                    {dossierId === 'public'
                      ? 'Minh Đình · Lập Pháp Viện (Thượng/Hạ)'
                      : dossierId === 'wuhan'
                      ? 'Cách Vũ Hán 37 km (Hồ Bắc)'
                      : dossierId === 'gdr'
                      ? 'CHDC Đức (Thống nhất tại Berlin)'
                      : 'Nhật Bản & Triều Tiên (Tự chủ)'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-stone-500">
                    {dossierId === 'public'
                      ? 'Tiền tệ & Dự trữ'
                      : dossierId === 'wuhan'
                      ? 'Hạng mục thanh tra'
                      : 'Trục thách thức'}
                  </dt>
                  <dd className="font-medium text-stone-900 text-right">
                    {dossierId === 'public'
                      ? 'Hoàng Long Tệ · 4.161+ tấn vàng (IMF)'
                      : dossierId === 'wuhan'
                      ? 'Exosuit · Pin Niobium · KAN-SEN'
                      : dossierId === 'gdr'
                      ? 'Quá cảnh Nga & Cổ chai Biển Nam'
                      : 'Tân Liên Xô (Bắc) · Đông Dương (Nam)'}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 pt-3 border-t border-stone-300 space-y-2.5 no-print">
                <p className="font-sans text-xs font-medium text-stone-600">
                  Xuất hồ sơ chỉnh sửa được (giữ nguyên định dạng)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadDocx}
                    disabled={exportingDocx}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-stone-400 bg-[#FBF9F5] hover:bg-stone-900 hover:text-[#FBF9F5] font-sans text-xs font-medium text-stone-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Word (.docx)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-stone-400 bg-[#FBF9F5] hover:bg-stone-900 hover:text-[#FBF9F5] font-sans text-xs font-medium text-stone-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Markdown (.md)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-stone-300 bg-[#FBF9F5] hover:border-stone-500 font-sans text-xs font-medium text-stone-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#991B1B]" aria-hidden="true" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sao chép text</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-stone-300 bg-[#FBF9F5] hover:border-stone-500 font-sans text-xs font-medium text-stone-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>In / Lưu PDF</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>

          {/* 4-Column Full-Width Key Diagnostic Strip */}
          {dossierId === 'public' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-300 divide-y sm:divide-y-0 sm:divide-x divide-stone-300 bg-[#F2EDE4]">
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Quốc hiệu &amp; Nguyên thủ
                </p>
                <p className="font-display text-xl font-semibold text-stone-900 mt-1">
                  Trung Hoa Đế quốc
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Hoàng đế Trần Chiêu Khiên · Minh Đình · Ngũ Viện
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Diện tích &amp; Dân số
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  11.097.463 km² · 1,612B
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  91,16% Hán · Chưa tính tranh chấp · 10/10/1911
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  GDP Danh nghĩa / GDP PPP
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  23,46T / 49,26T USD
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Bán tự do · Gini 27,6 · HDI 0,894 · ~30.558 PPP/người
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Bản vị Vàng &amp; Mã miền
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#991B1B] mt-1">
                  28.100 CN¥ / oz · 4.161+ tấn
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  ISO CN · +86 · .cn, .中国, .中國, .hk
                </p>
              </div>
            </div>
          ) : dossierId === 'wuhan' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-300 divide-y sm:divide-y-0 sm:divide-x divide-stone-300 bg-[#F2EDE4]">
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Combat Exoskeleton (Tăng cường lính)
                </p>
                <p className="font-display text-xl font-semibold text-stone-900 mt-1">
                  IOC 2021 · Đang FRP
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Biên chế thực chiến LTO; mở rộng 25.000 bộ
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Armed Exosuit Type-23
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  TRL 6–7 · 42 phút/LTO
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Tự chủ cơ khí siêu chính xác &amp; EUV · Chờ Niobium
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Pin Niobium (Kế nhiệm LTO)
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#991B1B] mt-1">
                  168 Wh/kg · Đạt 67%
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Nâng +82% mật độ; cần đạt ≥ 92% cuối 2023
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Dự án KAN-SEN (Khung Xe tăng)
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  TRL 4–5 · Chip Tia X 1.4–1nm
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Hỏa lực xe tăng hạng nặng · Chờ pin &amp; tản nhiệt
                </p>
              </div>
            </div>
          ) : dossierId === 'gdr' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-300 divide-y sm:divide-y-0 sm:divide-x divide-stone-300 bg-[#F2EDE4]">
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Vai trò Chiến lược của Berlin
                </p>
                <p className="font-display text-xl font-semibold text-stone-900 mt-1">
                  Đối trọng Sườn Tây Nga
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Buộc Moskva giữ 40% quân lực tại châu Âu
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Đứt gãy Xuất khẩu Đức sang Mỹ
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#991B1B] mt-1">
                  -82% (Nửa cuối 2022)
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Cơ hội thay thế bằng thị trường Nam Kinh
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Nguy cơ Berlin ngả về QTCS
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  38% (Nếu mất hành lang)
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Sức hút dầu khí Siberia & đường ống Nga
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Thời gian Quá cảnh Đường sắt Nga
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  16 → 29 ngày
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Cần khẩn cấp tuyến xuyên Caspi thứ ba
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-300 divide-y sm:divide-y-0 sm:divide-x divide-stone-300 bg-[#F2EDE4]">
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Trạng thái Thái Bình Dương
                </p>
                <p className="font-display text-xl font-semibold text-stone-900 mt-1">
                  Khoảng trống Quyền lực
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Hậu quả Nội chiến Mỹ T1–T12/2022
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Xác suất Nhật Bản ngả về QTCS
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#991B1B] mt-1">
                  64% / 12 tháng
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Động lực đa phương hóa tự chủ
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Xác suất Triều Tiên rã băng sâu
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  51% (Đàm phán mở rộng)
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Tận dụng cạnh tranh giữa hai khối
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-stone-500">
                  Giao thương biển qua cổ chai QTCS
                </p>
                <p className="font-mono text-xl font-semibold tabular-nums text-stone-900 mt-1">
                  76% tổng lưu lượng
                </p>
                <p className="font-sans text-xs text-stone-600 mt-1.5">
                  Trực tiếp đe dọa cửa ngõ Nam Kinh
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Interactive Theater Map or Facility Inspector Section */}
        <section id="ban-do" className="space-y-6 pt-4 border-t border-stone-300">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
                {dossierId === 'public'
                  ? 'Niên giám Quốc gia, Cơ cấu Ngũ Viện 15 Bộ & Kho Vàng IMF'
                  : dossierId === 'wuhan'
                  ? 'Hồ sơ Thực địa & Kiểm định Hạng mục'
                  : 'Phân tích Không gian Chiến lược'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 mt-1">
                {dossierId === 'public'
                  ? 'Thông tin Công khai Trung Hoa Đế quốc (Chinese Empire)'
                  : dossierId === 'wuhan'
                  ? 'Viện Nghiên cứu Robot học Quốc gia & Tiến độ Bốn Đề án'
                  : dossierId === 'gdr'
                  ? 'Bản đồ Trục Âu – Á & Hành lang Nam Kinh – Berlin'
                  : 'Bản đồ Thế trận & Động thái Các Chủ thể'}
              </h2>
            </div>

            {/* Accessible Actor / Program Quick-Selector */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300 rounded-sm"
              role="tablist"
              aria-label={
                dossierId === 'public'
                  ? 'Chọn trụ cột thông tin công khai'
                  : dossierId === 'wuhan'
                  ? 'Chọn đề án nghiên cứu'
                  : 'Chọn chủ thể địa chính trị'
              }
            >
              {bundle.actors.map((actor) => {
                const active = actor.id === selectedActorId;
                return (
                  <button
                    key={actor.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedActorId(actor.id)}
                    className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {actor.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {dossierId === 'public' ? (
            <PublicProfilePanel
              pillars={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          ) : dossierId === 'wuhan' ? (
            <FacilityInspector
              programs={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          ) : (
            <StrategicMap
              variant={dossierId === 'gdr' ? 'eurasia' : 'asia'}
              actors={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          )}
        </section>

        {/* Dedicated Top Secret Section for KAN-SEN Prototype Imagery */}
        {dossierId === 'wuhan' && <KansenClassifiedSection />}

        {/* Long-form Intelligence Assessment Sections */}
        <section id="danh-gia" className="space-y-12 pt-4 border-t border-stone-300">
          <div className="max-w-3xl">
            <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
              Phần I · Đánh giá Tình hình Hiện tại
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 mt-1 text-balance">
              {dossierId === 'public'
                ? 'Hồ sơ Công khai: Ngũ Viện Minh Đình, Kinh tế 49,26T PPP & Kho Vàng 4.161+ Tấn'
                : dossierId === 'wuhan'
                ? 'Kiểm định Kỹ thuật tại Tổ hợp Cách Vũ Hán 37 km (09/03/2023)'
                : dossierId === 'gdr'
                ? 'Đánh giá Quan hệ Chiến lược Toàn diện Trung Hoa – CHDC Đức'
                : 'Giải phẫu Khủng hoảng Đồng minh và Thế Gọng kìm QTCS'}
            </h2>
          </div>

          <div className="space-y-14">
            {bundle.assessments.map((section) => (
              <article
                key={section.index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-stone-200"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-sm font-medium text-[#991B1B] tabular-nums">
                    Mục {section.index}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-stone-900 leading-snug text-balance">
                    {section.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-stone-500 pt-1">
                    {section.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-6 max-w-2xl">
                  <p className="font-serif text-[17px] leading-[1.75] text-stone-800">
                    {section.leadParagraph}
                  </p>

                  <div className="divide-y divide-stone-200 border-y border-stone-200">
                    {section.points.map((pt, pIdx) => (
                      <div key={pIdx} className="py-4 space-y-1.5">
                        <h4 className="font-sans text-sm font-semibold text-stone-900">
                          {pt.heading}
                        </h4>
                        <p className="font-serif text-[15px] leading-relaxed text-stone-700">
                          {pt.detail}
                        </p>
                        <p className="font-mono text-xs text-stone-600 pt-1">
                          Chỉ dấu: {pt.evidence}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Comparative Balance Table */}
          <div className="pt-8 border-t border-stone-300 space-y-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-stone-900">
                {dossierId === 'public'
                  ? 'Bảng Tổng hợp Chỉ số Công khai Quốc gia Trung Hoa Đế quốc'
                  : dossierId === 'wuhan'
                  ? 'Bảng Tổng hợp Mức độ Sẵn sàng Sản xuất & Rủi ro Kỹ thuật'
                  : 'Bảng Cân đối Tương quan Lực lượng & Xu hướng Chuyển dịch'}
              </h3>
              <p className="font-sans text-xs text-stone-500 mt-1">
                {dossierId === 'public'
                  ? 'Niên giám Công khai Chính thức Minh Đình · CST (UTC+8) · +86 · ISO CN · .cn / .中国 / .中國 / .hk'
                  : dossierId === 'wuhan'
                  ? 'Dữ liệu kiểm định của Instance Two tại cơ sở Vũ Hán ngày 09 tháng 03 năm 2023'
                  : 'Dữ liệu tổng hợp của Instance Two tính đến tháng 12 năm 2022'}
              </p>
            </div>

            <div className="overflow-x-auto border border-stone-300 bg-[#FBF9F5]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-300 bg-[#F2EDE4] font-sans text-xs font-semibold text-stone-700">
                    {dossierId === 'public' ? (
                      <>
                        <th className="py-3 px-4">Hạng mục Công khai</th>
                        <th className="py-3 px-4">Thông số Chính thức</th>
                        <th className="py-3 px-4">Chỉ số Quy đổi / Chuẩn hóa</th>
                        <th className="py-3 px-4">Giá trị Cốt lõi</th>
                        <th className="py-3 px-4">Trạng thái / Biến số</th>
                        <th className="py-3 px-4">Định hướng Công báo</th>
                      </>
                    ) : dossierId === 'wuhan' ? (
                      <>
                        <th className="py-3 px-4">Hạng mục / Đề án</th>
                        <th className="py-3 px-4">Trình độ Công nghệ</th>
                        <th className="py-3 px-4">Chỉ số Sẵn sàng</th>
                        <th className="py-3 px-4">Chuỗi cung ứng</th>
                        <th className="py-3 px-4">Rủi ro Kỹ thuật</th>
                        <th className="py-3 px-4">Quyết sách Ưu tiên</th>
                      </>
                    ) : (
                      <>
                        <th className="py-3 px-4">Chủ thể</th>
                        <th className="py-3 px-4">Thế trận Hiện tại</th>
                        <th className="py-3 px-4">Chỉ số Quân sự</th>
                        <th className="py-3 px-4">Đòn bẩy Kinh tế</th>
                        <th className="py-3 px-4">Nguy cơ Chuyển dịch</th>
                        <th className="py-3 px-4">Đánh giá Ưu tiên</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 font-sans text-sm">
                  {bundle.balance.map((row) => (
                    <tr key={row.actor} className="hover:bg-[#F2EDE4]/60 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-stone-900 whitespace-nowrap">
                        {row.actor}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700">{row.posture}</td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-stone-800">
                        {row.militaryIndex}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700">
                        {row.economicLeverage}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#991B1B]">
                        {row.thawProbability}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700">{row.priority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Actionable Recommendations Section */}
        <section id="khuyen-cao" className="space-y-8 pt-4 border-t border-stone-300">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
                Phần II · Khuyến cáo Hành động Cần thiết
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 mt-1">
                {dossierId === 'public'
                  ? 'Khuyến cáo Điều phối Ngũ Viện, Đệm Vàng +15% & Nâng HDI Vượt 0,910'
                  : dossierId === 'wuhan'
                  ? 'Lộ trình Sản xuất Exoskeleton, Pin Niobium & KAN-SEN'
                  : dossierId === 'gdr'
                  ? 'Lộ trình Giữ vững & Nâng cấp Trục Nam Kinh – Berlin'
                  : 'Lộ trình Hành động Phá vây cho Đế chế Trung Hoa'}
              </h2>
            </div>

            {/* Horizon Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300 rounded-sm">
              {HORIZON_FILTERS.map((filter) => {
                const active = horizonFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setHorizonFilter(filter.id)}
                    className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recommendations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRecommendations.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between border border-stone-300 bg-[#FBF9F5] p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-sans text-xs text-stone-500 pb-2.5 border-b border-stone-200">
                    <span className="font-mono font-semibold text-[#991B1B]">
                      {rec.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{rec.horizonLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-stone-700 font-medium">{rec.target}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-stone-900 leading-snug">
                    {rec.title}
                  </h3>

                  <p className="font-serif text-[15px] leading-relaxed text-stone-700">
                    {rec.objective}
                  </p>

                  <div className="pt-2 space-y-2">
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Biện pháp Thực thi
                    </p>
                    <ul className="space-y-2">
                      {rec.execution.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="font-serif text-sm leading-relaxed text-stone-800 flex items-start gap-2"
                        >
                          <ChevronRight
                            className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200 bg-[#F2EDE4] p-3.5">
                  <p className="font-sans text-xs font-semibold text-stone-700">
                    Đánh đổi & Kiểm soát Rủi ro
                  </p>
                  <p className="font-serif text-xs leading-relaxed text-stone-700 mt-1">
                    {rec.riskTradeoff}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Grand Strategy Decision Matrix */}
          <div className="pt-8 border-t border-stone-300 space-y-6">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-stone-500">
                Mô phỏng Quyết sách Ngự lâm
              </p>
              <h3 className="font-display text-2xl font-semibold text-stone-900 mt-1">
                {dossierId === 'public'
                  ? 'So sánh Ba Phương án Quản trị Ngũ Viện & Điều hành Kho Vàng 4.161+ Tấn'
                  : dossierId === 'wuhan'
                  ? 'So sánh Ba Phương án Phân bổ Ngân sách Viện Vũ Hán'
                  : dossierId === 'gdr'
                  ? 'So sánh Ba Phương án Điều hành Quan hệ Nam Kinh – Berlin'
                  : 'So sánh Ba Phương án Đại Chiến lược Tổng thể'}
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-3">
                {bundle.postures.map((posture) => {
                  const isSelected = posture.id === selectedPostureId;
                  return (
                    <button
                      key={posture.id}
                      type="button"
                      onClick={() => setSelectedPostureId(posture.id)}
                      className={`text-left p-5 border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#991B1B] bg-[#F2EDE4]'
                          : 'border-stone-300 bg-[#FBF9F5] hover:bg-[#F2EDE4]/60'
                      }`}
                    >
                      <p className="font-display text-lg font-semibold text-stone-900">
                        {posture.name}
                      </p>
                      <p className="font-sans text-xs text-stone-600 mt-1">
                        {posture.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 border border-stone-300 bg-[#F2EDE4] p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="pb-3 border-b border-stone-300">
                    <p className="font-sans text-xs uppercase tracking-wider text-[#991B1B] font-semibold">
                      Dự báo Kết cục của Instance Two
                    </p>
                    <h4 className="font-display text-2xl font-semibold text-stone-900 mt-1">
                      {activePosture.name}
                    </h4>
                  </div>

                  <p className="font-serif text-[16px] leading-relaxed text-stone-800">
                    {activePosture.description}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="bg-[#FBF9F5] border border-stone-300 p-3.5">
                      <dt className="font-sans text-xs text-stone-500">
                        {dossierId === 'public'
                          ? 'Chỉ số Phát triển & Bình đẳng'
                          : dossierId === 'wuhan'
                          ? 'Hiệu quả Trang bị Exoskeleton'
                          : dossierId === 'gdr'
                          ? 'Gắn kết với CHDC Đức'
                          : 'Khả năng giữ chân Nhật Bản'}
                      </dt>
                      <dd className="font-mono text-sm font-semibold tabular-nums text-stone-900 mt-1">
                        {activePosture.projectedOutcome.japanRetention}
                      </dd>
                    </div>
                    <div className="bg-[#FBF9F5] border border-stone-300 p-3.5">
                      <dt className="font-sans text-xs text-stone-500">
                        {dossierId === 'public'
                          ? 'Bản vị 28.100 CN¥ & Kho Vàng'
                          : dossierId === 'wuhan'
                          ? 'Tiến độ Pin Niobium & KAN-SEN'
                          : dossierId === 'gdr'
                          ? 'Tác động lên Sườn Tây Nga'
                          : 'Khả năng giữ chân Triều Tiên'}
                      </dt>
                      <dd className="font-mono text-sm font-semibold tabular-nums text-stone-900 mt-1">
                        {activePosture.projectedOutcome.dprkRetention}
                      </dd>
                    </div>
                    <div className="bg-[#FBF9F5] border border-stone-300 p-3.5">
                      <dt className="font-sans text-xs text-stone-500">
                        Nguy cơ Cô lập / Vòng vây QTCS
                      </dt>
                      <dd className="font-sans text-sm font-semibold text-[#991B1B] mt-1">
                        {activePosture.projectedOutcome.encirclementRisk}
                      </dd>
                    </div>
                    <div className="bg-[#FBF9F5] border border-stone-300 p-3.5">
                      <dt className="font-sans text-xs text-stone-500">
                        Chi phí & Ma sát Nội trị
                      </dt>
                      <dd className="font-sans text-sm font-semibold text-stone-900 mt-1">
                        {activePosture.projectedOutcome.domesticCost}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-stone-300 flex flex-wrap items-center justify-between gap-4">
                  <div className="max-w-xl">
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-700">
                      Tóm tắt Chỉ dụ Kiến nghị
                    </p>
                    <p className="font-serif text-sm text-stone-800 mt-1 leading-relaxed">
                      {activePosture.directiveSummary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                    <button
                      type="button"
                      onClick={handleDownloadDocx}
                      disabled={exportingDocx}
                      className="inline-flex items-center gap-1.5 px-4 py-2 font-sans text-xs font-medium text-[#FBF9F5] bg-[#991B1B] hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tải Word (.docx)</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadMarkdown}
                      className="px-4 py-2 font-sans text-xs font-medium text-stone-900 border border-stone-400 bg-[#FBF9F5] hover:bg-stone-900 hover:text-[#FBF9F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Tải Markdown (.md)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-stone-300 bg-[#F2EDE4] mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 font-sans text-xs text-stone-600">
          <span>
            {bundle.meta.authority} · Hồ sơ {bundle.meta.documentRef}
          </span>
          <span>
            {dossierId === 'public'
              ? 'Công báo Chính thức Trung Hoa Đế quốc (Chinese Empire) · Thủ đô Minh Đình · .cn / .中国 / .中國 / .hk'
              : 'Lưu hành nội bộ cho kịch bản địa chính trị Đế chế Trung Hoa (Kinh đô Nam Kinh · Hậu Nội chiến Mỹ 2022)'}
          </span>
        </div>
      </footer>
    </div>
  );
}
