import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  ASSESSMENT_SECTIONS,
  AssessmentSection,
  BALANCE_METRICS,
  BalanceMetric,
  BRIEFING_META,
  RECOMMENDATIONS,
  RecommendationItem,
  STRATEGIC_POSTURES,
  StrategicPosture,
  THEATER_ACTORS,
} from '../data/briefingData';
import {
  GDR_ASSESSMENT_SECTIONS,
  GDR_BALANCE_METRICS,
  GDR_BRIEFING_META,
  GDR_RECOMMENDATIONS,
  GDR_STRATEGIC_POSTURES,
  GDR_THEATER_ACTORS,
} from '../data/gdrBriefingData';
import {
  WUHAN_ASSESSMENT_SECTIONS,
  WUHAN_BALANCE_METRICS,
  WUHAN_BRIEFING_META,
  WUHAN_PROGRAMS,
  WUHAN_RECOMMENDATIONS,
  WUHAN_STRATEGIC_POSTURES,
} from '../data/wuhanBriefingData';
import {
  PUBLIC_ASSESSMENT_SECTIONS,
  PUBLIC_BALANCE_METRICS,
  PUBLIC_PILLARS,
  PUBLIC_PROFILE_META,
  PUBLIC_RECOMMENDATIONS,
  PUBLIC_STRATEGIC_POSTURES,
} from '../data/publicProfileData';
import {
  BLACK_SHORES_ASSESSMENTS,
  BLACK_SHORES_BALANCE_METRICS,
  BLACK_SHORES_META,
  BLACK_SHORES_PILLARS,
  BLACK_SHORES_POSTURES,
  BLACK_SHORES_RECOMMENDATIONS,
} from '../data/blackShoresData';
import {
  SPACETREK_ASSESSMENTS,
  SPACETREK_BALANCE_METRICS,
  SPACETREK_META,
  SPACETREK_PILLARS,
  SPACETREK_POSTURES,
  SPACETREK_RECOMMENDATIONS,
} from '../data/spacetrekData';
import {
  IMPERIAL_GIS_ACTORS,
  IMPERIAL_GIS_ASSESSMENTS,
  IMPERIAL_GIS_BALANCE,
  IMPERIAL_GIS_META,
  IMPERIAL_GIS_POSTURES,
  IMPERIAL_GIS_RECOMMENDATIONS,
} from '../data/imperialGisData';
import type { MapActor } from '../components/StrategicMap';

export type BuiltInDossierId =
  | 'asia'
  | 'gdr'
  | 'wuhan'
  | 'public'
  | 'blackshores'
  | 'spacetrek'
  | 'imperial_gis';

export interface DossierMeta {
  documentRef: string;
  classification: string;
  authority: string;
  codename: string;
  periodCovered: string;
  title: string;
  leadDeck: string;
}

export interface DossierBundle {
  meta: DossierMeta;
  actors: MapActor[];
  assessments: AssessmentSection[];
  balance: BalanceMetric[];
  recommendations: RecommendationItem[];
  postures: StrategicPosture[];
  fileBase: string;
}

export type DossierMinLevel = 1 | 2 | 3 | 4;

export interface ManagedDossier extends DossierBundle {
  id: string;
  addedOrder: number;
  minLevel: DossierMinLevel;
  isCustom: boolean;
  isPublished: boolean;
  catalogTitle: string;
  catalogSubtitle: string;
  hasCloudOverride?: boolean;
  updatedByLabel?: string;
  updatedAtIso?: string;
}

export const BUILT_IN_DOSSIER_IDS: BuiltInDossierId[] = [
  'asia',
  'gdr',
  'wuhan',
  'public',
  'blackshores',
  'spacetrek',
  'imperial_gis',
];

export function isBuiltInDossierId(id: string): id is BuiltInDossierId {
  return (BUILT_IN_DOSSIER_IDS as string[]).includes(id);
}

// Chronological order of addition to the archive (earliest = 1, latest = 7)
export const BUILT_IN_DOSSIERS: ManagedDossier[] = [
  {
    id: 'asia',
    addedOrder: 1,
    minLevel: 2,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Đông Á (Nhật – Triều & QTCS)',
    catalogSubtitle: 'Khủng hoảng đồng minh hậu 2022 · Thế gọng kìm Tây Thái Bình Dương',
    fileBase: 'Amethyst_GIS_Bao_Cao_Dia_Chinh_Tri_Nam_Kinh',
    meta: { ...BRIEFING_META },
    actors: THEATER_ACTORS,
    assessments: ASSESSMENT_SECTIONS,
    balance: BALANCE_METRICS,
    recommendations: RECOMMENDATIONS,
    postures: STRATEGIC_POSTURES,
  },
  {
    id: 'gdr',
    addedOrder: 2,
    minLevel: 2,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Trung Hoa – CHDC Đức',
    catalogSubtitle: 'Trục chiến lược Nam Kinh – Berlin · Hành lang Âu – Á',
    fileBase: 'Amethyst_GIS_Bao_Cao_Trung_Hoa_CHDC_Duc',
    meta: { ...GDR_BRIEFING_META },
    actors: GDR_THEATER_ACTORS,
    assessments: GDR_ASSESSMENT_SECTIONS,
    balance: GDR_BALANCE_METRICS,
    recommendations: GDR_RECOMMENDATIONS,
    postures: GDR_STRATEGIC_POSTURES,
  },
  {
    id: 'wuhan',
    addedOrder: 3,
    minLevel: 2,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Viện Robot Vũ Hán (09/03/2023)',
    catalogSubtitle: 'Exoskeleton · Armed Exosuit · Pin Niobium · Dự án KAN-SEN',
    fileBase: 'Amethyst_GIS_Bao_Cao_Vien_Robot_Vu_Han_09_03_2023',
    meta: { ...WUHAN_BRIEFING_META },
    actors: WUHAN_PROGRAMS,
    assessments: WUHAN_ASSESSMENT_SECTIONS,
    balance: WUHAN_BALANCE_METRICS,
    recommendations: WUHAN_RECOMMENDATIONS,
    postures: WUHAN_STRATEGIC_POSTURES,
  },
  {
    id: 'public',
    addedOrder: 4,
    minLevel: 1,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Công khai Trung Hoa Đế quốc',
    catalogSubtitle: 'Niên giám Minh Đình · Ngũ Viện 15 Bộ · Bản vị vàng 28.100 CN¥',
    fileBase: 'Amethyst_GIS_Ho_So_04_Thong_Tin_Cong_Khai_Trung_Hoa_De_Quoc',
    meta: { ...PUBLIC_PROFILE_META },
    actors: PUBLIC_PILLARS,
    assessments: PUBLIC_ASSESSMENT_SECTIONS,
    balance: PUBLIC_BALANCE_METRICS,
    recommendations: PUBLIC_RECOMMENDATIONS,
    postures: PUBLIC_STRATEGIC_POSTURES,
  },
  {
    id: 'blackshores',
    addedOrder: 5,
    minLevel: 3,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Hắc Hải Ngạn [REDACTED]',
    catalogSubtitle: 'Stormy Seas 180 nm · Tổ hợp 2 tầng · Giao thức Bóng Tối 4 lớp',
    fileBase: 'Amethyst_GIS_Ho_So_05_Hac_Hai_Ngan_REDACTED',
    meta: { ...BLACK_SHORES_META },
    actors: BLACK_SHORES_PILLARS,
    assessments: BLACK_SHORES_ASSESSMENTS,
    balance: BLACK_SHORES_BALANCE_METRICS,
    recommendations: BLACK_SHORES_RECOMMENDATIONS,
    postures: BLACK_SHORES_POSTURES,
  },
  {
    id: 'spacetrek',
    addedOrder: 6,
    minLevel: 1,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Thâm Không Liên Hiệp (Spacetrek)',
    catalogSubtitle: 'TP Học thuật Tây An · Viện Thâm Không & Học viện Tinh Cự · Chase C. Briscoe',
    fileBase: 'Amethyst_GIS_Ho_So_06_Tham_Khong_Lien_Hiep_Spacetrek_Collective',
    meta: { ...SPACETREK_META },
    actors: SPACETREK_PILLARS,
    assessments: SPACETREK_ASSESSMENTS,
    balance: SPACETREK_BALANCE_METRICS,
    recommendations: SPACETREK_RECOMMENDATIONS,
    postures: SPACETREK_POSTURES,
  },
  {
    id: 'imperial_gis',
    addedOrder: 7,
    minLevel: 1,
    isCustom: false,
    isPublished: true,
    catalogTitle: 'Bản đồ hành chính & GIS Đế quốc Trung Hoa',
    catalogSubtitle: '9 Châu · Biên giới tỉnh · 10 Quân khu · 3 Đặc khu · 4 chế độ GIS (500 m – 1.000 km)',
    fileBase: 'Amethyst_GIS_Ho_So_07_Ban_Do_Hanh_Chinh_GIS_De_Quoc_Trung_Hoa',
    meta: { ...IMPERIAL_GIS_META },
    actors: IMPERIAL_GIS_ACTORS,
    assessments: IMPERIAL_GIS_ASSESSMENTS,
    balance: IMPERIAL_GIS_BALANCE,
    recommendations: IMPERIAL_GIS_RECOMMENDATIONS,
    postures: IMPERIAL_GIS_POSTURES,
  },
];

export function getBuiltInDossierById(id: string): ManagedDossier | undefined {
  return BUILT_IN_DOSSIERS.find((d) => d.id === id);
}

function clampString(value: unknown, maxLen: number, fallback: string): string {
  const str = typeof value === 'string' ? value.trim() : '';
  const safe = str.length > 0 ? str : fallback;
  return safe.slice(0, maxLen);
}

function sanitizeSlug(value: string, fallback: string, maxLen: number): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_\-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, maxLen);
  return normalized.length > 0 ? normalized : fallback;
}

function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) {
      return value;
    }
    const clean: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (entry !== undefined) {
        clean[key] = stripUndefinedDeep(entry);
      }
    }
    return clean as T;
  }
  return value;
}

function parseCloudDoc(
  id: string,
  raw: Record<string, unknown>,
  isPrivyVault = false
): ManagedDossier | null {
  const builtIn = getBuiltInDossierById(id);
  const metaRaw = (raw.meta && typeof raw.meta === 'object'
    ? raw.meta
    : builtIn?.meta) as Partial<DossierMeta> | undefined;

  if (!metaRaw || !metaRaw.title) return null;

  const minLevelNum = Number(raw.minLevel);
  const minLevel: DossierMinLevel = isPrivyVault
    ? 4
    : minLevelNum === 1 || minLevelNum === 2 || minLevelNum === 3
    ? minLevelNum
    : builtIn?.minLevel ?? 3;

  const addedOrderNum = Number(raw.addedOrder);
  const addedOrder =
    Number.isFinite(addedOrderNum) && addedOrderNum >= 1
      ? addedOrderNum
      : builtIn?.addedOrder ?? Date.now();

  let updatedAtIso: string | undefined;
  if (raw.updatedAt instanceof Timestamp) {
    updatedAtIso = raw.updatedAt.toDate().toISOString();
  }

  return {
    id,
    addedOrder,
    minLevel,
    isCustom: typeof raw.isCustom === 'boolean' ? raw.isCustom : !builtIn,
    isPublished: typeof raw.isPublished === 'boolean' ? raw.isPublished : true,
    catalogTitle: clampString(raw.catalogTitle, 160, builtIn?.catalogTitle ?? metaRaw.title),
    catalogSubtitle: clampString(
      raw.catalogSubtitle,
      280,
      builtIn?.catalogSubtitle ?? metaRaw.classification ?? 'Hồ sơ Amethyst GIS'
    ),
    fileBase: sanitizeSlug(
      typeof raw.fileBase === 'string' ? raw.fileBase : builtIn?.fileBase ?? `Amethyst_GIS_${id}`,
      `Amethyst_GIS_${id}`,
      160
    ),
    meta: {
      documentRef: clampString(metaRaw.documentRef, 120, builtIn?.meta.documentRef ?? 'AGIS-CUSTOM'),
      classification: clampString(
        metaRaw.classification,
        180,
        builtIn?.meta.classification ?? 'LƯU HÀNH NỘI BỘ'
      ),
      authority: clampString(metaRaw.authority, 180, builtIn?.meta.authority ?? 'Amethyst GIS'),
      codename: clampString(metaRaw.codename, 120, builtIn?.meta.codename ?? 'AMETHYST'),
      periodCovered: clampString(metaRaw.periodCovered, 180, builtIn?.meta.periodCovered ?? 'Hiện hành'),
      title: clampString(metaRaw.title, 260, builtIn?.meta.title ?? 'Hồ sơ Tình báo'),
      leadDeck: clampString(metaRaw.leadDeck, 2500, builtIn?.meta.leadDeck ?? 'Tóm tắt điều hành.'),
    },
    actors: Array.isArray(raw.actors) ? (raw.actors as MapActor[]) : builtIn?.actors ?? [],
    assessments: Array.isArray(raw.assessments)
      ? (raw.assessments as AssessmentSection[])
      : builtIn?.assessments ?? [],
    balance: Array.isArray(raw.balance) ? (raw.balance as BalanceMetric[]) : builtIn?.balance ?? [],
    recommendations: Array.isArray(raw.recommendations)
      ? (raw.recommendations as RecommendationItem[])
      : builtIn?.recommendations ?? [],
    postures: Array.isArray(raw.postures)
      ? (raw.postures as StrategicPosture[])
      : builtIn?.postures ?? [],
    hasCloudOverride: true,
    updatedByLabel: typeof raw.updatedByLabel === 'string' ? raw.updatedByLabel : undefined,
    updatedAtIso,
  };
}

export function mergeWithBuiltIns(cloudMap: Map<string, ManagedDossier>): ManagedDossier[] {
  const merged: ManagedDossier[] = BUILT_IN_DOSSIERS.map((base) => {
    const override = cloudMap.get(base.id);
    if (!override) return base;
    return {
      ...base,
      ...override,
      id: base.id,
      isCustom: false,
      hasCloudOverride: true,
    };
  });

  cloudMap.forEach((docItem, id) => {
    if (!isBuiltInDossierId(id)) {
      merged.push({
        ...docItem,
        isCustom: true,
        hasCloudOverride: true,
      });
    }
  });

  return merged.sort((a, b) => a.addedOrder - b.addedOrder);
}

export function mergeDossierStreams(
  standardDossiers: ManagedDossier[],
  privyDossiers: ManagedDossier[]
): ManagedDossier[] {
  if (privyDossiers.length === 0) return standardDossiers;

  const byId = new Map<string, ManagedDossier>();
  for (const item of standardDossiers) {
    byId.set(item.id, item);
  }
  for (const privyItem of privyDossiers) {
    byId.set(privyItem.id, {
      ...privyItem,
      minLevel: 4,
      hasCloudOverride: true,
    });
  }

  return Array.from(byId.values()).sort((a, b) => a.addedOrder - b.addedOrder);
}

export function subscribePublishedDossiers(
  onData: (dossiers: ManagedDossier[], syncedFromCloud: boolean) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(
    collection(db, 'dossiers'),
    where('isPublished', '==', true),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const cloudMap = new Map<string, ManagedDossier>();
      snapshot.forEach((docSnap) => {
        const parsed = parseCloudDoc(docSnap.id, docSnap.data() as Record<string, unknown>, false);
        if (parsed) {
          cloudMap.set(docSnap.id, parsed);
        }
      });
      onData(mergeWithBuiltIns(cloudMap), true);
    },
    (error) => {
      console.error('Firestore dossier subscription error:', error);
      onData(BUILT_IN_DOSSIERS, false);
      if (onError) onError(error);
    }
  );
}

export function subscribePrivyDossiers(
  onData: (dossiers: ManagedDossier[], unlocked: boolean) => void,
  onError?: (err: Error) => void
): () => void {
  if (!auth.currentUser || !auth.currentUser.emailVerified) {
    onData([], false);
    return () => {};
  }

  const path = 'privyDossiers';
  const q = query(collection(db, path), limit(50));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: ManagedDossier[] = [];
      snapshot.forEach((docSnap) => {
        const parsed = parseCloudDoc(docSnap.id, docSnap.data() as Record<string, unknown>, true);
        if (parsed) {
          items.push(parsed);
        }
      });
      items.sort((a, b) => a.addedOrder - b.addedOrder);
      onData(items, true);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError) {
          onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      }
      onData([], false);
    }
  );
}

export async function checkIsEmpressCloudAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists() && adminSnap.data()?.role === 'empress';
  } catch {
    return false;
  }
}

export async function saveDossierToCloud(
  dossier: ManagedDossier,
  updatedByLabel: string
): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Vui lòng liên kết tài khoản Google hợp lệ để đồng bộ thay đổi lên hệ thống.');
  }

  const safeId = sanitizeSlug(dossier.id, `custom_${Date.now()}`, 128);
  const isPrivyTarget = dossier.minLevel === 4;
  const targetCollection = isPrivyTarget ? 'privyDossiers' : 'dossiers';
  const otherCollection = isPrivyTarget ? 'dossiers' : 'privyDossiers';
  const path = `${targetCollection}/${safeId}`;
  const docRef = doc(db, targetCollection, safeId);

  let existingSnap;
  try {
    existingSnap = await getDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  const isUpdate = existingSnap.exists();
  const existingData = isUpdate ? existingSnap.data() : null;

  const cleanMeta: DossierMeta = {
    documentRef: clampString(dossier.meta.documentRef, 120, isPrivyTarget ? 'AGIS-PRIVY-01' : 'AGIS-CUSTOM-01'),
    classification: clampString(
      dossier.meta.classification,
      180,
      isPrivyTarget ? 'PRIVY · CHỈ CẤP 4 EMPRESS' : 'LƯU HÀNH NỘI BỘ'
    ),
    authority: clampString(dossier.meta.authority, 180, 'Amethyst General Intelligence System'),
    codename: clampString(dossier.meta.codename, 120, isPrivyTarget ? 'AMETHYST · PRIVY' : 'AMETHYST'),
    periodCovered: clampString(dossier.meta.periodCovered, 180, 'Cập nhật mới nhất'),
    title: clampString(dossier.meta.title, 260, 'Hồ sơ Tình báo Mới'),
    leadDeck: clampString(dossier.meta.leadDeck, 2500, 'Tóm tắt điều hành.'),
  };

  const resolvedMinLevel: DossierMinLevel = isPrivyTarget
    ? 4
    : dossier.minLevel === 1 || dossier.minLevel === 2
    ? dossier.minLevel
    : 3;

  const payload = {
    catalogTitle: clampString(dossier.catalogTitle, 160, cleanMeta.title),
    catalogSubtitle: clampString(dossier.catalogSubtitle, 280, cleanMeta.classification),
    minLevel: resolvedMinLevel,
    addedOrder: Number.isFinite(dossier.addedOrder) && dossier.addedOrder >= 1 ? dossier.addedOrder : Date.now(),
    isCustom: isUpdate && typeof existingData?.isCustom === 'boolean' ? existingData.isCustom : dossier.isCustom,
    isPublished: true,
    fileBase: sanitizeSlug(dossier.fileBase || `Amethyst_GIS_${safeId}`, `Amethyst_GIS_${safeId}`, 160),
    meta: cleanMeta,
    actors: stripUndefinedDeep(dossier.actors.slice(0, 20)),
    assessments: stripUndefinedDeep(dossier.assessments.slice(0, 20)),
    balance: stripUndefinedDeep(dossier.balance.slice(0, 30)),
    recommendations: stripUndefinedDeep(dossier.recommendations.slice(0, 24)),
    postures: stripUndefinedDeep(dossier.postures.slice(0, 10)),
    updatedByUid: currentUser.uid,
    updatedByLabel: clampString(updatedByLabel, 80, 'arisialaurel0 · Empress'),
    createdAt: isUpdate && existingData?.createdAt ? existingData.createdAt : serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(docRef, payload);
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }

  // If this dossier moved between Standard (Levels 1-3) and Privy (Level 4), clean up the old vault copy
  try {
    const otherRef = doc(db, otherCollection, safeId);
    const otherSnap = await getDoc(otherRef);
    if (otherSnap.exists()) {
      await deleteDoc(otherRef);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${otherCollection}/${safeId}`);
  }
}

export interface BuiltInSyncResult {
  total: number;
  copiedCount: number;
  skippedCount: number;
}

/**
 * Copies all built-in dossiers (Levels 1-3) into the Firestore `dossiers` collection.
 * Requires a verified Empress Google admin session (enforced by firestore.rules).
 */
export async function syncBuiltInDossiersToCloud(
  updatedByLabel: string,
  options?: {
    overwriteExisting?: boolean;
    onProgress?: (done: number, total: number, title: string) => void;
  }
): Promise<BuiltInSyncResult> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Vui lòng đăng nhập tài khoản Google quản trị Empress để sao chép hồ sơ lên Firestore.');
  }
  const allowed = await checkIsEmpressCloudAdmin(currentUser);
  if (!allowed) {
    throw new Error(`Tài khoản ${currentUser.email ?? ''} không có quyền ghi vào Firestore.`);
  }

  const overwriteExisting = Boolean(options?.overwriteExisting);
  const total = BUILT_IN_DOSSIERS.length;
  let copiedCount = 0;
  let skippedCount = 0;

  for (let i = 0; i < total; i += 1) {
    const dossier = BUILT_IN_DOSSIERS[i];
    const docRef = doc(db, 'dossiers', dossier.id);
    const snap = await getDoc(docRef);

    if (!snap.exists() || overwriteExisting) {
      await saveDossierToCloud(dossier, updatedByLabel);
      copiedCount += 1;
    } else {
      skippedCount += 1;
    }

    options?.onProgress?.(i + 1, total, dossier.catalogTitle);
  }

  return { total, copiedCount, skippedCount };
}

export async function deleteDossierFromCloud(
  dossierId: string,
  minLevel?: DossierMinLevel
): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Vui lòng liên kết tài khoản Google hợp lệ để thực hiện thao tác này.');
  }
  const safeId = sanitizeSlug(dossierId, '', 128);
  if (!safeId) return;

  const collectionsToClean =
    minLevel === 4
      ? (['privyDossiers', 'dossiers'] as const)
      : (['dossiers', 'privyDossiers'] as const);

  for (const colName of collectionsToClean) {
    const path = `${colName}/${safeId}`;
    try {
      const ref = doc(db, colName, safeId);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await deleteDoc(ref);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }
}

export function createBlankCustomDossierTemplate(
  nextAddedOrder: number,
  minLevel: DossierMinLevel = 2
): ManagedDossier {
  const stamp = Date.now();
  const id = `empress_dossier_${stamp}`;
  return {
    id,
    addedOrder: nextAddedOrder,
    minLevel,
    isCustom: true,
    isPublished: true,
    catalogTitle:
      minLevel === 4 ? 'Hồ sơ Privy Hoàng gia Mới' : 'Hồ sơ Đặc biệt Mới (Empress)',
    catalogSubtitle:
      minLevel === 4
        ? 'Kho Privy Cấp 4 · Khóa cứng trên Firebase · Chỉ Empress'
        : 'Soạn thảo trực tiếp bởi Cấp 4 Empress · Đồng bộ toàn hệ thống',
    fileBase: `Amethyst_GIS_${id}`,
    meta: {
      documentRef:
        minLevel === 4
          ? `AGIS-PRIVY-${String(nextAddedOrder).padStart(2, '0')}`
          : `AGIS-EMP-${String(nextAddedOrder).padStart(2, '0')}`,
      classification:
        minLevel === 1
          ? 'CÔNG KHAI · CẤP 1'
          : minLevel === 2
          ? 'NGHIÊN CỨU NỘI BỘ · CẤP 2'
          : minLevel === 3
          ? 'TỐI MẬT · CHỈ CẤP 3–4'
          : 'PRIVY · CHỈ CẤP 4 EMPRESS',
      authority: 'Văn phòng Hoàng đế · Amethyst GIS',
      codename: minLevel === 4 ? 'AMETHYST · PRIVY' : 'AMETHYST · EMPRESS',
      periodCovered: 'Cập nhật trực tiếp',
      title:
        minLevel === 4
          ? 'Hồ sơ Privy Tối mật do Empress Khởi tạo'
          : 'Hồ sơ Chiến lược Mới do Empress Khởi tạo',
      leadDeck:
        minLevel === 4
          ? 'Hồ sơ thuộc phân cấp Privy (Chỉ Cấp 4 Empress), được khóa cứng biệt lập trên máy chủ Firebase. Các tài khoản Cấp 1–3 hoàn toàn không thể truy cập hoặc tải dữ liệu này.'
          : 'Bản tóm tắt điều hành ban đầu. Nhấn chỉnh sửa để bổ sung phân tích, trụ cột, bảng đối chiếu và khuyến cáo chiến lược; toàn bộ nội dung sẽ tự động đồng bộ tới mọi tài khoản có thẩm quyền.',
    },
    actors: [
      {
        id: 'pillar-1',
        name: 'Trụ cột Phân tích 01',
        shortName: 'Trụ cột 01',
        bloc: 'Hạng mục Trọng tâm',
        alignment: 'Ổn định chiến lược',
        threatLevel: 'Trung tâm',
        riskIndex: 35,
        mapCoords: { x: 420, y: 240 },
        summary: 'Tóm tắt trọng tâm của trụ cột phân tích đầu tiên trong hồ sơ mới.',
        keySignals: [
          'Chỉ dấu thực địa hoặc tình báo quan trọng thứ nhất.',
          'Chỉ dấu vận hành hoặc ngoại giao quan trọng thứ hai.',
        ],
        imperialLeverage: 'Đòn bẩy chiến lược và hướng xử lý kiến nghị của Trung Hoa Đế quốc.',
      },
    ],
    assessments: [
      {
        index: '01',
        title: 'Bối cảnh & Đánh giá Tổng quan',
        subtitle: 'Phân tích cốt lõi về hiện trạng và các biến số chủ đạo',
        leadParagraph:
          'Đoạn dẫn nhập tổng quan cho mục đánh giá đầu tiên của hồ sơ mới. Cấp 4 Empress có thể sửa đổi tự do hoặc thêm nhiều mục mới.',
        points: [
          {
            heading: 'Luận điểm phân tích 1',
            detail: 'Nội dung phân tích chi tiết cho luận điểm thứ nhất.',
            evidence: 'Nguồn dữ liệu / chỉ dấu xác minh tương ứng.',
          },
        ],
      },
    ],
    balance: [
      {
        actor: 'Hạng mục đối chiếu 01',
        posture: 'Đang theo dõi',
        militaryIndex: '80 / 100',
        economicLeverage: 'Tác động trung bình – cao',
        thawProbability: 'Ổn định',
        priority: 'Ưu tiên theo dõi',
      },
    ],
    recommendations: [
      {
        id: 'rec-1',
        code: 'REC-01',
        horizon: 'short',
        horizonLabel: 'Ngắn hạn (0–3 tháng)',
        title: 'Khuyến cáo Hành động Ưu tiên 01',
        target: 'Cơ quan Thực thi Trọng tâm',
        objective: 'Mục tiêu cụ thể cần hoàn thành trong giai đoạn ngắn hạn.',
        execution: [
          'Bước thực thi cụ thể thứ nhất.',
          'Bước thực thi cụ thể thứ hai.',
        ],
        riskTradeoff: 'Rủi ro tiềm ẩn và biện pháp kiểm soát kèm theo.',
      },
    ],
    postures: [
      {
        id: 'wedge',
        name: 'Phương án A · Chủ động Trọng tâm',
        tagline: 'Tập trung nguồn lực vào mục tiêu ưu tiên cao nhất',
        description: 'Mô tả chi tiết phương án điều hành thứ nhất.',
        projectedOutcome: {
          japanRetention: 'Ổn định cao',
          dprkRetention: 'Duy trì thế chủ động',
          encirclementRisk: 'Thấp – Trung bình',
          domesticCost: 'Trong ngưỡng kiểm soát',
        },
        directiveSummary: 'Ban hành chỉ thị triển khai đồng bộ theo lộ trình ngắn và trung hạn.',
      },
      {
        id: 'deterrence',
        name: 'Phương án B · Củng cố Dự phòng',
        tagline: 'Ưu tiên an toàn hệ thống và dự trữ chiến lược',
        description: 'Mô tả chi tiết phương án phòng thủ và củng cố.',
        projectedOutcome: {
          japanRetention: 'Bảo toàn cốt lõi',
          dprkRetention: 'Phòng ngự chắc chắn',
          encirclementRisk: 'Thấp',
          domesticCost: 'Trung bình',
        },
        directiveSummary: 'Ưu tiên củng cố nguồn lực nội tại và gia cố mạng lưới bảo mật.',
      },
      {
        id: 'bargain',
        name: 'Phương án C · Linh hoạt Mở rộng',
        tagline: 'Mở rộng biên độ đối thoại và hợp tác đa phương',
        description: 'Mô tả chi tiết phương án mở rộng linh hoạt.',
        projectedOutcome: {
          japanRetention: 'Mở rộng ảnh hưởng',
          dprkRetention: 'Giảm ma sát khu vực',
          encirclementRisk: 'Cần giám sát chặt',
          domesticCost: 'Thấp',
        },
        directiveSummary: 'Tận dụng kênh đối thoại chọn lọc kết hợp kiểm chứng thực địa.',
      },
    ],
  };
}
