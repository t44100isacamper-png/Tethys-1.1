import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

export type CloudTrackKind = 'spotify' | 'youtube' | 'audio';
export type CloudSpotifyType = 'track' | 'album' | 'playlist';

export interface CloudPlaylistTrack {
  id: string;
  kind: CloudTrackKind;
  title: string;
  subtitle: string;
  sourceUrl: string;
  audioUrl?: string;
  youtubeId?: string;
  spotifyUri?: string;
  spotifyType?: CloudSpotifyType;
  addedOrder: number;
  addedByLabel?: string;
}

export interface PublishPlaylistTrackInput {
  id: string;
  kind: CloudTrackKind;
  title: string;
  subtitle: string;
  sourceUrl: string;
  audioUrl?: string;
  youtubeId?: string;
  spotifyUri?: string;
  spotifyType?: CloudSpotifyType;
}

const VALID_URL_REGEX = /^(https?:\/\/|\/).+$/;
const VALID_YT_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const VALID_SPOTIFY_URI_REGEX = /^spotify:(track|album|playlist):[a-zA-Z0-9]{10,40}$/;
export const MAX_BATCH_CLOUD_TRACKS = 50;

function clampString(value: unknown, maxLen: number, fallback: string): string {
  const str = typeof value === 'string' ? value.trim() : '';
  const safe = str.length > 0 ? str : fallback;
  return safe.slice(0, maxLen);
}

function sanitizeTrackId(value: string, fallback: string): string {
  const cleaned = value
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 128);
  return cleaned.length > 0 ? cleaned : fallback;
}

function parseCloudTrack(id: string, raw: Record<string, unknown>): CloudPlaylistTrack | null {
  const kind = raw.kind;
  if (kind !== 'spotify' && kind !== 'youtube' && kind !== 'audio') return null;

  const title = clampString(raw.title, 160, '');
  if (!title) return null;

  const sourceUrl = clampString(raw.sourceUrl, 500, '');
  if (!sourceUrl || !VALID_URL_REGEX.test(sourceUrl)) return null;

  const addedOrderNum = Number(raw.addedOrder);
  const addedOrder = Number.isFinite(addedOrderNum) && addedOrderNum >= 1 ? addedOrderNum : 1;
  const addedByLabel =
    typeof raw.addedByLabel === 'string' && raw.addedByLabel.trim().length > 0
      ? raw.addedByLabel.trim().slice(0, 80)
      : 'Cấp 4 · Empress';

  if (kind === 'spotify') {
    const spotifyUri = typeof raw.spotifyUri === 'string' ? raw.spotifyUri.trim() : '';
    const spotifyType = raw.spotifyType;
    if (
      !VALID_SPOTIFY_URI_REGEX.test(spotifyUri) ||
      (spotifyType !== 'track' && spotifyType !== 'album' && spotifyType !== 'playlist')
    ) {
      return null;
    }
    return {
      id,
      kind: 'spotify',
      title,
      subtitle: clampString(raw.subtitle, 160, `Spotify · ${spotifyType}`),
      sourceUrl,
      spotifyUri,
      spotifyType,
      addedOrder,
      addedByLabel,
    };
  }

  if (kind === 'youtube') {
    const youtubeId = typeof raw.youtubeId === 'string' ? raw.youtubeId.trim() : '';
    if (!VALID_YT_ID_REGEX.test(youtubeId)) return null;
    return {
      id,
      kind: 'youtube',
      title,
      subtitle: clampString(raw.subtitle, 160, 'YouTube · Đồng bộ Cấp 4'),
      sourceUrl,
      youtubeId,
      addedOrder,
      addedByLabel,
    };
  }

  const audioUrl = typeof raw.audioUrl === 'string' ? raw.audioUrl.trim() : '';
  if (!audioUrl || audioUrl.length > 500 || !VALID_URL_REGEX.test(audioUrl)) return null;

  return {
    id,
    kind: 'audio',
    title,
    subtitle: clampString(raw.subtitle, 160, 'Audio URL · Đồng bộ Cấp 4'),
    sourceUrl,
    audioUrl,
    addedOrder,
    addedByLabel,
  };
}

export function subscribeSharedPlaylistTracks(
  onData: (tracks: CloudPlaylistTrack[], synced: boolean) => void,
  onError?: (err: Error) => void
): () => void {
  const path = 'playlistTracks';
  const q = query(
    collection(db, path),
    where('isPublished', '==', true),
    limit(250)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: CloudPlaylistTrack[] = [];
      snapshot.forEach((docSnap) => {
        const parsed = parseCloudTrack(docSnap.id, docSnap.data() as Record<string, unknown>);
        if (parsed) {
          items.push(parsed);
        }
      });
      items.sort((a, b) => a.addedOrder - b.addedOrder || a.id.localeCompare(b.id));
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

function buildValidatedPlaylistPayload(
  input: PublishPlaylistTrackInput,
  addedByLabel: string,
  addedByUid: string,
  addedOrder: number,
  fallbackIdSuffix: string
) {
  const safeId = sanitizeTrackId(input.id, `track_${fallbackIdSuffix}`);
  const cleanSourceUrl = clampString(input.sourceUrl, 500, '');
  if (!cleanSourceUrl || !VALID_URL_REGEX.test(cleanSourceUrl)) {
    throw new Error('Đường dẫn nguồn nhạc không hợp lệ (cần bắt đầu bằng https://, http:// hoặc /).');
  }

  let audioUrl = '';
  let youtubeId = '';
  let spotifyUri = '';
  let spotifyType: '' | CloudSpotifyType = '';

  if (input.kind === 'spotify') {
    const uri = (input.spotifyUri ?? '').trim();
    const sType = input.spotifyType;
    if (!VALID_SPOTIFY_URI_REGEX.test(uri) || !sType) {
      throw new Error('URI Spotify không hợp lệ.');
    }
    spotifyUri = uri;
    spotifyType = sType;
  } else if (input.kind === 'youtube') {
    const ytId = (input.youtubeId ?? '').trim();
    if (!VALID_YT_ID_REGEX.test(ytId)) {
      throw new Error('Mã video YouTube không hợp lệ.');
    }
    youtubeId = ytId;
  } else {
    const aUrl = clampString(input.audioUrl, 500, '');
    if (!aUrl || !VALID_URL_REGEX.test(aUrl)) {
      throw new Error('Đường dẫn tệp âm thanh trực tiếp không hợp lệ.');
    }
    audioUrl = aUrl;
  }

  return {
    safeId,
    payload: {
      kind: input.kind,
      title: clampString(input.title, 160, 'Soundtrack Đồng bộ'),
      subtitle: clampString(input.subtitle, 160, 'Đồng bộ Cấp 4'),
      sourceUrl: cleanSourceUrl,
      audioUrl,
      youtubeId,
      spotifyUri,
      spotifyType,
      addedOrder,
      isPublished: true,
      addedByUid,
      addedByLabel: clampString(addedByLabel, 80, 'arisialaurel0 · Empress'),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
  };
}

export async function publishPlaylistTrackToCloud(
  input: PublishPlaylistTrackInput,
  addedByLabel: string
): Promise<string> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Vui lòng kết nối tài khoản Google quản trị Empress để đồng bộ bài nhạc.');
  }

  const now = Date.now();
  const { safeId, payload } = buildValidatedPlaylistPayload(
    input,
    addedByLabel,
    currentUser.uid,
    now,
    String(now)
  );
  const path = `playlistTracks/${safeId}`;

  try {
    await setDoc(doc(db, 'playlistTracks', safeId), payload);
    return safeId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function publishPlaylistTracksBatchToCloud(
  inputs: PublishPlaylistTrackInput[],
  addedByLabel: string
): Promise<string[]> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Vui lòng kết nối tài khoản Google quản trị Empress để đồng bộ danh sách nhạc.');
  }
  if (inputs.length === 0) return [];
  if (inputs.length > MAX_BATCH_CLOUD_TRACKS) {
    throw new Error(`Chỉ được đồng bộ tối đa ${MAX_BATCH_CLOUD_TRACKS} URL trong một lần.`);
  }

  const batch = writeBatch(db);
  const baseOrder = Date.now();
  const savedIds: string[] = [];

  inputs.forEach((input, idx) => {
    const { safeId, payload } = buildValidatedPlaylistPayload(
      input,
      addedByLabel,
      currentUser.uid,
      baseOrder + idx,
      `${baseOrder}_${idx}`
    );
    batch.set(doc(db, 'playlistTracks', safeId), payload);
    savedIds.push(safeId);
  });

  try {
    await batch.commit();
    return savedIds;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'playlistTracks');
  }
}

export async function deletePlaylistTrackFromCloud(trackId: string): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Vui lòng kết nối tài khoản Google quản trị Empress để xóa bài đồng bộ.');
  }
  const safeId = sanitizeTrackId(trackId, '');
  if (!safeId) return;
  const path = `playlistTracks/${safeId}`;
  try {
    await deleteDoc(doc(db, 'playlistTracks', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
