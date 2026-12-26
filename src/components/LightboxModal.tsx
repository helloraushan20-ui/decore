import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Check, Volume2, Play } from 'lucide-react';
import { DecorItem, Language } from '../data/decorData';
import { DecorImage } from './DecorImage';
import { parseVideoUrl } from '../utils/videoUtils';

interface LightboxModalProps {
  item: DecorItem | null;
  lang: Language;
  videoUrl?: string;
  onPlayVideo?: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectForQuote: (item: DecorItem) => void;
  onReadDesign?: (item: DecorItem) => void;
}

const CATEGORY_NAMES: Record<DecorItem['category'], { en: string; hi: string }> = {
  stage: { en: 'Stage Decoration', hi: 'स्टेज सजावट' },
  mandap: { en: 'Mandap Decoration', hi: 'मंडप सजावट' },
  gate: { en: 'Welcome Gate', hi: 'स्वागत गेट' },
  car: { en: 'Wedding Car Decor', hi: 'कार सजावट' },
};

export function LightboxModal({
  item,
  lang,
  videoUrl,
  onPlayVideo,
  onClose,
  onPrev,
  onNext,
  onSelectForQuote,
  onReadDesign,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  const categoryLabel = CATEGORY_NAMES[item.category][lang];
  const hasValidVideo = Boolean(videoUrl && parseVideoUrl(videoUrl));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#280716]/88 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFDFB] via-[#FFF6F0] to-[#FDE7DC] text-[#2A0B18] shadow-2xl lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'en' ? 'Close preview' : 'प्रीव्यू बंद करें'}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#DFAC67] bg-[#FFFDFB]/95 text-[#2A0B18] shadow-sm transition-colors hover:border-[#871647] hover:text-[#871647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left: High-res image + prev/next controls */}
        <div className="lightbox-lighting-stage relative flex min-h-[260px] flex-1 items-center justify-center lg:min-h-[540px]">
          <DecorImage
            src={item.image}
            alt={`${item.title[lang]} — ${item.subtitle[lang]}`}
            title={item.title[lang]}
            categoryLabel={categoryLabel}
            priority
            className="h-full max-h-[60vh] w-full object-contain lg:max-h-[92vh]"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label={lang === 'en' ? 'Previous design' : 'पिछला डिज़ाइन'}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFE08A]/50 bg-[#2B0818]/80 text-[#FFFFFF] transition-colors hover:border-[#FFE08A] hover:text-[#FFE08A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label={lang === 'en' ? 'Next design' : 'अगला डिज़ाइन'}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFE08A]/50 bg-[#2B0818]/80 text-[#FFFFFF] transition-colors hover:border-[#FFE08A] hover:text-[#FFE08A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Right: Design specifications */}
        <div className="flex w-full flex-col justify-between overflow-y-auto border-t border-[#E6B97D] p-6 sm:p-8 lg:w-[400px] lg:shrink-0 lg:border-l lg:border-t-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#871647]">
              <div className="flex flex-wrap items-center gap-2">
                <span>{categoryLabel}</span>
                <span aria-hidden="true" className="text-[#2A0B18]/25">·</span>
                <span className="text-[#6B4252]">{item.styleLabel[lang]}</span>
              </div>
              {onReadDesign && (
                <button
                  type="button"
                  onClick={() => onReadDesign(item)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#DFAC67] bg-[#FFF5ED] px-2.5 py-1 text-[11px] font-bold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB]"
                >
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Listen' : 'सुनें'}</span>
                </button>
              )}
            </div>

            <h2
              id="lightbox-title"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2A0B18]"
            >
              {item.title[lang]}
            </h2>
            <p className="mt-1 text-sm text-[#6B4252]">{item.subtitle[lang]}</p>

            <p className="mt-4 text-sm leading-relaxed text-[#4C2434]">
              {item.description[lang]}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#E9C18D] py-4">
              <div>
                <div className="text-xs text-[#7B4D5F]">
                  {lang === 'en' ? 'Span' : 'आकार'}
                </div>
                <div className="mt-1 text-sm font-medium text-[#2A0B18] tabular-nums">
                  {item.dimensions}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#7B4D5F]">
                  {lang === 'en' ? 'Setup' : 'समय'}
                </div>
                <div className="mt-1 text-sm font-medium text-[#2A0B18] tabular-nums">
                  {item.setupTime}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#7B4D5F]">
                  {item.category === 'stage'
                    ? lang === 'en'
                      ? 'Per Stage'
                      : 'प्रति स्टेज'
                    : item.category === 'mandap'
                    ? lang === 'en'
                      ? 'Per Mandap'
                      : 'प्रति मंडप'
                    : item.category === 'gate'
                    ? lang === 'en'
                      ? 'Per Gate'
                      : 'प्रति गेट'
                    : lang === 'en'
                    ? 'Per Car'
                    : 'प्रति कार'}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#871647] tabular-nums">
                  {item.startingPrice}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold tracking-wide text-[#7B4D5F]">
                {lang === 'en' ? 'Included in this setup' : 'इस सजावट में शामिल'}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {item.highlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#4C2434]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#871647]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 pt-4">
            {hasValidVideo && onPlayVideo && (
              <button
                type="button"
                onClick={onPlayVideo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#187250]/60 bg-[#187250] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-md shadow-[#187250]/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#187250]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{lang === 'en' ? 'Watch Attached Video' : 'संबंधित वीडियो देखें'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectForQuote(item)}
              className="w-full rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-md shadow-[#871647]/30 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
            >
              {lang === 'en' ? 'Book This Design' : 'यह डिज़ाइन बुक करें'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-lg border border-[#DFAC67] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#4C2434] transition-colors hover:border-[#871647] hover:text-[#871647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
            >
              {lang === 'en' ? 'Back to Gallery' : 'गैलरी में वापस जाएं'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
