import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Edit3,
  Film,
  ImagePlus,
  Link2,
  Lock,
  LogOut,
  Mail,
  Music2,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { Language } from '../data/decorData';
import type { MusicLibraryPayload } from '../types/music';
import {
  parseVideoUrl,
  type DesignRecord,
  type DesignStatus,
  type MediaCategory,
} from '../utils/videoUtils';
import { AdminBookingsPanel } from './AdminBookingsPanel';
import { AdminMusicPanel } from './AdminMusicPanel';

interface AdminDashboardModalProps {
  isOpen: boolean;
  lang: Language;
  suppressEscape?: boolean;
  onClose: () => void;
  onDesignsUpdated: (designs: DesignRecord[]) => void;
  onMusicUpdated?: (payload: MusicLibraryPayload) => void;
  onPreviewVideo: (record: DesignRecord) => void;
}

type AdminMode = 'loading' | 'env' | 'claimed' | 'unclaimed';

const CATEGORY_OPTIONS: { value: MediaCategory; en: string; hi: string }[] = [
  { value: 'stage', en: 'Wedding Stage', hi: 'वेडिंग स्टेज' },
  { value: 'mandap', en: 'Wedding Mandap', hi: 'वेडिंग मंडप' },
  { value: 'gate', en: 'Welcome Gate', hi: 'स्वागत गेट' },
  { value: 'car', en: 'Wedding Car', hi: 'वेडिंग कार' },
];

function uploadWithProgress(
  url: string,
  formData: FormData,
  token: string,
  onProgress: (percent: number) => void
): Promise<{ design: DesignRecord }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}') as {
          design?: DesignRecord;
          error?: string;
        };
        if (xhr.status >= 200 && xhr.status < 300 && data.design) {
          resolve({ design: data.design });
        } else {
          reject(new Error(data.error || `Upload failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Upload failed (${xhr.status})`));
      }
    };

    xhr.onerror = () => reject(new Error('Network error during upload.'));
    xhr.send(formData);
  });
}

export function AdminDashboardModal({
  isOpen,
  lang,
  suppressEscape = false,
  onClose,
  onDesignsUpdated,
  onMusicUpdated,
  onPreviewVideo,
}: AdminDashboardModalProps) {
  const [adminMode, setAdminMode] = useState<AdminMode>('loading');
  // Bearer token held strictly in React state memory (never stored in localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'media' | 'bookings' | 'music'>('media');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [designs, setDesigns] = useState<DesignRecord[]>([]);
  const [loadingDesigns, setLoadingDesigns] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | MediaCategory>('all');
  const [videoFilter, setVideoFilter] = useState<'all' | 'with_video' | 'no_video'>('all');

  const [banner, setBanner] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [uploadProgressMap, setUploadProgressMap] = useState<Record<string, number>>({});
  const [urlDraftMap, setUrlDraftMap] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{
    titleEn: string;
    titleHi: string;
    category: MediaCategory;
    dimensions: string;
    setupTime: string;
    price: string;
    descriptionEn: string;
    descriptionHi: string;
    status: DesignStatus;
  } | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<{
    titleEn: string;
    titleHi: string;
    category: MediaCategory;
    dimensions: string;
    setupTime: string;
    price: string;
    descriptionEn: string;
    descriptionHi: string;
    imageUrl: string;
    videoUrl: string;
    status: DesignStatus;
  }>({
    titleEn: '',
    titleHi: '',
    category: 'stage',
    dimensions: '18 ft × 10 ft',
    setupTime: '4 hrs',
    price: '15000',
    descriptionEn: '',
    descriptionHi: '',
    imageUrl: '',
    videoUrl: '',
    status: 'active',
  });
  const [newImageFile, setNewImageFile] = useState<File | null>(null);
  const [newVideoFile, setNewVideoFile] = useState<File | null>(null);
  const [addBusy, setAddBusy] = useState(false);
  const [addProgress, setAddProgress] = useState(0);

  const addFormImageRef = useRef<HTMLInputElement | null>(null);
  const addFormVideoRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((kind: 'success' | 'error', text: string) => {
    setBanner({ kind, text });
    window.setTimeout(() => {
      setBanner((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }, []);

  const fetchAdminStatus = useCallback(async (tokenToCheck: string) => {
    setAdminMode('loading');
    try {
      const res = await fetch('/api/admin/status', {
        headers: tokenToCheck ? { Authorization: `Bearer ${tokenToCheck}` } : undefined,
      });
      const data = (await res.json()) as { mode?: AdminMode; authenticated?: boolean };
      if (!data.authenticated && tokenToCheck) {
        setAdminToken('');
      }
      setAdminMode(data.mode || 'env');
    } catch {
      setAdminMode('env');
      setAuthError('Unable to reach server. Please try again.');
    }
  }, []);

  const fetchAllDesigns = useCallback(
    async (token: string) => {
      setLoadingDesigns(true);
      try {
        const res = await fetch('/api/designs', {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) throw new Error('Could not load designs.');
        const data = (await res.json()) as { designs?: DesignRecord[] };
        const list = Array.isArray(data.designs) ? data.designs : [];
        setDesigns(list);
        onDesignsUpdated(list);
      } catch (err) {
        showToast('error', err instanceof Error ? err.message : 'Failed to load designs.');
      } finally {
        setLoadingDesigns(false);
      }
    },
    [onDesignsUpdated, showToast]
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !suppressEscape) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, suppressEscape, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setAuthError('');
    setBanner(null);
    fetchAdminStatus(adminToken);
    if (adminToken) {
      fetchAllDesigns(adminToken);
    }
  }, [isOpen, adminToken, fetchAdminStatus, fetchAllDesigns]);

  const stats = useMemo(() => {
    let withVideo = 0;
    let active = 0;
    let draft = 0;
    for (const d of designs) {
      if (d.video_url && parseVideoUrl(d.video_url)) withVideo += 1;
      if (d.status === 'active') active += 1;
      else draft += 1;
    }
    return { total: designs.length, withVideo, active, draft };
  }, [designs]);

  const filteredDesigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return designs.filter((d) => {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      const hasVideo = Boolean(d.video_url && parseVideoUrl(d.video_url));
      if (videoFilter === 'with_video' && !hasVideo) return false;
      if (videoFilter === 'no_video' && hasVideo) return false;
      if (!q) return true;
      return (
        d.design_id.toLowerCase().includes(q) ||
        d.design_name.toLowerCase().includes(q) ||
        d.title.hi.toLowerCase().includes(q)
      );
    });
  }, [designs, searchQuery, categoryFilter, videoFilter]);

  if (!isOpen) return null;

  const replaceLocalDesign = (updated: DesignRecord) => {
    setDesigns((prev) => {
      const next = prev.map((d) => (d.design_id === updated.design_id ? updated : d));
      onDesignsUpdated(next);
      return next;
    });
  };

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.length < 8) {
      setAuthError(
        lang === 'hi'
          ? 'कृपया कम से कम 8 अक्षरों का पासवर्ड चुनें।'
          : 'Please choose a password with at least 8 characters.'
      );
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError(
        lang === 'hi' ? 'दोनों पासवर्ड एक समान नहीं हैं।' : 'Passwords do not match.'
      );
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; mode?: AdminMode; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not complete admin setup.');
        return;
      }
      setAdminToken(data.token);
      setAdminMode(data.mode || 'claimed');
      setPasswordInput('');
      setConfirmPasswordInput('');
      await fetchAllDesigns(data.token);
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!passwordInput.trim()) {
      setAuthError(
        lang === 'hi' ? 'कृपया एडमिन पासवर्ड दर्ज करें।' : 'Please enter the admin password.'
      );
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as {
        token?: string;
        error?: string;
        needsSetup?: boolean;
      };
      if (!res.ok || !data.token) {
        if (data.needsSetup) setAdminMode('unclaimed');
        setAuthError(data.error || 'Invalid password.');
        return;
      }
      setAdminToken(data.token);
      setPasswordInput('');
      await fetchAllDesigns(data.token);
    } catch {
      setAuthError('Network error during sign in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (adminToken) {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      }
    } catch {
      // Ignore logout network errors
    }
    setAdminToken('');
    setPasswordInput('');
    setEditingId(null);
    setEditDraft(null);
    setShowAddForm(false);
    setBanner(null);
  };

  const handleUploadImage = async (designId: string, file: File) => {
    if (!adminToken) return;
    setBusyId(designId);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const { design } = await uploadWithProgress(
        `/api/admin/designs/${encodeURIComponent(designId)}/image`,
        fd,
        adminToken,
        () => {}
      );
      replaceLocalDesign(design);
      showToast(
        'success',
        lang === 'hi'
          ? `${design.design_id} की इमेज सफलतापूर्वक अपडेट हो गई।`
          : `Image updated for ${design.design_id}.`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleUploadVideo = async (designId: string, file: File) => {
    if (!adminToken) return;
    setBusyId(designId);
    setUploadProgressMap((prev) => ({ ...prev, [designId]: 1 }));
    try {
      const fd = new FormData();
      fd.append('video', file);
      const { design } = await uploadWithProgress(
        `/api/admin/designs/${encodeURIComponent(designId)}/video`,
        fd,
        adminToken,
        (pct) => setUploadProgressMap((prev) => ({ ...prev, [designId]: pct }))
      );
      replaceLocalDesign(design);
      showToast(
        'success',
        lang === 'hi'
          ? `${design.design_id} के साथ वीडियो जुड़ गया।`
          : `Video attached to ${design.design_id}.`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Video upload failed.');
    } finally {
      setBusyId(null);
      setUploadProgressMap((prev) => {
        const copy = { ...prev };
        delete copy[designId];
        return copy;
      });
    }
  };

  const handleAttachVideoUrl = async (designId: string) => {
    if (!adminToken) return;
    const rawUrl = (urlDraftMap[designId] || '').trim();
    if (!rawUrl) {
      showToast(
        'error',
        lang === 'hi'
          ? 'कृपया YouTube, Vimeo या सीधा MP4/WebM लिंक दर्ज करें।'
          : 'Please enter a YouTube, Vimeo, or direct MP4/WebM video URL.'
      );
      return;
    }
    if (!parseVideoUrl(rawUrl)) {
      showToast(
        'error',
        lang === 'hi'
          ? 'अमान्य वीडियो लिंक। केवल YouTube, Vimeo या https:// MP4/WebM लिंक ही मान्य हैं।'
          : 'Invalid video URL. Only YouTube, Vimeo, or direct https:// MP4/WebM links are allowed.'
      );
      return;
    }

    setBusyId(designId);
    try {
      const res = await fetch(`/api/admin/designs/${encodeURIComponent(designId)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ video_url: rawUrl }),
      });
      const data = (await res.json()) as { design?: DesignRecord; error?: string };
      if (!res.ok || !data.design) {
        throw new Error(data.error || 'Could not attach video URL.');
      }
      replaceLocalDesign(data.design);
      setUrlDraftMap((prev) => ({ ...prev, [designId]: '' }));
      showToast(
        'success',
        lang === 'hi' ? 'वीडियो लिंक सफलतापूर्वक सेव हो गया।' : 'Video URL attached successfully.'
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save video URL.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteVideo = async (designId: string) => {
    if (!adminToken) return;
    setBusyId(designId);
    try {
      const res = await fetch(`/api/admin/designs/${encodeURIComponent(designId)}/video`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = (await res.json()) as { design?: DesignRecord; error?: string };
      if (!res.ok || !data.design) {
        throw new Error(data.error || 'Could not remove video.');
      }
      replaceLocalDesign(data.design);
      showToast(
        'success',
        lang === 'hi' ? 'डिज़ाइन से वीडियो हटा दिया गया।' : `Video removed from ${designId}.`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to delete video.');
    } finally {
      setBusyId(null);
    }
  };

  const openEditor = (d: DesignRecord) => {
    setEditingId(d.design_id);
    setEditDraft({
      titleEn: d.title.en,
      titleHi: d.title.hi,
      category: d.category,
      dimensions: d.dimensions,
      setupTime: d.setupTime,
      price: String(d.price),
      descriptionEn: d.description_i18n.en,
      descriptionHi: d.description_i18n.hi,
      status: d.status,
    });
  };

  const handleSaveEdit = async (designId: string) => {
    if (!adminToken || !editDraft) return;
    setBusyId(designId);
    try {
      const res = await fetch(`/api/admin/designs/${encodeURIComponent(designId)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          design_name: editDraft.titleEn,
          titleEn: editDraft.titleEn,
          titleHi: editDraft.titleHi,
          category: editDraft.category,
          dimensions: editDraft.dimensions,
          setupTime: editDraft.setupTime,
          price: editDraft.price,
          description: editDraft.descriptionEn,
          descriptionEn: editDraft.descriptionEn,
          descriptionHi: editDraft.descriptionHi,
          status: editDraft.status,
        }),
      });
      const data = (await res.json()) as { design?: DesignRecord; error?: string };
      if (!res.ok || !data.design) {
        throw new Error(data.error || 'Could not update design.');
      }
      replaceLocalDesign(data.design);
      setEditingId(null);
      setEditDraft(null);
      showToast(
        'success',
        lang === 'hi' ? 'डिज़ाइन विवरण व कीमत अपडेट हो गई।' : 'Design details and price updated.'
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateDesign = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    if (addForm.titleEn.trim().length < 2) {
      showToast('error', lang === 'hi' ? 'डिज़ाइन का नाम आवश्यक है।' : 'Design name is required.');
      return;
    }
    if (!newImageFile && !addForm.imageUrl.trim()) {
      showToast(
        'error',
        lang === 'hi'
          ? 'कृपया इमेज अपलोड करें या इमेज URL दें।'
          : 'Please upload an image or provide an image URL.'
      );
      return;
    }
    if (addForm.videoUrl.trim() && !parseVideoUrl(addForm.videoUrl.trim())) {
      showToast(
        'error',
        lang === 'hi'
          ? 'अमान्य वीडियो URL। केवल YouTube, Vimeo या सीधा MP4/WebM लिंक दें।'
          : 'Invalid video URL. Use YouTube, Vimeo, or direct https:// MP4/WebM.'
      );
      return;
    }

    setAddBusy(true);
    setAddProgress(1);
    try {
      const fd = new FormData();
      fd.append('design_name', addForm.titleEn.trim());
      fd.append('titleHi', addForm.titleHi.trim() || addForm.titleEn.trim());
      fd.append('category', addForm.category);
      fd.append('dimensions', addForm.dimensions.trim());
      fd.append('setupTime', addForm.setupTime.trim());
      fd.append('price', addForm.price.trim());
      fd.append('description', addForm.descriptionEn.trim());
      fd.append('descriptionHi', addForm.descriptionHi.trim() || addForm.descriptionEn.trim());
      fd.append('status', addForm.status);
      if (newImageFile) fd.append('image', newImageFile);
      else fd.append('image_url', addForm.imageUrl.trim());
      if (newVideoFile) fd.append('video', newVideoFile);
      else if (addForm.videoUrl.trim()) fd.append('video_url', addForm.videoUrl.trim());

      const { design } = await uploadWithProgress(
        '/api/admin/designs',
        fd,
        adminToken,
        (pct) => setAddProgress(pct)
      );

      setDesigns((prev) => {
        const next = [design, ...prev];
        onDesignsUpdated(next);
        return next;
      });
      setAddForm({
        titleEn: '',
        titleHi: '',
        category: 'stage',
        dimensions: '18 ft × 10 ft',
        setupTime: '4 hrs',
        price: '15000',
        descriptionEn: '',
        descriptionHi: '',
        imageUrl: '',
        videoUrl: '',
        status: 'active',
      });
      setNewImageFile(null);
      setNewVideoFile(null);
      if (addFormImageRef.current) addFormImageRef.current.value = '';
      if (addFormVideoRef.current) addFormVideoRef.current.value = '';
      setShowAddForm(false);
      showToast(
        'success',
        lang === 'hi'
          ? `नया डिज़ाइन (${design.design_id}) जुड़ गया।`
          : `New design (${design.design_id}) added to gallery.`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to create design.');
    } finally {
      setAddBusy(false);
      setAddProgress(0);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#230512]/85 p-2 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFDFB] via-[#FFF6F0] to-[#FDE7DC] text-[#2A0B18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DFAC67] bg-gradient-to-r from-[#2B0818] via-[#4A102B] to-[#2B0818] px-4 py-3.5 text-white sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFE08A]/50 bg-[#871647] text-[#FFE08A]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="admin-modal-title"
                className="truncate font-display text-xl font-semibold text-white sm:text-2xl"
              >
                {lang === 'hi'
                  ? 'JAL EVENTS — एडमिन वीडियो व डिज़ाइन डैशबोर्ड'
                  : 'JAL EVENTS — Admin Media & Video Dashboard'}
              </h2>
              <p className="truncate text-[11px] text-[#F4D0DC]">
                {lang === 'hi'
                  ? 'प्रत्येक डिज़ाइन इमेज के लिए वीडियो अपलोड, लिंक, कीमत और विवरण प्रबंधन'
                  : 'Upload videos, attach YouTube/Vimeo links, replace images, and edit prices'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {adminToken && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFE08A]/45 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#FFE08A] transition-colors hover:bg-[#871647]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{lang === 'hi' ? 'लॉग आउट' : 'Logout'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'hi' ? 'डैशबोर्ड बंद करें' : 'Close admin dashboard'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFE08A]/45 bg-white/10 text-white transition-colors hover:bg-[#871647]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Auth gate OR dashboard content */}
        {!adminToken ? (
          <div className="flex flex-1 items-center justify-center overflow-y-auto p-6">
            <div className="w-full max-w-md rounded-2xl border border-[#DFAC67] bg-white p-6 shadow-lg shadow-[#871647]/15 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#871647]">
                <Lock className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[#2A0B18]">
                  {adminMode === 'unclaimed'
                    ? lang === 'hi'
                      ? 'पहली बार एडमिन पासवर्ड सेट करें'
                      : 'First-Time Admin Setup'
                    : lang === 'hi'
                    ? 'एडमिन लॉगिन'
                    : 'Admin Sign In'}
                </h3>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#5B2E40]">
                {adminMode === 'loading'
                  ? lang === 'hi'
                    ? 'स्थिति जाँची जा रही है...'
                    : 'Checking admin security status...'
                  : adminMode === 'unclaimed'
                  ? lang === 'hi'
                    ? 'यह डैशबोर्ड अभी अनक्लेम्ड है। वीडियो व डिज़ाइन सुरक्षित रखने के लिए कम से कम 8 अक्षरों का अपना एडमिन पासवर्ड सेट करें (या Settings > Secrets में ADMIN_PASSCODE सेट करें)।'
                    : 'No admin password is set yet. Claim this dashboard by creating a password (min 8 characters), or set ADMIN_PASSCODE in Settings > Secrets.'
                  : adminMode === 'env'
                  ? lang === 'hi'
                    ? 'वीडियो अपलोड और डिज़ाइन प्रबंधन के लिए ADMIN_PASSCODE दर्ज करें।'
                    : 'Enter your configured admin passcode to manage videos, images, and pricing.'
                  : lang === 'hi'
                  ? 'जारी रखने के लिए अपना सेव किया हुआ एडमिन पासवर्ड दर्ज करें।'
                  : 'Enter your admin password to manage videos, images, and pricing.'}
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-lg border border-[#B94A3E]/40 bg-[#FDF0EE] px-3 py-2 text-xs font-semibold text-[#8B2E24]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              {adminMode === 'unclaimed' ? (
                <form onSubmit={handleSetupSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="admin-new-pass" className="block text-xs font-bold text-[#4C2434]">
                      {lang === 'hi' ? 'नया एडमिन पासवर्ड *' : 'Create Admin Password *'}
                    </label>
                    <input
                      id="admin-new-pass"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="mt-1 w-full rounded-lg border border-[#E2B274] bg-white px-3.5 py-2.5 text-sm text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-confirm-pass"
                      className="block text-xs font-bold text-[#4C2434]"
                    >
                      {lang === 'hi' ? 'पासवर्ड दोहराएं *' : 'Confirm Password *'}
                    </label>
                    <input
                      id="admin-confirm-pass"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={confirmPasswordInput}
                      onChange={(e) => setConfirmPasswordInput(e.target.value)}
                      placeholder="Re-enter password"
                      className="mt-1 w-full rounded-lg border border-[#E2B274] bg-white px-3.5 py-2.5 text-sm text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {authBusy
                      ? lang === 'hi'
                        ? 'सेट हो रहा है...'
                        : 'Setting up...'
                      : lang === 'hi'
                      ? 'पासवर्ड सेट करें और खोलें'
                      : 'Claim & Open Dashboard'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="admin-pass" className="block text-xs font-bold text-[#4C2434]">
                      {lang === 'hi' ? 'एडमिन पासवर्ड *' : 'Admin Password *'}
                    </label>
                    <input
                      id="admin-pass"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder={lang === 'hi' ? 'पासवर्ड दर्ज करें' : 'Enter password'}
                      className="mt-1 w-full rounded-lg border border-[#E2B274] bg-white px-3.5 py-2.5 text-sm text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authBusy || adminMode === 'loading'}
                    className="w-full rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {authBusy
                      ? lang === 'hi'
                        ? 'जाँचा जा रहा है...'
                        : 'Signing in...'
                      : lang === 'hi'
                      ? 'लॉगिन करें'
                      : 'Sign In'}
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* Admin Section Tab Switcher */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#DFAC67] bg-[#FDECE2] px-4 py-2 sm:px-6">
              <button
                type="button"
                onClick={() => setActiveTab('media')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeTab === 'media'
                    ? 'bg-gradient-to-r from-[#871647] to-[#A81D59] text-white shadow-sm'
                    : 'text-[#5B2E40] hover:bg-white/70 hover:text-[#2A0B18]'
                }`}
              >
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'मीडिया व वीडियो गैलरी' : 'Media & Videos'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeTab === 'bookings'
                    ? 'bg-gradient-to-r from-[#871647] to-[#A81D59] text-white shadow-sm'
                    : 'text-[#5B2E40] hover:bg-white/70 hover:text-[#2A0B18]'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'बुकिंग व Gmail लॉग' : 'Bookings & Emails'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('music')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeTab === 'music'
                    ? 'bg-gradient-to-r from-[#871647] to-[#A81D59] text-white shadow-sm'
                    : 'text-[#5B2E40] hover:bg-white/70 hover:text-[#2A0B18]'
                }`}
              >
                <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'बैकग्राउंड म्यूज़िक' : 'Background Music'}</span>
              </button>
            </div>

            {activeTab === 'bookings' ? (
              <AdminBookingsPanel
                token={adminToken}
                lang={lang}
                onUnauthorized={() => setAdminToken('')}
              />
            ) : activeTab === 'music' ? (
              <AdminMusicPanel
                token={adminToken}
                lang={lang}
                onUnauthorized={() => setAdminToken('')}
                onMusicUpdated={(payload) => onMusicUpdated?.(payload)}
              />
            ) : (
            <>
            {/* Summary strip + controls */}
            <div className="space-y-3 border-b border-[#DFAC67] bg-[#FFF5ED] px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div>
                    <span className="text-[#6B4252]">{lang === 'hi' ? 'कुल डिज़ाइन:' : 'Total:'}</span>{' '}
                    <strong className="font-bold text-[#2A0B18] tabular-nums">{stats.total}</strong>
                  </div>
                  <div>
                    <span className="text-[#6B4252]">
                      {lang === 'hi' ? 'वीडियो जुड़े:' : 'Videos Attached:'}
                    </span>{' '}
                    <strong className="font-bold text-[#187250] tabular-nums">
                      {stats.withVideo}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#6B4252]">{lang === 'hi' ? 'सक्रिय:' : 'Active:'}</span>{' '}
                    <strong className="font-bold text-[#871647] tabular-nums">{stats.active}</strong>
                  </div>
                  {stats.draft > 0 && (
                    <div>
                      <span className="text-[#6B4252]">{lang === 'hi' ? 'ड्राफ्ट:' : 'Draft:'}</span>{' '}
                      <strong className="font-bold text-[#8B5A2B] tabular-nums">
                        {stats.draft}
                      </strong>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddForm((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'नया डिज़ाइन जोड़ें' : 'Add New Design'}</span>
                </button>
              </div>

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

              {/* Search & filters */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#871647]/70"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'Design ID या नाम से खोजें...'
                        : 'Search by design_id or name...'
                    }
                    className="w-full rounded-lg border border-[#E2B274] bg-white py-1.5 pl-9 pr-3 text-xs text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as 'all' | MediaCategory)}
                    className="rounded-lg border border-[#E2B274] bg-white px-2.5 py-1.5 text-xs font-medium text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                  >
                    <option value="all">{lang === 'hi' ? 'सभी श्रेणियां' : 'All Categories'}</option>
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c[lang]}
                      </option>
                    ))}
                  </select>

                  <select
                    value={videoFilter}
                    onChange={(e) =>
                      setVideoFilter(e.target.value as 'all' | 'with_video' | 'no_video')
                    }
                    className="rounded-lg border border-[#E2B274] bg-white px-2.5 py-1.5 text-xs font-medium text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                  >
                    <option value="all">{lang === 'hi' ? 'सभी वीडियो स्थिति' : 'All Status'}</option>
                    <option value="with_video">
                      {lang === 'hi' ? 'वीडियो जुड़े हैं' : 'With Video'}
                    </option>
                    <option value="no_video">
                      {lang === 'hi' ? 'बिना वीडियो' : 'No Video'}
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
              {/* Collapsible Add New Design Form */}
              {showAddForm && (
                <form
                  onSubmit={handleCreateDesign}
                  className="mb-6 rounded-2xl border border-[#A81D59]/50 bg-white p-4 shadow-md sm:p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-[#2A0B18]">
                      {lang === 'hi' ? 'नया डिज़ाइन जोड़ें' : 'Add New Decoration Design'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="text-xs font-semibold text-[#6B4252] hover:text-[#2A0B18]"
                    >
                      {lang === 'hi' ? 'बंद करें' : 'Cancel'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Design Name (EN) *
                      </label>
                      <input
                        type="text"
                        required
                        value={addForm.titleEn}
                        onChange={(e) => setAddForm((p) => ({ ...p, titleEn: e.target.value }))}
                        placeholder="e.g. Royal Lotus Stage"
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Design Name (Hindi)
                      </label>
                      <input
                        type="text"
                        value={addForm.titleHi}
                        onChange={(e) => setAddForm((p) => ({ ...p, titleHi: e.target.value }))}
                        placeholder="उदा. रॉयल लोटस स्टेज"
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">Category</label>
                      <select
                        value={addForm.category}
                        onChange={(e) =>
                          setAddForm((p) => ({
                            ...p,
                            category: e.target.value as MediaCategory,
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Dimensions
                      </label>
                      <input
                        type="text"
                        value={addForm.dimensions}
                        onChange={(e) => setAddForm((p) => ({ ...p, dimensions: e.target.value }))}
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Price (INR)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={addForm.price}
                        onChange={(e) => setAddForm((p) => ({ ...p, price: e.target.value }))}
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Setup Time
                      </label>
                      <input
                        type="text"
                        value={addForm.setupTime}
                        onChange={(e) => setAddForm((p) => ({ ...p, setupTime: e.target.value }))}
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Description (EN)
                      </label>
                      <input
                        type="text"
                        value={addForm.descriptionEn}
                        onChange={(e) =>
                          setAddForm((p) => ({ ...p, descriptionEn: e.target.value }))
                        }
                        placeholder="Short decoration description..."
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Upload Image (JPG/PNG/WebP, max 12 MB) *
                      </label>
                      <input
                        ref={addFormImageRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setNewImageFile(e.target.files?.[0] || null)}
                        className="mt-1 block w-full text-xs text-[#5B2E40] file:mr-2 file:rounded file:border-0 file:bg-[#FDE2EB] file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-[#871647]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Or Image URL (https://)
                      </label>
                      <input
                        type="url"
                        value={addForm.imageUrl}
                        onChange={(e) => setAddForm((p) => ({ ...p, imageUrl: e.target.value }))}
                        placeholder="https://..."
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Optional Video File (MP4/WebM/MOV, max 100 MB)
                      </label>
                      <input
                        ref={addFormVideoRef}
                        type="file"
                        accept="video/mp4,video/webm,video/quicktime,video/x-m4v"
                        onChange={(e) => setNewVideoFile(e.target.files?.[0] || null)}
                        className="mt-1 block w-full text-xs text-[#5B2E40] file:mr-2 file:rounded file:border-0 file:bg-[#E7F4EE] file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-[#187250]"
                      />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-[11px] font-bold text-[#4C2434]">
                        Or Video URL (YouTube / Vimeo / direct MP4)
                      </label>
                      <input
                        type="url"
                        value={addForm.videoUrl}
                        onChange={(e) => setAddForm((p) => ({ ...p, videoUrl: e.target.value }))}
                        placeholder="https://youtube.com/watch?v=..."
                        className="mt-1 w-full rounded-lg border border-[#E2B274] px-2.5 py-1.5 text-xs focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                    {addBusy && addProgress > 0 && (
                      <span className="text-xs font-semibold text-[#871647] tabular-nums">
                        Uploading... {addProgress}%
                      </span>
                    )}
                    <button
                      type="submit"
                      disabled={addBusy}
                      className="rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110 disabled:opacity-60"
                    >
                      {addBusy
                        ? lang === 'hi'
                          ? 'अपलोड हो रहा है...'
                          : 'Saving...'
                        : lang === 'hi'
                        ? 'डिज़ाइन सेव करें'
                        : 'Save Design'}
                    </button>
                  </div>
                </form>
              )}

              {loadingDesigns ? (
                <div className="flex items-center justify-center py-16 text-sm font-medium text-[#6B4252]">
                  {lang === 'hi' ? 'डिज़ाइन सूची लोड हो रही है...' : 'Loading designs...'}
                </div>
              ) : filteredDesigns.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#DFAC67] bg-white/70 py-14 text-center text-sm text-[#6B4252]">
                  {lang === 'hi'
                    ? 'इस फ़िल्टर में कोई डिज़ाइन नहीं मिला।'
                    : 'No designs match your current search/filter.'}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDesigns.map((d) => {
                    const hasVideo = Boolean(d.video_url && parseVideoUrl(d.video_url));
                    const isBusy = busyId === d.design_id;
                    const progress = uploadProgressMap[d.design_id];
                    const isEditing = editingId === d.design_id && editDraft;

                    return (
                      <article
                        key={d.design_id}
                        className="rounded-xl border border-[#DFAC67] bg-white p-3.5 shadow-sm transition-colors hover:border-[#A81D59]/70 sm:p-4"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row">
                          {/* Thumbnail */}
                          <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-lg border border-[#E6B97D] bg-[#240614] lg:h-28 lg:w-44">
                            <img
                              src={d.image_url}
                              alt={d.title[lang]}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                            {hasVideo && (
                              <button
                                type="button"
                                onClick={() => onPreviewVideo(d)}
                                title={lang === 'hi' ? 'वीडियो चलाकर देखें' : 'Preview attached video'}
                                className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/45"
                              >
                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFE08A] bg-[#871647]/90 text-white shadow">
                                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                                </span>
                              </button>
                            )}
                          </div>

                          {/* Details & Actions */}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                  <span className="font-mono font-bold text-[#6B4252]">
                                    {d.design_id}
                                  </span>
                                  <span aria-hidden="true" className="text-[#2A0B18]/25">
                                    ·
                                  </span>
                                  <span className="font-semibold text-[#871647] uppercase">
                                    {d.category}
                                  </span>
                                  <span aria-hidden="true" className="text-[#2A0B18]/25">
                                    ·
                                  </span>
                                  <span
                                    className={`font-semibold ${
                                      d.status === 'active' ? 'text-[#187250]' : 'text-[#8B5A2B]'
                                    }`}
                                  >
                                    {d.status === 'active' ? 'Active' : 'Draft'}
                                  </span>
                                  <span aria-hidden="true" className="text-[#2A0B18]/25">
                                    ·
                                  </span>
                                  <span
                                    className={`inline-flex items-center gap-1 font-bold ${
                                      hasVideo ? 'text-[#187250]' : 'text-[#8C5B6C]'
                                    }`}
                                  >
                                    <Film className="h-3 w-3" aria-hidden="true" />
                                    {hasVideo
                                      ? lang === 'hi'
                                        ? 'वीडियो जुड़ा है'
                                        : 'Video Attached'
                                      : lang === 'hi'
                                      ? 'वीडियो नहीं है'
                                      : 'No Video'}
                                  </span>
                                </div>
                                <h4 className="mt-0.5 truncate font-display text-lg font-semibold text-[#2A0B18]">
                                  {d.title[lang]}
                                </h4>
                                <div className="text-xs text-[#5B2E40] tabular-nums">
                                  {d.dimensions} · <strong className="text-[#871647]">{d.price_label}</strong> · {d.setupTime}
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                {hasVideo && (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => onPreviewVideo(d)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#187250]/45 bg-[#EDF8F3] px-2.5 py-1.5 text-[11px] font-bold text-[#187250] transition-colors hover:bg-[#187250] hover:text-white"
                                  >
                                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                                    <span>{lang === 'hi' ? 'देखें' : 'Preview'}</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => (isEditing ? setEditingId(null) : openEditor(d))}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-[#FFF5ED] px-2.5 py-1.5 text-[11px] font-bold text-[#871647] transition-colors hover:border-[#871647]"
                                >
                                  <Edit3 className="h-3 w-3" aria-hidden="true" />
                                  <span>{lang === 'hi' ? 'विवरण / कीमत' : 'Edit Details'}</span>
                                </button>
                                <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#DFAC67] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#4C2434] transition-colors hover:border-[#871647] hover:text-[#871647]">
                                  <ImagePlus className="h-3 w-3" aria-hidden="true" />
                                  <span>{lang === 'hi' ? 'इमेज बदलें' : 'Replace Image'}</span>
                                  <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    disabled={isBusy}
                                    className="sr-only"
                                    onChange={(e) => {
                                      const f = e.target.files?.[0];
                                      if (f) handleUploadImage(d.design_id, f);
                                      e.currentTarget.value = '';
                                    }}
                                  />
                                </label>
                              </div>
                            </div>

                            {/* Video upload / URL controls */}
                            <div className="mt-3 flex flex-col gap-2 border-t border-[#F0D5B8] pt-3 sm:flex-row sm:items-center">
                              <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#871647] to-[#A81D59] px-3 py-1.5 text-[11px] font-bold text-white shadow-xs transition-all hover:brightness-110 shrink-0">
                                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {progress !== undefined
                                    ? `${progress}%`
                                    : hasVideo
                                    ? lang === 'hi'
                                      ? 'वीडियो बदलें'
                                      : 'Replace Video'
                                    : lang === 'hi'
                                    ? 'वीडियो अपलोड करें'
                                    : 'Upload Video'}
                                </span>
                                <input
                                  type="file"
                                  accept="video/mp4,video/webm,video/quicktime,video/x-m4v"
                                  disabled={isBusy}
                                  className="sr-only"
                                  onChange={(e) => {
                                    const f = e.target.files?.[0];
                                    if (f) handleUploadVideo(d.design_id, f);
                                    e.currentTarget.value = '';
                                  }}
                                />
                              </label>

                              <div className="flex flex-1 items-center gap-1.5">
                                <div className="relative flex-1">
                                  <Link2
                                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#871647]/65"
                                    aria-hidden="true"
                                  />
                                  <input
                                    type="url"
                                    disabled={isBusy}
                                    value={urlDraftMap[d.design_id] ?? ''}
                                    onChange={(e) =>
                                      setUrlDraftMap((prev) => ({
                                        ...prev,
                                        [d.design_id]: e.target.value,
                                      }))
                                    }
                                    placeholder={
                                      lang === 'hi'
                                        ? 'YouTube / Vimeo / MP4 लिंक पेस्ट करें...'
                                        : 'Paste YouTube / Vimeo / direct MP4 URL...'
                                    }
                                    className="w-full rounded-lg border border-[#E2B274] bg-[#FFFDFB] py-1.5 pl-8 pr-2.5 text-[11px] text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                                  />
                                </div>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => handleAttachVideoUrl(d.design_id)}
                                  className="rounded-lg border border-[#DFAC67] bg-[#FFF5ED] px-2.5 py-1.5 text-[11px] font-bold text-[#871647] transition-colors hover:border-[#871647] shrink-0"
                                >
                                  {lang === 'hi' ? 'लिंक जोड़ें' : 'Save URL'}
                                </button>
                              </div>

                              {hasVideo && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => handleDeleteVideo(d.design_id)}
                                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#B94A3E]/40 bg-[#FDF0EE] px-2.5 py-1.5 text-[11px] font-bold text-[#8B2E24] transition-colors hover:bg-[#B94A3E] hover:text-white shrink-0"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{lang === 'hi' ? 'वीडियो हटाएं' : 'Delete Video'}</span>
                                </button>
                              )}
                            </div>

                            {hasVideo && (
                              <div className="mt-1.5 truncate font-mono text-[10px] text-[#6B4252]">
                                {(() => {
                                  const srcInfo = parseVideoUrl(d.video_url);
                                  const kindTag = srcInfo?.isLocalUpload
                                    ? 'Uploaded File'
                                    : srcInfo?.kind === 'youtube'
                                    ? 'YouTube'
                                    : srcInfo?.kind === 'vimeo'
                                    ? 'Vimeo'
                                    : 'Direct Link';
                                  return `${kindTag}: ${d.video_url}`;
                                })()}
                              </div>
                            )}

                            {/* Inline editor panel */}
                            {isEditing && editDraft && (
                              <div className="mt-3 grid grid-cols-1 gap-2.5 rounded-lg border border-[#A81D59]/35 bg-[#FFF6F0] p-3 sm:grid-cols-2 lg:grid-cols-3">
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Name (EN)
                                  </label>
                                  <input
                                    type="text"
                                    value={editDraft.titleEn}
                                    onChange={(e) =>
                                      setEditDraft((p) => (p ? { ...p, titleEn: e.target.value } : p))
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Name (HI)
                                  </label>
                                  <input
                                    type="text"
                                    value={editDraft.titleHi}
                                    onChange={(e) =>
                                      setEditDraft((p) => (p ? { ...p, titleHi: e.target.value } : p))
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Price (INR)
                                  </label>
                                  <input
                                    type="number"
                                    min={0}
                                    value={editDraft.price}
                                    onChange={(e) =>
                                      setEditDraft((p) => (p ? { ...p, price: e.target.value } : p))
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs tabular-nums"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Category
                                  </label>
                                  <select
                                    value={editDraft.category}
                                    onChange={(e) =>
                                      setEditDraft((p) =>
                                        p ? { ...p, category: e.target.value as MediaCategory } : p
                                      )
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  >
                                    {CATEGORY_OPTIONS.map((c) => (
                                      <option key={c.value} value={c.value}>
                                        {c[lang]}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Dimensions
                                  </label>
                                  <input
                                    type="text"
                                    value={editDraft.dimensions}
                                    onChange={(e) =>
                                      setEditDraft((p) =>
                                        p ? { ...p, dimensions: e.target.value } : p
                                      )
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Setup Time
                                  </label>
                                  <input
                                    type="text"
                                    value={editDraft.setupTime}
                                    onChange={(e) =>
                                      setEditDraft((p) =>
                                        p ? { ...p, setupTime: e.target.value } : p
                                      )
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Status
                                  </label>
                                  <select
                                    value={editDraft.status}
                                    onChange={(e) =>
                                      setEditDraft((p) =>
                                        p ? { ...p, status: e.target.value as DesignStatus } : p
                                      )
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  >
                                    <option value="active">Active (Visible)</option>
                                    <option value="draft">Draft (Hidden)</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Description (EN)
                                  </label>
                                  <input
                                    type="text"
                                    value={editDraft.descriptionEn}
                                    onChange={(e) =>
                                      setEditDraft((p) =>
                                        p ? { ...p, descriptionEn: e.target.value } : p
                                      )
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-[#4C2434]">
                                    Description (HI)
                                  </label>
                                  <input
                                    type="text"
                                    value={editDraft.descriptionHi}
                                    onChange={(e) =>
                                      setEditDraft((p) =>
                                        p ? { ...p, descriptionHi: e.target.value } : p
                                      )
                                    }
                                    className="mt-0.5 w-full rounded border border-[#E2B274] bg-white px-2 py-1 text-xs"
                                  />
                                </div>
                                <div className="flex items-center justify-end gap-2 sm:col-span-2 lg:col-span-3">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingId(null);
                                      setEditDraft(null);
                                    }}
                                    className="rounded border border-[#DFAC67] bg-white px-3 py-1 text-xs font-semibold text-[#5B2E40]"
                                  >
                                    {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => handleSaveEdit(d.design_id)}
                                    className="rounded bg-[#871647] px-3.5 py-1 text-xs font-bold text-white hover:brightness-110 disabled:opacity-60"
                                  >
                                    {lang === 'hi' ? 'सेव करें' : 'Save Changes'}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
            </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
