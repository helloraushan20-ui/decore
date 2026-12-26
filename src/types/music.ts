export type MusicSourceType = 'audio' | 'youtube';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  url: string;
  sourceType?: MusicSourceType;
  youtubeId?: string;
  durationSec: number;
  enabled: boolean;
  isDefault: boolean;
  isLocalUpload: boolean;
  order: number;
  createdAt: string;
}

export interface MusicSettings {
  enabled: boolean;
  defaultVolume: number; // 0 to 100 (default 20)
  loop: boolean;
  updatedAt: string;
}

export interface MusicLibraryPayload {
  settings: MusicSettings;
  tracks: MusicTrack[];
}

const YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{11}$/;

export function extractYouTubeId(raw: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\.|^m\./i, '').toLowerCase();
    let candidate = '';
    if (host === 'youtu.be') {
      candidate = parsed.pathname.split('/').filter(Boolean)[0] || '';
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v') || '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        candidate = parsed.pathname.split('/')[2] || '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        candidate = parsed.pathname.split('/')[2] || '';
      }
    }
    if (YOUTUBE_ID_RE.test(candidate)) {
      return candidate;
    }
  } catch {
    return null;
  }
  return null;
}

export function isYouTubeTrack(track: MusicTrack | null | undefined): boolean {
  if (!track) return false;
  if (track.sourceType === 'youtube' && track.youtubeId && YOUTUBE_ID_RE.test(track.youtubeId)) {
    return true;
  }
  return Boolean(extractYouTubeId(track.url));
}

export function getTrackYouTubeId(track: MusicTrack | null | undefined): string | null {
  if (!track) return null;
  if (track.youtubeId && YOUTUBE_ID_RE.test(track.youtubeId)) {
    return track.youtubeId;
  }
  return extractYouTubeId(track.url);
}
