import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';

export type AccessLevel = 1 | 2 | 3;

export interface AccessSession {
  level: AccessLevel;
  roleLabel: string;
  codeUsed: string;
}

export function resolveAccessCode(rawInput: string): AccessSession | null {
  const normalized = rawInput.trim();
  if (normalized === 'Login_Casual') {
    return {
      level: 1,
      roleLabel: 'Cấp 1 · Công khai',
      codeUsed: normalized,
    };
  }
  if (normalized === 'Login_Researcher') {
    return {
      level: 2,
      roleLabel: 'Cấp 2 · Nghiên cứu',
      codeUsed: normalized,
    };
  }
  if (normalized === 'Login_Administator' || normalized === 'Login_Administrator') {
    return {
      level: 3,
      roleLabel: 'Cấp 3 · Quản trị',
      codeUsed: normalized,
    };
  }
  return null;
}

interface LoginWelcomeOverlayProps {
  onLoginSuccess: (session: AccessSession) => void;
}

export const LoginWelcomeOverlay: React.FC<LoginWelcomeOverlayProps> = ({
  onLoginSuccess,
}) => {
  const [loginCode, setLoginCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const session = resolveAccessCode(loginCode);
    if (!session) {
      setErrorMessage('Mã truy cập không hợp lệ. Vui lòng kiểm tra lại định danh cấp quyền.');
      inputRef.current?.focus();
      return;
    }
    setErrorMessage(null);
    setLoginCode('');
    onLoginSuccess(session);
  };

  return (
    <main
      id="top"
      className="relative z-10 min-h-[calc(100vh-88px)] flex flex-col items-center justify-center px-6 py-16 text-center"
    >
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
              onChange={(e) => {
                setLoginCode(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Nhập mã đăng nhập..."
              autoComplete="off"
              spellCheck={false}
              aria-invalid={Boolean(errorMessage)}
              className="flex-1 min-w-0 px-4 py-3 bg-[#101218]/65 backdrop-blur-md border border-white/25 focus:border-[#22D3EE] focus:outline-none font-mono text-sm text-slate-50 placeholder:text-slate-400 transition-colors"
            />
            <button
              type="submit"
              className="cyber-clip-btn inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#A855F7] bg-[#9333EA]/90 hover:bg-[#7E22CE] text-[#FAF5FF] font-display text-xs sm:text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <span>Đăng nhập</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {errorMessage && (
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
