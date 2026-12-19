import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Printer,
  ChevronRight,
  FileDown,
  Menu,
  X,
  FolderOpen,
  DoorOpen,
} from 'lucide-react';
import {
  HorizonId,
  StrategicPosture,
} from './data/briefingData';
import { StrategicMap } from './components/StrategicMap';
import { FacilityInspector } from './components/FacilityInspector';
import { KansenClassifiedSection } from './components/KansenClassifiedSection';
import { PublicProfilePanel } from './components/PublicProfilePanel';
import { BlackShoresInspector } from './components/BlackShoresInspector';
import { CyberpunkAudioDeck } from './components/CyberpunkAudioDeck';
import { WeatherTelemetryWidget } from './components/WeatherTelemetryWidget';
import {
  AccessLevel,
  AccessSession,
  LoginWelcomeOverlay,
} from './components/LoginWelcomeOverlay';
import {
  buildMarkdownText,
  DossierId,
  exportToDocx,
  exportToMarkdown,
  getDossierBundle,
} from './utils/exportDocument';

interface ChronologicalDossierItem {
  id: DossierId;
  addedOrder: number;
  minLevel: AccessLevel;
  title: string;
  subtitle: string;
}

// Chronological order of addition to the archive (earliest = 1, latest = 5)
const DOSSIER_CATALOG: ChronologicalDossierItem[] = [
  {
    id: 'asia',
    addedOrder: 1,
    minLevel: 2,
    title: 'Đông Á (Nhật – Triều & QTCS)',
    subtitle: 'Khủng hoảng đồng minh hậu 2022 · Thế gọng kìm Tây Thái Bình Dương',
  },
  {
    id: 'gdr',
    addedOrder: 2,
    minLevel: 2,
    title: 'Trung Hoa – CHDC Đức',
    subtitle: 'Trục chiến lược Nam Kinh – Berlin · Hành lang Âu – Á',
  },
  {
    id: 'wuhan',
    addedOrder: 3,
    minLevel: 3,
    title: 'Viện Robot Vũ Hán (09/03/2023)',
    subtitle: 'Exoskeleton · Armed Exosuit · Pin Niobium · Dự án KAN-SEN',
  },
  {
    id: 'public',
    addedOrder: 4,
    minLevel: 1,
    title: 'Công khai Trung Hoa Đế quốc',
    subtitle: 'Niên giám Minh Đình · Ngũ Viện 15 Bộ · Bản vị vàng 28.100 CN¥',
  },
  {
    id: 'blackshores',
    addedOrder: 5,
    minLevel: 3,
    title: 'Hắc Hải Ngạn [REDACTED]',
    subtitle: 'Stormy Seas 180 nm · Tổ hợp 2 tầng · Giao thức Bóng Tối 4 lớp',
  },
];

function getDefaultActorForDossier(id: DossierId): string {
  if (id === 'blackshores') return 'stormy-seas';
  if (id === 'public') return 'constitution';
  if (id === 'wuhan') return 'exoskeleton';
  if (id === 'gdr') return 'gdr';
  return 'japan';
}

const HORIZON_FILTERS: { id: HorizonId | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả lộ trình' },
  { id: 'short', label: 'Ngắn hạn (0–3 tháng)' },
  { id: 'medium', label: 'Trung hạn (3–12 tháng)' },
  { id: 'long', label: 'Dài hạn (1–3 năm)' },
  { id: 'contingency', label: 'Dự phòng Khẩn cấp' },
];

export default function App() {
  // Always starts unauthenticated on page load / refresh
  const [session, setSession] = useState<AccessSession | null>(null);
  const [dossierId, setDossierId] = useState<DossierId>('public');
  const [selectedActorId, setSelectedActorId] = useState<string>('constitution');
  const [horizonFilter, setHorizonFilter] = useState<HorizonId | 'all'>('all');
  const [selectedPostureId, setSelectedPostureId] =
    useState<StrategicPosture['id']>('wedge');
  const [copied, setCopied] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  // Filter dossiers by clearance level and re-number chronologically starting from 01
  const visibleDossiers = useMemo(() => {
    if (!session) return [];
    return DOSSIER_CATALOG.filter((item) => item.minLevel <= session.level)
      .sort((a, b) => a.addedOrder - b.addedOrder)
      .map((item, idx) => ({
        ...item,
        displayCode: String(idx + 1).padStart(2, '0'),
      }));
  }, [session]);

  const activeDossierEntry =
    visibleDossiers.find((item) => item.id === dossierId) ?? visibleDossiers[0] ?? null;

  const effectiveDossierId: DossierId = activeDossierEntry?.id ?? 'public';
  const totalVisibleCode = String(visibleDossiers.length).padStart(2, '0');

  const bundle = useMemo(
    () => getDossierBundle(effectiveDossierId),
    [effectiveDossierId]
  );

  const handleLoginSuccess = (nextSession: AccessSession) => {
    const allowed = DOSSIER_CATALOG.filter((item) => item.minLevel <= nextSession.level).sort(
      (a, b) => a.addedOrder - b.addedOrder
    );
    const earliest = allowed[0];
    setSession(nextSession);
    if (earliest) {
      setDossierId(earliest.id);
      setSelectedActorId(getDefaultActorForDossier(earliest.id));
    }
    setHorizonFilter('all');
    setSelectedPostureId('wedge');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setSession(null);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchDossier = (nextId: DossierId) => {
    if (!visibleDossiers.some((item) => item.id === nextId)) return;
    setDossierId(nextId);
    setHorizonFilter('all');
    setSelectedPostureId('wedge');
    setIsMenuOpen(false);
    setSelectedActorId(getDefaultActorForDossier(nextId));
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
      const text = buildMarkdownText(effectiveDossierId, selectedPostureId);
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
      await exportToDocx(effectiveDossierId, selectedPostureId);
    } finally {
      setExportingDocx(false);
    }
  };

  const handleDownloadMarkdown = () => {
    exportToMarkdown(effectiveDossierId, selectedPostureId);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen bg-[#07090F] text-slate-200 isolate">
      {/* Fixed Vertical Background Artwork (Strictly Behind Content · Opacity 60%) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden no-print"
      >
        <img
          src="/assets/aistudio/blackshores_bg_vertical.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_35%] opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090F]/45 via-[#07090F]/20 to-[#07090F]/55" />
      </div>

      {/* Expanded Top Heading Bar with Integrated Cyberpunk Audio Deck & Pop-up Menu */}
      <header className="sticky top-0 z-30 bg-[#14161B]/82 backdrop-blur-md border-b border-white/12">
        <div
          ref={menuContainerRef}
          className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-6"
        >
          {/* Left Zone: 2-Line Brand Wordmark + Mobile Actions */}
          <div className="flex items-center justify-between gap-4 shrink-0">
            <a
              href="#top"
              className="group flex flex-col leading-[1.15] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <span className="font-display text-base sm:text-lg font-bold tracking-wide text-slate-50 group-hover:text-[#C084FC] transition-colors whitespace-nowrap">
                Amethyst
              </span>
              <span className="font-display text-[11px] sm:text-xs font-medium tracking-[0.06em] text-slate-300 group-hover:text-slate-100 transition-colors whitespace-nowrap">
                General Intelligence System
              </span>
            </a>

            {session && activeDossierEntry && (
              <div className="flex lg:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMenuOpen((prev) => !prev)}
                  aria-expanded={isMenuOpen}
                  aria-label="Mở menu chọn hồ sơ và công cụ"
                  className={`cyber-clip-btn inline-flex items-center gap-2 px-3 py-1.5 border font-display text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
                    isMenuOpen
                      ? 'border-[#22D3EE] bg-[#161229] text-[#22D3EE]'
                      : 'border-[#A855F7] bg-[#1A1330] text-[#FAF5FF] hover:bg-[#9333EA]'
                  }`}
                >
                  {isMenuOpen ? (
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Menu className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Menu · {activeDossierEntry.displayCode}</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Đăng xuất về màn hình đăng nhập"
                  title="Đăng xuất về màn hình đăng nhập"
                  className="cyber-clip-btn w-8 h-8 inline-flex items-center justify-center border border-white/20 bg-[#1B1D24]/80 text-slate-200 hover:border-[#FB7185] hover:text-[#FB7185] hover:bg-[#2B1420]/80 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB7185]"
                >
                  <DoorOpen className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Center Zone: Interactive Cyberpunk Background Soundtrack Player */}
          <div className="w-full lg:flex-1 lg:flex lg:justify-center min-w-0">
            <CyberpunkAudioDeck />
          </div>

          {/* Right Zone: Desktop Pop-up Menu Button + Door Logout Icon */}
          {session && activeDossierEntry ? (
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-label="Mở menu chọn hồ sơ, điều hướng và xuất văn bản"
                className={`cyber-clip-btn inline-flex items-center gap-2.5 px-4 py-2 border font-display text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
                  isMenuOpen
                    ? 'border-[#22D3EE] bg-[#112233] text-[#22D3EE]'
                    : 'border-[#A855F7] bg-[#1A1330] text-[#FAF5FF] hover:bg-[#9333EA]'
                }`}
              >
                {isMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Menu Hồ sơ</span>
                <span className="font-mono text-[11px] text-[#22D3EE] tabular-nums">
                  {activeDossierEntry.displayCode}/{totalVisibleCode}
                </span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                aria-label="Đăng xuất về màn hình đăng nhập"
                title="Đăng xuất về màn hình đăng nhập"
                className="cyber-clip-btn w-9 h-9 inline-flex items-center justify-center border border-white/20 bg-[#1B1D24]/80 text-slate-200 hover:border-[#FB7185] hover:text-[#FB7185] hover:bg-[#2B1420]/80 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB7185]"
              >
                <DoorOpen className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="hidden lg:block w-[176px] shrink-0" aria-hidden="true" />
          )}

          {/* Pop-up System Menu: Filtered Dossiers + Section Navigation + Exports */}
          {session && activeDossierEntry && isMenuOpen && (
            <div
              role="dialog"
              aria-label="Menu chọn hồ sơ và công cụ hệ thống"
              className="absolute right-4 sm:right-6 lg:right-8 top-[calc(100%+8px)] z-50 w-[calc(100vw-2rem)] sm:w-[440px] border tinted-glass-popover p-5 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/12">
                <div>
                  <p className="font-display text-sm font-semibold text-slate-50">
                    Kho Lưu trữ Hồ sơ Hoàng gia
                  </p>
                  <p className="font-mono text-[11px] text-[#C084FC] mt-0.5">
                    {session.roleLabel} · {totalVisibleCode} Hồ sơ được cấp quyền
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="p-1.5 text-slate-400 hover:text-slate-100 border border-transparent hover:border-[#2E3A59] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* 1. Clearance-Filtered Chronological Dossier Switcher */}
              <div className="space-y-2">
                <p className="font-mono text-[11px] text-slate-400">
                  Chọn hồ sơ để truy xuất (theo thứ tự thời gian)
                </p>
                <div
                  className="space-y-1.5"
                  role="menu"
                  aria-label="Danh sách hồ sơ được cấp quyền"
                >
                  {visibleDossiers.map((item) => {
                    const active = item.id === effectiveDossierId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => handleSwitchDossier(item.id)}
                        className={`w-full text-left px-3 py-2.5 border transition-colors cursor-pointer flex items-start gap-3 ${
                          active
                            ? 'border-[#22D3EE] bg-[#1D1B2A]/85'
                            : 'tinted-glass-deep hover:border-[#A855F7] hover:bg-white/[0.06]'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums mt-0.5 shrink-0 ${
                            active ? 'text-[#22D3EE]' : 'text-[#C084FC]'
                          }`}
                        >
                          {item.displayCode}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`font-display text-xs font-semibold truncate ${
                              active ? 'text-slate-50' : 'text-slate-200'
                            }`}
                          >
                            Hồ sơ {item.displayCode} · {item.title}
                          </p>
                          <p className="font-sans text-[11px] text-slate-400 mt-0.5 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Quick Section Navigation */}
              <div className="space-y-2 pt-3 border-t border-[#242D42]">
                <p className="font-mono text-[11px] text-slate-400">
                  Điều hướng mục trong hồ sơ hiện tại
                </p>
                <div className="grid grid-cols-2 gap-1.5 font-sans text-xs">
                  <a
                    href="#tong-quan"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border tinted-glass-deep text-slate-300 hover:border-[#A855F7] hover:text-slate-50 transition-colors"
                  >
                    Tổng quan
                  </a>
                  <a
                    href="#ban-do"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border tinted-glass-deep text-slate-300 hover:border-[#A855F7] hover:text-slate-50 transition-colors"
                  >
                    {dossierId === 'blackshores'
                      ? 'Sơ đồ 2 Tầng & Bóng Tối'
                      : dossierId === 'public'
                      ? 'Niên giám công khai'
                      : dossierId === 'wuhan'
                      ? 'Cơ sở & Dự án'
                      : 'Bản đồ thế trận'}
                  </a>
                  <a
                    href="#danh-gia"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border tinted-glass-deep text-slate-300 hover:border-[#A855F7] hover:text-slate-50 transition-colors"
                  >
                    Đánh giá chi tiết
                  </a>
                  <a
                    href="#khuyen-cao"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border tinted-glass-deep text-slate-300 hover:border-[#A855F7] hover:text-slate-50 transition-colors"
                  >
                    Khuyến cáo &amp; Quyết sách
                  </a>
                </div>
              </div>

              {/* 3. Quick Document Exports */}
              <div className="space-y-2 pt-3 border-t border-[#242D42]">
                <p className="font-mono text-[11px] text-slate-400">
                  Xuất hồ sơ hiện tại
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleDownloadDocx();
                    }}
                    disabled={exportingDocx}
                    className="cyber-clip-btn inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#9333EA] hover:bg-[#7E22CE] disabled:opacity-60 font-display text-xs font-semibold text-[#FAF5FF] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{exportingDocx ? 'Đang xuất...' : 'Word (.docx)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleDownloadMarkdown();
                    }}
                    className="cyber-clip-btn inline-flex items-center justify-center gap-1.5 px-3 py-2 border tinted-glass-deep hover:border-[#22D3EE] hover:text-slate-50 font-sans text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Markdown (.md)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border tinted-glass-deep hover:border-[#A855F7] font-sans text-xs font-medium text-slate-300 hover:text-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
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
                    onClick={() => {
                      setIsMenuOpen(false);
                      handlePrint();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border tinted-glass-deep hover:border-[#A855F7] font-sans text-xs font-medium text-slate-300 hover:text-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>In / Lưu PDF</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {!session || !activeDossierEntry ? (
        <LoginWelcomeOverlay onLoginSuccess={handleLoginSuccess} />
      ) : (
        <>
          <main id="top" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
            {/* Imperial General Intelligence Identity Banner & Live Weather Telemetry */}
            <div className="border tinted-glass cyber-grid-surface p-6 space-y-5 no-print">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-slate-50 leading-none">
                    Amethyst
                  </p>
                  <p className="font-display text-lg sm:text-xl font-semibold tracking-wider text-slate-200 leading-tight">
                    General Intelligence System
                  </p>
                  <p className="font-mono text-xs sm:text-sm tracking-[0.18em] text-[#C084FC] font-medium pt-0.5">
                    -An Imperial General Intelligence System-
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(true)}
                  className="cyber-clip-btn inline-flex items-center gap-2 px-3.5 py-2 border tinted-glass-deep hover:border-[#22D3EE] text-left transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FolderOpen className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span className="font-mono text-xs text-slate-200 tabular-nums">
                    Đang mở: Hồ sơ {activeDossierEntry.displayCode}/{totalVisibleCode}
                  </span>
                  <span className="font-sans text-[11px] text-[#C084FC]">
                    · {session.roleLabel}
                  </span>
                </button>
              </div>

              {/* Live Numeric + Horizontal Bar Weather Console with Fold-out City Selector */}
              <WeatherTelemetryWidget />
            </div>

        {/* Hero & Cyber-Analytical Dossier Lead */}
        <section
          id="tong-quan"
          className="space-y-8 border tinted-glass p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400 pb-4 border-b border-[#242D42]">
            <span className="font-semibold text-[#C084FC] tabular-nums">
              {bundle.meta.documentRef}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{bundle.meta.authority}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{bundle.meta.periodCovered}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold leading-[1.18] text-slate-50 text-balance">
                {bundle.meta.title}
              </h1>

              <p className="font-sans text-base sm:text-[17px] leading-[1.7] text-slate-300 max-w-3xl">
                {bundle.meta.leadDeck}
              </p>
            </div>

            {/* Technical Briefing Metadata Console */}
            <aside className="lg:col-span-4 border tinted-glass-sub p-6">
              <h2 className="font-display text-sm font-semibold tracking-wider text-slate-100 pb-3 border-b border-[#242D42]">
                {dossierId === 'blackshores'
                  ? 'Thông số Hồ sơ Tối mật Đặc khu'
                  : dossierId === 'public'
                  ? 'Thông số Hồ sơ Công khai'
                  : 'Thông số Hồ sơ Tình báo'}
              </h2>
              <dl className="divide-y divide-[#1E2638] font-sans text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {dossierId === 'public' ? 'Quốc hiệu & Quốc khánh' : 'Hệ thống phân tích'}
                  </dt>
                  <dd className="font-medium text-slate-100 text-right text-xs sm:text-sm">
                    {dossierId === 'public'
                      ? 'Trung Hoa Đế quốc · 10/10/1911'
                      : 'Amethyst General Intelligence System'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {dossierId === 'blackshores'
                      ? 'Ngày lập hồ sơ'
                      : dossierId === 'public'
                      ? 'Hoàng đế & Thể chế'
                      : 'Thủ đô & Thể chế'}
                  </dt>
                  <dd
                    className={`font-medium text-right text-xs sm:text-sm ${
                      dossierId === 'blackshores'
                        ? 'font-mono text-[#FB7185]'
                        : 'text-slate-100'
                    }`}
                  >
                    {dossierId === 'blackshores'
                      ? '[██/██/████ · REDACTED]'
                      : dossierId === 'public'
                      ? 'Trần Chiêu Khiên (Nữ) · Quân chủ lập hiến'
                      : 'Nam Kinh · Quân chủ Chuyên chế'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {dossierId === 'blackshores'
                      ? 'Tọa độ & Vành đai'
                      : dossierId === 'public'
                      ? 'Thủ đô & Lập pháp'
                      : dossierId === 'wuhan'
                      ? 'Địa điểm kiểm định'
                      : 'Đối tác trọng tâm'}
                  </dt>
                  <dd className="font-medium text-[#C084FC] text-right text-xs sm:text-sm">
                    {dossierId === 'blackshores'
                      ? 'Tây Caroline · Stormy Seas 180 nm'
                      : dossierId === 'public'
                      ? 'Minh Đình · Lập Pháp Viện (Thượng/Hạ)'
                      : dossierId === 'wuhan'
                      ? 'Cách Vũ Hán 37 km (Hồ Bắc)'
                      : dossierId === 'gdr'
                      ? 'CHDC Đức (Thống nhất tại Berlin)'
                      : 'Nhật Bản & Triều Tiên (Tự chủ)'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {dossierId === 'blackshores'
                      ? 'Mạng lưới bảo mật'
                      : dossierId === 'public'
                      ? 'Tiền tệ & Dự trữ'
                      : dossierId === 'wuhan'
                      ? 'Hạng mục thanh tra'
                      : 'Trục thách thức'}
                  </dt>
                  <dd className="font-medium text-slate-100 text-right text-xs sm:text-sm">
                    {dossierId === 'blackshores'
                      ? 'Giao thức Bóng Tối 4 Lớp'
                      : dossierId === 'public'
                      ? 'Hoàng Long Tệ · 4.161+ tấn vàng (IMF)'
                      : dossierId === 'wuhan'
                      ? 'Exosuit · Pin Niobium · KAN-SEN'
                      : dossierId === 'gdr'
                      ? 'Quá cảnh Nga & Cổ chai Biển Nam'
                      : 'Tân Liên Xô (Bắc) · Đông Dương (Nam)'}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 pt-3.5 border-t border-[#242D42] space-y-2.5 no-print">
                <p className="font-sans text-xs font-medium text-slate-400">
                  Xuất hồ sơ chỉnh sửa được (giữ nguyên định dạng)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadDocx}
                    disabled={exportingDocx}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#7E22CE] bg-[#161229] hover:bg-[#9333EA] font-sans text-xs font-medium text-slate-100 transition-colors whitespace-nowrap cursor-pointer rounded-xs"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Word (.docx)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border tinted-glass-deep hover:border-[#A855F7] hover:text-slate-50 font-sans text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer rounded-xs"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Markdown (.md)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border tinted-glass-deep hover:border-[#A855F7] font-sans text-xs font-medium text-slate-300 hover:text-slate-50 transition-colors whitespace-nowrap cursor-pointer rounded-xs"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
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
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border tinted-glass-deep hover:border-[#A855F7] font-sans text-xs font-medium text-slate-300 hover:text-slate-50 transition-colors whitespace-nowrap cursor-pointer rounded-xs"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>In / Lưu PDF</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>

          {/* 4-Column Full-Width Key Diagnostic Telemetry Strip */}
          {dossierId === 'blackshores' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Tọa độ Tây Caroline
                </p>
                <p className="font-mono text-base font-semibold tabular-nums text-slate-50 mt-1.5">
                  6°30′–8°15′B · 142°40′–145°10′Đ
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Bắc Papua New Guinea · Đông Philippines · Đá bazan đen
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Dị thường Stormy Seas
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#C084FC] mt-1.5">
                  ~180 hải lý · Cấm 50 nm
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Mạch thủy nhiệt + Đối lưu lệch pha · Vỏ bọc 1952
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Kiến thiết Hai Tầng (1966+)
                </p>
                <p className="font-display text-lg font-semibold text-slate-50 mt-1.5">
                  Bề mặt ↔ Ngầm &gt;300m
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  4 Phân khu U-01..U-04 · Địa nhiệt &amp; Cảng tàu ngầm
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Giao thức Bóng Tối &amp; Ngày lập
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#FB7185] mt-1.5">
                  4 Lớp · [██/██/████]
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  EW · Hạ âm 17–19 Hz/ELF · Gieo mây 20–30 phút
                </p>
              </div>
            </div>
          ) : dossierId === 'public' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Quốc hiệu &amp; Nguyên thủ
                </p>
                <p className="font-display text-xl font-semibold text-slate-50 mt-1.5">
                  Trung Hoa Đế quốc
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Hoàng đế Trần Chiêu Khiên · Minh Đình · Ngũ Viện
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Diện tích &amp; Dân số
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  11.097.463 km² · 1,612B
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  91,16% Hán · Chưa tính tranh chấp · 10/10/1911
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  GDP Danh nghĩa / GDP PPP
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  23,46T / 49,26T USD
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Bán tự do · Gini 27,6 · HDI 0,894 · ~30.558 PPP/người
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Bản vị Vàng &amp; Mã miền
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#C084FC] mt-1.5">
                  28.100 CN¥ / oz · 4.161+ tấn
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  ISO CN · +86 · .cn, .中国, .中國, .hk
                </p>
              </div>
            </div>
          ) : dossierId === 'wuhan' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Combat Exoskeleton (Tăng cường lính)
                </p>
                <p className="font-display text-xl font-semibold text-slate-50 mt-1.5">
                  IOC 2021 · Đang FRP
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Biên chế thực chiến LTO; mở rộng 25.000 bộ
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Armed Exosuit Type-23
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  TRL 6–7 · 42 phút/LTO
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Tự chủ cơ khí siêu chính xác &amp; EUV · Chờ Niobium
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Pin Niobium (Kế nhiệm LTO)
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#C084FC] mt-1.5">
                  168 Wh/kg · Đạt 67%
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Nâng +82% mật độ; cần đạt ≥ 92% cuối 2023
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Dự án KAN-SEN (Khung Xe tăng)
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#FB7185] mt-1.5">
                  TRL 4–5 · Chip Tia X 1.4–1nm
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Hỏa lực xe tăng hạng nặng · Chờ pin &amp; tản nhiệt
                </p>
              </div>
            </div>
          ) : dossierId === 'gdr' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Vai trò Chiến lược của Berlin
                </p>
                <p className="font-display text-xl font-semibold text-slate-50 mt-1.5">
                  Đối trọng Sườn Tây Nga
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Buộc Moskva giữ 40% quân lực tại châu Âu
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Đứt gãy Xuất khẩu Đức sang Mỹ
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#FB7185] mt-1.5">
                  -82% (Nửa cuối 2022)
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Cơ hội thay thế bằng thị trường Nam Kinh
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Nguy cơ Berlin ngả về QTCS
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#C084FC] mt-1.5">
                  38% (Nếu mất hành lang)
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Sức hút dầu khí Siberia &amp; đường ống Nga
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Thời gian Quá cảnh Đường sắt Nga
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  16 → 29 ngày
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Cần khẩn cấp tuyến xuyên Caspi thứ ba
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Trạng thái Thái Bình Dương
                </p>
                <p className="font-display text-xl font-semibold text-slate-50 mt-1.5">
                  Khoảng trống Quyền lực
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Hậu quả Nội chiến Mỹ T1–T12/2022
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Xác suất Nhật Bản ngả về QTCS
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#FB7185] mt-1.5">
                  64% / 12 tháng
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Động lực đa phương hóa tự chủ
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Xác suất Triều Tiên rã băng sâu
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#C084FC] mt-1.5">
                  51% (Đàm phán mở rộng)
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Tận dụng cạnh tranh giữa hai khối
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Giao thương biển qua cổ chai QTCS
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  76% tổng lưu lượng
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Trực tiếp đe dọa cửa ngõ Nam Kinh
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Interactive Theater Map or Facility / Public Profile Inspector Section */}
        <section
          id="ban-do"
          className="space-y-6 border tinted-glass p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#C084FC]">
                {dossierId === 'blackshores'
                  ? 'Mặt cắt Địa chất Hai Tầng, Radar 180 Hải lý & Giao thức Bóng Tối 4 Lớp'
                  : dossierId === 'public'
                  ? 'Niên giám Quốc gia, Cơ cấu Ngũ Viện 15 Bộ & Kho Vàng IMF'
                  : dossierId === 'wuhan'
                  ? 'Hồ sơ Thực địa & Kiểm định Hạng mục'
                  : 'Phân tích Không gian Chiến lược'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50 mt-1">
                {dossierId === 'blackshores'
                  ? 'Đặc khu Mật Hắc Hải Ngạn (黑海岸): Archipelago, Underground Region & Stormy Seas'
                  : dossierId === 'public'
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
              className="flex flex-wrap items-center gap-1 p-1 border tinted-glass-deep rounded-xs"
              role="tablist"
              aria-label={
                dossierId === 'blackshores'
                  ? 'Chọn trụ cột đặc khu Hắc Hải Ngạn'
                  : dossierId === 'public'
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
                    className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs ${
                      active
                        ? 'bg-[#9333EA] text-[#FAF5FF]'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-[#131929]'
                    }`}
                  >
                    {actor.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {dossierId === 'blackshores' ? (
            <BlackShoresInspector
              pillars={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          ) : dossierId === 'public' ? (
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
        <section
          id="danh-gia"
          className="space-y-12 border tinted-glass p-6 sm:p-8"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#C084FC]">
              Phần I · Đánh giá Tình hình Hiện tại
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50 mt-1 text-balance">
              {dossierId === 'blackshores'
                ? 'Hắc Hải Ngạn (黑海岸): Stormy Seas 180 Hải lý, Lịch sử 1698–1965 & Phòng vệ 4 Lớp'
                : dossierId === 'public'
                ? 'Hồ sơ Công khai: Ngũ Viện Minh Đình, Kinh tế 49,26T PPP & Kho Vàng 4.161+ Tấn'
                : dossierId === 'wuhan'
                ? 'Kiểm định Kỹ thuật tại Tổ hợp Cách Vũ Hán 37 km (09/03/2023)'
                : dossierId === 'gdr'
                ? 'Đánh giá Quan hệ Chiến lược Toàn diện Trung Hoa – CHDC Đức'
                : 'Giải phẫu Khủng hoảng Đồng minh và Thế Gọng kìm QTCS'}
            </h2>
          </div>

          <div className="space-y-12">
            {bundle.assessments.map((section) => (
              <article
                key={section.index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[#1E2638]"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-xs font-semibold text-[#C084FC] tabular-nums">
                    Mục {section.index}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-slate-50 leading-snug text-balance">
                    {section.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-slate-400 pt-1">
                    {section.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-6 max-w-2xl">
                  <p className="font-sans text-[16px] leading-[1.72] text-slate-200">
                    {section.leadParagraph}
                  </p>

                  <div className="divide-y divide-[#1E2638] border-y border-[#242D42]">
                    {section.points.map((pt, pIdx) => (
                      <div key={pIdx} className="py-4 space-y-1.5">
                        <h4 className="font-display text-base font-semibold text-slate-100">
                          {pt.heading}
                        </h4>
                        <p className="font-sans text-[15px] leading-[1.68] text-slate-300">
                          {pt.detail}
                        </p>
                        <p className="font-mono text-xs text-[#C084FC] pt-1">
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
          <div className="pt-8 border-t border-[#242D42] space-y-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-50">
                {dossierId === 'blackshores'
                  ? 'Bảng Kiểm toán Địa vật lý, Tổ hợp Hai Tầng & Giao thức Bóng Tối [REDACTED]'
                  : dossierId === 'public'
                  ? 'Bảng Tổng hợp Chỉ số Công khai Quốc gia Trung Hoa Đế quốc'
                  : dossierId === 'wuhan'
                  ? 'Bảng Tổng hợp Mức độ Sẵn sàng Sản xuất & Rủi ro Kỹ thuật'
                  : 'Bảng Cân đối Tương quan Lực lượng & Xu hướng Chuyển dịch'}
              </h3>
              <p className="font-sans text-xs text-slate-400 mt-1">
                {dossierId === 'blackshores'
                  ? 'Hồ sơ Niêm phong Bộ An ninh Đế Quốc · Ngày lập [██/██/████ · REDACTED] · Tọa độ Tây Caroline'
                  : dossierId === 'public'
                  ? 'Niên giám Công khai Chính thức Minh Đình · CST (UTC+8) · +86 · ISO CN · .cn / .中国 / .中國 / .hk'
                  : dossierId === 'wuhan'
                  ? 'Dữ liệu kiểm định của Amethyst General Intelligence System tại cơ sở Vũ Hán ngày 09/03/2023'
                  : 'Dữ liệu tổng hợp của Amethyst General Intelligence System tính đến tháng 12 năm 2022'}
              </p>
            </div>

            <div className="overflow-x-auto border tinted-glass-sub">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/12 tinted-glass-deep font-sans text-xs font-semibold text-slate-300">
                    {dossierId === 'blackshores' ? (
                      <>
                        <th className="py-3 px-4">Hạng mục Đặc khu</th>
                        <th className="py-3 px-4">Thông số / Tọa độ</th>
                        <th className="py-3 px-4">Phạm vi / Cấu trúc</th>
                        <th className="py-3 px-4">Cơ chế Vận hành</th>
                        <th className="py-3 px-4">Trạng thái / Rủi ro</th>
                        <th className="py-3 px-4">Ưu tiên Bảo mật</th>
                      </>
                    ) : dossierId === 'public' ? (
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
                <tbody className="divide-y divide-white/10 font-sans text-sm">
                  {bundle.balance.map((row) => (
                    <tr key={row.actor} className="hover:bg-white/[0.04] transition-colors">
                      <td className="py-3.5 px-4 font-medium text-slate-100 whitespace-nowrap">
                        {row.actor}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{row.posture}</td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-slate-200">
                        {row.militaryIndex}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        {row.economicLeverage}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#C084FC]">
                        {row.thawProbability}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{row.priority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Actionable Recommendations Section */}
        <section
          id="khuyen-cao"
          className="space-y-8 border tinted-glass p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#C084FC]">
                Phần II · Khuyến cáo Hành động Cần thiết
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50 mt-1">
                {dossierId === 'blackshores'
                  ? 'Khuyến cáo Bảo toàn Vỏ bọc 1952, Tối ưu Giao thức Bóng Tối & Hạ tầng Ngầm U-01..U-04'
                  : dossierId === 'public'
                  ? 'Khuyến cáo Điều phối Ngũ Viện, Đệm Vàng +15% & Nâng HDI Vượt 0,910'
                  : dossierId === 'wuhan'
                  ? 'Lộ trình Sản xuất Exoskeleton, Pin Niobium & KAN-SEN'
                  : dossierId === 'gdr'
                  ? 'Lộ trình Giữ vững & Nâng cấp Trục Nam Kinh – Berlin'
                  : 'Lộ trình Hành động Phá vây cho Đế chế Trung Hoa'}
              </h2>
            </div>

            {/* Horizon Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1 p-1 border tinted-glass-deep rounded-xs">
              {HORIZON_FILTERS.map((filter) => {
                const active = horizonFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setHorizonFilter(filter.id)}
                    className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs ${
                      active
                        ? 'bg-[#9333EA] text-[#FAF5FF]'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-[#131929]'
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
                className="flex flex-col justify-between border tinted-glass-sub p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-sans text-xs text-slate-400 pb-2.5 border-b border-[#1E2638]">
                    <span className="font-mono font-semibold text-[#C084FC]">
                      {rec.code}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span>{rec.horizonLabel}</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-slate-200 font-medium">{rec.target}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-50 leading-snug">
                    {rec.title}
                  </h3>

                  <p className="font-sans text-[15px] leading-relaxed text-slate-300">
                    {rec.objective}
                  </p>

                  <div className="pt-2 space-y-2">
                    <p className="font-mono text-xs font-semibold text-slate-300">
                      Biện pháp Thực thi
                    </p>
                    <ul className="space-y-2">
                      {rec.execution.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="font-sans text-sm leading-relaxed text-slate-300 flex items-start gap-2"
                        >
                          <ChevronRight
                            className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border tinted-glass-deep p-3.5">
                  <p className="font-mono text-xs font-semibold text-[#C084FC]">
                    Đánh đổi &amp; Kiểm soát Rủi ro
                  </p>
                  <p className="font-sans text-xs leading-relaxed text-slate-300 mt-1">
                    {rec.riskTradeoff}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Grand Strategy Decision Matrix */}
          <div className="pt-8 border-t border-[#242D42] space-y-6">
            <div>
              <p className="font-mono text-xs text-[#C084FC]">
                Mô phỏng Quyết sách Ngự lâm
              </p>
              <h3 className="font-display text-2xl font-semibold text-slate-50 mt-1">
                {dossierId === 'blackshores'
                  ? 'So sánh Ba Phương án Bảo mật & Vận hành Đặc khu Hắc Hải Ngạn'
                  : dossierId === 'public'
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
                          ? 'border-[#A855F7] bg-[#211A33]/75'
                          : 'tinted-glass-sub hover:border-white/30 hover:bg-white/[0.06]'
                      }`}
                    >
                      <p className="font-display text-lg font-semibold text-slate-50">
                        {posture.name}
                      </p>
                      <p className="font-sans text-xs text-slate-400 mt-1.5 leading-relaxed">
                        {posture.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 border tinted-glass-sub p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="pb-3 border-b border-[#242D42]">
                    <p className="font-mono text-xs text-[#C084FC] font-semibold">
                      Dự báo Kết cục của Amethyst General Intelligence System
                    </p>
                    <h4 className="font-display text-2xl font-semibold text-slate-50 mt-1">
                      {activePosture.name}
                    </h4>
                  </div>

                  <p className="font-sans text-[15px] leading-relaxed text-slate-300">
                    {activePosture.description}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    <div className="border tinted-glass-deep p-3.5">
                      <dt className="font-sans text-xs text-slate-400">
                        {dossierId === 'blackshores'
                          ? 'Độ Kín Bí mật & An ninh Vành đai'
                          : dossierId === 'public'
                          ? 'Chỉ số Phát triển & Bình đẳng'
                          : dossierId === 'wuhan'
                          ? 'Hiệu quả Trang bị Exoskeleton'
                          : dossierId === 'gdr'
                          ? 'Gắn kết với CHDC Đức'
                          : 'Khả năng giữ chân Nhật Bản'}
                      </dt>
                      <dd className="font-mono text-sm font-semibold tabular-nums text-slate-100 mt-1">
                        {activePosture.projectedOutcome.japanRetention}
                      </dd>
                    </div>
                    <div className="border tinted-glass-deep p-3.5">
                      <dt className="font-sans text-xs text-slate-400">
                        {dossierId === 'blackshores'
                          ? 'Tự chủ Năng lượng & Hậu cần Ngầm'
                          : dossierId === 'public'
                          ? 'Bản vị 28.100 CN¥ & Kho Vàng'
                          : dossierId === 'wuhan'
                          ? 'Tiến độ Pin Niobium & KAN-SEN'
                          : dossierId === 'gdr'
                          ? 'Tác động lên Sườn Tây Nga'
                          : 'Khả năng giữ chân Triều Tiên'}
                      </dt>
                      <dd className="font-mono text-sm font-semibold tabular-nums text-[#C084FC] mt-1">
                        {activePosture.projectedOutcome.dprkRetention}
                      </dd>
                    </div>
                    <div className="border tinted-glass-deep p-3.5">
                      <dt className="font-sans text-xs text-slate-400">
                        {dossierId === 'blackshores'
                          ? 'Nguy cơ Bị Lộ / Soi chiếu Ngoại quốc'
                          : 'Nguy cơ Cô lập / Vòng vây QTCS'}
                      </dt>
                      <dd className="font-sans text-sm font-semibold text-[#FB7185] mt-1">
                        {activePosture.projectedOutcome.encirclementRisk}
                      </dd>
                    </div>
                    <div className="border tinted-glass-deep p-3.5">
                      <dt className="font-sans text-xs text-slate-400">
                        {dossierId === 'blackshores'
                          ? 'Chi phí Vận hành & Ổn định Nhân sự'
                          : 'Chi phí & Ma sát Nội trị'}
                      </dt>
                      <dd className="font-sans text-sm font-semibold text-slate-100 mt-1">
                        {activePosture.projectedOutcome.domesticCost}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-[#242D42] flex flex-wrap items-center justify-between gap-4">
                  <div className="max-w-xl">
                    <p className="font-mono text-xs font-semibold text-[#C084FC]">
                      Tóm tắt Chỉ dụ Kiến nghị
                    </p>
                    <p className="font-sans text-sm text-slate-200 mt-1 leading-relaxed">
                      {activePosture.directiveSummary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                    <button
                      type="button"
                      onClick={handleDownloadDocx}
                      disabled={exportingDocx}
                      className="inline-flex items-center gap-1.5 px-4 py-2 font-sans text-xs font-medium text-[#FAF5FF] bg-[#9333EA] hover:bg-[#7E22CE] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs"
                    >
                      <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tải Word (.docx)</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadMarkdown}
                      className="px-4 py-2 font-sans text-xs font-medium text-slate-200 border tinted-glass-deep hover:border-[#A855F7] hover:text-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs"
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
      <footer className="relative z-10 border-t tinted-glass mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 font-sans text-xs text-slate-400">
          <span>
            Amethyst General Intelligence System (-An Imperial General Intelligence System-) · Hồ sơ {activeDossierEntry.displayCode}/{totalVisibleCode} · {bundle.meta.documentRef}
          </span>
          <span>
            {effectiveDossierId === 'blackshores'
              ? 'Hồ sơ Tối mật Bộ An ninh Đế Quốc · Đặc khu Hắc Hải Ngạn (黑海岸) · Giao thức Bóng Tối Cấp 4 · [REDACTED]'
              : effectiveDossierId === 'public'
              ? 'Công báo Chính thức Trung Hoa Đế quốc (Chinese Empire) · Thủ đô Minh Đình · .cn / .中国 / .中國 / .hk'
              : 'Lưu hành nội bộ cho kịch bản địa chính trị Đế chế Trung Hoa (Kinh đô Nam Kinh · Hậu Nội chiến Mỹ 2022)'}
          </span>
        </div>
      </footer>
        </>
      )}
    </div>
  );
}
