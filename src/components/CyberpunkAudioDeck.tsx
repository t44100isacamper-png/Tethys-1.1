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
} from 'lucide-react';

export interface SoundtrackItem {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  sourceUrl: string;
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
    youtubeId: 'kzAZ7T_MMSI',
    title: 'A Long, Long Winter',
    subtitle: 'Wuthering Waves · Fly Toward Spring OST',
    sourceUrl: 'https://youtu.be/kzAZ7T_MMSI?si=XD6vACYjpbR_TgsX',
    isDefault: true,
  },
  {
    id: 'default-02',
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

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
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
    const custom = JSON.parse(raw) as SoundtrackItem[];
    if (!Array.isArray(custom)) return DEFAULT_SOUNDTRACKS;
    const validCustom = custom.filter(
      (item) =>
        item &&
        typeof item.youtubeId === 'string' &&
        /^[a-zA-Z0-9_-]{11}$/.test(item.youtubeId) &&
        !DEFAULT_SOUNDTRACKS.some((d) => d.youtubeId === item.youtubeId)
    );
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
  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const playerReadyRef = useRef<boolean>(false);
  const pendingPlayRef = useRef<boolean>(false);
  const isSeekingRef = useRef<boolean>(false);

  // Keep refs synced for YT callbacks
  const playlistRef = useRef<SoundtrackItem[]>(playlist);
  const currentIndexRef = useRef<number>(currentIndex);
  const loopModeRef = useRef<LoopMode>(loopMode);
  const volumeRef = useRef<number>(volume);
  const isMutedRef = useRef<boolean>(isMuted);

  playlistRef.current = playlist;
  currentIndexRef.current = currentIndex;
  loopModeRef.current = loopMode;
  volumeRef.current = volume;
  isMutedRef.current = isMuted;

  const activeTrack = playlist[currentIndex] ?? playlist[0];

  // Persist custom tracks
  useEffect(() => {
    try {
      const customTracks = playlist.filter((t) => !t.isDefault);
      localStorage.setItem(STORAGE_TRACKS_KEY, JSON.stringify(customTracks));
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

  const switchToTrack = useCallback((nextIdx: number, autoPlay: boolean) => {
    const list = playlistRef.current;
    if (list.length === 0) return;
    const bounded = ((nextIdx % list.length) + list.length) % list.length;
    const targetTrack = list[bounded];

    setCurrentIndex(bounded);
    setCurrentTime(0);
    setDuration(0);
    setErrorMessage(null);

    if (playerReadyRef.current && playerRef.current) {
      if (autoPlay) {
        setStatus('loading');
        playerRef.current.loadVideoById(targetTrack.youtubeId);
      } else {
        setStatus('paused');
        playerRef.current.cueVideoById(targetTrack.youtubeId);
      }
    } else if (autoPlay) {
      pendingPlayRef.current = true;
      setStatus('loading');
    }
  }, []);

  // Load & mount persistent YouTube IFrame API player
  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !ytMountRef.current || !window.YT?.Player || playerRef.current) return;

      const initialTrack = playlistRef.current[currentIndexRef.current] ?? DEFAULT_SOUNDTRACKS[0];
      playerRef.current = new window.YT.Player(ytMountRef.current, {
        height: '200',
        width: '200',
        videoId: initialTrack.youtubeId,
        playerVars: {
          autoplay: 0,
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
            if (cancelled) return;
            playerReadyRef.current = true;
            event.target.setVolume(volumeRef.current);
            if (isMutedRef.current) {
              event.target.mute();
            } else {
              event.target.unMute();
            }
            const d = event.target.getDuration();
            if (Number.isFinite(d) && d > 0) setDuration(d);

            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              const currentTrack = playlistRef.current[currentIndexRef.current];
              if (currentTrack && currentTrack.youtubeId !== initialTrack.youtubeId) {
                event.target.loadVideoById(currentTrack.youtubeId);
              } else {
                event.target.playVideo();
              }
            } else {
              setStatus('paused');
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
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
              const mode = loopModeRef.current;
              const list = playlistRef.current;
              const idx = currentIndexRef.current;

              if (mode === 'one') {
                event.target.seekTo(0, true);
                event.target.playVideo();
              } else if (mode === 'all') {
                const nextIdx = (idx + 1) % list.length;
                setCurrentIndex(nextIdx);
                setCurrentTime(0);
                setDuration(0);
                setStatus('loading');
                event.target.loadVideoById(list[nextIdx].youtubeId);
              } else if (idx < list.length - 1) {
                const nextIdx = idx + 1;
                setCurrentIndex(nextIdx);
                setCurrentTime(0);
                setDuration(0);
                setStatus('loading');
                event.target.loadVideoById(list[nextIdx].youtubeId);
              } else {
                setStatus('paused');
              }
            }
          },
          onError: (event) => {
            if (cancelled) return;
            setStatus('error');
            const code = event.data;
            if (code === 101 || code === 150) {
              setErrorMessage('Chủ kênh YouTube tắt quyền nhúng video này. Hãy chuyển bài khác.');
            } else {
              setErrorMessage(`Không thể phát luồng YouTube (mã ${code}). Hãy thử chuyển bài.`);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };

      if (!document.getElementById('youtube-iframe-api-script')) {
        const script = document.createElement('script');
        script.id = 'youtube-iframe-api-script';
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy failure
        }
        playerRef.current = null;
        playerReadyRef.current = false;
      }
    };
  }, []);

  // Poll playback progress while playing
  useEffect(() => {
    if (status !== 'playing') return;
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
  }, [status]);

  const handleTogglePlay = () => {
    if (status === 'playing') {
      playerRef.current?.pauseVideo();
      setStatus('paused');
      return;
    }

    setErrorMessage(null);
    if (playerReadyRef.current && playerRef.current) {
      setStatus('loading');
      playerRef.current.playVideo();
    } else {
      pendingPlayRef.current = true;
      setStatus('loading');
    }
  };

  const handlePrev = () => {
    if (currentTime > 4 && playerReadyRef.current && playerRef.current) {
      playerRef.current.seekTo(0, true);
      setCurrentTime(0);
      return;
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
    if (playerReadyRef.current && playerRef.current) {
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
    if (playerReadyRef.current && playerRef.current) {
      playerRef.current.setVolume(nextVol);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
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
    const youtubeId = extractYouTubeId(urlInput);
    if (!youtubeId) {
      setFormError('Link YouTube chưa hợp lệ. Hãy dán dạng youtu.be/... hoặc youtube.com/watch?v=...');
      return;
    }

    if (playlist.some((item) => item.youtubeId === youtubeId)) {
      setFormError('Bản nhạc này đã có trong danh sách phát.');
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
      id: `custom-${youtubeId}-${Date.now()}`,
      youtubeId,
      title: resolvedTitle,
      subtitle: resolvedSubtitle,
      sourceUrl: `https://youtu.be/${youtubeId}`,
      isDefault: false,
    };

    const nextIdx = playlist.length;
    setPlaylist((prev) => [...prev, newItem]);
    playlistRef.current = [...playlist, newItem];
    setUrlInput('');
    setTitleInput('');
    setIsAddingTrack(false);
    switchToTrack(nextIdx, true);
  };

  const handleRemoveTrack = (id: string, index: number) => {
    const target = playlist[index];
    if (!target || target.isDefault) return;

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

  return (
    <div ref={deckContainerRef} className="relative flex-1 min-w-0 max-w-[660px]">
      {/* Persistent off-screen YouTube IFrame host (not display:none so audio never throttles) */}
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] top-0 w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden"
      >
        <div ref={ytMountRef} />
      </div>

      {/* Cyberpunk Audio Deck Shell */}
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
                title="Mở danh sách phát & thêm link YouTube"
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
              aria-label="Mở danh sách phát và thêm link YouTube"
              title="Danh sách phát & thêm link YouTube"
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

      {/* Playlist & Paste-YouTube-Link Popover Drawer */}
      {isDrawerOpen && (
        <div
          role="dialog"
          aria-label="Danh sách nhạc nền và thêm link YouTube"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 border border-[#353B48] bg-[#14161B] opacity-100 shadow-2xl p-4 space-y-4"
        >
          <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#242D42]">
            <div>
              <p className="font-display text-sm font-semibold text-slate-50">
                Danh sách Soundtrack Nền (YouTube Audio Deck)
              </p>
              <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                {loopLabel} · Âm lượng {isMuted ? '0%' : `${volume}%`} · Phát liên tục khi chuyển hồ sơ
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

          {/* Track List */}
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
                        {track.subtitle} · ID: {track.youtubeId}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={track.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Mở ${track.title} trên YouTube`}
                      title="Mở gốc trên YouTube"
                      className="p-1.5 text-slate-400 hover:text-[#22D3EE] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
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

          {/* Add Custom YouTube Link Form */}
          <form onSubmit={handleAddTrack} className="space-y-2.5 pt-1">
            <p className="font-mono text-[11px] text-[#C084FC] font-medium">
              Thêm bài số 3 hoặc dán link YouTube mới vào hàng phát
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Dán link YouTube (https://youtu.be/...)"
                aria-label="Đường dẫn YouTube mới"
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
