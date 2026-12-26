import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  Link2,
  Music2,
  Pause,
  Play,
  Plus,
  Repeat,
  Star,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import type { Language } from '../data/decorData';
import { isYouTubeTrack, type MusicLibraryPayload, type MusicSettings, type MusicTrack } from '../types/music';

interface AdminMusicPanelProps {
  token: string;
  lang: Language;
  onUnauthorized: () => void;
  onMusicUpdated: (payload: MusicLibraryPayload) => void;
}

function formatDuration(seconds: number): string {
  if (!seconds || !Number.isFinite(seconds)) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function uploadTrackWithProgress(
  formData: FormData,
  token: string,
  onProgress: (pct: number) => void
): Promise<MusicLibraryPayload> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/admin/music/tracks', true);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && ev.total > 0) {
        onProgress(Math.round((ev.loaded / ev.total) * 100));
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}') as MusicLibraryPayload & {
          error?: string;
        };
        if (xhr.status >= 200 && xhr.status < 300 && data.settings && Array.isArray(data.tracks)) {
          resolve({ settings: data.settings, tracks: data.tracks });
        } else {
          reject(new Error(data.error || `Upload failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Upload failed (${xhr.status})`));
      }
    };

    xhr.onerror = () => reject(new Error('Network error while uploading MP3 track.'));
    xhr.send(formData);
  });
}

export function AdminMusicPanel({
  token,
  lang,
  onUnauthorized,
  onMusicUpdated,
}: AdminMusicPanelProps) {
  const [settings, setSettings] = useState<MusicSettings>({
    enabled: true,
    defaultVolume: 20,
    loop: true,
    updatedAt: '',
  });
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  // Add new track form
  const [sourceMode, setSourceMode] = useState<'upload' | 'url'>('upload');
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('JAL EVENTS');
  const [mood, setMood] = useState('Romantic Wedding Instrumental');
  const [audioUrl, setAudioUrl] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [detectedDuration, setDetectedDuration] = useState(0);
  const [setFirst, setSetFirst] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [addingTrack, setAddingTrack] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Single-active inline preview player
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [previewTrackId, setPreviewTrackId] = useState<string | null>(null);

  const showNotice = useCallback((kind: 'success' | 'error', text: string) => {
    setBanner({ kind, text });
    window.setTimeout(() => {
      setBanner((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }, []);

  const syncPayload = useCallback(
    (payload: MusicLibraryPayload) => {
      setSettings(payload.settings);
      setTracks(payload.tracks);
      onMusicUpdated({
        settings: payload.settings,
        tracks: payload.tracks.filter((t) => t.enabled),
      });
    },
    [onMusicUpdated]
  );

  const fetchMusicLibrary = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/music', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      if (!res.ok) throw new Error('Could not load background music library.');
      const data = (await res.json()) as MusicLibraryPayload;
      setSettings(data.settings);
      setTracks(Array.isArray(data.tracks) ? data.tracks : []);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to load music.');
    } finally {
      setLoading(false);
    }
  }, [onUnauthorized, showNotice, token]);

  useEffect(() => {
    void fetchMusicLibrary();
    return () => {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
    };
  }, [fetchMusicLibrary]);

  const handleSaveSettings = async (nextOverride?: Partial<MusicSettings>) => {
    const payloadToSave = {
      enabled: nextOverride?.enabled ?? settings.enabled,
      defaultVolume: nextOverride?.defaultVolume ?? settings.defaultVolume,
      loop: nextOverride?.loop ?? settings.loop,
    };
    setSavingSettings(true);
    try {
      const res = await fetch('/api/admin/music/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payloadToSave),
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      const data = (await res.json()) as MusicLibraryPayload & { error?: string };
      if (!res.ok || !data.settings) {
        throw new Error(data.error || 'Could not save music settings.');
      }
      syncPayload({ settings: data.settings, tracks: data.tracks });
      showNotice(
        'success',
        lang === 'hi'
          ? 'बैकग्राउंड म्यूज़िक सेटिंग्स सफलतापूर्वक सेव हो गईं।'
          : 'Background music settings saved.'
      );
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleFileChange = (file: File | null) => {
    setAudioFile(file);
    setDetectedDuration(0);
    if (!file) return;
    if (!title.trim()) {
      const cleanName = file.name.replace(/\.mp3$/i, '').replace(/[_-]+/g, ' ').trim();
      setTitle(cleanName.slice(0, 80));
    }
    const objUrl = URL.createObjectURL(file);
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => {
      if (Number.isFinite(probe.duration)) {
        setDetectedDuration(Math.round(probe.duration));
      }
      URL.revokeObjectURL(objUrl);
    };
    probe.onerror = () => URL.revokeObjectURL(objUrl);
    probe.src = objUrl;
  };

  const handleAddTrack = async (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 2) {
      showNotice(
        'error',
        lang === 'hi' ? 'कृपया ट्रैक का नाम दर्ज करें।' : 'Please enter a track title.'
      );
      return;
    }
    if (sourceMode === 'upload' && !audioFile) {
      showNotice(
        'error',
        lang === 'hi' ? 'कृपया एक MP3 ऑडियो फ़ाइल चुनें।' : 'Please select an MP3 audio file.'
      );
      return;
    }
    if (sourceMode === 'url' && !audioUrl.trim().toLowerCase().startsWith('https://')) {
      showNotice(
        'error',
        lang === 'hi'
          ? 'कृपया मान्य YouTube लिंक या https:// .mp3 लिंक दर्ज करें।'
          : 'Please enter a valid YouTube link or https:// .mp3 URL.'
      );
      return;
    }

    setAddingTrack(true);
    setUploadProgress(1);
    try {
      const fd = new FormData();
      fd.append('title', title.trim());
      fd.append('artist', artist.trim() || 'JAL EVENTS');
      fd.append('mood', mood.trim() || 'Wedding Instrumental');
      fd.append('durationSec', String(detectedDuration || 0));
      fd.append('setFirst', String(setFirst));
      fd.append('enabled', 'true');
      if (sourceMode === 'upload' && audioFile) {
        fd.append('audio', audioFile);
      } else {
        fd.append('url', audioUrl.trim());
      }

      const payload = await uploadTrackWithProgress(fd, token, setUploadProgress);
      syncPayload(payload);
      setTitle('');
      setAudioUrl('');
      setAudioFile(null);
      setDetectedDuration(0);
      setSetFirst(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
      showNotice(
        'success',
        lang === 'hi'
          ? 'नया बैकग्राउंड म्यूज़िक ट्रैक प्लेलिस्ट में जुड़ गया।'
          : 'New MP3 track added to the background music playlist.'
      );
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Failed to add track.');
    } finally {
      setAddingTrack(false);
      setUploadProgress(0);
    }
  };

  const handlePatchTrack = async (
    trackId: string,
    body: Record<string, unknown>,
    successMsg: string
  ) => {
    setBusyId(trackId);
    try {
      const res = await fetch(`/api/admin/music/tracks/${encodeURIComponent(trackId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      const data = (await res.json()) as MusicLibraryPayload & { error?: string };
      if (!res.ok || !Array.isArray(data.tracks)) {
        throw new Error(data.error || 'Could not update track.');
      }
      syncPayload({ settings: data.settings, tracks: data.tracks });
      showNotice('success', successMsg);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Track update failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteTrack = async (track: MusicTrack) => {
    setConfirmDeleteId(null);

    if (previewTrackId === track.id && previewAudioRef.current) {
      previewAudioRef.current.pause();
      setPreviewTrackId(null);
    }

    setBusyId(track.id);
    try {
      const res = await fetch(`/api/admin/music/tracks/${encodeURIComponent(track.id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      const data = (await res.json()) as MusicLibraryPayload & { error?: string };
      if (!res.ok || !Array.isArray(data.tracks)) {
        throw new Error(data.error || 'Could not delete track.');
      }
      syncPayload({ settings: data.settings, tracks: data.tracks });
      showNotice(
        'success',
        lang === 'hi' ? 'ट्रैक सफलतापूर्वक हटा दिया गया।' : 'Track deleted from playlist.'
      );
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusyId(null);
    }
  };

  const togglePreview = (track: MusicTrack) => {
    if (isYouTubeTrack(track)) {
      showNotice(
        'success',
        lang === 'hi'
          ? 'YouTube गीत वेबसाइट के Bottom Left प्लेयर में सीधे प्ले होता है।'
          : 'YouTube tracks play directly through the floating player on the bottom left.'
      );
      return;
    }
    const audio = previewAudioRef.current;
    if (!audio) return;
    if (previewTrackId === track.id && !audio.paused) {
      audio.pause();
      setPreviewTrackId(null);
      return;
    }
    audio.src = track.url;
    audio.volume = Math.max(0.15, Math.min(1, settings.defaultVolume / 100));
    audio
      .play()
      .then(() => setPreviewTrackId(track.id))
      .catch(() => {
        setPreviewTrackId(null);
        showNotice(
          'error',
          lang === 'hi'
            ? 'यह ट्रैक प्रीव्यू नहीं हो सका।'
            : 'Could not preview this audio file.'
        );
      });
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 space-y-5">
      <audio
        ref={previewAudioRef}
        onEnded={() => setPreviewTrackId(null)}
        className="hidden"
      />

      {banner && (
        <div
          role={banner.kind === 'error' ? 'alert' : 'status'}
          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
            banner.kind === 'success'
              ? 'border-[#187250]/35 bg-[#EDF8F3] text-[#187250]'
              : 'border-[#B94A3E]/35 bg-[#FDF0EE] text-[#8B2E24]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            {banner.kind === 'success' ? (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            {banner.text}
          </span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            aria-label="Dismiss message"
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Global Music Settings Card */}
      <section className="rounded-2xl border border-[#DFAC67] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2D8BC] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0F4] text-[#871647]">
              <Music2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#2A0B18]">
                {lang === 'hi'
                  ? 'बैकग्राउंड म्यूज़िक सेटिंग्स'
                  : 'Global Background Music Settings'}
              </h3>
              <p className="text-[11px] text-[#6B4252]">
                {lang === 'hi'
                  ? 'पूरी वेबसाइट पर संगीत चालू/बंद, डिफ़ॉल्ट वॉल्यूम (20%) और लूप नियंत्रित करें।'
                  : 'Control global enable/disable, default volume (20%), and continuous loop.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={savingSettings || loading}
            onClick={() => void handleSaveSettings()}
            className="rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
          >
            {savingSettings
              ? lang === 'hi'
                ? 'सेव हो रहा है...'
                : 'Saving...'
              : lang === 'hi'
                ? 'सेटिंग्स सेव करें'
                : 'Save Settings'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Enable / Disable */}
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#E7BC8A] bg-[#FFF8F2] p-3">
            <div>
              <span className="block text-xs font-bold text-[#2A0B18]">
                {lang === 'hi' ? 'वेबसाइट बैकग्राउंड म्यूज़िक' : 'Background Music'}
              </span>
              <span className="block text-[10px] text-[#6B4252]">
                {settings.enabled
                  ? lang === 'hi'
                    ? 'अभी चालू (Enabled)'
                    : 'Currently enabled'
                  : lang === 'hi'
                    ? 'अभी बंद (Disabled)'
                    : 'Currently disabled'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.enabled}
              onChange={(e) => {
                const next = e.target.checked;
                setSettings((p) => ({ ...p, enabled: next }));
              }}
              className="h-4 w-4 accent-[#871647]"
            />
          </label>

          {/* Loop */}
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#E7BC8A] bg-[#FFF8F2] p-3">
            <div className="flex items-center gap-2">
              <Repeat className="h-4 w-4 text-[#871647]" aria-hidden="true" />
              <div>
                <span className="block text-xs font-bold text-[#2A0B18]">
                  {lang === 'hi' ? 'लगातार Loop चलाएं' : 'Continuous Loop'}
                </span>
                <span className="block text-[10px] text-[#6B4252]">
                  {settings.loop
                    ? lang === 'hi'
                      ? 'लूप चालू है'
                      : 'Playlist repeats'
                    : lang === 'hi'
                      ? 'एक बार चलेगा'
                      : 'Stops after last track'}
                </span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.loop}
              onChange={(e) => {
                const next = e.target.checked;
                setSettings((p) => ({ ...p, loop: next }));
              }}
              className="h-4 w-4 accent-[#871647]"
            />
          </label>

          {/* Default Volume */}
          <div className="rounded-xl border border-[#E7BC8A] bg-[#FFF8F2] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#2A0B18]">
                <Volume2 className="h-3.5 w-3.5 text-[#871647]" aria-hidden="true" />
                {lang === 'hi' ? 'डिफ़ॉल्ट वॉल्यूम' : 'Default Volume'}
              </span>
              <strong className="tabular-nums text-[#871647]">{settings.defaultVolume}%</strong>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={settings.defaultVolume}
              onChange={(e) =>
                setSettings((p) => ({ ...p, defaultVolume: Number(e.target.value) }))
              }
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#E7BC8A]/60 accent-[#871647]"
            />
          </div>
        </div>
      </section>

      {/* Upload / Add New MP3 Track */}
      <form
        onSubmit={handleAddTrack}
        className="rounded-2xl border border-[#DFAC67] bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#2A0B18]">
            <Plus className="h-4 w-4 text-[#871647]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'नया MP3 संगीत जोड़ें' : 'Add New Music Track (MP3)'}</span>
          </h3>

          <div className="inline-flex rounded-lg border border-[#E2B274] bg-[#FFF5ED] p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setSourceMode('upload')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                sourceMode === 'upload'
                  ? 'bg-[#871647] text-white'
                  : 'text-[#5B2E40] hover:text-[#2A0B18]'
              }`}
            >
              <Upload className="h-3 w-3" aria-hidden="true" />
              <span>{lang === 'hi' ? 'MP3 अपलोड' : 'Upload MP3'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('url')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                sourceMode === 'url'
                  ? 'bg-[#871647] text-white'
                  : 'text-[#5B2E40] hover:text-[#2A0B18]'
              }`}
            >
              <Link2 className="h-3 w-3" aria-hidden="true" />
              <span>{lang === 'hi' ? 'YouTube / लिंक' : 'YouTube / URL'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block text-[11px] font-bold text-[#4C2434]">
              {lang === 'hi' ? 'ट्रैक का नाम *' : 'Track Title *'}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Shehnai & Piano Romance"
              className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#4C2434]">
              {lang === 'hi' ? 'कलाकार / स्रोत' : 'Artist / Credit'}
            </label>
            <input
              type="text"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="JAL EVENTS / Royalty-Free"
              className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#4C2434]">
              {lang === 'hi' ? 'संगीत मूड' : 'Mood / Instruments'}
            </label>
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="Soft Piano, Flute & Tabla"
              className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            {sourceMode === 'upload' ? (
              <div>
                <label className="block text-[11px] font-bold text-[#4C2434]">
                  {lang === 'hi'
                    ? 'कॉपीराइट-फ्री MP3 फ़ाइल (अधिकतम 25 MB) *'
                    : 'Copyright-Free MP3 File (max 25 MB) *'}
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/mpeg,.mp3"
                  onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                  className="mt-1 block w-full rounded-lg border border-[#E2B274] bg-[#FFFBF7] px-2 py-1 text-xs file:mr-2.5 file:rounded file:border-0 file:bg-[#871647] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white"
                />
                {audioFile && (
                  <p className="mt-1 text-[10px] text-[#187250]">
                    {audioFile.name} ({(audioFile.size / (1024 * 1024)).toFixed(2)} MB
                    {detectedDuration > 0 ? ` · ${formatDuration(detectedDuration)}` : ''})
                  </p>
                )}
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-bold text-[#4C2434]">
                  {lang === 'hi'
                    ? 'YouTube लिंक या डायरेक्ट HTTPS MP3 लिंक *'
                    : 'YouTube Link or Direct HTTPS .mp3 URL *'}
                </label>
                <input
                  type="url"
                  value={audioUrl}
                  onChange={(e) => setAudioUrl(e.target.value)}
                  placeholder="https://youtu.be/... or https://example.com/song.mp3"
                  className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-end gap-2">
            <label className="flex items-center gap-2 text-[11px] font-semibold text-[#4C2434]">
              <input
                type="checkbox"
                checked={setFirst}
                onChange={(e) => setSetFirst(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#871647]"
              />
              <span>
                {lang === 'hi' ? 'इसे मुख्य (पहला) ट्रैक बनाएं' : 'Set as primary first track'}
              </span>
            </label>

            <button
              type="submit"
              disabled={addingTrack}
              className="rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
            >
              {addingTrack
                ? `${lang === 'hi' ? 'अपलोड हो रहा है' : 'Uploading'} ${uploadProgress}%`
                : lang === 'hi'
                  ? 'ट्रैक जोड़ें'
                  : 'Add Track'}
            </button>
          </div>
        </div>

        <p className="mt-2.5 text-[10px] text-[#6B4252]">
          {lang === 'hi'
            ? 'कृपया केवल लाइसेंस्ड या कॉपीराइट-फ्री विवाह इंस्ट्रूमेंटल MP3 फ़ाइलें ही अपलोड करें।'
            : 'Please upload only licensed or royalty-free wedding instrumental MP3 files.'}
        </p>
      </form>

      {/* Playlist Table */}
      <section className="rounded-2xl border border-[#DFAC67] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#2A0B18]">
            {lang === 'hi'
              ? `प्लेलिस्ट ट्रैक (${tracks.length})`
              : `Playlist Tracks (${tracks.length})`}
          </h3>
          <span className="text-[11px] font-semibold text-[#187250]">
            {tracks.filter((t) => t.enabled).length}{' '}
            {lang === 'hi' ? 'सक्रिय' : 'active'}
          </span>
        </div>

        {loading ? (
          <p className="py-6 text-center text-xs text-[#6B4252]">
            {lang === 'hi' ? 'ट्रैक लोड हो रहे हैं...' : 'Loading tracks...'}
          </p>
        ) : tracks.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#6B4252]">
            {lang === 'hi'
              ? 'अभी कोई ट्रैक नहीं है। ऊपर से MP3 ट्रैक जोड़ें।'
              : 'No tracks available yet. Upload an MP3 track above.'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {tracks.map((track, idx) => {
              const isPreviewing = previewTrackId === track.id;
              const isBusy = busyId === track.id;
              return (
                <div
                  key={track.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 transition ${
                    track.enabled
                      ? 'border-[#E7BC8A] bg-[#FFFBF7]'
                      : 'border-[#D9C7CE] bg-[#F8F3F5] opacity-75'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <button
                      type="button"
                      onClick={() => togglePreview(track)}
                      aria-label={isPreviewing ? `Pause ${track.title}` : `Preview ${track.title}`}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                        isPreviewing
                          ? 'border-[#871647] bg-[#871647] text-white'
                          : 'border-[#DFAC67] bg-[#FFF4EC] text-[#871647] hover:bg-[#FDE2EB]'
                      }`}
                    >
                      {isPreviewing ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-xs font-bold text-[#2A0B18]">{track.title}</p>
                        {idx === 0 && track.enabled && (
                          <span className="rounded bg-[#FFF0D6] px-1.5 py-0.5 text-[10px] font-bold text-[#8A5A10]">
                            {lang === 'hi' ? 'मुख्य ट्रैक' : 'Primary'}
                          </span>
                        )}
                        <span className="rounded bg-[#F6E6EC] px-1.5 py-0.5 text-[10px] font-semibold text-[#6B1037]">
                          {isYouTubeTrack(track)
                            ? 'YouTube'
                            : track.isDefault
                              ? 'Built-in MP3'
                              : track.isLocalUpload
                                ? 'Uploaded MP3'
                                : 'HTTPS MP3'}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[#6B4252]">
                        {track.mood} · {track.artist}
                        {track.durationSec > 0 ? ` · ${formatDuration(track.durationSec)}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {idx > 0 && (
                      <>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handlePatchTrack(
                              track.id,
                              { action: 'set_first' },
                              lang === 'hi'
                                ? `"${track.title}" अब मुख्य ट्रैक है।`
                                : `"${track.title}" moved to first position.`
                            )
                          }
                          title={lang === 'hi' ? 'पहला ट्रैक बनाएं' : 'Set as first track'}
                          className="inline-flex h-7 items-center gap-1 rounded border border-[#DFAC67] bg-white px-2 text-[10px] font-bold text-[#8A5A10] hover:bg-[#FFF5E0] disabled:opacity-40"
                        >
                          <Star className="h-3 w-3" aria-hidden="true" />
                          <span className="hidden sm:inline">
                            {lang === 'hi' ? 'मुख्य' : 'Primary'}
                          </span>
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handlePatchTrack(
                              track.id,
                              { action: 'move_up' },
                              lang === 'hi' ? 'क्रम अपडेट हुआ।' : 'Track order updated.'
                            )
                          }
                          aria-label="Move track up"
                          className="flex h-7 w-7 items-center justify-center rounded border border-[#DFAC67] bg-white text-[#5B2E40] hover:text-[#871647] disabled:opacity-40"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                    {idx < tracks.length - 1 && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          void handlePatchTrack(
                            track.id,
                            { action: 'move_down' },
                            lang === 'hi' ? 'क्रम अपडेट हुआ।' : 'Track order updated.'
                          )
                        }
                        aria-label="Move track down"
                        className="flex h-7 w-7 items-center justify-center rounded border border-[#DFAC67] bg-white text-[#5B2E40] hover:text-[#871647] disabled:opacity-40"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        void handlePatchTrack(
                          track.id,
                          { enabled: !track.enabled },
                          track.enabled
                            ? lang === 'hi'
                              ? 'ट्रैक बंद किया गया।'
                              : 'Track disabled.'
                            : lang === 'hi'
                              ? 'ट्रैक चालू किया गया।'
                              : 'Track enabled.'
                        )
                      }
                      className={`h-7 rounded border px-2 text-[10px] font-bold transition disabled:opacity-40 ${
                        track.enabled
                          ? 'border-[#187250]/40 bg-[#EDF8F3] text-[#187250]'
                          : 'border-[#B94A3E]/40 bg-[#FDF0EE] text-[#8B2E24]'
                      }`}
                    >
                      {track.enabled
                        ? lang === 'hi'
                          ? 'सक्रिय'
                          : 'Enabled'
                        : lang === 'hi'
                          ? 'बंद'
                          : 'Muted'}
                    </button>

                    {confirmDeleteId === track.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDeleteTrack(track)}
                          className="h-7 rounded border border-[#8B2E24] bg-[#8B2E24] px-2 text-[10px] font-bold text-white hover:brightness-110 disabled:opacity-40"
                        >
                          {lang === 'hi' ? 'हटाएं' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="h-7 rounded border border-[#DFAC67] bg-white px-2 text-[10px] font-bold text-[#5B2E40]"
                        >
                          {lang === 'hi' ? 'नहीं' : 'Cancel'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => setConfirmDeleteId(track.id)}
                        aria-label={`Delete ${track.title}`}
                        className="flex h-7 w-7 items-center justify-center rounded border border-[#B94A3E]/40 bg-[#FDF0EE] text-[#8B2E24] hover:bg-[#F9DADA] disabled:opacity-40"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
