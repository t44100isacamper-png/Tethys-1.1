import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Image as ImageIcon, Repeat } from 'lucide-react';

export interface BackgroundWallpaper {
  id: string;
  code: string;
  label: string;
  src: string;
  objectPositionClass: string;
}

export const BACKGROUND_WALLPAPERS: BackgroundWallpaper[] = [
  {
    id: 'bg-01',
    code: '01',
    label: 'Ảnh nền #1',
    src: '/assets/aistudio/blackshores_bg_vertical.png',
    objectPositionClass: 'object-[50%_35%]',
  },
  {
    id: 'bg-02',
    code: '02',
    label: 'Ảnh nền #2',
    src: '/assets/aistudio/image_ba4ec881.png',
    objectPositionClass: 'object-center',
  },
];

const STORAGE_BG_PREF_KEY = 'amethyst_gis_background_pref_v1';
const AUTO_CYCLE_INTERVAL_MS = 60_000;
const HOLD_DURATION_MS = 2_000;

export interface BackgroundPreference {
  activeIndex: number;
  autoCycle: boolean;
  lastChangedAt: number;
}

function sanitizePreference(raw: unknown): BackgroundPreference {
  const fallback: BackgroundPreference = {
    activeIndex: 0,
    autoCycle: false,
    lastChangedAt: Date.now(),
  };

  if (!raw || typeof raw !== 'object') return fallback;
  const candidate = raw as Partial<BackgroundPreference>;
  const count = BACKGROUND_WALLPAPERS.length;
  const rawIdx = typeof candidate.activeIndex === 'number' && Number.isFinite(candidate.activeIndex)
    ? Math.floor(candidate.activeIndex)
    : 0;
  const safeIndex = ((rawIdx % count) + count) % count;

  return {
    activeIndex: safeIndex,
    autoCycle: Boolean(candidate.autoCycle),
    lastChangedAt:
      typeof candidate.lastChangedAt === 'number' && Number.isFinite(candidate.lastChangedAt)
        ? candidate.lastChangedAt
        : Date.now(),
  };
}

function readStoredPreference(): BackgroundPreference {
  try {
    const raw = localStorage.getItem(STORAGE_BG_PREF_KEY);
    if (!raw) return sanitizePreference(null);
    return sanitizePreference(JSON.parse(raw));
  } catch {
    return sanitizePreference(null);
  }
}

function writeStoredPreference(pref: BackgroundPreference): void {
  try {
    localStorage.setItem(STORAGE_BG_PREF_KEY, JSON.stringify(pref));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function useBackgroundPreference() {
  const [pref, setPref] = useState<BackgroundPreference>(() => readStoredPreference());

  // Sync across tabs on the same device via localStorage storage event
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_BG_PREF_KEY) return;
      if (!event.newValue) {
        setPref(sanitizePreference(null));
        return;
      }
      try {
        setPref(sanitizePreference(JSON.parse(event.newValue)));
      } catch {
        // Ignore malformed payload
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Sequential 1-minute auto-cycle timer when autoCycle is active
  useEffect(() => {
    if (!pref.autoCycle) return;

    const elapsed = Math.max(0, Date.now() - pref.lastChangedAt);
    const remaining =
      elapsed >= AUTO_CYCLE_INTERVAL_MS
        ? AUTO_CYCLE_INTERVAL_MS - (elapsed % AUTO_CYCLE_INTERVAL_MS)
        : AUTO_CYCLE_INTERVAL_MS - elapsed;

    const timeoutId = window.setTimeout(() => {
      setPref((current) => {
        if (!current.autoCycle) return current;
        const next: BackgroundPreference = {
          activeIndex: (current.activeIndex + 1) % BACKGROUND_WALLPAPERS.length,
          autoCycle: true,
          lastChangedAt: Date.now(),
        };
        writeStoredPreference(next);
        return next;
      });
    }, Math.max(250, remaining));

    return () => window.clearTimeout(timeoutId);
  }, [pref.autoCycle, pref.activeIndex, pref.lastChangedAt]);

  // Quick click: immediately switch to the next wallpaper and turn OFF auto-cycle
  const cycleManual = useCallback(() => {
    setPref((current) => {
      const next: BackgroundPreference = {
        activeIndex: (current.activeIndex + 1) % BACKGROUND_WALLPAPERS.length,
        autoCycle: false,
        lastChangedAt: Date.now(),
      };
      writeStoredPreference(next);
      return next;
    });
  }, []);

  // 2-second hold: toggle sequential 1-minute auto-cycle mode
  const toggleAutoCycle = useCallback(() => {
    setPref((current) => {
      const next: BackgroundPreference = {
        activeIndex: current.activeIndex,
        autoCycle: !current.autoCycle,
        lastChangedAt: Date.now(),
      };
      writeStoredPreference(next);
      return next;
    });
  }, []);

  return {
    activeIndex: pref.activeIndex,
    autoCycle: pref.autoCycle,
    activeWallpaper: BACKGROUND_WALLPAPERS[pref.activeIndex] ?? BACKGROUND_WALLPAPERS[0],
    cycleManual,
    toggleAutoCycle,
  };
}

interface BackgroundSwitchButtonProps {
  activeIndex: number;
  autoCycle: boolean;
  onManualCycle: () => void;
  onToggleAutoCycle: () => void;
  size?: 'compact' | 'default';
  className?: string;
}

export const BackgroundSwitchButton: React.FC<BackgroundSwitchButtonProps> = ({
  activeIndex,
  autoCycle,
  onManualCycle,
  onToggleAutoCycle,
  size = 'default',
  className = '',
}) => {
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [flashState, setFlashState] = useState<'on' | 'off' | null>(null);

  const holdActiveRef = useRef(false);
  const holdCompletedRef = useRef(false);
  const holdStartRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);
  const autoCycleRef = useRef(autoCycle);

  useEffect(() => {
    autoCycleRef.current = autoCycle;
  }, [autoCycle]);

  const stopHoldLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    holdActiveRef.current = false;
    setIsHolding(false);
    setHoldProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const triggerFlash = useCallback((nextAutoState: boolean) => {
    setFlashState(nextAutoState ? 'on' : 'off');
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => {
      setFlashState(null);
      flashTimerRef.current = null;
    }, 520);
  }, []);

  const beginHold = useCallback(() => {
    if (holdActiveRef.current) return;
    holdActiveRef.current = true;
    holdCompletedRef.current = false;
    holdStartRef.current = performance.now();
    setIsHolding(true);
    setHoldProgress(0);

    const tick = (now: number) => {
      if (!holdActiveRef.current) return;
      const elapsed = now - holdStartRef.current;
      const ratio = Math.min(1, elapsed / HOLD_DURATION_MS);
      setHoldProgress(ratio);

      if (ratio >= 1) {
        holdCompletedRef.current = true;
        stopHoldLoop();
        const willEnable = !autoCycleRef.current;
        onToggleAutoCycle();
        triggerFlash(willEnable);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [onToggleAutoCycle, stopHoldLoop, triggerFlash]);

  const finishHoldOnRelease = useCallback(() => {
    if (!holdActiveRef.current) return;
    const completed = holdCompletedRef.current;
    stopHoldLoop();
    if (!completed) {
      onManualCycle();
    }
  }, [onManualCycle, stopHoldLoop]);

  const cancelHold = useCallback(() => {
    if (!holdActiveRef.current) return;
    holdCompletedRef.current = false;
    stopHoldLoop();
  }, [stopHoldLoop]);

  const currentWallpaper = BACKGROUND_WALLPAPERS[activeIndex] ?? BACKGROUND_WALLPAPERS[0];
  const progressDashOffset = 100 * (1 - holdProgress);

  const sizeClasses =
    size === 'compact'
      ? 'h-[28px] px-2 gap-1.5 text-[11px]'
      : 'h-9 px-3 gap-2 text-xs';

  const surfaceClasses =
    flashState === 'on'
      ? 'border-[#22D3EE] bg-[#113140]/95 text-[#E0F2FE]'
      : flashState === 'off'
      ? 'border-[#C084FC] bg-[#241638]/95 text-[#FAF5FF]'
      : isHolding
      ? 'border-[#22D3EE]/70 bg-[#152030]/90 text-slate-50'
      : autoCycle
      ? 'border-[#22D3EE]/75 bg-[#0F2430]/85 text-[#E0F2FE] hover:border-[#22D3EE] hover:bg-[#132E3D]/90'
      : 'border-white/18 bg-[#1C1F26]/78 text-slate-300 hover:border-[#A855F7]/85 hover:text-slate-50 hover:bg-[#221A33]/85';

  const tooltipText = autoCycle
    ? `Ảnh nền #${currentWallpaper.code} · Đang đổi tự động mỗi 1 phút (Bấm để đổi & tắt tự động · Giữ 2s để tắt)`
    : `Ảnh nền #${currentWallpaper.code} · Bấm để đổi ảnh nền · Giữ 2s để bật tự động đổi mỗi 1 phút`;

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        beginHold();
      }}
      onPointerUp={() => finishHoldOnRelease()}
      onPointerLeave={() => cancelHold()}
      onPointerCancel={() => cancelHold()}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          if (!e.repeat) beginHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          finishHoldOnRelease();
        }
      }}
      onBlur={() => cancelHold()}
      onClick={(e) => {
        // Pointer and keyboard handlers own the tap-vs-hold lifecycle cleanly
        e.preventDefault();
      }}
      aria-label={tooltipText}
      aria-pressed={autoCycle}
      title={tooltipText}
      className={`relative inline-flex items-center justify-center border font-mono font-medium select-none touch-none whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${sizeClasses} ${surfaceClasses} ${className}`}
    >
      {/* 2-Second Perimeter Progress Trace Overlay (Visible While Holding) */}
      {isHolding && (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-px w-[calc(100%+2px)] h-[calc(100%+2px)] overflow-visible"
        >
          <defs>
            <linearGradient id={`hold-grad-${gradientId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="55%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect
            x="1"
            y="1"
            width="98"
            height="98"
            fill="none"
            stroke="rgba(34, 211, 238, 0.22)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="1"
            y="1"
            width="98"
            height="98"
            fill="none"
            stroke={`url(#hold-grad-${gradientId})`}
            strokeWidth="2.4"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={progressDashOffset}
          />
        </svg>
      )}

      {/* Subtle Bottom Fill Bar Cue While Holding */}
      {isHolding && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
          style={{ transform: `scaleX(${holdProgress})` }}
        />
      )}

      {autoCycle ? (
        <Repeat
          className={`${size === 'compact' ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-[#22D3EE] shrink-0`}
          aria-hidden="true"
        />
      ) : (
        <ImageIcon
          className={`${size === 'compact' ? 'w-3 h-3' : 'w-3.5 h-3.5'} ${
            isHolding ? 'text-[#22D3EE]' : 'text-[#C084FC]'
          } shrink-0`}
          aria-hidden="true"
        />
      )}

      <span className="tabular-nums tracking-tight">{currentWallpaper.code}</span>

      {autoCycle && (
        <span className="text-[10px] font-semibold tracking-wider text-[#22D3EE]">
          AUTO
        </span>
      )}
    </button>
  );
};
