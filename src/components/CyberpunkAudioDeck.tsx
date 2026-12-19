import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Repeat1,
  Shuffle,
  ListMusic,
  Plus,
  Trash2,
  Loader2,
  AlertTriangle,
  X,
  ExternalLink,
  Upload,
  Cloud,
  LogIn,
  ShieldCheck,
} from 'lucide-react';
import { signInWithPopup, type User } from 'firebase/auth';
import { auth, BOOTSTRAP_ADMIN_EMAIL, googleProvider } from '../firebase';
import {
  deletePlaylistTrackFromCloud,
  publishPlaylistTracksBatchToCloud,
  subscribeSharedPlaylistTracks,
  type PublishPlaylistTrackInput,
} from '../services/playlistStore';

export type SoundtrackKind = 'hybrid' | 'audio' | 'local' | 'youtube' | 'spotify';
export type SpotifyEntityType = 'track' | 'album' | 'playlist';
export type SoundtrackScope = 'default' | 'cloud' | 'local';
type ActiveEngine = 'html5' | 'youtube' | 'spotify';

export interface SoundtrackItem {
  id: string;
  kind: SoundtrackKind;
  scope: SoundtrackScope;
  audioUrl?: string;
  youtubeId?: string;
  spotifyUri?: string;
  spotifyType?: SpotifyEntityType;
  title: string;
  subtitle: string;
  sourceUrl?: string;
  addedByLabel?: string;
  isDefault?: boolean;
}

export interface CyberpunkAudioDeckProps {
  isEmpress?: boolean;
  accountLabel?: string;
  firebaseUser?: User | null;
  isCloudAdmin?: boolean;
  onSyncNotice?: (message: string) => void;
}

type LoopMode = 'all' | 'one' | 'shuffle' | 'off';
type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      host?: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

interface SpotifyPlaybackUpdateData {
  isPaused: boolean;
  isBuffering: boolean;
  playingURI: string;
  duration: number; // milliseconds
  position: number; // milliseconds
}

interface SpotifyEmbedController {
  loadUri: (uri: string, preferVideo?: boolean, startAt?: number) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  destroy: () => void;
  addListener: (
    event: 'ready' | 'playback_update' | 'playback_started',
    cb: (event: { data: SpotifyPlaybackUpdateData }) => void
  ) => void;
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: {
      uri: string;
      width?: string | number;
      height?: string | number;
    },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
    __amethystSpotifyApi?: SpotifyIFrameAPI;
  }
}

const STORAGE_TRACKS_KEY = 'amethyst_ais_soundtracks_v1';
const STORAGE_PREFS_KEY = 'amethyst_ais_audio_prefs_v1';
const MAX_BATCH_URLS = 50;
const OEMBED_CONCURRENCY = 6;
const OEMBED_TIMEOUT_MS = 4000;

const DEFAULT_SOUNDTRACKS: SoundtrackItem[] = [
  {
    id: 'default-01',
    kind: 'hybrid',
    scope: 'default',
    audioUrl: '/audio/track1.mp3',
    youtubeId: 'kzAZ7T_MMSI',
    title: 'A Long, Long Winter',
    subtitle: 'Wuthering Waves · Fly Toward Spring OST',
    sourceUrl: 'https://youtu.be/kzAZ7T_MMSI?si=XD6vACYjpbR_TgsX',
    isDefault: true,
  },
  {
    id: 'default-02',
    kind: 'hybrid',
    scope: 'default',
    audioUrl: '/audio/track2.mp3',
    youtubeId: 'uOkrze-EcvQ',
    title: 'Lake Where Causality Halts',
    subtitle: 'Wuthering Waves · Fly Toward Spring OST',
    sourceUrl: 'https://youtu.be/uOkrze-EcvQ?si=93ZAAJy_UUZKQqXU',
    isDefault: true,
  },
];

const EQ_BAR_CONFIG = [
  { duration: '0.68s', delay: '0.00s', idleHeight: 0.28 },
  { duration: '0.52s', delay: '0.12s', idleHeight: 0.44 },
  { duration: '0.78s', delay: '0.06s', idleHeight: 0.34 },
  { duration: '0.46s', delay: '0.18s', idleHeight: 0.62 },
  { duration: '0.64s', delay: '0.09s', idleHeight: 0.48 },
  { duration: '0.56s', delay: '0.22s', idleHeight: 0.72 },
  { duration: '0.74s', delay: '0.04s', idleHeight: 0.38 },
  { duration: '0.49s', delay: '0.16s', idleHeight: 0.56 },
  { duration: '0.66s', delay: '0.11s', idleHeight: 0.32 },
  { duration: '0.58s', delay: '0.20s', idleHeight: 0.42 },
];

interface ParsedSpotifyLink {
  type: SpotifyEntityType;
  id: string;
  uri: string;
  webUrl: string;
}

function parseSpotifyInput(raw: string): ParsedSpotifyLink | null {
  const input = raw.trim();
  if (!input) return null;

  // Handle spotify:track:<id>, spotify:album:<id>, spotify:playlist:<id>
  const uriMatch = input.match(/^spotify:(track|album|playlist):([a-zA-Z0-9]{10,40})$/i);
  if (uriMatch) {
    const type = uriMatch[1].toLowerCase() as SpotifyEntityType;
    const id = uriMatch[2];
    return {
      type,
      id,
      uri: `spotify:${type}:${id}`,
      webUrl: `https://open.spotify.com/${type}/${id}`,
    };
  }

  try {
    const normalized = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();

    if (host !== 'open.spotify.com' && host !== 'play.spotify.com') {
      return null;
    }

    // Filter out optional /intl-xx/ or /embed/ prefixes
    const segments = url.pathname
      .split('/')
      .filter(Boolean)
      .filter((seg) => !/^intl-[a-z-]+$/i.test(seg) && seg.toLowerCase() !== 'embed');

    if (segments.length >= 2) {
      const candidateType = segments[0].toLowerCase();
      const candidateId = segments[1];
      if (
        (candidateType === 'track' ||
          candidateType === 'album' ||
          candidateType === 'playlist') &&
        /^[a-zA-Z0-9]{10,40}$/.test(candidateId)
      ) {
        const type = candidateType as SpotifyEntityType;
        return {
          type,
          id: candidateId,
          uri: `spotify:${type}:${candidateId}`,
          webUrl: `https://open.spotify.com/${type}/${candidateId}`,
        };
      }
    }
  } catch {
    return null;
  }

  return null;
}

function extractYouTubeId(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return input;
  }

  try {
    const normalized = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const seg = url.pathname.split('/').filter(Boolean)[0];
      return seg && /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam;
      }
      const parts = url.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') && parts[1]) {
        return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

function normalizeAudioUrl(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;

  if (input.startsWith('/')) {
    return input;
  }

  try {
    const url = new URL(input);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      return url.toString();
    }
  } catch {
    return null;
  }

  return null;
}

function deriveTitleFromAudioPath(rawPath: string, fallbackIndex: number): string {
  try {
    const clean = rawPath.split('?')[0].split('#')[0];
    const lastSeg = clean.split('/').filter(Boolean).pop();
    if (lastSeg) {
      const decoded = decodeURIComponent(lastSeg).replace(/\.[a-z0-9]{2,5}$/i, '');
      const prettified = decoded.replace(/[-_]+/g, ' ').trim();
      if (prettified.length > 0) return prettified;
    }
  } catch {
    // Fallback below
  }
  return `Audio Track #${String(fallbackIndex).padStart(2, '0')}`;
}

function formatSpotifyTypeLabel(type?: SpotifyEntityType): string {
  if (type === 'album') return 'Album';
  if (type === 'playlist') return 'Playlist';
  return 'Track';
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadSavedLocalTracks(): SoundtrackItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_TRACKS_KEY);
    if (!raw) return [];
    const custom = JSON.parse(raw) as Partial<SoundtrackItem>[];
    if (!Array.isArray(custom)) return [];

    const validCustom: SoundtrackItem[] = [];
    for (const item of custom) {
      if (!item || !item.id || !item.title) continue;
      if (item.kind === 'local' || item.scope === 'cloud' || item.isDefault) continue;

      if (
        item.kind === 'spotify' &&
        typeof item.spotifyUri === 'string' &&
        item.spotifyUri.startsWith('spotify:')
      ) {
        const sType: SpotifyEntityType =
          item.spotifyType === 'album' || item.spotifyType === 'playlist'
            ? item.spotifyType
            : 'track';
        validCustom.push({
          id: item.id,
          kind: 'spotify',
          scope: 'local',
          spotifyUri: item.spotifyUri,
          spotifyType: sType,
          title: item.title,
          subtitle: item.subtitle || `Spotify · ${formatSpotifyTypeLabel(sType)}`,
          sourceUrl: item.sourceUrl,
          isDefault: false,
        });
        continue;
      }

      if (
        item.kind === 'audio' &&
        typeof item.audioUrl === 'string' &&
        item.audioUrl.length > 0
      ) {
        validCustom.push({
          id: item.id,
          kind: 'audio',
          scope: 'local',
          audioUrl: item.audioUrl,
          title: item.title,
          subtitle: item.subtitle || 'Audio URL · HTML5',
          sourceUrl: item.sourceUrl || item.audioUrl,
          isDefault: false,
        });
        continue;
      }

      if (
        typeof item.youtubeId === 'string' &&
        /^[a-zA-Z0-9_-]{11}$/.test(item.youtubeId) &&
        !DEFAULT_SOUNDTRACKS.some((d) => d.youtubeId === item.youtubeId)
      ) {
        validCustom.push({
          id: item.id,
          kind: 'youtube',
          scope: 'local',
          youtubeId: item.youtubeId,
          title: item.title,
          subtitle: item.subtitle || 'YouTube · Soundtrack tự thêm',
          sourceUrl: item.sourceUrl || `https://youtu.be/${item.youtubeId}`,
          isDefault: false,
        });
      }
    }

    return validCustom;
  } catch {
    return [];
  }
}

function loadSavedPrefs(): { volume: number; loopMode: LoopMode } {
  try {
    const raw = localStorage.getItem(STORAGE_PREFS_KEY);
    if (!raw) return { volume: 65, loopMode: 'all' };
    const parsed = JSON.parse(raw) as { volume?: number; loopMode?: LoopMode };
    const volume =
      typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 100
        ? Math.round(parsed.volume)
        : 65;
    const loopMode: LoopMode =
      parsed.loopMode === 'all' ||
      parsed.loopMode === 'one' ||
      parsed.loopMode === 'shuffle' ||
      parsed.loopMode === 'off'
        ? parsed.loopMode
        : 'all';
    return { volume, loopMode };
  } catch {
    return { volume: 65, loopMode: 'all' };
  }
}

function getTrackDedupeKey(track: SoundtrackItem): string {
  if (track.kind === 'spotify' && track.spotifyUri) return `sp:${track.spotifyUri}`;
  if (track.kind === 'youtube' && track.youtubeId) return `yt:${track.youtubeId}`;
  if (track.kind === 'audio' && track.audioUrl) return `au:${track.audioUrl}`;
  return `id:${track.id}`;
}

function splitCommaSeparatedUrls(raw: string): string[] {
  return raw
    .split(',')
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0);
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs: number): Promise<T | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

async function runWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T, idx: number) => Promise<R>,
  onProgress?: (completed: number, total: number) => void
): Promise<R[]> {
  const results = new Array<R>(items.length);
  if (items.length === 0) return results;

  let cursor = 0;
  let completed = 0;
  const workerCount = Math.max(1, Math.min(concurrency, items.length));

  const runWorker = async () => {
    while (true) {
      const idx = cursor;
      cursor += 1;
      if (idx >= items.length) break;
      results[idx] = await worker(items[idx], idx);
      completed += 1;
      onProgress?.(completed, items.length);
    }
  };

  await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
  return results;
}

export const CyberpunkAudioDeck: React.FC<CyberpunkAudioDeckProps> = ({
  isEmpress = false,
  accountLabel,
  firebaseUser = null,
  isCloudAdmin = false,
  onSyncNotice,
}) => {
  const initialPrefs = loadSavedPrefs();
  const [cloudTracks, setCloudTracks] = useState<SoundtrackItem[]>([]);
  const [localTracks, setLocalTracks] = useState<SoundtrackItem[]>(() => loadSavedLocalTracks());
  const [activeTrackId, setActiveTrackId] = useState<string>(DEFAULT_SOUNDTRACKS[0].id);
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [activeEngine, setActiveEngine] = useState<ActiveEngine>('html5');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(initialPrefs.volume);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [loopMode, setLoopMode] = useState<LoopMode>(initialPrefs.loopMode);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [awaitingGestureUnlock, setAwaitingGestureUnlock] = useState<boolean>(false);

  // Empress cloud sync controls & add-track form state
  const [syncToCloudMode, setSyncToCloudMode] = useState<boolean>(true);
  const [authBusy, setAuthBusy] = useState<boolean>(false);
  const [deletingTrackId, setDeletingTrackId] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState<string>('');
  const [titleInput, setTitleInput] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formInfo, setFormInfo] = useState<string | null>(null);
  const [isAddingTrack, setIsAddingTrack] = useState<boolean>(false);
  const [batchProgress, setBatchProgress] = useState<{
    completed: number;
    total: number;
    phase: 'resolving' | 'syncing';
  } | null>(null);

  const deckContainerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // YouTube engine refs
  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const playerReadyRef = useRef<boolean>(false);
  const ytInitializingRef = useRef<boolean>(false);
  const pendingYtTargetRef = useRef<{ videoId: string; autoPlay: boolean } | null>(null);

  // Spotify engine refs
  const spotifyHostRef = useRef<HTMLDivElement | null>(null);
  const spotifyControllerRef = useRef<SpotifyEmbedController | null>(null);
  const spotifyReadyRef = useRef<boolean>(false);
  const spotifyInitializingRef = useRef<boolean>(false);
  const pendingSpotifyTargetRef = useRef<{
    uri: string;
    type: SpotifyEntityType;
    autoPlay: boolean;
  } | null>(null);
  const spotifyWasPlayingRef = useRef<boolean>(false);
  const spotifyEndHandledRef = useRef<boolean>(false);

  const isSeekingRef = useRef<boolean>(false);
  const autoPlayWantedRef = useRef<boolean>(false);
  const mp3FailedIdsRef = useRef<Set<string>>(new Set());
  const localObjectUrlsRef = useRef<Set<string>>(new Set());
  const pendingAutoPlayIdRef = useRef<string | null>(null);
  const startupAutoplayArmedRef = useRef<boolean>(false);
  const awaitingGestureUnlockRef = useRef<boolean>(false);
  const ytAutoplayWatchdogRef = useRef<number | null>(null);

  // Real-time Firestore subscription: broadcasts Empress shared tracks to every login & device
  useEffect(() => {
    const unsubscribe = subscribeSharedPlaylistTracks((items) => {
      const mapped: SoundtrackItem[] = items.map((item) => ({
        id: item.id,
        kind: item.kind,
        scope: 'cloud',
        audioUrl: item.audioUrl,
        youtubeId: item.youtubeId,
        spotifyUri: item.spotifyUri,
        spotifyType: item.spotifyType,
        title: item.title,
        subtitle: item.subtitle,
        sourceUrl: item.sourceUrl,
        addedByLabel: item.addedByLabel,
        isDefault: false,
      }));
      setCloudTracks(mapped);
    });
    return () => unsubscribe();
  }, []);

  // Deterministic 3-tier playlist merge: [2 Fixed Defaults] + [Empress Cloud Tracks] + [Local Device Tracks]
  const playlist = useMemo<SoundtrackItem[]>(() => {
    const cloudKeys = new Set(cloudTracks.map(getTrackDedupeKey));
    const dedupedLocal = localTracks.filter((item) => !cloudKeys.has(getTrackDedupeKey(item)));
    return [...DEFAULT_SOUNDTRACKS, ...cloudTracks, ...dedupedLocal];
  }, [cloudTracks, localTracks]);

  const currentIndex = useMemo(() => {
    const idx = playlist.findIndex((item) => item.id === activeTrackId);
    return idx >= 0 ? idx : 0;
  }, [playlist, activeTrackId]);

  // Synced refs for callbacks (prevents stale closures across 3 engines)
  const playlistRef = useRef<SoundtrackItem[]>(playlist);
  const currentIndexRef = useRef<number>(currentIndex);
  const loopModeRef = useRef<LoopMode>(loopMode);
  const volumeRef = useRef<number>(volume);
  const isMutedRef = useRef<boolean>(isMuted);
  const activeEngineRef = useRef<ActiveEngine>(activeEngine);
  const statusRef = useRef<PlaybackStatus>(status);

  playlistRef.current = playlist;
  currentIndexRef.current = currentIndex;
  loopModeRef.current = loopMode;
  volumeRef.current = volume;
  isMutedRef.current = isMuted;
  activeEngineRef.current = activeEngine;
  statusRef.current = status;

  const activeTrack = playlist[currentIndex] ?? playlist[0];

  // Persist local device URL tracks only (never persist defaults, cloud tracks, or session-only blob files)
  useEffect(() => {
    try {
      const persistable = localTracks.filter(
        (t) => t.scope === 'local' && !t.isDefault && t.kind !== 'local'
      );
      localStorage.setItem(STORAGE_TRACKS_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota errors
    }
  }, [localTracks]);

  // Persist volume & loop mode
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify({ volume, loopMode }));
    } catch {
      // Ignore storage quota errors
    }
  }, [volume, loopMode]);

  // Sync HTML5 audio volume & mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, volume / 100));
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Cleanup YouTube player, Spotify controller, autoplay timers, and local Blob URLs on unmount
  useEffect(() => {
    return () => {
      if (ytAutoplayWatchdogRef.current !== null) {
        window.clearTimeout(ytAutoplayWatchdogRef.current);
        ytAutoplayWatchdogRef.current = null;
      }
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy failure
        }
        playerRef.current = null;
        playerReadyRef.current = false;
      }
      if (spotifyControllerRef.current) {
        try {
          spotifyControllerRef.current.destroy();
        } catch {
          // Ignore destroy failure
        }
        spotifyControllerRef.current = null;
        spotifyReadyRef.current = false;
      }
      localObjectUrlsRef.current.forEach((blobUrl) => {
        try {
          URL.revokeObjectURL(blobUrl);
        } catch {
          // Ignore revoke failure
        }
      });
      localObjectUrlsRef.current.clear();
    };
  }, []);

  // Close drawer on outside click or Escape
  useEffect(() => {
    if (!isDrawerOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (deckContainerRef.current && !deckContainerRef.current.contains(e.target as Node)) {
        setIsDrawerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen]);

  const stopHtml5Engine = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.pause();
    } catch {
      // Ignore pause error
    }
  }, []);

  const stopYouTubeEngine = useCallback(() => {
    if (playerReadyRef.current && playerRef.current) {
      try {
        playerRef.current.pauseVideo();
      } catch {
        // Ignore pause error
      }
    }
  }, []);

  const stopSpotifyEngine = useCallback(() => {
    spotifyWasPlayingRef.current = false;
    if (spotifyReadyRef.current && spotifyControllerRef.current) {
      try {
        spotifyControllerRef.current.pause();
      } catch {
        // Ignore pause error
      }
    }
  }, []);

  // Startup autoplay watchdog & browser gesture-unlock helpers
  const clearYtAutoplayWatchdog = useCallback(() => {
    if (ytAutoplayWatchdogRef.current !== null) {
      window.clearTimeout(ytAutoplayWatchdogRef.current);
      ytAutoplayWatchdogRef.current = null;
    }
  }, []);

  const disarmStartupAutoplay = useCallback(() => {
    startupAutoplayArmedRef.current = false;
    clearYtAutoplayWatchdog();
    if (awaitingGestureUnlockRef.current) {
      awaitingGestureUnlockRef.current = false;
      setAwaitingGestureUnlock(false);
    }
  }, [clearYtAutoplayWatchdog]);

  const armGestureUnlockFallback = useCallback(() => {
    if (!startupAutoplayArmedRef.current) return;
    clearYtAutoplayWatchdog();
    awaitingGestureUnlockRef.current = true;
    setAwaitingGestureUnlock(true);
    setStatus('paused');
  }, [clearYtAutoplayWatchdog]);

  const scheduleYtAutoplayWatchdog = useCallback(() => {
    if (!startupAutoplayArmedRef.current) return;
    clearYtAutoplayWatchdog();
    ytAutoplayWatchdogRef.current = window.setTimeout(() => {
      ytAutoplayWatchdogRef.current = null;
      if (
        startupAutoplayArmedRef.current &&
        activeEngineRef.current === 'youtube' &&
        statusRef.current !== 'playing' &&
        statusRef.current !== 'error'
      ) {
        armGestureUnlockFallback();
      }
    }, 1500);
  }, [armGestureUnlockFallback, clearYtAutoplayWatchdog]);

  // Forward ref for track advance callback so all 3 engines share identical loop logic
  const playTrackAtIndexRef = useRef<(idx: number, autoPlay: boolean) => void>(() => {});
  const shufflePlayedIdsRef = useRef<Set<string>>(new Set());

  const pickRandomTrackIndex = useCallback((): number => {
    const list = playlistRef.current;
    if (list.length <= 1) return 0;

    const currentIdx = currentIndexRef.current;
    const currentId = list[currentIdx]?.id;
    const played = shufflePlayedIdsRef.current;

    if (currentId) {
      played.add(currentId);
    }

    // Keep only IDs that still exist in the live playlist
    const validIds = new Set(list.map((item) => item.id));
    played.forEach((id) => {
      if (!validIds.has(id)) played.delete(id);
    });

    // Pick from unplayed tracks excluding the current track
    let candidates: number[] = [];
    for (let i = 0; i < list.length; i += 1) {
      if (i !== currentIdx && !played.has(list[i].id)) {
        candidates.push(i);
      }
    }

    // Once a full shuffle round completes, reset the bag and exclude only the current track
    if (candidates.length === 0) {
      played.clear();
      if (currentId) played.add(currentId);
      for (let i = 0; i < list.length; i += 1) {
        if (i !== currentIdx) candidates.push(i);
      }
    }

    const chosenIdx = candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
    const chosenId = list[chosenIdx]?.id;
    if (chosenId) played.add(chosenId);
    return chosenIdx;
  }, []);

  const handleTrackEnded = useCallback(() => {
    const mode = loopModeRef.current;
    const list = playlistRef.current;
    const idx = currentIndexRef.current;
    if (list.length === 0) return;

    if (mode === 'one') {
      if (activeEngineRef.current === 'html5' && audioRef.current) {
        audioRef.current.currentTime = 0;
        void audioRef.current.play().catch(() => setStatus('paused'));
      } else if (
        activeEngineRef.current === 'youtube' &&
        playerRef.current &&
        playerReadyRef.current
      ) {
        playerRef.current.seekTo(0, true);
        playerRef.current.playVideo();
      } else if (
        activeEngineRef.current === 'spotify' &&
        spotifyControllerRef.current &&
        spotifyReadyRef.current
      ) {
        spotifyEndHandledRef.current = false;
        spotifyControllerRef.current.seek(0);
        spotifyControllerRef.current.play();
      }
      return;
    }

    if (mode === 'shuffle') {
      playTrackAtIndexRef.current(pickRandomTrackIndex(), true);
      return;
    }

    if (mode === 'all') {
      playTrackAtIndexRef.current((idx + 1) % list.length, true);
      return;
    }

    if (idx < list.length - 1) {
      playTrackAtIndexRef.current(idx + 1, true);
    } else {
      setStatus('paused');
    }
  }, [pickRandomTrackIndex]);

  const resizeSpotifyIframe = (type: SpotifyEntityType) => {
    const iframe = spotifyHostRef.current?.querySelector('iframe');
    if (iframe) {
      iframe.style.height = type === 'track' ? '152px' : '352px';
      iframe.style.width = '100%';
    }
  };

  const launchSpotifyEngine = useCallback(
    (uri: string, type: SpotifyEntityType, autoPlay: boolean) => {
      stopHtml5Engine();
      stopYouTubeEngine();
      activeEngineRef.current = 'spotify';
      setActiveEngine('spotify');
      setErrorMessage(null);
      spotifyWasPlayingRef.current = false;
      spotifyEndHandledRef.current = false;

      if (spotifyReadyRef.current && spotifyControllerRef.current) {
        resizeSpotifyIframe(type);
        spotifyControllerRef.current.loadUri(uri);
        if (autoPlay) {
          setStatus('loading');
          spotifyControllerRef.current.play();
        } else {
          setStatus('paused');
        }
        return;
      }

      pendingSpotifyTargetRef.current = { uri, type, autoPlay };
      if (autoPlay) setStatus('loading');

      const initControllerWithApi = (api: SpotifyIFrameAPI) => {
        if (spotifyControllerRef.current || !spotifyHostRef.current) return;
        spotifyInitializingRef.current = false;
        const target = pendingSpotifyTargetRef.current ?? { uri, type, autoPlay };

        // Create an isolated child node so Spotify replacing it never collides with React DOM reconciliation
        spotifyHostRef.current.innerHTML = '';
        const mountNode = document.createElement('div');
        spotifyHostRef.current.appendChild(mountNode);

        api.createController(
          mountNode,
          {
            uri: target.uri,
            width: '100%',
            height: target.type === 'track' ? 152 : 352,
          },
          (controller) => {
            spotifyControllerRef.current = controller;

            controller.addListener('ready', () => {
              spotifyReadyRef.current = true;
              const latest = pendingSpotifyTargetRef.current;
              pendingSpotifyTargetRef.current = null;
              if (activeEngineRef.current !== 'spotify') return;

              if (latest) {
                resizeSpotifyIframe(latest.type);
                if (latest.uri !== target.uri) {
                  controller.loadUri(latest.uri);
                }
                if (latest.autoPlay) {
                  controller.play();
                } else {
                  setStatus('paused');
                }
              }
            });

            controller.addListener('playback_update', (e) => {
              if (activeEngineRef.current !== 'spotify') return;
              const data = e?.data;
              if (!data) return;

              const posSec = Number.isFinite(data.position) ? data.position / 1000 : 0;
              const durSec = Number.isFinite(data.duration) ? data.duration / 1000 : 0;

              if (!isSeekingRef.current) {
                setCurrentTime(posSec);
              }
              if (durSec > 0) {
                setDuration(durSec);
              }

              if (!data.isPaused) {
                setStatus(data.isBuffering ? 'loading' : 'playing');
                setErrorMessage(null);
                spotifyWasPlayingRef.current = true;
                spotifyEndHandledRef.current = false;
              } else if (data.isBuffering) {
                setStatus('loading');
              } else {
                const currentItem = playlistRef.current[currentIndexRef.current];
                const isSingleTrack = currentItem?.spotifyType === 'track';
                const reachedEnd =
                  isSingleTrack &&
                  spotifyWasPlayingRef.current &&
                  !spotifyEndHandledRef.current &&
                  data.duration > 0 &&
                  data.position >= data.duration - 900;

                if (reachedEnd) {
                  spotifyEndHandledRef.current = true;
                  spotifyWasPlayingRef.current = false;
                  handleTrackEnded();
                } else {
                  setStatus('paused');
                }
              }
            });
          }
        );
      };

      if (window.__amethystSpotifyApi) {
        initControllerWithApi(window.__amethystSpotifyApi);
      } else if (!spotifyInitializingRef.current) {
        spotifyInitializingRef.current = true;
        const prevReady = window.onSpotifyIframeApiReady;
        window.onSpotifyIframeApiReady = (IFrameAPI: SpotifyIFrameAPI) => {
          window.__amethystSpotifyApi = IFrameAPI;
          if (prevReady) prevReady(IFrameAPI);
          initControllerWithApi(IFrameAPI);
        };

        if (!document.getElementById('spotify-iframe-api-script')) {
          const script = document.createElement('script');
          script.id = 'spotify-iframe-api-script';
          script.src = 'https://open.spotify.com/embed/iframe-api/v1';
          script.async = true;
          document.head.appendChild(script);
        }
      }
    },
    [handleTrackEnded, stopHtml5Engine, stopYouTubeEngine]
  );

  const launchYouTubeFallback = useCallback(
    (videoId: string, autoPlay: boolean) => {
      stopHtml5Engine();
      stopSpotifyEngine();
      activeEngineRef.current = 'youtube';
      setActiveEngine('youtube');
      setErrorMessage(null);

      if (playerReadyRef.current && playerRef.current) {
        if (autoPlay) {
          setStatus('loading');
          playerRef.current.loadVideoById(videoId);
          scheduleYtAutoplayWatchdog();
        } else {
          setStatus('paused');
          playerRef.current.cueVideoById(videoId);
        }
        return;
      }

      pendingYtTargetRef.current = { videoId, autoPlay };
      if (autoPlay) setStatus('loading');

      const createPlayer = () => {
        if (!ytMountRef.current || !window.YT?.Player || playerRef.current) return;
        ytInitializingRef.current = false;
        const target = pendingYtTargetRef.current ?? { videoId, autoPlay };

        playerRef.current = new window.YT.Player(ytMountRef.current, {
          height: '200',
          width: '200',
          host: 'https://www.youtube-nocookie.com',
          videoId: target.videoId,
          playerVars: {
            autoplay: target.autoPlay ? 1 : 0,
            controls: 0,
            disablekb: 1,
            enablejsapi: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              playerReadyRef.current = true;
              event.target.setVolume(volumeRef.current);
              if (isMutedRef.current) {
                event.target.mute();
              } else {
                event.target.unMute();
              }

              const latestTarget = pendingYtTargetRef.current;
              pendingYtTargetRef.current = null;
              if (activeEngineRef.current !== 'youtube') return;

              if (latestTarget) {
                if (latestTarget.videoId !== target.videoId) {
                  if (latestTarget.autoPlay) {
                    event.target.loadVideoById(latestTarget.videoId);
                    scheduleYtAutoplayWatchdog();
                  } else {
                    event.target.cueVideoById(latestTarget.videoId);
                  }
                } else if (latestTarget.autoPlay) {
                  event.target.playVideo();
                  scheduleYtAutoplayWatchdog();
                } else {
                  setStatus('paused');
                }
              }
            },
            onStateChange: (event) => {
              if (activeEngineRef.current !== 'youtube') return;
              const state = event.data;
              const YTState = window.YT?.PlayerState;
              if (!YTState) return;

              if (state === YTState.PLAYING) {
                disarmStartupAutoplay();
                setStatus('playing');
                setErrorMessage(null);
                const d = event.target.getDuration();
                if (Number.isFinite(d) && d > 0) setDuration(d);
              } else if (state === YTState.PAUSED || state === YTState.CUED) {
                if (startupAutoplayArmedRef.current) {
                  armGestureUnlockFallback();
                } else if (state === YTState.PAUSED) {
                  setStatus('paused');
                }
              } else if (state === YTState.BUFFERING) {
                setStatus('loading');
              } else if (state === YTState.ENDED) {
                handleTrackEnded();
              }
            },
            onError: (event) => {
              if (activeEngineRef.current !== 'youtube') return;
              disarmStartupAutoplay();
              setStatus('error');
              const code = event.data;
              const current = playlistRef.current[currentIndexRef.current];
              if (code === 101 || code === 150) {
                setErrorMessage(
                  current?.kind === 'hybrid'
                    ? 'YouTube chặn nhúng trên thiết bị này. Hãy thêm MP3 vào public/audio/ hoặc dán link Spotify.'
                    : 'Chủ kênh YouTube tắt quyền nhúng video này. Hãy dùng MP3, Spotify hoặc chuyển bài.'
                );
              } else {
                setErrorMessage(`Không thể phát luồng YouTube (mã ${code}). Hãy thử chuyển bài.`);
              }
            },
          },
        });
      };

      if (window.YT?.Player) {
        createPlayer();
      } else if (!ytInitializingRef.current) {
        ytInitializingRef.current = true;
        const prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (prevCallback) prevCallback();
          createPlayer();
        };

        if (!document.getElementById('youtube-iframe-api-script')) {
          const script = document.createElement('script');
          script.id = 'youtube-iframe-api-script';
          script.src = 'https://www.youtube.com/iframe_api';
          script.async = true;
          document.head.appendChild(script);
        }
      }
    },
    [
      armGestureUnlockFallback,
      disarmStartupAutoplay,
      handleTrackEnded,
      scheduleYtAutoplayWatchdog,
      stopHtml5Engine,
      stopSpotifyEngine,
    ]
  );

  const launchHtml5Audio = useCallback(
    (track: SoundtrackItem, autoPlay: boolean) => {
      const audio = audioRef.current;
      if (!audio || !track.audioUrl) return;

      stopYouTubeEngine();
      stopSpotifyEngine();
      activeEngineRef.current = 'html5';
      setActiveEngine('html5');
      setErrorMessage(null);
      autoPlayWantedRef.current = autoPlay;

      const currentLoadedSrc = audio.getAttribute('data-loaded-src');
      if (currentLoadedSrc !== track.audioUrl) {
        audio.src = track.audioUrl;
        audio.setAttribute('data-loaded-src', track.audioUrl);
        audio.load();
      }

      audio.volume = Math.max(0, Math.min(1, volumeRef.current / 100));
      audio.muted = isMutedRef.current;

      if (autoPlay) {
        setStatus('loading');
        void audio.play().catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          if (activeEngineRef.current === 'html5' && audio.error == null) {
            if (
              startupAutoplayArmedRef.current &&
              err instanceof DOMException &&
              err.name === 'NotAllowedError'
            ) {
              armGestureUnlockFallback();
            } else if (!(err instanceof DOMException && err.name === 'NotSupportedError')) {
              setStatus('paused');
            }
          }
        });
      } else {
        setStatus('paused');
      }
    },
    [armGestureUnlockFallback, stopSpotifyEngine, stopYouTubeEngine]
  );

  const switchToTrack = useCallback(
    (nextIdx: number, autoPlay: boolean) => {
      const list = playlistRef.current;
      if (list.length === 0) return;
      const bounded = ((nextIdx % list.length) + list.length) % list.length;
      const targetTrack = list[bounded];

      setActiveTrackId(targetTrack.id);
      currentIndexRef.current = bounded;
      setCurrentTime(0);
      setDuration(0);
      setErrorMessage(null);
      autoPlayWantedRef.current = autoPlay;

      if (targetTrack.kind === 'spotify' && targetTrack.spotifyUri) {
        launchSpotifyEngine(targetTrack.spotifyUri, targetTrack.spotifyType ?? 'track', autoPlay);
        return;
      }

      const shouldTryHtml5 =
        Boolean(targetTrack.audioUrl) &&
        (targetTrack.kind === 'audio' ||
          targetTrack.kind === 'local' ||
          (targetTrack.kind === 'hybrid' && !mp3FailedIdsRef.current.has(targetTrack.id)));

      if (shouldTryHtml5) {
        launchHtml5Audio(targetTrack, autoPlay);
      } else if (targetTrack.youtubeId) {
        launchYouTubeFallback(targetTrack.youtubeId, autoPlay);
      } else {
        setStatus('error');
        setErrorMessage('Không tìm thấy nguồn phát hợp lệ cho bài này.');
      }
    },
    [launchHtml5Audio, launchSpotifyEngine, launchYouTubeFallback]
  );

  playTrackAtIndexRef.current = switchToTrack;

  // Always auto-start playback from Track 1 on page open or reload
  useEffect(() => {
    startupAutoplayArmedRef.current = true;
    playTrackAtIndexRef.current(0, true);
    return () => {
      clearYtAutoplayWatchdog();
    };
  }, [clearYtAutoplayWatchdog]);

  // If browser autoplay policy blocks initial audio, unlock Track 1 on the user's first page interaction
  useEffect(() => {
    if (!awaitingGestureUnlock) return;

    const unlockFromUserGesture = (event: Event) => {
      const target = event.target as Node | null;
      const isInsideDeck = Boolean(target && deckContainerRef.current?.contains(target));

      // If the user directly clicked or activated a control inside the deck, let that button handle it cleanly
      if (isInsideDeck) {
        if (event.type === 'pointerdown') {
          disarmStartupAutoplay();
          return;
        }
        if (event.type === 'keydown') {
          const key = (event as KeyboardEvent).key;
          if (key === 'Enter' || key === ' ') {
            disarmStartupAutoplay();
            return;
          }
        }
      }

      disarmStartupAutoplay();
      setErrorMessage(null);
      autoPlayWantedRef.current = true;

      if (activeEngineRef.current === 'html5') {
        const audio = audioRef.current;
        if (audio && audio.getAttribute('data-loaded-src')) {
          setStatus('loading');
          void audio.play().catch((err: unknown) => {
            if (err instanceof DOMException && err.name === 'AbortError') return;
            setStatus('paused');
          });
          return;
        }
      } else if (
        activeEngineRef.current === 'youtube' &&
        playerReadyRef.current &&
        playerRef.current
      ) {
        setStatus('loading');
        if (!isMutedRef.current) {
          playerRef.current.unMute();
        }
        playerRef.current.setVolume(volumeRef.current);
        playerRef.current.playVideo();
        return;
      }

      playTrackAtIndexRef.current(currentIndexRef.current, true);
    };

    window.addEventListener('pointerdown', unlockFromUserGesture, { capture: true, passive: true });
    window.addEventListener('keydown', unlockFromUserGesture, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockFromUserGesture, { capture: true });
      window.removeEventListener('keydown', unlockFromUserGesture, { capture: true });
    };
  }, [awaitingGestureUnlock, disarmStartupAutoplay]);

  // Keep active playback stable when remote Empress updates arrive, and auto-play newly published tracks
  useEffect(() => {
    const pendingId = pendingAutoPlayIdRef.current;
    if (pendingId) {
      const pendingIdx = playlist.findIndex((item) => item.id === pendingId);
      if (pendingIdx >= 0) {
        pendingAutoPlayIdRef.current = null;
        switchToTrack(pendingIdx, true);
        return;
      }
    }

    const stillExists = playlist.some((item) => item.id === activeTrackId);
    if (!stillExists && playlist.length > 0) {
      const wasActive = statusRef.current === 'playing' || statusRef.current === 'loading';
      if (wasActive) {
        switchToTrack(0, true);
      } else {
        setActiveTrackId(playlist[0].id);
      }
    }
  }, [playlist, activeTrackId, switchToTrack]);

  // Poll YouTube playback progress while playing via YouTube engine
  useEffect(() => {
    if (status !== 'playing' || activeEngine !== 'youtube') return;
    const timer = window.setInterval(() => {
      if (!playerReadyRef.current || !playerRef.current || isSeekingRef.current) return;
      try {
        const t = playerRef.current.getCurrentTime();
        const d = playerRef.current.getDuration();
        if (Number.isFinite(t)) setCurrentTime(t);
        if (Number.isFinite(d) && d > 0) setDuration(d);
      } catch {
        // Ignore transient YT polling issues
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, [status, activeEngine]);

  const handleHtml5Error = () => {
    if (activeEngineRef.current !== 'html5') return;
    const track = playlistRef.current[currentIndexRef.current];
    if (!track) return;

    // Seamless fallback from missing public/audio/trackX.mp3 to youtube-nocookie.com
    if (track.kind === 'hybrid' && track.youtubeId) {
      mp3FailedIdsRef.current.add(track.id);
      const audio = audioRef.current;
      if (audio) {
        audio.removeAttribute('src');
        audio.removeAttribute('data-loaded-src');
        audio.load();
      }
      launchYouTubeFallback(track.youtubeId, autoPlayWantedRef.current);
      return;
    }

    setStatus('error');
    setErrorMessage('Không thể tải tệp âm thanh này. Hãy kiểm tra đường dẫn hoặc chuyển bài khác.');
  };

  const handleTogglePlay = () => {
    disarmStartupAutoplay();
    if (status === 'playing') {
      autoPlayWantedRef.current = false;
      if (activeEngineRef.current === 'html5') {
        audioRef.current?.pause();
      } else if (activeEngineRef.current === 'spotify') {
        spotifyControllerRef.current?.pause();
      } else {
        playerRef.current?.pauseVideo();
      }
      setStatus('paused');
      return;
    }

    const current = playlistRef.current[currentIndexRef.current];
    if (!current) return;

    if (status === 'idle' || status === 'error') {
      switchToTrack(currentIndexRef.current, true);
      return;
    }

    setErrorMessage(null);
    autoPlayWantedRef.current = true;

    if (activeEngineRef.current === 'spotify') {
      if (spotifyReadyRef.current && spotifyControllerRef.current) {
        setStatus('loading');
        spotifyControllerRef.current.togglePlay();
      } else if (current.spotifyUri) {
        launchSpotifyEngine(current.spotifyUri, current.spotifyType ?? 'track', true);
      }
      return;
    }

    if (activeEngineRef.current === 'html5') {
      const audio = audioRef.current;
      if (!audio || !audio.getAttribute('data-loaded-src')) {
        switchToTrack(currentIndexRef.current, true);
        return;
      }
      setStatus('loading');
      void audio.play().catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setStatus('paused');
      });
    } else if (playerReadyRef.current && playerRef.current) {
      setStatus('loading');
      playerRef.current.playVideo();
    } else if (current.youtubeId) {
      launchYouTubeFallback(current.youtubeId, true);
    }
  };

  const handlePrev = () => {
    disarmStartupAutoplay();
    if (currentTime > 4) {
      if (activeEngineRef.current === 'html5' && audioRef.current) {
        audioRef.current.currentTime = 0;
        setCurrentTime(0);
        return;
      }
      if (activeEngineRef.current === 'spotify' && spotifyReadyRef.current && spotifyControllerRef.current) {
        spotifyControllerRef.current.seek(0);
        setCurrentTime(0);
        return;
      }
      if (activeEngineRef.current === 'youtube' && playerReadyRef.current && playerRef.current) {
        playerRef.current.seekTo(0, true);
        setCurrentTime(0);
        return;
      }
    }
    const shouldAutoPlay = status === 'playing' || status === 'loading';
    if (loopModeRef.current === 'shuffle') {
      switchToTrack(pickRandomTrackIndex(), shouldAutoPlay);
      return;
    }
    switchToTrack(currentIndex - 1, shouldAutoPlay);
  };

  const handleNext = () => {
    disarmStartupAutoplay();
    const shouldAutoPlay = status === 'playing' || status === 'loading';
    if (loopModeRef.current === 'shuffle') {
      switchToTrack(pickRandomTrackIndex(), shouldAutoPlay);
      return;
    }
    switchToTrack(currentIndex + 1, shouldAutoPlay);
  };

  const handleSeekInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    isSeekingRef.current = true;
    const target = Number(e.target.value);
    setCurrentTime(target);
  };

  const handleSeekCommit = (val: number) => {
    isSeekingRef.current = false;
    if (activeEngineRef.current === 'html5' && audioRef.current) {
      audioRef.current.currentTime = val;
    } else if (
      activeEngineRef.current === 'spotify' &&
      spotifyReadyRef.current &&
      spotifyControllerRef.current
    ) {
      // Spotify EmbedController.seek() expects SECONDS
      spotifyControllerRef.current.seek(val);
    } else if (
      activeEngineRef.current === 'youtube' &&
      playerReadyRef.current &&
      playerRef.current
    ) {
      playerRef.current.seekTo(val, true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
      playerRef.current?.unMute();
    } else if (nextVol === 0 && !isMuted) {
      setIsMuted(true);
      playerRef.current?.mute();
    }
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, nextVol / 100));
      audioRef.current.muted = nextVol === 0;
    }
    if (playerReadyRef.current && playerRef.current) {
      playerRef.current.setVolume(nextVol);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      if (!nextMuted && volume === 0) {
        setVolume(50);
        audioRef.current.volume = 0.5;
      }
    }
    if (playerReadyRef.current && playerRef.current) {
      if (nextMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        if (volume === 0) {
          setVolume(50);
          playerRef.current.setVolume(50);
        }
      }
    }
  };

  const handleCycleLoop = () => {
    setLoopMode((prev) => {
      const next: LoopMode =
        prev === 'all'
          ? 'one'
          : prev === 'one'
          ? 'shuffle'
          : prev === 'shuffle'
          ? 'off'
          : 'all';
      if (next === 'shuffle') {
        shufflePlayedIdsRef.current.clear();
        const currentId = playlistRef.current[currentIndexRef.current]?.id;
        if (currentId) shufflePlayedIdsRef.current.add(currentId);
      }
      return next;
    });
  };

  const handleGoogleConnect = async () => {
    setFormError(null);
    setFormInfo(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      onSyncNotice?.('Đã kết nối tài khoản Google quản trị Empress.');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? `Không thể kết nối Google: ${err.message}`
          : 'Không thể kết nối tài khoản Google.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isAddingTrack) return;

    setFormError(null);
    setFormInfo(null);

    const rawTokens = splitCommaSeparatedUrls(urlInput);
    if (rawTokens.length === 0) {
      setFormError(
        'Hãy dán 1 hoặc nhiều link Spotify, MP3/âm thanh trực tiếp, hoặc YouTube (cách nhau bằng dấu ",").'
      );
      return;
    }

    if (rawTokens.length > MAX_BATCH_URLS) {
      setFormError(
        `Chỉ được thêm tối đa ${MAX_BATCH_URLS} URL mỗi lần (bạn đang dán ${rawTokens.length} URL). Hãy giảm xuống tối đa ${MAX_BATCH_URLS} URL.`
      );
      return;
    }

    const shouldPublishCloud = Boolean(isEmpress && syncToCloudMode);
    if (shouldPublishCloud) {
      if (!firebaseUser) {
        setFormError(
          'Hãy nhấn "Kết nối Google" ở khung Đồng bộ Cấp 4 ngay phía trên, hoặc chuyển sang "Chỉ máy này".'
        );
        return;
      }
      if (!isCloudAdmin) {
        setFormError(
          `Tài khoản Google (${firebaseUser.email ?? 'không rõ'}) chưa có quyền Empress. Hãy đăng nhập bằng ${BOOTSTRAP_ADMIN_EMAIL}.`
        );
        return;
      }
    }

    const isBatchSubmission = rawTokens.length > 1;
    const publisherLabel = accountLabel ? `${accountLabel} · Empress` : 'arisialaurel0 · Empress';

    type ParsedCandidate =
      | { kind: 'spotify'; parsed: ParsedSpotifyLink }
      | { kind: 'youtube'; youtubeId: string }
      | { kind: 'audio'; audioUrl: string };

    const seenKeys = new Set(playlistRef.current.map(getTrackDedupeKey));
    const validCandidates: ParsedCandidate[] = [];
    let duplicateCount = 0;
    let invalidCount = 0;

    for (const token of rawTokens) {
      const spotifyParsed = parseSpotifyInput(token);
      if (spotifyParsed) {
        const key = `sp:${spotifyParsed.uri}`;
        if (seenKeys.has(key)) {
          duplicateCount += 1;
        } else {
          seenKeys.add(key);
          validCandidates.push({ kind: 'spotify', parsed: spotifyParsed });
        }
        continue;
      }

      const youtubeId = extractYouTubeId(token);
      if (youtubeId) {
        const key = `yt:${youtubeId}`;
        if (seenKeys.has(key)) {
          duplicateCount += 1;
        } else {
          seenKeys.add(key);
          validCandidates.push({ kind: 'youtube', youtubeId });
        }
        continue;
      }

      const audioUrl = normalizeAudioUrl(token);
      if (audioUrl) {
        const key = `au:${audioUrl}`;
        if (seenKeys.has(key)) {
          duplicateCount += 1;
        } else {
          seenKeys.add(key);
          validCandidates.push({ kind: 'audio', audioUrl });
        }
        continue;
      }

      invalidCount += 1;
    }

    if (validCandidates.length === 0) {
      if (!isBatchSubmission) {
        setFormError(
          duplicateCount > 0
            ? 'Liên kết này đã có trong danh sách phát.'
            : 'Link chưa hợp lệ. Hãy dán link Spotify (track/album/playlist), URL MP3 (/audio/...) hoặc YouTube.'
        );
      } else {
        const reasons: string[] = [];
        if (duplicateCount > 0) reasons.push(`${duplicateCount} link trùng`);
        if (invalidCount > 0) reasons.push(`${invalidCount} link không hợp lệ`);
        setFormError(`Không có URL mới hợp lệ để thêm (${reasons.join(', ')}).`);
      }
      return;
    }

    const buildSkipSummarySuffix = (): string => {
      const skipped: string[] = [];
      if (duplicateCount > 0) skipped.push(`${duplicateCount} link trùng`);
      if (invalidCount > 0) skipped.push(`${invalidCount} link không hợp lệ`);
      return skipped.length > 0 ? ` (bỏ qua ${skipped.join(', ')})` : '';
    };

    const customSingleTitle = !isBatchSubmission ? titleInput.trim() : '';
    const basePlaylistLen = playlistRef.current.length;
    const batchBaseTs = Date.now();

    setIsAddingTrack(true);
    setBatchProgress(
      validCandidates.length > 1
        ? { completed: 0, total: validCandidates.length, phase: 'resolving' }
        : null
    );

    try {
      const resolvedItems = await runWithConcurrency<ParsedCandidate, SoundtrackItem>(
        validCandidates,
        OEMBED_CONCURRENCY,
        async (candidate, idx) => {
          const trackNumber = basePlaylistLen + idx + 1;

          if (candidate.kind === 'spotify') {
            const typeLabel = formatSpotifyTypeLabel(candidate.parsed.type);
            let resolvedTitle = customSingleTitle;
            if (!resolvedTitle) {
              const data = await fetchJsonWithTimeout<{ title?: string }>(
                `https://open.spotify.com/oembed?url=${encodeURIComponent(
                  candidate.parsed.webUrl
                )}`,
                OEMBED_TIMEOUT_MS
              );
              if (data?.title) resolvedTitle = data.title;
            }
            if (!resolvedTitle) {
              resolvedTitle = `Spotify ${typeLabel} #${String(trackNumber).padStart(2, '0')}`;
            }

            return {
              id: `sp_${candidate.parsed.type}_${candidate.parsed.id}_${batchBaseTs}_${idx}`,
              kind: 'spotify',
              scope: shouldPublishCloud ? 'cloud' : 'local',
              spotifyUri: candidate.parsed.uri,
              spotifyType: candidate.parsed.type,
              title: resolvedTitle,
              subtitle: `Spotify · ${typeLabel}`,
              sourceUrl: candidate.parsed.webUrl,
              isDefault: false,
            };
          }

          if (candidate.kind === 'youtube') {
            let resolvedTitle = customSingleTitle;
            let resolvedSubtitle = 'YouTube · Soundtrack';
            if (!resolvedTitle) {
              const data = await fetchJsonWithTimeout<{ title?: string; author_name?: string }>(
                `https://www.youtube.com/oembed?url=${encodeURIComponent(
                  `https://www.youtube.com/watch?v=${candidate.youtubeId}`
                )}&format=json`,
                OEMBED_TIMEOUT_MS
              );
              if (data?.title) resolvedTitle = data.title;
              if (data?.author_name) resolvedSubtitle = `YouTube · ${data.author_name}`;
            }
            if (!resolvedTitle) {
              resolvedTitle = `Soundtrack #${String(trackNumber).padStart(2, '0')} (${candidate.youtubeId})`;
            }

            return {
              id: `yt_${candidate.youtubeId}_${batchBaseTs}_${idx}`,
              kind: 'youtube',
              scope: shouldPublishCloud ? 'cloud' : 'local',
              youtubeId: candidate.youtubeId,
              title: resolvedTitle,
              subtitle: resolvedSubtitle,
              sourceUrl: `https://youtu.be/${candidate.youtubeId}`,
              isDefault: false,
            };
          }

          const resolvedTitle =
            customSingleTitle || deriveTitleFromAudioPath(candidate.audioUrl, trackNumber);
          const resolvedSubtitle = candidate.audioUrl.startsWith('/')
            ? `MP3 Cục bộ · ${candidate.audioUrl}`
            : 'Audio URL · HTML5';

          return {
            id: `audio_${batchBaseTs}_${idx}`,
            kind: 'audio',
            scope: shouldPublishCloud ? 'cloud' : 'local',
            audioUrl: candidate.audioUrl,
            title: resolvedTitle,
            subtitle: resolvedSubtitle,
            sourceUrl: candidate.audioUrl,
            isDefault: false,
          };
        },
        (completed, total) => {
          if (total > 1) {
            setBatchProgress({ completed, total, phase: 'resolving' });
          }
        }
      );

      if (shouldPublishCloud) {
        if (resolvedItems.length > 1) {
          setBatchProgress({
            completed: resolvedItems.length,
            total: resolvedItems.length,
            phase: 'syncing',
          });
        }

        const cloudPayloads: PublishPlaylistTrackInput[] = resolvedItems.map((item) => ({
          id: item.id,
          kind: item.kind === 'spotify' || item.kind === 'youtube' ? item.kind : 'audio',
          title: item.title,
          subtitle: item.subtitle,
          sourceUrl: item.sourceUrl ?? item.audioUrl ?? '',
          audioUrl: item.audioUrl,
          youtubeId: item.youtubeId,
          spotifyUri: item.spotifyUri,
          spotifyType: item.spotifyType,
        }));

        const savedIds = await publishPlaylistTracksBatchToCloud(cloudPayloads, publisherLabel);
        setUrlInput('');
        setTitleInput('');

        const skipSuffix = buildSkipSummarySuffix();
        if (!isBatchSubmission && savedIds.length === 1) {
          disarmStartupAutoplay();
          const savedId = savedIds[0];
          pendingAutoPlayIdRef.current = savedId;
          const singleTitle = resolvedItems[0]?.title ?? 'bài mới';
          onSyncNotice?.(`Đã đồng bộ "${singleTitle}" tới mọi tài khoản.`);
          const immediateIdx = playlistRef.current.findIndex((item) => item.id === savedId);
          if (immediateIdx >= 0) {
            pendingAutoPlayIdRef.current = null;
            switchToTrack(immediateIdx, true);
          }
        } else {
          const summary = `Đã đồng bộ ${savedIds.length} bài mới tới mọi tài khoản${skipSuffix}.`;
          setFormInfo(summary);
          onSyncNotice?.(summary);
        }
        return;
      }

      // Local device mode: append all valid tracks in one atomic state update
      const nextLocal = [...localTracks, ...resolvedItems];
      const cloudKeys = new Set(cloudTracks.map(getTrackDedupeKey));
      const dedupedLocal = nextLocal.filter((item) => !cloudKeys.has(getTrackDedupeKey(item)));
      const nextFull = [...DEFAULT_SOUNDTRACKS, ...cloudTracks, ...dedupedLocal];

      setLocalTracks(nextLocal);
      playlistRef.current = nextFull;
      setUrlInput('');
      setTitleInput('');

      if (!isBatchSubmission && resolvedItems.length === 1) {
        disarmStartupAutoplay();
        const nextIdx = nextFull.findIndex((item) => item.id === resolvedItems[0].id);
        if (nextIdx >= 0) {
          switchToTrack(nextIdx, true);
        }
      } else {
        setFormInfo(
          `Đã thêm ${resolvedItems.length} bài mới vào danh sách phát${buildSkipSummarySuffix()}.`
        );
      }
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Không thể thêm danh sách URL. Vui lòng thử lại.'
      );
    } finally {
      setIsAddingTrack(false);
      setBatchProgress(null);
    }
  };

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setFormError(null);
    setFormInfo(
      isEmpress && syncToCloudMode
        ? 'File chọn từ máy chỉ phát cục bộ ở phiên hiện tại. Để đồng bộ mọi tài khoản, hãy dán link Spotify, YouTube hoặc URL âm thanh.'
        : null
    );

    const addedItems: SoundtrackItem[] = [];
    const baseLen = playlist.length;

    Array.from(files).forEach((file, offset) => {
      const objectUrl = URL.createObjectURL(file);
      localObjectUrlsRef.current.add(objectUrl);

      const cleanTitle =
        (files.length === 1 && titleInput.trim()) ||
        file.name.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[-_]+/g, ' ').trim() ||
        `File nhạc #${baseLen + offset + 1}`;

      addedItems.push({
        id: `local-${Date.now()}-${offset}`,
        kind: 'local',
        scope: 'local',
        audioUrl: objectUrl,
        title: cleanTitle,
        subtitle: 'File từ máy · Phiên hiện tại',
        isDefault: false,
      });
    });

    const nextLocal = [...localTracks, ...addedItems];
    const cloudKeys = new Set(cloudTracks.map(getTrackDedupeKey));
    const dedupedLocal = nextLocal.filter((item) => !cloudKeys.has(getTrackDedupeKey(item)));
    const nextFull = [...DEFAULT_SOUNDTRACKS, ...cloudTracks, ...dedupedLocal];
    const firstNewIdx = nextFull.findIndex((item) => item.id === addedItems[0].id);

    setLocalTracks(nextLocal);
    playlistRef.current = nextFull;
    setTitleInput('');
    e.target.value = '';
    if (firstNewIdx >= 0) {
      switchToTrack(firstNewIdx, true);
    }
  };

  const handleRemoveTrack = async (track: SoundtrackItem, index: number) => {
    if (track.isDefault || track.scope === 'default') return;
    setFormError(null);
    setFormInfo(null);

    if (track.scope === 'cloud') {
      if (!isEmpress) return;
      if (!firebaseUser || !isCloudAdmin) {
        setFormError(
          'Hãy kết nối tài khoản Google quản trị Empress ở khung phía dưới để xóa bài đồng bộ.'
        );
        return;
      }

      setDeletingTrackId(track.id);
      try {
        await deletePlaylistTrackFromCloud(track.id);
        onSyncNotice?.(`Đã gỡ "${track.title}" khỏi danh sách chung toàn hệ thống.`);
      } catch (err) {
        setFormError(
          err instanceof Error ? err.message : 'Không thể xóa bài đồng bộ trên máy chủ.'
        );
      } finally {
        setDeletingTrackId(null);
      }
      return;
    }

    if (track.kind === 'local' && track.audioUrl) {
      try {
        URL.revokeObjectURL(track.audioUrl);
        localObjectUrlsRef.current.delete(track.audioUrl);
      } catch {
        // Ignore revoke error
      }
    }

    const nextLocal = localTracks.filter((item) => item.id !== track.id);
    const cloudKeys = new Set(cloudTracks.map(getTrackDedupeKey));
    const dedupedLocal = nextLocal.filter((item) => !cloudKeys.has(getTrackDedupeKey(item)));
    const nextFull = [...DEFAULT_SOUNDTRACKS, ...cloudTracks, ...dedupedLocal];

    setLocalTracks(nextLocal);
    playlistRef.current = nextFull;

    if (track.id === activeTrackId) {
      const fallbackIdx = Math.max(0, Math.min(index - 1, nextFull.length - 1));
      switchToTrack(fallbackIdx, status === 'playing');
    }
  };

  const isPlaying = status === 'playing';
  const isLoading = status === 'loading';
  const isSpotifyActive = activeEngine === 'spotify';
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const effectiveVolumeScale = isMuted && !isSpotifyActive ? 0.15 : Math.max(0.25, volume / 100);
  const detectedUrlCount = useMemo(() => splitCommaSeparatedUrls(urlInput).length, [urlInput]);
  const isMultiUrlMode = detectedUrlCount > 1;
  const isOverUrlLimit = detectedUrlCount > MAX_BATCH_URLS;

  const loopLabel =
    loopMode === 'all'
      ? 'Lặp danh sách'
      : loopMode === 'one'
      ? 'Lặp 1 bài'
      : loopMode === 'shuffle'
      ? 'Phát ngẫu nhiên'
      : 'Tắt lặp';

  const engineStatusLabel =
    activeEngine === 'spotify'
      ? 'Spotify IFrame API'
      : activeEngine === 'youtube'
      ? 'YouTube dự phòng'
      : 'HTML5 Audio';

  const getTrackSourceMeta = (track: SoundtrackItem): string => {
    const scopeSuffix =
      track.scope === 'cloud'
        ? ' · Đồng bộ Cấp 4'
        : track.scope === 'local'
        ? ' · Cục bộ'
        : '';

    if (track.kind === 'hybrid') {
      const usingFallback = mp3FailedIdsRef.current.has(track.id);
      return usingFallback
        ? `${track.subtitle} · Dự phòng YouTube`
        : `${track.subtitle} · MP3 ưu tiên (${track.audioUrl})`;
    }
    if (track.kind === 'spotify') {
      return `${track.subtitle} · Embed IFrame${scopeSuffix}`;
    }
    if (track.kind === 'audio' || track.kind === 'local') {
      return `${track.subtitle}${scopeSuffix}`;
    }
    return `${track.subtitle} · ID: ${track.youtubeId}${scopeSuffix}`;
  };

  return (
    <div ref={deckContainerRef} className="relative flex-1 min-w-0 max-w-[660px]">
      {/* Primary Native HTML5 Audio Engine */}
      <audio
        ref={audioRef}
        preload="auto"
        playsInline
        onLoadedMetadata={(e) => {
          if (activeEngineRef.current !== 'html5') return;
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onDurationChange={(e) => {
          if (activeEngineRef.current !== 'html5') return;
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          if (activeEngineRef.current !== 'html5' || isSeekingRef.current) return;
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onPlaying={() => {
          if (activeEngineRef.current !== 'html5') return;
          disarmStartupAutoplay();
          setStatus('playing');
          setErrorMessage(null);
        }}
        onPause={(e) => {
          if (activeEngineRef.current !== 'html5') return;
          if (!e.currentTarget.ended) setStatus('paused');
        }}
        onWaiting={() => {
          if (activeEngineRef.current !== 'html5') return;
          setStatus('loading');
        }}
        onEnded={() => {
          if (activeEngineRef.current !== 'html5') return;
          handleTrackEnded();
        }}
        onError={handleHtml5Error}
      />

      {/* Fallback off-screen youtube-nocookie.com IFrame host */}
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] top-0 w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden"
      >
        <div ref={ytMountRef} />
      </div>

      {/* Cyberpunk Audio Deck Shell (UI Preserved Identically) */}
      <div className="cyber-clip-deck border tinted-glass-sub px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Cyberpunk Transport Cluster: Prev / Play / Next */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Bài trước"
              title="Bài trước"
              className="cyber-clip-btn w-8 h-8 flex items-center justify-center border border-[#2D3854] bg-[#131A2C] text-slate-300 hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
              title={
                isPlaying
                  ? 'Tạm dừng'
                  : awaitingGestureUnlock
                  ? 'Chạm bất kỳ đâu hoặc bấm để bật Track 01'
                  : 'Phát nhạc nền'
              }
              className={`cyber-clip-btn w-9 h-8 flex items-center justify-center border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${
                isPlaying
                  ? 'border-[#22D3EE] bg-[#9333EA] text-[#FAF5FF] shadow-[0_0_12px_rgba(147,51,234,0.55)]'
                  : awaitingGestureUnlock
                  ? 'border-[#22D3EE] bg-[#142530] text-[#22D3EE] hover:bg-[#9333EA] hover:text-[#FAF5FF]'
                  : 'border-[#A855F7] bg-[#1A1330] text-[#E9D5FF] hover:bg-[#9333EA] hover:text-[#FAF5FF]'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Bài tiếp theo"
              title="Bài tiếp theo"
              className="cyber-clip-btn w-8 h-8 flex items-center justify-center border border-[#2D3854] bg-[#131A2C] text-slate-300 hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* 10-Bar Cyberpunk Audio Equalizer */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-end gap-[2px] h-7 px-1.5 py-1 bg-[#07090F] border border-[#202940] shrink-0"
          >
            {EQ_BAR_CONFIG.map((bar, idx) => (
              <span
                key={idx}
                className={`w-[2.5px] h-full transition-colors ${
                  isPlaying
                    ? idx % 3 === 0
                      ? 'bg-[#22D3EE] cyber-eq-bar'
                      : 'bg-[#C084FC] cyber-eq-bar'
                    : 'bg-[#3B4766]'
                }`}
                style={
                  isPlaying
                    ? {
                        animationDuration: bar.duration,
                        animationDelay: bar.delay,
                        opacity: 0.55 + effectiveVolumeScale * 0.45,
                      }
                    : {
                        transform: `scaleY(${bar.idleHeight})`,
                        transformOrigin: 'bottom center',
                      }
                }
              />
            ))}
          </div>

          {/* Center Track Meta + Interactive Seek Bar */}
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setIsDrawerOpen((prev) => !prev)}
                className="flex items-center gap-1.5 min-w-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
                title="Mở danh sách phát & thêm nhạc (MP3, Spotify, YouTube)"
              >
                <span className="font-mono text-[11px] font-semibold text-[#22D3EE] tabular-nums shrink-0">
                  {String(currentIndex + 1).padStart(2, '0')}/{String(playlist.length).padStart(2, '0')}
                </span>
                <span className="font-display text-xs font-semibold text-slate-100 group-hover:text-[#C084FC] transition-colors truncate">
                  {activeTrack?.title ?? 'Chưa chọn bài'}
                </span>
              </button>

              <span className="font-mono text-[10px] text-slate-400 tabular-nums shrink-0">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            {/* Seek Slider with dual Amethyst/Cyan fill */}
            <div className="relative flex items-center h-3">
              <div className="pointer-events-none absolute inset-x-0 h-[4px] bg-[#1E2638] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#9333EA] to-[#22D3EE]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration > 0 ? Math.floor(duration) : 100}
                step={1}
                value={duration > 0 ? Math.min(Math.floor(currentTime), Math.floor(duration)) : 0}
                disabled={duration <= 0}
                onChange={handleSeekInput}
                onMouseUp={(e) => handleSeekCommit(Number(e.currentTarget.value))}
                onTouchEnd={(e) => handleSeekCommit(Number(e.currentTarget.value))}
                onKeyUp={(e) => handleSeekCommit(Number(e.currentTarget.value))}
                aria-label="Thanh tua thời gian bài nhạc"
                className="cyber-range relative z-10 w-full h-3 disabled:opacity-40"
              />
            </div>
          </div>

          {/* Right Utility Controls: Loop + Volume + Playlist Drawer Toggle */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCycleLoop}
              aria-label={`Chế độ phát: ${loopLabel}`}
              title={`Chế độ phát: ${loopLabel}`}
              className={`cyber-clip-btn w-8 h-8 flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${
                loopMode === 'shuffle'
                  ? 'border-[#22D3EE] bg-[#112233] text-[#22D3EE]'
                  : loopMode !== 'off'
                  ? 'border-[#7E22CE] bg-[#1A1330] text-[#C084FC]'
                  : 'border-[#2D3854] bg-[#131A2C] text-slate-400 hover:text-slate-100'
              }`}
            >
              {loopMode === 'shuffle' ? (
                <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              ) : loopMode === 'one' ? (
                <Repeat1 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            {/* Volume Toggle + Compact Slider */}
            <div
              title={
                isSpotifyActive
                  ? 'Nguồn Spotify: chỉnh âm lượng trực tiếp trên thiết bị hoặc khung Spotify trong OST'
                  : 'Âm lượng nhạc nền'
              }
              className={`hidden md:flex items-center gap-1.5 px-2 h-8 border border-[#242D42] bg-[#07090F] ${
                isSpotifyActive ? 'opacity-50' : ''
              }`}
            >
              <button
                type="button"
                onClick={handleToggleMute}
                disabled={isSpotifyActive}
                aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
                className="text-slate-300 hover:text-[#22D3EE] disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                disabled={isSpotifyActive}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Âm lượng nhạc nền"
                className="cyber-range w-14 disabled:cursor-not-allowed"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              aria-expanded={isDrawerOpen}
              aria-label="Mở danh sách phát và thêm nhạc"
              title="Danh sách phát & thêm nhạc"
              className={`cyber-clip-btn h-8 px-2.5 flex items-center gap-1.5 border font-display text-[11px] font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
                isDrawerOpen
                  ? 'border-[#22D3EE] bg-[#112233] text-[#22D3EE]'
                  : 'border-[#2D3854] bg-[#131A2C] text-slate-200 hover:border-[#A855F7] hover:text-[#C084FC]'
              }`}
            >
              <ListMusic className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">OST ({playlist.length})</span>
            </button>
          </div>
        </div>

        {/* Subtle Autoplay Unlock Hint (shown only when browser blocks initial unmuted audio) */}
        {awaitingGestureUnlock && !errorMessage && (
          <div className="mt-1.5 pt-1.5 border-t border-[#1F3447] flex items-center justify-between gap-2 text-[11px] text-[#22D3EE]">
            <span className="font-mono truncate">
              Track 01 đã sẵn sàng · Chạm hoặc gõ phím bất kỳ để bật nhạc nền
            </span>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="font-display text-[11px] font-semibold underline underline-offset-2 text-slate-100 hover:text-[#C084FC] shrink-0 cursor-pointer"
            >
              Bật ngay
            </button>
          </div>
        )}

        {/* Inline Playback Error Banner */}
        {errorMessage && (
          <div className="mt-1.5 pt-1.5 border-t border-[#3B1D2A] flex items-center justify-between gap-2 text-[11px] text-[#FB7185]">
            <div className="flex items-center gap-1.5 min-w-0">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="font-mono text-[10px] underline underline-offset-2 text-slate-200 hover:text-[#22D3EE] shrink-0 cursor-pointer"
            >
              Bỏ qua
            </button>
          </div>
        )}
      </div>

      {/*
        100% Solid Opaque Playlist & Hybrid Add-Track Popover Drawer.
        Kept persistently mounted (parked off-screen when closed) so Spotify Embed IFrame
        continues playing uninterrupted when the user closes the drawer or switches dossiers.
      */}
      <div
        role="dialog"
        aria-label="Danh sách nhạc nền và thêm bài mới"
        aria-hidden={!isDrawerOpen}
        className={
          isDrawerOpen
            ? 'absolute left-0 right-0 top-[calc(100%+8px)] z-50 border border-[#353B48] bg-[#14161B] opacity-100 shadow-2xl p-4 space-y-4 max-h-[82vh] overflow-y-auto'
            : 'fixed -left-[9999px] top-0 w-[440px] opacity-0 pointer-events-none'
        }
      >
        <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#242D42]">
          <div>
            <p className="font-display text-sm font-semibold text-slate-50">
              Danh sách Soundtrack Nền (Hybrid Audio Deck)
            </p>
            <p className="font-mono text-[11px] text-slate-400 mt-0.5">
              {loopLabel} · {engineStatusLabel}
              {cloudTracks.length > 0 ? ` · ${cloudTracks.length} bài đồng bộ` : ''}
              {!isSpotifyActive ? ` · Âm lượng ${isMuted ? '0%' : `${volume}%`}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Đóng danh sách nhạc"
            className="p-1.5 text-slate-400 hover:text-slate-100 border border-transparent hover:border-[#2E3A59] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Persistent Compact Spotify Embed Host (visible inside drawer when playing Spotify) */}
        <div
          className={
            isSpotifyActive
              ? 'space-y-1.5 border border-[#2D3342] bg-[#1A1D24] p-2.5'
              : 'h-0 overflow-hidden opacity-0 pointer-events-none'
          }
        >
          {isSpotifyActive && (
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-mono text-[#22D3EE]">
                Khung Spotify Embed ({formatSpotifyTypeLabel(activeTrack?.spotifyType)})
              </span>
              <span className="font-sans text-slate-400">
                Đăng nhập Spotify trên trình duyệt để phát trọn bài
              </span>
            </div>
          )}
          <div ref={spotifyHostRef} className="w-full" />
        </div>

        {/* Mobile Volume Row inside Drawer */}
        {!isSpotifyActive && (
          <div className="flex md:hidden items-center justify-between gap-3 px-2.5 py-2 border border-[#242D42] bg-[#07090F]">
            <button
              type="button"
              onClick={handleToggleMute}
              className="inline-flex items-center gap-1.5 font-sans text-xs text-slate-300 cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
              )}
              <span>{isMuted ? 'Đã tắt tiếng' : `Âm lượng ${volume}%`}</span>
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              aria-label="Âm lượng nhạc nền"
              className="cyber-range w-28"
            />
          </div>
        )}

        {/* Track List (100% Solid Opaque Rows) */}
        <ul className="divide-y divide-[#252A36] border border-[#2D3342] bg-[#1A1D24] max-h-52 overflow-y-auto">
          {playlist.map((track, idx) => {
            const isCurrent = idx === currentIndex;
            const canDelete =
              track.scope === 'local' || (track.scope === 'cloud' && isEmpress);
            const isDeletingThis = deletingTrackId === track.id;

            return (
              <li
                key={track.id}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 transition-colors ${
                  isCurrent ? 'bg-[#211A33]' : 'bg-[#1A1D24] hover:bg-[#232732]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    disarmStartupAutoplay();
                    switchToTrack(idx, true);
                  }}
                  className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isCurrent ? 'text-[#22D3EE] font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {track.scope === 'cloud' && (
                        <Cloud
                          className="w-3 h-3 text-[#22D3EE] shrink-0"
                          aria-label="Bài đồng bộ Cấp 4"
                        />
                      )}
                      <p
                        className={`font-sans text-xs font-semibold truncate ${
                          isCurrent ? 'text-[#E9D5FF]' : 'text-slate-200'
                        }`}
                      >
                        {track.title}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] text-slate-400 truncate">
                      {getTrackSourceMeta(track)}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  {track.sourceUrl && (
                    <a
                      href={track.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Mở nguồn gốc ${track.title}`}
                      title="Mở nguồn gốc"
                      className="p-1.5 text-slate-400 hover:text-[#22D3EE] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {canDelete && (
                    <button
                      type="button"
                      disabled={isDeletingThis}
                      onClick={() => void handleRemoveTrack(track, idx)}
                      aria-label={
                        track.scope === 'cloud'
                          ? `Xóa bài đồng bộ ${track.title}`
                          : `Xóa ${track.title}`
                      }
                      title={
                        track.scope === 'cloud'
                          ? 'Xóa khỏi danh sách chung toàn hệ thống'
                          : 'Xóa bài cục bộ trên máy này'
                      }
                      className="p-1.5 text-slate-400 hover:text-[#FB7185] disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {isDeletingThis ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {/* Level 4 Empress Cloud Synchronization Control Bar */}
        {isEmpress && (
          <div className="border border-[#353B48] bg-[#1A1D24] px-3 py-2.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#C084FC]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>Đồng bộ Playlist Cấp 4 · Toàn hệ thống</span>
              </div>

              {!firebaseUser ? (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => void handleGoogleConnect()}
                  className="cyber-clip-btn inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#22D3EE] bg-[#13232D] hover:bg-[#1B3544] disabled:opacity-60 text-[11px] font-display font-semibold text-[#E0F2FE] transition-colors cursor-pointer"
                >
                  {authBusy ? (
                    <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                  ) : (
                    <LogIn className="w-3 h-3" aria-hidden="true" />
                  )}
                  <span>Kết nối Google</span>
                </button>
              ) : !isCloudAdmin ? (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => void handleGoogleConnect()}
                  className="cyber-clip-btn inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#FB7185] bg-[#2B1420] hover:bg-[#3A1A2B] disabled:opacity-60 text-[11px] font-display font-semibold text-[#FFE4E6] transition-colors cursor-pointer"
                >
                  <LogIn className="w-3 h-3" aria-hidden="true" />
                  <span>Đổi tài khoản Google</span>
                </button>
              ) : (
                <div className="inline-flex items-center border border-[#2D3854] bg-[#07090F] p-0.5 text-[11px] font-display">
                  <button
                    type="button"
                    onClick={() => {
                      setSyncToCloudMode(true);
                      setFormError(null);
                    }}
                    className={`px-2 py-0.5 transition-colors cursor-pointer ${
                      syncToCloudMode
                        ? 'bg-[#211A33] text-[#22D3EE] font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Đồng bộ mọi login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSyncToCloudMode(false);
                      setFormError(null);
                    }}
                    className={`px-2 py-0.5 transition-colors cursor-pointer ${
                      !syncToCloudMode
                        ? 'bg-[#232733] text-slate-100 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Chỉ máy này
                  </button>
                </div>
              )}
            </div>

            {firebaseUser && !isCloudAdmin && (
              <p className="font-sans text-[11px] text-[#FB7185]">
                Email hiện tại ({firebaseUser.email}) chưa có quyền ghi Empress. Hãy kết nối bằng{' '}
                {BOOTSTRAP_ADMIN_EMAIL}.
              </p>
            )}
          </div>
        )}

        {/* Add Custom Spotify / Audio URL / YouTube Link (1 to 50 comma-separated URLs) / Local Device File */}
        <form onSubmit={handleAddTrack} className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <p className="font-mono text-[11px] text-[#C084FC] font-medium">
                {isEmpress && syncToCloudMode
                  ? `Dán tối đa ${MAX_BATCH_URLS} URL cách nhau dấu "," để đồng bộ mọi login`
                  : `Dán tối đa ${MAX_BATCH_URLS} URL Spotify, MP3, YouTube cách nhau dấu ","`}
              </p>
              {detectedUrlCount > 0 && (
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 border font-mono text-[10px] font-semibold tabular-nums shrink-0 ${
                    isOverUrlLimit
                      ? 'border-[#FB7185] bg-[#2B1420] text-[#FB7185]'
                      : 'border-[#22D3EE]/60 bg-[#112233] text-[#22D3EE]'
                  }`}
                >
                  {detectedUrlCount}/{MAX_BATCH_URLS} URL
                </span>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              multiple
              onChange={handleLocalFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cyber-clip-btn inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#2D3854] bg-[#1A1D24] hover:border-[#22D3EE] hover:text-[#22D3EE] text-[11px] font-display font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3 h-3" aria-hidden="true" />
              <span>Chọn file từ máy</span>
            </button>
          </div>

          <div className="space-y-2">
            <textarea
              rows={2}
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (formError) setFormError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder="Dán 1 hoặc nhiều link cách nhau bằng dấu &quot;,&quot; (tối đa 50 URL Spotify, MP3, YouTube)"
              aria-label="Danh sách tối đa 50 đường dẫn Spotify, âm thanh hoặc YouTube cách nhau bằng dấu phẩy"
              className={`w-full px-3 py-2 bg-[#07090F] border focus:outline-none font-mono text-xs text-slate-100 placeholder:text-slate-500 resize-y max-h-36 ${
                isOverUrlLimit
                  ? 'border-[#FB7185] focus:border-[#FB7185]'
                  : 'border-[#2D3854] focus:border-[#22D3EE]'
              }`}
            />

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={isMultiUrlMode ? '' : titleInput}
                disabled={isMultiUrlMode || isAddingTrack}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder={
                  isMultiUrlMode
                    ? 'Tự động lấy tên từng bài khi dán nhiều URL'
                    : 'Tên bài (để trống để tự lấy)'
                }
                aria-label="Tên bài nhạc tùy chọn"
                className="sm:col-span-8 px-3 py-2 bg-[#07090F] border border-[#2D3854] focus:border-[#A855F7] focus:outline-none disabled:opacity-55 disabled:cursor-not-allowed font-sans text-xs text-slate-100 placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={isAddingTrack || isOverUrlLimit}
                className="cyber-clip-btn sm:col-span-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#9333EA] hover:bg-[#7E22CE] disabled:opacity-60 disabled:cursor-not-allowed text-[#FAF5FF] font-display text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                {isAddingTrack ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : isEmpress && syncToCloudMode ? (
                  <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {batchProgress
                    ? batchProgress.phase === 'syncing'
                      ? `Đang đồng bộ ${batchProgress.total}...`
                      : `Đang lấy tên ${batchProgress.completed}/${batchProgress.total}...`
                    : isEmpress && syncToCloudMode
                    ? isMultiUrlMode
                      ? `Đồng bộ (${detectedUrlCount})`
                      : 'Đồng bộ'
                    : isMultiUrlMode
                    ? `Thêm (${detectedUrlCount})`
                    : 'Thêm'}
                </span>
              </button>
            </div>
          </div>

          {isOverUrlLimit && !formError && (
            <p className="font-sans text-xs text-[#FB7185]">
              Vượt giới hạn tối đa {MAX_BATCH_URLS} URL mỗi lần ({detectedUrlCount} URL). Hãy bớt{' '}
              {detectedUrlCount - MAX_BATCH_URLS} URL để tiếp tục.
            </p>
          )}
          {formError && (
            <p className="font-sans text-xs text-[#FB7185]">{formError}</p>
          )}
          {formInfo && (
            <p className="font-sans text-xs text-[#22D3EE]">{formInfo}</p>
          )}
        </form>
      </div>
    </div>
  );
};
