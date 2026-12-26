export type MediaCategory = 'stage' | 'mandap' | 'gate' | 'car';
export type DesignStatus = 'active' | 'draft';

export interface DesignRecord {
  design_id: string;
  design_name: string;
  category: MediaCategory;
  image_url: string;
  video_url: string;
  thumbnail_url: string;
  dimensions: string;
  price: number;
  price_label: string;
  description: string;
  status: DesignStatus;
  title: {
    en: string;
    hi: string;
  };
  subtitle: {
    en: string;
    hi: string;
  };
  styleLabel: {
    en: string;
    hi: string;
  };
  setupTime: string;
  aspect: '16:9' | '4:3';
  highlights: {
    en: string[];
    hi: string[];
  };
  description_i18n: {
    en: string;
    hi: string;
  };
  carSubCategory?: string;
  updated_at?: string;
}

export interface ParsedVideoSource {
  kind: 'direct' | 'youtube' | 'vimeo';
  src: string;
  embedUrl?: string;
  isLocalUpload?: boolean;
}

/**
 * Safely parses a video URL into a direct media source, YouTube embed, or Vimeo embed.
 * Rejects javascript:, data:, vbscript:, file:, and non-http(s) external schemes.
 */
export function parseVideoUrl(rawUrl: string | null | undefined): ParsedVideoSource | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Local server-hosted uploaded video path (strictly confined prefix)
  if (trimmed.startsWith('/api/media/videos/')) {
    const filePart = trimmed.slice('/api/media/videos/'.length);
    if (!/^[a-zA-Z0-9._-]+\.(mp4|webm|mov|m4v)$/i.test(filePart)) return null;
    return {
      kind: 'direct',
      src: trimmed,
      isLocalUpload: true,
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

  // YouTube (standard watch, shorts, embed, live, youtu.be)
  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0] || '';
    if (/^[a-zA-Z0-9_-]{6,15}$/.test(id)) {
      return {
        kind: 'youtube',
        src: trimmed,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
      };
    }
    return null;
  }

  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    let id = '';
    if (parsed.pathname === '/watch') {
      id = parsed.searchParams.get('v') || '';
    } else if (parsed.pathname.startsWith('/shorts/')) {
      id = parsed.pathname.split('/')[2] || '';
    } else if (parsed.pathname.startsWith('/embed/')) {
      id = parsed.pathname.split('/')[2] || '';
    } else if (parsed.pathname.startsWith('/live/')) {
      id = parsed.pathname.split('/')[2] || '';
    }
    if (/^[a-zA-Z0-9_-]{6,15}$/.test(id)) {
      return {
        kind: 'youtube',
        src: trimmed,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
      };
    }
    return null;
  }

  // Vimeo
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = parsed.pathname.match(/\/(?:video\/)?(\d{5,15})/);
    if (match?.[1]) {
      return {
        kind: 'vimeo',
        src: trimmed,
        embedUrl: `https://player.vimeo.com/video/${match[1]}?autoplay=1&title=0&byline=0`,
      };
    }
    return null;
  }

  // Direct external video URL (must end in supported video extension)
  if (/\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(parsed.pathname + parsed.search)) {
    return {
      kind: 'direct',
      src: parsed.toString(),
      isLocalUpload: false,
    };
  }

  return null;
}

export function formatRupeePrice(amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function parseNumericPrice(priceLabel: string | number): number {
  if (typeof priceLabel === 'number' && Number.isFinite(priceLabel)) {
    return Math.max(0, Math.round(priceLabel));
  }
  const digits = String(priceLabel || '').replace(/[^\d]/g, '');
  const n = Number(digits);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
}
