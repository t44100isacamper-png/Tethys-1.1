import React, { useState } from 'react';
import {
  X,
  Save,
  Plus,
  Trash2,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  LogIn,
  LogOut,
  Loader2,
  Crown,
  Lock,
} from 'lucide-react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, BOOTSTRAP_ADMIN_EMAIL, googleProvider } from '../firebase';
import {
  deleteDossierFromCloud,
  type DossierMinLevel,
  isBuiltInDossierId,
  ManagedDossier,
  saveDossierToCloud,
} from '../services/dossierStore';
import type { HorizonId } from '../data/briefingData';

type EditorTab = 'general' | 'assessments' | 'actors' | 'balance' | 'recommendations' | 'postures';

interface EmpressEditorModalProps {
  initialDossier: ManagedDossier;
  isCreatingNew: boolean;
  accountLabel: string;
  firebaseUser: User | null;
  isCloudAdmin: boolean;
  onClose: () => void;
  onSaved: (savedId: string, minLevel: DossierMinLevel) => void;
  onDeleted: (deletedId: string) => void;
}

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'general', label: '1. Tổng quan & Cấp quyền' },
  { id: 'assessments', label: '2. Mục Đánh giá' },
  { id: 'actors', label: '3. Chủ thể / Trụ cột' },
  { id: 'balance', label: '4. Bảng Đối chiếu' },
  { id: 'recommendations', label: '5. Khuyến cáo' },
  { id: 'postures', label: '6. Quyết sách' },
];

const HORIZON_OPTIONS: { value: HorizonId; label: string }[] = [
  { value: 'short', label: 'Ngắn hạn (0–3 tháng)' },
  { value: 'medium', label: 'Trung hạn (3–12 tháng)' },
  { value: 'long', label: 'Dài hạn (1–3 năm)' },
  { value: 'contingency', label: 'Dự phòng Khẩn cấp' },
];

function cloneDossier(src: ManagedDossier): ManagedDossier {
  return JSON.parse(JSON.stringify(src)) as ManagedDossier;
}

export const EmpressEditorModal: React.FC<EmpressEditorModalProps> = ({
  initialDossier,
  isCreatingNew,
  accountLabel,
  firebaseUser,
  isCloudAdmin,
  onClose,
  onSaved,
  onDeleted,
}) => {
  const [draft, setDraft] = useState<ManagedDossier>(() => cloneDossier(initialDossier));
  const [activeTab, setActiveTab] = useState<EditorTab>('general');
  const [saving, setSaving] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isBuiltIn = isBuiltInDossierId(draft.id);

  const handleGoogleConnect = async () => {
    setErrorMsg(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `Không thể kết nối Google: ${err.message}`
          : 'Không thể kết nối tài khoản Google.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleDisconnect = async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSave = async () => {
    setErrorMsg(null);
    if (!firebaseUser) {
      setErrorMsg('Hãy nhấn "Kết nối Google" ở thanh trên cùng để xác thực quyền đồng bộ đám mây.');
      return;
    }
    if (!isCloudAdmin) {
      setErrorMsg(
        `Tài khoản Google hiện tại (${firebaseUser.email ?? 'không rõ'}) chưa được cấp quyền ghi Firestore. Hãy đăng nhập bằng ${BOOTSTRAP_ADMIN_EMAIL}.`
      );
      return;
    }
    if (!draft.catalogTitle.trim() || !draft.meta.title.trim()) {
      setErrorMsg('Tên hiển thị danh mục và tiêu đề hồ sơ không được để trống.');
      return;
    }

    setSaving(true);
    try {
      await saveDossierToCloud(draft, `${accountLabel} · Empress`);
      onSaved(draft.id, draft.minLevel);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể lưu hồ sơ lên máy chủ đồng bộ.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOrReset = async () => {
    setErrorMsg(null);
    if (!firebaseUser || !isCloudAdmin) {
      setErrorMsg('Cần đăng nhập Google quản trị Empress để thực hiện thao tác này.');
      return;
    }
    setSaving(true);
    try {
      await deleteDossierFromCloud(draft.id, draft.minLevel);
      onDeleted(draft.id);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Không thể xóa dữ liệu đồng bộ trên máy chủ.'
      );
    } finally {
      setSaving(false);
      setConfirmDelete(false);
      setConfirmReset(false);
    }
  };

  const inputClass =
    'w-full bg-[#1C2029] border border-[#353B48] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE] transition-colors';
  const labelClass = 'block font-mono text-[11px] text-slate-400 mb-1';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Phòng Soạn thảo Cấp 4 Empress"
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-6 overflow-hidden"
    >
      {/* 100% Solid Opaque Modal Surface */}
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#14161B] opacity-100 border border-[#353B48] shadow-[0_24px_80px_rgba(0,0,0,0.92)] flex flex-col">
        {/* Top Modal Header */}
        <div className="px-5 py-4 border-b border-[#2A303C] bg-[#181B22] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C084FC]">
              Cấp 4 · Empress Authoring Studio · Đồng bộ Firebase
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-0.5">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-50">
                {isCreatingNew ? 'Khởi tạo Hồ sơ Mới' : `Chỉnh sửa: ${draft.catalogTitle}`}
              </h2>
              {draft.minLevel === 4 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#D97706] bg-[#2A1F0D] font-mono text-[10px] font-semibold tracking-wider text-[#FCD34D]">
                  <Crown className="w-3 h-3" aria-hidden="true" />
                  <span>PRIVY · CẤP 4</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {firebaseUser ? (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1C2029] border border-[#353B48] text-xs">
                <ShieldCheck
                  className={`w-4 h-4 shrink-0 ${
                    isCloudAdmin ? 'text-[#22D3EE]' : 'text-amber-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-slate-200 max-w-[180px] truncate">
                  {firebaseUser.email}
                </span>
                <button
                  type="button"
                  onClick={handleGoogleDisconnect}
                  disabled={authBusy}
                  title="Đổi tài khoản Google"
                  className="text-slate-400 hover:text-[#FB7185] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGoogleConnect}
                disabled={authBusy}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#211A33] border border-[#A855F7] hover:bg-[#9333EA] text-xs font-display font-semibold text-[#FAF5FF] transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{authBusy ? 'Đang xác thực...' : 'Kết nối Google để Đồng bộ'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình soạn thảo"
              className="p-2 text-slate-400 hover:text-slate-100 border border-[#353B48] bg-[#1C2029] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Cloud Auth Status Banner if needed */}
        {(!firebaseUser || !isCloudAdmin) && (
          <div className="px-5 py-2.5 bg-[#1F1A29] border-b border-[#4C2A78] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
              <span>
                {!firebaseUser
                  ? 'Bạn có thể soạn thảo ngay bây giờ. Để lưu và đồng bộ thời gian thực tới toàn bộ thiết bị, hãy kết nối tài khoản Google quản trị.'
                  : `Tài khoản ${firebaseUser.email} không có quyền ghi Empress. Hãy chuyển sang ${BOOTSTRAP_ADMIN_EMAIL}.`}
              </span>
            </div>
            {!firebaseUser && (
              <button
                type="button"
                onClick={handleGoogleConnect}
                disabled={authBusy}
                className="font-mono text-[11px] text-[#22D3EE] underline cursor-pointer"
              >
                Kết nối ngay
              </button>
            )}
          </div>
        )}

        {/* Section Tabs */}
        <div className="px-5 py-2.5 border-b border-[#2A303C] bg-[#161920] flex flex-wrap gap-1.5">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-display font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#211A33] border-[#22D3EE] text-[#22D3EE]'
                    : 'bg-[#1C2029] border-[#2D3340] text-slate-300 hover:border-[#A855F7] hover:text-slate-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[#14161B]">
          {errorMsg && (
            <div className="p-3.5 bg-[#2A1520] border border-[#FB7185] text-xs text-[#FECDD3] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#FB7185] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* TAB 1: GENERAL & CLEARANCE */}
          {activeTab === 'general' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className={labelClass}>Tên ngắn trên Menu Hồ sơ</label>
                  <input
                    type="text"
                    value={draft.catalogTitle}
                    onChange={(e) => setDraft({ ...draft, catalogTitle: e.target.value })}
                    className={inputClass}
                    maxLength={160}
                  />
                </div>
                <div>
                  <label className={labelClass}>Cấp quyền Tối thiểu được xem</label>
                  <select
                    value={draft.minLevel}
                    onChange={(e) => {
                      const nextLevel = Number(e.target.value) as DossierMinLevel;
                      const prevClass = draft.meta.classification;
                      const isDefaultTemplateClass =
                        prevClass === 'CÔNG KHAI · CẤP 1' ||
                        prevClass === 'NGHIÊN CỨU NỘI BỘ · CẤP 2' ||
                        prevClass === 'TỐI MẬT · CHỈ CẤP 3–4' ||
                        prevClass === 'PRIVY · CHỈ CẤP 4 EMPRESS';
                      const nextClass = isDefaultTemplateClass
                        ? nextLevel === 1
                          ? 'CÔNG KHAI · CẤP 1'
                          : nextLevel === 2
                          ? 'NGHIÊN CỨU NỘI BỘ · CẤP 2'
                          : nextLevel === 3
                          ? 'TỐI MẬT · CHỈ CẤP 3–4'
                          : 'PRIVY · CHỈ CẤP 4 EMPRESS'
                        : prevClass;
                      setDraft({
                        ...draft,
                        minLevel: nextLevel,
                        meta: { ...draft.meta, classification: nextClass },
                      });
                    }}
                    className={
                      draft.minLevel === 4
                        ? 'w-full bg-[#241C0F] border border-[#D97706] px-3 py-2 text-sm text-[#FEF3C7] focus:outline-none focus:border-[#FCD34D] transition-colors'
                        : inputClass
                    }
                  >
                    <option value={1}>Cấp 1 · Công khai (Tất cả xem được)</option>
                    <option value={2}>Cấp 2 · Nghiên cứu (Cấp 2, 3, 4)</option>
                    <option value={3}>Cấp 3 · Quản trị (Chỉ Cấp 3 &amp; 4)</option>
                    <option value={4}>Cấp 4 · Privy (Chỉ Empress · Khóa cứng Firebase)</option>
                  </select>
                </div>
              </div>

              {draft.minLevel === 4 && (
                <div className="p-3.5 bg-[#221A0E] border border-[#D97706] flex items-start gap-2.5 text-xs text-[#FEF3C7]">
                  <Lock className="w-4 h-4 text-[#FCD34D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-display font-semibold text-[#FCD34D]">
                      Phân cấp Hoàng gia Privy (Khóa cứng trên Firebase)
                    </p>
                    <p className="text-[#FDE68A]/90 leading-relaxed">
                      Hồ sơ này được lưu biệt lập trong Kho Privy trên máy chủ Firebase. Mọi tài khoản Cấp 1–3 hoặc phiên chưa xác thực Google quản trị Cấp 4 hoàn toàn không thể đọc hay truy vấn dữ liệu này.
                      {isBuiltIn
                        ? ' Lưu ý: 5 hồ sơ gốc ban đầu có bản gốc nằm sẵn trong mã nguồn ứng dụng; để bảo mật tuyệt đối chỉ lưu trên máy chủ Firebase, bạn nên tạo hồ sơ mới ở phân cấp Privy.'
                        : ''}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className={labelClass}>Mô tả phụ trên Menu Hồ sơ</label>
                <input
                  type="text"
                  value={draft.catalogSubtitle}
                  onChange={(e) => setDraft({ ...draft, catalogSubtitle: e.target.value })}
                  className={inputClass}
                  maxLength={280}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#2A303C]">
                <div>
                  <label className={labelClass}>Mã tài liệu (Document Ref)</label>
                  <input
                    type="text"
                    value={draft.meta.documentRef}
                    onChange={(e) =>
                      setDraft({ ...draft, meta: { ...draft.meta, documentRef: e.target.value } })
                    }
                    className={inputClass}
                    maxLength={120}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phân loại bảo mật</label>
                  <input
                    type="text"
                    value={draft.meta.classification}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        meta: { ...draft.meta, classification: e.target.value },
                      })
                    }
                    className={inputClass}
                    maxLength={180}
                  />
                </div>
                <div>
                  <label className={labelClass}>Cơ quan ban hành</label>
                  <input
                    type="text"
                    value={draft.meta.authority}
                    onChange={(e) =>
                      setDraft({ ...draft, meta: { ...draft.meta, authority: e.target.value } })
                    }
                    className={inputClass}
                    maxLength={180}
                  />
                </div>
                <div>
                  <label className={labelClass}>Thời kỳ / Bối cảnh</label>
                  <input
                    type="text"
                    value={draft.meta.periodCovered}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        meta: { ...draft.meta, periodCovered: e.target.value },
                      })
                    }
                    className={inputClass}
                    maxLength={180}
                  />
                </div>
                <div>
                  <label className={labelClass}>Mật danh Hệ thống</label>
                  <input
                    type="text"
                    value={draft.meta.codename}
                    onChange={(e) =>
                      setDraft({ ...draft, meta: { ...draft.meta, codename: e.target.value } })
                    }
                    className={inputClass}
                    maxLength={120}
                  />
                </div>
                <div>
                  <label className={labelClass}>Tên file khi xuất Word/MD (chỉ a-z, 0-9, _, -)</label>
                  <input
                    type="text"
                    value={draft.fileBase}
                    onChange={(e) => setDraft({ ...draft, fileBase: e.target.value })}
                    className={inputClass}
                    maxLength={160}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Tiêu đề Chính của Hồ sơ</label>
                <input
                  type="text"
                  value={draft.meta.title}
                  onChange={(e) =>
                    setDraft({ ...draft, meta: { ...draft.meta, title: e.target.value } })
                  }
                  className={inputClass}
                  maxLength={260}
                />
              </div>

              <div>
                <label className={labelClass}>Tóm tắt Điều hành (Lead Deck)</label>
                <textarea
                  rows={4}
                  value={draft.meta.leadDeck}
                  onChange={(e) =>
                    setDraft({ ...draft, meta: { ...draft.meta, leadDeck: e.target.value } })
                  }
                  className={inputClass}
                  maxLength={2500}
                />
              </div>
            </div>
          )}

          {/* TAB 2: ASSESSMENTS */}
          {activeTab === 'assessments' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Các mục đánh giá chi tiết ({draft.assessments.length}/20)
                </p>
                <button
                  type="button"
                  disabled={draft.assessments.length >= 20}
                  onClick={() =>
                    setDraft({
                      ...draft,
                      assessments: [
                        ...draft.assessments,
                        {
                          index: String(draft.assessments.length + 1).padStart(2, '0'),
                          title: 'Mục Đánh giá Mới',
                          subtitle: 'Phụ đề phân tích',
                          leadParagraph: 'Nội dung dẫn nhập.',
                          points: [
                            {
                              heading: 'Luận điểm mới',
                              detail: 'Chi tiết phân tích.',
                              evidence: 'Chỉ dấu xác minh.',
                            },
                          ],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#211A33] border border-[#A855F7] text-xs font-display font-medium text-slate-100 hover:bg-[#9333EA] cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thêm Mục Đánh giá</span>
                </button>
              </div>

              {draft.assessments.map((sec, secIdx) => (
                <div key={secIdx} className="p-4 bg-[#191C24] border border-[#2D3340] space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2A303C]">
                    <span className="font-mono text-xs font-semibold text-[#C084FC]">
                      Mục {sec.index}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          assessments: draft.assessments.filter((_, i) => i !== secIdx),
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-[#FB7185] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Xóa mục</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div>
                      <label className={labelClass}>Số mục</label>
                      <input
                        type="text"
                        value={sec.index}
                        onChange={(e) => {
                          const next = [...draft.assessments];
                          next[secIdx] = { ...sec, index: e.target.value };
                          setDraft({ ...draft, assessments: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className={labelClass}>Tiêu đề mục</label>
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => {
                          const next = [...draft.assessments];
                          next[secIdx] = { ...sec, title: e.target.value };
                          setDraft({ ...draft, assessments: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Phụ đề</label>
                    <input
                      type="text"
                      value={sec.subtitle}
                      onChange={(e) => {
                        const next = [...draft.assessments];
                        next[secIdx] = { ...sec, subtitle: e.target.value };
                        setDraft({ ...draft, assessments: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Đoạn dẫn nhập</label>
                    <textarea
                      rows={3}
                      value={sec.leadParagraph}
                      onChange={(e) => {
                        const next = [...draft.assessments];
                        next[secIdx] = { ...sec, leadParagraph: e.target.value };
                        setDraft({ ...draft, assessments: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#2A303C]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-slate-400">
                        Các luận điểm chi tiết ({sec.points.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...draft.assessments];
                          next[secIdx] = {
                            ...sec,
                            points: [
                              ...sec.points,
                              {
                                heading: 'Luận điểm bổ sung',
                                detail: 'Nội dung phân tích.',
                                evidence: 'Chỉ dấu liên quan.',
                              },
                            ],
                          };
                          setDraft({ ...draft, assessments: next });
                        }}
                        className="text-xs text-[#22D3EE] hover:underline cursor-pointer"
                      >
                        + Thêm luận điểm
                      </button>
                    </div>

                    {sec.points.map((pt, ptIdx) => (
                      <div
                        key={ptIdx}
                        className="p-3 bg-[#14161B] border border-[#2A303C] space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-slate-400">
                            Luận điểm #{ptIdx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...draft.assessments];
                              next[secIdx] = {
                                ...sec,
                                points: sec.points.filter((_, idx) => idx !== ptIdx),
                              };
                              setDraft({ ...draft, assessments: next });
                            }}
                            className="text-[11px] text-slate-400 hover:text-[#FB7185] cursor-pointer"
                          >
                            Xóa
                          </button>
                        </div>
                        <input
                          type="text"
                          value={pt.heading}
                          placeholder="Tiêu đề luận điểm"
                          onChange={(e) => {
                            const next = [...draft.assessments];
                            const nextPts = [...sec.points];
                            nextPts[ptIdx] = { ...pt, heading: e.target.value };
                            next[secIdx] = { ...sec, points: nextPts };
                            setDraft({ ...draft, assessments: next });
                          }}
                          className={inputClass}
                        />
                        <textarea
                          rows={2}
                          value={pt.detail}
                          placeholder="Nội dung phân tích"
                          onChange={(e) => {
                            const next = [...draft.assessments];
                            const nextPts = [...sec.points];
                            nextPts[ptIdx] = { ...pt, detail: e.target.value };
                            next[secIdx] = { ...sec, points: nextPts };
                            setDraft({ ...draft, assessments: next });
                          }}
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={pt.evidence}
                          placeholder="Chỉ dấu / Nguồn dữ liệu"
                          onChange={(e) => {
                            const next = [...draft.assessments];
                            const nextPts = [...sec.points];
                            nextPts[ptIdx] = { ...pt, evidence: e.target.value };
                            next[secIdx] = { ...sec, points: nextPts };
                            setDraft({ ...draft, assessments: next });
                          }}
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: ACTORS / PILLARS */}
          {activeTab === 'actors' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Danh sách Chủ thể / Hạng mục / Trụ cột ({draft.actors.length}/20)
                </p>
                <button
                  type="button"
                  disabled={draft.actors.length >= 20}
                  onClick={() =>
                    setDraft({
                      ...draft,
                      actors: [
                        ...draft.actors,
                        {
                          id: `pillar-${Date.now()}`,
                          name: 'Trụ cột / Chủ thể Mới',
                          shortName: 'Mới',
                          bloc: 'Phân nhóm',
                          alignment: 'Định hướng',
                          threatLevel: 'Biến số',
                          riskIndex: 50,
                          mapCoords: { x: 420, y: 240 },
                          summary: 'Tóm tắt trọng tâm.',
                          keySignals: ['Chỉ dấu 1'],
                          imperialLeverage: 'Đòn bẩy chiến lược.',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#211A33] border border-[#A855F7] text-xs font-display font-medium text-slate-100 hover:bg-[#9333EA] cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thêm Chủ thể / Trụ cột</span>
                </button>
              </div>

              {draft.actors.map((actor, idx) => (
                <div key={actor.id + idx} className="p-4 bg-[#191C24] border border-[#2D3340] space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2A303C]">
                    <span className="font-mono text-xs font-semibold text-[#C084FC]">
                      #{idx + 1} · {actor.shortName || actor.name}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          actors: draft.actors.filter((_, i) => i !== idx),
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-[#FB7185] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Xóa</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="md:col-span-2">
                      <label className={labelClass}>Tên đầy đủ</label>
                      <input
                        type="text"
                        value={actor.name}
                        onChange={(e) => {
                          const next = [...draft.actors];
                          next[idx] = { ...actor, name: e.target.value };
                          setDraft({ ...draft, actors: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Tên rút gọn (Tab)</label>
                      <input
                        type="text"
                        value={actor.shortName}
                        onChange={(e) => {
                          const next = [...draft.actors];
                          next[idx] = { ...actor, shortName: e.target.value };
                          setDraft({ ...draft, actors: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Phân nhóm (Bloc)</label>
                      <input
                        type="text"
                        value={actor.bloc}
                        onChange={(e) => {
                          const next = [...draft.actors];
                          next[idx] = { ...actor, bloc: e.target.value };
                          setDraft({ ...draft, actors: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Định hướng / Trạng thái</label>
                      <input
                        type="text"
                        value={actor.alignment}
                        onChange={(e) => {
                          const next = [...draft.actors];
                          next[idx] = { ...actor, alignment: e.target.value };
                          setDraft({ ...draft, actors: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={labelClass}>Mức độ</label>
                        <select
                          value={actor.threatLevel}
                          onChange={(e) => {
                            const next = [...draft.actors];
                            next[idx] = {
                              ...actor,
                              threatLevel: e.target.value as typeof actor.threatLevel,
                            };
                            setDraft({ ...draft, actors: next });
                          }}
                          className={inputClass}
                        >
                          <option value="Trung tâm">Trung tâm</option>
                          <option value="Nghiêm trọng">Nghiêm trọng</option>
                          <option value="Cảnh báo cao">Cảnh báo cao</option>
                          <option value="Dao động">Dao động</option>
                          <option value="Biến số">Biến số</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Rủi ro (0-100)</label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={actor.riskIndex}
                          onChange={(e) => {
                            const next = [...draft.actors];
                            next[idx] = {
                              ...actor,
                              riskIndex: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                            };
                            setDraft({ ...draft, actors: next });
                          }}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Tóm tắt phân tích</label>
                    <textarea
                      rows={2}
                      value={actor.summary}
                      onChange={(e) => {
                        const next = [...draft.actors];
                        next[idx] = { ...actor, summary: e.target.value };
                        setDraft({ ...draft, actors: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Các chỉ dấu chính (mỗi dòng 1 chỉ dấu)</label>
                    <textarea
                      rows={3}
                      value={actor.keySignals.join('\n')}
                      onChange={(e) => {
                        const next = [...draft.actors];
                        next[idx] = {
                          ...actor,
                          keySignals: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        };
                        setDraft({ ...draft, actors: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Đòn bẩy / Giá trị Chiến lược</label>
                    <textarea
                      rows={2}
                      value={actor.imperialLeverage}
                      onChange={(e) => {
                        const next = [...draft.actors];
                        next[idx] = { ...actor, imperialLeverage: e.target.value };
                        setDraft({ ...draft, actors: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: COMPARATIVE BALANCE TABLE */}
          {activeTab === 'balance' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Các dòng bảng đối chiếu tổng hợp ({draft.balance.length}/30)
                </p>
                <button
                  type="button"
                  disabled={draft.balance.length >= 30}
                  onClick={() =>
                    setDraft({
                      ...draft,
                      balance: [
                        ...draft.balance,
                        {
                          actor: 'Hạng mục mới',
                          posture: 'Ổn định',
                          militaryIndex: '—',
                          economicLeverage: '—',
                          thawProbability: 'Thấp',
                          priority: 'Theo dõi',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#211A33] border border-[#A855F7] text-xs font-display font-medium text-slate-100 hover:bg-[#9333EA] cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thêm Dòng Bảng</span>
                </button>
              </div>

              {draft.balance.map((row, idx) => (
                <div key={idx} className="p-4 bg-[#191C24] border border-[#2D3340] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#2A303C]">
                    <span className="font-mono text-xs text-[#C084FC]">Dòng #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          balance: draft.balance.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-xs text-slate-400 hover:text-[#FB7185] cursor-pointer"
                    >
                      Xóa dòng
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className={labelClass}>Cột 1 · Chủ thể / Hạng mục</label>
                      <input
                        type="text"
                        value={row.actor}
                        onChange={(e) => {
                          const next = [...draft.balance];
                          next[idx] = { ...row, actor: e.target.value };
                          setDraft({ ...draft, balance: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Cột 2 · Thế trận / Thông số</label>
                      <input
                        type="text"
                        value={row.posture}
                        onChange={(e) => {
                          const next = [...draft.balance];
                          next[idx] = { ...row, posture: e.target.value };
                          setDraft({ ...draft, balance: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Cột 3 · Chỉ số / Phạm vi</label>
                      <input
                        type="text"
                        value={row.militaryIndex}
                        onChange={(e) => {
                          const next = [...draft.balance];
                          next[idx] = { ...row, militaryIndex: e.target.value };
                          setDraft({ ...draft, balance: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Cột 4 · Đòn bẩy / Cơ chế</label>
                      <input
                        type="text"
                        value={row.economicLeverage}
                        onChange={(e) => {
                          const next = [...draft.balance];
                          next[idx] = { ...row, economicLeverage: e.target.value };
                          setDraft({ ...draft, balance: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Cột 5 · Nguy cơ / Trạng thái</label>
                      <input
                        type="text"
                        value={row.thawProbability}
                        onChange={(e) => {
                          const next = [...draft.balance];
                          next[idx] = { ...row, thawProbability: e.target.value };
                          setDraft({ ...draft, balance: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Cột 6 · Ưu tiên</label>
                      <input
                        type="text"
                        value={row.priority}
                        onChange={(e) => {
                          const next = [...draft.balance];
                          next[idx] = { ...row, priority: e.target.value };
                          setDraft({ ...draft, balance: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: RECOMMENDATIONS */}
          {activeTab === 'recommendations' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Danh sách Khuyến cáo Hành động ({draft.recommendations.length}/24)
                </p>
                <button
                  type="button"
                  disabled={draft.recommendations.length >= 24}
                  onClick={() =>
                    setDraft({
                      ...draft,
                      recommendations: [
                        ...draft.recommendations,
                        {
                          id: `rec-${Date.now()}`,
                          code: `REC-${String(draft.recommendations.length + 1).padStart(2, '0')}`,
                          horizon: 'short',
                          horizonLabel: 'Ngắn hạn (0–3 tháng)',
                          title: 'Khuyến cáo Hành động Mới',
                          target: 'Cơ quan Thực thi',
                          objective: 'Mục tiêu hành động.',
                          execution: ['Biện pháp thực thi 1'],
                          riskTradeoff: 'Rủi ro và biện pháp kiểm soát.',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#211A33] border border-[#A855F7] text-xs font-display font-medium text-slate-100 hover:bg-[#9333EA] cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thêm Khuyến cáo</span>
                </button>
              </div>

              {draft.recommendations.map((rec, idx) => (
                <div key={rec.id + idx} className="p-4 bg-[#191C24] border border-[#2D3340] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#2A303C]">
                    <span className="font-mono text-xs text-[#C084FC]">{rec.code}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          recommendations: draft.recommendations.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-xs text-slate-400 hover:text-[#FB7185] cursor-pointer"
                    >
                      Xóa khuyến cáo
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className={labelClass}>Mã khuyến cáo</label>
                      <input
                        type="text"
                        value={rec.code}
                        onChange={(e) => {
                          const next = [...draft.recommendations];
                          next[idx] = { ...rec, code: e.target.value };
                          setDraft({ ...draft, recommendations: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Lộ trình</label>
                      <select
                        value={rec.horizon}
                        onChange={(e) => {
                          const val = e.target.value as HorizonId;
                          const matched = HORIZON_OPTIONS.find((opt) => opt.value === val);
                          const next = [...draft.recommendations];
                          next[idx] = {
                            ...rec,
                            horizon: val,
                            horizonLabel: matched?.label ?? rec.horizonLabel,
                          };
                          setDraft({ ...draft, recommendations: next });
                        }}
                        className={inputClass}
                      >
                        {HORIZON_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Đối tượng mục tiêu</label>
                      <input
                        type="text"
                        value={rec.target}
                        onChange={(e) => {
                          const next = [...draft.recommendations];
                          next[idx] = { ...rec, target: e.target.value };
                          setDraft({ ...draft, recommendations: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Tiêu đề khuyến cáo</label>
                    <input
                      type="text"
                      value={rec.title}
                      onChange={(e) => {
                        const next = [...draft.recommendations];
                        next[idx] = { ...rec, title: e.target.value };
                        setDraft({ ...draft, recommendations: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Mục tiêu</label>
                    <textarea
                      rows={2}
                      value={rec.objective}
                      onChange={(e) => {
                        const next = [...draft.recommendations];
                        next[idx] = { ...rec, objective: e.target.value };
                        setDraft({ ...draft, recommendations: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Biện pháp thực thi (mỗi dòng 1 bước)</label>
                    <textarea
                      rows={3}
                      value={rec.execution.join('\n')}
                      onChange={(e) => {
                        const next = [...draft.recommendations];
                        next[idx] = {
                          ...rec,
                          execution: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        };
                        setDraft({ ...draft, recommendations: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Đánh đổi &amp; Kiểm soát Rủi ro</label>
                    <textarea
                      rows={2}
                      value={rec.riskTradeoff}
                      onChange={(e) => {
                        const next = [...draft.recommendations];
                        next[idx] = { ...rec, riskTradeoff: e.target.value };
                        setDraft({ ...draft, recommendations: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: STRATEGIC POSTURES */}
          {activeTab === 'postures' && (
            <div className="space-y-5">
              <p className="text-xs text-slate-400">
                Các phương án Đại Chiến lược &amp; Chỉ dụ Kiến nghị ({draft.postures.length}/10)
              </p>

              {draft.postures.map((posture, idx) => (
                <div key={posture.id + idx} className="p-4 bg-[#191C24] border border-[#2D3340] space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Tên phương án</label>
                      <input
                        type="text"
                        value={posture.name}
                        onChange={(e) => {
                          const next = [...draft.postures];
                          next[idx] = { ...posture, name: e.target.value };
                          setDraft({ ...draft, postures: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Khẩu hiệu / Tóm lược ngắn</label>
                      <input
                        type="text"
                        value={posture.tagline}
                        onChange={(e) => {
                          const next = [...draft.postures];
                          next[idx] = { ...posture, tagline: e.target.value };
                          setDraft({ ...draft, postures: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Mô tả chi tiết phương án</label>
                    <textarea
                      rows={2}
                      value={posture.description}
                      onChange={(e) => {
                        const next = [...draft.postures];
                        next[idx] = { ...posture, description: e.target.value };
                        setDraft({ ...draft, postures: next });
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Kết quả dự báo 1 (Tác động đối tác / An ninh)</label>
                      <input
                        type="text"
                        value={posture.projectedOutcome.japanRetention}
                        onChange={(e) => {
                          const next = [...draft.postures];
                          next[idx] = {
                            ...posture,
                            projectedOutcome: {
                              ...posture.projectedOutcome,
                              japanRetention: e.target.value,
                            },
                          };
                          setDraft({ ...draft, postures: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Kết quả dự báo 2 (Cân bằng khu vực / Tự chủ)</label>
                      <input
                        type="text"
                        value={posture.projectedOutcome.dprkRetention}
                        onChange={(e) => {
                          const next = [...draft.postures];
                          next[idx] = {
                            ...posture,
                            projectedOutcome: {
                              ...posture.projectedOutcome,
                              dprkRetention: e.target.value,
                            },
                          };
                          setDraft({ ...draft, postures: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Kết quả dự báo 3 (Nguy cơ cô lập / Rủi ro)</label>
                      <input
                        type="text"
                        value={posture.projectedOutcome.encirclementRisk}
                        onChange={(e) => {
                          const next = [...draft.postures];
                          next[idx] = {
                            ...posture,
                            projectedOutcome: {
                              ...posture.projectedOutcome,
                              encirclementRisk: e.target.value,
                            },
                          };
                          setDraft({ ...draft, postures: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Kết quả dự báo 4 (Chi phí &amp; Nội trị)</label>
                      <input
                        type="text"
                        value={posture.projectedOutcome.domesticCost}
                        onChange={(e) => {
                          const next = [...draft.postures];
                          next[idx] = {
                            ...posture,
                            projectedOutcome: {
                              ...posture.projectedOutcome,
                              domesticCost: e.target.value,
                            },
                          };
                          setDraft({ ...draft, postures: next });
                        }}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Tóm tắt Chỉ dụ Kiến nghị</label>
                    <textarea
                      rows={2}
                      value={posture.directiveSummary}
                      onChange={(e) => {
                        const next = [...draft.postures];
                        next[idx] = { ...posture, directiveSummary: e.target.value };
                        setDraft({ ...draft, postures: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Bottom Action Footer */}
        <div className="px-5 py-4 border-t border-[#2A303C] bg-[#181B22] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {!isCreatingNew && isBuiltIn && initialDossier.hasCloudOverride && (
              confirmReset ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-amber-300">Khôi phục bản gốc toàn hệ thống?</span>
                  <button
                    type="button"
                    onClick={handleDeleteOrReset}
                    disabled={saving}
                    className="px-3 py-1.5 bg-[#7C2D12] border border-amber-400 text-xs font-semibold text-white cursor-pointer"
                  >
                    Xác nhận khôi phục
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1.5 bg-[#1C2029] border border-[#353B48] text-xs text-slate-300 cursor-pointer"
                  >
                    Thôi
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1C2029] border border-[#353B48] hover:border-amber-400 text-xs text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Khôi phục bản gốc</span>
                </button>
              )
            )}

            {!isCreatingNew && !isBuiltIn && (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#FB7185]">Xóa vĩnh viễn hồ sơ này?</span>
                  <button
                    type="button"
                    onClick={handleDeleteOrReset}
                    disabled={saving}
                    className="px-3 py-1.5 bg-[#9F1239] border border-[#FB7185] text-xs font-semibold text-white cursor-pointer"
                  >
                    Xác nhận xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-2.5 py-1.5 bg-[#1C2029] border border-[#353B48] text-xs text-slate-300 cursor-pointer"
                  >
                    Thôi
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1C2029] border border-[#353B48] hover:border-[#FB7185] text-xs text-slate-300 hover:text-[#FB7185] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Xóa hồ sơ</span>
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2 bg-[#1C2029] border border-[#353B48] hover:border-slate-400 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 bg-[#9333EA] hover:bg-[#7E22CE] disabled:opacity-60 border border-[#C084FC] text-xs font-display font-semibold text-[#FAF5FF] transition-colors cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>Đang đồng bộ...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lưu &amp; Đồng bộ toàn hệ thống</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
