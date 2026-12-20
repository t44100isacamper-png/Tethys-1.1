import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { BackgroundSwitchButton } from './BackgroundSwitchButton';

export type AccessLevel = 1 | 2 | 3 | 4;

export interface AccessSession {
  level: AccessLevel;
  roleLabel: string;
  accountName: string;
  canEdit: boolean;
}

const RETRIEVAL_DELAY_MS = 5000;

const ACCOUNT_DIRECTORY: Record<string, { level: AccessLevel; roleLabel: string }> = {
  // Legacy clearance passcodes (kept alongside the 10 new accounts)
  Login_Casual: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  Login_Researcher: { level: 2, roleLabel: 'Cấp 2 · Nghiên cứu' },
  Login_Administator: { level: 3, roleLabel: 'Cấp 3 · Quản trị' },
  Login_Administrator: { level: 3, roleLabel: 'Cấp 3 · Quản trị' },

  // 10 New Account Passcodes (with #10 arisialaurel0 granted Level 4: Empress)
  yukito974: { level: 3, roleLabel: 'Cấp 3 · Quản trị' },
  augscor01: { level: 2, roleLabel: 'Cấp 2 · Nghiên cứu' },
  huydelta06: { level: 2, roleLabel: 'Cấp 2 · Nghiên cứu' },
  pashchenko_92: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  honganh1988: { level: 3, roleLabel: 'Cấp 3 · Quản trị' },
  wholesomevietnamese_1917: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  'p.anhcomrade5859': { level: 2, roleLabel: 'Cấp 2 · Nghiên cứu' },
  ziera390: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  bubbly_seahorse_34193: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  KagamiRudolf: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  tonan230: { level: 1, roleLabel: 'Cấp 1 · Công khai' },
  arisialaurel0: { level: 4, roleLabel: 'Cấp 4 · Empress' },
};

export function resolveAccessCode(rawInput: string): AccessSession | null {
  const normalized = rawInput.trim();
  if (!normalized) return null;

  const entry = ACCOUNT_DIRECTORY[normalized];
  if (!entry) return null;

  return {
    level: entry.level,
    roleLabel: entry.roleLabel,
    accountName: normalized,
    canEdit: entry.level === 4,
  };
}

interface LoginWelcomeOverlayProps {
  onLoginSuccess: (session: AccessSession) => void;
  bgActiveIndex: number;
  bgAutoCycle: boolean;
  onCycleBgManual: () => void;
  onToggleBgAutoCycle: () => void;
}

export const LoginWelcomeOverlay: React.FC<LoginWelcomeOverlayProps> = ({
  onLoginSuccess,
  bgActiveIndex,
  bgAutoCycle,
  onCycleBgManual,
  onToggleBgAutoCycle,
}) => {
  const [loginCode, setLoginCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRetrieving, setIsRetrieving] = useState(false);
  const [retrievalProgress, setRetrievalProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRetrieving) return;

    const session = resolveAccessCode(loginCode);
    if (!session) {
      setErrorMessage('Mã truy cập không hợp lệ. Vui lòng kiểm tra lại định danh cấp quyền.');
      inputRef.current?.focus();
      return;
    }

    setErrorMessage(null);

    // Level 4 (Empress) bypasses the forced 5-second delay and enters immediately
    if (session.level === 4) {
      setLoginCode('');
      onLoginSuccess(session);
      return;
    }

    // Levels 1-3: enforce a 5-second retrieval delay with smooth progress tracking
    setIsRetrieving(true);
    setRetrievalProgress(0);

    const startTime = performance.now();
    const tick = (now: number) => {
      const ratio = Math.min(1, (now - startTime) / RETRIEVAL_DELAY_MS);
      setRetrievalProgress(ratio);
      if (ratio < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };
    rafRef.current = window.requestAnimationFrame(tick);

    timeoutRef.current = window.setTimeout(() => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      timeoutRef.current = null;
      setRetrievalProgress(1);
      setIsRetrieving(false);
      setLoginCode('');
      onLoginSuccess(session);
    }, RETRIEVAL_DELAY_MS);
  };

  const progressPercent = Math.round(retrievalProgress * 100);

  return (
    <main
      id="top"
      className="relative z-10 min-h-[calc(100vh-88px)] flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      {/* Top-Right Background Switcher Positioned Below Top Header Margin */}
      <div className="absolute top-4 right-4 sm:top-5 sm:right-6 lg:right-8 z-20 no-print">
        <BackgroundSwitchButton
          activeIndex={bgActiveIndex}
          autoCycle={bgAutoCycle}
          onManualCycle={onCycleBgManual}
          onToggleAutoCycle={onToggleBgAutoCycle}
        />
      </div>

      <div className="w-full max-w-2xl flex flex-col items-center space-y-8">
        {/* Frameless Welcome Message Floating Directly Over Background Artwork */}
        <div className="space-y-3 [text-shadow:0_2px_24px_rgba(0,0,0,0.92)]">
          <p className="font-mono text-xs sm:text-sm tracking-[0.22em] text-[#22D3EE] font-medium">
            Chào mừng đến với Kho Lưu trữ Hồ sơ Hoàng gia
          </p>

          <h1 className="flex flex-col items-center">
            <span className="font-display text-4xl sm:text-6xl font-bold tracking-wide text-slate-50 leading-none">
              Amethyst
            </span>
            <span className="font-display text-xl sm:text-3xl font-semibold tracking-[0.08em] text-slate-100 leading-tight mt-1.5">
              General Intelligence System
            </span>
          </h1>

          <p className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#C084FC] font-medium pt-1">
            -An Imperial General Intelligence System-
          </p>

          <p className="font-sans text-sm sm:text-base text-slate-200 max-w-lg mx-auto pt-2 leading-relaxed">
            Nhập mã truy cập để xác thực cấp quyền và mở danh mục hồ sơ được phép truy xuất.
          </p>
        </div>

        {/* Single Frameless Login Input Bar Directly Over Background */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-md space-y-3"
          aria-label="Biểu mẫu đăng nhập phân quyền hệ thống"
        >
          <label htmlFor="amethyst-login-input" className="sr-only">
            Mã đăng nhập truy cập hồ sơ
          </label>
          <div className="flex items-stretch gap-2">
            <input
              ref={inputRef}
              id="amethyst-login-input"
              type="text"
              value={loginCode}
              disabled={isRetrieving}
              onChange={(e) => {
                setLoginCode(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Nhập mã đăng nhập..."
              autoComplete="off"
              spellCheck={false}
              aria-invalid={Boolean(errorMessage)}
              className="flex-1 min-w-0 px-4 py-3 bg-[#101218]/65 backdrop-blur-md border border-white/25 focus:border-[#22D3EE] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed font-mono text-sm text-slate-50 placeholder:text-slate-400 transition-colors"
            />
            <button
              type="submit"
              disabled={isRetrieving}
              className="cyber-clip-btn inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#A855F7] bg-[#9333EA]/90 hover:bg-[#7E22CE] disabled:opacity-75 disabled:cursor-not-allowed text-[#FAF5FF] font-display text-xs sm:text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              {isRetrieving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Đang truy xuất</span>
                </>
              ) : (
                <>
                  <span>Đăng nhập</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {isRetrieving && (
            <div
              role="status"
              aria-live="polite"
              className="pt-1.5 space-y-2 text-left [text-shadow:0_2px_14px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between gap-3 font-mono text-xs sm:text-sm">
                <span className="inline-flex items-center gap-2 text-[#22D3EE] tracking-[0.06em]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
                  <span>Please Wait... Retrieving...</span>
                </span>
                <span className="text-slate-300 tabular-nums text-xs">
                  {progressPercent}%
                </span>
              </div>
              <div
                aria-hidden="true"
                className="w-full h-[2px] bg-white/15 overflow-hidden"
              >
                <div
                  className="w-full h-full origin-left bg-gradient-to-r from-[#A855F7] via-[#22D3EE] to-[#22D3EE] motion-reduce:transition-none"
                  style={{ transform: `scaleX(${retrievalProgress})` }}
                />
              </div>
            </div>
          )}

          {errorMessage && !isRetrieving && (
            <p
              role="alert"
              className="inline-flex items-center justify-center gap-2 font-sans text-xs sm:text-sm font-medium text-[#FB7185] [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </p>
          )}
        </form>
      </div>
    </main>
  );
};
