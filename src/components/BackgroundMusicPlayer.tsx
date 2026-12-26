import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music2,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Language } from '../data/decorData';
import {
  getTrackYouTubeId,
  isYouTubeTrack,
  type MusicSettings,
  type MusicTrack,
} from '../types/music';

interface BackgroundMusicPlayerProps {
  lang: Language;
  settings: MusicSettings;
  tracks: MusicTrack[];
  forcePause?: boolean; // true while Video Player modal is open
  duckAudio?: boolean; // true while JAL EVENTS AI Voice Assistant is speaking
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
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

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API failed to initialize'));
      }
    };

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Could not load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }

    window.setTimeout(() => {
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      }
    }, 1500);
  });

  return ytApiPromise;
}

const SESSION_MUTED_KEY = 'jal_events_music_muted_v1';
const SESSION_VOLUME_KEY = 'jal_events_music_volume_v1';
const DUCK_FACTOR = 0.22; // lower to 22% of active volume while AI speaks

function safeSessionGet(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSessionSet(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore sessionStorage restrictions
  }
}

export function BackgroundMusicPlayer({
  lang,
  settings,
  tracks,
  forcePause = false,
  duckAudio = false,
}: BackgroundMusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const ytActiveVideoIdRef = useRef<string | null>(null);

  const autoplayTriedRef = useRef(false);
  const wasPlayingBeforeVideoRef = useRef(false);
  const userInteractedRef = useRef(false);
  const pendingUserPlayRef = useRef(false);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [pausedByVideo, setPausedByVideo] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // Session-persisted mute preference
  const [isMuted, setIsMuted] = useState<boolean>(() => safeSessionGet(SESSION_MUTED_KEY) === '1');

  // Volume (0–100): session override if user adjusted slider, else admin default (20%)
  const [volume, setVolume] = useState<number>(() => {
    const saved = safeSessionGet(SESSION_VOLUME_KEY);
    if (saved !== null) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) {
        return Math.round(parsed);
      }
    }
    return Math.max(0, Math.min(100, Math.round(settings.defaultVolume ?? 20)));
  });

  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  const duckAudioRef = useRef(duckAudio);
  const settingsRef = useRef(settings);
  const trackIndexRef = useRef(trackIndex);
  const tracksRef = useRef(tracks);
  const forcePauseRef = useRef(forcePause);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);
  useEffect(() => {
    duckAudioRef.current = duckAudio;
  }, [duckAudio]);
  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);
  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);
  useEffect(() => {
    tracksRef.current = tracks;
  }, [tracks]);
  useEffect(() => {
    forcePauseRef.current = forcePause;
  }, [forcePause]);

  // Sync volume if admin changes defaultVolume and user hasn't manually overridden in session
  useEffect(() => {
    if (safeSessionGet(SESSION_VOLUME_KEY) === null) {
      setVolume(Math.max(0, Math.min(100, Math.round(settings.defaultVolume ?? 20))));
    }
  }, [settings.defaultVolume]);

  // Keep trackIndex valid if admin edits/deletes tracks
  useEffect(() => {
    if (tracks.length === 0) {
      setTrackIndex(0);
      setIsPlaying(false);
      return;
    }
    setTrackIndex((prev) => (prev >= tracks.length ? 0 : prev));
  }, [tracks.length]);

  const activeTrack = tracks[trackIndex] || null;
  const activeIsYouTube = isYouTubeTrack(activeTrack);
  const activeYouTubeId = activeIsYouTube ? getTrackYouTubeId(activeTrack) : null;

  const getEffectiveVolumePct = useCallback(() => {
    const base = Math.max(0, Math.min(100, volumeRef.current));
    if (isMutedRef.current) return 0;
    return duckAudioRef.current ? Math.round(base * DUCK_FACTOR) : base;
  }, []);

  const applyVolumeToEngines = useCallback(() => {
    const effectivePct = getEffectiveVolumePct();
    if (audioRef.current) {
      audioRef.current.muted = isMutedRef.current;
      audioRef.current.volume = Math.max(0, Math.min(1, effectivePct / 100));
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        if (isMutedRef.current) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(effectivePct);
        }
      } catch {
        // Ignore transient YouTube API errors
      }
    }
  }, [getEffectiveVolumePct]);

  useEffect(() => {
    applyVolumeToEngines();
  }, [volume, isMuted, duckAudio, applyVolumeToEngines]);

  const handleTrackEndedRef = useRef<() => void>(() => {});

  const handleChangeTrack = useCallback(
    (nextIndex: number, autoStart = false) => {
      const list = tracksRef.current;
      if (list.length === 0) return;
      const wrapped = ((nextIndex % list.length) + list.length) % list.length;
      const nextTrack = list[wrapped];
      const nextIsYt = isYouTubeTrack(nextTrack);

      // Stop whichever engine was previously active immediately
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      if (!nextIsYt && ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // Ignore
        }
      }

      setTrackIndex(wrapped);
      setAudioError(false);
      setPausedByVideo(false);

      const shouldKeepPlaying = autoStart || isPlaying || userInteractedRef.current;
      pendingUserPlayRef.current = shouldKeepPlaying && !forcePauseRef.current && settingsRef.current.enabled;

      if (!nextIsYt && pendingUserPlayRef.current) {
        window.setTimeout(() => {
          const audio = audioRef.current;
          if (!audio) return;
          applyVolumeToEngines();
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              setAutoplayBlocked(false);
            })
            .catch(() => {
              setIsPlaying(false);
              setAutoplayBlocked(true);
            });
        }, 70);
      }
    },
    [applyVolumeToEngines, isPlaying]
  );

  const handleTrackEnded = useCallback(() => {
    const list = tracksRef.current;
    const cfg = settingsRef.current;
    const idx = trackIndexRef.current;
    if (list.length <= 1) {
      if (cfg.loop) {
        if (activeIsYouTube && ytPlayerRef.current && ytReadyRef.current) {
          try {
            ytPlayerRef.current.seekTo(0, true);
            ytPlayerRef.current.playVideo();
            return;
          } catch {
            // Fall through
          }
        } else if (audioRef.current) {
          audioRef.current.currentTime = 0;
          void audioRef.current.play().catch(() => setIsPlaying(false));
          return;
        }
      }
      setIsPlaying(false);
      return;
    }

    const isLast = idx === list.length - 1;
    if (isLast && !cfg.loop) {
      setIsPlaying(false);
      return;
    }
    handleChangeTrack((idx + 1) % list.length, true);
  }, [activeIsYouTube, handleChangeTrack]);

  useEffect(() => {
    handleTrackEndedRef.current = handleTrackEnded;
  }, [handleTrackEnded]);

  // Initialize / update official YouTube IFrame Player whenever a YouTube track is active
  useEffect(() => {
    if (!settings.enabled || !activeIsYouTube || !activeYouTubeId) {
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // Ignore
        }
      }
      return;
    }

    // Pause native audio element when switching to YouTube track
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }

    let cancelled = false;

    const initOrLoad = async () => {
      try {
        const YT = await loadYouTubeIframeApi();
        if (cancelled) return;

        // If player already mounted and ready, load or cue the requested video ID
        if (ytPlayerRef.current && ytReadyRef.current) {
          if (ytActiveVideoIdRef.current !== activeYouTubeId) {
            ytActiveVideoIdRef.current = activeYouTubeId;
            if (pendingUserPlayRef.current && !forcePauseRef.current && !isMutedRef.current) {
              ytPlayerRef.current.loadVideoById(activeYouTubeId);
            } else {
              ytPlayerRef.current.cueVideoById(activeYouTubeId);
            }
          } else if (pendingUserPlayRef.current && !forcePauseRef.current) {
            ytPlayerRef.current.playVideo();
          }
          applyVolumeToEngines();
          return;
        }

        const mountEl = ytContainerRef.current;
        if (!mountEl) return;

        ytActiveVideoIdRef.current = activeYouTubeId;
        const shouldTryAutoplay =
          (!autoplayTriedRef.current && !isMutedRef.current && !forcePauseRef.current) ||
          pendingUserPlayRef.current;
        autoplayTriedRef.current = true;

        // Fresh inner mount node so React DOM reconciliation stays clean
        mountEl.innerHTML = '';
        const target = document.createElement('div');
        mountEl.appendChild(target);

        ytPlayerRef.current = new YT.Player(target, {
          width: '200',
          height: '113',
          videoId: activeYouTubeId,
          playerVars: {
            autoplay: shouldTryAutoplay ? 1 : 0,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              ytReadyRef.current = true;
              const eff = getEffectiveVolumePct();
              if (isMutedRef.current) {
                ev.target.mute();
              } else {
                ev.target.unMute();
                ev.target.setVolume(eff);
              }
              if (shouldTryAutoplay && !forcePauseRef.current && settingsRef.current.enabled) {
                try {
                  ev.target.playVideo();
                } catch {
                  // Browser may block autoplay until user clicks Play Music
                }
                // Detect browser autoplay block after a short grace window
                window.setTimeout(() => {
                  if (cancelled) return;
                  try {
                    const st = ev.target.getPlayerState();
                    if (st !== 1 && st !== 3 && !userInteractedRef.current) {
                      setAutoplayBlocked(true);
                      setIsPlaying(false);
                    }
                  } catch {
                    setAutoplayBlocked(true);
                  }
                }, 1400);
              } else if (!isMutedRef.current) {
                setAutoplayBlocked(true);
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              // YouTube PlayerState: 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (ev.data === 1) {
                setIsPlaying(true);
                setAutoplayBlocked(false);
                setAudioError(false);
                setPausedByVideo(false);
                pendingUserPlayRef.current = false;
                applyVolumeToEngines();
              } else if (ev.data === 2) {
                setIsPlaying(false);
              } else if (ev.data === 0) {
                handleTrackEndedRef.current();
              }
            },
            onError: () => {
              if (cancelled) return;
              setIsPlaying(false);
              setAudioError(true);
            },
          },
        });
      } catch {
        if (!cancelled) {
          setAudioError(true);
          setAutoplayBlocked(true);
        }
      }
    };

    void initOrLoad();

    return () => {
      cancelled = true;
    };
  }, [activeIsYouTube, activeYouTubeId, applyVolumeToEngines, getEffectiveVolumePct, settings.enabled]);

  // Clean up YouTube player on full unmount
  useEffect(() => {
    return () => {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore destroy failure
        }
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
    };
  }, []);

  // Attempt respectful autoplay for native MP3 tracks on first load
  useEffect(() => {
    if (!settings.enabled || !activeTrack || activeIsYouTube || forcePause) return;
    if (autoplayTriedRef.current || isMuted) return;
    const audio = audioRef.current;
    if (!audio) return;

    autoplayTriedRef.current = true;
    applyVolumeToEngines();
    const playAttempt = audio.play();
    if (playAttempt && typeof playAttempt.then === 'function') {
      playAttempt
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
          setAudioError(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setAutoplayBlocked(true);
        });
    }
  }, [activeIsYouTube, activeTrack, applyVolumeToEngines, forcePause, isMuted, settings.enabled]);

  // Stop playback immediately if admin globally disables background music
  useEffect(() => {
    if (!settings.enabled) {
      if (audioRef.current) audioRef.current.pause();
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // Ignore
        }
      }
      setIsPlaying(false);
      setPausedByVideo(false);
    }
  }, [settings.enabled]);

  // Pause music cleanly whenever a Video Player modal opens
  useEffect(() => {
    if (forcePause) {
      let wasPlayingNow = isPlaying;
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        wasPlayingNow = true;
      }
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          if (ytPlayerRef.current.getPlayerState() === 1) {
            wasPlayingNow = true;
          }
          ytPlayerRef.current.pauseVideo();
        } catch {
          // Ignore
        }
      }
      if (wasPlayingNow) {
        wasPlayingBeforeVideoRef.current = true;
        setIsPlaying(false);
        setPausedByVideo(true);
      }
    } else if (wasPlayingBeforeVideoRef.current) {
      // Keep paused on video close so customer chooses whether to resume
      wasPlayingBeforeVideoRef.current = false;
    }
  }, [forcePause, isPlaying]);

  const startPlayback = useCallback(async () => {
    if (!activeTrack || !settings.enabled) return;
    userInteractedRef.current = true;
    setAudioError(false);
    setPausedByVideo(false);

    if (isMuted) {
      setIsMuted(false);
      isMutedRef.current = false;
      safeSessionSet(SESSION_MUTED_KEY, '0');
    }

    if (activeIsYouTube) {
      pendingUserPlayRef.current = true;
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(Math.max(0, Math.min(100, getEffectiveVolumePct())));
          ytPlayerRef.current.playVideo();
          setAutoplayBlocked(false);
        } catch {
          setAutoplayBlocked(true);
        }
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    try {
      applyVolumeToEngines();
      await audio.play();
      setIsPlaying(true);
      setAutoplayBlocked(false);
    } catch {
      setIsPlaying(false);
      setAutoplayBlocked(true);
    }
  }, [activeIsYouTube, activeTrack, applyVolumeToEngines, getEffectiveVolumePct, isMuted, settings.enabled]);

  const pausePlayback = useCallback(() => {
    userInteractedRef.current = true;
    pendingUserPlayRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore
      }
    }
    setIsPlaying(false);
    setPausedByVideo(false);
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      safeSessionSet(SESSION_MUTED_KEY, next ? '1' : '0');
      return next;
    });
  };

  const handleVolumeChange = (nextVal: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextVal)));
    setVolume(clamped);
    volumeRef.current = clamped;
    safeSessionSet(SESSION_VOLUME_KEY, String(clamped));
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
      isMutedRef.current = false;
      safeSessionSet(SESSION_MUTED_KEY, '0');
    }
  };

  // Don't render player if admin disabled music globally or there are no enabled tracks
  if (!settings.enabled || tracks.length === 0 || !activeTrack) {
    return null;
  }

  const showYouTubeFrame = activeIsYouTube && (isExpanded || isPlaying);

  return (
    <div
      className="fixed bottom-4 left-3 z-40 sm:bottom-6 sm:left-6"
      role="region"
      aria-label={lang === 'hi' ? 'बैकग्राउंड म्यूज़िक प्लेयर' : 'Background Music Player'}
    >
      {/* Hidden persistent HTML5 Audio element for MP3 tracks */}
      <audio
        ref={audioRef}
        src={!activeIsYouTube ? activeTrack.url : undefined}
        preload="metadata"
        loop={tracks.length === 1 && settings.loop}
        onPlay={() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }}
        onPause={() => {
          if (!activeIsYouTube) setIsPlaying(false);
        }}
        onEnded={handleTrackEnded}
        onError={() => {
          if (!activeIsYouTube) {
            setIsPlaying(false);
            setAudioError(true);
          }
        }}
      />

      {/* Expanded Premium Controls Card */}
      {isExpanded && (
        <div className="mb-2.5 w-[276px] rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#3A081C]/96 via-[#53102B]/96 to-[#2B0615]/96 p-3.5 text-[#FFF8F2] shadow-2xl shadow-[#240411]/45 backdrop-blur-md sm:w-[296px]">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FFE08A]">
                <Music2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  {activeIsYouTube
                    ? lang === 'hi'
                      ? 'YouTube गीत'
                      : 'YouTube Song'
                    : lang === 'hi'
                      ? 'विवाह इंस्ट्रूमेंटल'
                      : 'Wedding Instrumental'}
                </span>
                {duckAudio && isPlaying && (
                  <span className="rounded bg-[#FFE08A]/20 px-1.5 py-0.5 text-[9px] text-[#FFE08A]">
                    {lang === 'hi' ? 'कम आवाज़' : 'Soft'}
                  </span>
                )}
              </div>
              <p className="mt-1 truncate text-xs font-bold text-white" title={activeTrack.title}>
                {activeTrack.title}
              </p>
              <p className="truncate text-[10px] text-[#F5D2DF]">
                {activeTrack.artist || activeTrack.mood}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label={lang === 'hi' ? 'प्लेयर छोटा करें' : 'Minimize player'}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FFE08A]/35 bg-white/10 text-[#FFE08A] transition hover:bg-white/20"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {audioError && (
            <p className="mt-2 rounded-md border border-[#F59E0B]/40 bg-[#4A1C0A]/70 px-2 py-1 text-[10px] text-[#FDE68A]">
              {lang === 'hi'
                ? 'यह ट्रैक लोड नहीं हो सका। कृपया अगला ट्रैक चुनें।'
                : 'Could not load this track. Please try the next track.'}
            </p>
          )}

          {pausedByVideo && !isPlaying && (
            <p className="mt-2 rounded-md border border-[#FFE08A]/30 bg-white/10 px-2 py-1 text-[10px] text-[#FFE08A]">
              {lang === 'hi'
                ? 'वीडियो के कारण संगीत रोका गया — Resume करने के लिए Play दबाएं।'
                : 'Paused for video — tap Play whenever you want to resume.'}
            </p>
          )}

          {/* Transport Controls */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleChangeTrack(trackIndex - 1)}
                disabled={tracks.length < 2}
                aria-label={lang === 'hi' ? 'पिछला ट्रैक' : 'Previous track'}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFE08A]/40 bg-white/10 text-white transition hover:bg-[#871647] disabled:opacity-35"
              >
                <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={
                  isPlaying
                    ? lang === 'hi'
                      ? 'संगीत रोकें'
                      : 'Pause music'
                    : lang === 'hi'
                      ? 'संगीत चलाएं'
                      : 'Play music'
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFE08A] bg-gradient-to-br from-[#DFAC67] to-[#C88E46] text-[#2B0615] shadow-md transition hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleChangeTrack(trackIndex + 1)}
                disabled={tracks.length < 2}
                aria-label={lang === 'hi' ? 'अगला ट्रैक' : 'Next track'}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFE08A]/40 bg-white/10 text-white transition hover:bg-[#871647] disabled:opacity-35"
              >
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-[#FADAE6]">
              <Repeat
                className={`h-3.5 w-3.5 ${settings.loop ? 'text-[#FFE08A]' : 'opacity-40'}`}
                aria-hidden="true"
              />
              <span className="tabular-nums font-semibold">
                {trackIndex + 1}/{tracks.length}
              </span>
            </div>
          </div>

          {/* Volume Slider + Mute */}
          <div className="mt-3 flex items-center gap-2 border-t border-[#FFE08A]/20 pt-2.5">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={
                isMuted
                  ? lang === 'hi'
                    ? 'अनम्यूट करें'
                    : 'Unmute music'
                  : lang === 'hi'
                    ? 'म्यूट करें'
                    : 'Mute music'
              }
              aria-pressed={isMuted}
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${
                isMuted
                  ? 'border-[#F87171]/60 bg-[#7F1D1D]/60 text-[#FECACA]'
                  : 'border-[#FFE08A]/35 bg-white/10 text-[#FFE08A] hover:bg-white/20'
              }`}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={isMuted ? 0 : volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label={lang === 'hi' ? 'संगीत वॉल्यूम' : 'Music volume'}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-lg bg-white/25 accent-[#E2B078]"
            />

            <span className="w-8 text-right text-[10px] font-bold tabular-nums text-[#FFE08A]">
              {isMuted ? '0%' : `${volume}%`}
            </span>
          </div>
        </div>
      )}

      {/* Official YouTube Embed Mini-Player (kept mounted so playback stays uninterrupted) */}
      <div
        className={`mb-2 overflow-hidden rounded-xl border border-[#DFAC67] bg-[#1F0410] shadow-xl transition-all duration-200 ${
          showYouTubeFrame
            ? 'h-[113px] w-[200px] opacity-100'
            : 'pointer-events-none h-0 w-0 border-0 opacity-0'
        }`}
        aria-hidden={!showYouTubeFrame}
      >
        <div ref={ytContainerRef} className="h-[113px] w-[200px]" />
      </div>

      {/* Compact Floating Pill Bar (Bottom Left) */}
      <div className="flex items-center gap-1.5 rounded-full border-2 border-[#E2B078] bg-gradient-to-r from-[#3D091E] via-[#6B1037] to-[#4A0D25] px-2 py-1.5 text-[#FFF8F2] shadow-xl shadow-[#3B081D]/40 backdrop-blur-sm">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={
            isPlaying
              ? lang === 'hi'
                ? 'संगीत रोकें'
                : 'Pause music'
              : lang === 'hi'
                ? 'संगीत चलाएं'
                : 'Play Music'
          }
          className="flex items-center gap-2 rounded-full px-1.5 py-1 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE08A]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FFE08A]/60 bg-[#DFAC67]/25 text-[#FFE08A]">
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </span>

          <span className="text-left leading-tight">
            <span className="flex items-center gap-1 text-xs font-bold text-white whitespace-nowrap">
              {autoplayBlocked && !isPlaying
                ? 'Play Music'
                : pausedByVideo && !isPlaying
                  ? 'Resume Music'
                  : isPlaying
                    ? lang === 'hi'
                      ? 'संगीत'
                      : 'Music'
                    : 'Play Music'}
              {isPlaying && (
                <span className="inline-flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                  <span className="h-2 w-[2px] animate-pulse rounded-full bg-[#FFE08A]" />
                  <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-[#FFE08A] [animation-delay:150ms]" />
                  <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-[#FFE08A] [animation-delay:300ms]" />
                </span>
              )}
            </span>
            <span className="hidden max-w-[130px] truncate text-[9px] text-[#FAD8E4] sm:block">
              {isPlaying
                ? activeTrack.title
                : autoplayBlocked
                  ? lang === 'hi'
                    ? 'क्लिक कर गाना चलाएं'
                    : 'Tap to start'
                  : activeTrack.title}
            </span>
          </span>
        </button>

        {/* Quick Mute Button on pill */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          aria-pressed={isMuted}
          className="hidden h-7 w-7 items-center justify-center rounded-full border border-[#FFE08A]/35 bg-white/10 text-[#FFE08A] transition hover:bg-white/20 sm:flex"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {/* Expand / Collapse Controls Toggle */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-label={
            isExpanded
              ? lang === 'hi'
                ? 'संगीत कंट्रोल बंद करें'
                : 'Hide music controls'
              : lang === 'hi'
                ? 'संगीत कंट्रोल खोलें'
                : 'Open music controls'
          }
          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FFE08A]/35 bg-white/10 text-[#FFE08A] transition hover:bg-white/20"
        >
          {isExpanded ? (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
