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
  Edit3,
  FilePlus2,
  Crown,
  Lock,
  LogIn,
  Loader2,
  CloudUpload,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, type User } from 'firebase/auth';
import {
  HorizonId,
  StrategicPosture,
} from './data/briefingData';
import { StrategicMap } from './components/StrategicMap';
import { FacilityInspector } from './components/FacilityInspector';
import { KansenClassifiedSection } from './components/KansenClassifiedSection';
import { PublicProfilePanel } from './components/PublicProfilePanel';
import { BlackShoresInspector } from './components/BlackShoresInspector';
import { SpacetrekInspector } from './components/SpacetrekInspector';
import { ImperialGisConsole } from './components/ImperialGisConsole';
import { CustomDossierPillarsPanel } from './components/CustomDossierPillarsPanel';
import { applySpacetrekClearanceFilter } from './data/spacetrekData';
import { applyWuhanClearanceFilter } from './data/wuhanBriefingData';
import { CyberpunkAudioDeck } from './components/CyberpunkAudioDeck';
import { WeatherTelemetryWidget } from './components/WeatherTelemetryWidget';
import {
  AccessSession,
  LoginWelcomeOverlay,
} from './components/LoginWelcomeOverlay';
import { EmpressEditorModal } from './components/EmpressEditorModal';
import { CnsaOrbitalView } from './components/CnsaOrbitalView';
import {
  BACKGROUND_WALLPAPERS,
  useBackgroundPreference,
} from './components/BackgroundSwitchButton';
import {
  buildMarkdownText,
  DossierId,
  exportToDocx,
  exportToMarkdown,
} from './utils/exportDocument';
import { auth, BOOTSTRAP_ADMIN_EMAIL, googleProvider } from './firebase';
import {
  BUILT_IN_DOSSIERS,
  checkIsEmpressCloudAdmin,
  createBlankCustomDossierTemplate,
  isBuiltInDossierId,
  ManagedDossier,
  mergeDossierStreams,
  subscribePrivyDossiers,
  subscribePublishedDossiers,
  syncBuiltInDossiersToCloud,
} from './services/dossierStore';

function getDefaultActorForDossier(dossier: ManagedDossier): string {
  if (dossier.id === 'imperial_gis' && dossier.actors.length > 0) {
    return dossier.actors[0].id;
  }
  if (dossier.id === 'spacetrek' && dossier.actors.some((a) => a.id === 'charter-1970')) {
    return 'charter-1970';
  }
  if (dossier.id === 'blackshores' && dossier.actors.some((a) => a.id === 'stormy-seas')) {
    return 'stormy-seas';
  }
  if (dossier.id === 'public' && dossier.actors.some((a) => a.id === 'constitution')) {
    return 'constitution';
  }
  if (dossier.id === 'wuhan' && dossier.actors.some((a) => a.id === 'exoskeleton')) {
    return 'exoskeleton';
  }
  if (dossier.id === 'gdr' && dossier.actors.some((a) => a.id === 'gdr')) {
    return 'gdr';
  }
  if (dossier.id === 'asia' && dossier.actors.some((a) => a.id === 'japan')) {
    return 'japan';
  }
  return dossier.actors[0]?.id ?? '';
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
  const [standardDossiers, setStandardDossiers] = useState<ManagedDossier[]>(BUILT_IN_DOSSIERS);
  const [privyDossiers, setPrivyDossiers] = useState<ManagedDossier[]>([]);
  const [dossierId, setDossierId] = useState<DossierId>('public');
  const [selectedActorId, setSelectedActorId] = useState<string>('constitution');
  const [horizonFilter, setHorizonFilter] = useState<HorizonId | 'all'>('all');
  const [selectedPostureId, setSelectedPostureId] =
    useState<StrategicPosture['id']>('wedge');
  const [copied, setCopied] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOrbitalViewOpen, setIsOrbitalViewOpen] = useState(false);

  // Device-local synchronized background wallpaper state (#1 / #2 + 1-min auto-cycle)
  const {
    activeIndex: bgActiveIndex,
    autoCycle: bgAutoCycle,
    cycleManual: handleCycleBgManual,
    toggleAutoCycle: handleToggleBgAutoCycle,
  } = useBackgroundPreference();

  // Firebase Auth & Level 4 Empress Editor State
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isCloudAdmin, setIsCloudAdmin] = useState(false);
  const [privyAuthBusy, setPrivyAuthBusy] = useState(false);
  const [syncingBuiltIns, setSyncingBuiltIns] = useState(false);
  const [syncProgressText, setSyncProgressText] = useState<string | null>(null);
  const [editorState, setEditorState] = useState<{
    dossier: ManagedDossier;
    isCreatingNew: boolean;
  } | null>(null);
  const [syncToast, setSyncToast] = useState<string | null>(null);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  // Real-time Firestore subscription for Levels 1-3 published dossiers
  useEffect(() => {
    const unsubscribe = subscribePublishedDossiers((nextDossiers) => {
      setStandardDossiers(nextDossiers);
    });
    return () => unsubscribe();
  }, []);

  // Track Google Auth state for Level 4 Empress cloud writes & Privy vault access
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      const allowed = await checkIsEmpressCloudAdmin(user);
      setIsCloudAdmin(allowed);
    });
    return () => unsubscribe();
  }, []);

  // Isolated Level 4 Privy Vault subscription: strictly active ONLY for verified Level 4 Empress
  const canUnlockPrivy = Boolean(session?.canEdit && isCloudAdmin && firebaseUser?.emailVerified);
  useEffect(() => {
    if (!canUnlockPrivy) {
      setPrivyDossiers([]);
      return;
    }
    const unsubscribe = subscribePrivyDossiers((items) => {
      setPrivyDossiers(items);
    });
    return () => unsubscribe();
  }, [canUnlockPrivy]);

  const allDossiers = useMemo(
    () => mergeDossierStreams(standardDossiers, privyDossiers),
    [standardDossiers, privyDossiers]
  );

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

  // Strict clearance filtering: Level 3 NEVER sees Level 4 Privy; only Level 4 Empress sees Privy
  const visibleDossiers = useMemo(() => {
    if (!session) return [];
    return allDossiers
      .filter((item) => item.minLevel <= session.level)
      .sort((a, b) => a.addedOrder - b.addedOrder)
      .map((item, idx) => ({
        ...item,
        displayCode: String(idx + 1).padStart(2, '0'),
      }));
  }, [allDossiers, session]);

  const activeDossierEntry =
    visibleDossiers.find((item) => item.id === dossierId) ?? visibleDossiers[0] ?? null;

  const effectiveDossierId: DossierId = activeDossierEntry?.id ?? 'public';
  const totalVisibleCode = String(visibleDossiers.length).padStart(2, '0');
  const rawBundle = activeDossierEntry ?? BUILT_IN_DOSSIERS[3];
  const accessLevel = session?.level ?? 1;
  const bundle = useMemo(() => {
    if (effectiveDossierId === 'spacetrek') {
      return applySpacetrekClearanceFilter(rawBundle, accessLevel);
    }
    if (effectiveDossierId === 'wuhan') {
      return applyWuhanClearanceFilter(rawBundle, accessLevel);
    }
    return rawBundle;
  }, [effectiveDossierId, rawBundle, accessLevel]);
  const isActivePrivy = bundle.minLevel === 4;

  // Keep selectedActorId valid whenever switching dossiers or receiving live Firestore edits
  useEffect(() => {
    if (!activeDossierEntry) return;
    if (
      activeDossierEntry.actors.length > 0 &&
      !activeDossierEntry.actors.some((a) => a.id === selectedActorId)
    ) {
      setSelectedActorId(getDefaultActorForDossier(activeDossierEntry));
    }
  }, [activeDossierEntry, selectedActorId]);

  const showToast = (msg: string) => {
    setSyncToast(msg);
    setTimeout(() => {
      setSyncToast((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const builtInCloudCount = useMemo(
    () =>
      standardDossiers.filter(
        (item) => isBuiltInDossierId(item.id) && Boolean(item.hasCloudOverride)
      ).length,
    [standardDossiers]
  );
  const totalBuiltInCount = BUILT_IN_DOSSIERS.length;

  const handleSyncBuiltInsToFirestore = async (overwriteExisting = false) => {
    if (!session?.canEdit || syncingBuiltIns) return;
    setSyncingBuiltIns(true);
    setSyncProgressText('Đang xác thực...');
    try {
      let activeUser = auth.currentUser;
      let allowed = await checkIsEmpressCloudAdmin(activeUser);
      if (!allowed) {
        const cred = await signInWithPopup(auth, googleProvider);
        activeUser = cred.user;
        setFirebaseUser(activeUser);
        allowed = await checkIsEmpressCloudAdmin(activeUser);
        setIsCloudAdmin(allowed);
      }
      if (!allowed) {
        showToast(
          `Hãy đăng nhập bằng tài khoản Google quản trị ${BOOTSTRAP_ADMIN_EMAIL} để sao chép lên Firestore.`
        );
        return;
      }

      const result = await syncBuiltInDossiersToCloud(
        `${session.accountName} · Empress`,
        {
          overwriteExisting,
          onProgress: (done, total) => {
            setSyncProgressText(`Đang sao chép ${done}/${total}...`);
          },
        }
      );

      if (result.copiedCount === 0) {
        showToast(
          `Tất cả ${result.total}/${result.total} hồ sơ mặc định đã có sẵn trên Firebase Firestore.`
        );
      } else if (overwriteExisting) {
        showToast(
          `Đã cập nhật đủ ${result.copiedCount}/${result.total} hồ sơ hiện tại lên Firebase Firestore.`
        );
      } else {
        showToast(
          `Đã sao chép ${result.copiedCount} hồ sơ lên Firebase Firestore (${result.copiedCount + result.skippedCount}/${result.total} đã đồng bộ).`
        );
      }
    } catch (err) {
      showToast(
        err instanceof Error
          ? `Lỗi sao chép Firestore: ${err.message}`
          : 'Không thể sao chép hồ sơ lên Firebase Firestore.'
      );
    } finally {
      setSyncingBuiltIns(false);
      setSyncProgressText(null);
    }
  };

  const handleUnlockPrivyVault = async () => {
    setPrivyAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Đã xác thực Google · Kho Privy (Cấp 4) đã được mở khóa.');
    } catch (err) {
      showToast(
        err instanceof Error
          ? `Không thể kết nối Google: ${err.message}`
          : 'Không thể kết nối tài khoản Google.'
      );
    } finally {
      setPrivyAuthBusy(false);
    }
  };

  const handleLoginSuccess = (nextSession: AccessSession) => {
    const allowed = standardDossiers
      .filter((item) => item.minLevel <= nextSession.level)
      .sort((a, b) => a.addedOrder - b.addedOrder);
    const earliest = allowed[0];
    setSession(nextSession);
    if (earliest) {
      setDossierId(earliest.id);
      setSelectedActorId(getDefaultActorForDossier(earliest));
    }
    setHorizonFilter('all');
    setSelectedPostureId('wedge');
    setIsMenuOpen(false);
    setIsOrbitalViewOpen(false);
    setEditorState(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setSession(null);
    setIsMenuOpen(false);
    setIsOrbitalViewOpen(false);
    setEditorState(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchDossier = (nextId: DossierId) => {
    const target = visibleDossiers.find((item) => item.id === nextId);
    if (!target) return;
    setDossierId(nextId);
    setHorizonFilter('all');
    setSelectedPostureId(target.postures[0]?.id ?? 'wedge');
    setIsMenuOpen(false);
    setSelectedActorId(getDefaultActorForDossier(target));
  };

  const handleOpenEditCurrent = () => {
    if (!session?.canEdit || !activeDossierEntry) return;
    setIsMenuOpen(false);
    setEditorState({ dossier: activeDossierEntry, isCreatingNew: false });
  };

  const handleOpenCreateNew = () => {
    if (!session?.canEdit) return;
    setIsMenuOpen(false);
    const maxOrder = allDossiers.reduce((max, item) => Math.max(max, item.addedOrder), 6);
    const blank = createBlankCustomDossierTemplate(maxOrder + 1, 2);
    setEditorState({ dossier: blank, isCreatingNew: true });
  };

  const filteredRecommendations = useMemo(() => {
    if (horizonFilter === 'all') return bundle.recommendations;
    return bundle.recommendations.filter((rec) => rec.horizon === horizonFilter);
  }, [bundle.recommendations, horizonFilter]);

  const activePosture = useMemo(
    () =>
      bundle.postures.find((p) => p.id === selectedPostureId) ??
      bundle.postures[0] ??
      null,
    [bundle.postures, selectedPostureId]
  );

  const handleCopyReport = async () => {
    try {
      const text = buildMarkdownText(bundle, selectedPostureId, accessLevel);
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
      await exportToDocx(bundle, selectedPostureId, accessLevel);
    } finally {
      setExportingDocx(false);
    }
  };

  const handleDownloadMarkdown = () => {
    exportToMarkdown(bundle, selectedPostureId, accessLevel);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen bg-[#07090F] text-slate-200 isolate">
      {/* Fixed Dual-Layer Crossfade Background Artwork (Strictly Behind Content · Opacity 60%) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden no-print"
      >
        {BACKGROUND_WALLPAPERS.map((wallpaper, index) => {
          const isActive = index === bgActiveIndex;
          return (
            <img
              key={wallpaper.id}
              src={wallpaper.src}
              alt=""
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover ${wallpaper.objectPositionClass} transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
                isActive ? 'opacity-60' : 'opacity-0'
              }`}
            />
          );
        })}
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
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsOrbitalViewOpen(true);
                  }}
                  aria-label="Mở sơ đồ quỹ đạo CNSA"
                  title="Quỹ đạo Trái Đất – Mặt Trăng"
                  className="cyber-clip-btn w-8 h-8 inline-flex items-center justify-center border border-white/15 bg-[#1B1D24]/65 text-slate-400 hover:border-[#4ADE80]/80 hover:text-[#4ADE80] hover:bg-[#071A10]/90 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="3.1" />
                    <ellipse
                      cx="12"
                      cy="12"
                      rx="9.4"
                      ry="4.2"
                      transform="rotate(-28 12 12)"
                    />
                    <circle cx="18.7" cy="8.4" r="1.4" fill="currentColor" stroke="none" />
                  </svg>
                </button>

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
            <CyberpunkAudioDeck
              isEmpress={Boolean(session?.canEdit)}
              accountLabel={session?.accountName}
              firebaseUser={firebaseUser}
              isCloudAdmin={isCloudAdmin}
              onSyncNotice={showToast}
            />
          </div>

          {/* Right Zone: Subtle Orbital Vector Button + Desktop Pop-up Menu Button + Door Logout Icon */}
          {session && activeDossierEntry ? (
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsOrbitalViewOpen(true);
                }}
                aria-label="Mở sơ đồ quỹ đạo CNSA"
                title="Quỹ đạo Trái Đất – Mặt Trăng"
                className="cyber-clip-btn w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#1B1D24]/65 text-slate-400 hover:border-[#4ADE80]/80 hover:text-[#4ADE80] hover:bg-[#071A10]/90 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3.1" />
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="9.4"
                    ry="4.2"
                    transform="rotate(-28 12 12)"
                  />
                  <circle cx="18.7" cy="8.4" r="1.4" fill="currentColor" stroke="none" />
                </svg>
              </button>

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
            <div className="hidden lg:block w-[220px] shrink-0" aria-hidden="true" />
          )}

          {/* Pop-up System Menu: 100% Solid Opaque Surface */}
          {session && activeDossierEntry && isMenuOpen && (
            <div
              role="dialog"
              aria-label="Menu chọn hồ sơ và công cụ hệ thống"
              className="absolute right-4 sm:right-6 lg:right-8 top-[calc(100%+8px)] z-50 w-[calc(100vw-2rem)] sm:w-[440px] border border-[#353B48] bg-[#14161B] opacity-100 shadow-[0_24px_64px_rgba(0,0,0,0.88)] p-5 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#2A303C]">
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
                  className="p-1.5 text-slate-400 hover:text-slate-100 border border-transparent hover:border-[#353B48] bg-[#1A1D24] cursor-pointer"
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
                  className="space-y-1.5 max-h-[38vh] overflow-y-auto pr-0.5"
                  role="menu"
                  aria-label="Danh sách hồ sơ được cấp quyền"
                >
                  {visibleDossiers.map((item) => {
                    const active = item.id === effectiveDossierId;
                    const isPrivyItem = item.minLevel === 4;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => handleSwitchDossier(item.id)}
                        className={`w-full text-left px-3 py-2.5 border transition-colors cursor-pointer flex items-start gap-3 ${
                          isPrivyItem
                            ? active
                              ? 'border-[#F59E0B] bg-[#291F0E]'
                              : 'border-[#784A12] bg-[#1C170F] hover:border-[#F59E0B] hover:bg-[#241C0F]'
                            : active
                            ? 'border-[#22D3EE] bg-[#211A33]'
                            : 'border-[#2D3340] bg-[#1A1D24] hover:border-[#A855F7] hover:bg-[#232733]'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums mt-0.5 shrink-0 ${
                            isPrivyItem
                              ? 'text-[#FCD34D]'
                              : active
                              ? 'text-[#22D3EE]'
                              : 'text-[#C084FC]'
                          }`}
                        >
                          {item.displayCode}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <p
                              className={`font-display text-xs font-semibold truncate ${
                                isPrivyItem
                                  ? 'text-[#FEF3C7]'
                                  : active
                                  ? 'text-slate-50'
                                  : 'text-slate-200'
                              }`}
                            >
                              Hồ sơ {item.displayCode} · {item.catalogTitle}
                            </p>
                            {isPrivyItem && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#D97706] bg-[#2A1F0D] font-mono text-[9px] font-semibold tracking-wider text-[#FCD34D] shrink-0">
                                <Crown className="w-2.5 h-2.5" aria-hidden="true" />
                                <span>PRIVY</span>
                              </span>
                            )}
                          </div>
                          <p
                            className={`font-sans text-[11px] mt-0.5 truncate ${
                              isPrivyItem ? 'text-[#FDE68A]/75' : 'text-slate-400'
                            }`}
                          >
                            {item.catalogSubtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Level 4 Empress Privy Vault Lock/Unlock Status & Quick Authoring Controls */}
              {session.canEdit && (
                <div className="space-y-2.5 pt-3 border-t border-[#2A303C]">
                  <div className="border border-[#92400E] bg-[#1D170E] px-3 py-2.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#FCD34D]">
                        {canUnlockPrivy ? (
                          <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {canUnlockPrivy
                            ? `Kho Privy (Cấp 4) · Đã mở khóa (${privyDossiers.length})`
                            : 'Kho Privy (Cấp 4) · Đang khóa trên Firebase'}
                        </span>
                      </div>

                      {!canUnlockPrivy && (
                        <button
                          type="button"
                          disabled={privyAuthBusy}
                          onClick={() => void handleUnlockPrivyVault()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#D97706] bg-[#2A1F0D] hover:bg-[#92400E] disabled:opacity-60 font-display text-[11px] font-semibold text-[#FEF3C7] transition-colors shrink-0 cursor-pointer"
                        >
                          {privyAuthBusy ? (
                            <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                          ) : (
                            <LogIn className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>{firebaseUser ? 'Đổi Google' : 'Mở khóa'}</span>
                        </button>
                      )}
                    </div>

                    {!canUnlockPrivy && (
                      <p className="font-sans text-[11px] text-[#FDE68A]/80 leading-snug">
                        {firebaseUser
                          ? `Tài khoản ${firebaseUser.email} không có quyền Empress. Hãy đăng nhập bằng ${BOOTSTRAP_ADMIN_EMAIL} để tải hồ sơ Privy.`
                          : 'Kết nối tài khoản Google quản trị Empress để tải và quản lý các hồ sơ mật phân cấp Privy.'}
                      </p>
                    )}
                  </div>

                  <p className="font-mono text-[11px] text-[#C084FC]">
                    Quyền Cấp 4 · Empress Authoring Studio
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleOpenEditCurrent}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#A855F7] bg-[#211A33] hover:bg-[#9333EA] font-display text-xs font-semibold text-[#FAF5FF] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sửa hồ sơ này</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenCreateNew}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#22D3EE] bg-[#142530] hover:bg-[#1D394A] font-display text-xs font-semibold text-[#E0F2FE] transition-colors cursor-pointer"
                    >
                      <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tạo hồ sơ mới</span>
                    </button>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      Firestore: {builtInCloudCount}/{totalBuiltInCount} hồ sơ gốc
                    </span>
                    <button
                      type="button"
                      disabled={syncingBuiltIns}
                      onClick={() =>
                        void handleSyncBuiltInsToFirestore(
                          builtInCloudCount >= totalBuiltInCount
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#22D3EE]/70 bg-[#10222E] hover:bg-[#173345] disabled:opacity-60 font-display text-[11px] font-semibold text-[#E0F2FE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {syncingBuiltIns ? (
                        <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                      ) : (
                        <CloudUpload className="w-3 h-3 text-[#22D3EE]" aria-hidden="true" />
                      )}
                      <span>
                        {syncProgressText ??
                          (builtInCloudCount >= totalBuiltInCount
                            ? 'Ghi đè lại lên Firestore'
                            : `Copy ${totalBuiltInCount} hồ sơ lên Firestore`)}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* 2. Quick Section Navigation */}
              <div className="space-y-2 pt-3 border-t border-[#2A303C]">
                <p className="font-mono text-[11px] text-slate-400">
                  Điều hướng mục trong hồ sơ hiện tại
                </p>
                <div className="grid grid-cols-2 gap-1.5 font-sans text-xs">
                  <a
                    href="#tong-quan"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border border-[#2D3340] bg-[#1A1D24] text-slate-200 hover:border-[#A855F7] hover:bg-[#232733] hover:text-slate-50 transition-colors"
                  >
                    Tổng quan
                  </a>
                  <a
                    href="#ban-do"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border border-[#2D3340] bg-[#1A1D24] text-slate-200 hover:border-[#A855F7] hover:bg-[#232733] hover:text-slate-50 transition-colors"
                  >
                    {effectiveDossierId === 'imperial_gis'
                      ? 'Bản đồ GIS 9 Châu & Tra cứu'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Đặc khu Tây An & 2 Trụ cột'
                      : effectiveDossierId === 'blackshores'
                      ? 'Sơ đồ 2 Tầng & Bóng Tối'
                      : effectiveDossierId === 'public'
                      ? 'Niên giám công khai'
                      : effectiveDossierId === 'wuhan'
                      ? 'Cơ sở & Dự án'
                      : isBuiltInDossierId(effectiveDossierId)
                      ? 'Bản đồ thế trận'
                      : 'Trụ cột phân tích'}
                  </a>
                  <a
                    href="#danh-gia"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border border-[#2D3340] bg-[#1A1D24] text-slate-200 hover:border-[#A855F7] hover:bg-[#232733] hover:text-slate-50 transition-colors"
                  >
                    Đánh giá chi tiết
                  </a>
                  <a
                    href="#khuyen-cao"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 border border-[#2D3340] bg-[#1A1D24] text-slate-200 hover:border-[#A855F7] hover:bg-[#232733] hover:text-slate-50 transition-colors"
                  >
                    Khuyến cáo &amp; Quyết sách
                  </a>
                </div>
              </div>

              {/* 3. Quick Document Exports */}
              <div className="space-y-2 pt-3 border-t border-[#2A303C]">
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
                    className="cyber-clip-btn inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#2D3340] bg-[#1A1D24] hover:border-[#22D3EE] hover:bg-[#232733] hover:text-slate-50 font-sans text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Markdown (.md)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#2D3340] bg-[#1A1D24] hover:border-[#A855F7] hover:bg-[#232733] font-sans text-xs font-medium text-slate-200 hover:text-slate-50 transition-colors whitespace-nowrap cursor-pointer"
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
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#2D3340] bg-[#1A1D24] hover:border-[#A855F7] hover:bg-[#232733] font-sans text-xs font-medium text-slate-200 hover:text-slate-50 transition-colors whitespace-nowrap cursor-pointer"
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
        <LoginWelcomeOverlay
          onLoginSuccess={handleLoginSuccess}
          bgActiveIndex={bgActiveIndex}
          bgAutoCycle={bgAutoCycle}
          onCycleBgManual={handleCycleBgManual}
          onToggleBgAutoCycle={handleToggleBgAutoCycle}
        />
      ) : (
        <>
          <main id="top" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
            {/* Sync Confirmation Toast */}
            {syncToast && (
              <div className="fixed bottom-6 right-6 z-50 bg-[#14161B] border border-[#22D3EE] px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.85)] flex items-center gap-2.5 text-xs font-display font-medium text-slate-100 no-print">
                <Check className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>{syncToast}</span>
              </div>
            )}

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

                <div className="flex flex-wrap items-center gap-2">
                  {session.canEdit && (
                    <>
                      <button
                        type="button"
                        onClick={handleOpenEditCurrent}
                        className="cyber-clip-btn inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#A855F7] bg-[#211A33] hover:bg-[#9333EA] font-display text-xs font-semibold text-[#FAF5FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Chỉnh sửa hồ sơ</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleOpenCreateNew}
                        className="cyber-clip-btn inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#22D3EE] bg-[#13232D] hover:bg-[#1B3544] font-display text-xs font-semibold text-[#E0F2FE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tạo hồ sơ mới</span>
                      </button>
                      {builtInCloudCount < totalBuiltInCount && (
                        <button
                          type="button"
                          disabled={syncingBuiltIns}
                          onClick={() => void handleSyncBuiltInsToFirestore(false)}
                          className="cyber-clip-btn inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#22D3EE]/80 bg-[#0F2430] hover:bg-[#163648] disabled:opacity-60 font-display text-xs font-semibold text-[#E0F2FE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {syncingBuiltIns ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <CloudUpload className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                          )}
                          <span>
                            {syncProgressText ??
                              `Copy lên Firestore (${builtInCloudCount}/${totalBuiltInCount})`}
                          </span>
                        </button>
                      )}
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(true)}
                    className={`cyber-clip-btn inline-flex items-center gap-2 px-3.5 py-2 border text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActivePrivy
                        ? 'border-[#D97706] bg-[#241C0F]/90 hover:border-[#FCD34D]'
                        : 'tinted-glass-deep hover:border-[#22D3EE]'
                    }`}
                  >
                    {isActivePrivy ? (
                      <Crown className="w-3.5 h-3.5 text-[#FCD34D]" aria-hidden="true" />
                    ) : (
                      <FolderOpen className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                    )}
                    <span className="font-mono text-xs text-slate-200 tabular-nums">
                      Đang mở: Hồ sơ {activeDossierEntry.displayCode}/{totalVisibleCode}
                    </span>
                    {isActivePrivy ? (
                      <span className="font-mono text-[11px] font-semibold text-[#FCD34D]">
                        · PRIVY
                      </span>
                    ) : (
                      <span className="font-sans text-[11px] text-[#C084FC]">
                        · {session.roleLabel}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Live Numeric + Horizontal Bar Weather Console with Fold-out City Selector */}
              <WeatherTelemetryWidget
                bgActiveIndex={bgActiveIndex}
                bgAutoCycle={bgAutoCycle}
                onCycleBgManual={handleCycleBgManual}
                onToggleBgAutoCycle={handleToggleBgAutoCycle}
              />
            </div>

        {/* Hero-First Interactive GIS Map Console for the Chinese Empire GIS Dossier */}
        {effectiveDossierId === 'imperial_gis' && (
          <section
            id="ban-do"
            className="space-y-5 border tinted-glass p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-[#242D42]">
              <div>
                <p className="font-mono text-xs text-[#22D3EE]">
                  {bundle.meta.documentRef} · {bundle.meta.classification}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-slate-50 mt-1 text-balance">
                  {bundle.meta.title}
                </h1>
              </div>
              <p className="font-mono text-xs text-[#C084FC] tabular-nums">
                9 Châu · 10 Quân khu · 3 Đặc khu · Zoom 500 m – 1.000 km
              </p>
            </div>

            <ImperialGisConsole />
          </section>
        )}

        {/* Hero & Cyber-Analytical Dossier Lead */}
        <section
          id="tong-quan"
          className={`space-y-8 border tinted-glass p-6 sm:p-8 ${
            isActivePrivy ? 'border-[#D97706]/70' : ''
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b ${
              isActivePrivy ? 'border-[#92400E]/70' : 'border-[#242D42]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
              <span
                className={`font-semibold tabular-nums ${
                  isActivePrivy ? 'text-[#FCD34D]' : 'text-[#C084FC]'
                }`}
              >
                {bundle.meta.documentRef}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{bundle.meta.authority}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{bundle.meta.periodCovered}</span>
            </div>

            {isActivePrivy && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#D97706] bg-[#241C0F] font-mono text-[11px] font-semibold tracking-wider text-[#FCD34D] shrink-0">
                <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PRIVY · CHỈ CẤP 4 EMPRESS</span>
                <Lock className="w-3 h-3 text-[#F59E0B]" aria-hidden="true" />
              </span>
            )}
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
            <aside
              className={`lg:col-span-4 border tinted-glass-sub p-6 ${
                isActivePrivy ? 'border-[#92400E]/80' : ''
              }`}
            >
              <h2
                className={`font-display text-sm font-semibold tracking-wider pb-3 border-b ${
                  isActivePrivy
                    ? 'text-[#FCD34D] border-[#92400E]/70'
                    : 'text-slate-100 border-[#242D42]'
                }`}
              >
                {isActivePrivy
                  ? 'Thông số Hồ sơ Privy · Hoàng gia'
                  : effectiveDossierId === 'imperial_gis'
                  ? 'Thông số Bản đồ Địa chính & GIS Công khai'
                  : effectiveDossierId === 'spacetrek'
                  ? 'Thông số Hồ sơ Công khai Quốc tế'
                  : effectiveDossierId === 'blackshores'
                  ? 'Thông số Hồ sơ Tối mật Đặc khu'
                  : effectiveDossierId === 'public'
                  ? 'Thông số Hồ sơ Công khai'
                  : 'Thông số Hồ sơ Tình báo'}
              </h2>
              <dl className="divide-y divide-[#1E2638] font-sans text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {effectiveDossierId === 'imperial_gis'
                      ? 'Phân vùng Cấp 1'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Tổ chức & Hiến chương'
                      : effectiveDossierId === 'public'
                      ? 'Quốc hiệu & Quốc khánh'
                      : 'Hệ thống phân tích'}
                  </dt>
                  <dd className="font-medium text-slate-100 text-right text-xs sm:text-sm">
                    {effectiveDossierId === 'imperial_gis'
                      ? '9 Châu · Giữ nguyên Biên giới Tỉnh'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Thâm Không Liên Hiệp · 14/10/1970'
                      : effectiveDossierId === 'public'
                      ? 'Trung Hoa Đế quốc · 10/10/1911'
                      : 'Amethyst General Intelligence System'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {effectiveDossierId === 'imperial_gis'
                      ? 'Đặc khu & Quân khu'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Chủ tịch & Bảo trợ'
                      : effectiveDossierId === 'blackshores'
                      ? 'Ngày lập hồ sơ'
                      : effectiveDossierId === 'public'
                      ? 'Hoàng đế & Thể chế'
                      : isBuiltInDossierId(effectiveDossierId)
                      ? 'Thủ đô & Thể chế'
                      : 'Phân loại bảo mật'}
                  </dt>
                  <dd
                    className={`font-medium text-right text-xs sm:text-sm ${
                      isActivePrivy
                        ? 'font-mono text-[#FCD34D]'
                        : effectiveDossierId === 'blackshores'
                        ? 'font-mono text-[#FB7185]'
                        : 'text-slate-100'
                    }`}
                  >
                    {effectiveDossierId === 'imperial_gis'
                      ? '3 Đặc khu · 10 Quân khu (gồm QK Kinh Đô)'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Chase C. Briscoe (Canada) · UNESCO'
                      : effectiveDossierId === 'blackshores'
                      ? '[██/██/████ · REDACTED]'
                      : effectiveDossierId === 'public'
                      ? 'Trần Chiêu Khiên (Nữ) · Quân chủ lập hiến'
                      : isBuiltInDossierId(effectiveDossierId)
                      ? 'Nam Kinh · Quân chủ Chuyên chế'
                      : bundle.meta.classification}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {isActivePrivy
                      ? 'Phân cấp truy cập'
                      : effectiveDossierId === 'imperial_gis'
                      ? 'Chế độ & Thước tỷ lệ'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Đại bản doanh Đặc khu'
                      : effectiveDossierId === 'blackshores'
                      ? 'Tọa độ & Vành đai'
                      : effectiveDossierId === 'public'
                      ? 'Thủ đô & Lập pháp'
                      : effectiveDossierId === 'wuhan'
                      ? 'Địa điểm kiểm định'
                      : isBuiltInDossierId(effectiveDossierId)
                      ? 'Đối tác trọng tâm'
                      : 'Cấp quyền truy cập'}
                  </dt>
                  <dd
                    className={`font-medium text-right text-xs sm:text-sm ${
                      isActivePrivy ? 'font-mono text-[#FCD34D]' : 'text-[#C084FC]'
                    }`}
                  >
                    {isActivePrivy
                      ? 'Cấp 4 · PRIVY (Khóa cứng Firebase)'
                      : effectiveDossierId === 'imperial_gis'
                      ? '4 Chế độ GIS · 500 m – 1.000 km'
                      : effectiveDossierId === 'spacetrek'
                      ? 'TP Học thuật Tây An (Bán tự trị · 90+ nước)'
                      : effectiveDossierId === 'blackshores'
                      ? 'Tây Caroline · Stormy Seas 180 nm'
                      : effectiveDossierId === 'public'
                      ? 'Minh Đình · Lập Pháp Viện (Thượng/Hạ)'
                      : effectiveDossierId === 'wuhan'
                      ? 'Cách Vũ Hán 37 km (Hồ Bắc)'
                      : effectiveDossierId === 'gdr'
                      ? 'CHDC Đức (Thống nhất tại Berlin)'
                      : effectiveDossierId === 'asia'
                      ? 'Nhật Bản & Triều Tiên (Tự chủ)'
                      : `Cấp ${bundle.minLevel}+ · Đồng bộ trực tuyến`}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400 text-xs">
                    {effectiveDossierId === 'imperial_gis'
                      ? 'Hạ tầng Mũi nhọn'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Hai Trụ cột Cộng sinh'
                      : effectiveDossierId === 'blackshores'
                      ? 'Mạng lưới bảo mật'
                      : effectiveDossierId === 'public'
                      ? 'Tiền tệ & Dự trữ'
                      : effectiveDossierId === 'wuhan'
                      ? 'Hạng mục thanh tra'
                      : isBuiltInDossierId(effectiveDossierId)
                      ? 'Trục thách thức'
                      : 'Biên tập & Đồng bộ'}
                  </dt>
                  <dd className="font-medium text-slate-100 text-right text-xs sm:text-sm">
                    {effectiveDossierId === 'imperial_gis'
                      ? 'SK Hynix Vô Tích · Điện MT Gobi · Học viện'
                      : effectiveDossierId === 'spacetrek'
                      ? 'Viện Thâm Không ↔ Học viện Tinh Cự (1974)'
                      : effectiveDossierId === 'blackshores'
                      ? 'Giao thức Bóng Tối 4 Lớp'
                      : effectiveDossierId === 'public'
                      ? 'Hoàng Long Tệ · 4.161+ tấn vàng (IMF)'
                      : effectiveDossierId === 'wuhan'
                      ? 'Exosuit · Pin Niobium · KAN-SEN'
                      : effectiveDossierId === 'gdr'
                      ? 'Quá cảnh Nga & Cổ chai Biển Nam'
                      : effectiveDossierId === 'asia'
                      ? 'Tân Liên Xô (Bắc) · Đông Dương (Nam)'
                      : bundle.updatedByLabel ?? 'Cấp 4 · Empress'}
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
          {effectiveDossierId === 'imperial_gis' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Cấp Hành chính Lớn nhất
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#22D3EE] mt-1.5">
                  9 Châu · 35+ Tỉnh
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Chiếu · Trùng · Mộng · Nhung · Kim · Phong · Việt · Lương · Phật
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Quân khu &amp; Đặc khu
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#FB7185] mt-1.5">
                  10 Quân khu · 3 Đặc khu
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Quân khu Kinh Đô (Minh Đình) · Spacetrek · Bắc Kinh
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Biên giới Lân cận (Đủ khung)
                </p>
                <p className="font-display text-lg font-semibold text-slate-50 mt-1.5">
                  Liên Xô · Nhật · Triều Tiên
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  CHLB Triều Tiên thống nhất · Đảo Takasogo thuộc CHND Nhật
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Cơ sở Trọng điểm GIS
                </p>
                <p className="font-display text-lg font-semibold text-[#FBBF24] mt-1.5">
                  SK Hynix · Gobi CSP · Học viện
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Fab chip nhớ Vô Tích · Nhiệt điện Mặt Trời Gobi · Ảnh thực địa
                </p>
              </div>
            </div>
          ) : effectiveDossierId === 'spacetrek' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Hiến chương &amp; Bảo trợ
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  14/10/1970 · UNESCO
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Trung Hoa, Canada, Úc, Tây Đức · Con Đường Thứ Ba
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Đặc khu Bán tự trị
                </p>
                <p className="font-display text-lg font-semibold text-[#22D3EE] mt-1.5">
                  TP Học thuật Tây An
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Chân dãy Tần Lĩnh · Luật riêng · Học giả &gt;90 nước
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Hai Trụ cột Cộng sinh
                </p>
                <p className="font-display text-lg font-semibold text-slate-50 mt-1.5">
                  Viện Thâm Không ↔ Tinh Cự
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Siêu dự án 20–50 năm · Đại học hàng đầu (1974–2023)
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">
                  Chủ tịch &amp; Quỹ Ủy thác
                </p>
                <p className="font-display text-lg font-semibold text-[#C084FC] mt-1.5">
                  Chase C. Briscoe
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Học giả Canada · 4 Quỹ đa phương độc lập vận hành
                </p>
              </div>
            </div>
          ) : effectiveDossierId === 'blackshores' ? (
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
          ) : effectiveDossierId === 'public' ? (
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
          ) : effectiveDossierId === 'wuhan' ? (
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
                  {accessLevel < 3 ? 'Dự án KAN-SEN' : 'Dự án KAN-SEN (Khung Xe tăng)'}
                </p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#FB7185] mt-1.5">
                  {accessLevel < 3 ? '████████ · [REDACTED]' : 'TRL 4–5 · Chip Tia X 1.4–1nm'}
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  {accessLevel < 3
                    ? '████████████████████ · Yêu cầu Cấp 3+'
                    : 'Hỏa lực xe tăng hạng nặng · Chờ pin & tản nhiệt'}
                </p>
              </div>
            </div>
          ) : effectiveDossierId === 'gdr' ? (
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
          ) : effectiveDossierId === 'asia' ? (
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
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border divide-y sm:divide-y-0 sm:divide-x divide-white/10 tinted-glass-sub">
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">Cấp quyền Truy cập</p>
                <p className="font-display text-xl font-semibold text-slate-50 mt-1.5">
                  Cấp {bundle.minLevel}+
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Hồ sơ Empress · Đồng bộ trực tuyến
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">Trụ cột / Chủ thể</p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#C084FC] mt-1.5">
                  {bundle.actors.length} hạng mục
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  Cập nhật tức thời từ Empress Studio
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">Mục Đánh giá Chi tiết</p>
                <p className="font-mono text-lg font-semibold tabular-nums text-slate-50 mt-1.5">
                  {bundle.assessments.length} phần
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  {bundle.balance.length} dòng bảng đối chiếu
                </p>
              </div>
              <div className="p-5">
                <p className="font-sans text-xs text-slate-400">Khuyến cáo &amp; Quyết sách</p>
                <p className="font-mono text-lg font-semibold tabular-nums text-[#22D3EE] mt-1.5">
                  {bundle.recommendations.length} khuyến cáo
                </p>
                <p className="font-sans text-xs text-slate-400 mt-1.5">
                  {bundle.postures.length} phương án đại chiến lược
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Interactive Theater Map or Facility / Public Profile / Custom Inspector Section */}
        {effectiveDossierId !== 'imperial_gis' && (
        <section
          id="ban-do"
          className="space-y-6 border tinted-glass p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#C084FC]">
                {effectiveDossierId === 'spacetrek'
                  ? 'Hồ sơ Tổ chức, Trụ sở Tây An (3 Địa điểm Thực địa) & Quỹ Ủy thác Đa phương'
                  : effectiveDossierId === 'blackshores'
                  ? 'Mặt cắt Địa chất Hai Tầng, Radar 180 Hải lý & Giao thức Bóng Tối 4 Lớp'
                  : effectiveDossierId === 'public'
                  ? 'Niên giám Quốc gia, Cơ cấu Ngũ Viện 15 Bộ & Kho Vàng IMF'
                  : effectiveDossierId === 'wuhan'
                  ? 'Hồ sơ Thực địa & Kiểm định Hạng mục'
                  : isBuiltInDossierId(effectiveDossierId)
                  ? 'Phân tích Không gian Chiến lược'
                  : 'Hồ sơ Chủ thể & Trụ cột Phân tích'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50 mt-1">
                {effectiveDossierId === 'spacetrek'
                  ? 'Thâm Không Liên Hiệp (Spacetrek Collective): Đặc khu Tây An, Viện Thâm Không & Học viện Tinh Cự'
                  : effectiveDossierId === 'blackshores'
                  ? 'Đặc khu Mật Hắc Hải Ngạn (黑海岸): Archipelago, Underground Region & Stormy Seas'
                  : effectiveDossierId === 'public'
                  ? 'Thông tin Công khai Trung Hoa Đế quốc (Chinese Empire)'
                  : effectiveDossierId === 'wuhan'
                  ? 'Viện Nghiên cứu Robot học Quốc gia & Tiến độ Bốn Đề án'
                  : effectiveDossierId === 'gdr'
                  ? 'Bản đồ Trục Âu – Á & Hành lang Nam Kinh – Berlin'
                  : effectiveDossierId === 'asia'
                  ? 'Bản đồ Thế trận & Động thái Các Chủ thể'
                  : bundle.catalogTitle}
              </h2>
            </div>

            {/* Accessible Actor / Program Quick-Selector */}
            {bundle.actors.length > 0 && (
              <div
                className="flex flex-wrap items-center gap-1 p-1 border tinted-glass-deep rounded-xs"
                role="tablist"
                aria-label={
                  effectiveDossierId === 'spacetrek'
                    ? 'Chọn trụ cột hồ sơ Thâm Không Liên Hiệp'
                    : effectiveDossierId === 'blackshores'
                    ? 'Chọn trụ cột đặc khu Hắc Hải Ngạn'
                    : effectiveDossierId === 'public'
                    ? 'Chọn trụ cột thông tin công khai'
                    : effectiveDossierId === 'wuhan'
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
            )}
          </div>

          {effectiveDossierId === 'spacetrek' ? (
            <SpacetrekInspector
              pillars={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
              accessLevel={session.level}
            />
          ) : effectiveDossierId === 'blackshores' ? (
            <BlackShoresInspector
              pillars={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          ) : effectiveDossierId === 'public' ? (
            <PublicProfilePanel
              pillars={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          ) : effectiveDossierId === 'wuhan' ? (
            <FacilityInspector
              programs={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
              accessLevel={session.level}
            />
          ) : effectiveDossierId === 'gdr' || effectiveDossierId === 'asia' ? (
            <StrategicMap
              variant={effectiveDossierId === 'gdr' ? 'eurasia' : 'asia'}
              actors={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          ) : (
            <CustomDossierPillarsPanel
              pillars={bundle.actors}
              selectedId={selectedActorId}
              onSelect={setSelectedActorId}
            />
          )}
        </section>
        )}

        {/* Dedicated Top Secret Section for KAN-SEN Prototype Imagery */}
        {effectiveDossierId === 'wuhan' && (
          <KansenClassifiedSection accessLevel={session.level} />
        )}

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
              {effectiveDossierId === 'imperial_gis'
                ? 'Cấu trúc Hành chính 9 Châu, 10 Quân khu, 3 Đặc khu & Bối cảnh Địa – Hạ tầng Toàn quốc'
                : effectiveDossierId === 'spacetrek'
                ? 'Thâm Không Liên Hiệp (Spacetrek Collective): Con Đường Thứ Ba, Hai Trụ cột & Mạch ngầm Đương đại'
                : effectiveDossierId === 'blackshores'
                ? 'Hắc Hải Ngạn (黑海岸): Stormy Seas 180 Hải lý, Lịch sử 1698–1965 & Phòng vệ 4 Lớp'
                : effectiveDossierId === 'public'
                ? 'Hồ sơ Công khai: Ngũ Viện Minh Đình, Kinh tế 49,26T PPP & Kho Vàng 4.161+ Tấn'
                : effectiveDossierId === 'wuhan'
                ? 'Kiểm định Kỹ thuật tại Tổ hợp Cách Vũ Hán 37 km (09/03/2023)'
                : effectiveDossierId === 'gdr'
                ? 'Đánh giá Quan hệ Chiến lược Toàn diện Trung Hoa – CHDC Đức'
                : effectiveDossierId === 'asia'
                ? 'Giải phẫu Khủng hoảng Đồng minh và Thế Gọng kìm QTCS'
                : `Phân tích Chi tiết · ${bundle.catalogTitle}`}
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
                {effectiveDossierId === 'spacetrek'
                  ? 'Bảng Đối chiếu Năng lực, Quỹ Ủy thác & Mạch ngầm Thâm Không Liên Hiệp (1970–2023)'
                  : effectiveDossierId === 'blackshores'
                  ? 'Bảng Kiểm toán Địa vật lý, Tổ hợp Hai Tầng & Giao thức Bóng Tối [REDACTED]'
                  : effectiveDossierId === 'public'
                  ? 'Bảng Tổng hợp Chỉ số Công khai Quốc gia Trung Hoa Đế quốc'
                  : effectiveDossierId === 'wuhan'
                  ? 'Bảng Tổng hợp Mức độ Sẵn sàng Sản xuất & Rủi ro Kỹ thuật'
                  : 'Bảng Cân đối Tương quan Lực lượng & Xu hướng Chuyển dịch'}
              </h3>
              <p className="font-sans text-xs text-slate-400 mt-1">
                {effectiveDossierId === 'spacetrek'
                  ? 'Hồ sơ Công khai Cấp 1+ · Hiến chương 14/10/1970 · Bảo trợ UNESCO · Thành phố Học thuật Tây An'
                  : effectiveDossierId === 'blackshores'
                  ? 'Hồ sơ Niêm phong Bộ An ninh Đế Quốc · Ngày lập [██/██/████ · REDACTED] · Tọa độ Tây Caroline'
                  : effectiveDossierId === 'public'
                  ? 'Niên giám Công khai Chính thức Minh Đình · CST (UTC+8) · +86 · ISO CN · .cn / .中国 / .中國 / .hk'
                  : effectiveDossierId === 'wuhan'
                  ? 'Dữ liệu kiểm định của Amethyst General Intelligence System tại cơ sở Vũ Hán ngày 09/03/2023'
                  : isBuiltInDossierId(effectiveDossierId)
                  ? 'Dữ liệu tổng hợp của Amethyst General Intelligence System tính đến tháng 12 năm 2022'
                  : `Dữ liệu tổng hợp đồng bộ trực tuyến bởi ${bundle.updatedByLabel ?? 'Cấp 4 Empress'}`}
              </p>
            </div>

            <div className="overflow-x-auto border tinted-glass-sub">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/12 tinted-glass-deep font-sans text-xs font-semibold text-slate-300">
                    {effectiveDossierId === 'spacetrek' ? (
                      <>
                        <th className="py-3 px-4">Hạng mục Liên Hiệp</th>
                        <th className="py-3 px-4">Hiện trạng Định chế</th>
                        <th className="py-3 px-4">Quy mô / Tầm nhìn</th>
                        <th className="py-3 px-4">Nguồn lực &amp; Đòn bẩy</th>
                        <th className="py-3 px-4">Biến số / Mạch ngầm</th>
                        <th className="py-3 px-4">Định hướng Điều phối</th>
                      </>
                    ) : effectiveDossierId === 'blackshores' ? (
                      <>
                        <th className="py-3 px-4">Hạng mục Đặc khu</th>
                        <th className="py-3 px-4">Thông số / Tọa độ</th>
                        <th className="py-3 px-4">Phạm vi / Cấu trúc</th>
                        <th className="py-3 px-4">Cơ chế Vận hành</th>
                        <th className="py-3 px-4">Trạng thái / Rủi ro</th>
                        <th className="py-3 px-4">Ưu tiên Bảo mật</th>
                      </>
                    ) : effectiveDossierId === 'public' ? (
                      <>
                        <th className="py-3 px-4">Hạng mục Công khai</th>
                        <th className="py-3 px-4">Thông số Chính thức</th>
                        <th className="py-3 px-4">Chỉ số Quy đổi / Chuẩn hóa</th>
                        <th className="py-3 px-4">Giá trị Cốt lõi</th>
                        <th className="py-3 px-4">Trạng thái / Biến số</th>
                        <th className="py-3 px-4">Định hướng Công báo</th>
                      </>
                    ) : effectiveDossierId === 'wuhan' ? (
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
                        <th className="py-3 px-4">Chủ thể / Hạng mục</th>
                        <th className="py-3 px-4">Thế trận Hiện tại</th>
                        <th className="py-3 px-4">Chỉ số Quân sự / Quy mô</th>
                        <th className="py-3 px-4">Đòn bẩy Kinh tế</th>
                        <th className="py-3 px-4">Nguy cơ Chuyển dịch</th>
                        <th className="py-3 px-4">Đánh giá Ưu tiên</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-sans text-sm">
                  {bundle.balance.map((row, rIdx) => (
                    <tr key={`${row.actor}-${rIdx}`} className="hover:bg-white/[0.04] transition-colors">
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
                {effectiveDossierId === 'spacetrek'
                  ? 'Khuyến cáo Bảo toàn Tính Trung lập Tây An, Giữ Chân Nhân tài Tinh Cự & Điều phối Kỷ nguyên Briscoe'
                  : effectiveDossierId === 'blackshores'
                  ? 'Khuyến cáo Bảo toàn Vỏ bọc 1952, Tối ưu Giao thức Bóng Tối & Hạ tầng Ngầm U-01..U-04'
                  : effectiveDossierId === 'public'
                  ? 'Khuyến cáo Điều phối Ngũ Viện, Đệm Vàng +15% & Nâng HDI Vượt 0,910'
                  : effectiveDossierId === 'wuhan'
                  ? 'Lộ trình Sản xuất Exoskeleton, Pin Niobium & KAN-SEN'
                  : effectiveDossierId === 'gdr'
                  ? 'Lộ trình Giữ vững & Nâng cấp Trục Nam Kinh – Berlin'
                  : effectiveDossierId === 'asia'
                  ? 'Lộ trình Hành động Phá vây cho Đế chế Trung Hoa'
                  : `Khuyến cáo Chiến lược · ${bundle.catalogTitle}`}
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
          {activePosture && (
            <div className="pt-8 border-t border-[#242D42] space-y-6">
              <div>
                <p className="font-mono text-xs text-[#C084FC]">
                  Mô phỏng Quyết sách Ngự lâm
                </p>
                <h3 className="font-display text-2xl font-semibold text-slate-50 mt-1">
                  {effectiveDossierId === 'spacetrek'
                    ? 'So sánh Ba Phương án Điều phối Quan hệ Trung Hoa Đế Quốc – Thâm Không Liên Hiệp'
                    : effectiveDossierId === 'blackshores'
                    ? 'So sánh Ba Phương án Bảo mật & Vận hành Đặc khu Hắc Hải Ngạn'
                    : effectiveDossierId === 'public'
                    ? 'So sánh Ba Phương án Quản trị Ngũ Viện & Điều hành Kho Vàng 4.161+ Tấn'
                    : effectiveDossierId === 'wuhan'
                    ? 'So sánh Ba Phương án Phân bổ Ngân sách Viện Vũ Hán'
                    : effectiveDossierId === 'gdr'
                    ? 'So sánh Ba Phương án Điều hành Quan hệ Nam Kinh – Berlin'
                    : 'So sánh Phương án Đại Chiến lược Tổng thể'}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-5 flex flex-col gap-3">
                  {bundle.postures.map((posture) => {
                    const isSelected = posture.id === activePosture.id;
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
                          {effectiveDossierId === 'spacetrek'
                            ? 'Uy tín Quốc tế & Quỹ Đa phương'
                            : effectiveDossierId === 'blackshores'
                            ? 'Độ Kín Bí mật & An ninh Vành đai'
                            : effectiveDossierId === 'public'
                            ? 'Chỉ số Phát triển & Bình đẳng'
                            : effectiveDossierId === 'wuhan'
                            ? 'Hiệu quả Trang bị Exoskeleton'
                            : effectiveDossierId === 'gdr'
                            ? 'Gắn kết với CHDC Đức'
                            : effectiveDossierId === 'asia'
                            ? 'Khả năng giữ chân Nhật Bản'
                            : 'Tác động Đối tác & An ninh'}
                        </dt>
                        <dd className="font-mono text-sm font-semibold tabular-nums text-slate-100 mt-1">
                          {activePosture.projectedOutcome.japanRetention}
                        </dd>
                      </div>
                      <div className="border tinted-glass-deep p-3.5">
                        <dt className="font-sans text-xs text-slate-400">
                          {effectiveDossierId === 'spacetrek'
                            ? 'Giữ chân Nhân tài & Hợp tác Viện – Học viện'
                            : effectiveDossierId === 'blackshores'
                            ? 'Tự chủ Năng lượng & Hậu cần Ngầm'
                            : effectiveDossierId === 'public'
                            ? 'Bản vị 28.100 CN¥ & Kho Vàng'
                            : effectiveDossierId === 'wuhan'
                            ? 'Tiến độ Pin Niobium & KAN-SEN'
                            : effectiveDossierId === 'gdr'
                            ? 'Tác động lên Sườn Tây Nga'
                            : effectiveDossierId === 'asia'
                            ? 'Khả năng giữ chân Triều Tiên'
                            : 'Cân bằng Khu vực & Tự chủ'}
                        </dt>
                        <dd className="font-mono text-sm font-semibold tabular-nums text-[#C084FC] mt-1">
                          {activePosture.projectedOutcome.dprkRetention}
                        </dd>
                      </div>
                      <div className="border tinted-glass-deep p-3.5">
                        <dt className="font-sans text-xs text-slate-400">
                          {effectiveDossierId === 'spacetrek'
                            ? 'Rủi ro Chảy máu Chất xám / Chính trị hóa'
                            : effectiveDossierId === 'blackshores'
                            ? 'Nguy cơ Bị Lộ / Soi chiếu Ngoại quốc'
                            : 'Nguy cơ Cô lập / Vòng vây QTCS'}
                        </dt>
                        <dd className="font-sans text-sm font-semibold text-[#FB7185] mt-1">
                          {activePosture.projectedOutcome.encirclementRisk}
                        </dd>
                      </div>
                      <div className="border tinted-glass-deep p-3.5">
                        <dt className="font-sans text-xs text-slate-400">
                          {effectiveDossierId === 'spacetrek'
                            ? 'Chi phí Đồng tài trợ & Bảo đảm Tự chủ'
                            : effectiveDossierId === 'blackshores'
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
          )}
        </section>
      </main>

      {/* Quiet Archival Footer */}
      <footer className="relative z-10 border-t tinted-glass mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 font-sans text-xs text-slate-400">
          <span>
            Amethyst General Intelligence System (-An Imperial General Intelligence System-) · Hồ sơ {activeDossierEntry.displayCode}/{totalVisibleCode} · {bundle.meta.documentRef}
          </span>
          <span>
            {isActivePrivy
              ? 'Hồ sơ Privy Hoàng gia · Chỉ Cấp 4 Empress · Khóa cứng biệt lập trên Firebase'
              : effectiveDossierId === 'imperial_gis'
              ? 'Bản đồ Địa chính & GIS Công khai Trung Hoa Đế quốc · 9 Châu · 10 Quân khu · 3 Đặc khu · 4 Chế độ Hiển thị'
              : effectiveDossierId === 'spacetrek'
              ? 'Hồ sơ Công khai Quốc tế · Thâm Không Liên Hiệp (Spacetrek Collective) · Hiến chương 14/10/1970 · TP Học thuật Tây An'
              : effectiveDossierId === 'blackshores'
              ? 'Hồ sơ Tối mật Bộ An ninh Đế Quốc · Đặc khu Hắc Hải Ngạn (黑海岸) · Giao thức Bóng Tối Cấp 4 · [REDACTED]'
              : effectiveDossierId === 'public'
              ? 'Công báo Chính thức Trung Hoa Đế quốc (Chinese Empire) · Thủ đô Minh Đình · .cn / .中国 / .中國 / .hk'
              : isBuiltInDossierId(effectiveDossierId)
              ? 'Lưu hành nội bộ cho kịch bản địa chính trị Đế chế Trung Hoa (Kinh đô Nam Kinh · Hậu Nội chiến Mỹ 2022)'
              : `Hồ sơ mở rộng bởi Cấp 4 Empress · Đồng bộ trực tuyến trên Amethyst GIS`}
          </span>
        </div>
      </footer>

      {/* Level 4 Empress Authoring Studio Modal */}
      {session.canEdit && editorState && (
        <EmpressEditorModal
          initialDossier={editorState.dossier}
          isCreatingNew={editorState.isCreatingNew}
          accountLabel={session.accountName}
          firebaseUser={firebaseUser}
          isCloudAdmin={isCloudAdmin}
          onClose={() => setEditorState(null)}
          onSaved={(savedId, savedMinLevel) => {
            setEditorState(null);
            setDossierId(savedId);
            showToast(
              savedMinLevel === 4
                ? 'Đã lưu hồ sơ vào Kho Privy (Khóa cứng Firebase · Chỉ Cấp 4 Empress).'
                : 'Đã lưu và đồng bộ nội dung hồ sơ tới toàn bộ hệ thống.'
            );
          }}
          onDeleted={(deletedId) => {
            setEditorState(null);
            if (!isBuiltInDossierId(deletedId)) {
              const fallback = visibleDossiers.find((d) => d.id !== deletedId);
              if (fallback) setDossierId(fallback.id);
              showToast('Đã xóa hồ sơ khỏi hệ thống đồng bộ.');
            } else {
              showToast('Đã khôi phục hồ sơ về nguyên bản gốc toàn hệ thống.');
            }
          }}
        />
      )}

      {/* Full-Screen 1980s NASA Retro Vector CNSA Earth–Moon Orbital Page */}
      {isOrbitalViewOpen && (
        <CnsaOrbitalView onBack={() => setIsOrbitalViewOpen(false)} />
      )}
        </>
      )}
    </div>
  );
}
