import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Repeat1,
  ListMusic,
  Plus,
  Trash2,
  Loader2,
  AlertTriangle,
  X,
  ExternalLink,
  Upload,
} from 'lucide-react';

export type SoundtrackKind = 'hybrid' | 'audio' | 'local' | 'youtube';
type ActiveEngine = 'html5' | 'youtube';

export interface SoundtrackItem {
  id: string;
  kind: SoundtrackKind;
  audioUrl?: string;
  youtubeId?: string;
  title: string;
  subtitle: string;
  sourceUrl?: string;
  isDefault?: boolean;
}

type LoopMode = 'all' | 'one' | 'off';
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

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const STORAGE_TRACKS_KEY = 'amethyst_ais_soundtracks_v1';
const STORAGE_PREFS_KEY = 'amethyst_ais_audio_prefs_v1';

const DEFAULT_SOUNDTRACKS: SoundtrackItem[] = [
  {
    id: 'default-01',
    kind: 'hybrid',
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

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadSavedTracks(): SoundtrackItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_TRACKS_KEY);
    if (!raw) return DEFAULT_SOUNDTRACKS;
    const custom = JSON.parse(raw) as Partial<SoundtrackItem>[];
    if (!Array.isArray(custom)) return DEFAULT_SOUNDTRACKS;

    const validCustom: SoundtrackItem[] = [];
    for (const item of custom) {
      if (!item || !item.id || !item.title) continue;
      if (item.kind === 'local') continue; // Blob URLs do not survive reloads

      if (
        item.kind === 'audio' &&
        typeof item.audioUrl === 'string' &&
        item.audioUrl.length > 0
      ) {
        validCustom.push({
          id: item.id,
          kind: 'audio',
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
          youtubeId: item.youtubeId,
          title: item.title,
          subtitle: item.subtitle || 'YouTube · Soundtrack tự thêm',
          sourceUrl: item.sourceUrl || `https://youtu.be/${item.youtubeId}`,
          isDefault: false,
        });
      }
    }

    return [...DEFAULT_SOUNDTRACKS, ...validCustom];
  } catch {
    return DEFAULT_SOUNDTRACKS;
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
      parsed.loopMode === 'all' || parsed.loopMode === 'one' || parsed.loopMode === 'off'
        ? parsed.loopMode
        : 'all';
    return { volume, loopMode };
  } catch {
    return { volume: 65, loopMode: 'all' };
  }
}

export const CyberpunkAudioDeck: React.FC = () => {
  const initialPrefs = loadSavedPrefs();
  const [playlist, setPlaylist] = useState<SoundtrackItem[]>(() => loadSavedTracks());
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [activeEngine, setActiveEngine] = useState<ActiveEngine>('html5');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(initialPrefs.volume);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [loopMode, setLoopMode] = useState<LoopMode>(initialPrefs.loopMode);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Add-track form state
  const [urlInput, setUrlInput] = useState<string>('');
  const [titleInput, setTitleInput] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isAddingTrack, setIsAddingTrack] = useState<boolean>(false);

  const deckContainerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const playerReadyRef = useRef<boolean>(false);
  const ytInitializingRef = useRef<boolean>(false);
  const pendingYtTargetRef = useRef<{ videoId: string; autoPlay: boolean } | null>(null);
  const isSeekingRef = useRef<boolean>(false);
  const autoPlayWantedRef = useRef<boolean>(false);
  const mp3FailedIdsRef = useRef<Set<string>>(new Set());
  const localObjectUrlsRef = useRef<Set<string>>(new Set());

  // Synced refs for callbacks (prevents stale closures)
  const playlistRef = useRef<SoundtrackItem[]>(playlist);
  const currentIndexRef = useRef<number>(currentIndex);
  const loopModeRef = useRef<LoopMode>(loopMode);
  const volumeRef = useRef<number>(volume);
  const isMutedRef = useRef<boolean>(isMuted);
  const activeEngineRef = useRef<ActiveEngine>(activeEngine);

  playlistRef.current = playlist;
  currentIndexRef.current = currentIndex;
  loopModeRef.current = loopMode;
  volumeRef.current = volume;
  isMutedRef.current = isMuted;
  activeEngineRef.current = activeEngine;

  const activeTrack = playlist[currentIndex] ?? playlist[0];

  // Persist custom URL tracks (exclude default & session-only local Blob files)
  useEffect(() => {
    try {
      const persistable = playlist.filter((t) => !t.isDefault && t.kind !== 'local');
      localStorage.setItem(STORAGE_TRACKS_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota errors
    }
  }, [playlist]);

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

  // Cleanup YouTube player and local Blob URLs on unmount
  useEffect(() => {
    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy failure
        }
        playerRef.current = null;
        playerReadyRef.current = false;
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

  // Forward ref for track advance callback so both engines share identical loop logic
  const playTrackAtIndexRef = useRef<(idx: number, autoPlay: boolean) => void>(() => {});

  const handleTrackEnded = useCallback(() => {
    const mode = loopModeRef.current;
    const list = playlistRef.current;
    const idx = currentIndexRef.current;
    if (list.length === 0) return;

    if (mode === 'one') {
      if (activeEngineRef.current === 'html5' && audioRef.current) {
        audioRef.current.currentTime = 0;
        void audioRef.current.play().catch(() => setStatus('paused'));
      } else if (activeEngineRef.current === 'youtube' && playerRef.current && playerReadyRef.current) {
        playerRef.current.seekTo(0, true);
        playerRef.current.playVideo();
      }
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
  }, []);

  const launchYouTubeFallback = useCallback(
    (videoId: string, autoPlay: boolean) => {
      stopHtml5Engine();
      activeEngineRef.current = 'youtube';
      setActiveEngine('youtube');
      setErrorMessage(null);

      if (playerReadyRef.current && playerRef.current) {
        if (autoPlay) {
          setStatus('loading');
          playerRef.current.loadVideoById(videoId);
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
                  } else {
                    event.target.cueVideoById(latestTarget.videoId);
                  }
                } else if (latestTarget.autoPlay) {
                  event.target.playVideo();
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
                setStatus('playing');
                setErrorMessage(null);
                const d = event.target.getDuration();
                if (Number.isFinite(d) && d > 0) setDuration(d);
              } else if (state === YTState.PAUSED) {
                setStatus('paused');
              } else if (state === YTState.BUFFERING) {
                setStatus('loading');
              } else if (state === YTState.ENDED) {
                handleTrackEnded();
              }
            },
            onError: (event) => {
              if (activeEngineRef.current !== 'youtube') return;
              setStatus('error');
              const code = event.data;
              const current = playlistRef.current[currentIndexRef.current];
              if (code === 101 || code === 150) {
                setErrorMessage(
                  current?.kind === 'hybrid'
                    ? 'YouTube chặn nhúng trên thiết bị này. Hãy thêm file MP3 vào public/audio/ hoặc chọn file từ máy.'
                    : 'Chủ kênh YouTube tắt quyền nhúng video này. Hãy dùng link MP3 hoặc chuyển bài.'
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
    [handleTrackEnded, stopHtml5Engine]
  );

  const launchHtml5Audio = useCallback(
    (track: SoundtrackItem, autoPlay: boolean) => {
      const audio = audioRef.current;
      if (!audio || !track.audioUrl) return;

      stopYouTubeEngine();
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
          // Autoplay restriction or decode failure — onError handles missing files
          if (activeEngineRef.current === 'html5' && audio.error == null) {
            setStatus('paused');
          }
        });
      } else {
        setStatus('paused');
      }
    },
    [stopYouTubeEngine]
  );

  const switchToTrack = useCallback(
    (nextIdx: number, autoPlay: boolean) => {
      const list = playlistRef.current;
      if (list.length === 0) return;
      const bounded = ((nextIdx % list.length) + list.length) % list.length;
      const targetTrack = list[bounded];

      setCurrentIndex(bounded);
      currentIndexRef.current = bounded;
      setCurrentTime(0);
      setDuration(0);
      setErrorMessage(null);
      autoPlayWantedRef.current = autoPlay;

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
    [launchHtml5Audio, launchYouTubeFallback]
  );

  playTrackAtIndexRef.current = switchToTrack;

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
    if (status === 'playing') {
      autoPlayWantedRef.current = false;
      if (activeEngineRef.current === 'html5') {
        audioRef.current?.pause();
      } else {
        playerRef.current?.pauseVideo();
      }
      setStatus('paused');
      return;
    }

    const current = playlistRef.current[currentIndexRef.current];
    if (!current) return;

    // First play or retry from idle/error loads the track cleanly through the hybrid router
    if (status === 'idle' || status === 'error') {
      switchToTrack(currentIndexRef.current, true);
      return;
    }

    setErrorMessage(null);
    autoPlayWantedRef.current = true;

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
    if (currentTime > 4) {
      if (activeEngineRef.current === 'html5' && audioRef.current) {
        audioRef.current.currentTime = 0;
        setCurrentTime(0);
        return;
      }
      if (activeEngineRef.current === 'youtube' && playerReadyRef.current && playerRef.current) {
        playerRef.current.seekTo(0, true);
        setCurrentTime(0);
        return;
      }
    }
    switchToTrack(currentIndex - 1, status === 'playing' || status === 'loading');
  };

  const handleNext = () => {
    switchToTrack(currentIndex + 1, status === 'playing' || status === 'loading');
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
    } else if (activeEngineRef.current === 'youtube' && playerReadyRef.current && playerRef.current) {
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
    setLoopMode((prev) => (prev === 'all' ? 'one' : prev === 'one' ? 'off' : 'all'));
  };

  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const raw = urlInput.trim();
    if (!raw) {
      setFormError('Hãy dán link MP3/âm thanh trực tiếp hoặc link YouTube.');
      return;
    }

    const youtubeId = extractYouTubeId(raw);
    if (youtubeId) {
      if (playlist.some((item) => item.youtubeId === youtubeId)) {
        setFormError('Bản nhạc YouTube này đã có trong danh sách phát.');
        return;
      }

      setIsAddingTrack(true);
      let resolvedTitle = titleInput.trim();
      let resolvedSubtitle = 'YouTube · Soundtrack tự thêm';

      if (!resolvedTitle) {
        try {
          const res = await fetch(
            `https://www.youtube.com/oembed?url=${encodeURIComponent(
              `https://www.youtube.com/watch?v=${youtubeId}`
            )}&format=json`
          );
          if (res.ok) {
            const data = (await res.json()) as { title?: string; author_name?: string };
            if (data.title) resolvedTitle = data.title;
            if (data.author_name) resolvedSubtitle = `YouTube · ${data.author_name}`;
          }
        } catch {
          // Fallback if oEmbed is blocked
        }
      }

      if (!resolvedTitle) {
        resolvedTitle = `Soundtrack #${String(playlist.length + 1).padStart(2, '0')} (${youtubeId})`;
      }

      const newItem: SoundtrackItem = {
        id: `yt-${youtubeId}-${Date.now()}`,
        kind: 'youtube',
        youtubeId,
        title: resolvedTitle,
        subtitle: resolvedSubtitle,
        sourceUrl: `https://youtu.be/${youtubeId}`,
        isDefault: false,
      };

      const nextList = [...playlist, newItem];
      const nextIdx = playlist.length;
      setPlaylist(nextList);
      playlistRef.current = nextList;
      setUrlInput('');
      setTitleInput('');
      setIsAddingTrack(false);
      switchToTrack(nextIdx, true);
      return;
    }

    // Otherwise treat as direct audio URL (MP3/OGG/WAV/M4A or /audio/... path)
    const audioUrl = normalizeAudioUrl(raw);
    if (!audioUrl) {
      setFormError(
        'Link chưa hợp lệ. Hãy dán URL âm thanh (https://...mp3, /audio/...) hoặc link YouTube.'
      );
      return;
    }

    if (playlist.some((item) => item.audioUrl === audioUrl)) {
      setFormError('Đường dẫn âm thanh này đã có trong danh sách phát.');
      return;
    }

    const resolvedTitle =
      titleInput.trim() || deriveTitleFromAudioPath(audioUrl, playlist.length + 1);

    const newAudioItem: SoundtrackItem = {
      id: `audio-${Date.now()}`,
      kind: 'audio',
      audioUrl,
      title: resolvedTitle,
      subtitle: audioUrl.startsWith('/') ? `MP3 Cục bộ · ${audioUrl}` : 'Audio URL · HTML5',
      sourceUrl: audioUrl,
      isDefault: false,
    };

    const nextList = [...playlist, newAudioItem];
    const nextIdx = playlist.length;
    setPlaylist(nextList);
    playlistRef.current = nextList;
    setUrlInput('');
    setTitleInput('');
    switchToTrack(nextIdx, true);
  };

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setFormError(null);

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
        audioUrl: objectUrl,
        title: cleanTitle,
        subtitle: 'File từ máy · Phiên hiện tại',
        isDefault: false,
      });
    });

    const firstNewIdx = playlist.length;
    const nextList = [...playlist, ...addedItems];
    setPlaylist(nextList);
    playlistRef.current = nextList;
    setTitleInput('');
    e.target.value = '';
    switchToTrack(firstNewIdx, true);
  };

  const handleRemoveTrack = (id: string, index: number) => {
    const target = playlist[index];
    if (!target || target.isDefault) return;

    if (target.kind === 'local' && target.audioUrl) {
      try {
        URL.revokeObjectURL(target.audioUrl);
        localObjectUrlsRef.current.delete(target.audioUrl);
      } catch {
        // Ignore revoke error
      }
    }

    const nextList = playlist.filter((item) => item.id !== id);
    setPlaylist(nextList);
    playlistRef.current = nextList;

    if (index === currentIndex) {
      const fallbackIdx = Math.max(0, index - 1);
      switchToTrack(fallbackIdx, status === 'playing');
    } else if (index < currentIndex) {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const isPlaying = status === 'playing';
  const isLoading = status === 'loading';
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const effectiveVolumeScale = isMuted ? 0.15 : Math.max(0.25, volume / 100);

  const loopLabel =
    loopMode === 'all'
      ? 'Lặp danh sách'
      : loopMode === 'one'
      ? 'Lặp 1 bài'
      : 'Tắt lặp';

  const getTrackSourceMeta = (track: SoundtrackItem): string => {
    if (track.kind === 'hybrid') {
      const usingFallback = mp3FailedIdsRef.current.has(track.id);
      return usingFallback
        ? `${track.subtitle} · Dự phòng YouTube`
        : `${track.subtitle} · MP3 ưu tiên (${track.audioUrl})`;
    }
    if (track.kind === 'audio') {
      return `${track.subtitle}`;
    }
    if (track.kind === 'local') {
      return track.subtitle;
    }
    return `${track.subtitle} · ID: ${track.youtubeId}`;
  };

  return (
    <div ref={deckContainerRef} className="relative flex-1 min-w-0 max-w-[660px]">
      {/* Primary Native HTML5 Audio Engine (works across iOS/Safari/Android/Incognito with zero embed blocks) */}
      <audio
        ref={audioRef}
        preload="none"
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

      {/* Fallback off-screen youtube-nocookie.com IFrame host (lazily mounted only when needed) */}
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
              title={isPlaying ? 'Tạm dừng' : 'Phát nhạc nền'}
              className={`cyber-clip-btn w-9 h-8 flex items-center justify-center border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${
                isPlaying
                  ? 'border-[#22D3EE] bg-[#9333EA] text-[#FAF5FF] shadow-[0_0_12px_rgba(147,51,234,0.55)]'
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
                title="Mở danh sách phát & thêm nhạc"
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
              aria-label={`Chế độ lặp: ${loopLabel}`}
              title={`Chế độ lặp: ${loopLabel}`}
              className={`cyber-clip-btn w-8 h-8 flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${
                loopMode !== 'off'
                  ? 'border-[#7E22CE] bg-[#1A1330] text-[#C084FC]'
                  : 'border-[#2D3854] bg-[#131A2C] text-slate-400 hover:text-slate-100'
              }`}
            >
              {loopMode === 'one' ? (
                <Repeat1 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            {/* Volume Toggle + Compact Slider */}
            <div className="hidden md:flex items-center gap-1.5 px-2 h-8 border border-[#242D42] bg-[#07090F]">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
                title={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
                className="text-slate-300 hover:text-[#22D3EE] transition-colors cursor-pointer"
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
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Âm lượng nhạc nền"
                className="cyber-range w-14"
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

      {/* 100% Solid Opaque Playlist & Hybrid Add-Track Popover Drawer */}
      {isDrawerOpen && (
        <div
          role="dialog"
          aria-label="Danh sách nhạc nền và thêm bài mới"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 border border-[#353B48] bg-[#14161B] opacity-100 shadow-2xl p-4 space-y-4"
        >
          <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#242D42]">
            <div>
              <p className="font-display text-sm font-semibold text-slate-50">
                Danh sách Soundtrack Nền (Hybrid Audio Deck)
              </p>
              <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                {loopLabel} · Âm lượng {isMuted ? '0%' : `${volume}%`} ·{' '}
                {activeEngine === 'html5' ? 'HTML5 Audio' : 'YouTube dự phòng'}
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

          {/* Mobile Volume Row inside Drawer */}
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

          {/* Track List (100% Solid Opaque Rows) */}
          <ul className="divide-y divide-[#252A36] border border-[#2D3342] bg-[#1A1D24] max-h-56 overflow-y-auto">
            {playlist.map((track, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <li
                  key={track.id}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 transition-colors ${
                    isCurrent ? 'bg-[#211A33]' : 'bg-[#1A1D24] hover:bg-[#232732]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => switchToTrack(idx, true)}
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
                      <p
                        className={`font-sans text-xs font-semibold truncate ${
                          isCurrent ? 'text-[#E9D5FF]' : 'text-slate-200'
                        }`}
                      >
                        {track.title}
                      </p>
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
                    {!track.isDefault && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTrack(track.id, idx)}
                        aria-label={`Xóa ${track.title}`}
                        title="Xóa bài tự thêm"
                        className="p-1.5 text-slate-400 hover:text-[#FB7185] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Add Custom Audio URL / YouTube Link / Local Device File */}
          <form onSubmit={handleAddTrack} className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] text-[#C084FC] font-medium">
                Thêm link MP3/âm thanh, link YouTube hoặc chọn file từ máy
              </p>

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

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Link MP3 (https://...mp3, /audio/...) hoặc YouTube"
                aria-label="Đường dẫn âm thanh hoặc YouTube mới"
                className="sm:col-span-6 px-3 py-2 bg-[#07090F] border border-[#2D3854] focus:border-[#22D3EE] focus:outline-none font-mono text-xs text-slate-100 placeholder:text-slate-500"
              />
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="Tên bài (để trống để tự lấy)"
                aria-label="Tên bài nhạc tùy chọn"
                className="sm:col-span-4 px-3 py-2 bg-[#07090F] border border-[#2D3854] focus:border-[#A855F7] focus:outline-none font-sans text-xs text-slate-100 placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={isAddingTrack}
                className="cyber-clip-btn sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#9333EA] hover:bg-[#7E22CE] disabled:opacity-60 text-[#FAF5FF] font-display text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                {isAddingTrack ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Thêm</span>
              </button>
            </div>

            {formError && (
              <p className="font-sans text-xs text-[#FB7185]">{formError}</p>
            )}
          </form>
        </div>
      )}
    </div>
  );
};
