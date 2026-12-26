export type DecorCategory = 'all' | 'stage' | 'mandap' | 'gate' | 'car';
export type Language = 'en' | 'hi';

export type CarSubCategoryId =
  | 'all'
  | 'audi-etron'
  | 'audi-suv'
  | 'audi-convertible'
  | 'audi-a4'
  | 'audi-a6'
  | 'mercedes-bmw-jaguar'
  | 'suv-muv'
  | 'verna-sedan'
  | 'hatchback-compact';

export interface CarSubCategoryDef {
  id: Exclude<CarSubCategoryId, 'all'>;
  label: {
    en: string;
    hi: string;
  };
  shortLabel: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
}

export const CAR_SUB_CATEGORIES: CarSubCategoryDef[] = [
  {
    id: 'audi-etron',
    label: { en: 'Audi e-tron (Black Luxury)', hi: 'ऑडी ई-ट्रॉन (ब्लैक लग्ज़री)' },
    shortLabel: { en: 'Audi e-tron', hi: 'ऑडी e-tron' },
    description: {
      en: 'Flagship black electric SUV styling with high-contrast heavy florals',
      hi: 'ब्लैक इलेक्ट्रिक एसयूवी के लिए भारी और शाही लाल-सफेद फ्लोरल सजावट',
    },
  },
  {
    id: 'audi-suv',
    label: { en: 'Audi SUV (Q5 / Q7)', hi: 'ऑडी एसयूवी (Q5 / Q7)' },
    shortLabel: { en: 'Audi Q5 / Q7', hi: 'ऑडी Q5/Q7' },
    description: {
      en: 'Grand SUV hood bouquets, rose hearts & windshield floral arches',
      hi: 'बड़ी एसयूवी के लिए भव्य गुलाब हार्ट, बुके और विंडशील्ड आर्च',
    },
  },
  {
    id: 'audi-convertible',
    label: { en: 'Audi Cabriolet (Convertible)', hi: 'ऑडी कैब्रियोलेट (कन्वर्टिबल)' },
    shortLabel: { en: 'Audi Cabriolet', hi: 'कैब्रियोलेट' },
    description: {
      en: 'Open-top friendly pastel net drapes & twin floral clusters',
      hi: 'ओपन-टॉप कन्वर्टिबल कार के लिए सुरक्षित पेस्टल नेट और ट्विन बुके',
    },
  },
  {
    id: 'audi-a4',
    label: { en: 'Audi A4 / A3 Sedan', hi: 'ऑडी A4 / A3 सेडान' },
    shortLabel: { en: 'Audi A4 / A3', hi: 'ऑडी A4/A3' },
    description: {
      en: 'Signature Audi sedan floral hearts, arches, garlands & tuxedo drapes',
      hi: 'ऑडी सेडान के लिए हार्ट बुके, फुल आर्च, माला और टक्सीडो ड्रेप',
    },
  },
  {
    id: 'audi-a6',
    label: { en: 'Audi A6 Luxury Sedan', hi: 'ऑडी A6 लग्ज़री सेडान' },
    shortLabel: { en: 'Audi A6', hi: 'ऑडी A6' },
    description: {
      en: 'Wide-hood executive sedan designs with triple bouquets, nets & grill roses',
      hi: 'चौड़े बोनट वाली ऑडी A6 के लिए ट्रिपल बुके, नेट ड्रेप और ग्रिल रोज़ेज़',
    },
  },
  {
    id: 'mercedes-bmw-jaguar',
    label: { en: 'Mercedes, BMW & Jaguar', hi: 'मर्सिडीज़, BMW और जगुआर' },
    shortLabel: { en: 'Mercedes / BMW / Jaguar', hi: 'मर्सिडीज़ / BMW' },
    description: {
      en: 'Ultra-luxury chauffeur sedan ribbon sweeps & rose compositions',
      hi: 'लग्ज़री सेडान के लिए स्लीक रिबन स्वीप और गुलाबों की प्रीमियम कलाकारी',
    },
  },
  {
    id: 'suv-muv',
    label: { en: 'SUV & MPV (Scorpio, Innova, Creta, Brezza)', hi: 'एसयूवी एवं एमपीवी (स्कॉर्पियो, इनोवा, क्रेटा, ब्रेज़ा)' },
    shortLabel: { en: 'SUV & MPV', hi: 'एसयूवी / एमपीवी' },
    description: {
      en: 'Spacious family & dulha SUVs dressed in hearts, garlands & satin nets',
      hi: 'स्कॉर्पियो, इनोवा, क्रेटा व ब्रेज़ा के लिए आकर्षक हार्ट व गारलैंड लुक',
    },
  },
  {
    id: 'verna-sedan',
    label: { en: 'Hyundai Verna, Honda City & Sedans', hi: 'वर्ना, होंडा सिटी एवं सेडान' },
    shortLabel: { en: 'Verna / City / Sedans', hi: 'वर्ना / सिटी' },
    description: {
      en: 'Classic & contemporary wedding styling for popular Indian sedans',
      hi: 'लोकप्रिय भारतीय सेडान कारों के लिए क्लासिक और मॉडर्न सजावट',
    },
  },
  {
    id: 'hatchback-compact',
    label: { en: 'Fronx, Baleno & Compact Cars', hi: 'फ्रॉन्क्स, बलेनो एवं कॉम्पैक्ट कार' },
    shortLabel: { en: 'Fronx / Baleno / Compact', hi: 'फ्रॉन्क्स / बलेनो' },
    description: {
      en: 'Vibrant marigold, pleated ribbon & full-body festive compact cars',
      hi: 'गेंदा फूल, प्लीटेड रिबन और फुल-बॉडी फेस्टिव कॉम्पैक्ट कार डिज़ाइन',
    },
  },
];

export function getCarSubCategory(item: { id: string; carSubCategory?: string; title?: { en: string }; }): Exclude<CarSubCategoryId, 'all'> {
  if (item.carSubCategory && CAR_SUB_CATEGORIES.some((c) => c.id === item.carSubCategory)) {
    return item.carSubCategory as Exclude<CarSubCategoryId, 'all'>;
  }
  const id = item.id.toLowerCase();
  if (id.includes('etron') || id.includes('e-tron')) return 'audi-etron';
  if (id.includes('cabriolet') || id.includes('convertible')) return 'audi-convertible';
  if (id.includes('audi-q5') || id.includes('audi-q7') || id.includes('audi-suv')) return 'audi-suv';
  if (id.includes('audi-a6')) return 'audi-a6';
  if (id.includes('audi')) return 'audi-a4';
  if (id.includes('mercedes') || id.includes('bmw') || id.includes('jaguar')) return 'mercedes-bmw-jaguar';
  if (id.includes('innova') || id.includes('scorpio') || id.includes('creta') || id.includes('brezza') || id.includes('suv')) return 'suv-muv';
  if (id.includes('fronx') || id.includes('baleno') || id.includes('hatch')) return 'hatchback-compact';
  return 'verna-sedan';
}

export interface DecorItem {
  id: string;
  category: Exclude<DecorCategory, 'all'>;
  carSubCategory?: string;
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
  dimensions: string;
  startingPrice: string;
  setupTime: string;
  image: string;
  aspect: '16:9' | '4:3';
  featured?: boolean;
  highlights: {
    en: string[];
    hi: string[];
  };
  description: {
    en: string;
    hi: string;
  };
}

export const DECOR_ITEMS: DecorItem[] = [
  {
    id: 'mandap-white-sheer-fairylight',
    category: 'mandap',
    title: {
      en: 'White Sheer & Fairy-Light Garden Mandap',
      hi: 'व्हाइट शीयर एवं फेयरी-लाइट गार्डन मंडप',
    },
    subtitle: {
      en: 'Two-Tier Floral Roof & White Phera Chairs',
      hi: 'सफेद पर्दे, फेयरी लाइट बैकड्रॉप और गार्डन वेदी',
    },
    styleLabel: {
      en: 'Daylight & Lawn Pavilion',
      hi: 'डे-वेडिंग एवं लॉन पैवेलियन',
    },
    dimensions: '20 ft × 16 ft',
    startingPrice: '₹10,000',
    setupTime: '7 hrs',
    image: '/assets/hd/mandap_white_sheer_hd.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisp white draped pavilion with dark fairy-light backdrop curtain',
        'Dual-level blush & ivory floral garlands across roof beam',
        'White-skirted raised deck with matching bride-groom chairs',
      ],
      hi: [
        'सफेद शीयर पर्दों वाला पैवेलियन और पीछे फेयरी-लाइट कर्टन',
        'छत पर दो लेयर में पेस्टल गुलाबों की फ्लोरल सजावट',
        'सफेद मंच पर दूल्हा-दुल्हन की मैचिंग कुर्सियां और फ्लावर पॉट्स',
      ],
    },
    description: {
      en: 'Clean architectural garden mandap with flowing white drapes, a twinkling fairy-light rear screen, and pastel floral bands.',
      hi: 'हरे लॉन में सफेद शीयर पर्दों, फेयरी लाइट बैकड्रॉप और पेस्टल फूलों वाला आधुनिक गार्डन मंडप।',
    },
  },
  {
    id: 'mandap-cascading-jasmine-garden',
    category: 'mandap',
    title: {
      en: 'Cascading Blossom Strings Garden Mandap',
      hi: 'कैस्केडिंग ब्लॉसम स्ट्रिंग्स गार्डन मंडप',
    },
    subtitle: {
      en: 'Hanging Floral Canopy & Low White Gaddi',
      hi: 'ऊपर लटकती फूलों की लड़ियां और सफेद गद्दी बैठक',
    },
    styleLabel: {
      en: 'Luxury Outdoor Day Mandap',
      hi: 'लग्ज़री आउटडोर डे मंडप',
    },
    dimensions: '18 ft × 18 ft',
    startingPrice: '₹10,000',
    setupTime: '7 hrs',
    image: '/assets/hd/image_8396a3a5.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Hundreds of suspended pastel rose & mogra strings overhead',
        'Spiral-wrapped ivory pillars with lush base greenery',
        'Elevated white platform with traditional floor cushions & bolsters',
      ],
      hi: [
        'छत से नीचे लटकती सैकड़ों पेस्टल गुलाब और मोगरा की लड़ियां',
        'सफेद खंभों पर स्पाइरल फ्लोरल बेल और किनारों पर हरियाली',
        'ऊंचे सफेद मंच पर गद्दी-मसनद और फेरों की शाही बैठक',
      ],
    },
    description: {
      en: 'An enchanting open-air mandap crowned by a suspended curtain of pastel blossom strings above comfortable white floor seating.',
      hi: 'खुले बगीचे में ऊपर से लटकती सैकड़ों फूलों की लड़ियों और आरामदायक सफेद गद्दी बैठक वाला शानदार मंडप।',
    },
  },
  {
    id: 'stage-magenta-grass-sofa',
    category: 'stage',
    title: {
      en: 'Vibrant Garden & Pink Velvet Stage',
      hi: 'वाइब्रेंट गार्डन एवं पिंक वेलवेट स्टेज',
    },
    subtitle: {
      en: 'Multicolor Floral Pillars & Carved Couple Sofa',
      hi: 'रंगीन फूलों के खंभे और नक्काशीदार कपल सोफा',
    },
    styleLabel: {
      en: 'Traditional Haldi & Reception',
      hi: 'पारंपरिक समारोह एवं रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹14,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_992e4d99.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Four full-height floral pillars over lush green turf backdrop',
        'Royal carved ivory-and-magenta velvet couple sofa',
        'Twin golden kalash vases, white pedestal urns & red carpet',
      ],
      hi: [
        'हरे बैकड्रॉप पर चार घने रंग-बिरंगे फूलों के खंभे',
        'शाही नक्काशीदार आइवरी और मैजेंटा वेलवेट कपल सोफा',
        'दोनों ओर सुनहरे कलश, सफेद फ्लावर स्टैंड और लाल कालीन',
      ],
    },
    description: {
      en: 'A vibrant, celebratory stage setup pairing lush green panels and multi-hued rose garlands with a classic royal velvet sofa.',
      hi: 'हरे बैकड्रॉप और ताजे रंगीन फूलों की मालाओं के साथ सजा पारंपरिक और आकर्षक स्टेज सेटअप।',
    },
  },
  {
    id: 'stage-daytime-white-drape',
    category: 'stage',
    title: {
      en: 'Daylight Criss-Cross Drape Stage',
      hi: 'डेलाइट क्रिस-क्रॉस ड्रेप स्टेज',
    },
    subtitle: {
      en: 'Peach-Pink Floral Border & Modern White Chaise',
      hi: 'पीच-पिंक फूलों का बॉर्डर और आधुनिक सफेद सोफा',
    },
    styleLabel: {
      en: 'Day Wedding & Garden Ceremony',
      hi: 'डे-वेडिंग एवं गार्डन समारोह',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹12,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_790d2b60.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Cross-draped airy white fabric backdrop suited for natural daylight',
        'Dense peach, pink & white rose overhead arch frame',
        'Minimalist white tufted chaise with four floral aisle stands',
      ],
      hi: [
        'दिन की रोशनी के लिए उपयुक्त क्रिस-क्रॉस सफेद फैब्रिक ड्रेपिंग',
        'ऊपरी फ्रेम पर पीच, गुलाबी और सफेद फूलों की घनी सजावट',
        'आधुनिक सफेद लाउंजर सोफा और चार फ्लोरल स्टैंड',
      ],
    },
    description: {
      en: 'Breezy, sunlit garden decoration featuring crisp white cross-drapes, pastel rose framing, and sleek white seating.',
      hi: 'दिन के आउटडोर समारोह और गार्डन वेडिंग के लिए ताजगी भरा सफेद और पेस्टल फ्लोरल स्टेज।',
    },
  },
  {
    id: 'stage-royal-canopy-banquet',
    category: 'stage',
    title: {
      en: 'Grand Floral Canopy Banquet Stage',
      hi: 'ग्रैंड फ्लोरल कैनोपी बैंक्वेट स्टेज',
    },
    subtitle: {
      en: 'Suspended Bloom Panels & Twin Urn Planters',
      hi: 'हैंगिंग फ्लावर पैनल और ग्रैंड व्हाइट ड्रेप्स',
    },
    styleLabel: {
      en: 'Luxury Banquet Stage',
      hi: 'लग्ज़री बैंक्वेट स्टेज',
    },
    dimensions: '24 ft × 12 ft',
    startingPrice: '₹20,000',
    setupTime: '8 hrs',
    image: '/assets/hd/image_7408faa5.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Wide three-bay overhead floral canopy with hanging wisteria',
        'Layered floating floral shelves inside sheer white pavilion',
        'Flanking cherry-blossom urns & pink ambient uplighting',
      ],
      hi: [
        'तीन भागों में बंटा भव्य फ्लोरल कैनोपी और लटकती बेलें',
        'सफेद मंडप ड्रेप्स के अंदर तैरते हुए फूलों के पैनल',
        'दोनों ओर चेरी-ब्लॉसम गमले और गुलाबी एम्बिएंट लाइटिंग',
      ],
    },
    description: {
      en: 'Designed for large banquet halls, featuring a dramatic multi-tiered floral canopy and glowing cherry-blossom side urns.',
      hi: 'बड़े बैंक्वेट हॉल के लिए भव्य मल्टी-लेयर फ्लोरल कैनोपी और रोशन चेरी-ब्लॉसम पॉट्स वाला प्रीमियम स्टेज।',
    },
  },
  {
    id: 'stage-fairy-light-ring',
    category: 'stage',
    title: {
      en: 'Fairy-Light Sheer Ring Stage',
      hi: 'फेयरी-लाइट शीयर रिंग स्टेज',
    },
    subtitle: {
      en: 'Four Floral Pedestals & Silver Tufted Sofa',
      hi: 'रोशन पर्दों के साथ फ्लोरल रिंग और स्तंभ',
    },
    styleLabel: {
      en: 'Indoor Banquet Reception',
      hi: 'इनडोर बैंक्वेट रिसेप्शन',
    },
    dimensions: '24 ft × 12 ft',
    startingPrice: '₹20,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_2fb0f06a.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Warm fairy-light curtain backdrop with red-and-white floral ring',
        'Four symmetrical draped floral column pedestals',
        'Silver-carved tufted couple couch on crimson stage deck',
      ],
      hi: [
        'झिलमिलाती फेयरी लाइट्स वाले पर्दों पर लाल-सफेद फूलों का घेरा',
        'चारों ओर सफेद पर्दों से लिपटे चार फ्लोरल स्टैंड',
        'लाल कारपेट पर सिल्वर-फ्रेम वाला टफ्टेड कपल सोफा',
      ],
    },
    description: {
      en: 'A luminous indoor hall setup with glowing fairy lights behind sheer white curtains and symmetrical floral columns.',
      hi: 'इंडोर हॉल के लिए रोशनी से जगमगाता स्टेज, जिसमें सफेद पर्दों के पीछे फेयरी लाइट्स और चार फ्लोरल स्तंभ हैं।',
    },
  },
  {
    id: 'stage-champagne-gold-wire',
    category: 'stage',
    title: {
      en: 'Champagne Gold & Geometric Candle Stage',
      hi: 'शैंपेन गोल्ड एवं ज्योमेट्रिक कैंडल स्टेज',
    },
    subtitle: {
      en: 'Magenta Cascades & Sculptural Gold Sofa',
      hi: 'मैजेंटा फ्लोरल कैस्केड और गोल्ड वायर सोफा',
    },
    styleLabel: {
      en: 'Modern Cocktail & Reception',
      hi: 'कॉकटेल एवं आधुनिक रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹12,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_916e6791.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Champagne satin backdrop with twin cascading magenta floral arches',
        'Three suspended geometric gold candle lanterns at center',
        'Designer gold-wire couple sofa with illuminated vertical risers',
      ],
      hi: [
        'शैंपेन सैटिन पर्दों पर गहरे गुलाबी-मैजेंटा फूलों की दोहरी लटकन',
        'मध्य में लटकते तीन ज्योमेट्रिक गोल्ड कैंडल होल्डर',
        'डिज़ाइनर गोल्ड-वायर कपल सोफा और रोशन गोल्डन पिलर',
      ],
    },
    description: {
      en: 'Sleek editorial styling pairing champagne satin drapes, hanging geometric candle frames, and rich berry-pink floral clusters.',
      hi: 'शैंपेन गोल्ड पर्दों, ज्योमेट्रिक कैंडल फ्रेम और गहरे गुलाबी फूलों वाला आधुनिक और स्टाइलिश रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-ivory-edison-twin',
    category: 'stage',
    title: {
      en: 'Ivory Arch & Warm Bulb Signature Stage',
      hi: 'आइवरी आर्च एवं वॉर्म बल्ब सिग्नेचर स्टेज',
    },
    subtitle: {
      en: 'Custom Neon Nameplate & Floral Pillar Set',
      hi: 'कस्टम नेमप्लेट, एडिसन बल्ब और फ्लोरल पिलर',
    },
    styleLabel: {
      en: 'Reception & Engagement',
      hi: 'रिसेप्शन एवं सगाई स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_f52ca764.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Ivory pleated drapes with cascading white-and-peach floral pillars',
        'Hanging warm Edison bulbs and personalized couple signage',
        'Plush cream loveseat with wire-frame floral side tables',
      ],
      hi: [
        'आइवरी प्लीटेड पर्दों पर सफेद व पीच फूलों के भव्य पिलर',
        'लटकते हुए गर्म एडिसन बल्ब और कस्टम कपल नेम बोर्ड',
        'क्रीम लवसीट सोफा और सुनहरे फ्लावर साइड स्टैंड',
      ],
    },
    description: {
      en: 'Elegant ivory-and-gold stage collection featuring warm filament lighting, custom couple signage, and lush floral framing.',
      hi: 'गर्म फिलामेंट लाइटिंग, कस्टम कपल नेम और ताजे फूलों से सजा आइवरी-गोल्ड रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-gold-pleat-arch',
    category: 'stage',
    title: {
      en: 'Golden Drape & Minimalist Arch Stage',
      hi: 'गोल्डन ड्रेप एवं मिनिमलिस्ट आर्च स्टेज',
    },
    subtitle: {
      en: 'Pleated Gold Curtains & Geometric Frame',
      hi: 'सुनहरे पर्दे, एलईडी लाइट पिलर और आर्च फ्रेम',
    },
    styleLabel: {
      en: 'Banquet & Cocktail Stage',
      hi: 'बैंक्वेट एवं कॉकटेल स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹12,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_6b50df4a.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rich mustard-gold swagged drapes with standing warm bulb towers',
        'Geometric gold arch frame with clustered rose sprays',
        'Crimson stage carpet lined with continuous floral border',
      ],
      hi: [
        'सुनहरे ड्रेप पर्दे और दोनों ओर रोशन लाइट पिलर',
        'गोल्ड आर्च फ्रेम पर लाल-सफेद गुलाबों के गुच्छे',
        'लाल कालीन के आगे फूलों की पूरी कतार और क्लासी सोफा',
      ],
    },
    description: {
      en: 'Contemporary banquet stage combining pleated golden curtains, slender bulb towers, and clean geometric floral frames.',
      hi: 'सुनहरे पर्दों, लाइट टावर्स और ज्योमेट्रिक फ्लोरल फ्रेम वाला आधुनिक बैंक्वेट स्टेज।',
    },
  },
  {
    id: 'stage-crimson-marigold-duo',
    category: 'stage',
    title: {
      en: 'Crimson Velvet & Saffron Drape Stage',
      hi: 'क्रिमसन वेलवेट एवं केसरिया ड्रेप स्टेज',
    },
    subtitle: {
      en: 'Dual Drape Styling with Rose Pillars & Gold Sofa',
      hi: 'लाल मखमली और नारंगी पर्दों के साथ गुलाब सजावट',
    },
    styleLabel: {
      en: 'Banquet & Sangeet Showcase',
      hi: 'बैंक्वेट एवं संगीत स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹14,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_d01533ff.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Available in deep crimson velvet or saffron-orange double swags',
        'Thick red, blush & ivory floral corner frames and top garlands',
        'Raised red carpet deck with white urns and carved couple sofa',
      ],
      hi: [
        'गहरे लाल वेलवेट और केसरिया ड्रेपिंग के दो आकर्षक विकल्प',
        'लाल, गुलाबी और सफेद फूलों की घनी एल-फ्रेम व क्राउन सजावट',
        'ऊंचे लाल कालीन मंच पर सफेद गमले और शाही कपल सोफा',
      ],
    },
    description: {
      en: 'Versatile banquet stage offering dramatic crimson or warm saffron pleated curtains paired with lush floral urns and royal seating.',
      hi: 'इनडोर बैंक्वेट के लिए लाल वेलवेट और केसरिया पर्दों के विकल्प वाला भव्य व पारंपरिक स्टेज।',
    },
  },
  {
    id: 'stage-edison-twin-ring-wood',
    category: 'stage',
    title: {
      en: 'Heritage Wood & Twin Brass Ring Stage',
      hi: 'हेरिटेज वुड एवं ट्विन ब्रास रिंग स्टेज',
    },
    subtitle: {
      en: 'Edison Pendant Bulbs, Floral Columns & Candle Tables',
      hi: 'एडिसन बल्ब, डबल गोल्ड रिंग और कैंडल लाइटिंग',
    },
    styleLabel: {
      en: 'Luxury Banquet Stage',
      hi: 'लग्ज़री बैंक्वेट स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_a1f1ff29.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Four towering orange, crimson & cream rose columns against ivory sheer',
        'Twin brushed-brass side arches with warm hanging Edison bulbs',
        'Gold-carved ivory loveseat flanked by lantern candle side tables',
      ],
      hi: [
        'नारंगी, लाल और क्रीम फूलों के चार ऊंचे घने फ्लोरल स्तंभ',
        'दोनों ओर गोल्डन रिंग आर्च और लटकते गर्म एडिसन बल्ब',
        'लालटेन कैंडल टेबल और गोल्ड-आइवरी नक्काशीदार सोफा',
      ],
    },
    description: {
      en: 'An intimate, warmly lit indoor banquet setup blending vintage Edison pendant lighting with dense autumn-toned floral columns.',
      hi: 'लकड़ी की दीवार वाले हॉल के लिए एडिसन बल्ब, गोल्ड रिंग और घने फूलों से सजा बेहद आकर्षक स्टेज।',
    },
  },
  {
    id: 'stage-peach-sunburst-pair',
    category: 'stage',
    title: {
      en: 'Coral Arch & Sunburst Yellow Stage',
      hi: 'कोरल आर्च एवं येलो कैंडल स्टेज',
    },
    subtitle: {
      en: 'Tall Pillar Urns & Warm Candelabra Backdrop',
      hi: 'ऊंचे फ्लावर पिलर और पीले पर्दों पर कैंडल स्टैंड',
    },
    styleLabel: {
      en: 'Haldi, Sangeet & Reception',
      hi: 'हल्दी, संगीत एवं रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹14,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_f303b67f.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Coral-peach sheer drapes with stepped floral arches or sunny yellow curtains',
        'Illuminated standing candelabra pillars flanking the central sofa',
        'Continuous red-and-cream rose carpet runner across stage edge',
      ],
      hi: [
        'कोरल-पीच डबल आर्च या चमकदार पीले पर्दों का आकर्षक बैकड्रॉप',
        'सोफे के दोनों ओर रोशन कैंडल स्टैंड और फूलों के गुच्छे',
        'स्टेज के आगे गुलाबों की घनी कतार और लाल कालीन',
      ],
    },
    description: {
      en: 'Bright dual-concept banquet decoration combining coral floral framing and sunlit yellow drapery with warm upright candle pillars.',
      hi: 'हल्दी, संगीत और रिसेप्शन के लिए पीले व कोरल पर्दों और कैंडल लाइट पिलर वाला सुंदर स्टेज।',
    },
  },
  {
    id: 'stage-red-ivory-crescent-candle',
    category: 'stage',
    title: {
      en: 'Crimson Halo & Hanging Lantern Stage',
      hi: 'क्रिमसन हेलो एवं हैंगिंग लालटेन स्टेज',
    },
    subtitle: {
      en: 'Full Red-White Rose Ring & Candlelight Towers',
      hi: 'लाल-सफेद गुलाबों का गोल घेरा और कैंडल टावर',
    },
    styleLabel: {
      en: 'Grand Reception Stage',
      hi: 'शाही रिसेप्शन स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_faa279ab.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full circular crimson-and-white rose ring framing central gold sofa',
        'Four hanging brass glass lanterns inside warm ivory sheer backdrop',
        'Clustered LED candle towers framing deep red wing curtains',
      ],
      hi: [
        'केंद्र में लाल-सफेद गुलाबों का पूरा गोल घेरा और शाही सोफा',
        'सफेद पर्दे के बीच लटकते चार सुनहरे कांच के लालटेन',
        'किनारों पर लाल मखमली पर्दे और कैंडल लाइट टावर्स',
      ],
    },
    description: {
      en: 'Regal crimson-and-ivory reception stage anchored by a lush circular floral halo, hanging lanterns, and glowing candle towers.',
      hi: 'लाल-सफेद गुलाबों के गोल घेरे, लटकते लालटेन और सुनहरी कैंडल लाइट्स वाला राजसी स्टेज।',
    },
  },
  {
    id: 'stage-peach-drape-pedestal-arch',
    category: 'stage',
    title: {
      en: 'Peach Silk & Roman Pedestal Arch Stage',
      hi: 'पीच सिल्क एवं रोमन पेडस्टल आर्च स्टेज',
    },
    subtitle: {
      en: 'Fairy-Light Curtain, Wall Floral Hoops & White Urns',
      hi: 'फेयरी लाइट पर्दे, वॉल हूप्स और सफेद गमले',
    },
    styleLabel: {
      en: 'Pastel Engagement Stage',
      hi: 'पेस्टल सगाई एवं रिसेप्शन स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹14,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_2a633777.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Curved peach-and-ivory rose arch over twinkling fairy-light backdrop',
        'Six suspended floral hoop rings & peach satin pillar ties',
        'Four fluted white Roman pedestals topped with pastel bouquets',
      ],
      hi: [
        'फेयरी लाइट पर्दे पर पीच-सफेद गुलाबों का सुंदर मेहराब',
        'दीवार पर छह लटकते फ्लोरल हूप्स और पीच साटन ड्रेप्स',
        'आगे चार सफेद रोमन स्टैंड और ताजे फूलों के गुलदस्ते',
      ],
    },
    description: {
      en: 'Soft pastel celebration stage pairing peach rose arches with white Roman pedestals and delicate hanging floral rings.',
      hi: 'सगाई और रिसेप्शन के लिए पीच-आइवरी गुलाबों, सफेद स्टैंड और वॉल रिंग्स वाला पेस्टल स्टेज।',
    },
  },
  {
    id: 'stage-curated-six-collection',
    category: 'stage',
    title: {
      en: 'Royal Six-Style Custom Theme Collection',
      hi: 'रॉयल सिक्स-स्टाइल कस्टम थीम कलेक्शन',
    },
    subtitle: {
      en: 'Double Ring, Blush Arch & Personalized Neon Themes',
      hi: 'डबल रिंग, कोरल आर्च और नेम लाइटिंग डिज़ाइन',
    },
    styleLabel: {
      en: 'Custom Theme Selection',
      hi: 'कस्टम थीम पैकेज',
    },
    dimensions: '24 ft × 12 ft',
    startingPrice: '₹20,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_f54c7fd8.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Choose from double-ring marigold, pastel halo, or crimson drape layouts',
        'Includes custom couple name signage and warm fairy-light curtain',
        'Matching gold-carved or blush velvet loveseat options',
      ],
      hi: [
        'डबल फ्लोरल रिंग, कोरल ड्रेप या पेस्टल आर्च में से मनपसंद विकल्प',
        'कपल के नाम की कस्टम लाइटिंग और फेयरी लाइट बैकड्रॉप',
        'थीम के अनुसार शाही गोल्ड या वेलवेट कपल सोफा',
      ],
    },
    description: {
      en: 'Curated six-theme stage showcase letting couples select their preferred color palette—from coral and blush pink to classic crimson.',
      hi: 'शादी और रिसेप्शन के लिए छह अलग-अलग मॉडर्न व रॉयल स्टेज थीम का कस्टम कलेक्शन।',
    },
  },
  {
    id: 'stage-tricolor-ring-magenta',
    category: 'stage',
    title: {
      en: 'Tri-Ring Royal Blue & Rose Stage',
      hi: 'ट्राई-रिंग ब्लू एवं गुलाब फ्लोरल स्टेज',
    },
    subtitle: {
      en: 'Three Interlocking Floral Halos & Magenta Drapes',
      hi: 'तीन गोल फ्लोरल घेरे, गुलाबी ड्रेप्स और गोल्ड सोफा',
    },
    styleLabel: {
      en: 'Vibrant Reception Stage',
      hi: 'रंगीन रिसेप्शन स्टेज',
    },
    dimensions: '24 ft × 12 ft',
    startingPrice: '₹20,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_59e8e035.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Center crimson-and-white floral ring flanked by twin royal-blue rings',
        'Bright magenta satin swags draped across clean white tent backdrop',
        'Carved gold-and-ivory sofa with fresh gerbera stage-front border',
      ],
      hi: [
        'बीच में लाल-सफेद और दोनों ओर नीले फूलों के तीन भव्य रिंग',
        'सफेद टेंट पर्दों पर चमकीले मैजेंटा रंग की ड्रेप सजावट',
        'नक्काशीदार सुनहरा सोफा और आगे जरबेरा फूलों की कतार',
      ],
    },
    description: {
      en: 'Eye-catching triple-halo stage pairing bold royal blue and crimson floral circles with magenta swags and bright stage lighting.',
      hi: 'तीन विशाल फ्लोरल रिंग्स और मैजेंटा पर्दों वाला आकर्षक व रंगीन जयमाला स्टेज।',
    },
  },
  {
    id: 'stage-blush-pink-chandelier-hall',
    category: 'stage',
    title: {
      en: 'Rani Pink & Chandelier Banquet Stage',
      hi: 'रानी पिंक एवं झूमर बैंक्वेट स्टेज',
    },
    subtitle: {
      en: 'Lush Overhead Floral Cascade & Purple Skirt',
      hi: 'ऊपर घना फ्लोरल क्राउन, झूमर और पिंक ड्रेप्स',
    },
    styleLabel: {
      en: 'Indoor Marriage Hall Stage',
      hi: 'इंडोर मैरिज हॉल स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_77c72feb.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rani pink and crisp white pleated curtains with three crystal chandeliers',
        'Dense ceiling border of pastel roses, white blooms & trailing leaves',
        'Gold-carved silver-tufted sofa over crimson brocade stage carpet',
      ],
      hi: [
        'रानी पिंक और सफेद प्लीटेड पर्दों के साथ तीन क्रिस्टल झूमर',
        'ऊपर गुलाबी-सफेद फूलों और हरी पत्तियों की घनी झालर',
        'गहरे लाल ब्रोकेड कालीन पर शाही गोल्ड-सिल्वर कपल सोफा',
      ],
    },
    description: {
      en: 'Classic indoor banquet hall stage highlighted by rich rani-pink drapes, crystal chandeliers, and cascading overhead florals.',
      hi: 'मैरिज हॉल के लिए रानी पिंक पर्दों, क्रिस्टल झूमर और घनी फूलों की छत वाला पारंपरिक स्टेज।',
    },
  },
  {
    id: 'stage-royal-red-sky-aqua-duo',
    category: 'stage',
    title: {
      en: 'Crimson Fur & Sky-Aqua Hoop Stage Duo',
      hi: 'क्रिमसन फर एवं स्काई-एक्वा हूप स्टेज',
    },
    subtitle: {
      en: 'Chandelier Red Elegance or Hanging Blue Floral Hoops',
      hi: 'लाल झूमर सेटअप या एक्वा-ब्लू हैंगिंग फ्लोरल रिंग',
    },
    styleLabel: {
      en: 'Dual Reception Theme',
      hi: 'डबल थीम बैंक्वेट स्टेज',
    },
    dimensions: '24 ft × 12 ft',
    startingPrice: '₹20,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_315fd564.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Choose classic red drapes with brass chandeliers and plush white carpet',
        'Or vibrant aqua-blue curtains with four hanging floral hoop rings',
        'Fluted white pedestals and tufted couple seating tailored to theme',
      ],
      hi: [
        'लाल पर्दों, पीतल के झूमर और सफेद फर कारपेट का शाही सेटअप',
        'या एक्वा-ब्लू पर्दों के साथ चार लटकते फ्लोरल हूप रिंग्स',
        'दोनों थीम के साथ मैचिंग सफेद फ्लावर स्टैंड और कपल सोफा',
      ],
    },
    description: {
      en: 'Distinctive reception options pairing either regal crimson-and-gold chandeliers or refreshing sky-blue drapes with hanging floral hoops.',
      hi: 'लाल झूमर या मॉडर्न स्काई-ब्लू हैंगिंग हूप्स के दो खूबसूरत विकल्पों वाला रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-ivory-monogram-rose-runner',
    category: 'stage',
    title: {
      en: 'Ivory Monogram & Pink Rose Runner Stage',
      hi: 'आइवरी मोनोग्राम एवं पिंक रोज़ रनर स्टेज',
    },
    subtitle: {
      en: 'Pleated White Drapes, Gold Crest & Dense Front Blooms',
      hi: 'सफेद प्लीटेड पर्दे, गोल्ड मोनोग्राम और गुलाबों की कतार',
    },
    styleLabel: {
      en: 'Classic Indoor Reception',
      hi: 'क्लासिक इंडोर रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹14,000',
    setupTime: '5 hrs',
    image: '/assets/hd/stage_ivory_monogram_hd.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full-width white pleated backdrop with central gold couple monogram',
        'Six graduated white pedestal floral vases framing the royal couch',
        'Thick edge-to-edge front runner of pink, purple & white roses',
      ],
      hi: [
        'सफेद प्लीटेड पर्दों के बीच सुनहरा कपल मोनोग्राम और गुलाब बॉर्डर',
        'सोफे के दोनों ओर छह सफेद स्टैंड पर सजे फूलों के गुलदस्ते',
        'स्टेज के आगे गुलाबी, बैंगनी और सफेद गुलाबों की घनी कतार',
      ],
    },
    description: {
      en: 'Refined indoor hall stage anchored by ivory drapery, six symmetrically staged floral pedestals, and a thick rose stage-front border.',
      hi: 'आइवरी पर्दों, गोल्ड मोनोग्राम और स्टेज के आगे घने गुलाबों की कतार वाला क्लासिक इंडोर स्टेज।',
    },
  },
  {
    id: 'stage-ivory-ring-light-towers',
    category: 'stage',
    title: {
      en: 'Ivory Rose Ring & Illuminated Tower Stage',
      hi: 'आइवरी रोज़ रिंग एवं लाइट टावर स्टेज',
    },
    subtitle: {
      en: 'Circular Floral Halo & Glowing Pedestal Columns',
      hi: 'गोल फ्लोरल रिंग और रोशन ऐक्रेलिक स्टैंड',
    },
    styleLabel: {
      en: 'Wedding & Engagement Stage',
      hi: 'विवाह एवं सगाई स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_34c5283b.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Large ivory, peach & pink rose circular arch over fairy-light curtains',
        'Four warm-lit glass pedestal towers with lush top floral bowls',
        'Carved gold sofa accented with crimson velvet cushions on gold deck',
      ],
      hi: [
        'फेयरी लाइट पर्दों पर सफेद-गुलाबी फूलों का बड़ा गोल रिंग',
        'दोनों ओर रोशनी से चमकते चार ग्लास फ्लावर टावर',
        'सुनहरे मंच पर लाल कुशन वाला नक्काशीदार गोल्ड सोफा',
      ],
    },
    description: {
      en: 'Bright golden-floored engagement and reception stage pairing a full ivory rose halo with glowing upright floral columns.',
      hi: 'रोशन ग्लास पिलर्स, गोल्डन स्टेज फ्लोर और विशाल फ्लोरल रिंग वाला भव्य स्टेज।',
    },
  },
  {
    id: 'stage-peach-blush-monogram-arch',
    category: 'stage',
    title: {
      en: 'Peach Cross-Drape & Gerbera Stage',
      hi: 'पीच क्रॉस-ड्रेप एवं जरबेरा स्टेज',
    },
    subtitle: {
      en: 'Floral Square Portal, Hanging Globes & Pink Carpet',
      hi: 'फ्लोरल आर्च, हैंगिंग ग्लास ग्लोब्स और जरबेरा बॉर्डर',
    },
    styleLabel: {
      en: 'Modern Pastel Reception',
      hi: 'मॉडर्न पेस्टल रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_dfb1e4a1.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Square pastel rose portal framed by swept peach-and-ivory drapes',
        'Hanging glass candle orbs & cascading green leaves along side wings',
        'Dense foreground row of bright pink & coral gerbera daisies',
      ],
      hi: [
        'पीच और आइवरी ड्रेप्स के बीच पेस्टल गुलाबों का चौकोर फ्रेम',
        'किनारों पर लटकते कांच के कैंडल ऑर्ब्स और हरी बेलें',
        'स्टेज के आगे गुलाबी और कोरल जरबेरा फूलों की घनी कतार',
      ],
    },
    description: {
      en: 'Graceful pastel stage uniting peach cross-drapes, hanging glass orbs, and a vibrant foreground garden of pink gerberas.',
      hi: 'पीच पर्दों, हैंगिंग ग्लास ऑर्ब्स और आगे रंगीन जरबेरा फूलों से सजा पेस्टल रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-pink-drape-floral-ball',
    category: 'stage',
    title: {
      en: 'Blush Pink Drape & Floral Ring Stage',
      hi: 'ब्लश पिंक ड्रेप एवं फ्लोरल रिंग स्टेज',
    },
    subtitle: {
      en: 'Scalloped Pink Swags, Monogram & Pomander Balls',
      hi: 'गुलाबी झालर पर्दे, मोनोग्राम और फ्लोरल बॉल्स',
    },
    styleLabel: {
      en: 'Engagement & Jaimala Stage',
      hi: 'सगाई एवं जयमाला स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹14,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_b476ec7a.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Vibrant pink scalloped top valance & side curtains over white sheer',
        'Large multicolor rose halo with central gold couple initials',
        'Suspended floral pomander spheres & white pedestal arrangements',
      ],
      hi: [
        'सफेद पर्दों पर गुलाबी झालर और साइड ड्रेप्स की सुंदर फ्रेमिंग',
        'रंग-बिरंगे गुलाबों का बड़ा घेरा और मध्य में सुनहरा मोनोग्राम',
        'दोनों ओर लटकते फ्लोरल बॉल्स और सफेद फ्लावर स्टैंड',
      ],
    },
    description: {
      en: 'Romantic blush-pink reception backdrop accented with hanging floral pomanders, custom couple initials, and an asymmetric gold chaise.',
      hi: 'गुलाबी झालर पर्दों, लटकते फ्लावर बॉल्स और गोल्डन कपल सोफे वाला रोमांटिक जयमाला स्टेज।',
    },
  },
  {
    id: 'stage-triple-bay-pink-palace',
    category: 'stage',
    title: {
      en: 'Grand Three-Bay Pink Rose Palace Stage',
      hi: 'ग्रैंड थ्री-बे पिंक रोज़ पैलेस स्टेज',
    },
    subtitle: {
      en: 'Stepped Floral Arches, Chandeliers & Light Towers',
      hi: 'तीन ऊंचे गुलाब मेहराब, झूमर और लाइट स्तंभ',
    },
    styleLabel: {
      en: 'Royal Lawn & Banquet Stage',
      hi: 'शाही लॉन एवं बैंक्वेट स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹19,000',
    setupTime: '8 hrs',
    image: '/assets/hd/image_c62a198a.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Monumental three-bay stepped floral arches bursting with pink & white roses',
        'Three golden chandeliers paired with warm vertical LED light rods',
        'Full stage-front floral table garlands and carved ivory chaise',
      ],
      hi: [
        'गुलाबी-सफेद गुलाबों से लदे तीन विशाल और ऊंचे मेहराब',
        'तीन सुनहरे झूमर और किनारों पर गर्म एलईडी लाइट स्टिक्स',
        'स्टेज के आगे लटकती फूलों की मालाएं और शाही आइवरी सोफा',
      ],
    },
    description: {
      en: 'Showstopping 20-foot stepped palace stage drenched in thousands of pink-and-cream blooms, chandeliers, and glowing light columns.',
      hi: 'हजारों गुलाबी-क्रीम गुलाबों, तीन झूमरों और भव्य लाइट पिलर्स वाला 20 फीट का राजसी पैलेस स्टेज।',
    },
  },
  {
    id: 'stage-white-floral-ring-kn-chaise',
    category: 'stage',
    title: {
      en: 'Floral Ring Arch & Gold Monogram Chaise Stage',
      hi: 'फ्लोरल रिंग आर्च और गोल्ड मोनोग्राम स्टेज',
    },
    subtitle: {
      en: 'Rose Circle Backdrop, Hanging Bulbs & Carved Lounge',
      hi: 'गुलाबों की गोलाकार आर्च, लटकते बल्ब और रॉयल दीवान सोफा',
    },
    styleLabel: {
      en: 'Engagement & Reception Stage',
      hi: 'सगाई एवं रिसेप्शन स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹13,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_6f77a718.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full circular rose-and-greenery floral arch set against fairy-lit ivory drapes',
        'Custom golden couple monogram crest flanked by warm suspended filament bulbs',
        'Four geometric gold pedestal flower stands paired with a carved cream chaise',
      ],
      hi: [
        'फेयरी-लाइट सफेद पर्दों पर लाल, गुलाबी और सफेद गुलाबों का भव्य गोलाकार आर्च',
        'बीच में कस्टम गोल्डन कपल मोनोग्राम और लटकते वार्म बल्ब लाइट्स',
        'चार सुनहरे ज्योमेट्रिक फ्लावर स्टैंड और नक्काशीदार क्रीम दीवान सोफा',
      ],
    },
    description: {
      en: 'A refined engagement stage anchored by a crimson-and-ivory floral halo, custom gold monogram initials, warm hanging bulbs, and a sculpted royal chaise.',
      hi: 'गोलाकार गुलाब आर्च, कस्टम गोल्डन इनिशियल मोनोग्राम, लटकती बल्ब लाइटिंग और रॉयल दीवान सोफे वाला आधुनिक स्टेज सेटअप।',
    },
  },
  {
    id: 'stage-maroon-velvet-l-arch-bench',
    category: 'stage',
    title: {
      en: 'Maroon Velvet & Ivory L-Arch Minimal Stage',
      hi: 'मैरून वेलवेट और आइवरी एल-आर्च मिनिमल स्टेज',
    },
    subtitle: {
      en: 'Crimson Rose Corner Frame, Hanging Floral Orbs & Settee',
      hi: 'लाल गुलाबों का एल-फ्रेम, लटकते फ्लोरल बॉल्स और क्रीम बेंच',
    },
    styleLabel: {
      en: 'Modern Velvet Chic',
      hi: 'मॉडर्न वेलवेट थीम',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '3.5 hrs',
    image: '/assets/hd/image_0c0d6fce.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rich deep maroon velvet drape paired against fairy-lit ivory sheer curtains',
        'Asymmetric L-shaped arch of deep red & ivory roses with delicate hanging floral orbs',
        'Minimalist cream upholstered center bench flanked by matching stools & floor blooms',
      ],
      hi: [
        'रोशन सफेद पर्दों के साथ गहरे मैरून वेलवेट कपड़े की शानदार ड्रेपिंग',
        'ऊपर व दाहिनी ओर लाल-सफेद गुलाबों का एल-आर्च और लटकते सफेद फूल',
        'आधुनिक क्रीम बेंच, साइड स्टूल और नीचे सजे ताज़े गुलाबों के गुच्छे',
      ],
    },
    description: {
      en: 'Editorial luxury meets understated romance—featuring rich maroon velvet draping, asymmetric crimson-and-white roses, suspended floral accents, and sleek cream seating.',
      hi: 'गहरे मैरून वेलवेट पर्दे, लाल-सफेद गुलाबों की मॉडर्न एल-आर्च और एलिगेंट क्रीम सीटिंग वाला क्लासी वेडिंग स्टेज।',
    },
  },
  {
    id: 'stage-sage-green-gold-hoop-royal',
    category: 'stage',
    title: {
      en: 'Sage Green & Gold Floral Hoop Royal Stage',
      hi: 'सेज ग्रीन और गोल्ड फ्लोरल हूप रॉयल स्टेज',
    },
    subtitle: {
      en: 'Pastel Rose Ring, White-Sage Pleats & Carved Gold Sofa',
      hi: 'पेस्टल गुलाब रिंग, सेज-हरा और सफेद बैकड्रॉप व रॉयल सोफा',
    },
    styleLabel: {
      en: 'Pastel Botanical Luxury',
      hi: 'पेस्टल बोटैनिकल लग्ज़री',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹13,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_82598fa8_upright.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Harmonious sage-green and crisp white pleated drapes accented by warm floor uplights',
        'Central crescent-dressed gold floral hoop framed by full peach-blush rose top beam',
        'Four balanced floral pedestals/sprays flanking a tufted ivory-and-gold royal sofa',
      ],
      hi: [
        'वार्म फ्लोर लाइटिंग से दमकते सेज-हरे और सफेद रंग के आधुनिक प्लेटेड पर्दे',
        'बीच में अर्धचंद्राकार फूलों से सजा गोल्डन हूप रिंग और ऊपर घना फ्लोरल बॉर्डर',
        'चार तरफ सजे फूलों के बुके और बीच में शाही नक्काशीदार सफेद-गोल्डन सोफा',
      ],
    },
    description: {
      en: 'Fresh, contemporary elegance combining soft sage-green and white drapery with a gold floral hoop, cascading greenery, warm amber uplighting, and a classic carved sofa.',
      hi: 'सेज ग्रीन व सफेद पर्दों, सुनहरे फ्लोरल हूप रिंग और शाही गोल्डन सोफे के संगम से बना बेहद खूबसूरत व ट्रेंडी रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-lavender-ivory-draped-couple',
    category: 'stage',
    title: {
      en: 'Lavender & Ivory Draped Custom-Name Stage',
      hi: 'लैवेंडर और आइवरी ड्रेप्ड कस्टम-नेम स्टेज',
    },
    subtitle: {
      en: 'Purple-White Florals, Chandelier & Draped Center Table',
      hi: 'बैंगनी-सफेद फूल, झूमर और लैवेंडर ड्रेप्ड टेबल',
    },
    styleLabel: {
      en: 'Lavender Dream Reception',
      hi: 'लैवेंडर ड्रीम रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹13,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_3a56c985.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Soft lavender and ivory pleated backdrop with custom couple name lettering',
        'Lush overhead beam and floor deck overflowing with purple, blue & white hydrangeas',
        'Crystal mini-chandelier, matching floral stands & draped lavender center table',
      ],
      hi: [
        'लैवेंडर और आइवरी पर्दों पर कपल के नाम की कस्टम लेटरिंग',
        'ऊपर और मंच के सामने बैंगनी, नीले और सफेद फूलों की घनी सजावट',
        'बीच में क्रिस्टल झूमर, चार मैचिंग फ्लावर स्टैंड और लैवेंडर कवर वाली गोल टेबल',
      ],
    },
    description: {
      en: 'A dreamy lavender-and-ivory reception stage elevated by custom couple calligraphy, a glowing mini-chandelier, overflowing pastel florals, and coordinated lounge styling.',
      hi: 'बैंगनी व सफेद पर्दों, कपल नेम बोर्ड, क्रिस्टल झूमर और फूलों की शानदार सजावट वाला ड्रीम लैवेंडर रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-pastel-ring',
    category: 'stage',
    title: {
      en: 'Blush Floral Ring Stage',
      hi: 'ब्लश फ्लोरल रिंग स्टेज',
    },
    subtitle: {
      en: 'Pastel Hydrangeas & Fairy Light Curtain',
      hi: 'पेस्टल हाइड्रेंजिया और फेयरी लाइट बैकड्रॉप',
    },
    styleLabel: {
      en: 'Modern Engagement & Reception',
      hi: 'मॉडर्न सगाई एवं रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹18,000',
    setupTime: '10 hrs',
    image: '/assets/hd/stage_floral_pastel_1795528235014.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Curved brushed-gold double halo ring floral structure',
        'Blush pink roses, white hydrangeas & baby’s breath clusters',
        'Mirror-finish reflective stage floor with tufted ivory loveseat',
      ],
      hi: [
        'ब्रश्ड-गोल्ड डबल हेलो रिंग फ्लोरल स्ट्रक्चर',
        'हल्के गुलाबी गुलाब, सफेद हाइड्रेंजिया और जिप्सोफिला फूल',
        'मिरर-फिनिश स्टेज फ्लोर और आइवरी कपल सीटिंग',
      ],
    },
    description: {
      en: 'A romantic indoor banquet centerpiece featuring a glowing halo of cascading fairy lights and soft pastel blooms.',
      hi: 'इनडोर बैंक्वेट के लिए आधुनिक और आकर्षक स्टेज, जिसमें झिलमिलाती फेयरी लाइट्स और पेस्टल फूलों की सजावट है।',
    },
  },
  {
    id: 'mandap-marigold-vedika',
    category: 'mandap',
    title: {
      en: 'Parampara Marigold Pillar Mandap',
      hi: 'परंपरा गेंदा स्तंभ मंडप',
    },
    subtitle: {
      en: 'Carved Timber Pillars, Velvet & Brass Bells',
      hi: 'नक्काशीदार खंभे, मखमली पर्दे और पीतल की घंटियां',
    },
    styleLabel: {
      en: 'Outdoor Lawn Vedi Mandap',
      hi: 'आउटडोर लॉन वेदी मंडप',
    },
    dimensions: '20 ft × 20 ft',
    startingPrice: '₹10,000',
    setupTime: '9 hrs',
    image: '/assets/hd/mandap_marigold_traditional_1795528236191.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Four hand-carved heritage wooden pillars wrapped in fresh genda',
        'Crimson velvet tie-back drapes with suspended temple brass bells',
        'Floral havan kund altar and rose-petal phera walkway',
      ],
      hi: [
        'ताजे गेंदे से लिपटे चार नक्काशीदार लकड़ी के पारंपरिक खंभे',
        'गहरे लाल मखमली पर्दे और लटकती पीतल की घंटियां',
        'फूलों से सजी हवन वेदी और गुलाब की पंखुड़ियों का मार्ग',
      ],
    },
    description: {
      en: 'An auspicious outdoor phera mandap honoring Vedic rituals with rich marigold garlands, hanging brass bells, and warm lantern light.',
      hi: 'वैदिक फेरों के लिए पवित्र और पारंपरिक मंडप, जिसमें गेंदे की मालाएं, पीतल की घंटियां और सुंदर हवन कुंड शामिल हैं।',
    },
  },
  {
    id: 'mandap-floral-pavilion',
    category: 'mandap',
    title: {
      en: 'Lotus Courtyard Dome Mandap',
      hi: 'लोटस कोर्टयार्ड डोम मंडप',
    },
    subtitle: {
      en: '360° Floral Canopy & Crystal Chandelier',
      hi: '360° फूलों का गुंबद और क्रिस्टल झूमर',
    },
    styleLabel: {
      en: 'Poolside & Courtyard Mandap',
      hi: 'पूलसाइड एवं कोर्टयार्ड मंडप',
    },
    dimensions: '22 ft Diameter',
    startingPrice: '₹10,000',
    setupTime: '14 hrs',
    image: '/assets/hd/mandap_floral_glass_1795528236087.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Circular brass-gold dome overflowing with ivory & blush roses',
        'Central crystal chandelier with floating diya walkway access',
        'Unobstructed 360-degree guest sightlines for phera photography',
      ],
      hi: [
        'सफेद और हल्के गुलाबी गुलाबों से सजा गोल सुनहरा गुंबद',
        'मध्य में क्रिस्टल झूमर और दीपों से सजी वॉकवे एंट्री',
        'फेरों की फोटोग्राफी के लिए चारों ओर से स्पष्ट दृश्य',
      ],
    },
    description: {
      en: 'An open-air circular floral pavilion crafted for twilight and sunset weddings, offering unobstructed views from every guest seat.',
      hi: 'सूर्यास्त और शाम के फेरों के लिए निर्मित गोलाकार फ्लोरल मंडप, जहां से हर मेहमान को स्पष्ट दृश्य मिलता है।',
    },
  },
  {
    id: 'mandap-peach-ivory-lawn',
    category: 'mandap',
    title: {
      en: 'Peach & Ivory Draped Lawn Mandap',
      hi: 'पीच एवं आइवरी ड्रेप लॉन मंडप',
    },
    subtitle: {
      en: 'Four Timber Pillars & Pastel Floral Crown',
      hi: 'चार लकड़ी के खंभे, पीच पर्दे और फ्लोरल छतरी',
    },
    styleLabel: {
      en: 'Outdoor Lawn Mandap',
      hi: 'आउटडोर लॉन मंडप',
    },
    dimensions: '16 ft × 16 ft',
    startingPrice: '₹10,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_532a7aee.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Four sturdy pillars dressed in flowing peach and white drapes',
        'Dense multicolor rose & foliage overhead roof border',
        'Clean white-skirted raised phera platform on lawn turf',
      ],
      hi: [
        'पीच और सफेद पर्दों से लिपटे चार मजबूत मंडप खंभे',
        'ऊपर गुलाब और हरियाली वाला घना फ्लोरल क्राउन बॉर्डर',
        'हरी लॉन पर सफेद स्कर्टिंग वाला ऊंचा फेरा प्लेटफॉर्म',
      ],
    },
    description: {
      en: 'An airy outdoor garden mandap combining crisp white platform skirting, peach silk swags, and lush overhead florals.',
      hi: 'आउटडोर गार्डन शादी के लिए पीच-सफेद पर्दों और ताजे फूलों से सजा सुंदर और हवादार मंडप।',
    },
  },
  {
    id: 'mandap-marigold-crimson-traditional',
    category: 'mandap',
    title: {
      en: 'Genda & Crimson Velvet Vedi Mandap',
      hi: 'गेंदा एवं क्रिमसन वेलवेट वेदी मंडप',
    },
    subtitle: {
      en: 'Marigold Lattice Curtain & Floral Pillars',
      hi: 'गेंदे की जाली और लाल मखमली पिलर सजावट',
    },
    styleLabel: {
      en: 'Traditional Courtyard Mandap',
      hi: 'पारंपरिक आंगन मंडप',
    },
    dimensions: '14 ft × 14 ft',
    startingPrice: '₹10,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_75937dde.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Dense orange & yellow marigold garland lattice across sides',
        'Crimson cloth-wrapped pillars accented with white & blue blooms',
        'Traditional overhead canopy suited for home & lawn pheras',
      ],
      hi: [
        'चारों ओर नारंगी और पीले गेंदे की मालाओं की घनी जाली',
        'लाल कपड़े से लिपटे खंभे और सफेद-नीले फूलों के गुच्छे',
        'घर और लॉन के पारंपरिक फेरों के लिए उपयुक्त कैनोपी',
      ],
    },
    description: {
      en: 'Classic Indian wedding mandap featuring hand-strung marigold garlands, crimson pillar wraps, and festive floral accents.',
      hi: 'हाथ से बनी गेंदे की मालाओं और लाल पिलर रैपिंग वाला पारंपरिक भारतीय विवाह मंडप।',
    },
  },
  {
    id: 'mandap-pink-pillar-genda',
    category: 'mandap',
    title: {
      en: 'Pink Spiral Pillar & Marigold Mandap',
      hi: 'पिंक स्पाइरल पिलर एवं गेंदा मंडप',
    },
    subtitle: {
      en: 'Foliage Canopy, Jaali Lattice & Mogra Strings',
      hi: 'हरी पत्तियों की छत, मोगरा और गेंदा जाली',
    },
    styleLabel: {
      en: 'Night Courtyard Mandap',
      hi: 'रात्रि विवाह वेदी मंडप',
    },
    dimensions: '12 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_e93e5a47.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Bright pink-and-gold spiral wrapped pillars with red anchor bases',
        'Overhead yellow-and-red rose border topped with green leaves',
        'Crisscross marigold jaali screen with hanging white mogra',
      ],
      hi: [
        'गुलाबी और सुनहरे रिबन से सजे खंभे और लाल बेस',
        'ऊपर पीले-लाल फूलों का बॉर्डर और हरी पत्तियों की सजावट',
        'पीछे गेंदे की जाली और लटकती सफेद मोगरा लड़ियां',
      ],
    },
    description: {
      en: 'A colorful, traditional village and courtyard mandap accented with spiral-wrapped pillars, marigold jaali, and jasmine strands.',
      hi: 'चमकदार गुलाबी खंभों, गेंदे की जाली और सफेद मोगरा लड़ियों से सजा पारंपरिक विवाह मंडप।',
    },
  },
  {
    id: 'mandap-yellow-canopy-jaali',
    category: 'mandap',
    title: {
      en: 'Sunburst Yellow Canopy Marigold Mandap',
      hi: 'सनबर्स्ट येलो कैनोपी गेंदा मंडप',
    },
    subtitle: {
      en: 'Full Marigold Lattice & Floral Clusters',
      hi: 'पीला मंडप छत और पूरी गेंदा जाली सजावट',
    },
    styleLabel: {
      en: 'Traditional Phera Mandap',
      hi: 'पारंपरिक फेरा मंडप',
    },
    dimensions: '14 ft × 14 ft',
    startingPrice: '₹10,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_d7bd01d4.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Bright yellow tent canopy framed by thick marigold columns',
        'Diamond-patterned marigold flower jaali screen on back & sides',
        'Pillar floral bouquets in crimson roses and fresh greenery',
      ],
      hi: [
        'पीली टेंट छत के नीचे गेंदे के मोटे फूलों वाले खंभे',
        'पीछे और किनारों पर डायमंड पैटर्न गेंदा फूलों की जाली',
        'खंभों पर लाल गुलाब और हरी पत्तियों के आकर्षक गुच्छे',
      ],
    },
    description: {
      en: 'Traditional marigold-rich vedi mandap beneath a warm yellow canopy, ideal for daytime and evening phera rituals.',
      hi: 'पीली छत के नीचे चारों ओर गेंदे की मालाओं और जाली से सजा शुभ और पारंपरिक फेरा मंडप।',
    },
  },
  {
    id: 'mandap-orange-fringe-havan',
    category: 'mandap',
    title: {
      en: 'Saffron Fringe & Rose Crown Mandap',
      hi: 'केसरिया फ्रिंज एवं गुलाब क्राउन मंडप',
    },
    subtitle: {
      en: 'Dense Marigold Curtain & Red-White Floral Roof',
      hi: 'घनी गेंदा लटकन और लाल-सफेद गुलाब छतरी',
    },
    styleLabel: {
      en: 'Vedic Havan Mandap',
      hi: 'वैदिक हवन मंडप',
    },
    dimensions: '12 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_4a5d3e01.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Scalloped curtain of deep saffron marigold garlands on all sides',
        'Thick overhead crown of red and white roses',
        'Spiral marigold-wrapped pillars around traditional brick havan kund',
      ],
      hi: [
        'चारों ओर केसरिया गेंदे की घनी झालर लटकन सजावट',
        'ऊपर लाल और सफेद गुलाबों का मोटा फ्लोरल बॉर्डर',
        'हवन कुंड के चारों ओर गेंदे से लिपटे चार सुंदर खंभे',
      ],
    },
    description: {
      en: 'Authentic havan mandap showcasing dense saffron marigold fringes and a classic red-and-white rose roof border.',
      hi: 'पारंपरिक हवन कुंड के साथ केसरिया गेंदे की झालर और लाल-सफेद गुलाबों की छत वाला पावन मंडप।',
    },
  },
  {
    id: 'mandap-emerald-bell-drape',
    category: 'mandap',
    title: {
      en: 'Ivory & Yellow Draped Bell Mandap',
      hi: 'आइवरी एवं येलो ड्रेप घंटी मंडप',
    },
    subtitle: {
      en: 'Hanging Brass Bells & Cascading Foliage Roof',
      hi: 'पीतल की घंटियां, पर्दे और हरियाली सजावट',
    },
    styleLabel: {
      en: 'Banquet & Hall Mandap',
      hi: 'बैंक्वेट एवं हॉल मंडप',
    },
    dimensions: '14 ft × 14 ft',
    startingPrice: '₹10,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_edcfb740.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Soft ivory and lemon-yellow pleated pillar drapes',
        'Suspended decorative temple bells framed by trailing vines',
        'Lush red, yellow & green floral canopy with ambient uplights',
      ],
      hi: [
        'हल्के पीले और सफेद प्लीटेड पर्दों से सजे स्तंभ',
        'हरियाली और बेलों के बीच लटकती सजावटी मंदिर घंटियां',
        'लाल-पीले फूलों की घनी छतरी और रंगीन एम्बिएंट लाइटिंग',
      ],
    },
    description: {
      en: 'Indoor wedding mandap combining flowing ivory-and-yellow fabric drapes with hanging brass bells and cascading leaves.',
      hi: 'इंडोर हॉल के लिए सफेद व पीले पर्दों, लटकती घंटियों और ताजी पत्तियों से सजा आकर्षक मंडप।',
    },
  },
  {
    id: 'mandap-terrace-night-curtain',
    category: 'mandap',
    title: {
      en: 'Terrace Twilight Marigold Curtain Mandap',
      hi: 'टेरेस ट्विलाइट गेंदा कर्टन मंडप',
    },
    subtitle: {
      en: 'Full Gold Genda Strings & Illuminated Pillars',
      hi: 'सुनहरे गेंदे की पूरी कर्टन और रोशन खंभे',
    },
    styleLabel: {
      en: 'Terrace & Open-Air Mandap',
      hi: 'छत एवं ओपन-एयर मंडप',
    },
    dimensions: '12 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_8245a61c.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Floor-to-roof curtain of golden marigold strings',
        'Warm yellow tent top with red-and-green floral border',
        'Illuminated corner pillars and patterned central phera mat',
      ],
      hi: [
        'छत से फर्श तक सुनहरे गेंदे की मालाओं का पूरा पर्दा',
        'पीली छतरी के साथ लाल-हरी फूलों की किनारी सजावट',
        'रोशन चारों खंभे और मध्य में सुंदर फेरा मैट',
      ],
    },
    description: {
      en: 'Designed for intimate rooftop and courtyard night weddings with shimmering vertical marigold curtains and glowing pillars.',
      hi: 'छत और खुले आंगन में रात की शादी के लिए सुनहरे गेंदे की लड़ियों और रोशन खंभों वाला मंडप।',
    },
  },
  {
    id: 'mandap-palm-frond-pink',
    category: 'mandap',
    title: {
      en: 'Palm Leaf & Pink Pillar Marigold Mandap',
      hi: 'पाम लीफ एवं पिंक पिलर गेंदा मंडप',
    },
    subtitle: {
      en: 'Tropical Palm Canopy & Yellow Genda Swags',
      hi: 'पाम की पत्तियां, रंगीन फूल और गेंदा झूमर',
    },
    styleLabel: {
      en: 'Festive Traditional Mandap',
      hi: 'उत्सव पारंपरिक मंडप',
    },
    dimensions: '14 ft × 14 ft',
    startingPrice: '₹10,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_3aa9700e.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crown of fresh palm fronds and multi-color floral clusters',
        'Festive scalloped yellow marigold swags on all four sides',
        'Hot-pink pillar wraps with spiral marigold garlands',
      ],
      hi: [
        'ताजे पाम पत्तों और रंग-बिरंगे फूलों का ऊपरी मुकुट',
        'चारों ओर पीले गेंदे की तोरण लटकन और लंबी लड़ियां',
        'गुलाबी कपड़े और गेंदे की स्पाइरल मालाओं से सजे खंभे',
      ],
    },
    description: {
      en: 'Vibrant traditional mandap pairing natural palm-leaf crown accents with bright pink pillars and golden marigold torans.',
      hi: 'प्राकृतिक पाम पत्तों, रंगीन फूलों और गुलाबी-पीले गेंदे के खंभों वाला जीवंत पारंपरिक मंडप।',
    },
  },
  {
    id: 'mandap-pink-tent-jaali',
    category: 'mandap',
    title: {
      en: 'Pink Canopy & White Netting Mandap',
      hi: 'पिंक कैनोपी एवं सफेद जाली मंडप',
    },
    subtitle: {
      en: 'Crisscross Floral Strings & Multicolor Roof',
      hi: 'गुलाबी छत, सफेद जाली और रंगीन फूल बॉर्डर',
    },
    styleLabel: {
      en: 'Home & Tent Mandap',
      hi: 'होम एवं टेंट मंडप',
    },
    dimensions: '14 ft × 14 ft',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_e33745af.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Pink canopy roof lined with multicolor rose & marigold border',
        'Crisscross white floral netting walls with red rose accents',
        'LED strip-lit red & gold pillars for crisp night visibility',
      ],
      hi: [
        'गुलाबी छत पर रंग-बिरंगे गुलाब और गेंदे की सजावट',
        'सफेद फूलों की क्रिस-क्रॉस जाली और लाल गुलाब के बिंदु',
        'रात में स्पष्ट रोशनी के लिए एलईडी स्ट्रिप लाइट वाले खंभे',
      ],
    },
    description: {
      en: 'Bright pink tented mandap with delicate white crisscross jaali walls and integrated pillar LED lighting.',
      hi: 'गुलाबी कैनोपी, सफेद क्रिस-क्रॉस जाली और एलईडी रोशनी वाले खंभों का सुंदर टेंट मंडप।',
    },
  },
  {
    id: 'mandap-indoor-rose-bell',
    category: 'mandap',
    title: {
      en: 'Indoor Rose Garland & Bell Mandap',
      hi: 'इंडोर गुलाब माला एवं घंटी मंडप',
    },
    subtitle: {
      en: 'Yellow-Pink Roof Border & Marigold Pillars',
      hi: 'पीले-गुलाबी फूलों की छत और लाल गुलाब पर्दा',
    },
    styleLabel: {
      en: 'Indoor Hall Vedi Mandap',
      hi: 'इंडोर हॉल वेदी मंडप',
    },
    dimensions: '12 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_d005acb0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Purple, yellow & pink floral roof border for indoor wedding halls',
        'Back curtain of red rose and silver bell strings',
        'Orange marigold draped pillars with diagonal toran swags',
      ],
      hi: [
        'इंडोर हॉल के लिए बैंगनी, पीले और गुलाबी फूलों का बॉर्डर',
        'पीछे लाल गुलाब और चांदी की घंटी वाली लड़ियों का पर्दा',
        'नारंगी गेंदे से सजे खंभे और तिरछी तोरण मालाएं',
      ],
    },
    description: {
      en: 'Compact indoor marriage hall mandap dressed in vibrant marigold columns, hanging bells, and red rose backdrops.',
      hi: 'कमरे या मैरिज हॉल के लिए नारंगी गेंदे, लाल गुलाब और घंटी लड़ियों वाला सुंदर इंडोर मंडप।',
    },
  },
  {
    id: 'mandap-yellow-drape-mogra',
    category: 'mandap',
    title: {
      en: 'Haldi Yellow Drape & Mogra Mandap',
      hi: 'हल्दी येलो ड्रेप एवं मोगरा मंडप',
    },
    subtitle: {
      en: 'Pleated Yellow Pillars & Pink-White Rose Crown',
      hi: 'पीले प्लीटेड पर्दे, मोगरा और गुलाब बॉर्डर',
    },
    styleLabel: {
      en: 'Hall & Haldi-Phere Mandap',
      hi: 'हॉल एवं हल्दी-फेरा मंडप',
    },
    dimensions: '16 ft × 14 ft',
    startingPrice: '₹10,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_2895f38e.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Bright turmeric-yellow pleated drapes wrapping six support pillars',
        'Overhead pink-and-white rose runner with green vine framing',
        'Central white mogra garland curtain & floral bouquet accents',
      ],
      hi: [
        'पीले प्लीटेड पर्दों से सजे मजबूत मंडप खंभे',
        'ऊपर गुलाबी-सफेद गुलाबों और हरी पत्तियों का घना बॉर्डर',
        'मध्य में सफेद मोगरा माला और फूलों के गुच्छे',
      ],
    },
    description: {
      en: 'Cheerful yellow-draped indoor mandap accented with fresh green vines, rose bouquets, and white mogra garlands.',
      hi: 'पीले पर्दों, हरी बेलों, गुलाब के गुच्छों और सफेद मोगरे से सजा खुशनुमा इंडोर मंडप।',
    },
  },
  {
    id: 'stage-red-drape-lantern',
    category: 'stage',
    title: {
      en: 'Crimson Drape & Hanging Lantern Stage',
      hi: 'क्रिमसन ड्रेप एवं हैंगिंग लालटेन स्टेज',
    },
    subtitle: {
      en: 'L-Shaped Floral Frame & Beaded Red Curtain',
      hi: 'फ्लोरल एल-फ्रेम, लाल ड्रेप और लटकते लालटेन',
    },
    styleLabel: {
      en: 'Banquet & Sangeet Stage',
      hi: 'बैंक्वेट एवं संगीत स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹13,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_830af764.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Asymmetric floral corner frame with hanging vintage birdcages',
        'Swagged crimson net drape with pearl-beaded accents',
        'Front stage rose border and ivory-gold chaise sofa',
      ],
      hi: [
        'फ्लोरल कॉर्नर फ्रेम के साथ लटकते सजावटी केज और लालटेन',
        'मोतियों की लड़ियों के साथ आकर्षक लाल ड्रेप डिज़ाइन',
        'स्टेज के आगे गुलाबों की कतार और आइवरी-गोल्ड सोफा',
      ],
    },
    description: {
      en: 'An intimate banquet stage blending soft ivory lighting, hanging geometric lanterns, and a sweeping crimson side drape.',
      hi: 'इनडोर बैंक्वेट के लिए आधुनिक स्टेज, जिसमें लाल साइड ड्रेप, झूमर लालटेन और सामने फूलों की सजावट है।',
    },
  },
  {
    id: 'stage-edison-bulb-minimal',
    category: 'stage',
    title: {
      en: 'Edison Bulb & Pastel Corner Stage',
      hi: 'एडिसन बल्ब एवं पेस्टल कॉर्नर स्टेज',
    },
    subtitle: {
      en: 'Warm Filament Pendants & Asymmetric Swag',
      hi: 'विंटेज हैंगिंग बल्ब और पेस्टल गुलाब कॉर्नर',
    },
    styleLabel: {
      en: 'Intimate Engagement & Roka',
      hi: 'रोका, सगाई एवं हल्दी स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_7070091a.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Asymmetric pastel rose & eucalyptus L-arch with warm Edison bulbs',
        'Graceful single-sweep ivory sheer drape across right wing',
        'Studded cream upholstered bench for intimate couple portraits',
      ],
      hi: [
        'पेस्टल गुलाबों की L-आर्च और तीन गर्म विंटेज एडिसन बल्ब',
        'दाईं ओर लहराता हुआ सुंदर आइवरी शीयर पर्दा',
        'कपल पोर्ट्रेट के लिए क्लासी क्रीम टफ्टेड बेंच',
      ],
    },
    description: {
      en: 'A contemporary, understated backdrop combining vintage warm Edison pendant bulbs with soft blush-and-white florals.',
      hi: 'रोका और सगाई जैसे छोटे समारोहों के लिए मॉडर्न मिनिमल स्टेज, जिसमें एडिसन बल्ब और पेस्टल फूल लगे हैं।',
    },
  },
  {
    id: 'stage-grand-marquee-floral',
    category: 'stage',
    title: {
      en: 'Peach & Cream Fairy Canopy Stage',
      hi: 'पीच एवं क्रीम फेयरी कैनोपी स्टेज',
    },
    subtitle: {
      en: 'Full Ceiling Fairy Lights & Multi-Bloom Arches',
      hi: 'छत पर फेयरी लाइट्स और घने फूलों का तोरण',
    },
    styleLabel: {
      en: 'Wedding & Sangeet Stage',
      hi: 'विवाह एवं संगीत स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹18,000',
    setupTime: '7 hrs',
    image: '/assets/hd/image_4cc3b5da.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Draped fairy-light ceiling canopy with dual crystal chandeliers',
        'Dense outer and inner floral gateways in pink, orange & white',
        'Golden carved couple sofa over traditional patterned carpet',
      ],
      hi: [
        'फेयरी लाइट्स से सजी छत और दोहरे क्रिस्टल झूमर',
        'बाहरी और भीतरी मेहराब पर गुलाबी, संतरी व सफेद फूल',
        'पारंपरिक कालीन पर नक्काशीदार गोल्डन कपल सोफा',
      ],
    },
    description: {
      en: 'A festive, warmly lit stage pavilion framed by double floral archways and a canopy of twinkling ceiling lights.',
      hi: 'दोहरे फूलों के मेहराब और टिमटिमाती छत वाली लाइटिंग से सजा भव्य विवाह स्टेज।',
    },
  },
  {
    id: 'stage-satin-gold-hedge',
    category: 'stage',
    title: {
      en: 'Satin Gold & Green Hedge Stage',
      hi: 'सैटिन गोल्ड एवं ग्रीन हेज स्टेज',
    },
    subtitle: {
      en: 'Overhead Rose Runner & Floral Medallion',
      hi: 'सुनहरे सैटिन पर्दे और हरा फ्लोरल बॉर्डर',
    },
    styleLabel: {
      en: 'Classic Banquet Stage',
      hi: 'क्लासिक बैंक्वेट स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹11,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_b83a1424.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rich golden satin pleated curtain backdrop with floral top bar',
        'Center floral medallion and side jaali accent panels',
        'Fresh green hedge stage apron with cream tufted sofa',
      ],
      hi: [
        'सुनहरे सैटिन पर्दे और ऊपर ताजे फूलों का घना बॉर्डर',
        'बीच में फ्लोरल गुच्छा और साइड में जालीदार पैनल',
        'स्टेज के आगे हरी हेज सजावट और क्रीम सोफा',
      ],
    },
    description: {
      en: 'Crisp, timeless indoor banquet styling featuring golden satin drapes, a central floral motif, and fresh green hedge edging.',
      hi: 'सैटिन गोल्ड पर्दों और हरी हेज बॉर्डर वाला साफ-सुथरा और क्लासिक इंडोर स्टेज।',
    },
  },
  {
    id: 'stage-pink-halo-tent',
    category: 'stage',
    title: {
      en: 'Pink Halo & Starry Canopy Stage',
      hi: 'पिंक हेलो एवं स्टारी कैनोपी स्टेज',
    },
    subtitle: {
      en: 'Double Floral Ring & Lantern Walkway',
      hi: 'डबल फ्लोरल रिंग और गुलाबी ड्रेप मंडप',
    },
    styleLabel: {
      en: 'Engagement & Reception Stage',
      hi: 'सगाई एवं रिसेप्शन स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹16,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_9049f18e.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Double-ring pink-and-white floral crown beneath starry tent ceiling',
        'Swagged magenta side drapes with warm fairy-light curtain',
        'Illuminated stage skirting with vintage black lanterns',
      ],
      hi: [
        'तारों जैसी रोशनी वाली छत के नीचे डबल-रिंग फ्लोरल क्राउन',
        'गुलाबी साइड ड्रेप्स और झिलमिलाता फेयरी-लाइट बैकड्रॉप',
        'विंटेज लालटेन और रोशन स्टेज स्कर्टिंग सजावट',
      ],
    },
    description: {
      en: 'A lively tented celebration stage pairing double circular floral canopies with hot-pink drapes and glowing lanterns.',
      hi: 'टेंट और लॉन समारोह के लिए चमकदार डबल-रिंग फ्लोरल कैनोपी और लालटेन वाला आकर्षक स्टेज।',
    },
  },
  {
    id: 'stage-champagne-cake-backdrop',
    category: 'stage',
    title: {
      en: 'Champagne Pleat & Blossom Cascade Stage',
      hi: 'शैंपेन प्लीट एवं ब्लॉसम कैस्केड स्टेज',
    },
    subtitle: {
      en: 'Overhead Pastel Garland & Royal Sofa',
      hi: 'शैंपेन पर्दे, पेस्टल झूमर लटकन और रॉयल सोफा',
    },
    styleLabel: {
      en: 'Reception & Cake Cutting Stage',
      hi: 'रिसेप्शन एवं केक कटिंग स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹16,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_13d99631.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Warm champagne satin backdrop with dense pink-ivory floral swag',
        'Carved gold-and-beige velvet couple sofa with brass side stands',
        'Dedicated draped cake-cutting pedestal on stage wing',
      ],
      hi: [
        'शैंपेन सैटिन पर्दों पर गुलाबी-आइवरी फूलों की झूमर लटकन',
        'नक्काशीदार गोल्ड-बेज सोफा और पीतल के साइड स्टैंड',
        'स्टेज के किनारे अलग से सजा हुआ केक-कटिंग टेबल',
      ],
    },
    description: {
      en: 'Refined reception styling combining soft champagne drapery, cascading pastel wisteria, and a dedicated cake table.',
      hi: 'रिसेप्शन और केक कटिंग सेरेमनी के लिए शैंपेन ड्रेप्स और पेस्टल फूलों वाला खूबसूरत स्टेज।',
    },
  },
  {
    id: 'stage-twilight-chandeliers-lawn',
    category: 'stage',
    title: {
      en: 'Twilight Lawn Chandelier Pavilion Stage',
      hi: 'ट्विलाइट लॉन झूमर पैवेलियन स्टेज',
    },
    subtitle: {
      en: 'Ivory Sheer Drapes, Brass Chandeliers & Aisle',
      hi: 'आइवरी शीयर पर्दे, तीन सुनहरे झूमर और फूलों की राह',
    },
    styleLabel: {
      en: 'Outdoor Evening Reception',
      hi: 'आउटडोर शाम का रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹18,000',
    setupTime: '7 hrs',
    image: '/assets/hd/image_90f2b032.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Open-air ivory sheer pavilion crowned with white-and-blush florals',
        'Three suspended warm brass chandeliers above couple seating',
        'Floral-lined white grand entrance steps & walkway',
      ],
      hi: [
        'खुले लॉन में सफेद-गुलाबी फूलों से सजा आइवरी शीयर मंडप स्टेज',
        'कपल सोफा के ऊपर लटकते तीन शाही पीतल के झूमर',
        'स्टेज तक जाती हुई सफेद सीढ़ियां और फूलों से सजा वॉकवे',
      ],
    },
    description: {
      en: 'An architectural twilight garden stage featuring sheer ivory drapes, three glowing chandeliers, and a rose-lined entrance aisle.',
      hi: 'शाम के आउटडोर लॉन वेडिंग के लिए तीन झूमर, सफेद शीयर पर्दे और फूलों के वॉकवे वाला भव्य स्टेज।',
    },
  },
  {
    id: 'stage-ivory-chandelier-lawn',
    category: 'stage',
    title: {
      en: 'Ivory Triple-Bay Chandelier Lawn Stage',
      hi: 'आइवरी ट्रिपल-बे झूमर लॉन स्टेज',
    },
    subtitle: {
      en: 'White Pleated Columns, Golden Chandeliers & Floral Walkway',
      hi: 'सफेद प्लीटेड पिलर, सुनहरे झूमर और फूलों का वॉकवे',
    },
    styleLabel: {
      en: 'Outdoor Night Reception',
      hi: 'आउटडोर रात्रि रिसेप्शन स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹18,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_d59deed7.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Three-tiered white pleated backdrop bays with four glowing chandeliers',
        'Pink-and-white rose borders crowning each illuminated arch',
        'Sky-blue pleated stage skirting & rose-lined entrance aisle',
      ],
      hi: [
        'तीन भागों में सफेद प्लीटेड पिलर और चार चमकते सुनहरे झूमर',
        'हर आर्च के ऊपर गुलाबी-सफेद गुलाबों की खूबसूरत सजावट',
        'आसमानी नीली स्टेज स्कर्टिंग और फूलों से सजा प्रवेश मार्ग',
      ],
    },
    description: {
      en: 'Open-air evening reception stage featuring illuminated ivory drape bays, hanging chandeliers, and a vibrant floral entrance corridor.',
      hi: 'खुले मैदान में रात के रिसेप्शन के लिए झूमरों, सफेद पर्दों और फूलों के वॉकवे वाला शानदार स्टेज।',
    },
  },
  {
    id: 'stage-crimson-wisteria-lawn',
    category: 'stage',
    title: {
      en: 'Crimson Drape & White Wisteria Stage',
      hi: 'क्रिमसन ड्रेप एवं व्हाइट विस्टीरिया स्टेज',
    },
    subtitle: {
      en: 'Open-Air Canopy Platform & Red Carpet Deck',
      hi: 'लॉन पैवेलियन, सफेद लटकते फूल और लाल मंच',
    },
    styleLabel: {
      en: 'Outdoor Lawn Ceremony Stage',
      hi: 'आउटडोर लॉन समारोह स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹17,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_b965a711.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Four corner pillars wrapped in two-tone crimson & rose-pink drapes',
        'Dense ceiling canopy of cascading white wisteria & warm fairy bulbs',
        'Elevated red-carpeted square deck with royal gold & cream seating',
      ],
      hi: [
        'गहरे लाल और गुलाबी दो-रंगी पर्दों से लिपटे चार सुंदर स्तंभ',
        'ऊपर लटकती सफेद विस्टीरिया बेलें और गर्म फेयरी लाइटिंग',
        'लाल कालीन से ढका चौकोर मंच और शाही मेहमान कुर्सियां',
      ],
    },
    description: {
      en: 'Atmospheric open-air lawn platform styled with cascading white wisteria clouds, crimson pillar drapes, and warm overhead string lights.',
      hi: 'खुले लॉन में रात के कार्यक्रम के लिए सफेद विस्टीरिया फूलों और लाल पर्दों वाला सुंदर मंच।',
    },
  },
  {
    id: 'stage-golden-satin-vip-hedge',
    category: 'stage',
    title: {
      en: 'Golden Satin Curtain & Rose Hedge Stage',
      hi: 'गोल्डन साटन कर्टन एवं रोज़ हेज स्टेज',
    },
    subtitle: {
      en: 'Gold Pleated Backdrop, VIP Seating & Green Border',
      hi: 'सुनहरा साटन बैकड्रॉप, मेहमान कुर्सियां और हरी हेज',
    },
    styleLabel: {
      en: 'Traditional Banquet Stage',
      hi: 'पारंपरिक बैंक्वेट स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹11,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_4f29fec0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Lustrous champagne-gold pleated curtain with dense top floral beam',
        'Six matching white-covered family chairs flanking central cream sofa',
        'Fresh green foliage stage-front hedge dotted with red & blush roses',
      ],
      hi: [
        'चमकदार सुनहरे साटन पर्दे और ऊपर रंगीन फूलों का घना बॉर्डर',
        'कपल सोफे के दोनों ओर परिवार के बैठने के लिए सजी छह कुर्सियां',
        'स्टेज के आगे हरी पत्तियों और लाल-गुलाबी गुलाबों की सुंदर बाड़',
      ],
    },
    description: {
      en: 'Spacious family-friendly reception stage with shimmering golden drapes, formal flanking seating, and a fresh floral garden hedge.',
      hi: 'सुनहरे साटन पर्दों, परिवार की बैठने की व्यवस्था और गुलाबों वाली हरी हेज के साथ शानदार स्टेज।',
    },
  },
  {
    id: 'stage-twilight-champagne-garden',
    category: 'stage',
    title: {
      en: 'Twilight White Draped Chandelier Stage',
      hi: 'ट्विलाइट व्हाइट ड्रेप्ड झूमर स्टेज',
    },
    subtitle: {
      en: 'Three-Bay Sheer Pavilion, Crystal Chandeliers & Aisle',
      hi: 'सफेद शीयर पैवेलियन, क्रिस्टल झूमर और फूलों की राह',
    },
    styleLabel: {
      en: 'Luxury Outdoor Garden Stage',
      hi: 'लग्ज़री आउटडोर गार्डन स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹19,000',
    setupTime: '8 hrs',
    image: '/assets/hd/image_18640c4d.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Three-bay architectural white sheer pavilion with champagne-blush blooms',
        'Three crystal chandeliers and gold geometric lantern pillars',
        'White stepped grand entry lined with fresh garden roses & ferns',
      ],
      hi: [
        'तीन भागों में सफेद शीयर पैवेलियन और शैंपेन-ब्लश फूलों की छत',
        'तीन क्रिस्टल झूमर और सुनहरे ज्योमेट्रिक लाइट स्टैंड',
        'सफेद सीढ़ियों के दोनों तरफ ताजे गुलाबों और हरियाली का वॉकवे',
      ],
    },
    description: {
      en: 'Serene open-air twilight stage pairing flowing white architectural drapes with three crystal chandeliers and a rose-bordered grand aisle.',
      hi: 'खुले बगीचे में तीन क्रिस्टल झूमरों, सफेद पर्दों और गुलाबों से सजी शाही सीढ़ियों वाला भव्य स्टेज।',
    },
  },
  {
    id: 'stage-ivory-fairy-coral-chandelier',
    category: 'stage',
    title: {
      en: 'Ivory Fairy-Light & Coral Drape Chandelier Stage',
      hi: 'आइवरी फेयरी-लाइट और कोरल ड्रेप झूमर स्टेज',
    },
    subtitle: {
      en: 'Warm String Curtain, Crystal Mini-Chandelier & Tufted Sofa',
      hi: 'झिलमिल लाइट पर्दे, क्रिस्टल झूमर और शाही बेज सोफा',
    },
    styleLabel: {
      en: 'Intimate Reception & Engagement',
      hi: 'रिसेप्शन और सगाई स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹11,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_c8ae3599.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Ivory pleated backdrop illuminated with cascading warm fairy-light strings',
        'Swept coral-red sheer V-drapes framing a vintage hanging crystal chandelier',
        'Dense multicolor floral top runner, side bouquets & plush beige curved sofa',
      ],
      hi: [
        'वार्म फेयरी-लाइट लड़ी से रोशन आइवरी प्लेटेड पर्दे वाला बैकड्रॉप',
        'बीच में लटकते क्रिस्टल झूमर के साथ लाल-कोरल रंग की खूबसूरत स्वैग ड्रेपिंग',
        'ऊपर व किनारों पर रंग-बिरंगे फूलों की घनी कतार और गद्देदार बेज सोफा',
      ],
    },
    description: {
      en: 'A warm, romantic stage setup pairing fairy-lit ivory curtains, coral-red draped swags, a central crystal chandelier, and lush pastel-to-crimson floral garlands.',
      hi: 'चमकते फेयरी-लाइट पर्दों, कोरल-लाल ड्रेपिंग, क्रिस्टल झूमर और घने फूलों से सजा बेहद आकर्षक और रोमांटिक सगाई व रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'stage-boxwood-gold-curtain-dual-showcase',
    category: 'stage',
    title: {
      en: 'Greenery Halo & Golden Curtain Dual Stage Set',
      hi: 'ग्रीनरी हेलो और गोल्डन कर्टेन ड्यूल स्टेज सेट',
    },
    subtitle: {
      en: 'Boxwood Floral Ring & Warm Lit Gold Drape Options',
      hi: 'हरा बॉक्सवुड आर्च और गोल्डन लाइट पर्दा (दो डिज़ाइन)',
    },
    styleLabel: {
      en: 'Dual Reception Theme Options',
      hi: 'डुअल रिसेप्शन थीम विकल्प',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '5 hrs',
    image: '/assets/hd/image_b3d730f2.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Option 1: Lush greenery wall with yellow-white circular floral arch & carved side rings',
        'Option 2: Glowing golden pleated curtain backdrop with red-white floral pillar framing',
        'Red stage platform finished with warm Edison bulbs, floor candles & full floral apron',
      ],
      hi: [
        'डिज़ाइन 1: हरी दीवार पर पीले-सफेद फूलों का रिंग आर्च और दोनों ओर नक्काशीदार सफेद फ्रेम',
        'डिज़ाइन 2: चमकते गोल्डन प्लेटेड पर्दे, लाल-सफेद फूलों के पिलर और कैंडल स्टैंड',
        'रेड कारपेट फ्लोर, वार्म एडिशन बल्ब और सामने फूलों की घनी बॉर्डर',
      ],
    },
    description: {
      en: 'Two distinct indoor reception themes—choose between an emerald boxwood wall with a sunny yellow-white floral ring or a luminous gold-draped stage with tall candle stands.',
      hi: 'दो शानदार इनडोर स्टेज विकल्प—पीले-सफेद फूलों वाला ग्रीनरी हेलो स्टेज या चमकते गोल्डन पर्दों और कैंडल लाइट्स वाला भव्य स्टेज।',
    },
  },
  {
    id: 'stage-better-together-mauve-fairy',
    category: 'stage',
    title: {
      en: 'Mauve Drape & “Better Together” Neon Stage',
      hi: 'मॉव ड्रेप और “Better Together” नियॉन स्टेज',
    },
    subtitle: {
      en: 'Blush-Ivory Rose L-Garland & Warm Fairy Backdrop',
      hi: 'ब्लश-आइवरी गुलाब एल-गार्लंड और फेयरी-लाइट नियॉन बोर्ड',
    },
    styleLabel: {
      en: 'Compact Home & Engagement',
      hi: 'होम एवं सगाई स्टेज',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_85714e12.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Glowing warm-white “Better Together” LED neon sign on fairy-lit sheer curtains',
        'Soft dusty-mauve side drapes neatly contrasting ivory pleated backdrop panels',
        'Dense corner garland crafted from blush-pink, champagne, and ivory roses',
      ],
      hi: [
        'चमकती फेयरी-लाइट बैकड्रॉप के बीच गर्म रोशनी वाला “Better Together” नियॉन साइन',
        'सफेद प्लेटेड पर्दों के साथ हल्के डस्टी-मॉव (गुलाबी) साइड ड्रेप',
        'ऊपरी कोने पर क्रीम, पीच और हल्के गुलाबी गुलाबों की घनी लड़ी',
      ],
    },
    description: {
      en: 'A photo-friendly backdrop designed for intimate engagements, anniversaries, and home celebrations—combining a warm “Better Together” neon sign with mauve drapes and pastel roses.',
      hi: 'घर की सगाई, एनिवर्सरी और फोटोबूथ के लिए “Better Together” नियॉन साइन, मॉव पर्दों और पेस्टल गुलाबों वाला ट्रेंडी स्टेज।',
    },
  },
  {
    id: 'stage-ivory-peach-blossom-dual-showcase',
    category: 'stage',
    title: {
      en: 'Ivory Blossom & Peach Arch Dual Stage Set',
      hi: 'आइवरी ब्लॉसम और पीच आर्च ड्यूल स्टेज सेट',
    },
    subtitle: {
      en: 'Hanging Bulb Canopy & Twin Peach-Coral Floral Columns',
      hi: 'लटकती बल्ब लाइटिंग और पीच-कोरल फ्लोरल कॉलम (दो डिज़ाइन)',
    },
    styleLabel: {
      en: 'Dual Ivory Luxury Options',
      hi: 'डुअल आइवरी लग्ज़री विकल्प',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹15,000',
    setupTime: '5.5 hrs',
    image: '/assets/hd/image_712b74eb.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Option 1: Ivory pleated backdrop with draped golden bulbs, twin floral L-arches & gold stands',
        'Option 2: Dense peach-coral-ivory inner floral portal flanked by twin flower pillars',
        'Paired with tufted cream sofas, side floral pedestals & custom couple name lettering',
      ],
      hi: [
        'डिज़ाइन 1: आइवरी पर्दों पर लटकते गोल्डन बल्ब, दो फ्लोरल एल-आर्च और सुनहरे स्टैंड',
        'डिज़ाइन 2: पीच-कोरल और सफेद फूलों का घना इनर आर्च और दोनों ओर फ्लोरल पिलर',
        'क्रीम टफ्टेड सोफे, मैचिंग साइड टेबल और कस्टम नाम बोर्ड के साथ संपूर्ण लुक',
      ],
    },
    description: {
      en: 'Two refined ivory reception setups—featuring either golden-draped overhead floral framing or a lush peach-and-ivory inner floral portal with suspended filament bulbs.',
      hi: 'दो क्लासिक आइवरी स्टेज विकल्प—सुनहरे बल्ब लाइटिंग वाला फ्लोरल एल-आर्च या पीच-क्रीम गुलाबों से भरा भव्य डबल-पिलर सेटअप।',
    },
  },
  {
    id: 'stage-crimson-blush-swept-velvet',
    category: 'stage',
    title: {
      en: 'Crimson & Blush Swept Drape Velvet Stage',
      hi: 'क्रिमसन और ब्लश स्वेप्ट ड्रेप वेलवेट स्टेज',
    },
    subtitle: {
      en: 'Fairy-Lit Ivory Backdrop, Rose Corner Swags & Red Deck',
      hi: 'फेयरी-लाइट आइवरी पर्दे, गुलाबों के कोने और लाल वेलवेट मंच',
    },
    styleLabel: {
      en: 'Royal Red & Peach Reception',
      hi: 'रॉयल रेड और पीच रिसेप्शन',
    },
    dimensions: '20 ft × 12 ft',
    startingPrice: '₹13,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_1cc27ea5.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Cream fairy-light curtain framed by rich crimson-red and soft blush sweeping drapes',
        'Overflowing red, pink, and ivory rose corner garlands cascading down both pillars',
        'Modern gold-base curved ivory loveseat set atop a plush red velvet stage & runner',
      ],
      hi: [
        'चमकते आइवरी फेयरी-लाइट पर्दों के साथ गहरे लाल और पीच-गुलाबी पर्दों की शानदार ड्रेपिंग',
        'दोनों ऊपरी कोनों से नीचे लटकते लाल, गुलाबी और सफेद गुलाबों के घने गुच्छे',
        'लाल वेलवेट प्लेटफॉर्म व रेड कारपेट पर रखा गोल्ड-बेस वाला आधुनिक आइवरी सोफा',
      ],
    },
    description: {
      en: 'Classic Indian wedding richness reimagined with clean modern lines—deep crimson velvet borders, blush-peach swags, glowing fairy curtains, and lush corner rose arrangements.',
      hi: 'लाल वेलवेट मंच, ब्लश-पीच व गहरे लाल पर्दों, फेयरी लाइटिंग और घने गुलाबों से सजा शाही व आधुनिक रिसेप्शन स्टेज।',
    },
  },
  {
    id: 'gate-ivory-sheer-crystal-night-arch',
    category: 'gate',
    title: {
      en: 'Ivory Sheer & Crystal Chandelier Night Gate',
      hi: 'आइवरी शीयर और क्रिस्टल झूमर नाइट गेट',
    },
    subtitle: {
      en: 'All-White Rose Canopy, Hanging Wisteria & Mosaic Carpet',
      hi: 'ऑल-व्हाइट गुलाब कैनोपी, लटकते फूल और रॉयल कारपेट',
    },
    styleLabel: {
      en: 'Classic White Elegance',
      hi: 'क्लासिक व्हाइट एलिगेंस',
    },
    dimensions: 'Full Area',
    startingPrice: '₹11,500',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_903a7cc3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisp ivory pleated pillar drapes illuminated by warm base spotlights',
        'Lush all-white chrysanthemum & rose top garlands with hanging jasmine strands',
        'Series of candle-style crystal chandeliers over a royal blue-and-gold medallion carpet',
      ],
      hi: [
        'नीचे लगी स्पॉटलाइट्स से दमकते सफेद और आइवरी प्लेटेड पर्दे',
        'ऊपर सफेद फूलों की घनी कतार और लटकती चमेली-विस्टीरिया लड़ियाँ',
        'एक के बाद एक लटकते क्रिस्टल झूमर और नीला-सुनहरा रॉयल कारपेट',
      ],
    },
    description: {
      en: 'Timeless all-white reception entrance featuring ivory draped arches, cascading white blooms, crystal chandeliers, and glowing pillar uplighting.',
      hi: 'सफेद फूलों, पारदर्शी आइवरी पर्दों और जगमगाते झूमरों से बना बेहद भव्य व सदाबहार नाइट एंट्री गेट।',
    },
  },
  {
    id: 'gate-peach-carved-pillar-lantern-walkway',
    category: 'gate',
    title: {
      en: 'Peach Drape & Carved Pillar Lantern Gate',
      hi: 'पीच ड्रेप और नक्काशीदार पिलर लालटेन गेट',
    },
    subtitle: {
      en: 'Jaali Lattice Columns, Brass Lanterns & Floral Carpet',
      hi: 'जालीदार सफेद पिलर, लटकते लालटेन और फ्लोरल कारपेट',
    },
    styleLabel: {
      en: 'Heritage Courtyard Walk',
      hi: 'हेरिटेज कोर्टयार्ड गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,500',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_b512882f.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Ornate white carved jaali pillars paired with crossed peach and ivory fabric swags',
        'Thick peach, rose-pink, and white floral crossbeams with side hanging blooms',
        'Suspended vintage black lanterns and festive red rose-print aisle carpet',
      ],
      hi: [
        'नक्काशीदार सफेद जाली पिलर और क्रॉस स्टाइल में लगे पीच-आइवरी पर्दे',
        'पीच, गुलाबी और सफेद गुलाबों का घना ऊपरी बॉर्डर',
        'ऊपर लटकते विंटेज लालटेन और लाल फ्लोरल प्रिंट वाला शानदार कारपेट',
      ],
    },
    description: {
      en: 'Charming courtyard entrance blending carved heritage jaali columns, warm hanging lanterns, crossed peach-ivory drapes, and lush pastel florals.',
      hi: 'जालीदार सफेद पिलर, विंटेज लालटेन और पीच-सफेद पर्दों के संगम से बना खूबसूरत पारंपरिक स्वागत गेट।',
    },
  },
  {
    id: 'gate-blush-garden-steps-wisteria-arch',
    category: 'gate',
    title: {
      en: 'Blush Pink Garden & Hanging Wisteria Gate',
      hi: 'ब्लश पिंक गार्डन और लटकती विस्टीरिया गेट',
    },
    subtitle: {
      en: 'Stone-Steps Framing, Pink Drapes & Cascading Wisteria',
      hi: 'गार्डन सीढ़ियों पर गुलाबी पर्दे और विस्टीरिया लताएं',
    },
    styleLabel: {
      en: 'Fairy Garden Steps',
      hi: 'फेयरी गार्डन स्टेप्स',
    },
    dimensions: 'Full Area',
    startingPrice: '₹5,500',
    setupTime: '3 hrs',
    image: '/assets/hd/image_ef2fa2f5.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Pastel pink sheer drapes wrapped symmetrically along wide outdoor garden pillars',
        'Delicate hanging pink and white wisteria garlands across the overhead beam',
        'Frames garden stone staircases and pathways with whimsical daytime charm',
      ],
      hi: [
        'गार्डन की सीढ़ियों पर दोनों ओर सजे हल्के गुलाबी शीयर पर्दे',
        'ऊपरी बीम से लटकती गुलाबी और सफेद विस्टीरिया फूलों की कोमल लताएं',
        'बगीचे के रास्ते को बेहद खूबसूरत और सपनीला लुक देने वाला गेट',
      ],
    },
    description: {
      en: 'A dreamy garden-step entrance dressed in soft pink chiffon curtains and trailing pink-and-white wisteria tendrils.',
      hi: 'गार्डन की सीढ़ियों पर हल्के गुलाबी पर्दों और लटकती विस्टीरिया लताओं से बना बेहद मनभावन स्वागत द्वार।',
    },
  },
  {
    id: 'gate-orange-ivory-chandelier-corridor',
    category: 'gate',
    title: {
      en: 'Saffron Orange & Ivory Chandelier Corridor',
      hi: 'सैफ्रन ऑरेंज और आइवरी झूमर कॉरिडोर गेट',
    },
    subtitle: {
      en: 'Pleated Citrus Drapes, Tri-Color Rose Corners & Red Carpet',
      hi: 'केसरिया-सफेद पर्दे, लाल-पीले गुलाब कोने और रेड कारपेट',
    },
    styleLabel: {
      en: 'Grand Chandelier Walkway',
      hi: 'भव्य झूमर वॉकवे गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹8,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_9c1b4472.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Dual-tone saffron orange and ivory sheer drapes tied cleanly on tall entry arches',
        'Corner garlands crafted from red, yellow, and cream roses across every arch',
        'Row of golden multi-arm chandeliers above a bright red carpet with warm uplights',
      ],
      hi: [
        'केसरिया और सफेद नेट के दोहरे रंगों वाले आकर्षक प्लेटेड पर्दे',
        'हर आर्च के कोनों पर लाल, पीले और सफेद गुलाबों के घने फ्लोरल क्लस्टर',
        'ऊपर लटकते सुनहरे झूमर, लंबा रेड कारपेट और वार्म फ्लोर अपलाइट्स',
      ],
    },
    description: {
      en: 'A radiant multi-arch outdoor passage pairing festive orange-and-ivory drapery with golden chandeliers, tri-tone rose borders, and red carpet flooring.',
      hi: 'केसरिया व सफेद पर्दों, तीन रंगों के गुलाब कोनों और सुनहरे झूमरों से सजा लंबा व भव्य आउटडोर स्वागत कॉरिडोर।',
    },
  },
  {
    id: 'gate-peach-dove-quilted-vase-corridor',
    category: 'gate',
    title: {
      en: 'Peach Drape & Quilted Vase Banquet Gate',
      hi: 'पीच ड्रेप और क्विल्टेड पॉट बैंक्वेट गेट',
    },
    subtitle: {
      en: 'Blue-White Corner Florals, Hanging Doves & Floral Carpet',
      hi: 'नीले-सफेद फूल, लटकती सजावट और रंगीन फ्लोरल कारपेट',
    },
    styleLabel: {
      en: 'Designer Banquet Passage',
      hi: 'डिज़ाइनर बैंक्वेट पैसेज',
    },
    dimensions: 'Full Area',
    startingPrice: '₹8,500',
    setupTime: '4 hrs',
    image: '/assets/hd/image_e0c6a94e.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Peach and cream sheer pillar curtains anchored by tall quilted white floral pedestals',
        'Powder-blue, peach, and white floral corner garlands with hanging dove accents',
        'Vibrant multicolor floral aisle carpet running through illuminated arches',
      ],
      hi: [
        'पीच व क्रीम पर्दों के साथ दोनों ओर ऊंचे सफेद डिज़ाइनर फ्लावर पॉट',
        'कोनों पर आसमानी-नीले व पीच फूलों के गुच्छे और सुंदर हैंगिंग डेकोर',
        'पूरे कॉरिडोर में बिछा रंग-बिरंगा फ्लोरल कारपेट',
      ],
    },
    description: {
      en: 'A vibrant indoor-ready passage featuring peach-ivory drapes, powder-blue floral accents, tall quilted flower stands, and a rich floral walkway carpet.',
      hi: 'आसमानी-नीले व पीच फूलों, सफेद डिज़ाइनर पॉट्स और रंगीन कारपेट के साथ आकर्षक इनडोर स्वागत गेट।',
    },
  },
  {
    id: 'gate-blush-pink-draped-chandelier-walkway',
    category: 'gate',
    title: {
      en: 'Blush Pink Draped Chandelier Walkway',
      hi: 'ब्लश पिंक ड्रेप्ड झूमर वॉकवे गेट',
    },
    subtitle: {
      en: 'Pastel Floral Headers, Crystal Chandeliers & Crimson Carpet',
      hi: 'पेस्टल फूलों की बॉर्डर, झूमर और मैरून प्रिंटेड कारपेट',
    },
    styleLabel: {
      en: 'Pastel Palace Corridor',
      hi: 'पेस्टल पैलेस कॉरिडोर',
    },
    dimensions: 'Full Area',
    startingPrice: '₹9,500',
    setupTime: '4 hrs',
    image: '/assets/hd/image_5ed63f40.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Soft rose-pink fabric drapes swept across tall white entry portals',
        'Pastel pink, peach, and ivory rose runners crowning each crossbeam',
        'Central vintage brass chandelier over an ornate crimson patterned walkway carpet',
      ],
      hi: [
        'सफेद पिलरों पर खूबसूरती से सजे हल्के गुलाबी (ब्लश पिंक) पर्दे',
        'ऊपरी बीम पर गुलाबी, पीच और क्रीम फूलों की घनी कतार',
        'बीच में लटकता सुनहरा झूमर और पारंपरिक लाल-सुनहरे पैटर्न वाला कारपेट',
      ],
    },
    description: {
      en: 'Softly gathered blush-pink drapes meet classic white arches, pastel floral crowns, and warm chandelier glow for an inviting baraat and guest welcome.',
      hi: 'हल्के गुलाबी पर्दों, पेस्टल फूलों और झूमर की रोशनी से सजा बेहद सुंदर व क्लासिक स्वागत कॉरिडोर।',
    },
  },
  {
    id: 'gate-royal-purple-wisteria-reception',
    category: 'gate',
    title: {
      en: 'Royal Purple & White Wisteria Reception Gate',
      hi: 'रॉयल पर्पल और सफेद विस्टीरिया रिसेप्शन गेट',
    },
    subtitle: {
      en: 'Violet Drapery, Hanging Wisteria Canopy & Welcome Easel',
      hi: 'बैंगनी पर्दे, लटकती सफेद लताएं और वेलकम स्टैंड बोर्ड',
    },
    styleLabel: {
      en: 'Royal Violet Canopy',
      hi: 'रॉयल वायलेट कैनोपी गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,500',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_6ac9cf7d.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rich royal-purple and lavender layered drapes framing wide white pillars',
        'Overhead white wisteria ceiling canopy paired with deep violet & cream florals',
        'Custom gold-framed floral welcome board set along a matching patterned carpet',
      ],
      hi: [
        'गहरे बैंगनी और लैवेंडर रंग के लेयर्ड पर्दों से सजे भव्य खंभे',
        'ऊपर छत से लटकती सफेद विस्टीरिया लताएं और बैंगनी-सफेद फूलों की सजावट',
        'प्रवेश द्वार पर फूलों से सजा वेलकम साइनबोर्ड और मैचिंग कारपेट',
      ],
    },
    description: {
      en: 'An opulent purple-and-lavender welcome corridor finished with hanging white wisteria blooms, dense orchid-rose arches, and a personalized reception stand.',
      hi: 'गहरे बैंगनी पर्दों, सफेद लटकती फूलों की लताओं और कस्टम वेलकम बोर्ड के साथ शाही रिसेप्शन प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-couple-portrait-pink-yellow',
    category: 'gate',
    title: {
      en: 'Couple Portrait & Pink-Yellow Gate',
      hi: 'कपल फोटो बोर्ड व गुलाबी-पीला स्वागत गेट',
    },
    subtitle: {
      en: 'Personalized Welcome Standees & Red Carpet',
      hi: 'दूल्हा-दुल्हन फोटो पैनल, फूलों के खंभे और लाल कारपेट',
    },
    styleLabel: {
      en: 'Personalized Grand Welcome',
      hi: 'कपल फोटो वाला भव्य स्वागत',
    },
    dimensions: 'Full Area',
    startingPrice: '₹12,500',
    setupTime: '5 hrs',
    image: '/assets/hd/image_a8400b92.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Dual floral-framed custom couple welcome portrait panels on both wings',
        'Pink, yellow & white box-floral pillars with pink-and-gold corridor drapes',
        'Full red-carpet runway illuminated with warm floor focus lights',
      ],
      hi: [
        'गेट के दोनों ओर फूलों से सजे दूल्हा-दुल्हन के बड़े वेलकम फोटो बोर्ड',
        'गुलाबी, पीले, सफेद फूलों के पिलर और गुलाबी-सुनहरे पर्दों का गलियारा',
        'वार्म फ्लोर लाइटिंग के साथ लंबा लाल कारपेट वॉकवे',
      ],
    },
    description: {
      en: 'A welcoming statement gateway featuring twin floral-bordered couple portrait boards, vibrant pink and yellow drapes, and a lit red-carpet passage.',
      hi: 'दोनों तरफ कपल फोटो स्टैंडी, गुलाबी-पीले पर्दे और रोशन लाल कारपेट वाला व्यक्तिगत और भव्य स्वागत द्वार।',
    },
  },
  {
    id: 'gate-peacock-collection-four',
    category: 'gate',
    title: {
      en: 'Peacock Crest & Triple-Bay Gate Series',
      hi: 'मयूर क्राउन और ट्रिपल-बे भव्य गेट सीरीज़',
    },
    subtitle: {
      en: '4 Custom Grand Facade & Multi-Arch Options',
      hi: 'मयूर आकृति, गुलाबी-पीले पर्दे और पैटर्न पिलर वाले 4 शाही डिज़ाइन',
    },
    styleLabel: {
      en: 'Grand Lawn & Tent Facade',
      hi: 'विशाल लॉन एवं टेंट एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹13,500',
    setupTime: '5 hrs',
    image: '/assets/hd/image_1fe14e82.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Choice of twin sculpted peacock crest or triple-arch facade frames',
        'Rich pink, yellow, red, and aqua drape combinations with red carpet',
        'Printed floral pillar cladding and roman column accents',
      ],
      hi: [
        'दोनों सिरों पर मयूर आकृति या तीन-मेहराब वाले भव्य फ्रंट के विकल्प',
        'गुलाबी, पीले, लाल और एक्वा पर्दों के साथ लंबा लाल कारपेट',
        'फूलों की बॉर्डर और रोमन पिलर के साथ आकर्षक फिनिशिंग',
      ],
    },
    description: {
      en: 'A signature four-style grand entrance collection offering twin-peacock arches, triple-bay floral portals, and custom tent facades for large weddings.',
      hi: 'बड़े विवाह समारोह के लिए मयूर आकृति और तीन-भाग वाले भव्य स्वागत गेट के चार शानदार कस्टम डिज़ाइन।',
    },
  },
  {
    id: 'gate-royal-palace-catalog',
    category: 'gate',
    title: {
      en: 'Heritage Palace & Dome Gate Series',
      hi: 'शाही पैलेस और डोम स्वागत गेट संग्रह',
    },
    subtitle: {
      en: '10 Grand Baraat Gateway Architecture Styles',
      hi: 'राजमहल, मेहराब और गुंबद शैली के 10 भव्य स्वागत द्वार',
    },
    styleLabel: {
      en: 'Mega Wedding Entrance',
      hi: 'मेगा वेडिंग एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹15,000',
    setupTime: '6 hrs',
    image: '/assets/hd/image_ec484abb.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Includes gold palace crowns, red lattice gates & Rajasthani dome arches',
        'Available with welcome nameplates, couple banners & red-carpet lawns',
        'Heavy-duty steel truss framing engineered for wide baraat entries',
      ],
      hi: [
        'गोल्ड पैलेस क्राउन, लाल जालीदार गेट और राजस्थानी गुंबद शैली के डिज़ाइन',
        'दूल्हा-दुल्हन के नाम का बोर्ड, बैनर और ग्रीन-रेड कारपेट के साथ',
        'विशाल बारात प्रवेश के लिए मजबूत स्टील ट्रस फ्रेमिंग',
      ],
    },
    description: {
      en: 'Our flagship mega-entrance catalog featuring palace arches, illuminated heart frames, dome facades, and custom-draped welcome gateways.',
      hi: 'शाही बारात स्वागत के लिए राजमहल आर्च, गोल्डन क्राउन, जालीदार फ्रेम और नामपट्ट वाले 10 बड़े प्रवेश द्वारों का संग्रह।',
    },
  },
  {
    id: 'gate-festive-six-showcase',
    category: 'gate',
    title: {
      en: 'Festive Floral & Peacock Gate Set',
      hi: 'रंगीन फ्लोरल व मयूर स्वागत गेट सेट',
    },
    subtitle: {
      en: '6 Colorful Arch, Circular & Swag Gate Styles',
      hi: 'सर्कल आर्च, मयूर और रंगीन पर्दों के 6 सुंदर स्वागत गेट',
    },
    styleLabel: {
      en: 'Traditional & Vibrant Entry',
      hi: 'रंगारंग पारंपरिक एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹11,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_f73ef9cc.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Includes double-ring floral tunnels, peacock crowns & rainbow arches',
        'Supports custom couple name boards and red-carpet entry runners',
        'Bright festive color palettes tailored for day or night events',
      ],
      hi: [
        'डबल-रिंग फ्लोरल टनल, मयूर मुकुट और इंद्रधनुषी मेहराब डिज़ाइन',
        'कपल नेम बोर्ड और लाल कारपेट वॉकवे लगाने की पूरी सुविधा',
        'दिन और रात दोनों समय के कार्यक्रमों के लिए चमकदार रंग संयोजन',
      ],
    },
    description: {
      en: 'Six versatile entrance gate concepts ranging from round floral arches and twin-peacock frames to multi-draped corridors with couple nameplates.',
      hi: 'गोल फ्लोरल आर्च, मयूर गेट और कपल नेम बोर्ड वाले रंगीन प्रवेश द्वारों का बहुमुखी संग्रह।',
    },
  },
  {
    id: 'gate-starry-tunnel-royalblue-carpet',
    category: 'gate',
    title: {
      en: 'Starry Fairy-Light Tunnel & Royal Blue Carpet Gate',
      hi: 'स्टारी फेयरी-लाइट टनल और रॉयल ब्लू कारपेट गेट',
    },
    subtitle: {
      en: 'LED Curtain Corridor, Geometric White Frames & Floor Uplights',
      hi: 'एलईडी पर्दा कॉरिडोर, सफेद टनल फ्रेम और ग्राउंड स्पॉटलाइट्स',
    },
    styleLabel: {
      en: 'Modern Night Tunnel',
      hi: 'मॉडर्न नाइट टनल गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹14,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_aacf606a.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Sequential matte-white square tunnel arches lined with cascading LED light curtains',
        'Overhead starry string-light canopy creating a celestial night-entry tunnel',
        'Deep royal-blue aisle carpet paired with crisp floor-mounted column spotlights',
      ],
      hi: [
        'चमकीले एलईडी लाइट पर्दों से सजे कतारबद्ध सफेद चौकोर टनल आर्च',
        'ऊपर छत पर तारों जैसी जगमगाती स्ट्रिंग-लाइट कैनोपी',
        'गहरा रॉयल-ब्लू कारपेट और खंभों के पास लगी आकर्षक ग्राउंड स्पॉटलाइट्स',
      ],
    },
    description: {
      en: 'A sleek architectural tunnel entrance draped in cascading warm fairy-light curtains and illuminated royal-blue carpeting for glamorous evening receptions.',
      hi: 'रिसेप्शन और शाम की एंट्री के लिए चमकते एलईडी लाइट पर्दों और रॉयल-ब्लू कारपेट वाला आधुनिक व भव्य टनल स्वागत द्वार।',
    },
  },
  {
    id: 'gate-illuminated-violet-pillar-lantern-hall',
    category: 'gate',
    title: {
      en: 'Illuminated Violet Pillar & White Swag Gate',
      hi: 'इलुमिनेटेड वायलेट पिलर और व्हाइट स्वैग गेट',
    },
    subtitle: {
      en: 'Glowing LED Columns, Red Glass Lanterns & Crimson Carpet',
      hi: 'चमकते पर्पल एलईडी खंभे, लाल कंदील और रेड कारपेट',
    },
    styleLabel: {
      en: 'Glow Pillar Corridor',
      hi: 'ग्लो पिलर कॉरिडोर',
    },
    dimensions: 'Full Area',
    startingPrice: '₹9,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_8de6f790.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Internally lit purple-magenta acrylic columns contrasting crisp white cross-drapes',
        'Top white floral arch strips accented with hanging red Moroccan glass lanterns',
        'Royal patterned red carpet guiding guests straight toward the main hall',
      ],
      hi: [
        'अंदर से रोशन बैंगनी-मजेंटा एलईडी खंभे और ऊपर सफेद नेट के पर्दे',
        'फूलों की पट्टी से लटकती खूबसूरत लाल कांच की कंदीलें (लालटेन)',
        'पारंपरिक पैटर्न वाला रेड कारपेट जो शानदार नाइट लुक देता है',
      ],
    },
    description: {
      en: 'Statement evening corridor anchored by glowing violet light pillars, clean white sheer swags, hanging red lanterns, and patterned crimson carpeting.',
      hi: 'रात में चमकने वाले बैंगनी लाइट पिलर्स, सफेद पर्दों और लटकती लाल कंदीलों वाला आकर्षक वेडिंग कॉरिडोर।',
    },
  },
  {
    id: 'gate-soft-blush-satin-minimalist-doorway',
    category: 'gate',
    title: {
      en: 'Soft Blush Satin Minimalist Hall Gate',
      hi: 'सॉफ्ट ब्लश साटिन मिनिमलिस्ट हॉल गेट',
    },
    subtitle: {
      en: 'Pastel Satin Tie-Backs & Delicate Rose Sprays',
      hi: 'सादा पेस्टल साटिन ड्रेप और नाजुक गुलाब बुके',
    },
    styleLabel: {
      en: 'Minimalist Pastel Entry',
      hi: 'मिनिमलिस्ट पेस्टल एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_abf7e472.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Smooth blush-pink satin drapes softly tied to frame clean hall portals',
        'Delicate pastel rose & fern arrangement along the header and tie-back knot',
        'Understated luxury aesthetic ideal for engagement and daytime ceremonies',
      ],
      hi: [
        'हल्के ब्लश पिंक साटिन के चिकने और सजे हुए पर्दे',
        'ऊपरी कोने व टाई-बैक पर नाजुक गुलाबी फूलों और हरी पत्तियों का स्प्रे',
        'सगाई, रोका और दिन के कार्यक्रमों के लिए बेहद सोबर व क्लासी डिज़ाइन',
      ],
    },
    description: {
      en: 'Refined minimalist entrance draped in silky blush-pink satin with delicate rose clusters—bringing soft elegance to indoor foyers and boutique venues.',
      hi: 'हल्के गुलाबी साटिन पर्दों और सुंदर फूलों की सजावट वाला बेहद शांत, सोबर और एलिगेंट प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-crimson-chrysanthemum-door',
    category: 'gate',
    title: {
      en: 'Crimson Drape & Palm Floral Gate',
      hi: 'लाल पर्दे और पीले फूलों का प्रवेश द्वार',
    },
    subtitle: {
      en: 'Yellow Chrysanthemums, Palm Loops & Red Net',
      hi: 'पीली गुलदाउदी, हरी पत्तियों और लाल शीयर पर्दे वाला गेट',
    },
    styleLabel: {
      en: 'Compact Banquet Entry',
      hi: 'इनडोर बैंक्वेट एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_967dd04c.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Overhead canopy of bright yellow mums, orange lilies & folded palm leaves',
        'Rich crimson sheer tie-back drapes framing the doorway sides',
        'Side pillar floral bouquet matching the overhead garland',
      ],
      hi: [
        'दरवाजे के ऊपर पीली गुलदाउदी और मुड़ी हुई हरी पत्तियों की सघन बॉर्डर',
        'दोनों ओर बंधे हुए गहरे लाल शीयर पर्दे',
        'किनारे पर मैचिंग पीले-लाल फूलों का गुलदस्ता',
      ],
    },
    description: {
      en: 'An inviting indoor hall entrance combining crimson sheer curtains with a lush overhead band of yellow chrysanthemums and folded palm leaves.',
      hi: 'इनडोर हॉल प्रवेश द्वार के लिए गहरे लाल पर्दों और पीले फूलों व हरी पत्तियों की ताजगी भरी सजावट।',
    },
  },
  {
    id: 'gate-golden-peach-couple-easel-foyer',
    category: 'gate',
    title: {
      en: 'Golden Peach Drape & Couple Easel Gate',
      hi: 'गोल्डन पीच ड्रेप और कपल ईज़ल वेलकम गेट',
    },
    subtitle: {
      en: 'Swept Apricot Curtains, Gold Stands & Welcome Portrait Board',
      hi: 'खुबानी-पीच पर्दे, गोल्डन स्टैंड और वेलकम फोटो बोर्ड',
    },
    styleLabel: {
      en: 'Couple Welcome Foyer',
      hi: 'कपल वेलकम फोयर',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_8307fca0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crossed apricot-peach and ivory chiffon drapes sweeping smoothly over foyer doors',
        'Sunny yellow, peach, and magenta flower clusters anchored on twin gold stands',
        'Wooden welcome easel decorated with fresh blooms right beside the entrance',
      ],
      hi: [
        'पीच और आइवरी शिफॉन पर्दों की खूबसूरत क्रॉस ड्रेपिंग',
        'किनारों पर सुनहरे स्टैंड्स में सजे पीले, पीच और गुलाबी फूलों के बुके',
        'फूलों से सजा हुआ पर्सनलाइज्ड वेलकम बोर्ड ईज़ल स्टैंड',
      ],
    },
    description: {
      en: 'Personalized banquet foyer entrance featuring swept peach-and-ivory chiffon, sunlit yellow-rose clusters on gold pedestals, and a floral welcome board.',
      hi: 'पीच-सफेद पर्दों, गोल्डन फ्लावर स्टैंड्स और फूलों से सजे वेलकम बोर्ड वाला आधुनिक रिसेप्शन एंट्री गेट।',
    },
  },
  {
    id: 'gate-brick-arch-pink-ivory-swag',
    category: 'gate',
    title: {
      en: 'Rustic Brick Pink & Ivory Swag Gate',
      hi: 'रस्टिक ब्रिक पिंक और आइवरी स्वैग गेट',
    },
    subtitle: {
      en: 'Scalloped Valance Drape, Multicolor Blooms & Potted Palms',
      hi: 'झालरदार पर्दे, बहुरंगी फूलों के गुच्छे और गमले',
    },
    styleLabel: {
      en: 'Venue Courtyard Doorway',
      hi: 'कोर्टयार्ड डोरवे गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_f08996a0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Layered blush-pink and ivory scalloped valance framing stone or brick doorways',
        'Pastel rose and aster corner bouquets paired with center floral medallion',
        'Matched with natural greenery planters flanking the entrance threshold',
      ],
      hi: [
        'ईंट या स्टोन वाली दीवार के दरवाजे पर पिंक व आइवरी रंग की सुंदर झालर',
        'कोनों व बीच में रंग-बिरंगे गुलाबों और फूलों के ताज़े गुच्छे',
        'प्रवेश द्वार के दोनों तरफ रखे हरे-भरे सजावटी पौधे',
      ],
    },
    description: {
      en: 'A welcoming scalloped valance and sheer curtain frame softened with multicolor floral posies and green foliage—ideal for farmhouse and brick-wall venues.',
      hi: 'फार्महाउस या ब्रिक-वॉल दरवाजों के लिए पिंक-आइवरी झालरदार पर्दों और ताज़े फूलों वाला प्यारा स्वागत द्वार।',
    },
  },
  {
    id: 'gate-palm-garden-pink-rose-canopy',
    category: 'gate',
    title: {
      en: 'Palm Garden White & Pink-Rose Canopy Gate',
      hi: 'पाम गार्डन व्हाइट और पिंक-रोज़ कैनोपी गेट',
    },
    subtitle: {
      en: 'Lush Pink Rose Overhead Beam & Billowing White Columns',
      hi: 'सफेद कॉलम पर गुलाबी फूलों का घना ऊपरी बॉर्डर',
    },
    styleLabel: {
      en: 'Tropical Lawn Welcome',
      hi: 'ट्रॉपिकल लॉन वेलकम',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3.5 hrs',
    image: '/assets/hd/image_e1efb2b3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Dense top canopy crafted from deep crimson, fuchsia, and blush pink roses',
        'Flowing pure-white sheer drapes tied gracefully onto wide outdoor gate posts',
        'Designed for sunlit palm lawns, poolside mandaps, and garden receptions',
      ],
      hi: [
        'गेट के पूरे ऊपरी हिस्से पर लाल और गुलाबी गुलाबों का घना और रंगीन बॉर्डर',
        'दोनों ओर बंधे लहराते सफेद पारदर्शी पर्दे',
        'पाम ट्री वाले गार्डन और पूलसाइड वेडिंग के लिए शानदार लुक',
      ],
    },
    description: {
      en: 'Set beneath tall garden palms, this crisp white draped archway features a full, unbroken floral crown in vibrant shades of crimson and blush pink.',
      hi: 'सफेद लहराते पर्दों के ऊपर गहरे लाल और गुलाबी गुलाबों के घने बॉर्डर से सजा गार्डन व लॉन वेलकम गेट।',
    },
  },
  {
    id: 'gate-ivory-satin-tri-bouquet-portal',
    category: 'gate',
    title: {
      en: 'Ivory Satin & Tri-Bouquet Floral Portal',
      hi: 'आइवरी साटिन और तीन-बुके फ्लोरल गेट',
    },
    subtitle: {
      en: 'Layered White Satin Curtains & Cream-Blush Flower Clusters',
      hi: 'सफेद साटिन पर्दे और तीन क्रीम-गुलाबी फूलों के गुच्छे',
    },
    styleLabel: {
      en: 'Pure Ivory Romance',
      hi: 'प्योर आइवरी रोमांस',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_9b568396.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Luxurious pleated ivory satin side panels with draped cross-tie curtains',
        'Three balanced floral bouquets packed with cream roses, blush carnations, and ferns',
        'Bright white carpet runner delivering an immaculate fairytale aesthetic',
      ],
      hi: [
        'शानदार सफेद-आइवरी साटिन के प्लेटेड पर्दे और क्रॉस टाई-बैक',
        'शीर्ष व दोनों ओर क्रीम और ब्लश गुलाबों के तीन घने सजावटी बुके',
        'सफेद रनवे कारपेट के साथ परीकथा जैसा शाही व स्वच्छ लुक',
      ],
    },
    description: {
      en: 'An all-ivory satin gateway styled with three lush bouquets of cream and blush roses over crisp white flooring for luminous photo-ready entries.',
      hi: 'आइवरी साटिन पर्दों और क्रीम-गुलाबी फूलों के तीन बड़े गुच्छों से बना बेहद शानदार फोटो-रेडी प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-rani-pink-champagne-carved-door',
    category: 'gate',
    title: {
      en: 'Rani Pink & Champagne Carved-Door Gate',
      hi: 'रानी पिंक और शैंपेन कार्व्ड-डोर गेट',
    },
    subtitle: {
      en: 'Layered Cross-Drapes, Rose Posies & Festive Entry Runner',
      hi: 'क्रॉस शीयर पर्दे, गुलाब के गुच्छे और एंट्री कारपेट',
    },
    styleLabel: {
      en: 'Boutique Hall Welcome',
      hi: 'बुटीक हॉल वेलकम',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_8ecb4634.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Vibrant rani-pink outer curtain columns paired with champagne sheer cross-swags',
        'Fresh pink-rose floral crown and matching bouquet tie-backs at waist height',
        'Framed cleanly around carved wooden heritage entrance doors',
      ],
      hi: [
        'बाहरी ओर गहरे रानी पिंक पर्दे और अंदर शैंपेन रंग की क्रॉस नेट ड्रेपिंग',
        'ऊपर व किनारों पर ताज़े गुलाबी गुलाबों और हरी पत्तियों के बुके',
        'लकड़ी के नक्काशीदार मुख्य द्वार की खूबसूरती बढ़ाने वाली सजीली डिज़ाइन',
      ],
    },
    description: {
      en: 'Graceful boutique doorway styling combining vivid rani-pink side frames, crossed champagne sheer curtains, and clusters of soft pink roses.',
      hi: 'रानी पिंक और हल्के गोल्डन-शैंपेन पर्दों व गुलाबी गुलाबों के साथ हॉल के दरवाजे की शानदार सजावट।',
    },
  },
  {
    id: 'gate-lilac-mauve-pleated-lawn-arch',
    category: 'gate',
    title: {
      en: 'Lilac-Mauve Pleated Square Lawn Gate',
      hi: 'लैलैक-मॉव प्लेटेड स्क्वायर लॉन गेट',
    },
    subtitle: {
      en: 'Monochrome Mauve Drapery, Asymmetric Florals & Ground Beds',
      hi: 'लैवेंडर प्लेटेड पर्दे और नीचे फूलों की क्यारी',
    },
    styleLabel: {
      en: 'Editorial Lilac Frame',
      hi: 'एडिटोरियल लैलैक फ्रेम',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_b84047c6.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Contemporary monochrome lilac-mauve pleated drapes wrapping the entire square frame',
        'Diagonal white-and-pink floral spray balanced by twin base flower beds',
        'Eye-catching editorial frame doubling as an outdoor couple photo booth',
      ],
      hi: [
        'पूरे चौकोर फ्रेम पर लैवेंडर-मॉव रंग के ट्रेंडी प्लेटेड पर्दे',
        'एक ऊपरी कोने पर सफेद-गुलाबी फूलों का बड़ा गुच्छा और नीचे फूलों के बेड',
        'वेलकम गेट के साथ-साथ आउटडोर कपल फोटोशूट के लिए भी परफेक्ट फ्रेम',
      ],
    },
    description: {
      en: 'A stylish monochrome lilac-mauve square archway styled with asymmetric pastel florals and blooming base planters right on the green lawn.',
      hi: 'लैलैक-मॉव प्लेटेड पर्दों और नीचे सजे ताज़े फूलों के बेड्स वाला आधुनिक गार्डन स्वागत व फोटो फ्रेम।',
    },
  },
  {
    id: 'gate-white-satin-curved-arch-peach-rose',
    category: 'gate',
    title: {
      en: 'White Satin Curved Arch & Peach Rose Aisle',
      hi: 'व्हाइट साटिन कर्व्ड आर्च और पीच रोज़ आइल गेट',
    },
    subtitle: {
      en: 'Curved Satin Portal, Flanking Aisle Pillars & Red Carpet',
      hi: 'गोलाकार सफेद साटिन आर्च, आइल पिलर्स और रेड कारपेट',
    },
    styleLabel: {
      en: 'Church-Style Garden Arch',
      hi: 'कर्व्ड आर्च और आइल डेकोर',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3.5 hrs',
    image: '/assets/hd/image_066bbc96.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rounded white satin-wrapped archway topped with twin peach-coral rose crowns',
        'Four matching white-draped aisle pillars tied with crimson ribbons and floral heads',
        'Full red walkway carpet guiding the bride and groom entrance',
      ],
      hi: [
        'सफेद साटिन से लिपटा गोलाकार आर्च जिस पर पीच और कोरल गुलाबों के गुच्छे हैं',
        'रास्ते के दोनों ओर लाल रिबन व फूलों से सजे चार सफेद ड्रेप्ड पिलर्स',
        'ब्राइड-ग्रूम एंट्री के लिए बिछा लंबा रेड कारपेट',
      ],
    },
    description: {
      en: 'Romantic curved white-satin archway complemented by peach-rose crowns and four matching draped aisle pillars along a plush red walkway.',
      hi: 'गोलाकार सफेद साटिन आर्च, पीच गुलाबों के गुच्छों और मैचिंग पिलर्स से सजा बेहद रोमांटिक एंट्री वॉकवे।',
    },
  },
  {
    id: 'gate-mustard-gold-satin-foyer-easel',
    category: 'gate',
    title: {
      en: 'Mustard-Gold Satin Foyer Welcome Gate',
      hi: 'मस्टर्ड-गोल्ड साटिन फोयर वेलकम गेट',
    },
    subtitle: {
      en: 'Royal Gold Drapes, Warm Uplights & Welcome Sign Easel',
      hi: 'सुनहरे साटिन पर्दे, वार्म लाइटिंग और वेलकम ईज़ल बोर्ड',
    },
    styleLabel: {
      en: 'Royal Gold Banquet Gate',
      hi: 'रॉयल गोल्ड बैंक्वेट गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_baf55911.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Lustrous mustard-gold satin swag and pleated side panels over doorway',
        'Rich pastel rose and orchid garlands framing the top arch and side columns',
        'Warm amber base uplights paired with a floral-crowned couple welcome easel',
      ],
      hi: [
        'दरवाजे के ऊपर चमकदार सुनहरे-पीले साटिन के झालरदार पर्दे',
        'ऊपर और किनारों पर पेस्टल गुलाबों व ऑर्किड फूलों का घना बॉर्डर',
        'नीचे से सुनहरी लाइटिंग और फूलों से सजा वेलकम साइनबोर्ड स्टैंड',
      ],
    },
    description: {
      en: 'Rich golden satin drapery meets lush pastel florals, warm ambient spotlights, and an ornate welcome easel for grand banquet hall entrances.',
      hi: 'सुनहरे साटिन पर्दों, वार्म लाइट्स और वेलकम बोर्ड के साथ बैंक्वेट हॉल के लिए बेहद शाही प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-peach-ivory-foyer-carnation-arch',
    category: 'gate',
    title: {
      en: 'Peach & Ivory Banquet Foyer Gate',
      hi: 'पीच और आइवरी बैंक्वेट फोयर गेट',
    },
    subtitle: {
      en: 'Pleated Doorway Swags, Fern Garlands & Side Tie-Backs',
      hi: 'दरवाजे के प्लेटेड पर्दे, फर्न पत्तियों व गुलाबों के गुच्छे',
    },
    styleLabel: {
      en: 'Compact Foyer Gate',
      hi: 'कॉम्पैक्ट फोयर गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_3f0ca701.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Neat peach and crisp white pleated curtains framing indoor hall double doors',
        'Top floral border woven with pink, yellow, and white carnations plus palm foliage',
        'Symmetrical floral tie-back bouquets cinching each side drape cleanly',
      ],
      hi: [
        'बैंक्वेट हॉल के मुख्य दरवाजे पर सजे पीच और सफेद प्लेटेड पर्दे',
        'ऊपर गुलाबी, पीले और सफेद फूलों व हरी पत्तियों का ताज़ा गार्लंड',
        'दोनों तरफ पर्दों को बांधते हुए सुंदर फ्लोरल टाई-बैक बुके',
      ],
    },
    description: {
      en: 'Clean and welcoming indoor doorway arch tailored for banquet halls and home entrances with peach-white pleats and fresh tri-color carnations.',
      hi: 'बैंक्वेट हॉल या मुख्य द्वार के लिए पीच-सफेद पर्दों और तीन रंगों के ताज़े फूलों से बना आकर्षक वेलकम गेट।',
    },
  },
  {
    id: 'gate-white-sheer-ivy-blush-canopy',
    category: 'gate',
    title: {
      en: 'White Sheer & Trailing Ivy Blush-Rose Gate',
      hi: 'व्हाइट शीयर और आइवी बेल ब्लश-रोज़ गेट',
    },
    subtitle: {
      en: 'Cross-Draped Portal, Hanging Green Vines & Pink Roses',
      hi: 'क्रॉस सफेद पर्दे, लटकती हरी बेल और गुलाबी गुलाब',
    },
    styleLabel: {
      en: 'Botanical Sheer Arch',
      hi: 'बोटैनिकल शीयर आर्च',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_523a0fa8.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Twin white sheer cross-drapes tied cleanly on slender ivory portal pillars',
        'Botanical ivy vines interwoven with soft blush-pink and cream garden roses',
        'Pairs seamlessly with crimson aisle carpet and indoor ballroom ceilings',
      ],
      hi: [
        'दोनों पिलरों पर सुंदर ढंग से बंधे सफेद पारदर्शी क्रॉस पर्दे',
        'हल्के गुलाबी व क्रीम गुलाबों के बीच लिपटी हरी आइवी की लताएं',
        'इनडोर हॉल और रेड कारपेट के साथ नेचुरल और फ्रेश लुक',
      ],
    },
    description: {
      en: 'Airy white chiffon curtains entwined with trailing green ivy vines and blush-pink roses, creating a fresh botanical threshold.',
      hi: 'हल्के गुलाबी गुलाबों और लहराती हरी लताओं के साथ सफेद शिफॉन पर्दों का ताज़गी भरा बोटैनिकल प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-sheer-orchid-lobby',
    category: 'gate',
    title: {
      en: 'Sheer Net & Orchid Lobby Gate',
      hi: 'शीयर नेट और ऑर्किड लॉबी स्वागत गेट',
    },
    subtitle: {
      en: 'White Net Drape with Red, Pink & Purple Florals',
      hi: 'सफेद नेट ड्रेप और लाल-गुलाबी ऑर्किड फूलों का प्रवेश द्वार',
    },
    styleLabel: {
      en: 'Modern Banquet Entry',
      hi: 'मॉडर्न बैंक्वेट एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_ef442b98.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Asymmetric flowing white sheer net curtain framing the doorway',
        'Dense floral top bar with red carnations, pink roses & purple orchids',
        'Coordinated floor floral clusters at both column bases',
      ],
      hi: [
        'प्रवेश द्वार पर सलीके से ड्रेप किया गया सफेद शीयर नेट पर्दा',
        'लाल कार्नेशन, गुलाबी गुलाब और बैंगनी ऑर्किड का ऊपरी फ्लोरल बॉर्डर',
        'दोनों खंभों के आधार पर मैचिंग फ्लोरल पॉट अरेंजमेंट',
      ],
    },
    description: {
      en: 'A crisp, contemporary entrance arch combining airy white net draping with vibrant red, pink, and orchid floral clusters for hotel foyers and banquet lobbies.',
      hi: 'होटल लॉबी और बैंक्वेट हॉल के लिए सफेद नेट ड्रेप और रंगीन ऑर्किड फूलों से सजा आधुनिक स्वागत द्वार।',
    },
  },
  {
    id: 'gate-sunshine-yellow-white-lattice-door',
    category: 'gate',
    title: {
      en: 'Sunshine Yellow & White Lattice-Door Gate',
      hi: 'सनशाइन येलो और सफेद जालीदार डोर गेट',
    },
    subtitle: {
      en: 'Haldi-Ready Citrus Pleats & Matching Yellow-White Roses',
      hi: 'चमकदार पीले-सफेद पर्दे और पीले-सफेद गुलाबों के गुच्छे',
    },
    styleLabel: {
      en: 'Auspicious Haldi Doorway',
      hi: 'शुभ हल्दी डोरवे गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_d5794fcc.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Radiant sunshine-yellow and crisp white pleated drapes framing lattice hall doors',
        'Full overhead garland of yellow & ivory carnations accented with green palm fronds',
        'Coordinated side curtain floral bouquets tied neatly at mid-height',
      ],
      hi: [
        'जालीदार दरवाजे के चारों ओर चमकदार पीले और सफेद प्लेटेड पर्दे',
        'ऊपर पीले-सफेद फूलों और ताड़ के पत्तों का ताज़ा तोरण',
        'साइड के पर्दों पर लगे मैचिंग पीले व सफेद गुलाबों के बुके',
      ],
    },
    description: {
      en: 'Cheerful yellow-and-white doorway decor bursting with sunny carnations and palm leaves—ideal for Haldi ceremonies, daytime arrivals, and home rituals.',
      hi: 'हल्दी रस्म और दिन के मांगलिक अवसरों के लिए पीले-सफेद पर्दों व फूलों से सजी बेहद शुभ प्रवेश द्वार सज्जा।',
    },
  },
  {
    id: 'gate-home-pink-white-floral-l-arch',
    category: 'gate',
    title: {
      en: 'Home Entrance Pink-White Floral L-Arch Gate',
      hi: 'होम एंट्रेंस पिंक-व्हाइट फ्लोरल एल-आर्च गेट',
    },
    subtitle: {
      en: 'Dense Rose Pillar Column & Swept Pink-White Curtain',
      hi: 'फूलों का घना कॉलम और लहराते गुलाबी-सफेद पर्दे',
    },
    styleLabel: {
      en: 'Home & Villa Door Decor',
      hi: 'होम एवं विला डोर डेकोर',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_77d4a451.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Lush vertical floral pillar packed with blush roses, baby’s breath, and greenery',
        'Swept soft-pink and white sheer curtain forming an asymmetric designer doorway',
        'Ideal bespoke welcome frame for home weddings, engagement, and Haldi rituals',
      ],
      hi: [
        'एक तरफ गुलाबी-सफेद गुलाबों व जिप्सोफिला से बना घना फ्लोरल पिलर',
        'दूसरी तरफ खूबसूरती से बंधे हल्के गुलाबी और सफेद नेट के पर्दे',
        'घर के मुख्य द्वार, सगाई और हल्दी की रस्मों के लिए परफेक्ट डिज़ाइनर लुक',
      ],
    },
    description: {
      en: 'Modern asymmetric doorway decoration combining a dense floral L-column with gracefully gathered pink-and-white sheer drapes—tailored for homes and villas.',
      hi: 'घर या विला के दरवाजे के लिए एक ओर घने फूलों के पिलर और दूसरी ओर गुलाबी-सफेद पर्दों वाला ट्रेंडी गेट।',
    },
  },
  {
    id: 'gate-night-uplight-tunnel',
    category: 'gate',
    title: {
      en: 'Illuminated Night Tunnel Entry Gate',
      hi: 'रोशन नाइट टनल स्वागत गेट',
    },
    subtitle: {
      en: 'White & Crimson Drapes with Glowing Floral Roof',
      hi: 'सफेद-लाल पर्दे और रंगीन लाइटिंग वाला रात्रि प्रवेश द्वार',
    },
    styleLabel: {
      en: 'Evening Reception Tunnel',
      hi: 'रात्रि रिसेप्शन टनल',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3.5 hrs',
    image: '/assets/hd/image_4d671d8c.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Multi-color floral crown lit with emerald & warm LED spotlights',
        'Tie-back white corridor curtains over crimson side pillars',
        'Suspended hanging blossoms & warm Edison bulbs along the tunnel',
      ],
      hi: [
        'एलईडी स्पॉट लाइट से जगमगाता ऊपर का बहु-रंगी फ्लोरल बॉर्डर',
        'लाल खंभों पर बंधे सफेद पर्दों का लंबा प्रवेश गलियारा',
        'टनल के भीतर लटकते फूल और वार्म बल्ब लाइटिंग',
      ],
    },
    description: {
      en: 'Built for dramatic evening arrivals, pairing crimson-wrapped pillars and tied white drapes with glowing LED uplighting and hanging tunnel florals.',
      hi: 'रात के कार्यक्रमों के लिए लाल-सफेद पर्दों, लटकते फूलों और रंगीन एलईडी लाइटिंग से जगमगाता टनल स्वागत द्वार।',
    },
  },
  {
    id: 'gate-minimalist-white-sheer-crimson-vine',
    category: 'gate',
    title: {
      en: 'White Sheer & Crimson-Rose Entry Gate',
      hi: 'सफेद शीयर और लाल गुलाब बेल एंट्री गेट',
    },
    subtitle: {
      en: 'Asymmetric Red-White Rose Vine & Red Carpet Aisle',
      hi: 'लाल-सफेद गुलाबों की बेल और रेड कारपेट वॉकवे',
    },
    styleLabel: {
      en: 'Classic Red & White',
      hi: 'क्लासिक लाल-सफेद गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_91fb4efa.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Softly gathered white sheer curtain frame creating a luminous doorway arch',
        'Cascading vine of crimson and ivory roses with lush eucalyptus foliage',
        'Clean red aisle runner with coordinated ribbon-tied pew accents',
      ],
      hi: [
        'प्रवेश द्वार पर सफेद पारदर्शी नेट पर्दों की मुलायम व चमकदार ड्रेपिंग',
        'एक तरफ ऊपर से नीचे आती लाल और सफेद गुलाबों की प्राकृतिक बेल',
        'लाल रिबन और रेड कारपेट के साथ सरल व आकर्षक एंट्री पाथ',
      ],
    },
    description: {
      en: 'Clean white sheer framing elevated with an organic trailing vine of deep red and ivory roses—perfect for serene ceremonies and courtyard receptions.',
      hi: 'सफेद शीयर पर्दों पर लाल और सफेद गुलाबों की खूबसूरत बेल से सजा बेहद सुहावना और क्लासिक गेट।',
    },
  },
  {
    id: 'gate-aqua-blush-candlelit-corridor',
    category: 'gate',
    title: {
      en: 'Aqua-Teal & Blush Candlelit Corridor Gate',
      hi: 'एक्वा-टील और ब्लश कैंडल कॉरिडोर गेट',
    },
    subtitle: {
      en: 'Gold Brocade Columns, Diya Racks & Pastel Swags',
      hi: 'गोल्डन ब्रोकेड खंभे, दीया कैंडल स्टैंड और पेस्टल पर्दे',
    },
    styleLabel: {
      en: 'Festive Diya Passage',
      hi: 'फेस्टिव दीया पैसेज',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_a807c49c.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Unique aqua-teal and blush-pink striped ceiling & side drapes on gold brocade pillars',
        'Multi-tier brass diya & candle stands flanking every gateway along the aisle',
        'Warm yellow chandelier lighting paired with geometric mosaic aisle carpeting',
      ],
      hi: [
        'गोल्डन ब्रोकेड पिलर्स पर एक्वा-नीले और ब्लश गुलाबी रंग के अनोखे पर्दे',
        'रास्ते के दोनों ओर सजे हुए मल्टी-लेयर पीतल के दीया व कैंडल स्टैंड',
        'पीले झूमर की रोशनी और सुंदर मोज़ेक पैटर्न कारपेट',
      ],
    },
    description: {
      en: 'A rich fusion walkway blending refreshing aqua-and-blush drapery with gold brocade pillars, traditional candle racks, and glowing chandeliers.',
      hi: 'एक्वा और गुलाबी पर्दों, गोल्डन पिलर्स व पारंपरिक दीया स्टैंड की रोशनी से सजा बेहद अनूठा स्वागत कॉरिडोर।',
    },
  },
  {
    id: 'gate-teal-cream-temple-bell-corridor',
    category: 'gate',
    title: {
      en: 'Deep Teal & Cream Temple-Bell Corridor',
      hi: 'डीप टील और क्रीम मंदिर-घंटी कॉरिडोर गेट',
    },
    subtitle: {
      en: 'Hanging Brass Bells, Moroccan Towers & Pastel Florals',
      hi: 'पीतल की घंटियाँ, मोरक्कन लैंप टावर और पेस्टल फूल',
    },
    styleLabel: {
      en: 'Royal Heritage Passage',
      hi: 'रॉयल हेरिटेज पैसेज',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_5cf98028.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Deep teal fabric-wrapped columns draped with pleated cream ceiling swags',
        'Rows of traditional hanging brass temple bells tucked into pastel floral beams',
        'Tall white lattice Moroccan lantern pedestals glowing softly at column bases',
      ],
      hi: [
        'गहरे टील रंग से लिपटे खंभे और छत पर क्रीम रंग के लहराते पर्दे',
        'फूलों के बीच लटकती पारंपरिक पीतल की घंटियों की कतार',
        'किनारों पर रोशन सफेद जालीदार मोरक्कन लालटेन टावर',
      ],
    },
    description: {
      en: 'An artistic South-meets-Royal corridor showcasing deep teal columns, hanging brass bells, pastel floral runners, and glowing white lantern towers.',
      hi: 'गहरे टील पर्दों, पीतल की लटकती घंटियों और जालीदार लाइट टावरों से सजा शाही पारंपरिक स्वागत द्वार।',
    },
  },
  {
    id: 'gate-crimson-white-hotel-glass-entry',
    category: 'gate',
    title: {
      en: 'Crimson Red & White Hotel Entry Gate',
      hi: 'क्रिमसन लाल और सफेद होटल एंट्री गेट',
    },
    subtitle: {
      en: 'Glass-Door Framing, Red-White Carnations & Side Bouquets',
      hi: 'कांच के मुख्य द्वार पर लाल-सफेद पर्दे और फूलों के बुके',
    },
    styleLabel: {
      en: 'Festive Red & White',
      hi: 'फेस्टिव रेड-व्हाइट गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_c3472163.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Bold auspicious red and white pleated drapes framing wide venue entrance doors',
        'Alternating crimson and white carnation arch studded with glossy palm leaves',
        'Matching side floral clusters anchoring the draped curtain tie-backs',
      ],
      hi: [
        'मुख्य दरवाजे के दोनों ओर शुभ लाल और सफेद रंग के प्लेटेड पर्दे',
        'लाल और सफेद कारनेशन फूलों व ताड़ के पत्तों से बना ऊपरी बॉर्डर',
        'साइड के पर्दों पर लगे मैचिंग लाल-सफेद फूलों के गुच्छे',
      ],
    },
    description: {
      en: 'An auspicious red-and-white doorway dressing designed for hotel ballrooms and banquet halls, accented with lush palm fronds and side bouquets.',
      hi: 'होटल व हॉल के प्रवेश द्वार के लिए शुभ लाल और सफेद रंग के पर्दों व फूलों से बनी क्लासिक सजावट।',
    },
  },
  {
    id: 'gate-contemporary-peach-hotpink-ribbon-door',
    category: 'gate',
    title: {
      en: 'Peach & Hot-Pink Ribbon Doorway Gate',
      hi: 'पीच और हॉट-पिंक रिबन डोरवे गेट',
    },
    subtitle: {
      en: 'Modern Vertical Ribbons & Pastel Bouquet Tie-Backs',
      hi: 'मॉडर्न वर्टिकल नेट रिबन और पेस्टल फूलों के गुच्छे',
    },
    styleLabel: {
      en: 'Modern Vertical Ribbon',
      hi: 'मॉडर्न रिबन स्टाइल',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_7ed581cf.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Sleek dual-tone vertical net ribbons in soft peach and vibrant hot pink',
        'Cinched with delicate pink-and-white floral bouquets over dark wooden doors',
        'Clean modern aesthetic tailored for contemporary banquet halls and Sangeet entries',
      ],
      hi: [
        'दरवाजे पर पीच और गहरे गुलाबी रंग के मॉडर्न वर्टिकल नेट पर्दे',
        'दोनों तरफ गुलाबी-सफेद फूलों के नाजुक बुके के साथ बंधी डिज़ाइन',
        'संगीत व आधुनिक बैंक्वेट हॉल के लिए बेहद साफ-सुथरा और ट्रेंडी लुक',
      ],
    },
    description: {
      en: 'Crisp contemporary doorway ribbons pairing soft peach and bold magenta-pink sheer panels with delicate pastel rose tie-backs.',
      hi: 'पीच और हॉट-पिंक वर्टिकल नेट पर्दों व पेस्टल गुलाब बुके से सजा आधुनिक और आकर्षक मुख्य द्वार।',
    },
  },
  {
    id: 'gate-garden-lawn-white-rose-arch',
    category: 'gate',
    title: {
      en: 'Garden Lawn White Sheer & White-Rose Gate',
      hi: 'गार्डन लॉन व्हाइट शीयर और सफेद गुलाब गेट',
    },
    subtitle: {
      en: 'Open-Air Meadow Frame, Crisp White Drapes & Greenery',
      hi: 'खुले लॉन में सफेद पर्दे, सफेद गुलाब और हरी पत्तियाँ',
    },
    styleLabel: {
      en: 'Daytime Lawn Portal',
      hi: 'डे-टाइम लॉन पोर्टल',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_a442d9ba.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Lightweight white sheer fabric billowing softly across a tall outdoor garden frame',
        'Three asymmetric corner arrangements of white roses and eucalyptus leaves',
        'Natural green lawn backdrop ideal for daytime nikah, varmala, or garden brunch',
      ],
      hi: [
        'खुले हरे लॉन में सफेद हवादार नेट पर्दों से बना ऊंचा वेलकम फ्रेम',
        'कोनों पर सफेद गुलाबों और ताज़ी हरी पत्तियों के तीन आकर्षक गुच्छे',
        'दिन के गार्डन फंक्शन, निकाह और सगाई समारोह के लिए उत्तम डिज़ाइन',
      ],
    },
    description: {
      en: 'Effortless open-lawn welcome arch dressed in billowing white chiffon and crisp white rose clusters against natural greenery.',
      hi: 'हरे-भरे गार्डन लॉन में लहराते सफेद पर्दों और सफेद गुलाबों के गुच्छों वाला सरल व मनमोहक स्वागत द्वार।',
    },
  },
  {
    id: 'gate-marigold-festival-arch',
    category: 'gate',
    title: {
      en: 'Golden Marigold & Jasmine Gate',
      hi: 'गेंदा और मोगरा पारंपरिक स्वागत गेट',
    },
    subtitle: {
      en: 'Layered Genda Garland Drapes & Floral Pillars',
      hi: 'पीले-नारंगी गेंदे की लड़ियों और सफेद फूलों के खंभों वाला द्वार',
    },
    styleLabel: {
      en: 'Traditional Haldi & Puja',
      hi: 'पारंपरिक हल्दी एवं पूजा',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3.5 hrs',
    image: '/assets/hd/image_4ae79f37.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Curved cascading curtain of fresh yellow & orange marigold strings',
        'Full-height white chrysanthemum & yellow rose floral side pillars',
        'Top crest floral arrangement with warm floor uplighters',
      ],
      hi: [
        'ताजे पीले और नारंगी गेंदे की लड़ियों का सुंदर घुमावदार पर्दा',
        'दोनों ओर सफेद व पीले फूलों से सजे ऊंचे फ्लोरल पिलर',
        'ऊपर सेंटर फ्लोरल क्राउन और नीचे वार्म लाइटिंग',
      ],
    },
    description: {
      en: 'A vibrant auspicious doorway draped in layered yellow and orange marigold garlands flanked by dense white-and-gold floral columns.',
      hi: 'शुभ अवसरों, हल्दी और विवाह प्रवेश के लिए पीले-नारंगी गेंदे की लड़ियों और सफेद फूलों वाला पारंपरिक गेट।',
    },
  },
  {
    id: 'gate-rainbow-semicircle-crown',
    category: 'gate',
    title: {
      en: 'Multicolor Semicircle Crown Gate',
      hi: 'रंगबिरंगा अर्ध-गोलाकार क्राउन गेट',
    },
    subtitle: {
      en: 'Vibrant Floral Arch Crown with Hanging Leaves',
      hi: 'रंगीन फूलों के अर्ध-गोलाकार मेहराब और गुलाबी नेट वाला गेट',
    },
    styleLabel: {
      en: 'Festive Baraat Gate',
      hi: 'फेस्टिव बारात गेट',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3.5 hrs',
    image: '/assets/hd/image_c4c04736.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Elevated multicolor semicircular floral dome above a wide lintel beam',
        'Hanging pink & white decorative leaf strings with pink net swags',
        'Bold magenta, yellow, red, and white floral color palette',
      ],
      hi: [
        'मुख्य बीम के ऊपर बना रंगीन फूलों का अर्ध-गोलाकार मेहराब',
        'मेहराब के भीतर लटकती गुलाबी-सफेद पत्तियां और गुलाबी नेट ड्रेप',
        'लाल, पीले, बैंगनी और सफेद फूलों की चमकदार सजावट',
      ],
    },
    description: {
      en: 'A celebratory wedding gate topped with a bright multicolor floral half-dome, pink net swags, and cascading heart-leaf strings.',
      hi: 'शादी और बारात स्वागत के लिए ऊपर रंगीन फूलों के मेहराब और गुलाबी नेट पर्दों वाला आकर्षक प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-gold-pillar-roses',
    category: 'gate',
    title: {
      en: 'Gold Pillar & Tri-Rose Archway',
      hi: 'गोल्डन पिलर और तीन-रंग गुलाब गेट',
    },
    subtitle: {
      en: 'Red, Yellow & White Rose Banding on Gold Frame',
      hi: 'सुनहरे फ्रेम पर लाल, पीले और सफेद गुलाबों की सजावट',
    },
    styleLabel: {
      en: 'Classic Heritage Hall',
      hi: 'क्लासिक हेरिटेज हॉल',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_08dc636c.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Metallic gold-wrapped square frame accented with lush green foliage',
        'Alternating color blocks of red, yellow, and white rosette clusters',
        'Complements marble foyers, welcome easels & brass deep-stands',
      ],
      hi: [
        'सुनहरे कपड़े से लिपटे पिलर और हरी पत्तियों वाला मजबूत फ्रेम',
        'लाल, पीले और सफेद गुलाबों के बारी-बारी बने आकर्षक पैटर्न',
        'वेलकम बोर्ड और पीतल के दीयों के साथ शानदार तालमेल',
      ],
    },
    description: {
      en: 'A regal gold-wrapped square entrance portal adorned with alternating bands of red, yellow, and white blooms for palace-style banquet doors.',
      hi: 'होटल या पैलेस हॉल के मुख्य द्वार के लिए सुनहरे खंभों और लाल, पीले, सफेद फूलों वाला शाही स्वागत गेट।',
    },
  },
  {
    id: 'gate-pink-pleated-corridor',
    category: 'gate',
    title: {
      en: 'Blush Pleated Drape & Lattice Gate',
      hi: 'गुलाबी प्लीटेड ड्रेप और गैलरी गेट',
    },
    subtitle: {
      en: 'Diagonal Rose Arch & White Jaali Passage',
      hi: 'तिरछे गुलाब आर्च और अंदरूनी जाली कॉरिडोर वाला स्वागत गेट',
    },
    styleLabel: {
      en: 'Grand Outdoor Passage',
      hi: 'भव्य आउटडोर कॉरिडोर',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_d0525253.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisp blush pink & ivory pleated fabric swags across wide pillars',
        'Sweeping diagonal rose-and-fern garland framing the central opening',
        'Leads into a coordinated peach-and-white cutwork jaali walkway',
      ],
      hi: [
        'मुख्य गेट पर गुलाबी और आइवरी प्लीटेड कपड़े की शानदार ड्रेपिंग',
        'एक ओर से दूसरी ओर जाता गुलाबी फूलों और लताओं का तिरछा आर्च',
        'अंदरूनी जालीदार कटवर्क कॉरिडोर और फ्लोरल मेहराब के साथ पूरा सेटअप',
      ],
    },
    description: {
      en: 'A refined wedding entryway combining blush pleated drapes, a sweeping rose-and-wisteria garland, and a matching interior lattice corridor.',
      hi: 'गुलाबी प्लीटेड ड्रेप, तिरछे गुलाबों की बेल और अंदरूनी जालीदार कॉरिडोर के साथ भव्य वेडिंग एंट्री गेट।',
    },
  },
  {
    id: 'gate-chandelier-corridor-flex',
    category: 'gate',
    title: {
      en: 'Sky-Blue Corridor & Chandelier Gate',
      hi: 'स्काई-ब्लू कॉरिडोर व झूमर स्वागत गेट',
    },
    subtitle: {
      en: 'Printed Drapes, Overhead Chandeliers & Couple Panels',
      hi: 'प्रिंटेड ड्रेप, लटकते झूमर और कपल फोटो वाला भव्य गेट',
    },
    styleLabel: {
      en: 'Luxury Lawn Walkway',
      hi: 'लग्ज़री लॉन वॉकवे',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '5.5 hrs',
    image: '/assets/hd/image_c172aa03.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Wide three-bay gateway with pastel sky-blue & floral printed curtains',
        'Row of suspended crystal chandeliers lining the red-and-blue runway',
        'Flanked by matching floral-crowned couple flex portrait bays',
      ],
      hi: [
        'हल्के नीले और फ्लोरल प्रिंटेड पर्दों वाला चौड़ा तीन-भाग का प्रवेश द्वार',
        'प्रवेश गलियारे की छत पर कतार से लटकते हुए आकर्षक झूमर',
        'दोनों ओर फूलों से सजे कपल फोटो पैनल और लाल-नीला कारपेट',
      ],
    },
    description: {
      en: 'An expansive reception walkway combining printed sky-blue drapes, dense floral borders, twin couple portrait bays, and a chandelier-lit red carpet.',
      hi: 'प्रिंटेड स्काई-ब्लू पर्दों, फूलों की बॉर्डर, कपल फोटो पैनल और झूमरों से जगमगाते कॉरिडोर वाला शानदार स्वागत गेट।',
    },
  },
  {
    id: 'gate-crimson-stairway-arch',
    category: 'gate',
    title: {
      en: 'Crimson & White Stairway Gate',
      hi: 'लाल और सफेद सीढ़ी स्वागत गेट',
    },
    subtitle: {
      en: 'Gerbera Floral Beam & Hanging Pearl Strings',
      hi: 'लाल-सफेद जरबेरा फूलों और मोती की लटों वाला सीढ़ी द्वार',
    },
    styleLabel: {
      en: 'Elevated Venue Entrance',
      hi: 'सीढ़ियों वाला भव्य द्वार',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_61121b86.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Thick overhead floral beam of red & white gerberas with palm fronds',
        'Dual red-and-white flowing drapes with brass pillar floral bouquets',
        'Delicate hanging white floral strings & matching stairway rail swag',
      ],
      hi: [
        'सीढ़ियों के ऊपर लाल और सफेद जरबेरा व पत्तियों का घना फ्लोरल बीम',
        'लाल-सफेद पर्दे और दोनों किनारों पर गोल्डन स्टैंड वाले गुलदस्ते',
        'सीढ़ी की रेलिंग तक फैली हुई सफेद लटकन और लाल कपड़ा',
      ],
    },
    description: {
      en: 'Designed specifically for elevated banquet staircases, featuring red and white blooms, cascading floral strings, and coordinated railing drapes.',
      hi: 'बैंक्वेट हॉल की सीढ़ियों के लिए खास तौर पर तैयार लाल-सफेद फूलों, लटकनों और रेलिंग ड्रेप वाला स्वागत द्वार।',
    },
  },
  {
    id: 'gate-maroon-chandelier-portal',
    category: 'gate',
    title: {
      en: 'Maroon Velvet & Chandelier Gate',
      hi: 'मैरून वेलवेट और झूमर स्वागत द्वार',
    },
    subtitle: {
      en: 'Crystal Chandeliers & Red-White Rose Arch',
      hi: 'झूमर, लाल-सफेद गुलाब और मैरून पर्दे वाला शाही गेट',
    },
    styleLabel: {
      en: 'Royal Baraat Welcome',
      hi: 'शाही बारात स्वागत',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '4.5 hrs',
    image: '/assets/hd/image_6f0f8b81.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Rich maroon pleated curtains with dense red & cream floral pedestals',
        'Overhead canopy of cascading white wisteria & warm crystal chandelier',
        'Focused warm par-can spotlights highlighting entrance depth',
      ],
      hi: [
        'मैरून पर्दे और दोनों तरफ लाल-सफेद गुलाबों के बड़े फ्लोरल बुके',
        'ऊपर लटकते सफेद विस्टेरिया फूल और रोशन क्रिस्टल झूमर',
        'प्रवेश द्वार को चमकाने के लिए वार्म स्पॉट लाइटिंग',
      ],
    },
    description: {
      en: 'An opulent banquet entrance framed with deep maroon curtains, red-and-white floral beds, cascading wisteria canopy, and a glowing chandelier.',
      hi: 'मैरून वेलवेट ड्रेप, लाल-सफेद फूलों और ऊपर लगे झूमर के साथ बारात स्वागत के लिए शाही प्रवेश द्वार।',
    },
  },
  {
    id: 'gate-emerald-balloon-portal',
    category: 'gate',
    title: {
      en: 'Emerald & Pearl Balloon Arch',
      hi: 'ग्रीन और व्हाइट बैलून स्वागत गेट',
    },
    subtitle: {
      en: 'Crisp Double-Door Banquet Balloon Frame',
      hi: 'डबल डोर बैंक्वेट हॉल के लिए हरा-सफेद बैलून आर्च',
    },
    styleLabel: {
      en: 'Festive & Reception Entry',
      hi: 'पार्टी एवं रिसेप्शन एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_c05aef8d.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'High-density matte emerald green & pearl white balloon garland',
        'Clean architectural square framing around double glass doors',
        'Custom color-palette matching available for any theme',
      ],
      hi: [
        'एमराल्ड ग्रीन और मोती जैसे सफेद गुब्बारों की घनी सजावट',
        'मुख्य हॉल के दरवाजे पर साफ-सुथरा चौकोर फ्रेम',
        'पसंदीदा थीम रंगों के अनुसार कस्टमाइज़ेशन की सुविधा',
      ],
    },
    description: {
      en: 'A neat, high-volume emerald and white balloon entrance portal tailored for banquet halls, naming ceremonies, and family celebrations.',
      hi: 'बैंक्वेट हॉल, बर्थडे और पारिवारिक समारोह के प्रवेश द्वार के लिए सुंदर हरा व सफेद बैलून गेट।',
    },
  },
  {
    id: 'gate-royal-blue-drape',
    category: 'gate',
    title: {
      en: 'Royal Blue & Ivory Floral Arch',
      hi: 'रॉयल ब्लू और व्हाइट फ्लोरल गेट',
    },
    subtitle: {
      en: 'Blue-White Blossom Border with Draped Pillars',
      hi: 'नीले-सफेद फूलों और पर्दे से सजा भव्य प्रवेश द्वार',
    },
    styleLabel: {
      en: 'Contemporary Hall Entry',
      hi: 'आधुनिक हॉल एंट्री',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_76ff57e2.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Continuous cobalt blue & snow-white floral frame with green foliage',
        'Dual-tone royal blue and ivory sheer fabric tie-back drapes',
        'Clean indoor/outdoor installation around wide main entrances',
      ],
      hi: [
        'नीले और सफेद फूलों व हरी पत्तियों का पूरा चौकोर बॉर्डर',
        'दोनों तरफ नीले और सफेद कपड़े की खूबसूरत टाई-बैक ड्रेपिंग',
        'हॉल या शोरूम के चौड़े प्रवेश द्वार के लिए उपयुक्त',
      ],
    },
    description: {
      en: 'A striking royal blue and white floral archway paired with contrasting satin-sheer drapes for reception halls and grand openings.',
      hi: 'रिसेप्शन और खास समारोह के प्रवेश द्वार के लिए नीले व सफेद फूलों और पर्दों से सजा आकर्षक स्वागत गेट।',
    },
  },
  {
    id: 'gate-pastel-rose-curve',
    category: 'gate',
    title: {
      en: 'Pastel Rose Curved Garden Arch',
      hi: 'पेस्टल रोज़ कर्व्ड गार्डन गेट',
    },
    subtitle: {
      en: 'Peach, Blush Pink & White Full Rose Archway',
      hi: 'पीच, ब्लश पिंक और सफेद गुलाबों का घुमावदार स्वागत द्वार',
    },
    styleLabel: {
      en: 'Daytime Lawn & Garden',
      hi: 'डे-टाइम लॉन एवं गार्डन',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_76935c08.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full 360-degree rounded arch densely packed with pastel roses',
        'Soft gradient blend of peach, blush pink, and ivory blooms',
        'Freestanding weighted base ideal for lawns, farmhouses & terraces',
      ],
      hi: [
        'पीच, गुलाबी और सफेद गुलाबों से पूरी तरह भरा गोल फ्लोरल आर्च',
        'हर तरफ से खूबसूरत दिखने वाली घनी फूलों की बुनाई',
        'लॉन, फार्महाउस और खुले मैदान में आसानी से लगने वाला स्टैंड',
      ],
    },
    description: {
      en: 'A romantic freestanding garden archway covered edge-to-edge in peach, pink, and white roses—perfect for daytime Mehndi, Haldi, and outdoor receptions.',
      hi: 'मेहंदी, हल्दी और डे-वेडिंग के लिए पीच, गुलाबी व सफेद गुलाबों से सजा आकर्षक गोलाकार स्वागत द्वार।',
    },
  },
  {
    id: 'gate-haldi-pool-printed-drape',
    category: 'gate',
    title: {
      en: 'Haldi & Pool Party Printed Gate',
      hi: 'हल्दी और पूल पार्टी प्रिंटेड स्वागत गेट',
    },
    subtitle: {
      en: 'Floral Tassels, Printed Sashes & Pink Carpet',
      hi: 'गेंदे की लटकन, प्रिंटेड ड्रेप और गुलाबी कारपेट वाला गेट',
    },
    styleLabel: {
      en: 'Daytime Haldi & Mehndi',
      hi: 'डे-टाइम हल्दी एवं मेहंदी',
    },
    dimensions: 'Full Area',
    startingPrice: '₹10,000',
    setupTime: '4 hrs',
    image: '/assets/hd/image_77ffd3f3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Festive crimson & yellow drapes accented with block-print side sashes',
        'Curtain of hanging marigold & tassel garlands across the entry top',
        'Moroccan-pattern pink aisle carpet with custom Haldi welcome board',
      ],
      hi: [
        'लाल और पीले पर्दों के साथ खूबसूरत प्रिंटेड साइड ड्रेप',
        'ऊपर लटकती हुई फूलों और टेसल (फुंदनों) की पारंपरिक लड़ी',
        'हल्दी व पूल पार्टी वेलकम बोर्ड और गुलाबी पैटर्न वाला कारपेट',
      ],
    },
    description: {
      en: 'A cheerful daytime welcome gate designed for Haldi, Mehndi, and pool parties—layered with printed fabric sashes, hanging tassels, and a patterned pink walkway.',
      hi: 'हल्दी, मेहंदी और पूल पार्टी के लिए प्रिंटेड कपड़ों, लटकते फुंदनों और गुलाबी पैटर्न कारपेट वाला रंगीन स्वागत द्वार।',
    },
  },
  {
    id: 'car-audi-etron-royal-red-white',
    category: 'car',
    carSubCategory: 'audi-etron',
    title: {
      en: 'Black Audi e-tron Royal Red & White Floral Sweep',
      hi: 'ब्लैक ऑडी ई-ट्रॉन शाही लाल-सफेद फ्लोरल स्वीप',
    },
    subtitle: {
      en: 'Full L-Shaped Red Rose & White Mum Hood Garland (Night Edition)',
      hi: 'बोनट पर घनी लाल गुलाब और सफेद गुलदाउदी की एल-शेप माला (नाइट एडिशन)',
    },
    styleLabel: {
      en: 'Audi e-tron Luxury Electric SUV',
      hi: 'ऑडी ई-ट्रॉन लग्ज़री इलेक्ट्रिक एसयूवी',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹10,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_30dff58e.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Dense L-shaped fresh red rose & white chrysanthemum hood sweep',
        'High-contrast luxury styling tailored for black Audi e-tron SUV',
        'Scratch-free cushioned mounting & matching side mirror accents',
      ],
      hi: [
        'ब्लैक ऑडी ई-ट्रॉन के बोनट पर घनी लाल गुलाब और सफेद गुलदाउदी सजावट',
        'रात की बारात के लिए प्रीमियम हाई-कंट्रास्ट फ्लोरल लुक',
        'पेंट-सुरक्षित कुशन माउंटिंग और मैचिंग मिरर एक्सेंट',
      ],
    },
    description: {
      en: 'Our flagship black Audi e-tron wedding car decoration featuring a lush, full-volume L-shaped garland of red roses and white blooms crafted for grand royal night entries.',
      hi: 'भव्य रात्रि बारात एंट्री के लिए ब्लैक ऑडी ई-ट्रॉन पर लाल गुलाब और सफेद फूलों से बनी हमारी सबसे प्रीमियम और घनी फ्लोरल सजावट।',
    },
  },
  {
    id: 'car-audi-q7-grand-rose-heart',
    category: 'car',
    carSubCategory: 'audi-suv',
    title: {
      en: 'White Audi Q7 Grand Rose Heart & Arch',
      hi: 'व्हाइट ऑडी Q7 ग्रैंड रोज़ हार्ट और फ्लोरल आर्च',
    },
    subtitle: {
      en: 'Full Red Rose Heart, White Mum Border & Windshield Arch',
      hi: 'घना लाल गुलाब हार्ट, सफेद फूलों की बॉर्डर और विंडशील्ड आर्च',
    },
    styleLabel: {
      en: 'Audi Q7 Full-Size SUV Decor',
      hi: 'ऑडी Q7 फुल-साइज़ एसयूवी सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,500',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_cd6cb5ab.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Oversized fresh red rose heart framed in crisp white mums',
        'Full sweeping floral arch curving above the windshield',
        'Premium full-SUV coverage with paint-safe ribbon anchors',
      ],
      hi: [
        'सफेद गुलदाउदी बॉर्डर के साथ बोनट पर बड़ा लाल गुलाब हार्ट',
        'विंडशील्ड के ऊपर घनी और भव्य फ्लोरल आर्च सजावट',
        'पूरी एसयूवी पर पेंट-सुरक्षित रिबन और फूलों की फिटिंग',
      ],
    },
    description: {
      en: 'Heavy luxury wedding decor for the white Audi Q7 SUV combining a dramatic red rose heart centerpiece with a full floral arch.',
      hi: 'सफेद ऑडी Q7 एसयूवी के लिए भव्य और घनी शादी सजावट, जिसमें लाल गुलाब का बड़ा हार्ट और विंडशील्ड फ्लोरल आर्च शामिल हैं।',
    },
  },
  {
    id: 'car-audi-q5-botanical-garden-bouquet',
    category: 'car',
    carSubCategory: 'audi-suv',
    title: {
      en: 'Grey Audi Q5 Botanical Rose & Palm Bouquet',
      hi: 'ग्रे ऑडी Q5 बोटैनिकल रोज़ और पाम बुके',
    },
    subtitle: {
      en: 'White, Yellow & Pink Rose Centerpiece with Grill Bows',
      hi: 'सफेद-पीले-गुलाबी गुलाब का सेंटर बुके और पिंक ग्रिल बो',
    },
    styleLabel: {
      en: 'Audi Q5 Executive SUV Decor',
      hi: 'ऑडी Q5 एग्जीक्यूटिव एसयूवी सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_a70ce60f.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Sculpted mixed rose, white mum & emerald palm hood bouquet',
        'Coordinated pink ribbon bows on front grill & side mirrors',
        'Fresh botanical palette designed for metallic grey SUVs',
      ],
      hi: [
        'सफेद, पीले, गुलाबी गुलाबों और हरी पाम पत्तियों का बड़ा बुके',
        'फ्रंट ग्रिल और साइड मिरर पर मैचिंग पिंक रिबन बो',
        'ग्रे मेटैलिक एसयूवी के लिए आकर्षक बोटैनिकल फिनिश',
      ],
    },
    description: {
      en: 'A refined garden-style hood bouquet paired with vibrant pink grill and mirror bows, tailored for the grey Audi Q5 SUV.',
      hi: 'ग्रे ऑडी Q5 एसयूवी के लिए ताजे गुलाबों, सफेद फूलों और हरी पत्तियों से सजी आकर्षक और क्लासी कार डेकोरेशन।',
    },
  },
  {
    id: 'car-audi-cabriolet-pastel-drape',
    category: 'car',
    carSubCategory: 'audi-convertible',
    title: {
      en: 'Audi A3 Cabriolet Pastel Net & Twin Floral',
      hi: 'ऑडी A3 कैब्रियोलेट पेस्टल नेट और ट्विन फ्लोरल',
    },
    subtitle: {
      en: 'Soft Pink & Blue Net Drape with Twin Corner Clusters',
      hi: 'गुलाबी-नीली नेट ड्रेप और दोनों किनारों पर फ्लोरल क्लस्टर',
    },
    styleLabel: {
      en: 'Audi Convertible / Cabriolet Decor',
      hi: 'ऑडी कन्वर्टिबल / कैब्रियोलेट सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹8,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_db0cb684.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Dual-tone pink & sky-blue sheer net diagonal hood drape',
        'Balanced twin floral corner clusters framed for open-top cars',
        'Convertible-safe mounting clear of soft-top folding lines',
      ],
      hi: [
        'पिंक और स्काई-ब्लू शीयर नेट की दोरंगी तिरछी बोनट ड्रेप',
        'ओपन-टॉप कार के लिए दोनों सिरों पर संतुलित फूलों के गुच्छे',
        'कैब्रियोलेट रूफ के लिए पूरी तरह सुरक्षित फिटिंग',
      ],
    },
    description: {
      en: 'Breezy pastel styling crafted specifically for the white Audi A3 Cabriolet convertible, blending soft pink and blue tulle with twin fresh bouquets.',
      hi: 'सफेद ऑडी A3 कैब्रियोलेट कन्वर्टिबल के लिए विशेष रूप से तैयार की गई पेस्टल गुलाबी-नीली नेट और फूलों की खूबसूरत सजावट।',
    },
  },
  {
    id: 'car-audi-a4-royal-orchid-arch',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Grand Orchid & Rose Full Arch',
      hi: 'ऑडी A4 ग्रैंड ऑर्किड और रोज़ फुल आर्च',
    },
    subtitle: {
      en: 'Full Blue, Purple, Pink & White Sweeping Garland',
      hi: 'नीले, बैंगनी, गुलाबी और सफेद फूलों की भव्य आर्च माला',
    },
    styleLabel: {
      en: 'Audi A4 Signature Luxury',
      hi: 'ऑडी A4 सिग्नेचर लग्ज़री',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,500',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_4da0daf3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Grand sweeping garland of orchids, roses & pastel blooms',
        'Full hood-to-windshield floral arch silhouette',
        'Exotic multicolor royal color palette for hero entries',
      ],
      hi: [
        'बोनट से विंडशील्ड तक ऑर्किड और गुलाबों की घनी आर्च माला',
        'नीले, पर्पल, गुलाबी और सफेद फूलों का शाही कॉम्बिनेशन',
        'शादी की मुख्य एंट्री के लिए रॉयल और प्रीमियम लुक',
      ],
    },
    description: {
      en: 'Heavy designer Audi A4 decoration blanketed in an exotic full-span sweeping arch of blue, purple, pink, and white orchids and roses.',
      hi: 'सफेद ऑडी A4 पर नीले, बैंगनी, गुलाबी और सफेद ऑर्किड व गुलाबों की भव्य आर्च माला से सजी प्रीमियम वेडिंग कार।',
    },
  },
  {
    id: 'car-audi-a4-crimson-heart-full-body',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Full Rose Heart & Side Door Roses',
      hi: 'ऑडी A4 फुल रोज़ हार्ट और साइड डोर रोज़ेज़',
    },
    subtitle: {
      en: 'Dense Red Heart Bouquet, Ribbon Lines & Full Door Blooms',
      hi: 'घना लाल रोज़ हार्ट, रिबन लाइनें और दरवाजों पर गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Heavy Full-Body Decor',
      hi: 'ऑडी A4 हेवी फुल-बॉडी सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,500',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_47e28230.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full dense red rose heart bouquet centered across the hood',
        'Matching red satin ribbon strips with side-door rose clusters',
        'Coordinated roof fabric drape for complete 360° wedding styling',
      ],
      hi: [
        'बोनट पर घने लाल गुलाबों का बड़ा हार्ट बुके',
        'लाल साटन रिबन और पूरे साइड दरवाजों पर गुलाबों की सजावट',
        'ऊपर मैचिंग रूफ फैब्रिक ड्रेप के साथ 360° फुल-बॉडी लुक',
      ],
    },
    description: {
      en: 'Rich full-body red rose wedding decoration on a white Audi A4 featuring a dense heart bouquet, ribbon geometry, side-door roses, and roof drape.',
      hi: 'सफेद ऑडी A4 के लिए घने लाल गुलाबों के हार्ट, रिबन और पूरे दरवाजों पर फूलों की शानदार फुल-बॉडी सजावट।',
    },
  },
  {
    id: 'car-audi-a4-tropical-rose-fan',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Crimson-Pink Rose & Palm Fan',
      hi: 'ऑडी A4 लाल-गुलाबी रोज़ और पाम फैन',
    },
    subtitle: {
      en: 'Lush Hood Fan, Bumper Roses & Floral Roof Topper',
      hi: 'घना बोनट फैन बुके, बम्पर गुलाब और रूफ फ्लोरल टॉपर',
    },
    styleLabel: {
      en: 'Audi A4 Heavy Floral Decor',
      hi: 'ऑडी A4 हेवी फ्लोरल सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_4df2f3d7.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full fan-spread arrangement of red & pink roses with palm fronds',
        'Accent rose line along front bumper edges',
        'Elevated floral roof topper for unmistakable baraat presence',
      ],
      hi: [
        'लाल और गुलाबी गुलाबों व पाम पत्तियों का बड़ा फैन बुके',
        'फ्रंट बम्पर पर सुंदर गुलाबों की सजावट',
        'कार की छत पर ऊंचा फ्लोरल टॉपर अरेंजमेंट',
      ],
    },
    description: {
      en: 'Lush, high-density Audi A4 styling crowned with a dramatic red-and-pink rose fan, fresh palm leaves, bumper accents, and a matching roof topper.',
      hi: 'लाल और गुलाबी गुलाबों, हरी पाम पत्तियों, बम्पर फ्लोरल लाइन और रूफ टॉपर से सजी भव्य ऑडी A4 सजावट।',
    },
  },
  {
    id: 'car-audi-a4-grand-mixed-garland',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Grand Mixed Garland & All-Over Roses',
      hi: 'ऑडी A4 ग्रैंड मिक्स्ड गारलैंड और ऑल-ओवर रोज़ेज़',
    },
    subtitle: {
      en: 'Thick Hood Garland with Roof & Full-Body Scattered Roses',
      hi: 'मोटी बोनट माला और छत व पूरी बॉडी पर बिखरे गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Classic Grand Decor',
      hi: 'ऑडी A4 क्लासिक ग्रैंड सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,000',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_481931e3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Thick hand-woven multicolor floral garland draping across hood',
        'Generous scattered single roses across roof & side panels',
        'Optional custom couple nameplate placement ready',
      ],
      hi: [
        'बोनट पर हाथ से बनी मोटी रंग-बिरंगी फूलों की माला',
        'छत और पूरी बॉडी पर सजे हुए ताजे गुलाब',
        'कस्टम कपल नेम प्लेट लगाने की सुविधा',
      ],
    },
    description: {
      en: 'Festive grand wedding styling for the Audi A4 featuring a thick mixed-flower hood garland complemented by roses scattered generously across the body.',
      hi: 'ऑडी A4 के लिए मोटी मिक्स फूलों की बोनट माला और छत व साइड पर ताजे गुलाबों से सजी भारी वेडिंग डेकोरेशन।',
    },
  },
  {
    id: 'car-audi-a4-diagonal-rose-garland',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Diagonal Red Rose Garland Sweep',
      hi: 'ऑडी A4 तिरछी लाल गुलाब माला स्वीप',
    },
    subtitle: {
      en: 'Thick Diagonal Crimson Rose Garland & Roof Accent',
      hi: 'बोनट पर मोटी तिरछी लाल गुलाब माला और रूफ एक्सेंट',
    },
    styleLabel: {
      en: 'Audi A4 Executive Floral',
      hi: 'ऑडी A4 एग्जीक्यूटिव फ्लोरल',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹8,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_2990bb40.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Sculpted thick diagonal red rose garland spanning the hood',
        'Minimal white contrast allowing car lines to shine',
        'Coordinated single rose topper cluster on roof line',
      ],
      hi: [
        'बोनट के आर-पार लाल गुलाबों की मोटी तिरछी माला',
        'सफेद कार पर आकर्षक और साफ़-सुथरा लाल कंट्रास्ट',
        'छत पर मैचिंग लाल गुलाब का टॉपर एक्सेंट',
      ],
    },
    description: {
      en: 'Bold modern diagonal red rose garland sweeping cleanly across a white Audi A4 hood with a refined roof flower topper.',
      hi: 'सफेद ऑडी A4 के बोनट पर लाल गुलाबों की घनी तिरछी माला और छत पर मैचिंग फूलों के साथ क्लासी लुक।',
    },
  },
  {
    id: 'car-audi-a4-red-heart-grill-bows',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Red Rose Heart & Grill Ribbons',
      hi: 'ऑडी A4 लाल गुलाब हार्ट और ग्रिल रिबन',
    },
    subtitle: {
      en: 'Signature Rose Heart, Grill Ribbon Bows & Side Blooms',
      hi: 'सिग्नेचर रोज़ हार्ट, ग्रिल पर लाल बो और साइड गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Heart Special',
      hi: 'ऑडी A4 हार्ट स्पेशल',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹8,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_c8558b0f.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full red rose heart mounted cleanly on the center hood',
        'Crisp red ribbon streams & decorative bows framing the grill',
        'Fresh red rose highlights along side doors & handles',
      ],
      hi: [
        'बोनट के बीचों-बीच सजा हुआ लाल गुलाबों का सुंदर हार्ट',
        'फ्रंट ग्रिल पर आकर्षक लाल रिबन और बो सजावट',
        'दरवाजों और हैंडल पर ताजे लाल गुलाबों का टच',
      ],
    },
    description: {
      en: 'Timeless wedding favorite on the Audi A4 showcasing a sculpted red rose heart paired with crisp grill ribbons and side-door roses.',
      hi: 'ऑडी A4 पर लाल गुलाबों का क्लासिक हार्ट, फ्रंट ग्रिल रिबन बो और दरवाजों पर फूलों की खूबसूरत शादी सजावट।',
    },
  },
  {
    id: 'car-audi-a4-rose-heart-net-trail',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Rose Heart & Scattered Bumper Blooms',
      hi: 'ऑडी A4 रोज़ हार्ट और बम्पर ब्लूम्स',
    },
    subtitle: {
      en: 'Heart Centerpiece, Sheer Strip & Door-to-Bumper Roses',
      hi: 'हार्ट सेंटरपीस, नेट स्ट्रिप और बम्पर व दरवाजों पर गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Classic Romance',
      hi: 'ऑडी A4 क्लासिक रोमांस',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_e8f49401.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Fresh red rose heart paired with a clean sheer net strip',
        'Scattered red roses dotting the bumper and side doors',
        'Light, paint-safe mounting engineered for highway runs',
      ],
      hi: [
        'लाल गुलाबों का हार्ट और हल्की नेट स्ट्रिप का मेल',
        'फ्रंट बम्पर और साइड दरवाजों पर सजे बिखरे गुलाब',
        'हाईवे पर सुरक्षित रहने वाली पेंट-फ्रेंडली फिटिंग',
      ],
    },
    description: {
      en: 'Balanced red-rose heart centerpiece enhanced with a sheer net accent strip and fresh rose dots across the bumper and doors.',
      hi: 'लाल गुलाब हार्ट, शीयर नेट स्ट्रिप और बम्पर व दरवाजों पर ताजे गुलाबों से सजी आकर्षक ऑडी A4 कार।',
    },
  },
  {
    id: 'car-audi-a4-pink-ribbon-corner-cluster',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Pink Ribbon Strips & Mixed Cluster',
      hi: 'ऑडी A4 पिंक रिबन स्ट्रिप्स और मिक्स्ड क्लस्टर',
    },
    subtitle: {
      en: 'Pink Bows, Corner Mixed Bouquet & Scattered Roses',
      hi: 'पिंक बो, कॉर्नर मिक्स बुके और बिखरे गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Pastel Ribbon',
      hi: 'ऑडी A4 पेस्टल रिबन',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_c4b604a0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisp pastel pink ribbon strips with tailored grill bows',
        'Mixed seasonal floral corner bouquet on the hood',
        'Scattered red rose accents across hood & door panels',
      ],
      hi: [
        'हल्के गुलाबी रिबन स्ट्रिप्स और सजे हुए ग्रिल बो',
        'बोनट के कोने पर ताजे रंग-बिरंगे फूलों का बुके',
        'बोनट और दरवाजों पर सुंदर बिखरे लाल गुलाब',
      ],
    },
    description: {
      en: 'Fresh and photogenic pink ribbon geometry combined with a mixed-flower corner cluster and scattered roses on a white Audi A4.',
      hi: 'सफेद ऑडी A4 पर पिंक रिबन बो, कॉर्नर मिक्स बुके और बिखरे गुलाबों की खूबसूरत और हल्की सजावट।',
    },
  },
  {
    id: 'car-audi-a4-orange-stripe-just-married',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Tangerine Net & Just Married Edition',
      hi: 'ऑडी A4 ऑरेंज-व्हाइट नेट और जस्ट मैरिड एडिशन',
    },
    subtitle: {
      en: 'Striped Orange-White Net, Floral Cluster & Roof Topper',
      hi: 'नारंगी-सफेद नेट ड्रेप, फ्लोरल क्लस्टर और रूफ टॉपर',
    },
    styleLabel: {
      en: 'Audi A4 Festive Day Decor',
      hi: 'ऑडी A4 फेस्टिव डे सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_eb8058cb.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Bright orange-and-white striped sheer net hood drape',
        'Fresh red, white & yellow floral corner cluster',
        'Coordinated roof topper & removable festive styling',
      ],
      hi: [
        'नारंगी और सफेद स्ट्राइप नेट की चमकदार बोनट ड्रेप',
        'लाल, सफेद और पीले ताजे फूलों का कॉर्नर क्लस्टर',
        'मैचिंग रूफ टॉपर के साथ दिन की शादी के लिए शानदार लुक',
      ],
    },
    description: {
      en: 'Vibrant daytime wedding look pairing tangerine-and-white striped tulle with a cheerful red, yellow, and white bouquet and roof accent.',
      hi: 'ऑरेंज-व्हाइट नेट ड्रेप, रंग-बिरंगे फूलों के बुके और रूफ टॉपर से सजी शानदार ऑडी A4 वेडिंग कार।',
    },
  },
  {
    id: 'car-audi-a4-pink-red-net-yellow-cluster',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Pink-Red Drape & Yellow Floral Cluster',
      hi: 'ऑडी A4 पिंक-रेड ड्रेप और येलो फ्लोरल क्लस्टर',
    },
    subtitle: {
      en: 'Dual-Shade Net Drape with Yellow & Pink Corner Bouquet',
      hi: 'पिंक-रेड नेट ड्रेप और पीले-गुलाबी फूलों का कॉर्नर बुके',
    },
    styleLabel: {
      en: 'Audi A4 Contemporary Chic',
      hi: 'ऑडी A4 मॉडर्न चिक',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_f8bf0189.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Diagonal layered pink & red sheer net hood drape',
        'Bright yellow mum & pink rose corner bouquet with foliage',
        'Clean symmetric mirror bows for daytime elegance',
      ],
      hi: [
        'बोनट पर तिरछी गुलाबी और लाल शीयर नेट की लेयरिंग',
        'पीली गुलदाउदी, गुलाबी गुलाब और पत्तियों का ताजा बुके',
        'मिरर पर मैचिंग रिबन बो के साथ स्वच्छ आधुनिक लुक',
      ],
    },
    description: {
      en: 'Bright modern styling for the white Audi A4 highlighting a pink-and-red diagonal net sweep anchored by a vibrant yellow-and-pink bouquet.',
      hi: 'सफेद ऑडी A4 पर पिंक-रेड तिरछी नेट ड्रेप और ताजे पीले-गुलाबी फूलों के बुके की आकर्षक आधुनिक सजावट।',
    },
  },
  {
    id: 'car-audi-a4-crimson-net-rose-trail',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Crimson-Pink Net & Rose Trail',
      hi: 'ऑडी A4 लाल-गुलाबी नेट और रोज़ ट्रेल',
    },
    subtitle: {
      en: 'Flowing Net Strips with Hood & Door Rose Dots',
      hi: 'लहराती नेट स्ट्रिप्स और बोनट व दरवाजों पर गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Sleek Satin',
      hi: 'ऑडी A4 स्लीक साटन',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_598cd6bb.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Sleek red & pink net ribbon strips contoured along the hood',
        'Scattered fresh roses accenting hood and door edges',
        'Aerodynamic, travel-safe paint-protected installation',
      ],
      hi: [
        'बोनट पर लाल और गुलाबी नेट रिबन की सुडौल स्ट्रिप्स',
        'बोनट और दरवाजों पर सजे हुए ताजे लाल गुलाब',
        'लम्बे सफर के लिए सुरक्षित और मजबूत फिटिंग',
      ],
    },
    description: {
      en: 'Clean, modern Audi A4 ribbon styling featuring red-and-pink net strips dotted with fresh roses down the hood and side panels.',
      hi: 'लाल-गुलाबी नेट स्ट्रिप्स और पूरे बोनट व दरवाजों पर गुलाबों के डॉट वर्क के साथ स्लीक ऑडी A4 डेकोरेशन।',
    },
  },
  {
    id: 'car-audi-a4-hotpink-diagonal-bouquet',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Hot-Pink Diagonal Drape & Roses',
      hi: 'ऑडी A4 हॉट-पिंक तिरछी ड्रेप और गुलाब',
    },
    subtitle: {
      en: 'Hot-Pink Net Sweep, Red-White Bouquet & Scattered Roses',
      hi: 'हॉट-पिंक नेट स्वीप, लाल-सफेद बुके और बिखरे गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Minimal Chic',
      hi: 'ऑडी A4 मिनिमल चिक',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,500',
    setupTime: '1 hr',
    image: '/assets/hd/image_ec3c5296.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Vibrant hot-pink sheer net diagonally framing the hood',
        'Compact red & white rose bouquet with green filler',
        'Light scattered rose accents for crisp minimal photography',
      ],
      hi: [
        'बोनट पर चमकदार हॉट-पिंक नेट की तिरछी सजावट',
        'लाल और सफेद गुलाबों का सुंदर कॉम्पैक्ट बुके',
        'साफ़ और क्लासी लुक के लिए हल्के बिखरे गुलाब',
      ],
    },
    description: {
      en: 'Vibrant yet minimal wedding look on a white Audi A4 combining a hot-pink diagonal tulle drape with a classic red-and-white rose bouquet.',
      hi: 'हॉट-पिंक नेट ड्रेप, लाल-सफेद बुके और हल्के बिखरे गुलाबों से सजी सुंदर और बजट-फ्रेंडली ऑडी A4 सजावट।',
    },
  },
  {
    id: 'car-audi-a3-black-net-side-profile',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A3 Black Net Tuxedo Drape (Side Profile)',
      hi: 'ऑडी A3 ब्लैक नेट टक्सीडो ड्रेप (साइड प्रोफाइल)',
    },
    subtitle: {
      en: 'Jet-Black Net Drape, Red Rose Accent & Door Ribbons',
      hi: 'ब्लैक नेट ड्रेप, लाल गुलाब एक्सेंट और डोर रिबन',
    },
    styleLabel: {
      en: 'Audi A3 / A4 Tuxedo Edition',
      hi: 'ऑडी A3 / A4 टक्सीडो एडिशन',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,500',
    setupTime: '1 hr',
    image: '/assets/hd/image_888c3702.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Distinctive tuxedo-style black net drape over white paint',
        'Sharp red rose cluster accent for timeless elegance',
        'Coordinated sleek door-handle ribbon bows',
      ],
      hi: [
        'सफेद कार पर अनोखा टक्सीडो स्टाइल ब्लैक नेट ड्रेप',
        'आकर्षक लाल गुलाबों के क्लस्टर का कॉन्ट्रास्ट टच',
        'दरवाजों के हैंडल पर सजे मैचिंग रिबन बो',
      ],
    },
    description: {
      en: 'A rare editorial tuxedo wedding look pairing crisp black sheer net with bold red rose accents and refined side-door ribbons.',
      hi: 'सफेद ऑडी A3/A4 पर ब्लैक नेट और लाल गुलाबों का यूनिक टक्सीडो स्टाइल वेडिंग डेकोरेशन (साइड व्यू)।',
    },
  },
  {
    id: 'car-audi-a3-black-net-front-view',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A3 Black Net Tuxedo Drape (Front View)',
      hi: 'ऑडी A3 ब्लैक नेट टक्सीडो ड्रेप (फ्रंट व्यू)',
    },
    subtitle: {
      en: 'Black Net Diagonal Sweep & Single Red Rose Cluster',
      hi: 'ब्लैक नेट तिरछा स्वीप और लाल गुलाब कॉर्नर क्लस्टर',
    },
    styleLabel: {
      en: 'Audi A3 / A4 Tuxedo Edition',
      hi: 'ऑडी A3 / A4 टक्सीडो एडिशन',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,500',
    setupTime: '1 hr',
    image: '/assets/hd/image_9133dbea.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Minimalist diagonal black tulle drape across white hood',
        'Crisp red rose focal corner bouquet with green leaf base',
        'High-fashion modern monochrome wedding aesthetic',
      ],
      hi: [
        'सफेद बोनट पर ब्लैक शीयर नेट का मिनिमल तिरछा लुक',
        'कोने पर लाल गुलाबों और हरी पत्तियों का फोकल बुके',
        'मॉडर्न और क्लासी मोनोक्रोम वेडिंग थीम',
      ],
    },
    description: {
      en: 'Sleek front-angle tuxedo wedding styling showcasing high-contrast black tulle across a crisp white Audi A3/A4 hood with a single red rose cluster.',
      hi: 'मॉडर्न मोनोक्रोम पसंद करने वाले जोड़ों के लिए ब्लैक नेट और लाल गुलाब क्लस्टर वाली स्टाइलिश ऑडी A3/A4 सजावट।',
    },
  },
  {
    id: 'car-audi-a4-rear-crimson-drape',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi A4 Rear Red Net Drapes & Rose Sprinkles',
      hi: 'ऑडी A4 रियर रेड नेट ड्रेप और रोज़ स्प्रिंकल',
    },
    subtitle: {
      en: 'Red Side Door Drapes with Trunk & Roof Scattered Roses',
      hi: 'लाल साइड डोर ड्रेप और डिक्की व छत पर गुलाब',
    },
    styleLabel: {
      en: 'Audi A4 Clean Minimal',
      hi: 'ऑडी A4 क्लीन मिनिमल',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,000',
    setupTime: '1 hr',
    image: '/assets/hd/image_b69ea8de.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Subtle red net side-door drapes framing the rear silhouette',
        'Fresh red rose blossoms dotted neatly across trunk & roof',
        'Budget-friendly classic vidaai car finishing package',
      ],
      hi: [
        'साइड दरवाजों पर लाल नेट की हल्की और सुंदर ड्रेपिंग',
        'डिक्की और छत पर सजे हुए ताजे लाल गुलाब',
        'विदाई के लिए बजट-फ्रेंडली और सिंपल-क्लासी पैकेज',
      ],
    },
    description: {
      en: 'Clean, understated rear-and-side wedding styling featuring flowing crimson side drapes and fresh rose sprinkles across the trunk and roof.',
      hi: 'सादी और खूबसूरत विदाई कार सजावट—लाल साइड नेट ड्रेप और डिक्की व छत पर ताजे लाल गुलाबों की पंखुड़ियों व फूलों के साथ।',
    },
  },
  {
    id: 'car-audi-a6-hanging-grill-roses',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Red Net, Roof Topper & Grill Roses',
      hi: 'ऑडी A6 रेड नेट, रूफ टॉपर और ग्रिल गुलाब',
    },
    subtitle: {
      en: 'Hanging Red Rose Stems, Corner Bouquet & Roof Crown',
      hi: 'ग्रिल पर लटकते लाल गुलाब, कॉर्नर बुके और रूफ क्राउन',
    },
    styleLabel: {
      en: 'Audi A6 Premium Executive',
      hi: 'ऑडी A6 प्रीमियम एग्जीक्यूटिव',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹8,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_56ca148c.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Layered crimson net drape paired with full corner floral cluster',
        'Distinctive hanging red rose stems framing the Audi A6 grill',
        'Matching fresh floral roof crown for elevated regal appeal',
      ],
      hi: [
        'लाल नेट ड्रेप के साथ बोनट के कोने पर घना फूलों का बुके',
        'ऑडी A6 की फ्रंट ग्रिल पर लटकते लाल गुलाबों की लड़ी',
        'छत पर मैचिंग फ्लोरल क्राउन टॉपर सजावट',
      ],
    },
    description: {
      en: 'Eye-catching Audi A6 styling combining a sweeping red net hood drape, a lush corner bouquet, a roof floral crown, and hanging grill roses.',
      hi: 'लाल नेट ड्रेप, कॉर्नर बुके, रूफ फ्लोरल टॉपर और ग्रिल पर लटकते गुलाबों से सजी प्रीमियम ऑडी A6 कार।',
    },
  },
  {
    id: 'car-audi-a6-triple-bouquet-paradise',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Triple Rose & Bird-of-Paradise Bouquets',
      hi: 'ऑडी A6 ट्रिपल रोज़ और बर्ड-ऑफ-पैराडाइज़ बुके',
    },
    subtitle: {
      en: 'Three Lush Designer Red Rose Corner Arrangements',
      hi: 'बोनट और छत पर तीन घने डिज़ाइनर फ्लोरल बुके',
    },
    styleLabel: {
      en: 'Audi A6 Designer Floral',
      hi: 'ऑडी A6 डिज़ाइनर फ्लोरल',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹8,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_51002f03.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Three sculptural bouquets of red roses & exotic bird-of-paradise',
        'Pure floral artistry with minimal fabric clutter',
        'Perfect balance across the wide Audi A6 hood profile',
      ],
      hi: [
        'लाल गुलाब और बर्ड-ऑफ-पैराडाइज़ के तीन भव्य बुके',
        'बिना भारी कपड़ों के शुद्ध ताजे फूलों की आर्टिस्टिक सजावट',
        'चौड़े ऑडी A6 बोनट पर संतुलित और रॉयल डिज़ाइन',
      ],
    },
    description: {
      en: 'Sophisticated pure-floral decoration on the white Audi A6 built around three sculptural bouquets of crimson roses and exotic bird-of-paradise stems.',
      hi: 'सफेद ऑडी A6 पर लाल गुलाब और बर्ड-ऑफ-पैराडाइज़ के तीन घने डिज़ाइनर बुके से सजी प्रीमियम फ्लोरल कार।',
    },
  },
  {
    id: 'car-audi-a6-multicolor-body-roses',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Multi-Color Centerpiece & Body Roses',
      hi: 'ऑडी A6 मल्टी-कलर सेंटरपीस और बॉडी रोज़ेज़',
    },
    subtitle: {
      en: 'Vibrant Center & Roof Bouquets with Full-Body Roses',
      hi: 'रंग-बिरंगा सेंटर व रूफ बुके और पूरी कार पर गुलाब',
    },
    styleLabel: {
      en: 'Audi A6 Royal Festive',
      hi: 'ऑडी A6 रॉयल फेस्टिव',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_3d291da7.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Generous multicolor hood centerpiece and matching roof bouquet',
        'Fresh red roses dotted across hood, fenders & doors',
        'Festive Indian wedding aesthetic built for daytime & night shots',
      ],
      hi: [
        'बोनट पर रंग-बिरंगा बड़ा सेंटरपीस और छत पर मैचिंग बुके',
        'बोनट, फेंडर और दरवाजों पर सजे ताजे लाल गुलाब',
        'दिन और रात दोनों की फोटोग्राफी के लिए आकर्षक रंग',
      ],
    },
    description: {
      en: 'Joyful festive Audi A6 decoration featuring a lush multi-color hood centerpiece, a matching roof bouquet, and scattered red roses across the body.',
      hi: 'मल्टी-कलर सेंटर बुके, रूफ बुके और पूरी बॉडी पर बिखरे लाल गुलाबों के साथ सजी भव्य ऑडी A6 वेडिंग कार।',
    },
  },
  {
    id: 'car-audi-a6-triple-mixed-ribbon',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Red Ribbon & Triple Mixed Bouquets',
      hi: 'ऑडी A6 रेड रिबन और ट्रिपल मिक्स्ड बुके',
    },
    subtitle: {
      en: 'Sleek Red Ribbon Strip with Three Fresh Floral Clusters',
      hi: 'लाल रिबन स्ट्रिप और तीन ताजे मिक्स्ड फूलों के गुच्छे',
    },
    styleLabel: {
      en: 'Audi A6 Classic Luxury',
      hi: 'ऑडी A6 क्लासिक लग्ज़री',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_c099ccfe.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Clean red ribbon centerline balancing three fresh bouquets',
        'Harmonious blend of roses, mums & lush green leaves',
        'Fast, paint-safe mounting tailored to wide Audi A6 hoods',
      ],
      hi: [
        'लाल रिबन स्ट्रिप के साथ तीन संतुलित मिक्स्ड फूलों के बुके',
        'गुलाब, गुलदाउदी और हरी पत्तियों का ताजा संयोजन',
        'पेंट-सुरक्षित और मजबूत क्लिप/रिबन फिटिंग',
      ],
    },
    description: {
      en: 'Refined Audi A6 styling uniting a bold crimson ribbon strip with three balanced clusters of mixed fresh wedding flowers.',
      hi: 'लाल रिबन और तीन सुंदर मिक्स्ड फ्लोरल बुके से सजी क्लासिक सफेद ऑडी A6 शादी सजावट।',
    },
  },
  {
    id: 'car-audi-a6-pink-v-drape-gerbera',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Pink Net V-Drape & Gerbera Bouquet',
      hi: 'ऑडी A6 पिंक नेट वी-ड्रेप और जरबेरा बुके',
    },
    subtitle: {
      en: 'Blush V-Drape, Red Gerbera Cluster & Roof Trim',
      hi: 'गुलाबी वी-ड्रेप, लाल जरबेरा क्लस्टर और रूफ ट्रिम',
    },
    styleLabel: {
      en: 'Audi A6 Romantic Signature',
      hi: 'ऑडी A6 रोमांटिक सिग्नेचर',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_de30caf6.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Graceful pink sheer net V-drape framing the signature Audi grill',
        'Vivid red gerbera & rose corner cluster with pink roof trim',
        'Scattered rose buds adding photo-ready texture',
      ],
      hi: [
        'ग्रिल के ऊपर पिंक शीयर नेट की खूबसूरत वी-आकृति ड्रेप',
        'लाल जरबेरा और गुलाबों का आकर्षक क्लस्टर और रूफ ट्रिम',
        'फोटो-रेडी लुक के लिए बोनट पर सजी गुलाब की कलियां',
      ],
    },
    description: {
      en: 'Picture-perfect Audi A6 wedding look styled with a blush pink V-drape, vibrant red gerbera cluster, roof trim, and scattered roses.',
      hi: 'पिंक नेट वी-ड्रेप, लाल जरबेरा बुके, रूफ ट्रिम और बिखरे गुलाबों के साथ बेहद फोटो-फ्रेंडली ऑडी A6 कार।',
    },
  },
  {
    id: 'car-audi-a6-crimson-ribbon-scattered-roses',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Crimson Net & Scattered Rose Accent',
      hi: 'ऑडी A6 क्रिमसन नेट और स्कैटर्ड रोज़ेज़',
    },
    subtitle: {
      en: 'Red Net Ribbons, Corner Cluster & Bumper Roses',
      hi: 'लाल नेट रिबन, कॉर्नर बुके और बम्पर पर गुलाब',
    },
    styleLabel: {
      en: 'Audi A6 Elegant Ribbon',
      hi: 'ऑडी A6 एलिगेंट रिबन',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹7,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_6c385654.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Layered crimson net ribbons sweeping smoothly across hood',
        'Fresh corner floral bouquet balanced by scattered red roses',
        'Bumper rose line adding rich front-angle framing',
      ],
      hi: [
        'बोनट पर लाल नेट रिबन की संतुलित और सुंदर ड्रेपिंग',
        'कोने में ताजे फूलों का बुके और बिखरे लाल गुलाब',
        'फ्रंट बम्पर पर गुलाबों का आकर्षक टच',
      ],
    },
    description: {
      en: 'Crisp crimson-and-white contrast on the Audi A6 uniting sweeping red net ribbons, a corner floral cluster, and scattered hood and bumper roses.',
      hi: 'लाल नेट रिबन, कॉर्नर बुके और बोनट व बम्पर पर सजे ताजे गुलाबों के साथ शाही सफेद ऑडी A6।',
    },
  },
  {
    id: 'car-audi-a6-purple-orchid-drape',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Royal Purple & White Net Drape',
      hi: 'ऑडी A6 रॉयल पर्पल और व्हाइट नेट ड्रेप',
    },
    subtitle: {
      en: 'Lavender-White Diagonal Drape with Corner & Roof Blooms',
      hi: 'पर्पल-व्हाइट तिरछी ड्रेप और कॉर्नर व रूफ फ्लोरल',
    },
    styleLabel: {
      en: 'Audi A6 Royal Lavender',
      hi: 'ऑडी A6 रॉयल लैवेंडर',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_93dde018.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Unique royal purple & white dual-tone diagonal net drape',
        'Matching purple orchid & white floral hood and roof clusters',
        'Distinctive evening palette standing out from classic red cars',
      ],
      hi: [
        'बैंगनी और सफेद रंग की अनोखी दोरंगी तिरछी नेट ड्रेप',
        'मैचिंग पर्पल ऑर्किड और सफेद फूलों के कॉर्नर व रूफ बुके',
        'पारंपरिक लाल से हटकर शाही लैवेंडर वेडिंग थीम',
      ],
    },
    description: {
      en: 'Distinctive lavender-and-ivory Audi A6 decoration pairing dual-tone diagonal tulle with coordinated purple and white hood and roof florals.',
      hi: 'सफेद ऑडी A6 पर रॉयल पर्पल और सफेद नेट ड्रेप तथा मैचिंग फूलों के बुके की अनोखी और आकर्षक सजावट।',
    },
  },
  {
    id: 'car-audi-a6-red-net-dual-cluster',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Red Net & Twin Floral Clusters',
      hi: 'ऑडी A6 रेड नेट और ट्विन फ्लोरल क्लस्टर',
    },
    subtitle: {
      en: 'Diagonal Crimson Drape with Hood & Windshield Clusters',
      hi: 'तिरछी लाल ड्रेप और बोनट व विंडशील्ड पर दो बुके',
    },
    styleLabel: {
      en: 'Audi A6 Clean Luxury',
      hi: 'ऑडी A6 क्लीन लग्ज़री',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_e678acb1.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Smooth diagonal red sheer net drape across white hood',
        'Twin fresh floral bouquets positioned on hood & top corner',
        'Minimalist luxury silhouette highlighting the Audi A6 grill',
      ],
      hi: [
        'सफेद बोनट पर साफ-सुथरी तिरछी लाल शीयर नेट ड्रेप',
        'बोनट और विंडशील्ड के ऊपर दो ताजे फूलों के क्लस्टर',
        'ऑडी A6 की भव्य ग्रिल को उभारने वाली मिनिमल डिज़ाइन',
      ],
    },
    description: {
      en: 'Timeless minimal luxury on the white Audi A6 featuring a clean diagonal red net drape balanced by twin fresh floral clusters.',
      hi: 'तिरछी लाल नेट ड्रेप और बोनट व विंडशील्ड कॉर्नर पर दो ताजे फूलों के बुके के साथ साफ़-सुथरी ऑडी A6 सजावट।',
    },
  },
  {
    id: 'car-audi-a6-pastel-white-balloons',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Pastel Rose & White Net Edition',
      hi: 'ऑडी A6 पेस्टल रोज़ और व्हाइट नेट एडिशन',
    },
    subtitle: {
      en: 'Blush-White Bouquet, Sheer White Drape & Mirror Balloons',
      hi: 'पेस्टल गुलाबी-सफेद बुके, व्हाइट नेट और मिरर बैलून',
    },
    styleLabel: {
      en: 'Audi A6 Soft Pastel',
      hi: 'ऑडी A6 सॉफ्ट पेस्टल',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_f90f0529.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Soft ivory sheer net drape harmonizing with white paint',
        'Delicate pastel pink & white rose corner bouquet',
        'Optional playful satin mirror balloons & bows',
      ],
      hi: [
        'सफेद कार के साथ घुलने वाली हल्की आइवरी शीयर नेट ड्रेप',
        'पेस्टल गुलाबी और सफेद गुलाबों का नाज़ुक बुके',
        'साइड मिरर पर आकर्षक बैलून और रिबन एक्सेंट',
      ],
    },
    description: {
      en: 'Dreamy soft-pastel Audi A6 styling combining sheer white tulle, blush-and-white roses, and joyful mirror balloons for modern daytime weddings.',
      hi: 'सफेद नेट ड्रेप, हल्के गुलाबी-सफेद गुलाबों के बुके और मिरर बैलून से सजी मॉडर्न पेस्टल ऑडी A6।',
    },
  },
  {
    id: 'car-audi-a6-blush-v-ribbon',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Pink Ribbon V-Drape & Roof Flower',
      hi: 'ऑडी A6 पिंक रिबन वी-ड्रेप और रूफ फ्लावर',
    },
    subtitle: {
      en: 'Soft Pink V-Ribbon with Pink-White Cluster & Topper',
      hi: 'हल्के गुलाबी वी-रिबन, बुके और रूफ फ्लावर',
    },
    styleLabel: {
      en: 'Audi A6 Graceful Pink',
      hi: 'ऑडी A6 ग्रेसफुल पिंक',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_45ef095e.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisp symmetric pink ribbon V-frame on the front hood',
        'Fresh pink & white floral corner arrangement',
        'Minimal roof flower accent completing the graceful look',
      ],
      hi: [
        'बोनट पर सुंदर और संतुलित गुलाबी वी-आकृति रिबन',
        'ताजे गुलाबी और सफेद फूलों का कॉर्नर अरेंजमेंट',
        'छत पर मैचिंग हल्का फ्लोरल एक्सेंट',
      ],
    },
    description: {
      en: 'Graceful pink-and-white wedding styling for the Audi A6 anchored by crisp V-shaped ribbons, a pastel floral cluster, and a roof flower.',
      hi: 'हल्के गुलाबी वी-रिबन, गुलाबी-सफेद फूलों के क्लस्टर और रूफ फ्लावर से सजी खूबसूरत ऑडी A6 सजावट।',
    },
  },
  {
    id: 'car-audi-a6-gradient-just-married',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Sunset Gradient Net & Bouquet',
      hi: 'ऑडी A6 सनसेट ग्रेडिएंट नेट और बुके',
    },
    subtitle: {
      en: 'Red-Pink Gradient Hood Drape & Corner Floral Cluster',
      hi: 'लाल-गुलाबी ग्रेडिएंट नेट ड्रेप और कॉर्नर बुके',
    },
    styleLabel: {
      en: 'Audi A6 Just Married Classic',
      hi: 'ऑडी A6 जस्ट मैरिड क्लासिक',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,000',
    setupTime: '1 hr',
    image: '/assets/hd/image_952f5206.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Layered red-to-pink gradient sheer net hood drape',
        'Vibrant fresh corner floral arrangement with foliage',
        'Classic “Just Married” wedding-ready finish',
      ],
      hi: [
        'लाल से गुलाबी शेड वाली खूबसूरत ग्रेडिएंट नेट ड्रेप',
        'ताजे फूलों और हरी पत्तियों का आकर्षक कॉर्नर बुके',
        '‘जस्ट मैरिड’ वेडिंग एंट्री के लिए परफेक्ट फिनिश',
      ],
    },
    description: {
      en: 'Romantic red-to-pink gradient tulle sweep paired with a fresh corner bouquet for a chic, timeless Audi A6 wedding presentation.',
      hi: 'लाल-गुलाबी ग्रेडिएंट नेट ड्रेप और ताजे फूलों के कॉर्नर बुके के साथ रोमांटिक ऑडी A6 वेडिंग कार।',
    },
  },
  {
    id: 'car-audi-a6-skyblue-net-white-yellow',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Sky-Blue Net & White-Yellow Florals',
      hi: 'ऑडी A6 स्काई-ब्लू नेट और सफेद-पीले फूल',
    },
    subtitle: {
      en: 'Diagonal Sky-Blue Drape, Corner Bouquet & Door Bows',
      hi: 'आसमानी नीली तिरछी नेट ड्रेप, बुके और डोर बो',
    },
    styleLabel: {
      en: 'Audi A6 Pastel Blue',
      hi: 'ऑडी A6 पेस्टल ब्लू',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,500',
    setupTime: '1 hr',
    image: '/assets/hd/image_16524580.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Refreshing sky-blue sheer net diagonal drape across white hood',
        'Mixed white & bright yellow floral corner cluster',
        'Coordinated ribbon bows tied neatly on doors & mirrors',
      ],
      hi: [
        'सफेद बोनट पर ताजगी भरी स्काई-ब्लू तिरछी नेट ड्रेप',
        'सफेद और पीले ताजे फूलों का कॉर्नर बुके',
        'दरवाजों और मिरर पर मैचिंग रिबन बो',
      ],
    },
    description: {
      en: 'Bright, breezy daytime decoration on the Audi A6 featuring sky-blue tulle paired with cheerful white and yellow blooms and door bows.',
      hi: 'दिन की शादी के लिए आसमानी नीली नेट ड्रेप, सफेद-पीले फूलों और डोर बो के साथ फ्रेश ऑडी A6 सजावट।',
    },
  },
  {
    id: 'car-audi-a6-pastel-ribbon-side-roses',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Pastel Cluster & Pink-Yellow Drape',
      hi: 'ऑडी A6 पेस्टल क्लस्टर और पिंक-येलो ड्रेप',
    },
    subtitle: {
      en: 'Pastel Bouquet, Dual Ribbon Drape & Side Roses',
      hi: 'पेस्टल बुके, पिंक-येलो रिबन ड्रेप और साइड गुलाब',
    },
    styleLabel: {
      en: 'Audi A6 Soft Festive',
      hi: 'ऑडी A6 सॉफ्ट फेस्टिव',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,500',
    setupTime: '1 hr',
    image: '/assets/hd/image_9114ee94.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Coordinated pink & yellow sheer ribbon hood drape',
        'Compact pastel floral cluster anchored near windshield',
        'Subtle side rose accents along the door line',
      ],
      hi: [
        'बोनट पर गुलाबी और पीले रंग की हल्की रिबन ड्रेप',
        'विंडशील्ड के पास सुंदर पेस्टल फूलों का बुके',
        'साइड दरवाजों पर हल्के ताजे गुलाबों की सजावट',
      ],
    },
    description: {
      en: 'Light, cheerful pastel styling for the Audi A6 pairing soft pink and yellow ribbon drapes with a compact floral cluster and side roses.',
      hi: 'पिंक-येलो रिबन ड्रेप, पेस्टल फ्लोरल बुके और साइड गुलाबों से सजी सुंदर और किफायती ऑडी A6 कार।',
    },
  },
  {
    id: 'car-audi-a6-classic-red-net-bows',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Classic Red Net & Pink Door Bows',
      hi: 'ऑडी A6 क्लासिक रेड नेट और पिंक डोर बो',
    },
    subtitle: {
      en: 'Simple Red Hood Drape, Rose Cluster & Door Bows',
      hi: 'सिंपल लाल बोनट ड्रेप, रोज़ बुके और गुलाबी डोर बो',
    },
    styleLabel: {
      en: 'Audi A6 Essential Package',
      hi: 'ऑडी A6 एसेंशियल पैकेज',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,000',
    setupTime: '1 hr',
    image: '/assets/hd/image_494aac46.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Classic translucent red net stretched cleanly over hood',
        'Fresh red & white rose corner bouquet accent',
        'Bright pink satin bows dressing the doors & mirrors',
      ],
      hi: [
        'बोनट पर साफ़ और क्लासिक लाल शीयर नेट ड्रेप',
        'लाल और सफेद गुलाबों का सुंदर कॉर्नर बुके',
        'दरवाजों और मिरर पर चमकीले गुलाबी रिबन बो',
      ],
    },
    description: {
      en: 'Our value-friendly classic Audi A6 wedding package featuring a neat red net drape, fresh red-and-white rose cluster, and cheerful door bows.',
      hi: 'कम बजट में सुंदर क्लासिक लुक—लाल नेट ड्रेप, लाल-सफेद गुलाबों का बुके और गुलाबी डोर बो वाली ऑडी A6।',
    },
  },
  {
    id: 'car-audi-a6-minimal-hood-garland',
    category: 'car',
    carSubCategory: 'audi-a6',
    title: {
      en: 'Audi A6 Minimal Pink-White Hood Edge Garland',
      hi: 'ऑडी A6 मिनिमल पिंक-व्हाइट बोनट गारलैंड',
    },
    subtitle: {
      en: 'Sleek Horizontal Pink & White Rose Strip Along Hood Edge',
      hi: 'बोनट के किनारे गुलाबी और सफेद गुलाबों की पतली माला',
    },
    styleLabel: {
      en: 'Audi A6 Ultra-Minimal',
      hi: 'ऑडी A6 अल्ट्रा-मिनिमल',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,000',
    setupTime: '45 mins',
    image: '/assets/hd/image_8944db4f.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Understated horizontal garland of pink & white roses',
        'Leaves the full sculpted Audi A6 hood completely unobstructed',
        'Ideal minimalist aesthetic for modern luxury lovers',
      ],
      hi: [
        'बोनट के किनारे गुलाबी और सफेद गुलाबों की नाज़ुक माला',
        'ऑडी A6 का पूरा क्लासी लुक बिना ढके चमकता रहता है',
        'सादी और सोबर लग्ज़री पसंद करने वालों के लिए सर्वोत्तम',
      ],
    },
    description: {
      en: 'Ultra-minimal contemporary wedding styling accenting the white Audi A6 with a crisp horizontal pink-and-white rose garland along the windshield edge.',
      hi: 'बिल्कुल सादा और मॉडर्न लुक—सफेद ऑडी A6 के बोनट किनारे पर गुलाबी और सफेद गुलाबों की सुंदर पतली माला।',
    },
  },
  {
    id: 'car-audi-hotpink-sash',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi Hot-Pink Sash & Rose Cluster',
      hi: 'ऑडी हॉट-पिंक रिबन और रोज़ क्लस्टर',
    },
    subtitle: {
      en: 'Diagonal Sheer Ribbon, Red-Yellow Bouquet & Door Stems',
      hi: 'तिरछे गुलाबी नेट रिबन, लाल-पीले बुके और दरवाजों पर गुलाब',
    },
    styleLabel: {
      en: 'Luxury Sedan Car Decor',
      hi: 'लग्ज़री सेडान कार सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_5a0567fb.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Sweeping diagonal hot-pink sheer ribbon across the white bonnet',
        'Lush red-and-yellow rose side hood bouquet & roof rose trail',
        'Single red rose stems tied with pink tulle bows on every door',
      ],
      hi: [
        'सफेद बोनट पर तिरछा सजा चमकदार हॉट-पिंक शीयर रिबन',
        'बोनट के किनारे लाल व पीले गुलाबों का घना गुलदस्ता और रूफ सजावट',
        'सभी दरवाजों पर गुलाबी बो रिबन के साथ ताजे लाल गुलाब',
      ],
    },
    description: {
      en: 'An elegant luxury sedan dressing featuring a bold hot-pink sheer bonnet sash, vibrant rose side bouquet, and bow-tied rose stems along the doors.',
      hi: 'दूल्हे की लग्ज़री सेडान कार के लिए हॉट-पिंक नेट रिबन, लाल-पीले गुलाबों के बुके और दरवाजों पर रिबन-गुलाब की खूबसूरत सजावट।',
    },
  },
  {
    id: 'car-jaguar-pastel-v-net',
    category: 'car',
    carSubCategory: 'mercedes-bmw-jaguar',
    title: {
      en: 'Jaguar Soft-Pink V-Net & Center Bouquet',
      hi: 'जगुआर सॉफ्ट-पिंक वी-नेट व सेंटर बुके',
    },
    subtitle: {
      en: 'Symmetric Pastel Net Bow with Dual Hood & Roof Florals',
      hi: 'ग्रिल पर गुलाबी नेट बो और बोनट व छत पर दोहरे फ्लोरल बुके',
    },
    styleLabel: {
      en: 'Classic Dulha Sedan',
      hi: 'क्लासिक दूल्हा सेडान',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹6,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_7f4d2ed4.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'V-shaped pastel pink net drape meeting in a front grille tulle knot',
        'Dual floral arrangements centered on the bonnet and front roof edge',
        'Scattered fresh red rose buds arranged cleanly on bonnet & bumper',
      ],
      hi: [
        'बोनट पर वी-आकार में सजा सॉफ्ट पिंक नेट रिबन और सामने बो नॉट',
        'बोनट और छत के बीच में लगे दो रंगीन ताजे फूलों के गुलदस्ते',
        'बोनट और फ्रंट बंपर पर सलीके से सजे ताजे लाल गुलाब',
      ],
    },
    description: {
      en: 'A balanced V-ribbon bridal car styling anchored by a pastel pink front bow, dual centered floral clusters, and delicate bonnet roses.',
      hi: 'सफेद सेडान कार के लिए वी-शेप पेस्टल पिंक नेट, सामने बो नॉट और बोनट व रूफ पर डबल बुके की क्लासिक सजावट।',
    },
  },
  {
    id: 'car-innova-pink-white-garland',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'Innova Pink-White Rose & Gypso Garland',
      hi: 'इनोवा पिंक-व्हाइट गुलाब और जिप्सो बेल',
    },
    subtitle: {
      en: 'Sweeping Diagonal Rose Garland & Twin Bumper Bows',
      hi: 'गुलाबी-सफेद गुलाबों व बेबी-ब्रेथ की घनी तिरछी बेल',
    },
    styleLabel: {
      en: 'Premium SUV / MPV Decor',
      hi: 'प्रीमियम एसयूवी कार सजावट',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹8,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_15901a0b.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Thick diagonal cascade of pink & white roses with baby’s breath (gypso)',
        'Matching round pastel rose mound on the opposite fender',
        'Magenta satin curl bows accented on the front fog-lamp corners',
      ],
      hi: [
        'बोनट पर गुलाबी-सफेद गुलाबों और सफेद जिप्सो फूलों की भरी हुई तिरछी बेल',
        'दूसरी तरफ मैचिंग गुलाबी-सफेद गुलाबों का गोल गुलदस्ता',
        'बंपर के दोनों सिरों पर चमकदार मैजेंटा साटन रिबन बो',
      ],
    },
    description: {
      en: 'Rich pastel artistry for wedding SUVs—combining a sweeping pink-and-white rose and baby’s breath garland with a rounded fender dome and satin bows.',
      hi: 'इनोवा जैसी बड़ी कार के लिए गुलाबी व सफेद गुलाबों और बेबी-ब्रेथ की घनी बेल वाली प्रीमियम सजावट।',
    },
  },
  {
    id: 'car-mercedes-diagonal-cascade',
    category: 'car',
    carSubCategory: 'mercedes-bmw-jaguar',
    title: {
      en: 'Mercedes Diagonal Roof-to-Grille Cascade',
      hi: 'मर्सिडीज़ रूफ-टू-ग्रिल फ्लोरल कैस्केड',
    },
    subtitle: {
      en: 'Red Roses, White Mums & Foliage Sweep',
      hi: 'छत से बोनट तक लाल गुलाब व सफेद फूलों की लंबी बेल',
    },
    styleLabel: {
      en: 'Designer Executive Car',
      hi: 'डिज़ाइनर एग्जीक्यूटिव कार',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹12,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_6e212d91.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Continuous asymmetrical floral ribbon running from roof down to headlight',
        'Hand-woven red roses, white chrysanthemums & soft pink gerberas',
        'Non-scratch suction mounting protecting metallic silver paintwork',
      ],
      hi: [
        'कार की छत से शुरू होकर हेडलाइट तक आने वाली निरंतर फूलों की बेल',
        'लाल गुलाब, सफेद गुलदाउदी और हल्के गुलाबी फूलों की आकर्षक बुनाई',
        'कार के पेंट को सुरक्षित रखने वाले सॉफ्ट सक्शन व बिना स्क्रैच वाली फिटिंग',
      ],
    },
    description: {
      en: 'A sculptural single-sweep garland flowing seamlessly from the roofline across the windshield and hood, highlighting luxury sedans cleanly.',
      hi: 'मर्सिडीज़ और लग्ज़री कारों के लिए छत से लेकर हेडलाइट तक बहती हुई लाल-सफेद फूलों की डिज़ाइनर सजावट।',
    },
  },
  {
    id: 'car-suv-heart-wreath-marigold',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'Grand SUV Floral Heart & Marigold Frame',
      hi: 'एसयूवी हार्ट-शेप फ्लोरल और गेंदा सजावट',
    },
    subtitle: {
      en: 'Bonnet Rose Heart, Marigold Windshield & Bumper Pots',
      hi: 'बोनट पर फूलों का दिल, गेंदे का फ्रेम और बंपर गुलदस्ते',
    },
    styleLabel: {
      en: 'Traditional Baraat SUV',
      hi: 'पारंपरिक बारात एसयूवी',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹13,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_edeceaf0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Large heart-shaped floral wreath in red, yellow & white blooms on the hood',
        'Double marigold swags framing the windshield with mixed floral border',
        'Twin colorful floral clusters mounted on front bumper corners',
      ],
      hi: [
        'बोनट के बीच में लाल, पीले और सफेद फूलों से बना बड़ा हार्ट (दिल) डिज़ाइन',
        'विंडशील्ड पर पीले-नारंगी गेंदे की दोहरी लड़ी और रंगीन बॉर्डर',
        'फ्रंट बंपर के दोनों किनारों पर घने फ्लोरल पॉट बुके',
      ],
    },
    description: {
      en: 'A festive traditional wedding SUV design centered around a lush tricolor floral heart on the bonnet, marigold windshield swags, and bumper bouquets.',
      hi: 'बारात कार के लिए बोनट पर फूलों का हार्ट डिज़ाइन, विंडशील्ड पर गेंदे की लड़ियां और बंपर गुलदस्तों वाली पारंपरिक सजावट।',
    },
  },
  {
    id: 'car-audi-crimson-ribbon-sweep',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi Sheer Crimson Ribbon & Rose Trail',
      hi: 'ऑडी लाल-गुलाबी रिबन व रोज़ ट्रेल',
    },
    subtitle: {
      en: 'Layered Translucent Sashes & Side Mirror Bouquets',
      hi: 'बोनट पर लेयर्ड रिबन, साइड मिरर बुके और दरवाजों पर गुलाब',
    },
    styleLabel: {
      en: 'Modern Sedan Styling',
      hi: 'मॉडर्न सेडान स्टाइलिंग',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_561de6c4.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Fanning translucent crimson-and-pink organza ribbons across the hood',
        'Elevated mixed red-rose and fern bouquet near the A-pillar',
        'Coordinated rose stems & ribbon bows along side doors and roof edge',
      ],
      hi: [
        'बोनट पर तिरछी फैली हुई पारदर्शी लाल और गुलाबी नेट की पट्टियां',
        'फ्रंट कॉर्नर और छत पर लाल गुलाब व हरी पत्तियों का ताजा गुलदस्ता',
        'दरवाजों पर सलीके से लगे लाल गुलाब और मैचिंग रिबन बो',
      ],
    },
    description: {
      en: 'Clean, aerodynamic ribbon draping paired with fresh crimson rose stems and corner bouquets that accentuate sleek white sedans.',
      hi: 'सफेद सेडान कार के लिए लाल-गुलाबी पारदर्शी रिबन, साइड बुके और दरवाजों पर लाल गुलाबों की आधुनिक सजावट।',
    },
  },
  {
    id: 'car-verna-red-roof-heart',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Verna Red-Roof Canopy & Rose Heart',
      hi: 'वर्ना रेड-रूफ कैनोपी और गुलाब हार्ट',
    },
    subtitle: {
      en: 'Full Red Top Drape, Striped Ribbons & Grille Strings',
      hi: 'लाल छत कवर, बोनट पर गुलाब का दिल और लटकन फ्रंट ग्रिल',
    },
    styleLabel: {
      en: 'Vibrant Baraat Sedan',
      hi: 'रंगीन बारात सेडान',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹10,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_a09d6c8d.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Full crimson roof canopy paired with diagonal striped pink bonnet ribbons',
        'Dense 3D heart-shaped red rose arrangement centered on the hood',
        'Vertical red-and-pink ribbon lattice hanging cleanly across the front grille',
      ],
      hi: [
        'कार की पूरी छत पर लाल कपड़ा और बोनट पर धारीदार गुलाबी रिबन जाली',
        'बोनट पर ताजे लाल गुलाबों से बना खूबसूरत 3D हार्ट बुके',
        'सामने के बंपर पर रिबन की लटकन और चारों तरफ लाल गुलाब',
      ],
    },
    description: {
      en: 'A standout wedding sedan makeover combining a crimson roof drape, striped bonnet ribbons, a dense red-rose heart, and full door rose accents.',
      hi: 'लाल छत कवर, बोनट पर धारीदार रिबन, 3D लाल गुलाब हार्ट और दरवाजों पर फूलों के साथ आकर्षक दुल्हा कार सजावट।',
    },
  },
  {
    id: 'car-audi-blush-ribbon-roses',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi Blush Pink Sash & Scattered Roses',
      hi: 'ऑडी ब्लश पिंक सैश और स्कैटर्ड रोज़ेज़',
    },
    subtitle: {
      en: 'Soft Pastel Net Sweep & Corner Bouquet',
      hi: 'हल्का गुलाबी नेट पट्टा, बोनट बुके और ताजे गुलाब',
    },
    styleLabel: {
      en: 'Minimalist Elegance',
      hi: 'मिनिमलिस्ट एलिगेंस',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹5,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_b582b3bd.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Soft blush-pink organza sweep diagonally across the white hood',
        'Compact red-and-white floral bouquet resting near the windshield corner',
        'Individual fresh red rose stems arranged cleanly around the sash',
      ],
      hi: [
        'सफेद बोनट पर हल्के गुलाबी ऑर्गेंज़ा कपड़े का सलीकेदार तिरछा पट्टा',
        'विंडशील्ड के कोने पर लाल और सफेद गुलाबों का सुंदर गुलदस्ता',
        'रिबन के दोनों ओर ताजे लाल गुलाबों की सादगी भरी सजावट',
      ],
    },
    description: {
      en: 'Understated daytime bridal car styling using a soft blush-pink sash, crisp white-and-red rose corner cluster, and scattered rose stems.',
      hi: 'दिन के विवाह के लिए हल्के गुलाबी नेट रिबन, कोने के गुलदस्ते और बोनट पर सजे गुलाबों की शांत और सुंदर सजावट।',
    },
  },
  {
    id: 'car-brezza-red-u-garland',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'Brezza Red Rose U-Garland & Side Florals',
      hi: 'ब्रेज़ा लाल गुलाब यू-बेल और साइड फ्लोरल',
    },
    subtitle: {
      en: 'Thick U-Shaped Bonnet Garland & Marigold Door Accent',
      hi: 'बोनट पर लाल गुलाबों की मोटी यू-बेल और दरवाजों पर गेंदा-गुलाब',
    },
    styleLabel: {
      en: 'Compact SUV Decor',
      hi: 'कॉम्पैक्ट एसयूवी सजावट',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹11,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_303329d8.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Extra-thick U-shaped garland of bright red roses hugging the bonnet',
        'Festive yellow-and-orange marigold floral clusters mounted on doors',
        'Fluffy pink net tulle bows tied at hood corners and front bumper',
      ],
      hi: [
        'पूरे बोनट के किनारे पर सजी लाल गुलाबों की मोटी और घनी यू-आकार बेल',
        'दरवाजों पर पीले-नारंगी गेंदे और लाल फूलों के आकर्षक पैच',
        'बंपर और बोनट के किनारों पर गुलाबी नेट के बड़े रिबन बो',
      ],
    },
    description: {
      en: 'A bold, full-volume SUV garland setup featuring a thick red-rose U-border over the bonnet, marigold door accents, and bright pink tulle bows.',
      hi: 'सफेद एसयूवी के लिए बोनट पर लाल गुलाबों की घनी यू-बेल, दरवाजों पर गेंदा क्लस्टर और गुलाबी नेट बो की शानदार सजावट।',
    },
  },
  {
    id: 'car-black-creta-pink-net',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'Black Creta Shimmer Pink Net & Corner Bouquet',
      hi: 'ब्लैक क्रेटा शिमर पिंक नेट व कॉर्नर बुके',
    },
    subtitle: {
      en: 'Glittering Pink Drape Fan & Pink-White Rose Cluster',
      hi: 'काली कार पर चमकदार गुलाबी नेट पंखा और पिंक-व्हाइट गुलाब बुके',
    },
    styleLabel: {
      en: 'Black SUV Contrast',
      hi: 'ब्लैक एसयूवी कंट्रास्ट',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹5,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_411749c0.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'High-contrast shimmering hot-pink net drape fanned across the black hood',
        'White ribbon edging & clustered pink, white, and red rose bouquet',
        'Clean grille-to-A-pillar styling leaving driver sightlines open',
      ],
      hi: [
        'काली कार के बोनट पर चमकते हुए हॉट-पिंक नेट व सफेद रिबन का आकर्षक पंखा',
        'साइड मिरर के पास गुलाबी, सफेद और लाल गुलाबों का गुलदस्ता',
        'ड्राइवर के देखने में बिना किसी बाधा के साफ-सुथरी फ्रंट फिटिंग',
      ],
    },
    description: {
      en: 'Designed specifically to pop against black SUV paintwork—pairing a wide shimmering pink net fan with white ribbon trim and lush pink-white roses.',
      hi: 'ब्लैक क्रेटा व काली एसयूवी के लिए चमकदार गुलाबी नेट, सफेद रिबन किनारी और गुलाबी-सफेद फूलों का बेहतरीन कंट्रास्ट।',
    },
  },
  {
    id: 'car-bmw-minimal-rose-grid',
    category: 'car',
    carSubCategory: 'mercedes-bmw-jaguar',
    title: {
      en: 'BMW Classic Symmetric Red Rose Grid',
      hi: 'बीएमडब्ल्यू क्लासिक रेड रोज़ सिमिट्री',
    },
    subtitle: {
      en: 'Clean Stemmed Red Roses Along Bonnet Lines',
      hi: 'बोनट की लाइनों पर सजे ताजे लाल गुलाबों की क्लासिक कतार',
    },
    styleLabel: {
      en: 'Pure Minimalist Luxury',
      hi: 'शुद्ध मिनिमलिस्ट लग्ज़री',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹5,000',
    setupTime: '1 hr',
    image: '/assets/hd/image_40da0ab6.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'No-fabric minimalist layout highlighting luxury car contours',
        'Fresh long-stem red roses with green leaves placed in clean V-rows',
        'Zero-residue gentle mounting safe for premium clear-coat finishes',
      ],
      hi: [
        'बिना रिबन या कपड़े के कार की असली खूबसूरती दिखाने वाला क्लासिक लुक',
        'बोनट की क्रीज़ लाइनों पर वी-आकार में सजे ताजे लाल गुलाब और हरी पत्तियां',
        'प्रीमियम कार पेंट की सुरक्षा के लिए निशान-रहित सॉफ्ट फिक्सिंग',
      ],
    },
    description: {
      en: 'Pure, understated luxury for executive sedans—cleanly spaced red rose stems with fresh foliage following the sculpted bonnet lines.',
      hi: 'लग्ज़री सेडान कारों के लिए बिना किसी भारी कपड़े के केवल ताजे लाल गुलाबों की साफ और शाही सजावट।',
    },
  },
  {
    id: 'car-verna-dual-ribbon-bouquet',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Verna Pink-Crimson Ribbon & Rose Mound',
      hi: 'वर्ना पिंक-रेड रिबन और रोज़ बुके',
    },
    subtitle: {
      en: 'Bold Multi-Ribbon Sweep & Pastel Rose Cluster',
      hi: 'चमकदार पिंक-लाल रिबन पट्टी और गुलाबी-सफेद गुलाबों का गुलदस्ता',
    },
    styleLabel: {
      en: 'Sleek Sedan Decor',
      hi: 'स्लीक सेडान सजावट',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹6,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_a1753347.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Vibrant layered pink and crimson satin ribbons sweeping diagonally',
        'Full dome bouquet of pink, peach & white roses with green foliage',
        'Sleek rose-bud accents along the lower bumper lip and side fenders',
      ],
      hi: [
        'बोनट पर तिरछी बिछी गुलाबी और लाल साटन रिबन की दोहरी पट्टियां',
        'गुलाबी, पीच और सफेद गुलाबों का गोल और भरा हुआ कॉर्नर बुके',
        'फ्रंट बंपर और साइड फेंडर पर सजे ताजे गुलाब के फूल',
      ],
    },
    description: {
      en: 'A crisp modern sedan treatment featuring dual pink-and-crimson diagonal sashes anchored by a lush pastel rose dome bouquet.',
      hi: 'सफेद सेडान कार के लिए गुलाबी व लाल रिबन और पेस्टल गुलाबों के गोल गुलदस्ते वाली स्टाइलिश सजावट।',
    },
  },
  {
    id: 'car-audi-fan-lattice-heart',
    category: 'car',
    carSubCategory: 'audi-a4',
    title: {
      en: 'Audi Crimson Fan Lattice & Rose Heart',
      hi: 'ऑडी लाल रिबन जाली और रोज़ हार्ट',
    },
    subtitle: {
      en: 'Crisscross Grille Ribbons & Heart Rose Dome',
      hi: 'ग्रिल पर क्रॉस रिबन पैटर्न और बोनट पर लाल गुलाबों का दिल',
    },
    styleLabel: {
      en: 'Signature Baraat Audi',
      hi: 'सिग्नेचर बारात ऑडी',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹10,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_4daf3926.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Geometric crisscrossing red satin ribbons anchored with tiny bows',
        'Dense crimson rose-heart centerpiece on the left hood shoulder',
        'Double rows of fresh red roses trailing cleanly up the bonnet and fenders',
      ],
      hi: [
        'बोनट से फ्रंट ग्रिल तक लाल रिबन की जालीदार ज्यामितीय बुनाई और छोटे बो',
        'बोनट के किनारे ताजे लाल गुलाबों से बना घना हार्ट-शेप गुलदस्ता',
        'कार के चारों तरफ लाल गुलाब और हरी पत्तियों की सजी हुई कतार',
      ],
    },
    description: {
      en: 'Precision crimson ribbon latticework paired with a dense red-rose heart bouquet and symmetrically trailed roses for luxury wedding entries.',
      hi: 'ऑडी जैसी सेडान कार के लिए लाल रिबन की क्रॉस जाली, छोटे बो और लाल गुलाबों के हार्ट बुके वाली खास सजावट।',
    },
  },
  {
    id: 'car-fronx-marigold-festive',
    category: 'car',
    carSubCategory: 'hatchback-compact',
    title: {
      en: 'Fronx Marigold Bumper & Tri-Color Sash',
      hi: 'फ्रॉन्क्स गेंदा बंपर व तिरंगा रिबन सजावट',
    },
    subtitle: {
      en: 'Marigold Garland Grille with Pink-Orange-Yellow Drape',
      hi: 'सामने गेंदे की झालर, गुलाबी-नारंगी रिबन और पाम लीफ बुके',
    },
    styleLabel: {
      en: 'Festive Baraat Crossover',
      hi: 'पारंपरिक बारात क्रॉसओवर',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_5ec0ade3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Festive scalloped garland of fresh orange marigolds across the grille',
        'Multi-hue pink, orange & yellow pleated net fan across the hood',
        'Palm-frond & rose bouquets crowning the roof and windshield edges',
      ],
      hi: [
        'सामने की ग्रिल पर ताजे नारंगी गेंदे की लड़ियों की सुंदर झालर',
        'बोनट पर गुलाबी, नारंगी और पीले रंग की प्लीटेड नेट ड्रेपिंग',
        'छत और बोनट पर पाम पत्तियों व रंगीन फूलों के बड़े गुलदस्ते',
      ],
    },
    description: {
      en: 'Vibrant traditional Indian wedding styling pairing bright orange marigold bumper swags with a tri-tone pleated bonnet sash and palm bouquets.',
      hi: 'नारंगी गेंदे की झालर, गुलाबी-पीले नेट पट्टे और पाम लीफ गुलदस्तों के साथ भव्य देसी बारात कार सजावट।',
    },
  },
  {
    id: 'car-verna-radiant-pink-overhead',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Verna Radiant Pink Ribbons & Lily Bouquets',
      hi: 'वर्ना रेडिएंट पिंक रिबन व लिली बुके',
    },
    subtitle: {
      en: 'Sunburst Pink Sash & Twin Roof-Hood Floral Clusters',
      hi: 'चमकते गुलाबी रिबन और छत व बोनट पर नारंगी-लाल लिली बुके',
    },
    styleLabel: {
      en: 'Sunroof Sedan Styling',
      hi: 'सनरूफ सेडान स्टाइलिंग',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹8,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_689bb364.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Radiating four-band hot-pink sheer ribbons fanning across the front hood',
        'Twin orange, yellow & red floral bouquets with lush green leaves',
        'Sunroof-friendly top placement with rose trails down both side doors',
      ],
      hi: [
        'बोनट पर आगे की ओर फैलती हुई चार चमकदार गुलाबी नेट रिबन की किरणें',
        'बोनट और सनरूफ के किनारे नारंगी, पीले व लाल फूलों के दो बड़े गुलदस्ते',
        'दरवाजों, साइड मिरर और पीछे तक सजे ताजे लाल गुलाब',
      ],
    },
    description: {
      en: 'Sunroof-friendly wedding sedan decor featuring radiating hot-pink ribbons, twin orange-and-red floral clusters, and full rose-lined doors.',
      hi: 'सनरूफ वाली सेडान कार के लिए चार-लेयर पिंक रिबन, नारंगी-लाल फूलों के दोहरे बुके और चारों तरफ गुलाब की सजावट।',
    },
  },
  {
    id: 'car-mercedes-black-crimson-white',
    category: 'car',
    carSubCategory: 'mercedes-bmw-jaguar',
    title: {
      en: 'Black Mercedes Crimson-White Pleated Drape',
      hi: 'ब्लैक मर्सिडीज़ लाल-सफेद प्लीटेड ड्रेप',
    },
    subtitle: {
      en: 'Dual-Tone Satin Hood Drape, Rose Arch & Gold Bow',
      hi: 'काली कार पर लाल-सफेद कपड़ा, गुलाब बॉर्डर और गोल्डन बो',
    },
    styleLabel: {
      en: 'Bespoke Chauffeur Luxury',
      hi: 'रॉयल ब्लैक लग्ज़री',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹5,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_af3522e3.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisp dual-tone crimson and ivory pleated sash spanning the black hood',
        'Lower bumper crescent garland of alternating red and white roses',
        'White floral corner bouquet & metallic gold bow on the front fender',
      ],
      hi: [
        'काले बोनट पर लाल और सफेद रंग की प्लीटेड साटन-नेट ड्रेपिंग',
        'फ्रंट ग्रिल के ठीक ऊपर लाल और सफेद गुलाबों का आधा-चंद्रमा हार',
        'सफेद फूलों का कॉर्नर बुके और साइड बंपर पर चमकदार गोल्डन बो',
      ],
    },
    description: {
      en: 'High-contrast couture styling for black Mercedes sedans—featuring pleated crimson and white bonnet draping, red-white rose crescent, and gold bow.',
      hi: 'ब्लैक मर्सिडीज़ के लिए लाल और सफेद प्लीटेड ड्रेप, लाल-सफेद गुलाबों के बॉर्डर और गोल्डन बो की शाही सजावट।',
    },
  },
  {
    id: 'car-baleno-tangerine-pleated',
    category: 'car',
    carSubCategory: 'hatchback-compact',
    title: {
      en: 'Crimson-Tangerine Pleated Drape & Rose Arc',
      hi: 'लाल-नारंगी प्लीटेड ड्रेप और रोज़ आर्क',
    },
    subtitle: {
      en: 'Pleated Bonnet Sash with Windshield Rose Fan',
      hi: 'प्लीटेड नारंगी रिबन, विंडशील्ड पर गुलाब पंखा और पाम बुके',
    },
    styleLabel: {
      en: 'Bright Festive Hatch / Sedan',
      hi: 'फेस्टिव कार सजावट',
    },
    dimensions: 'Full Car Exterior',
    startingPrice: '₹9,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_4f188151.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Crisply pleated coral-red fabric fan draped diagonally over the hood',
        'Semicircular arch of fresh red rose buds radiating across the windshield',
        'Bright orange-red floral & palm clusters on hood corner and roof',
      ],
      hi: [
        'बोनट पर सलीके से जमाया गया कोरल-रेड प्लीटेड कपड़े का पंखा',
        'विंडशील्ड पर ताजे लाल गुलाबों से बना अर्ध-गोलाकार क्राउन पैटर्न',
        'पाम पत्तियों के साथ लाल-नारंगी फूलों के बोनट व रूफ गुलदस्ते',
      ],
    },
    description: {
      en: 'A cheerful pleated coral-red bonnet drape complemented by a radiating rose arc on the windshield and lush palm-backed floral clusters.',
      hi: 'प्लीटेड कोरल-रेड बोनट ड्रेप, विंडशील्ड पर गुलाबों के आर्क और पाम लीफ बुके के साथ चमकदार शादी कार सजावट।',
    },
  },
  {
    id: 'car-indigo-full-pink-border',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Classic White Sedan Full Pink Net & Roses',
      hi: 'क्लासिक पिंक नेट और फुल रोज़ बॉर्डर',
    },
    subtitle: {
      en: 'Perimeter Pink Net Framing & Dotted Door Roses',
      hi: 'पूरी कार पर गुलाबी नेट फ्रिल और दरवाजों पर घने गुलाब',
    },
    styleLabel: {
      en: 'Traditional Baraat Sedan',
      hi: 'पारंपरिक बारात सेडान',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹12,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_fa037516.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Soft pink net ribbon framing the entire windshield, roof & bonnet edges',
        'Center bonnet bouquet of pink and red roses with trailing flower strings',
        'Richly studded red-and-pink rose clusters covering all side doors',
      ],
      hi: [
        'विंडशील्ड, छत और बोनट के चारों किनारों पर गुलाबी नेट की फ्रिल बॉर्डर',
        'बोनट के बीच में गुलाबी-सफेद फूलों का बुके और मोती जैसी लटकन',
        'दरवाजों और पहियों के ऊपर चारों तरफ लाल-गुलाबी गुलाबों की भरमार',
      ],
    },
    description: {
      en: 'A full-coverage traditional wedding car look featuring perimeter pink net framing, trailing floral strings, and generous roses along every panel.',
      hi: 'पूरी कार पर गुलाबी नेट की बॉर्डर, बोनट बुके और दरवाजों पर ढेर सारे गुलाबों की पारंपरिक वेडिंग सजावट।',
    },
  },
  {
    id: 'car-silver-crisscross-ribbon',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Silver Sedan Crisscross Pink-White Lattice',
      hi: 'सिल्वर कार क्रॉस पिंक-व्हाइट रिबन जाली',
    },
    subtitle: {
      en: 'Full Bonnet & Windshield Ribbon Mesh with Floral Crest',
      hi: 'बोनट व शीशे पर जालीदार रिबन बुनाई और रंगीन गुलदस्ता',
    },
    styleLabel: {
      en: 'Artisan Ribbon Craft',
      hi: 'आर्टिज़न रिबन क्राफ्ट',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹11,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_05eefb42.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Symmetric crisscross pink-and-white ribbon lattice across hood & glass',
        'Multi-petal red, yellow, and white floral crown with green palm fronds',
        'Red rose accents tucked neatly into every ribbon intersection',
      ],
      hi: [
        'विंडशील्ड और बोनट पर गुलाबी-सफेद रिबन की आकर्षक क्रॉस जाली',
        'पाम पत्तियों के साथ लाल, पीले और सफेद फूलों का बड़ा सेंटर बुके',
        'पूरी जाली और किनारों पर सजे ताजे लाल गुलाब के फूल',
      ],
    },
    description: {
      en: 'Intricate hand-woven pink and white ribbon latticework paired with a vibrant floral hood crest and fresh roses across the bonnet.',
      hi: 'बोनट और शीशे पर बारीक जालीदार रिबन बुनाई और रंग-बिरंगे फूलों के गुलदस्ते वाली पारंपरिक कार सजावट।',
    },
  },
  {
    id: 'car-brezza-wide-pink-sweep',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'White SUV Wide Blush Sweep & Grille Roses',
      hi: 'व्हाइट एसयूवी वाइड ब्लश रिबन व ग्रिल रोज़',
    },
    subtitle: {
      en: 'Smooth Pink Organza Canopy & Upright Rose Border',
      hi: 'पूरे बोनट पर गुलाबी ऑर्गेंज़ा पट्टा और सीधे खड़े लाल गुलाब',
    },
    styleLabel: {
      en: 'Clean Contemporary SUV',
      hi: 'क्लीन मॉडर्न एसयूवी',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹7,500',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_9e993535.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Broad sweeping blush-pink organza sheet covering the central bonnet',
        'Neat line of upright red roses along the front grille & hood curve',
        'Side-mirror pink net bows and coordinated rose-leaf accents',
      ],
      hi: [
        'बोनट के बड़े हिस्से पर खूबसूरती से फैला चौड़ा हल्का गुलाबी नेट पट्टा',
        'सामने की ग्रिल और बोनट पर सीधी कतार में सजे ताजे लाल गुलाब',
        'साइड मिरर पर गुलाबी नेट बो और पत्तियों की साफ-सुथरी फिनिशिंग',
      ],
    },
    description: {
      en: 'Clean, photogenic SUV styling using a broad blush-pink organza hood drape framed by crisp upright red roses along the front grille.',
      hi: 'व्हाइट एसयूवी के लिए चौड़े गुलाबी ऑर्गेंज़ा ड्रेप और ग्रिल पर सजे ताजे लाल गुलाबों की साफ-सुथरी आधुनिक सजावट।',
    },
  },
  {
    id: 'car-audi-q7-sheer-fan',
    category: 'car',
    carSubCategory: 'audi-suv',
    title: {
      en: 'Audi Q7 Sheer Blush Fan & Rose Dome',
      hi: 'ऑडी Q7 शीयर ब्लश फैन और रोज़ डोम',
    },
    subtitle: {
      en: 'Radiating Soft Pink Tulle & Round Corner Bouquet',
      hi: 'गोल कोने के गुलाब बुके और सॉफ्ट पिंक ट्यूल फैन सजावट',
    },
    styleLabel: {
      en: 'Flagship Luxury SUV',
      hi: 'फ्लैगशिप लग्ज़री एसयूवी',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹5,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_5feb510b.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Fine pleated blush-pink tulle fanned cleanly from headlight to fender',
        'Tightly packed round red-and-pink rose dome bouquet on the hood corner',
        'Subtle pink tulle bows & rosette pins along headlights and doors',
      ],
      hi: [
        'बोनट पर कोने से सामने की ओर खुलता हुआ सॉफ्ट पिंक नेट फैन',
        'बोनट के दाएं कोने पर लाल और गुलाबी गुलाबों का गोल गुलदस्ता',
        'हेडलाइट्स और दरवाजों पर छोटे गुलाबी बो व लाल गुलाब के फूल',
      ],
    },
    description: {
      en: 'Tailored for flagship luxury SUVs like the Audi Q7—combining a feather-light blush tulle fan with a sculpted round rose bouquet.',
      hi: 'ऑडी Q7 जैसी प्रीमियम एसयूवी के लिए सॉफ्ट ब्लश ट्यूल फैन और गोल गुलाब बुके वाली एलीगेंट वेडिंग सजावट।',
    },
  },
  {
    id: 'car-innova-jasmine-starburst',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'Innova Jasmine Starburst & Rose Grid',
      hi: 'इनोवा मोगरा स्टारबर्स्ट और गुलाब पैटर्न',
    },
    subtitle: {
      en: 'White Floral String Webbing & Symmetric Red Roses',
      hi: 'सफेद मोगरे की लटकन जाली और बोनट पर लाल गुलाबों की कतार',
    },
    styleLabel: {
      en: 'Fragrant Traditional MPV',
      hi: 'सुगंधित पारंपरिक एमपीवी',
    },
    dimensions: 'Full MPV Exterior',
    startingPrice: '₹10,500',
    setupTime: '2 hrs',
    image: '/assets/hd/image_835ae14d.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Fragrant white jasmine-and-tuberose string starburst on hood & glass',
        'Lush red-rose & palm centerpiece bouquet on the center bonnet',
        'Evenly spaced fresh red rose stems framing the entire front profile',
      ],
      hi: [
        'विंडशील्ड और ग्रिल पर सफेद मोगरा-रजनीगंधा लड़ियों की स्टारबर्स्ट सजावट',
        'बोनट के बीच में लाल गुलाबों और हरी पत्तियों का ताजा बुके',
        'पूरे बोनट व साइड में संतुलित ढंग से सजे ताजे लाल गुलाब',
      ],
    },
    description: {
      en: 'A fragrant North-Indian classic pairing radiating white jasmine string garlands across the glass and grille with fresh red roses.',
      hi: 'सफेद मोगरे की खुशबूदार लड़ियों के स्टार पैटर्न और लाल गुलाबों से सजी इनोवा की पारंपरिक शादी सजावट।',
    },
  },
  {
    id: 'car-hatch-full-marigold-net',
    category: 'car',
    carSubCategory: 'hatchback-compact',
    title: {
      en: 'Full-Body Marigold & Jasmine Lattice Car',
      hi: 'फुल-बॉडी गेंदा और मोगरा जाली कार',
    },
    subtitle: {
      en: 'Complete Yellow, Orange & White Garland Webbing',
      hi: 'पूरी कार पर पीले-नारंगी गेंदे और सफेद फूलों की पारंपरिक जाली',
    },
    styleLabel: {
      en: 'Grand Heritage Phoolon-Ki-Gaadi',
      hi: 'संपूर्ण फूलों की गाड़ी',
    },
    dimensions: 'Full Car Coverage',
    startingPrice: '₹15,000',
    setupTime: '3 hrs',
    image: '/assets/hd/image_4034dc05.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Hand-knotted diamond lattice of yellow & orange marigold over windshield',
        'Full vertical curtains of marigold & white mogra covering all sides',
        'Center marigold-and-chrysanthemum bonnet crest & roof crown',
      ],
      hi: [
        'विंडशील्ड से बोनट तक पीले, नारंगी गेंदे व सफेद फूलों की हाथ से बनी जाली',
        'कार के चारों तरफ लटकती हुई गेंदे और मोगरे की घनी लड़ियां',
        'बोनट और छत पर पीले-सफेद फूलों का बड़ा केंद्रित गुलदस्ता',
      ],
    },
    description: {
      en: 'A richly traditional full-body floral car (Phoolon-ki-Gaadi) woven edge-to-edge in yellow and orange marigolds and white floral strands.',
      hi: 'विदाई और बारात के लिए पीले-नारंगी गेंदे व सफेद फूलों की जाली से पूरी तरह ढकी पारंपरिक फूलों की गाड़ी।',
    },
  },
  {
    id: 'car-verna-pink-blue-ribbons',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Verna Pink & Sky-Blue Ribbon Fusion',
      hi: 'वर्ना गुलाबी और स्काई-ब्लू रिबन फ्यूज़न',
    },
    subtitle: {
      en: 'Dual Pastel Tulle Streams & Orange-Red Lily Bouquets',
      hi: 'पिंक-ब्लू रिबन धारियां और नारंगी-लाल लिली फूलों के गुलदस्ते',
    },
    styleLabel: {
      en: 'Pastel Fusion Sedan',
      hi: 'पेस्टल फ्यूज़न सेडान',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹7,000',
    setupTime: '1.5 hrs',
    image: '/assets/hd/image_6c5fe019.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Alternating blush-pink and sky-blue sheer ribbons fanned across the hood',
        'Bold red rose & orange gladiolus corner bouquets on hood and roof',
        'Fresh red rose stems anchored cleanly across grille and fenders',
      ],
      hi: [
        'बोनट पर बारी-बारी सजी गुलाबी और आसमानी नीले रंग की नेट रिबन धारियां',
        'बोनट के कोने और छत पर लाल गुलाब व नारंगी लिली के आकर्षक गुलदस्ते',
        'फ्रंट ग्रिल और साइड में तरोताजा लाल गुलाबों की कतार',
      ],
    },
    description: {
      en: 'A refreshing dual-pastel look combining blush-pink and sky-blue net streams with vibrant red-and-orange floral bouquets.',
      hi: 'गुलाबी और स्काई-ब्लू रिबन के अनोखे मेल के साथ लाल-नारंगी फूलों के गुलदस्तों वाली मॉडर्न सेडान कार सजावट।',
    },
  },
  {
    id: 'car-city-studded-full-roses',
    category: 'car',
    carSubCategory: 'verna-sedan',
    title: {
      en: 'Honda City All-Over Rose Studded Edition',
      hi: 'होंडा सिटी ऑल-ओवर गुलाब स्टडेड एडिशन',
    },
    subtitle: {
      en: 'Hundreds of Fresh Red Roses Across Hood, Roof & Doors',
      hi: 'बोनट, छत और दरवाजों पर सैकड़ों ताजे लाल गुलाबों की सजावट',
    },
    styleLabel: {
      en: 'Royal Velvet-Rose Finish',
      hi: 'शाही फुल-रोज़ फिनिश',
    },
    dimensions: 'Full Sedan Exterior',
    startingPrice: '₹14,500',
    setupTime: '2.5 hrs',
    image: '/assets/hd/image_edbcc185.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Over 250 fresh crimson rose heads arranged uniformly over the entire car',
        'No fabric ribbons—creates a striking polka-dot red floral texture on white',
        'Covers bonnet, roof, trunk, and all four doors evenly',
      ],
      hi: [
        'पूरी सफेद कार पर एक समान पैटर्न में लगे 250+ ताजे लाल गुलाब के फूल',
        'बिना रिबन के केवल असली गुलाबों से बना अनोखा और भव्य लुक',
        'बोनट, छत, डिग्गी और चारों दरवाजों पर पूरी कवरेज',
      ],
    },
    description: {
      en: 'An iconic all-floral statement car studded from bumper to roof in hundreds of fresh red rose blooms without ribbons or fabric.',
      hi: 'बोनट से लेकर छत और चारों दरवाजों तक सैकड़ों ताजे लाल गुलाबों से सजी हुई बेहद लोकप्रिय और शाही कार सजावट।',
    },
  },
  {
    id: 'car-scorpio-black-just-married',
    category: 'car',
    carSubCategory: 'suv-muv',
    title: {
      en: 'Black Scorpio-N Blush Drape & Just Married Crest',
      hi: 'ब्लैक स्कॉर्पियो-एन ब्लश ड्रेप व जस्ट मैरिड',
    },
    subtitle: {
      en: 'Pink Sheer Diagonal, Rose Centerpiece & Roof Topper',
      hi: 'काली स्कॉर्पियो पर गुलाबी नेट, तीन गुलाब बुके और जस्ट मैरिड बोर्ड',
    },
    styleLabel: {
      en: 'Bold Black Baraat SUV',
      hi: 'रॉयल ब्लैक बारात एसयूवी',
    },
    dimensions: 'Full SUV Exterior',
    startingPrice: '₹8,000',
    setupTime: '2 hrs',
    image: '/assets/hd/image_244d70d8.webp',
    aspect: '4:3',
    highlights: {
      en: [
        'Diagonal blush-pink sheer drape contrasting sharply against glossy black',
        'Three dense red-and-white rose bouquets across bonnet & side fenders',
        'Gold calligraphy “Just Married” crest tucked into the roof rose crown',
      ],
      hi: [
        'काली स्कॉर्पियो के बोनट पर तिरछी लगी गुलाबी नेट ड्रेपिंग',
        'बोनट के बीच और किनारों पर लाल-सफेद गुलाबों के तीन घने गुलदस्ते',
        'छत के मुख्य बुके के साथ सुनहरा "Just Married" क्राउन साइन',
      ],
    },
    description: {
      en: 'Bold groom-entry styling for black SUVs—featuring blush-pink sheer draping, triple red-and-white rose bouquets, and a gold “Just Married” roof topper.',
      hi: 'ब्लैक स्कॉर्पियो व एसयूवी के लिए गुलाबी नेट पट्टे, लाल-सफेद गुलाबों के तीन गुलदस्तों और "Just Married" टैग वाली दमदार सजावट।',
    },
  },
];

export const CATEGORY_PILLARS = [
  {
    number: '01',
    category: 'stage' as const,
    title: {
      en: 'Jaimala & Reception Stages',
      hi: 'जयमाला और रिसेप्शन स्टेज',
    },
    summary: {
      en: 'Custom backdrops ranging from carved heritage jharokhas to contemporary floral halo rings, engineered with mirror-finish decks and warm theatrical lighting.',
      hi: 'नक्काशीदार हेरिटेज झरोखों से लेकर आधुनिक फ्लोरल रिंग तक, मिरर-फिनिश फ्लोर और शानदार लाइटिंग के साथ कस्टम स्टेज निर्माण।',
    },
    specs: {
      en: '24 ft to 48 ft spans · Fresh florals · Royal couple seating',
      hi: '24 से 48 फीट चौड़ाई · ताजे फूल · शाही कपल सीटिंग',
    },
  },
  {
    number: '02',
    category: 'mandap' as const,
    title: {
      en: 'Sacred Vedi & Floral Mandaps',
      hi: 'पावन वेदी और फ्लोरल मंडप',
    },
    summary: {
      en: 'Four-pillar traditional marigold mandaps and open-air dome pavilions with brass bells, havan kund styling, and unobstructed phera sightlines.',
      hi: 'गेंदे के खंभों वाले पारंपरिक मंडप से लेकर ओपन-एयर डोम मंडप तक, पीतल की घंटियों और हवन वेदी के साथ संपूर्ण सजावट।',
    },
    specs: {
      en: 'Indoor & Lawn setups · Fire-safe havan framing · Phera aisle',
      hi: 'इनडोर एवं लॉन सेटअप · सुरक्षित हवन वेदी · फेरा पाथवे',
    },
  },
  {
    number: '03',
    category: 'gate' as const,
    title: {
      en: 'Grand Welcome Gates (Swagat Dwar)',
      hi: 'भव्य स्वागत द्वार (वेलकम गेट)',
    },
    summary: {
      en: 'Statement baraat entry portals crafted with fresh floral arches, sheer drapes, peacock crests, couple portrait boards, and lit red-carpet corridors.',
      hi: 'ताजे फूलों के मेहराब, शीयर पर्दों, मयूर आकृति, कपल फोटो बोर्ड और रोशन कारपेट कॉरिडोर से सजे भव्य स्वागत द्वार।',
    },
    specs: {
      en: 'Full Area coverage · Day & Night entry · Custom nameplates',
      hi: 'Full Area कवरेज · दिन व रात्रि एंट्री · कस्टम नेम बोर्ड',
    },
  },
  {
    number: '04',
    category: 'car' as const,
    title: {
      en: 'Wedding & Baraat Car Decor',
      hi: 'दूल्हा कार और विदाई वाहन सजावट',
    },
    summary: {
      en: 'Paint-safe ribbon sashes, fresh rose heart bouquets, marigold lattices, and “Just Married” crests styled cleanly for sedans, SUVs, and luxury cars.',
      hi: 'कार पेंट की सुरक्षा के साथ साटन-नेट रिबन, ताजे गुलाब के बुके, गेंदा जाली और "Just Married" टैग से सजी सेडान व एसयूवी कारें।',
    },
    specs: {
      en: '₹5,000 – ₹15,000 per car · Audi, SUV & Sedan · Paint-safe',
      hi: '₹5,000 – ₹15,000 प्रति कार · ऑडी, एसयूवी व सेडान · पेंट-सुरक्षित',
    },
  },
];
