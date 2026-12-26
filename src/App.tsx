import { useState, useEffect, useRef, useMemo, useCallback, FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Expand,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import {
  CAR_SUB_CATEGORIES,
  CATEGORY_PILLARS,
  DECOR_ITEMS,
  CarSubCategoryId,
  DecorCategory,
  DecorItem,
  Language,
  getCarSubCategory,
} from './data/decorData';
import { DecorImage } from './components/DecorImage';
import { LightboxModal } from './components/LightboxModal';
import { VideoPlayerModal, type CatalogDesign } from './components/VideoPlayerModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import {
  BookingPrefillData,
  JalVoiceAssistant,
  ReadSectionPreset,
  VoiceReadRequest,
} from './components/JalVoiceAssistant';
import {
  parseNumericPrice,
  parseVideoUrl,
  type DesignRecord,
} from './utils/videoUtils';
import type { BookingApiResponse, EmailDeliveryStatus } from './types/booking';
import type { MusicLibraryPayload, MusicSettings, MusicTrack } from './types/music';

const DEFAULT_MUSIC_SETTINGS: MusicSettings = {
  enabled: true,
  defaultVolume: 20,
  loop: true,
  updatedAt: '',
};

function mapRecordToCatalogDesign(record: DesignRecord): CatalogDesign {
  return {
    id: record.design_id,
    category: record.category,
    title: record.title,
    subtitle: record.subtitle,
    styleLabel: record.styleLabel,
    dimensions: record.dimensions,
    startingPrice: record.price_label,
    setupTime: record.setupTime,
    image: record.image_url,
    aspect: record.aspect,
    highlights: record.highlights,
    description: record.description_i18n,
    video_url: record.video_url,
    thumbnail_url: record.thumbnail_url || record.image_url,
    price: record.price,
    status: record.status,
    ...(record.carSubCategory ? { carSubCategory: record.carSubCategory } : {}),
  };
}

const INITIAL_CATALOG_DESIGNS: CatalogDesign[] = DECOR_ITEMS.map((item) => ({
  ...item,
  video_url: '',
  thumbnail_url: item.image,
  price: parseNumericPrice(item.startingPrice),
  status: 'active',
}));

const BUSINESS_PHONE_DISPLAY = '+91 88099 35773';
const BUSINESS_TEL_HREF = 'tel:+918809935773';
const BUSINESS_WHATSAPP_NUMBER = '918809935773';
const BUSINESS_EMAIL = 'helloraushan20@gmail.com';

interface SubmittedQuote {
  bookingId: string;
  name: string;
  phone: string;
  email: string;
  eventType: string;
  decorType: string;
  selectedDesignName: string;
  eventDate: string;
  venue: string;
  city: string;
  estimatedBudget: string;
  notes: string;
  bundleSummary: string;
  estimatedTotal: number;
  emailDispatched: boolean;
  smtpConfigured: boolean;
  adminEmailStatus: EmailDeliveryStatus;
  customerEmailStatus: EmailDeliveryStatus;
  serverMessage: string;
}

const EVENT_TYPE_OPTIONS = [
  { value: 'Wedding', en: 'Wedding (Shaadi)', hi: 'विवाह (शादी)' },
  { value: 'Reception', en: 'Reception', hi: 'रिसेप्शन' },
  { value: 'Engagement / Ring Ceremony', en: 'Engagement / Ring Ceremony', hi: 'सगाई / रिंग सेरेमनी' },
  { value: 'Tilak / Sagai', en: 'Tilak Ceremony', hi: 'तिलक समारोह' },
  { value: 'Haldi & Mehndi', en: 'Haldi & Mehndi', hi: 'हल्दी एवं मेहंदी' },
  { value: 'Anniversary / Birthday', en: 'Anniversary / Birthday', hi: 'वर्षगांठ / जन्मदिन' },
  { value: 'Other Celebration', en: 'Other Celebration', hi: 'अन्य शुभ कार्यक्रम' },
];

interface CustomerReview {
  id: string;
  name: string;
  city: string;
  category: Exclude<DecorCategory, 'all'> | 'full';
  rating: number;
  reviewText: string;
  dateLabel: string;
  isUserSubmitted?: boolean;
}

const REVIEWS_STORAGE_KEY = 'utsav_mandap_customer_reviews_v1';
const BASE_REVIEW_COUNT = 500;

const INITIAL_CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Rajeshwar Singhania',
    city: 'Jaipur · Palace Wedding',
    category: 'stage',
    rating: 5,
    reviewText:
      'Our darbar reception stage and marigold mandap were handed over four hours before baraat arrival, with every rose and chandelier in exact symmetry.',
    dateLabel: 'Nov 2025',
  },
  {
    id: 'rev-2',
    name: 'Ananya & Vikram Deshmukh',
    city: 'Pune · Courtyard Reception',
    category: 'mandap',
    rating: 5,
    reviewText:
      'The sheer floral phera mandap and warm amber lights transformed our lawn into a calm, royal celebration space. Every guest praised the craftsmanship.',
    dateLabel: 'Dec 2025',
  },
  {
    id: 'rev-3',
    name: 'Rakesh Kumar Yadav',
    city: 'Patna · Lawn Marriage',
    category: 'gate',
    rating: 5,
    reviewText:
      'हमने ₹10,000 प्रति गेट के पैकेज में स्वागत गेट और मंडप बुक किया था। ताजे फूलों की सजावट और एंट्री गेट का लुक देखकर पूरे परिवार और मेहमानों ने खूब तारीफ की।',
    dateLabel: 'Jan 2026',
  },
  {
    id: 'rev-4',
    name: 'Shubham & Priya Verma',
    city: 'Lucknow · Baraat & Vidai',
    category: 'car',
    rating: 5,
    reviewText:
      'दूल्हा कार सजावट (₹5,000 प्रति कार) समय से पहले तैयार हो गई थी। लाल गुलाब और नेट रिबन की फिनिशिंग बेहद खूबसूरत और प्रोफेशनल थी।',
    dateLabel: 'Feb 2026',
  },
  {
    id: 'rev-5',
    name: 'Meenakshi & Rohit Tiwari',
    city: 'Varanasi · Complete Wedding Package',
    category: 'full',
    rating: 5,
    reviewText:
      'Booked the full Stage + Mandap + Welcome Gate + Car package. Transparent pricing, fresh morning flowers, and very polite crew members.',
    dateLabel: 'Feb 2026',
  },
  {
    id: 'rev-6',
    name: 'Arvind Kumar Mishra',
    city: 'Gaya · Tilak & Jaimala',
    category: 'stage',
    rating: 5,
    reviewText:
      'जयमाला स्टेज का डिज़ाइन बिल्कुल फोटो जैसा बनाया गया। लाइटिंग और फूलों की क्वालिटी शानदार थी और रेट भी एकदम सही रहे।',
    dateLabel: 'Mar 2026',
  },
];

const CATEGORY_LABELS: Record<DecorCategory, { en: string; hi: string }> = {
  all: { en: 'All Designs', hi: 'सभी डिज़ाइन' },
  stage: { en: 'Stage Decor', hi: 'स्टेज सजावट' },
  mandap: { en: 'Mandap Decor', hi: 'मंडप सजावट' },
  gate: { en: 'Welcome Gate', hi: 'स्वागत गेट' },
  car: { en: 'Car Decor', hi: 'कार सजावट' },
};

const BUNDLE_OPTIONS = [
  {
    key: 'stage' as const,
    label: { en: 'Jaimala / Reception Stage', hi: 'जयमाला / रिसेप्शन स्टेज' },
    basePrice: 15000,
  },
  {
    key: 'mandap' as const,
    label: { en: 'Wedding Phera Mandap', hi: 'शादी फेरा मंडप' },
    basePrice: 10000,
  },
  {
    key: 'gate' as const,
    label: { en: 'Swagat Dwar Welcome Gate', hi: 'स्वागत द्वार (वेलकम गेट)' },
    basePrice: 10000,
  },
  {
    key: 'car' as const,
    label: { en: 'Wedding Car Decoration', hi: 'दूल्हा कार सजावट' },
    basePrice: 5000,
  },
];

const TESTIMONIALS = [
  {
    quote: {
      en: 'Our darbar reception stage and marigold mandap were handed over four hours before baraat arrival, with every rose and chandelier in exact symmetry.',
      hi: 'हमारा रिसेप्शन स्टेज और गेंदे का मंडप बारात आने से चार घंटे पहले ही पूरी भव्यता के साथ तैयार कर दिया गया था।',
    },
    name: 'Rajeshwar Singhania',
    role: {
      en: 'Father of the Bride · Jaipur Palace Wedding',
      hi: 'वधू पक्ष · जयपुर पैलेस वेडिंग',
    },
  },
  {
    quote: {
      en: 'The floral ring stage and sheer lawn mandap transformed our venue into a serene celebration space. Guests spent twenty minutes taking photos on stage.',
      hi: 'फ्लोरल रिंग स्टेज और शीयर लॉन मंडप ने हमारे वेन्यू को शानदार रूप दे दिया। सभी मेहमानों ने स्टेज पर खूब तस्वीरें खिंचवाईं।',
    },
    name: 'Ananya & Vikram Deshmukh',
    role: {
      en: 'Reception & Sangeet · Pune Courtyard',
      hi: 'रिसेप्शन एवं संगीत · पुणे कोर्टयार्ड',
    },
  },
];

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<DecorCategory>('all');
  const [activeCarSubCategory, setActiveCarSubCategory] = useState<CarSubCategoryId>('all');
  const [designs, setDesigns] = useState<CatalogDesign[]>(INITIAL_CATALOG_DESIGNS);
  const [lightboxItem, setLightboxItem] = useState<CatalogDesign | null>(null);
  const [videoModalItem, setVideoModalItem] = useState<CatalogDesign | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // JAL EVENTS AI Female Voice Assistant state
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [voiceReadRequest, setVoiceReadRequest] = useState<VoiceReadRequest | null>(null);
  const [voiceStopSignal, setVoiceStopSignal] = useState(0);
  const readReqCounterRef = useRef(0);

  // Background Music Player state (hydrated live from /api/music)
  const [musicSettings, setMusicSettings] = useState<MusicSettings>(DEFAULT_MUSIC_SETTINGS);
  const [musicTracks, setMusicTracks] = useState<MusicTrack[]>([]);

  // Hydrate live catalog (including attached video URLs & admin edits) and background music library
  useEffect(() => {
    let active = true;
    fetch('/api/designs')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { designs?: DesignRecord[] } | null) => {
        if (!active || !data?.designs || !Array.isArray(data.designs) || data.designs.length === 0) {
          return;
        }
        setDesigns(data.designs.map(mapRecordToCatalogDesign));
      })
      .catch(() => {
        // Keep bundled fallback catalog if server API is temporarily unreachable
      });

    fetch('/api/music')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: MusicLibraryPayload | null) => {
        if (!active || !data?.settings || !Array.isArray(data.tracks)) return;
        setMusicSettings(data.settings);
        setMusicTracks(data.tracks);
      })
      .catch(() => {
        // Fail silently if music library is temporarily unreachable
      });

    return () => {
      active = false;
    };
  }, []);

  // Interactive Bundle Estimator state
  const [bundleSelection, setBundleSelection] = useState<{
    stage: boolean;
    mandap: boolean;
    gate: boolean;
    car: boolean;
  }>({
    stage: true,
    mandap: true,
    gate: true,
    car: true,
  });

  // Booking / Quote Form state (all 11 requested fields + hidden spam honeypot)
  const [selectedDesignTitle, setSelectedDesignTitle] = useState<string>('');
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    venue: '',
    city: '',
    decorType: 'Full Package (Stage + Mandap + Gate + Car)',
    estimatedBudget: '',
    notes: '',
    website: '', // honeypot spam trap (must remain empty)
  });
  const [formError, setFormError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);

  // Customer Written Reviews state (500+ counter + per-customer written review)
  const [userReviews, setUserReviews] = useState<CustomerReview[]>(() => {
    try {
      const saved = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CustomerReview[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });
  const [reviewFilter, setReviewFilter] = useState<'all' | 'stage' | 'mandap' | 'gate' | 'car' | 'full'>('all');
  const [reviewForm, setReviewForm] = useState<{
    name: string;
    city: string;
    category: 'stage' | 'mandap' | 'gate' | 'car' | 'full';
    rating: number;
    reviewText: string;
  }>({
    name: '',
    city: '',
    category: 'full',
    rating: 5,
    reviewText: '',
  });
  const [reviewError, setReviewError] = useState('');
  const [reviewSubmittedSuccess, setReviewSubmittedSuccess] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      // Ignore storage errors
    }
  }, [userReviews]);

  const allDisplayedReviews = [...userReviews, ...INITIAL_CUSTOMER_REVIEWS];
  const filteredReviews =
    reviewFilter === 'all'
      ? allDisplayedReviews
      : allDisplayedReviews.filter((r) => r.category === reviewFilter);
  const totalReviewCount = BASE_REVIEW_COUNT + userReviews.length;

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    setReviewError('');
    setReviewSubmittedSuccess(false);

    if (reviewForm.name.trim().length < 2) {
      setReviewError(
        lang === 'en'
          ? 'Please enter your name to publish your review.'
          : 'रिव्यू प्रकाशित करने के लिए कृपया अपना नाम लिखें।'
      );
      return;
    }
    if (reviewForm.reviewText.trim().length < 10) {
      setReviewError(
        lang === 'en'
          ? 'Please write at least a short review (10+ characters).'
          : 'कृपया कम से कम 10 अक्षरों का लिखित रिव्यू दर्ज करें।'
      );
      return;
    }

    const nowLabel = new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    const newReview: CustomerReview = {
      id: `user-rev-${Date.now()}`,
      name: reviewForm.name.trim(),
      city: reviewForm.city.trim() || (lang === 'en' ? 'Verified Client' : 'सत्यापित ग्राहक'),
      category: reviewForm.category,
      rating: reviewForm.rating,
      reviewText: reviewForm.reviewText.trim(),
      dateLabel: nowLabel,
      isUserSubmitted: true,
    };

    setUserReviews((prev) => [newReview, ...prev]);
    setReviewFilter('all');
    setReviewForm({
      name: '',
      city: '',
      category: 'full',
      rating: 5,
      reviewText: '',
    });
    setReviewSubmittedSuccess(true);
  };

  const publicDesigns = useMemo(
    () => designs.filter((item) => item.status !== 'draft'),
    [designs]
  );

  const heroDesign = useMemo(
    () =>
      publicDesigns.find((item) => item.id === 'stage-pastel-ring') ||
      publicDesigns[0] ||
      INITIAL_CATALOG_DESIGNS[0],
    [publicDesigns]
  );

  const carDesigns = useMemo(
    () => publicDesigns.filter((item) => item.category === 'car'),
    [publicDesigns]
  );

  const carSubGalleryGroups = useMemo(() => {
    const bucket = new Map<Exclude<CarSubCategoryId, 'all'>, CatalogDesign[]>();
    for (const def of CAR_SUB_CATEGORIES) {
      bucket.set(def.id, []);
    }
    for (const item of carDesigns) {
      const subId = getCarSubCategory(item);
      const list = bucket.get(subId);
      if (list) list.push(item);
      else bucket.set(subId, [item]);
    }
    return CAR_SUB_CATEGORIES.map((def) => ({
      ...def,
      items: bucket.get(def.id) || [],
    })).filter((group) => group.items.length > 0);
  }, [carDesigns]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return publicDesigns;
    if (activeCategory === 'car' && activeCarSubCategory !== 'all') {
      return carDesigns.filter((item) => getCarSubCategory(item) === activeCarSubCategory);
    }
    return publicDesigns.filter((item) => item.category === activeCategory);
  }, [publicDesigns, activeCategory, activeCarSubCategory, carDesigns]);

  const requestVoiceRead = useCallback((title: string, text: string, designId?: string) => {
    readReqCounterRef.current += 1;
    setVoiceReadRequest({
      id: readReqCounterRef.current,
      title,
      text,
      designId,
    });
  }, []);

  const stopAssistantSpeech = useCallback(() => {
    setVoiceStopSignal((prev) => prev + 1);
  }, []);

  const handleOpenVideo = useCallback(
    (item: CatalogDesign) => {
      if (!item.video_url || !parseVideoUrl(item.video_url)) return;
      stopAssistantSpeech();
      setLightboxItem(null);
      setVideoModalItem(item);
    },
    [stopAssistantSpeech]
  );

  const handleDesignsUpdatedFromAdmin = useCallback((records: DesignRecord[]) => {
    const mapped = records.map(mapRecordToCatalogDesign);
    setDesigns(mapped);
    setLightboxItem((prev) =>
      prev ? mapped.find((d) => d.id === prev.id) || null : null
    );
    setVideoModalItem((prev) => {
      if (!prev) return null;
      const fresh = mapped.find((d) => d.id === prev.id);
      if (!fresh || !fresh.video_url || !parseVideoUrl(fresh.video_url)) return null;
      return fresh;
    });
  }, []);

  const handleMusicUpdatedFromAdmin = useCallback((payload: MusicLibraryPayload) => {
    setMusicSettings(payload.settings);
    setMusicTracks(payload.tracks);
  }, []);

  const handleReadDesign = useCallback(
    (item: DecorItem) => {
      const catText = CATEGORY_LABELS[item.category][lang];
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

      const speechText =
        lang === 'hi'
          ? `${item.title.hi}। यह ${catText} श्रेणी का डिज़ाइन है। ${item.description.hi} इसका आकार ${item.dimensions} और सेटअप समय लगभग ${item.setupTime} है। इसकी शुरुआती कीमत ${item.startingPrice} ${unitLabel} है। मुख्य विशेषताएँ: ${item.highlights.hi.join(', ')}।`
          : `${item.title.en}. This is a ${catText} design. ${item.description.en} Dimensions are ${item.dimensions}, with setup time around ${item.setupTime}. Starting price is ${item.startingPrice} ${unitLabel}. Key highlights include: ${item.highlights.en.join(', ')}.`;

      requestVoiceRead(item.title[lang], speechText, item.id);
    },
    [lang, requestVoiceRead]
  );

  const stageCount = useMemo(
    () => publicDesigns.filter((i) => i.category === 'stage').length,
    [publicDesigns]
  );
  const mandapCount = useMemo(
    () => publicDesigns.filter((i) => i.category === 'mandap').length,
    [publicDesigns]
  );
  const gateCount = useMemo(
    () => publicDesigns.filter((i) => i.category === 'gate').length,
    [publicDesigns]
  );
  const carCount = useMemo(
    () => publicDesigns.filter((i) => i.category === 'car').length,
    [publicDesigns]
  );

  const voicePresets = useMemo<ReadSectionPreset[]>(
    () => [
      {
        id: 'intro',
        labelHi: 'परिचय',
        labelEn: 'Home Intro',
        targetAnchor: 'top',
        textHi:
          'नमस्कार! JAL EVENTS में आपका स्वागत है। हम पारंपरिक गेंदा व फ्लोरल विवाह मंडप, भव्य स्वागत गेट, फूलों से सजी दूल्हा कार और आधुनिक रिसेप्शन स्टेज की संपूर्ण सजावट प्रदान करते हैं। हमारे पास कुल ' +
          `${publicDesigns.length}` +
          ' से अधिक डिज़ाइन उपलब्ध हैं।',
        textEn:
          `Namaste! Welcome to JAL EVENTS. We offer handcrafted Stage, Mandap, Welcome Gate, and Wedding Car decorations with over ${publicDesigns.length} curated designs.`,
      },
      {
        id: 'stage',
        labelHi: 'स्टेज सजावट',
        labelEn: 'Stage Decor',
        onSelectCategory: 'stage',
        textHi: `हमारी गैलरी में ${stageCount} खूबसूरत Stage Decoration डिज़ाइन उपलब्ध हैं। इनमें फ्लोरल रिंग स्टेज, रॉयल दरबार सेटअप और फेयरी लाइट बैकड्रॉप शामिल हैं। सजावट के अनुसार कीमत ₹10,000 से ₹20,000 प्रति स्टेज है।`,
        textEn: `Our gallery features ${stageCount} curated Stage Decoration designs, including floral ring stages, royal darbar backdrops, and fairy-light receptions priced ₹10,000 to ₹20,000 per stage based on decor richness.`,
      },
      {
        id: 'mandap',
        labelHi: 'मंडप सजावट',
        labelEn: 'Mandap Decor',
        onSelectCategory: 'mandap',
        textHi: `हमारी वेबसाइट पर ${mandapCount} विवाह मंडप डिज़ाइन हैं। पारंपरिक गेंदा मंडप से लेकर फ्लोरल ओपन-एयर मंडप तक, इनकी शुरुआती कीमत ₹10,000 प्रति मंडप है।`,
        textEn: `We offer ${mandapCount} wedding Mandap designs ranging from traditional marigold vedi pillars to floral open-air pavilions, starting at ₹10,000 per mandap.`,
      },
      {
        id: 'gate',
        labelHi: 'स्वागत गेट',
        labelEn: 'Welcome Gate',
        onSelectCategory: 'gate',
        textHi: `मेहमानों के शानदार स्वागत के लिए हमारे पास ${gateCount} Welcome Gate डिज़ाइन उपलब्ध हैं। सजावट के अनुसार कीमत ₹5,000 से ₹15,000 प्रति गेट (Full Area कवरेज उपलब्ध)।`,
        textEn: `We showcase ${gateCount} grand Welcome Gate designs with floral arches, chandelier walkways, and custom boards, priced ₹5,000 to ₹15,000 per gate depending on decor richness (Full Area setups available).`,
      },
      {
        id: 'car',
        labelHi: 'कार सजावट',
        labelEn: 'Car Decor',
        onSelectCategory: 'car',
        textHi: `दूल्हा और विदाई कार के लिए ${carCount} पेंट-सुरक्षित कार सजावट डिज़ाइन उपलब्ध हैं, जिनमें ऑडी e-tron, Q5/Q7, कैब्रियोलेट, A4, A6, मर्सिडीज़, BMW और एसयूवी की अलग-अलग गैलरी शामिल हैं। कीमत ₹5,000 से ₹15,000 प्रति कार (सजावट के अनुसार)।`,
        textEn: `We have ${carCount} paint-safe wedding car decoration designs organized into dedicated sub-galleries by car model (Audi e-tron, Q5/Q7, Cabriolet, A4, A6, Mercedes, BMW, SUVs & sedans), priced ₹5,000 to ₹15,000 per car based on decor richness.`,
      },
      {
        id: 'pricing',
        labelHi: 'पैकेज कीमतें',
        labelEn: 'Package Prices',
        targetAnchor: 'inquiry',
        textHi:
          'JAL EVENTS की वास्तविक शुरुआती कीमतें इस प्रकार हैं: Stage Decoration ₹15,000, Mandap Decoration ₹10,000, Welcome Gate ₹10,000, और Car Decoration ₹5,000। दो सेवाएं लेने पर ₹2,500, तीन पर ₹4,500, और चारों का फुल पैकेज एक साथ लेने पर ₹6,000 की कॉम्बो छूट मिलती है, यानी शुरुआती कुल अनुमान ₹34,000।',
        textEn:
          'Starting prices are ₹15,000 for Stage, ₹10,000 for Mandap, ₹10,000 for Welcome Gate, and ₹5,000 for Car Decor. Booking 2 items saves ₹2,500, 3 items save ₹4,500, and the complete 4-item package saves ₹6,000, bringing the starting estimate to ₹34,000.',
      },
      {
        id: 'reviews',
        labelHi: 'ग्राहक रिव्यू',
        labelEn: 'Customer Reviews',
        targetAnchor: 'reviews',
        textHi: `JAL EVENTS को ${totalReviewCount} से अधिक संतुष्ट ग्राहकों के लिखित रिव्यू और 5 में से 4.9 स्टार औसत रेटिंग मिली है। सभी ग्राहक रिव्यू सेक्शन में अपना अनुभव भी साझा कर सकते हैं।`,
        textEn: `JAL EVENTS has ${totalReviewCount}+ written customer reviews with an average rating of 4.9 out of 5 stars across stage, mandap, gate, and car decoration.`,
      },
      {
        id: 'booking',
        labelHi: 'बुकिंग निर्देश',
        labelEn: 'Booking Guide',
        targetAnchor: 'inquiry',
        textHi:
          'बुकिंग के लिए कृपया अपना नाम, मोबाइल नंबर, कार्यक्रम की तारीख, शहर या वेन्यू, सजावट श्रेणी और थीम पसंद बुकिंग फॉर्म में भरें। आप सीधे WhatsApp नंबर 8809935773 या Gmail helloraushan20@gmail.com पर भी संपर्क कर सकते हैं। अंतिम बुकिंग केवल आपके सबमिट करने पर ही भेजी जाती है।',
        textEn:
          'To request a booking, enter your Name, Mobile Number, Event Date, Venue or City, Decoration Type, and Theme Notes in the booking form. You can then send your inquiry to WhatsApp 8809935773 and Gmail helloraushan20@gmail.com. Nothing is submitted without your permission.',
      },
    ],
    [carCount, gateCount, mandapCount, publicDesigns.length, stageCount, totalReviewCount]
  );

  const handleCategoryJump = (category: DecorCategory) => {
    stopAssistantSpeech();
    setActiveCategory(category);
    if (category !== 'car') setActiveCarSubCategory('all');
    setMobileNavOpen(false);
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAiFilterGallery = useCallback((category: DecorCategory) => {
    setActiveCategory(category);
    if (category !== 'car') setActiveCarSubCategory('all');
    setMobileNavOpen(false);
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAiScrollReviews = useCallback(() => {
    const el = document.getElementById('reviews');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAiScrollBooking = useCallback(() => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAiBookingPrefill = useCallback((data: BookingPrefillData) => {
    setSubmittedQuote(null);
    let normalizedDecorType: string | undefined;
    if (data.decorType) {
      const lower = data.decorType.toLowerCase();
      if (lower.includes('full') || lower.includes('all') || lower.includes('संपूर्ण') || lower.includes('पैकेज')) {
        normalizedDecorType = 'Full Package (Stage + Mandap + Gate + Car)';
      } else if (lower.includes('mandap') || lower.includes('मंडप')) {
        normalizedDecorType = 'Mandap Decoration Only';
      } else if (lower.includes('gate') || lower.includes('गेट')) {
        normalizedDecorType = 'Welcome Gate Decoration Only';
      } else if (lower.includes('car') || lower.includes('कार')) {
        normalizedDecorType = 'Car Decoration Only';
      } else if (lower.includes('stage') || lower.includes('स्टेज')) {
        normalizedDecorType = 'Stage Decoration Only';
      } else {
        normalizedDecorType = data.decorType;
      }
    }
    setFormState((prev) => ({
      ...prev,
      name: data.name ?? prev.name,
      phone: data.phone ?? prev.phone,
      eventDate: data.eventDate ?? prev.eventDate,
      city: data.city ?? prev.city,
      decorType: normalizedDecorType ?? prev.decorType,
      notes: data.notes ?? prev.notes,
    }));
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAiHighlightDesign = useCallback(
    (designId: string) => {
      const found = publicDesigns.find((item) => item.id === designId);
      if (!found) return;
      setActiveCategory(found.category);
      setLightboxItem(found);
    },
    [publicDesigns]
  );

  const handleSelectDesignForQuote = (item: DecorItem) => {
    stopAssistantSpeech();
    setLightboxItem(null);
    setVideoModalItem(null);
    setAdminOpen(false);
    setSelectedDesignTitle(item.title[lang]);
    setFormState((prev) => ({
      ...prev,
      decorType: `${CATEGORY_LABELS[item.category].en} — ${item.title.en}`,
    }));
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLightboxNav = (direction: 'prev' | 'next') => {
    if (!lightboxItem) return;
    const pool = filteredItems.length > 0 ? filteredItems : publicDesigns;
    const idx = pool.findIndex((item) => item.id === lightboxItem.id);
    const currentIndex = idx === -1 ? 0 : idx;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % pool.length
        : (currentIndex - 1 + pool.length) % pool.length;
    setLightboxItem(pool[nextIndex]);
  };

  const toggleBundleItem = (key: 'stage' | 'mandap' | 'gate' | 'car') => {
    setBundleSelection((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      if (!updated.stage && !updated.mandap && !updated.gate && !updated.car) {
        return prev;
      }
      return updated;
    });
  };

  const selectedBundleCount = Object.values(bundleSelection).filter(Boolean).length;
  const rawBundleTotal = BUNDLE_OPTIONS.reduce(
    (sum, opt) => (bundleSelection[opt.key] ? sum + opt.basePrice : sum),
    0
  );
  const comboDiscount =
    selectedBundleCount === 4
      ? 6000
      : selectedBundleCount === 3
      ? 4500
      : selectedBundleCount === 2
      ? 2500
      : 0;
  const finalBundleEstimate = rawBundleTotal - comboDiscount;

  const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const buildWhatsAppMessage = (quote: SubmittedQuote) => {
    const venueDisplay = [quote.venue, quote.city].filter(Boolean).join(', ') || (lang === 'en' ? 'To be confirmed' : 'तय किया जाना शेष');
    const designDisplay = quote.selectedDesignName || (lang === 'en' ? 'Custom Selection' : 'कस्टम चयन');
    const budgetDisplay = quote.estimatedBudget || formatINR(quote.estimatedTotal);
    const notes =
      quote.notes ||
      (lang === 'en' ? 'No additional notes specified' : 'कोई विशेष विवरण दर्ज नहीं');

    if (lang === 'hi') {
      return [
        '*सादर नमस्ते JAL EVENTS टीम,*',
        '',
        'आशा है आप सकुशल होंगे। मैं अपने आगामी शुभ कार्यक्रम की सजावट की बुकिंग एवं कोटेशन के लिए निम्नलिखित विवरण साझा कर रहा/रही हूँ:',
        '',
        '━━━━━━━━━━━━━━━━━━━━━━',
        `*बुकिंग एवं सजावट विवरण (${quote.bookingId})*`,
        '━━━━━━━━━━━━━━━━━━━━━━',
        `• *Booking ID:* *${quote.bookingId}*`,
        `• *ग्राहक का नाम:* *${quote.name}*`,
        `• *मोबाइल नंबर:* *${quote.phone}*`,
        `• *ईमेल:* *${quote.email}*`,
        `• *कार्यक्रम प्रकार:* *${quote.eventType}*`,
        `• *सजावट श्रेणी:* *${quote.decorType}*`,
        `• *चयनित डिज़ाइन:* *${designDisplay}*`,
        `• *कार्यक्रम की तारीख:* *${quote.eventDate}*`,
        `• *वेन्यू / शहर:* *${venueDisplay}*`,
        `• *अनुमानित बजट:* *${budgetDisplay}*`,
        `• *अतिरिक्त आवश्यकताएँ:* *${notes}*`,
        '',
        'कृपया इस तिथि की उपलब्धता की पुष्टि करें और विस्तृत कोटेशन साझा करने की कृपा करें।',
        '',
        '*सादर धन्यवाद,*',
        `*${quote.name}*`,
        `*${quote.phone}*`,
      ].join('\n');
    }

    return [
      '*Namaste JAL EVENTS Team,*',
      '',
      'I hope this message finds you well. I would like to inquire about availability and request a formal quotation for my upcoming event decoration:',
      '',
      '━━━━━━━━━━━━━━━━━━━━━━',
      `*BOOKING INQUIRY DETAILS (${quote.bookingId})*`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `• *Booking ID:* *${quote.bookingId}*`,
      `• *Client Name:* *${quote.name}*`,
      `• *Mobile Number:* *${quote.phone}*`,
      `• *Email Address:* *${quote.email}*`,
      `• *Event Type:* *${quote.eventType}*`,
      `• *Decor Category:* *${quote.decorType}*`,
      `• *Selected Design:* *${designDisplay}*`,
      `• *Event Date:* *${quote.eventDate}*`,
      `• *Venue / City:* *${venueDisplay}*`,
      `• *Estimated Budget:* *${budgetDisplay}*`,
      `• *Additional Notes:* *${notes}*`,
      '',
      'Kindly confirm availability for the above date and share your detailed proposal at your earliest convenience.',
      '',
      '*Warm regards,*',
      `*${quote.name}*`,
      `*${quote.phone}*`,
    ].join('\n');
  };

  const buildEmailSubject = (quote: SubmittedQuote) =>
    `NEW BOOKING RECEIVED – JAL EVENTS (${quote.bookingId})`;

  const buildEmailBody = (quote: SubmittedQuote) => {
    const venueDisplay = quote.venue || (lang === 'en' ? 'To be confirmed' : 'तय किया जाना शेष');
    const cityDisplay = quote.city || (lang === 'en' ? 'To be confirmed' : 'तय किया जाना शेष');
    const designDisplay = quote.selectedDesignName || (lang === 'en' ? 'Custom Selection' : 'कस्टम चयन');
    const budgetDisplay = quote.estimatedBudget || formatINR(quote.estimatedTotal);
    const notes =
      quote.notes ||
      (lang === 'en' ? 'No additional requirements' : 'कोई विशेष विवरण दर्ज नहीं');

    return [
      'नमस्कार JAL EVENTS Admin,',
      '',
      'आपकी वेबसाइट पर एक नई Booking Request प्राप्त हुई है।',
      '',
      'Customer Details:',
      '',
      `Booking ID: ${quote.bookingId}`,
      `Customer Name: ${quote.name}`,
      `Mobile Number: ${quote.phone}`,
      `Email Address: ${quote.email}`,
      `Event Type: ${quote.eventType}`,
      `Decoration: ${quote.decorType}`,
      `Selected Design: ${designDisplay}`,
      `Event Date: ${quote.eventDate}`,
      `Venue: ${venueDisplay}`,
      `City: ${cityDisplay}`,
      `Estimated Budget: ${budgetDisplay}`,
      `Additional Requirements: ${notes}`,
      'Booking Status: Pending',
      '',
      'कृपया ग्राहक से संपर्क करके Booking Confirm करें।',
      '',
      'Regards,',
      'JAL EVENTS Website Booking System',
    ].join('\n');
  };

  const quickWhatsAppUrl = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lang === 'hi'
      ? [
          'सादर नमस्ते *JAL EVENTS टीम*,',
          '',
          'मैंने आपकी वेबसाइट पर सजावट के डिज़ाइन देखे और अपने आगामी कार्यक्रम के लिए उपलब्धता एवं कोटेशन की जानकारी चाहता/चाहती हूँ:',
          '',
          '• *कार्यक्रम की तारीख:* ',
          '• *वेन्यू / शहर:* ',
          '• *सजावट श्रेणी (स्टेज / मंडप / गेट / कार):* ',
          '',
          'कृपया विवरण साझा करें। धन्यवाद!',
        ].join('\n')
      : [
          'Namaste *JAL EVENTS Team*,',
          '',
          'I visited your showcase and would like to inquire about wedding decoration availability and pricing for my upcoming event:',
          '',
          '• *Event Date:* ',
          '• *Venue / City:* ',
          '• *Decor Needed (Stage / Mandap / Gate / Car):* ',
          '',
          'Kindly share the details. Thank you!',
        ].join('\n')
  )}`;

  const quickEmailSubject =
    lang === 'hi'
      ? 'विवाह सजावट पूछताछ – JAL EVENTS'
      : 'Wedding Decor Inquiry – JAL EVENTS';

  const quickEmailBody =
    lang === 'hi'
      ? [
          'आदरणीय JAL EVENTS टीम,',
          '',
          'सादर नमस्ते! मैंने आपकी वेबसाइट पर विवाह सजावट के डिज़ाइन देखे और अपने आगामी कार्यक्रम के लिए उपलब्धता एवं कोटेशन की जानकारी प्राप्त करना चाहता/चाहती हूँ।',
          '',
          'कार्यक्रम की तारीख  : ',
          'वेन्यू / शहर        : ',
          'सजावट आवश्यकता    : ',
          '',
          'कृपया शीघ्र संपर्क करने की कृपा करें।',
          '',
          'सादर धन्यवाद,',
        ].join('\n')
      : [
          'Dear JAL EVENTS Team,',
          '',
          'Namaste! I explored your wedding decoration showcase and would like to request availability and a custom quotation for my upcoming event.',
          '',
          'Event Date        : ',
          'Venue / City      : ',
          'Decor Requirement : ',
          '',
          'Looking forward to hearing from you.',
          '',
          'Warm regards,',
        ].join('\n');

  const quickMailtoUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
    quickEmailSubject
  )}&body=${encodeURIComponent(quickEmailBody)}`;

  const handleCopyQuoteDetails = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError('');
    setCopiedMessage(false);

    const cleanPhone = formState.phone.replace(/\D/g, '');
    if (formState.name.trim().length < 2) {
      setFormError(
        lang === 'en'
          ? 'Please enter your full name.'
          : 'कृपया अपना पूरा नाम दर्ज करें।'
      );
      return;
    }
    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      setFormError(
        lang === 'en'
          ? 'Please enter a valid 10-digit mobile number.'
          : 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।'
      );
      return;
    }
    const cleanEmail = formState.email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError(
        lang === 'en'
          ? 'Please enter a valid email address so we can send your confirmation.'
          : 'कृपया सही ईमेल पता दर्ज करें ताकि आपको पुष्टि ईमेल मिल सके।'
      );
      return;
    }
    if (!formState.eventDate) {
      setFormError(
        lang === 'en'
          ? 'Please select your event date.'
          : 'कृपया कार्यक्रम की तारीख चुनें।'
      );
      return;
    }

    const bundleSummary = BUNDLE_OPTIONS.filter((opt) => bundleSelection[opt.key])
      .map((opt) => opt.label.en)
      .join(', ');

    const effectiveBudget = formState.estimatedBudget.trim() || formatINR(finalBundleEstimate);

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          phone: formState.phone.trim(),
          email: cleanEmail,
          eventType: formState.eventType,
          decorType: formState.decorType,
          selectedDesignName: selectedDesignTitle.trim(),
          eventDate: formState.eventDate,
          venue: formState.venue.trim(),
          city: formState.city.trim(),
          estimatedBudget: effectiveBudget,
          bundleSummary: bundleSummary || 'Custom Decor',
          notes: formState.notes.trim(),
          website: formState.website,
        }),
      });

      const data = (await response.json()) as BookingApiResponse;

      if (!response.ok || !data.booking) {
        if (response.status === 409 && data.duplicate && data.booking) {
          setFormError(
            lang === 'hi'
              ? `यह बुकिंग अनुरोध पहले से प्राप्त हो चुका है (Booking ID: ${data.booking.booking_id})। बदलाव के लिए कृपया WhatsApp पर संपर्क करें।`
              : data.error || `Duplicate booking detected (ID: ${data.booking.booking_id}).`
          );
          return;
        }
        setFormError(
          data.error ||
            (lang === 'hi'
              ? 'बुकिंग भेजने में समस्या आई। कृपया पुनः प्रयास करें।'
              : 'Could not submit booking. Please try again.')
        );
        return;
      }

      setSubmittedQuote({
        bookingId: data.booking.booking_id,
        name: data.booking.customer_name,
        phone: data.booking.mobile_number,
        email: data.booking.email_address,
        eventType: data.booking.event_type,
        decorType: data.booking.decoration_category,
        selectedDesignName: data.booking.selected_design_name,
        eventDate: data.booking.event_date,
        venue: data.booking.venue,
        city: data.booking.city,
        estimatedBudget: data.booking.estimated_budget,
        notes: data.booking.additional_requirements,
        bundleSummary: data.booking.bundle_summary || bundleSummary || 'Custom Decor',
        estimatedTotal: finalBundleEstimate,
        emailDispatched: Boolean(data.adminEmailSent),
        smtpConfigured: Boolean(data.smtpConfigured),
        adminEmailStatus: data.booking.admin_email_status,
        customerEmailStatus: data.booking.customer_email_status,
        serverMessage: data.message,
      });
    } catch {
      setFormError(
        lang === 'hi'
          ? 'सर्वर से संपर्क नहीं हो पाया। कृपया इंटरनेट जाँचकर पुनः प्रयास करें।'
          : 'Could not reach the server. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="luminous-canvas min-h-screen text-[#2A0B18]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#DFAC67] bg-[#FFF5ED]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight text-[#2A0B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#871647]"
          >
            JAL EVENTS
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#5B2E40] md:flex"
          >
            <button
              type="button"
              onClick={() => handleCategoryJump('all')}
              className="border-b border-transparent py-1 transition-colors hover:border-[#871647] hover:text-[#2A0B18] whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Gallery' : 'गैलरी'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('stage')}
              className="border-b border-transparent py-1 transition-colors hover:border-[#871647] hover:text-[#2A0B18] whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Stage' : 'स्टेज'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('mandap')}
              className="border-b border-transparent py-1 transition-colors hover:border-[#871647] hover:text-[#2A0B18] whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Mandap' : 'मंडप'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('gate')}
              className="border-b border-transparent py-1 transition-colors hover:border-[#871647] hover:text-[#2A0B18] whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Welcome Gate' : 'स्वागत गेट'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('car')}
              className="border-b border-transparent py-1 transition-colors hover:border-[#871647] hover:text-[#2A0B18] whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Car Decor' : 'कार सजावट'}
            </button>
            <a
              href="#reviews"
              className="border-b border-transparent py-1 transition-colors hover:border-[#871647] hover:text-[#2A0B18] whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Reviews (500+)' : 'रिव्यू (500+)'}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#inquiry"
              className="hidden rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2 text-xs font-semibold text-[#FFFFFF] shadow-sm shadow-[#871647]/30 transition-all hover:brightness-110 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647] sm:inline-flex"
            >
              {lang === 'en' ? 'Request Quote' : 'कोट्स मांगें'}
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFAC67] bg-[#FFFFFF]/85 text-[#2A0B18] md:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Drawer */}
        {mobileNavOpen && (
          <div className="border-t border-[#DFAC67] bg-[#FDE4DA]/95 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#3A1123]">
              <button
                type="button"
                onClick={() => handleCategoryJump('all')}
                className="py-1.5 text-left hover:text-[#871647]"
              >
                {lang === 'en' ? 'All Decor Gallery' : 'सभी सजावट गैलरी'}
              </button>
              <button
                type="button"
                onClick={() => handleCategoryJump('stage')}
                className="py-1.5 text-left hover:text-[#871647]"
              >
                {lang === 'en' ? 'Stage Decoration' : 'स्टेज सजावट'}
              </button>
              <button
                type="button"
                onClick={() => handleCategoryJump('mandap')}
                className="py-1.5 text-left hover:text-[#871647]"
              >
                {lang === 'en' ? 'Mandap Decoration' : 'मंडप सजावट'}
              </button>
              <button
                type="button"
                onClick={() => handleCategoryJump('gate')}
                className="py-1.5 text-left hover:text-[#871647]"
              >
                {lang === 'en' ? 'Welcome Gate' : 'स्वागत गेट'}
              </button>
              <button
                type="button"
                onClick={() => handleCategoryJump('car')}
                className="py-1.5 text-left hover:text-[#871647]"
              >
                {lang === 'en' ? 'Car Decoration' : 'कार सजावट'}
              </button>
              <a
                href="#reviews"
                onClick={() => setMobileNavOpen(false)}
                className="py-1.5 text-left hover:text-[#871647]"
              >
                {lang === 'en' ? 'Customer Reviews (500+)' : 'ग्राहक रिव्यू (500+)'}
              </a>
              <a
                href="#inquiry"
                onClick={() => setMobileNavOpen(false)}
                className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF]"
              >
                {lang === 'en' ? 'Request Custom Quote' : 'कस्टम कोट्स मांगें'}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Split Section */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Editorial Hierarchy */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-wide text-[#871647]">
                  <span>{lang === 'en' ? 'Stage' : 'स्टेज'}</span>
                  <span aria-hidden="true" className="text-[#2A0B18]/25">·</span>
                  <span>{lang === 'en' ? 'Mandap' : 'मंडप'}</span>
                  <span aria-hidden="true" className="text-[#2A0B18]/25">·</span>
                  <span>{lang === 'en' ? 'Welcome Gate' : 'स्वागत गेट'}</span>
                  <span aria-hidden="true" className="text-[#2A0B18]/25">·</span>
                  <span>{lang === 'en' ? 'Car Decor' : 'कार सजावट'}</span>
                </div>

                <h1 className="mt-4 font-display text-[clamp(2.35rem,4.2vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-balance text-[#2A0B18]">
                  {lang === 'en'
                    ? 'Handcrafted Stage, Mandap, Gate & Car Decor'
                    : 'शाही स्टेज, मंडप, स्वागत गेट और कार सजावट'}
                </h1>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#5B2E40]">
                  {lang === 'en'
                    ? 'From sacred marigold phera mandaps, floral welcome gates, and luxury wedding cars to crystal-lit reception stages, we style every moment of your celebration.'
                    : 'पारंपरिक गेंदा व फ्लोरल विवाह मंडप, भव्य स्वागत गेट और फूलों से सजी दूल्हा कार से लेकर रिसेप्शन स्टेज तक — हर समारोह के लिए संपूर्ण सजावट।'}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('all')}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-md shadow-[#871647]/30 transition-all hover:brightness-110 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
                  >
                    <span>{lang === 'en' ? 'Explore Decor Gallery' : 'सजावट गैलरी देखें'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#inquiry"
                    className="inline-flex items-center gap-1.5 border-b border-[#871647]/45 pb-0.5 text-sm font-medium text-[#2A0B18] transition-colors hover:border-[#871647] hover:text-[#871647] whitespace-nowrap shrink-0"
                  >
                    {lang === 'en' ? 'Plan Your Setup' : 'बुकिंग पूछताछ करें'}
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const preset = voicePresets.find((p) => p.id === 'intro');
                      if (preset) {
                        requestVoiceRead(
                          lang === 'hi' ? preset.labelHi : preset.labelEn,
                          lang === 'hi' ? preset.textHi : preset.textEn
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFAC67] bg-[#FFF5ED]/90 px-3 py-1.5 text-xs font-bold text-[#871647] shadow-xs transition-colors hover:border-[#871647] hover:bg-[#FDE2EB] whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Listen Intro' : 'परिचय सुनें'}</span>
                  </button>
                </div>
              </div>

              {/* Language Switcher & Direct Category Quick-Links */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFAC67] pt-6">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6B4252] tabular-nums">
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('stage')}
                    className="transition-colors hover:text-[#871647]"
                  >
                    {String(stageCount).padStart(2, '0')} {lang === 'en' ? 'Stage' : 'स्टेज'}
                  </button>
                  <span aria-hidden="true" className="text-[#2A0B18]/25">/</span>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('mandap')}
                    className="transition-colors hover:text-[#871647]"
                  >
                    {String(mandapCount).padStart(2, '0')} {lang === 'en' ? 'Mandap' : 'मंडप'}
                  </button>
                  <span aria-hidden="true" className="text-[#2A0B18]/25">/</span>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('gate')}
                    className="transition-colors hover:text-[#871647]"
                  >
                    {String(gateCount).padStart(2, '0')} {lang === 'en' ? 'Gate' : 'गेट'}
                  </button>
                  <span aria-hidden="true" className="text-[#2A0B18]/25">/</span>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump('car')}
                    className="transition-colors hover:text-[#871647]"
                  >
                    {String(carCount).padStart(2, '0')} {lang === 'en' ? 'Car' : 'कार'}
                  </button>
                </div>

                <div
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-[#FFFFFF]/90 p-1 shadow-sm shadow-[#871647]/10"
                  role="group"
                  aria-label="Language toggle"
                >
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      lang === 'en'
                        ? 'bg-gradient-to-r from-[#871647] to-[#A81D59] text-[#FFFFFF] shadow-sm'
                        : 'text-[#5B2E40] hover:text-[#2A0B18]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('hi')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      lang === 'hi'
                        ? 'bg-gradient-to-r from-[#871647] to-[#A81D59] text-[#FFFFFF] shadow-sm'
                        : 'text-[#5B2E40] hover:text-[#2A0B18]'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Dominant Featured Visual Container */}
            <div className="relative lg:col-span-7">
              <button
                type="button"
                onClick={() => setLightboxItem(heroDesign)}
                className="group relative block h-full min-h-[320px] w-full overflow-hidden rounded-2xl border border-[#DFAC67] bg-[#240614] text-left shadow-xl shadow-[#871647]/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
              >
                <DecorImage
                  src={heroDesign.image}
                  alt={`${heroDesign.title[lang]} — ${heroDesign.subtitle[lang]}`}
                  title={heroDesign.title[lang]}
                  categoryLabel={CATEGORY_LABELS[heroDesign.category][lang]}
                  priority
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] lg:aspect-[16/10]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240614]/90 via-[#240614]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#FFE08A]">
                      <span>{CATEGORY_LABELS[heroDesign.category][lang]}</span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span className="text-[#FDE4D8] tabular-nums">{heroDesign.dimensions}</span>
                    </div>
                    <div className="mt-1 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
                      {heroDesign.title[lang]}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFE08A]/50 bg-[#2B0818]/80 px-3 py-1.5 text-xs font-medium text-[#FFFFFF] backdrop-blur-sm transition-colors group-hover:border-[#FFE08A] group-hover:text-[#FFE08A] whitespace-nowrap shrink-0">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'View Fullscreen' : 'बड़ा देखें'}</span>
                  </span>
                </div>
              </button>
              {heroDesign.video_url && parseVideoUrl(heroDesign.video_url) && (
                <button
                  type="button"
                  onClick={() => handleOpenVideo(heroDesign)}
                  aria-label={
                    lang === 'en'
                      ? `Play video for ${heroDesign.title.en}`
                      : `${heroDesign.title.hi} का वीडियो चलाएं`
                  }
                  className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFE08A] bg-[#871647]/88 text-white shadow-2xl backdrop-blur-xs transition-transform hover:scale-110 hover:bg-[#A81D59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE08A]"
                >
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip below Hero Split */}
          <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-[#DFAC67] bg-gradient-to-r from-[#FFFDFB]/95 via-[#FFF2E4]/95 to-[#FDE2EB]/95 px-6 py-6 shadow-md shadow-[#871647]/12 md:grid-cols-4 md:gap-8">
            <div>
              <a href="#reviews" className="group block">
                <div className="font-display text-3xl font-semibold text-[#871647] group-hover:underline tabular-nums">
                  {totalReviewCount}+
                </div>
                <div className="mt-1 text-xs font-medium text-[#5B2E40]">
                  {lang === 'en'
                    ? 'Customer Written Reviews (4.9★)'
                    : 'ग्राहकों के लिखित रिव्यू (4.9★)'}
                </div>
              </a>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#871647] tabular-nums">
                4
              </div>
              <div className="mt-1 text-xs text-[#5B2E40]">
                {lang === 'en'
                  ? 'Core Verticals: Stage, Mandap, Gate & Car'
                  : 'मुख्य श्रेणियां: स्टेज, मंडप, गेट और कार'}
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#871647] tabular-nums">
                12 hrs
              </div>
              <div className="mt-1 text-xs text-[#5B2E40]">
                {lang === 'en' ? 'Average On-Site Venue Rigging' : 'औसत वेन्यू इंस्टॉलेशन समय'}
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#871647] tabular-nums">
                100%
              </div>
              <div className="mt-1 text-xs text-[#5B2E40]">
                {lang === 'en' ? 'Fresh Florals & Custom Carpentry' : 'ताजे फूल एवं कस्टम कारीगरी'}
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Architectural Marquee Divider */}
        <div
          className="overflow-hidden border-y border-[#D49C4D]/65 bg-gradient-to-r from-[#2B0818] via-[#4A102B] to-[#2B0818] py-3"
          aria-hidden="true"
        >
          <div className="animate-marquee flex w-max items-center gap-8 text-xs tracking-widest text-[#FFE08A]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 whitespace-nowrap">
                <span>JAIMALA STAGE</span>
                <span className="text-[#FFB3CE]">·</span>
                <span>MARIGOLD &amp; FLORAL MANDAP</span>
                <span className="text-[#FFB3CE]">·</span>
                <span>SWAGAT DWAR WELCOME GATE</span>
                <span className="text-[#FFB3CE]">·</span>
                <span>WEDDING CAR DECOR</span>
                <span className="text-[#FFB3CE]">·</span>
                <span>CRYSTAL CHANDELIERS</span>
                <span className="text-[#FFB3CE]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filterable Decoration Gallery Section */}
        <section
          id="gallery"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#DFAC67] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="text-xs font-semibold text-[#871647]">
                {lang === 'en' ? 'Curated Showcase' : 'प्रमुख डिज़ाइन संग्रह'}
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2A0B18] sm:text-4xl">
                {lang === 'en'
                  ? 'Stage, Mandap, Gate & Car Gallery'
                  : 'स्टेज, मंडप, गेट और कार सजावट गैलरी'}
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DFAC67] bg-[#FFFFFF]/90 p-1.5 shadow-sm shadow-[#871647]/10"
              role="tablist"
              aria-label="Filter decoration designs by category"
            >
              {(['all', 'stage', 'mandap', 'gate', 'car'] as DecorCategory[]).map((cat) => {
                const count =
                  cat === 'all'
                    ? publicDesigns.length
                    : cat === 'stage'
                    ? stageCount
                    : cat === 'mandap'
                    ? mandapCount
                    : cat === 'gate'
                    ? gateCount
                    : carCount;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      stopAssistantSpeech();
                      setActiveCategory(cat);
                      if (cat !== 'car') setActiveCarSubCategory('all');
                    }}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647] ${
                      isActive
                        ? 'bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] text-[#FFFFFF] shadow-sm shadow-[#871647]/30'
                        : 'text-[#5B2E40] hover:bg-[#FDE2EB] hover:text-[#2A0B18]'
                    }`}
                  >
                    {CATEGORY_LABELS[cat][lang]}{' '}
                    <span className="ml-1 opacity-80 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dedicated Car-Type Sub-Gallery Filter Bar (shown when Car Decor tab is active) */}
          {activeCategory === 'car' && (
            <div className="mt-6 rounded-2xl border border-[#DFAC67]/85 bg-gradient-to-r from-[#FFF9F2] via-[#FFFFFF] to-[#FDF1F5] p-4 shadow-sm shadow-[#871647]/8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#871647]">
                    {lang === 'en' ? 'Car Model Sub-Galleries' : 'कार के प्रकार के अनुसार अलग गैलरी'}
                  </div>
                  <p className="mt-0.5 text-xs text-[#6B4252]">
                    {lang === 'en'
                      ? 'Choose a car type below. Pricing ranges ₹5,000 – ₹15,000 per car based on floral & drape density.'
                      : 'नीचे से अपनी पसंद की कार चुनें। सजावट की भव्यता के अनुसार रेट ₹5,000 से ₹15,000 प्रति कार।'}
                  </p>
                </div>
                <span className="self-start rounded-full border border-[#DFAC67] bg-[#FFF5E8] px-3 py-1 text-[11px] font-semibold text-[#871647] tabular-nums whitespace-nowrap shrink-0 sm:self-center">
                  ₹5,000 – ₹15,000
                </span>
              </div>

              <div
                className="mt-3 flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label={lang === 'en' ? 'Filter car designs by car model' : 'कार मॉडल के अनुसार फ़िल्टर करें'}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCarSubCategory === 'all'}
                  onClick={() => setActiveCarSubCategory('all')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    activeCarSubCategory === 'all'
                      ? 'border-[#871647] bg-[#871647] text-white shadow-sm shadow-[#871647]/25'
                      : 'border-[#DFAC67]/75 bg-white text-[#5B2E40] hover:border-[#871647] hover:bg-[#FDE2EB]/60 hover:text-[#2A0B18]'
                  }`}
                >
                  {lang === 'en' ? 'All Car Types' : 'सभी कारें'}{' '}
                  <span className="ml-0.5 opacity-80 tabular-nums">({carDesigns.length})</span>
                </button>
                {carSubGalleryGroups.map((group) => {
                  const isSubActive = activeCarSubCategory === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isSubActive}
                      onClick={() => setActiveCarSubCategory(group.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                        isSubActive
                          ? 'border-[#871647] bg-[#871647] text-white shadow-sm shadow-[#871647]/25'
                          : 'border-[#DFAC67]/75 bg-white text-[#5B2E40] hover:border-[#871647] hover:bg-[#FDE2EB]/60 hover:text-[#2A0B18]'
                      }`}
                    >
                      {group.shortLabel[lang]}{' '}
                      <span className="ml-0.5 opacity-80 tabular-nums">({group.items.length})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Render grouped sub-galleries when Car Decor -> All Car Types is active */}
          {(() => {
            const renderDesignCard = (item: CatalogDesign, isHeroBento: boolean) => {
              const hasVideo = Boolean(item.video_url && parseVideoUrl(item.video_url));
              return (
                <article
                  key={item.id}
                  className={`lighting-card-halo group flex flex-col overflow-hidden rounded-2xl border border-[#FFE08A]/70 bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FDEBE2] transition-all hover:border-[#FFE08A] ${
                    isHeroBento ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="relative w-full overflow-hidden bg-[#240614]">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
                    >
                      <DecorImage
                        src={item.image}
                        alt={`${item.title[lang]} — ${item.subtitle[lang]}`}
                        title={item.title[lang]}
                        categoryLabel={CATEGORY_LABELS[item.category][lang]}
                        className={`w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                          isHeroBento ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240614]/75 via-transparent to-transparent opacity-75 transition-opacity group-hover:opacity-95" />
                      <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#FFE08A]/50 bg-[#2B0818]/80 px-3 py-1.5 text-xs font-medium text-[#FFFFFF] backdrop-blur-sm">
                        <Expand className="h-3.5 w-3.5 text-[#FFE08A]" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Inspect' : 'ज़ूम करें'}</span>
                      </span>
                    </button>

                    {hasVideo && (
                      <button
                        type="button"
                        onClick={() => handleOpenVideo(item)}
                        aria-label={
                          lang === 'en'
                            ? `Play video for ${item.title.en}`
                            : `${item.title.hi} का वीडियो चलाएं`
                        }
                        className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFE08A] bg-[#871647]/88 text-white shadow-xl backdrop-blur-xs transition-transform hover:scale-110 hover:bg-[#A81D59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE08A]"
                      >
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Zero-Pill Metadata Line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B4252]">
                        <span className="font-semibold text-[#871647]">
                          {item.category === 'car'
                            ? CAR_SUB_CATEGORIES.find((g) => g.id === getCarSubCategory(item))
                                ?.shortLabel[lang] || CATEGORY_LABELS[item.category][lang]
                            : CATEGORY_LABELS[item.category][lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.dimensions}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-medium text-[#2A0B18]">
                          {item.startingPrice}{' '}
                          {item.category === 'stage'
                            ? lang === 'en'
                              ? 'per stage'
                              : 'प्रति स्टेज'
                            : item.category === 'mandap'
                            ? lang === 'en'
                              ? 'per mandap'
                              : 'प्रति मंडप'
                            : item.category === 'gate'
                            ? lang === 'en'
                              ? 'per gate'
                              : 'प्रति गेट'
                            : lang === 'en'
                            ? 'per car'
                            : 'प्रति कार'}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl font-semibold text-[#2A0B18]">
                          {item.title[lang]}
                        </h3>
                        <span className="font-mono text-[10px] text-[#8C5B6C]">
                          ID: {item.id}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#6B4252]">{item.subtitle[lang]}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#4C2434]">
                        {item.description[lang]}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#ECC28E] pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="text-xs font-medium text-[#5B2E40] transition-colors hover:text-[#2A0B18] whitespace-nowrap shrink-0"
                        >
                          {lang === 'en' ? 'View Details' : 'विवरण देखें'}
                        </button>
                        {hasVideo && (
                          <button
                            type="button"
                            onClick={() => handleOpenVideo(item)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#187250]/45 bg-[#EDF8F3] px-2.5 py-0.5 text-[11px] font-bold text-[#187250] transition-colors hover:bg-[#187250] hover:text-white whitespace-nowrap shrink-0"
                          >
                            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                            <span>{lang === 'en' ? 'Play Video' : 'वीडियो देखें'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleReadDesign(item)}
                          aria-label={
                            lang === 'en'
                              ? `Listen to ${item.title.en}`
                              : `${item.title.hi} सुनें`
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[#DFAC67] bg-[#FFF5ED] px-2 py-0.5 text-[11px] font-bold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB] whitespace-nowrap shrink-0"
                        >
                          <Volume2 className="h-3 w-3" aria-hidden="true" />
                          <span>{lang === 'en' ? 'Listen' : 'सुनें'}</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectDesignForQuote(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#871647] transition-colors hover:text-[#660F35] whitespace-nowrap shrink-0"
                      >
                        <span>{lang === 'en' ? 'Select for Quote' : 'बुकिंग के लिए चुनें'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            };

            if (activeCategory === 'car' && activeCarSubCategory === 'all') {
              return (
                <div className="lighting-backdrop mt-10 border border-[#D49C4D]/55 p-5 shadow-2xl shadow-[#240614]/30 sm:p-7 lg:p-8">
                  <div className="lighting-fairy-dots" aria-hidden="true" />
                  <div className="relative z-10 space-y-12">
                    {carSubGalleryGroups.map((group) => {
                      const prices = group.items
                        .map((it) => it.price ?? parseNumericPrice(it.startingPrice))
                        .filter((n) => n > 0);
                      const minP = prices.length ? Math.min(...prices) : 5000;
                      const maxP = prices.length ? Math.max(...prices) : 5000;
                      const priceSpan =
                        minP === maxP
                          ? `₹${minP.toLocaleString('en-IN')}`
                          : `₹${minP.toLocaleString('en-IN')} – ₹${maxP.toLocaleString('en-IN')}`;
                      return (
                        <div
                          key={group.id}
                          id={`car-subgallery-${group.id}`}
                          className="scroll-mt-24"
                        >
                          <div className="flex flex-col justify-between gap-2 border-b border-[#FFE08A]/35 pb-3 sm:flex-row sm:items-end">
                            <div>
                              <h3 className="font-display text-2xl font-semibold text-[#FFF7E8] sm:text-3xl">
                                {group.label[lang]}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#F5D3E0] sm:text-sm">
                                {group.description[lang]}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 text-xs font-medium text-[#FFE08A] tabular-nums whitespace-nowrap shrink-0">
                              <span>
                                {group.items.length}{' '}
                                {lang === 'en'
                                  ? group.items.length === 1
                                    ? 'Design'
                                    : 'Designs'
                                  : 'डिज़ाइन'}
                              </span>
                              <span aria-hidden="true" className="text-[#FFE08A]/50">·</span>
                              <span className="font-semibold text-[#FFFFFF]">{priceSpan}</span>
                            </div>
                          </div>

                          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                            {group.items.map((item) => renderDesignCard(item, false))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <div className="lighting-backdrop mt-10 border border-[#D49C4D]/55 p-5 shadow-2xl shadow-[#240614]/30 sm:p-7 lg:p-8">
                <div className="lighting-fairy-dots" aria-hidden="true" />
                <div className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {filteredItems.map((item, idx) =>
                    renderDesignCard(item, activeCategory === 'all' && idx === 0)
                  )}
                </div>
              </div>
            );
          })()}
        </section>

        {/* Craftsmanship Pillars + Adjacent Client Proof (Velvet Royal Wine-Plum & Champagne-Gold Contrast Band) */}
        <section
          id="craftsmanship"
          className="border-y border-[#D49C4D]/60 bg-gradient-to-br from-[#2B0818] via-[#420D25] to-[#260615] py-16 text-[#FFF6F2] lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-medium text-[#FFE08A]">
                {lang === 'en' ? 'Four Core Disciplines' : 'सजावट के चार मुख्य स्तंभ'}
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-balance text-[#FFFFFF] sm:text-4xl">
                {lang === 'en'
                  ? 'Engineered for Grandeur & Timely Handover'
                  : 'भव्यता और समय पर पूर्ण निर्माण की गारंटी'}
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#FFE08A]/25 pt-10 md:grid-cols-2 lg:grid-cols-4">
              {CATEGORY_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex flex-col justify-between">
                  <div>
                    <div className="font-display text-2xl font-semibold text-[#FFE08A] tabular-nums">
                      {pillar.number}.
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#FFFFFF]">
                      {pillar.title[lang]}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#FADAE6]">
                      {pillar.summary[lang]}
                    </p>
                    <div className="mt-4 text-xs text-[#E8B7C9]">{pillar.specs[lang]}</div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleCategoryJump(pillar.category)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFE08A] transition-colors hover:text-[#FFF0BD] whitespace-nowrap shrink-0"
                    >
                      <span>
                        {lang === 'en'
                          ? `Filter ${CATEGORY_LABELS[pillar.category].en}`
                          : `${CATEGORY_LABELS[pillar.category].hi} देखें`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Adjacent Attributable Testimonials */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#FFE08A]/25 pt-12 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#B87D3B]/60 bg-gradient-to-b from-[#52122F] to-[#360A1E] p-6 shadow-md shadow-black/25 sm:p-8"
                >
                  <p className="font-display text-xl leading-relaxed text-[#FFFFFF]">
                    “{t.quote[lang]}”
                  </p>
                  <footer className="mt-6 border-t border-[#FFE08A]/20 pt-4">
                    <div className="text-sm font-semibold text-[#FFE08A]">{t.name}</div>
                    <div className="mt-0.5 text-xs text-[#F3CBD9]">{t.role[lang]}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Written Reviews Section (500+ Verified Count + Interactive Review Form) */}
        <section
          id="reviews"
          className="border-b border-[#DFAC67] bg-gradient-to-b from-[#FFF4EC] via-[#FDEBE2] to-[#FCE2EC]/70 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#DFAC67] pb-8 lg:flex-row lg:items-end">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-[#871647]">
                  {lang === 'en' ? 'Customer Reviews & Feedback' : 'ग्राहक रिव्यू एवं अनुभव'}
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2A0B18] sm:text-4xl">
                  {lang === 'en'
                    ? `${totalReviewCount}+ Happy Customer Reviews`
                    : `${totalReviewCount}+ संतुष्ट ग्राहकों के लिखित रिव्यू`}
                </h2>
                <p className="mt-2 max-w-2xl text-sm font-medium text-[#5B2E40]">
                  {lang === 'en'
                    ? 'Every family can share their written review below. Read verified feedback across stage, mandap, welcome gate, and car decoration.'
                    : 'प्रत्येक ग्राहक नीचे अपना लिखित रिव्यू दे सकते हैं। स्टेज, मंडप, स्वागत गेट और कार सजावट पर ग्राहकों के वास्तविक अनुभव पढ़ें।'}
                </p>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      const preset = voicePresets.find((p) => p.id === 'reviews');
                      if (preset) {
                        requestVoiceRead(
                          lang === 'hi' ? preset.labelHi : preset.labelEn,
                          lang === 'hi' ? preset.textHi : preset.textEn
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFAC67] bg-[#FFFFFF]/90 px-3 py-1 text-xs font-bold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Listen to Reviews Summary' : 'रिव्यू सारांश सुनें'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-[#DFAC67] bg-[#FFFFFF]/90 px-5 py-4 shadow-sm shadow-[#871647]/10">
                <div>
                  <div className="font-display text-3xl font-bold text-[#871647] tabular-nums">
                    {totalReviewCount}+
                  </div>
                  <div className="text-xs font-semibold text-[#5B2E40]">
                    {lang === 'en' ? 'Written Reviews' : 'कुल लिखित रिव्यू'}
                  </div>
                </div>
                <div className="h-10 w-px bg-[#DFAC67]" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-3xl font-bold text-[#2A0B18] tabular-nums">
                      4.9
                    </span>
                    <div className="flex items-center gap-0.5 text-[#D49C4D]" aria-label="4.9 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-[#5B2E40]">
                    {lang === 'en' ? 'Average Rating' : 'औसत रेटिंग'}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left: Filterable Written Reviews Feed */}
              <div className="lg:col-span-7">
                <div
                  className="mb-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DFAC67] bg-[#FFFFFF]/90 p-1.5 shadow-sm shadow-[#871647]/10"
                  role="tablist"
                  aria-label="Filter customer reviews by category"
                >
                  {(
                    [
                      { key: 'all', en: 'All Reviews', hi: 'सभी रिव्यू' },
                      { key: 'full', en: 'Full Package', hi: 'फुल पैकेज' },
                      { key: 'stage', en: 'Stage', hi: 'स्टेज' },
                      { key: 'mandap', en: 'Mandap', hi: 'मंडप' },
                      { key: 'gate', en: 'Welcome Gate', hi: 'गेट' },
                      { key: 'car', en: 'Car', hi: 'कार' },
                    ] as const
                  ).map((tab) => {
                    const active = reviewFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setReviewFilter(tab.key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] text-[#FFFFFF] shadow-sm'
                            : 'text-[#5B2E40] hover:bg-[#FDE2EB] hover:text-[#2A0B18]'
                        }`}
                      >
                        {tab[lang]}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {filteredReviews.map((review) => {
                    const categoryText =
                      review.category === 'full'
                        ? lang === 'en'
                          ? 'Full Package'
                          : 'संपूर्ण पैकेज'
                        : CATEGORY_LABELS[review.category][lang];
                    return (
                      <article
                        key={review.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FDEBE2] p-5 shadow-sm shadow-[#871647]/10"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className="flex items-center gap-0.5 text-[#D49C4D]"
                              aria-label={`${review.rating} out of 5 stars`}
                            >
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`h-3.5 w-3.5 ${
                                    star <= review.rating ? 'fill-current' : 'opacity-25'
                                  }`}
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                            <span className="text-[11px] font-semibold text-[#871647]">
                              {categoryText}
                            </span>
                          </div>

                          <p className="mt-3 text-sm font-medium leading-relaxed text-[#2A0B18]">
                            “{review.reviewText}”
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#ECC28E] pt-3 text-xs">
                          <div>
                            <div className="font-bold text-[#2A0B18]">{review.name}</div>
                            <div className="text-[#6B4252]">{review.city}</div>
                          </div>
                          <span className="font-medium text-[#7B4D5F] tabular-nums">
                            {review.dateLabel}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Right: Write a Customer Review Form */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FDEBE2] p-6 shadow-md shadow-[#871647]/12 sm:p-7">
                  <div className="text-xs font-bold text-[#871647]">
                    {lang === 'en' ? 'Share Your Experience' : 'अपना अनुभव लिखें'}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#2A0B18]">
                    {lang === 'en' ? 'Write a Customer Review' : 'अपना लिखित रिव्यू दर्ज करें'}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#5B2E40]">
                    {lang === 'en'
                      ? 'Every customer can write their honest feedback about our stage, mandap, gate, or car decor.'
                      : 'प्रत्येक ग्राहक हमारे स्टेज, मंडप, गेट या कार सजावट पर अपना लिखित रिव्यू साझा कर सकते हैं।'}
                  </p>

                  {reviewSubmittedSuccess && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#187250]/40 bg-[#EDF8F3] px-3.5 py-2.5 text-xs font-bold text-[#187250]">
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'en'
                          ? 'Thank you! Your written review has been published above.'
                          : 'धन्यवाद! आपका लिखित रिव्यू सफलतापूर्वक प्रकाशित हो गया है।'}
                      </span>
                    </div>
                  )}

                  {reviewError && (
                    <div
                      role="alert"
                      className="mt-4 rounded-lg border border-[#B94A3E]/40 bg-[#FDF0EE] px-3.5 py-2.5 text-xs font-bold text-[#8B2E24]"
                    >
                      {reviewError}
                    </div>
                  )}

                  <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4" noValidate>
                    <div>
                      <span className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Your Rating *' : 'आपकी रेटिंग *'}
                      </span>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setReviewForm((prev) => ({ ...prev, rating: star }))
                            }
                            aria-label={`${star} star rating`}
                            className="rounded p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#871647]"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                star <= reviewForm.rating
                                  ? 'fill-[#D49C4D] text-[#D49C4D]'
                                  : 'text-[#C98E6B]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-xs font-bold text-[#871647] tabular-nums">
                          {reviewForm.rating}/5
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="review-name" className="block text-xs font-bold text-[#4C2434]">
                          {lang === 'en' ? 'Your Name *' : 'आपका नाम *'}
                        </label>
                        <input
                          id="review-name"
                          type="text"
                          required
                          value={reviewForm.name}
                          onChange={(e) =>
                            setReviewForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder={lang === 'en' ? 'e.g. Rahul Sharma' : 'उदा. राहुल शर्मा'}
                          className="mt-1 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3 py-2 text-sm font-semibold text-[#2A0B18] placeholder:font-normal placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="review-city" className="block text-xs font-bold text-[#4C2434]">
                          {lang === 'en' ? 'City / Event' : 'शहर / समारोह'}
                        </label>
                        <input
                          id="review-city"
                          type="text"
                          value={reviewForm.city}
                          onChange={(e) =>
                            setReviewForm((prev) => ({ ...prev, city: e.target.value }))
                          }
                          placeholder={lang === 'en' ? 'e.g. Patna Wedding' : 'उदा. पटना विवाह'}
                          className="mt-1 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3 py-2 text-sm font-semibold text-[#2A0B18] placeholder:font-normal placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="review-category" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Decor Service Used' : 'सजावट श्रेणी चुनें'}
                      </label>
                      <select
                        id="review-category"
                        value={reviewForm.category}
                        onChange={(e) =>
                          setReviewForm((prev) => ({
                            ...prev,
                            category: e.target.value as 'stage' | 'mandap' | 'gate' | 'car' | 'full',
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3 py-2 text-sm font-semibold text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                      >
                        <option value="full">
                          {lang === 'en' ? 'Full Package (Stage + Mandap + Gate + Car)' : 'संपूर्ण पैकेज'}
                        </option>
                        <option value="stage">
                          {lang === 'en' ? 'Stage Decor (₹15,000)' : 'स्टेज सजावट (₹15,000)'}
                        </option>
                        <option value="mandap">
                          {lang === 'en' ? 'Mandap Decor (₹10,000)' : 'मंडप सजावट (₹10,000)'}
                        </option>
                        <option value="gate">
                          {lang === 'en' ? 'Welcome Gate (₹10,000)' : 'स्वागत गेट (₹10,000)'}
                        </option>
                        <option value="car">
                          {lang === 'en' ? 'Car Decor (₹5,000)' : 'कार सजावट (₹5,000)'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="review-text" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Written Review *' : 'आपका लिखित रिव्यू *'}
                      </label>
                      <textarea
                        id="review-text"
                        rows={3}
                        required
                        value={reviewForm.reviewText}
                        onChange={(e) =>
                          setReviewForm((prev) => ({ ...prev, reviewText: e.target.value }))
                        }
                        placeholder={
                          lang === 'en'
                            ? 'Write about flower quality, setup finishing, team behavior, and timing...'
                            : 'फूलों की गुणवत्ता, सजावट की फिनिशिंग, टीम के व्यवहार और समयबद्धता के बारे में लिखें...'
                        }
                        className="mt-1 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3 py-2 text-sm font-semibold text-[#2A0B18] placeholder:font-normal placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-5 py-3 text-sm font-bold text-[#FFFFFF] shadow-md shadow-[#871647]/30 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
                    >
                      {lang === 'en' ? 'Publish Written Review' : 'लिखित रिव्यू सबमिट करें'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Package Estimator & Custom Quote Form */}
        <section
          id="inquiry"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Interactive Stage + Mandap + Gate + Car Package Estimator */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FDEBE2] p-6 shadow-md shadow-[#871647]/12 sm:p-8 lg:col-span-5">
              <div>
                <div className="text-xs font-semibold text-[#871647]">
                  {lang === 'en' ? 'Combo Package Planner' : 'पैकेज अनुमान कैलकुलेटर'}
                </div>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#2A0B18]">
                  {lang === 'en'
                    ? 'Estimate Your Wedding Setup'
                    : 'अपनी सजावट का अनुमानित बजट देखें'}
                </h2>
                <p className="mt-2 text-sm text-[#6B4252]">
                  {lang === 'en'
                    ? 'Select the structures you need. Booking the complete 4-item wedding package gives an automatic ₹6,000 combo savings.'
                    : 'अपनी आवश्यकता के अनुसार स्टेज, मंडप, गेट और कार चुनें। चारों एक साथ बुक करने पर ₹6,000 की बचत मिलती है।'}
                </p>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      const preset = voicePresets.find((p) => p.id === 'pricing');
                      if (preset) {
                        requestVoiceRead(
                          lang === 'hi' ? preset.labelHi : preset.labelEn,
                          lang === 'hi' ? preset.textHi : preset.textEn
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFAC67] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Listen to Package Prices' : 'पैकेज कीमतें सुनें'}</span>
                  </button>
                </div>

                <div className="mt-6 space-y-3">
                  {BUNDLE_OPTIONS.map((option) => {
                    const checked = bundleSelection[option.key];
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => toggleBundleItem(option.key)}
                        aria-pressed={checked}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647] ${
                          checked
                            ? 'border-[#A81D59]/75 bg-gradient-to-r from-[#FFF0F4] to-[#FDE2EB]'
                            : 'border-[#E6B97D] bg-[#FFFFFF]/85 hover:border-[#A81D59]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#871647] bg-gradient-to-br from-[#871647] to-[#A81D59] text-[#FFFFFF]'
                                : 'border-[#C98E6B] bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          </span>
                          <span className="text-sm font-medium text-[#2A0B18]">
                            {option.label[lang]}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-[#871647] tabular-nums">
                          {formatINR(option.basePrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 border-t border-[#DFAC67] pt-6">
                <div className="flex items-center justify-between text-xs text-[#6B4252]">
                  <span>{lang === 'en' ? 'Combo Savings' : 'कॉम्बो छूट'}</span>
                  <span className="font-semibold text-[#187250] tabular-nums">
                    -{formatINR(comboDiscount)}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#4C2434]">
                    {lang === 'en' ? 'Estimated Starting Total' : 'अनुमानित शुरुआती कुल'}
                  </span>
                  <span className="font-display text-3xl font-semibold text-[#2A0B18] tabular-nums">
                    {formatINR(finalBundleEstimate)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#7B4D5F]">
                  {lang === 'en'
                    ? 'Final pricing depends on venue dimensions and seasonal flower availability.'
                    : 'अंतिम मूल्य वेन्यू के आकार और मौसमी फूलों के चयन पर निर्भर करता है।'}
                </p>
              </div>
            </div>

            {/* Right: Validated Booking & Consultation Form */}
            <div className="rounded-2xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FDEBE2] p-6 font-bold shadow-md shadow-[#871647]/12 sm:p-8 lg:col-span-7">
              <div className="text-xs font-bold text-[#871647]">
                {lang === 'en' ? 'Booking Inquiry' : 'बुकिंग एवं कोटेशन फॉर्म'}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0B18]">
                  {lang === 'en'
                    ? 'Request a Custom Venue Quote'
                    : 'अपने वेन्यू के लिए कस्टम कोट्स प्राप्त करें'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const preset = voicePresets.find((p) => p.id === 'booking');
                    if (preset) {
                      requestVoiceRead(
                        lang === 'hi' ? preset.labelHi : preset.labelEn,
                        lang === 'hi' ? preset.textHi : preset.textEn
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFAC67] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB]"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Booking Guide' : 'बुकिंग निर्देश सुनें'}</span>
                </button>
              </div>

              {selectedDesignTitle && !submittedQuote && (
                <div className="mt-4 flex items-center justify-between rounded-lg border border-[#A81D59]/40 bg-[#FDE4EE]/80 px-4 py-2.5 text-xs font-bold text-[#2A0B18]">
                  <span>
                    {lang === 'en' ? 'Selected reference:' : 'चयनित डिज़ाइन:'}{' '}
                    <strong className="font-bold text-[#871647]">{selectedDesignTitle}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedDesignTitle('')}
                    className="font-bold text-[#6B4252] hover:text-[#2A0B18]"
                  >
                    {lang === 'en' ? 'Clear' : 'हटाएं'}
                  </button>
                </div>
              )}

              {submittedQuote ? (
                (() => {
                  const whatsappText = buildWhatsAppMessage(submittedQuote);
                  const emailSubject = buildEmailSubject(submittedQuote);
                  const emailBody = buildEmailBody(submittedQuote);
                  const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    whatsappText
                  )}`;
                  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    BUSINESS_EMAIL
                  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
                  const mailtoUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
                    emailSubject
                  )}&body=${encodeURIComponent(emailBody)}`;

                  return (
                    <div className="mt-8 rounded-xl border border-[#A81D59]/45 bg-[#FFF0F4] p-6 font-bold">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#871647] to-[#A81D59] text-[#FFFFFF]">
                            <Check className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="font-display text-2xl font-bold text-[#2A0B18]">
                              {lang === 'en'
                                ? 'Booking Request Received'
                                : 'आपकी बुकिंग रिक्वेस्ट सेव हो गई है'}
                            </h3>
                            <p className="mt-0.5 text-xs font-bold text-[#5B2E40]">
                              {submittedQuote.adminEmailStatus === 'sent' &&
                              submittedQuote.customerEmailStatus === 'sent'
                                ? lang === 'en'
                                  ? `Confirmation sent to both ${BUSINESS_EMAIL} and ${submittedQuote.email}.`
                                  : `${BUSINESS_EMAIL} और ${submittedQuote.email} दोनों पर ईमेल सफलतापूर्वक भेजा गया।`
                                : submittedQuote.adminEmailStatus === 'sent'
                                ? lang === 'en'
                                  ? `Admin email sent to ${BUSINESS_EMAIL}. Customer confirmation email could not be delivered.`
                                  : `${BUSINESS_EMAIL} पर ईमेल भेज दिया गया है। ग्राहक पुष्टि ईमेल में समस्या आई।`
                                : !submittedQuote.smtpConfigured
                                ? lang === 'en'
                                  ? `Saved safely in Admin Dashboard. Gmail SMTP password is not configured yet — you can also send directly via WhatsApp or Gmail below.`
                                  : `आपकी बुकिंग एडमिन डैशबोर्ड में सुरक्षित सेव हो गई है। Gmail SMTP पासवर्ड सेट न होने के कारण नीचे WhatsApp/Gmail से भी तुरंत भेजें।`
                                : lang === 'en'
                                ? `Saved safely in Admin Dashboard, but automatic Gmail sending failed. Please use WhatsApp or Gmail button below.`
                                : `आपकी बुकिंग सुरक्षित सेव हो गई है, लेकिन ईमेल भेजने में त्रुटि आई। कृपया नीचे WhatsApp या Gmail बटन का उपयोग करें।`}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-lg border border-[#DFAC67] bg-white px-3 py-1 font-mono text-xs font-bold text-[#871647]">
                          {submittedQuote.bookingId}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        <span
                          className={`rounded-full px-2.5 py-0.5 ${
                            submittedQuote.adminEmailStatus === 'sent'
                              ? 'bg-[#EDF8F3] text-[#187250]'
                              : 'bg-[#FDF0EE] text-[#8B2E24]'
                          }`}
                        >
                          {lang === 'en' ? 'Admin Email: ' : 'एडमिन ईमेल: '}
                          {submittedQuote.adminEmailStatus === 'sent'
                            ? 'Sent'
                            : submittedQuote.adminEmailStatus === 'not_configured'
                            ? 'SMTP Pending Setup'
                            : 'Failed (Saved)'}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 ${
                            submittedQuote.customerEmailStatus === 'sent'
                              ? 'bg-[#EDF8F3] text-[#187250]'
                              : 'bg-[#FDF0EE] text-[#8B2E24]'
                          }`}
                        >
                          {lang === 'en' ? 'Customer Email: ' : 'ग्राहक ईमेल: '}
                          {submittedQuote.customerEmailStatus === 'sent'
                            ? 'Sent'
                            : submittedQuote.customerEmailStatus === 'not_configured'
                            ? 'SMTP Pending Setup'
                            : 'Failed'}
                        </span>
                      </div>

                      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#DFAC67] pt-4 text-sm font-bold sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                          <dt className="text-xs font-bold text-[#6B4252]">
                            {lang === 'en' ? 'Client' : 'नाम'}
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#2A0B18]">
                            {submittedQuote.name}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold text-[#6B4252]">
                            {lang === 'en' ? 'Mobile' : 'मोबाइल'}
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#2A0B18] tabular-nums">
                            {submittedQuote.phone}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold text-[#6B4252]">
                            {lang === 'en' ? 'Email' : 'ईमेल'}
                          </dt>
                          <dd className="mt-0.5 truncate font-bold text-[#2A0B18]">
                            {submittedQuote.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold text-[#6B4252]">
                            {lang === 'en' ? 'Event Type / Date' : 'कार्यक्रम / तारीख'}
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#2A0B18] tabular-nums">
                            {submittedQuote.eventType} · {submittedQuote.eventDate}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold text-[#6B4252]">
                            {lang === 'en' ? 'Decor Scope' : 'सजावट श्रेणी'}
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#871647]">
                            {submittedQuote.decorType}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold text-[#6B4252]">
                            {lang === 'en' ? 'Estimated Budget' : 'अनुमानित बजट'}
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#2A0B18] tabular-nums">
                            {submittedQuote.estimatedBudget}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 rounded-lg border border-[#E6B97D] bg-[#FFFFFF]/90 p-4">
                        <div className="text-xs font-bold text-[#871647]">
                          {lang === 'en' ? 'Admin Email Preview' : 'एडमिन ईमेल पूर्वावलोकन'}
                        </div>
                        <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap font-sans text-xs font-bold leading-relaxed text-[#2A0B18]">
                          {emailBody}
                        </pre>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#187250] px-4 py-3 text-sm font-bold text-[#FFFFFF] shadow-sm transition-all hover:brightness-110"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {lang === 'en'
                              ? 'Send on WhatsApp · 8809935773'
                              : 'WhatsApp पर भेजें · 8809935773'}
                          </span>
                        </a>
                        <a
                          href={gmailComposeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-4 py-3 text-sm font-bold text-[#FFFFFF] shadow-sm transition-all hover:brightness-110"
                        >
                          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {lang === 'en' ? 'Open Gmail Copy' : 'Gmail से भी भेजें'}
                          </span>
                        </a>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoUrl}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFAC67] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#2A0B18] transition-colors hover:border-[#871647] hover:text-[#871647]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'en' ? 'Default Email App' : 'ईमेल ऐप खोलें'}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyQuoteDetails(emailBody)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFAC67] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#2A0B18] transition-colors hover:border-[#871647] hover:text-[#871647]"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {copiedMessage
                              ? lang === 'en'
                                ? 'Copied'
                                : 'कॉपी हो गया'
                              : lang === 'en'
                                ? 'Copy Message'
                                : 'संदेश कॉपी करें'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedQuote(null);
                            setCopiedMessage(false);
                            setFormState((prev) => ({ ...prev, notes: '' }));
                          }}
                          className="rounded-lg border border-[#DFAC67] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#2A0B18] transition-colors hover:border-[#871647] hover:text-[#871647]"
                        >
                          {lang === 'en' ? 'Submit Another Inquiry' : 'एक और अनुरोध भेजें'}
                        </button>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4 font-bold" noValidate>
                  {/* Hidden honeypot field to block automated spam bots */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState.website}
                    onChange={(e) => setFormState((prev) => ({ ...prev, website: e.target.value }))}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#B94A3E]/40 bg-[#FDF0EE] px-4 py-2.5 text-xs font-bold text-[#8B2E24]"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-name" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Customer Full Name *' : 'ग्राहक का पूरा नाम *'}
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder={lang === 'en' ? 'e.g. Aarav Sharma' : 'उदा. आरव शर्मा'}
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="client-phone" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Mobile Number *' : 'मोबाइल नंबर *'}
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-email" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Email Address *' : 'ईमेल पता *'}
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="event-type" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Event Type *' : 'कार्यक्रम का प्रकार *'}
                      </label>
                      <select
                        id="event-type"
                        value={formState.eventType}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, eventType: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                      >
                        {EVENT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="decor-scope" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Decoration Category' : 'सजावट श्रेणी'}
                      </label>
                      <select
                        id="decor-scope"
                        value={formState.decorType}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, decorType: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                      >
                        <option value="Full Package (Stage + Mandap + Gate + Car)">
                          {lang === 'en'
                            ? 'Full Package (Stage + Mandap + Gate + Car)'
                            : 'संपूर्ण पैकेज (स्टेज + मंडप + गेट + कार)'}
                        </option>
                        <option value="Stage Decoration Only">
                          {lang === 'en' ? 'Stage Decoration Only' : 'केवल स्टेज सजावट'}
                        </option>
                        <option value="Mandap Decoration Only">
                          {lang === 'en' ? 'Mandap Decoration Only' : 'केवल मंडप सजावट'}
                        </option>
                        <option value="Welcome Gate Decoration Only">
                          {lang === 'en' ? 'Welcome Gate Decoration Only' : 'केवल स्वागत गेट सजावट'}
                        </option>
                        <option value="Car Decoration Only">
                          {lang === 'en' ? 'Car Decoration Only' : 'केवल कार सजावट'}
                        </option>
                        {selectedDesignTitle &&
                          ![
                            'Full Package (Stage + Mandap + Gate + Car)',
                            'Stage Decoration Only',
                            'Mandap Decoration Only',
                            'Welcome Gate Decoration Only',
                            'Car Decoration Only',
                          ].includes(formState.decorType) && (
                            <option value={formState.decorType}>{formState.decorType}</option>
                          )}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="selected-design-input" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Selected Design Name' : 'चयनित डिज़ाइन का नाम'}
                      </label>
                      <input
                        id="selected-design-input"
                        type="text"
                        value={selectedDesignTitle}
                        onChange={(e) => setSelectedDesignTitle(e.target.value)}
                        placeholder={
                          lang === 'en'
                            ? 'Pick from gallery or type name'
                            : 'गैलरी से चुनें या नाम लिखें'
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="event-date" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Event Date *' : 'कार्यक्रम की तारीख *'}
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        required
                        value={formState.eventDate}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, eventDate: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] focus:border-[#871647] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="estimated-budget" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Estimated Budget' : 'अनुमानित बजट'}
                      </label>
                      <input
                        id="estimated-budget"
                        type="text"
                        value={formState.estimatedBudget}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, estimatedBudget: e.target.value }))
                        }
                        placeholder={formatINR(finalBundleEstimate)}
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="event-venue" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'Event Venue / Address' : 'वेन्यू / पूरा पता'}
                      </label>
                      <input
                        id="event-venue"
                        type="text"
                        value={formState.venue}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, venue: e.target.value }))
                        }
                        placeholder={
                          lang === 'en'
                            ? 'e.g. Royal Lawn / Marriage Hall'
                            : 'उदा. रॉयल लॉन / बैंक्वेट हॉल'
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="event-city" className="block text-xs font-bold text-[#4C2434]">
                        {lang === 'en' ? 'City' : 'शहर'}
                      </label>
                      <input
                        id="event-city"
                        type="text"
                        value={formState.city}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, city: e.target.value }))
                        }
                        placeholder={lang === 'en' ? 'e.g. Patna / Gaya / Lucknow' : 'उदा. पटना / गया / लखनऊ'}
                        className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="decor-notes" className="block text-xs font-bold text-[#4C2434]">
                      {lang === 'en'
                        ? 'Additional Requirements / Theme Notes'
                        : 'अतिरिक्त आवश्यकताएँ या थीम विवरण'}
                    </label>
                    <textarea
                      id="decor-notes"
                      rows={3}
                      value={formState.notes}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder={
                        lang === 'en'
                          ? 'Preferred floral colors (marigold, red rose, pastel), indoor or outdoor lawn...'
                          : 'पसंदीदा फूलों के रंग (गेंदा, लाल गुलाब, पेस्टल), इनडोर या लॉन वेन्यू...'
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#E2B274] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#2A0B18] placeholder:font-semibold placeholder:text-[#966879] focus:border-[#871647] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-bold text-[#5B2E40]">
                      <a
                        href={BUSINESS_TEL_HREF}
                        className="inline-flex items-center gap-1.5 font-bold hover:text-[#871647] tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#871647]" aria-hidden="true" />
                        <span>{BUSINESS_PHONE_DISPLAY}</span>
                      </a>
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-[#187250] hover:underline tabular-nums"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp: 8809935773</span>
                      </a>
                      <a
                        href={quickMailtoUrl}
                        className="inline-flex items-center gap-1.5 font-bold hover:text-[#871647]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#871647]" aria-hidden="true" />
                        <span>{BUSINESS_EMAIL}</span>
                      </a>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="rounded-lg bg-gradient-to-r from-[#871647] via-[#A81D59] to-[#6B1037] px-6 py-3 text-sm font-bold text-[#FFFFFF] shadow-md shadow-[#871647]/30 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
                    >
                      {isSubmitting
                        ? lang === 'en'
                          ? 'Submitting & Sending Email...'
                          : 'बुकिंग और ईमेल भेजा जा रहा है...'
                        : lang === 'en'
                          ? 'Confirm Booking & Send Email'
                          : 'बुकिंग सबमिट करें और ईमेल भेजें'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DFAC67] bg-gradient-to-r from-[#F9CBBF] via-[#FDE2C5] to-[#F6C2D4] py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="font-display text-xl font-semibold text-[#2A0B18]">
              JAL EVENTS
            </div>
            <p className="mt-1 text-xs text-[#5B2E40]">
              {lang === 'en'
                ? 'Custom Wedding Stage, Mandap, Welcome Gate & Car Decoration'
                : 'विवाह स्टेज, मंडप, स्वागत गेट और कार सजावट विशेषज्ञ'}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#4C2434]">
              <a
                href={BUSINESS_TEL_HREF}
                className="inline-flex items-center gap-1 hover:text-[#871647] tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#871647]" aria-hidden="true" />
                <span>{BUSINESS_PHONE_DISPLAY}</span>
              </a>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#187250] hover:underline tabular-nums"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp: 8809935773</span>
              </a>
              <a
                href={quickMailtoUrl}
                className="inline-flex items-center gap-1 hover:text-[#871647]"
              >
                <Mail className="h-3.5 w-3.5 text-[#871647]" aria-hidden="true" />
                <span>{BUSINESS_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#4C2434]">
            <button
              type="button"
              onClick={() => handleCategoryJump('stage')}
              className="hover:text-[#871647]"
            >
              {lang === 'en' ? 'Stage Designs' : 'स्टेज डिज़ाइन'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('mandap')}
              className="hover:text-[#871647]"
            >
              {lang === 'en' ? 'Mandap Designs' : 'मंडप डिज़ाइन'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('gate')}
              className="hover:text-[#871647]"
            >
              {lang === 'en' ? 'Gate Designs' : 'गेट डिज़ाइन'}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('car')}
              className="hover:text-[#871647]"
            >
              {lang === 'en' ? 'Car Designs' : 'कार डिज़ाइन'}
            </button>
            <span className="text-[#6B4252]">© 2026 JAL EVENTS</span>
            <button
              type="button"
              onClick={() => {
                stopAssistantSpeech();
                setAdminOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-[#DFAC67] bg-[#FFF5ED]/80 px-2.5 py-1 text-[11px] font-semibold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Admin' : 'एडमिन'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Fullscreen Lightbox Viewer */}
      <LightboxModal
        item={lightboxItem}
        lang={lang}
        videoUrl={lightboxItem?.video_url}
        onPlayVideo={lightboxItem ? () => handleOpenVideo(lightboxItem) : undefined}
        onClose={() => setLightboxItem(null)}
        onPrev={() => handleLightboxNav('prev')}
        onNext={() => handleLightboxNav('next')}
        onSelectForQuote={handleSelectDesignForQuote}
        onReadDesign={handleReadDesign}
      />

      {/* Single-Active Attached Video Player Modal */}
      <VideoPlayerModal
        item={videoModalItem}
        lang={lang}
        whatsappNumber={BUSINESS_WHATSAPP_NUMBER}
        onClose={() => setVideoModalItem(null)}
        onSelectForQuote={handleSelectDesignForQuote}
      />

      {/* Admin Video, Booking & Background Music Management Dashboard */}
      <AdminDashboardModal
        isOpen={adminOpen}
        lang={lang}
        suppressEscape={Boolean(videoModalItem)}
        onClose={() => setAdminOpen(false)}
        onDesignsUpdated={handleDesignsUpdatedFromAdmin}
        onMusicUpdated={handleMusicUpdatedFromAdmin}
        onPreviewVideo={(record) => {
          const catalogItem = mapRecordToCatalogDesign(record);
          stopAssistantSpeech();
          setVideoModalItem(catalogItem);
        }}
      />

      {/* Bottom-Left Floating Romantic Wedding Background Music Player */}
      <BackgroundMusicPlayer
        lang={lang}
        settings={musicSettings}
        tracks={musicTracks}
        forcePause={Boolean(videoModalItem)}
        duckAudio={aiSpeaking}
      />

      {/* JAL EVENTS AI — Floating Female Hindi Voice Assistant */}
      <JalVoiceAssistant
        isOpen={assistantOpen}
        onOpenChange={setAssistantOpen}
        readRequest={voiceReadRequest}
        stopSignal={voiceStopSignal}
        activeContextLabel={
          videoModalItem
            ? `Watching video: ${CATEGORY_LABELS[videoModalItem.category].en} — ${videoModalItem.title.en}`
            : lightboxItem
            ? `${CATEGORY_LABELS[lightboxItem.category].en} — ${lightboxItem.title.en}`
            : `Gallery filter: ${CATEGORY_LABELS[activeCategory].en}`
        }
        activeDesignId={videoModalItem?.id || lightboxItem?.id}
        presets={voicePresets}
        onFilterGallery={handleAiFilterGallery}
        onOpenReviews={handleAiScrollReviews}
        onScrollToBooking={handleAiScrollBooking}
        onBookingPrefill={handleAiBookingPrefill}
        onHighlightDesign={handleAiHighlightDesign}
        onSpeakingChange={setAiSpeaking}
      />
    </div>
  );
}

export default App;
