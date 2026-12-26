import { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  MessageCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  ArrowRight,
  Film,
  AlertCircle,
} from 'lucide-react';
import type { DecorItem, Language } from '../data/decorData';
import { parseVideoUrl, type DesignStatus } from '../utils/videoUtils';

export interface CatalogDesign extends DecorItem {
  video_url?: string;
  thumbnail_url?: string;
  price?: number;
  status?: DesignStatus;
}

interface VideoPlayerModalProps {
  item: CatalogDesign | null;
  lang: Language;
  whatsappNumber: string;
  onClose: () => void;
  onSelectForQuote: (item: CatalogDesign) => void;
}

const CATEGORY_NAMES: Record<DecorItem['category'], { en: string; hi: string }> = {
  stage: { en: 'Stage Decoration', hi: 'स्टेज सजावट' },
  mandap: { en: 'Mandap Decoration', hi: 'मंडप सजावट' },
  gate: { en: 'Welcome Gate', hi: 'स्वागत गेट' },
  car: { en: 'Wedding Car Decor', hi: 'कार सजावट' },
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function VideoPlayerModal({
  item,
  lang,
  whatsappNumber,
  onClose,
  onSelectForQuote,
}: VideoPlayerModalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState<string>('');
  const [isBuffering, setIsBuffering] = useState(false);

  const parsedSource = item ? parseVideoUrl(item.video_url) : null;

  // Lock body scroll, bind Escape key, and cleanly unload video on close/unmount
  useEffect(() => {
    if (!item) return;

    setVideoError('');
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setIsBuffering(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      }
      if (e.key === ' ' && videoRef.current) {
        e.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('fullscreenchange', handleFsChange);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const activeVideo = videoRef.current;

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.body.style.overflow = prevOverflow;
      if (activeVideo) {
        try {
          activeVideo.pause();
          activeVideo.currentTime = 0;
          activeVideo.removeAttribute('src');
          activeVideo.load();
        } catch {
          // Ignore teardown errors
        }
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  const categoryLabel = CATEGORY_NAMES[item.category][lang];
  const unitLabel =
    item.category === 'stage'
      ? lang === 'hi'
        ? 'प्रति स्टेज'
        : 'per stage'
      : item.category === 'mandap'
      ? lang === 'hi'
        ? 'प्रति मंडप'
        : 'per mandap'
      : item.category === 'gate'
      ? lang === 'hi'
        ? 'प्रति गेट'
        : 'per gate'
      : lang === 'hi'
      ? 'प्रति कार'
      : 'per car';

  const whatsappText =
    lang === 'hi'
      ? [
          '*सादर नमस्ते JAL EVENTS टीम,*',
          '',
          'मैंने आपकी वेबसाइट पर इस सजावट का वीडियो देखा और बुकिंग एवं कोटेशन की जानकारी चाहता/चाहती हूँ:',
          '',
          `• *डिज़ाइन नाम:* *${item.title.hi}*`,
          `• *डिज़ाइन ID:* *${item.id}*`,
          `• *श्रेणी:* *${categoryLabel}*`,
          `• *आकार:* *${item.dimensions}*`,
          `• *शुरुआती कीमत:* *${item.startingPrice} ${unitLabel}*`,
          '',
          'कृपया उपलब्धता और विस्तृत कोटेशन साझा करें। धन्यवाद!',
        ].join('\n')
      : [
          '*Namaste JAL EVENTS Team,*',
          '',
          'I watched the video for this decoration design on your website and would like to inquire about availability and booking:',
          '',
          `• *Design Name:* *${item.title.en}*`,
          `• *Design ID:* *${item.id}*`,
          `• *Category:* *${categoryLabel}*`,
          `• *Dimensions:* *${item.dimensions}*`,
          `• *Starting Price:* *${item.startingPrice} ${unitLabel}*`,
          '',
          'Kindly confirm availability and share the quotation. Thank you!',
        ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {
        setVideoError(
          lang === 'hi'
            ? 'वीडियो चलाने में समस्या आई। कृपया पुनः प्रयास करें।'
            : 'Unable to play this video. Please try again.'
        );
      });
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (value: number) => {
    const vid = videoRef.current;
    if (!vid || !Number.isFinite(duration) || duration <= 0) return;
    vid.currentTime = value;
    setCurrentTime(value);
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      }
    } catch {
      // Fallback for mobile Safari fullscreen on native video element
      const vid = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
      if (vid?.webkitEnterFullscreen) {
        vid.webkitEnterFullscreen();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#210511]/90 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#2E0819] via-[#260615] to-[#1D0410] text-[#FFF8F4] shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DFAC67]/30 px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#FFE08A]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                {categoryLabel}
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="font-mono text-[11px] text-[#F4D0DC]">ID: {item.id}</span>
            </div>
            <h2
              id="video-modal-title"
              className="mt-0.5 truncate font-display text-xl font-semibold text-[#FFFFFF] sm:text-2xl"
            >
              {item.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'hi' ? 'वीडियो बंद करें' : 'Close video player'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFAC67]/60 bg-[#3B0C21] text-[#FFF8F4] transition-colors hover:border-[#FFE08A] hover:bg-[#871647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE08A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Video stage */}
        <div ref={containerRef} className="relative flex-1 bg-black">
          {!parsedSource ? (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 px-6 text-center text-[#F5D3DF]">
              <AlertCircle className="h-10 w-10 text-[#FFE08A]" aria-hidden="true" />
              <p className="text-sm font-medium">
                {lang === 'hi'
                  ? 'इस डिज़ाइन के साथ अभी कोई मान्य वीडियो लिंक या फ़ाइल जुड़ी नहीं है।'
                  : 'No valid video is currently attached to this design.'}
              </p>
            </div>
          ) : parsedSource.kind === 'direct' ? (
            <div className="group relative flex aspect-video max-h-[62vh] w-full items-center justify-center bg-black">
              <video
                ref={videoRef}
                key={parsedSource.src}
                src={parsedSource.src}
                poster={item.thumbnail_url || item.image}
                preload="metadata"
                playsInline
                autoPlay
                controls={false}
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onWaiting={() => setIsBuffering(true)}
                onCanPlay={() => setIsBuffering(false)}
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration;
                  if (Number.isFinite(dur)) setDuration(dur);
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onError={() => {
                  setIsBuffering(false);
                  setIsPlaying(false);
                  setVideoError(
                    lang === 'hi'
                      ? 'यह वीडियो लोड नहीं हो सका। कृपया फ़ाइल या इंटरनेट कनेक्शन जाँचें।'
                      : 'Unable to load this video. Please verify the file or connection.'
                  );
                }}
                className="h-full w-full cursor-pointer object-contain"
              />

              {/* Centered Play overlay when paused */}
              {!isPlaying && !videoError && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={lang === 'hi' ? 'वीडियो चलाएं' : 'Play video'}
                  className="absolute flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFE08A] bg-[#871647]/88 text-[#FFFFFF] shadow-xl backdrop-blur-xs transition-transform hover:scale-105"
                >
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </button>
              )}

              {/* Subtle buffering spinner */}
              {isBuffering && !videoError && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#FFE08A]/30 border-t-[#FFE08A]" />
                </div>
              )}

              {/* Error banner */}
              {videoError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/80 px-6 text-center text-sm text-[#FFE08A]">
                  <AlertCircle className="h-8 w-8" aria-hidden="true" />
                  <p>{videoError}</p>
                </div>
              )}

              {/* Custom controls bar */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent px-3 pb-3 pt-8 sm:px-5">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label={lang === 'hi' ? 'वीडियो समय बदलें' : 'Seek video'}
                  className="mb-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/30 accent-[#DFAC67]"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 sm:gap-3.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={
                        isPlaying
                          ? lang === 'hi'
                            ? 'रोकें'
                            : 'Pause'
                          : lang === 'hi'
                          ? 'चलाएं'
                          : 'Play'
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#871647] text-white transition-colors hover:bg-[#A81D59]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={
                        isMuted
                          ? lang === 'hi'
                            ? 'आवाज़ चालू करें'
                            : 'Unmute'
                          : lang === 'hi'
                          ? 'म्यूट करें'
                          : 'Mute'
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#FFE08A] hover:text-[#FFE08A]"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <span className="text-xs font-medium text-white/90 tabular-nums">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={
                      isFullscreen
                        ? lang === 'hi'
                          ? 'फुलस्क्रीन से बाहर आएं'
                          : 'Exit fullscreen'
                        : lang === 'hi'
                        ? 'फुलस्क्रीन'
                        : 'Fullscreen'
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#FFE08A] hover:text-[#FFE08A]"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-video max-h-[62vh] w-full bg-black">
              <iframe
                key={parsedSource.embedUrl}
                src={parsedSource.embedUrl}
                title={`${item.title[lang]} video`}
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>

        {/* Footer metadata & booking actions */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#DFAC67]/30 bg-gradient-to-r from-[#2D0818] via-[#3A0C20] to-[#260615] px-4 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F5D3DF]">
            <div>
              <span className="text-[#FFE08A]/80">{lang === 'hi' ? 'आकार: ' : 'Dimensions: '}</span>
              <span className="font-semibold text-white tabular-nums">{item.dimensions}</span>
            </div>
            <div>
              <span className="text-[#FFE08A]/80">{lang === 'hi' ? 'कीमत: ' : 'Price: '}</span>
              <span className="font-semibold text-[#FFE08A] tabular-nums">
                {item.startingPrice} {unitLabel}
              </span>
            </div>
            <div>
              <span className="text-[#FFE08A]/80">{lang === 'hi' ? 'सेटअप: ' : 'Setup: '}</span>
              <span className="font-semibold text-white tabular-nums">{item.setupTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#187250] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110 whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'WhatsApp बुकिंग' : 'WhatsApp Booking'}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectForQuote(item);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110 whitespace-nowrap"
            >
              <span>{lang === 'hi' ? 'कोट्स मांगें' : 'Request Quote'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
