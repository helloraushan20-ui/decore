import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DecorCategory } from '../data/decorData';
import { AssistantVoiceLang, useVoiceAssistant } from '../hooks/useVoiceAssistant';

export interface VoiceReadRequest {
  id: number;
  title: string;
  text: string;
  designId?: string;
}

export interface BookingPrefillData {
  name?: string;
  phone?: string;
  eventDate?: string;
  city?: string;
  decorType?: string;
  notes?: string;
}

export interface ReadSectionPreset {
  id: string;
  labelHi: string;
  labelEn: string;
  textHi: string;
  textEn: string;
  onSelectCategory?: DecorCategory;
  targetAnchor?: string;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  bookingPrefilled?: boolean;
}

interface JalVoiceAssistantProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  readRequest: VoiceReadRequest | null;
  stopSignal: number;
  activeContextLabel: string;
  activeDesignId?: string;
  presets: ReadSectionPreset[];
  onFilterGallery: (category: DecorCategory) => void;
  onOpenReviews: () => void;
  onScrollToBooking: () => void;
  onBookingPrefill: (data: BookingPrefillData) => void;
  onHighlightDesign: (designId: string) => void;
  onSpeakingChange?: (speaking: boolean) => void;
}

const WELCOME_HI =
  'नमस्कार! JAL EVENTS में आपका स्वागत है। आपकी शादी को यादगार बनाने के लिए हम Stage, Mandap, Welcome Gate और Car Decoration की शानदार सेवाएँ प्रदान करते हैं। आप जिस सेक्शन या डिज़ाइन के बारे में जानना चाहें, मुझसे बोलकर या लिखकर पूछ सकती हैं।';

const WELCOME_EN =
  'Namaste! Welcome to JAL EVENTS. To make your celebration unforgettable, we craft Stage, Mandap, Welcome Gate, and Wedding Car decorations. Tap any section or ask me by voice or text to explore designs, real prices, and booking assistance.';

const QUICK_PROMPTS_HI = [
  'मुझे Wedding Stage Decoration दिखाइए।',
  'स्टेज, मंडप, गेट और कार की कीमत कितनी है?',
  'मेरी शादी की बुकिंग में मदद करें।',
];

const QUICK_PROMPTS_EN = [
  'Show me Wedding Stage decorations.',
  'What are the starting prices and combo savings?',
  'Help me fill out the booking form.',
];

export function JalVoiceAssistant({
  isOpen,
  onOpenChange,
  readRequest,
  stopSignal,
  activeContextLabel,
  activeDesignId,
  presets,
  onFilterGallery,
  onOpenReviews,
  onScrollToBooking,
  onBookingPrefill,
  onHighlightDesign,
  onSpeakingChange,
}: JalVoiceAssistantProps) {
  const [voiceLang, setVoiceLang] = useState<AssistantVoiceLang>('hi-IN');
  const [inputText, setInputText] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [apiError, setApiError] = useState('');
  const [activeCardTitle, setActiveCardTitle] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-init',
      role: 'assistant',
      text: WELCOME_HI,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const handledReadIdRef = useRef<number>(0);
  const handledStopSignalRef = useRef<number>(0);
  const sendMessageRef = useRef<(rawText: string) => void>(() => {});

  const handleVoiceFinalTranscript = useCallback((transcript: string) => {
    const cleaned = transcript.trim();
    if (!cleaned) return;
    setInputText(cleaned);
    sendMessageRef.current(cleaned);
  }, []);

  const voice = useVoiceAssistant({
    voiceLang,
    onFinalTranscript: handleVoiceFinalTranscript,
  });

  // Notify parent when assistant is actively speaking so background music ducks smoothly
  const isActivelySpeaking = voice.isSpeaking && !voice.isPaused && !voice.isMuted;
  useEffect(() => {
    onSpeakingChange?.(isActivelySpeaking);
  }, [isActivelySpeaking, onSpeakingChange]);

  useEffect(() => {
    return () => {
      onSpeakingChange?.(false);
    };
  }, [onSpeakingChange]);

  // Scroll chat thread down on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [isOpen, messages, isLoadingAi]);

  // Stop speech cleanly when navigation/category change triggers stopSignal
  useEffect(() => {
    if (stopSignal !== handledStopSignalRef.current) {
      handledStopSignalRef.current = stopSignal;
      voice.stopSpeaking();
      voice.stopListening();
    }
  }, [stopSignal, voice]);

  // Handle section or design read-aloud click requested from website
  useEffect(() => {
    if (!readRequest || readRequest.id === handledReadIdRef.current) return;
    handledReadIdRef.current = readRequest.id;
    setApiError('');
    setActiveCardTitle(readRequest.title);
    onOpenChange(true);
    setMessages((prev) => [
      ...prev.slice(-14),
      {
        id: `read-${readRequest.id}`,
        role: 'assistant',
        text: readRequest.text,
      },
    ]);
    voice.speak(readRequest.text);
  }, [onOpenChange, readRequest, voice]);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoadingAi) return;

      // Cancel any ongoing speech or mic session when customer sends a new question
      voice.stopSpeaking();
      voice.stopListening();
      setApiError('');
      voice.setSttError('');
      setInputText('');

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev.slice(-14), userMsg]);
      setIsLoadingAi(true);

      const historyPayload = messages.slice(-8).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: trimmed,
            history: historyPayload,
            language: voiceLang === 'en-IN' ? 'en' : 'hi',
            activeContext: activeContextLabel,
            activeDesignId,
          }),
        });

        const data = (await res.json()) as {
          reply?: string;
          error?: string;
          action?: string;
          targetCategory?: DecorCategory;
          targetDesignId?: string;
          bookingPrefill?: BookingPrefillData;
        };

        if (!res.ok || !data.reply) {
          const errorMsg =
            data.error ||
            (voiceLang === 'hi-IN'
              ? 'माफ़ कीजिए, अभी AI उत्तर नहीं मिल सका। कृपया पुनः प्रयास करें।'
              : 'Unable to fetch a reply right now. Please try again.');
          setApiError(errorMsg);
          return;
        }

        let didPrefill = false;
        if (data.action === 'filter_gallery' && data.targetCategory) {
          onFilterGallery(data.targetCategory);
        } else if (data.action === 'highlight_design' && data.targetDesignId) {
          onHighlightDesign(data.targetDesignId);
        } else if (data.action === 'open_reviews') {
          onOpenReviews();
        } else if (data.action === 'scroll_booking') {
          onScrollToBooking();
        } else if (data.action === 'fill_booking') {
          if (data.bookingPrefill && Object.keys(data.bookingPrefill).length > 0) {
            onBookingPrefill(data.bookingPrefill);
            didPrefill = true;
          } else {
            onScrollToBooking();
          }
        }

        const aiMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          bookingPrefilled: didPrefill,
        };
        setMessages((prev) => [...prev.slice(-14), aiMsg]);
        setActiveCardTitle(voiceLang === 'hi-IN' ? 'JAL EVENTS AI उत्तर' : 'JAL EVENTS AI Reply');
        voice.speak(data.reply);
      } catch {
        setApiError(
          voiceLang === 'hi-IN'
            ? 'नेटवर्क या सर्वर से संपर्क नहीं हो पाया। कृपया थोड़ी देर बाद फिर प्रयास करें।'
            : 'Network error while connecting to the assistant server. Please try again.'
        );
      } finally {
        setIsLoadingAi(false);
      }
    },
    [
      activeContextLabel,
      activeDesignId,
      isLoadingAi,
      messages,
      onBookingPrefill,
      onFilterGallery,
      onHighlightDesign,
      onOpenReviews,
      onScrollToBooking,
      voice,
      voiceLang,
    ]
  );

  useEffect(() => {
    sendMessageRef.current = (txt: string) => {
      void sendMessage(txt);
    };
  }, [sendMessage]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputText);
  };

  const handleStartSpeaking = () => {
    if (voice.isPaused) {
      voice.resumeSpeaking();
      return;
    }
    if (voice.lastSpokenText) {
      voice.speak(voice.lastSpokenText);
    } else {
      const greeting = voiceLang === 'hi-IN' ? WELCOME_HI : WELCOME_EN;
      setActiveCardTitle(voiceLang === 'hi-IN' ? 'स्वागत परिचय' : 'Welcome Introduction');
      voice.speak(greeting);
    }
  };

  const handleLanguageChange = (nextLang: AssistantVoiceLang) => {
    voice.stopSpeaking();
    voice.stopListening();
    setVoiceLang(nextLang);
    setApiError('');
    voice.setSttError('');
    const greeting = nextLang === 'hi-IN' ? WELCOME_HI : WELCOME_EN;
    setActiveCardTitle(nextLang === 'hi-IN' ? 'हिन्दी सहायक' : 'English Assistant');
    voice.setCurrentSpokenDisplay(greeting);
    setMessages((prev) => [
      ...prev.slice(-14),
      {
        id: `lang-${Date.now()}`,
        role: 'assistant',
        text: greeting,
      },
    ]);
  };

  const handlePresetRead = (preset: ReadSectionPreset) => {
    setApiError('');
    const text = voiceLang === 'hi-IN' ? preset.textHi : preset.textEn;
    const title = voiceLang === 'hi-IN' ? preset.labelHi : preset.labelEn;
    setActiveCardTitle(title);

    if (preset.onSelectCategory) {
      onFilterGallery(preset.onSelectCategory);
    } else if (preset.targetAnchor === 'reviews') {
      onOpenReviews();
    } else if (preset.targetAnchor === 'inquiry') {
      onScrollToBooking();
    } else if (preset.targetAnchor === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setMessages((prev) => [
      ...prev.slice(-14),
      {
        id: `preset-${preset.id}-${Date.now()}`,
        role: 'assistant',
        text,
      },
    ]);
    voice.speak(text);
  };

  const statusText = voice.isListening
    ? voiceLang === 'hi-IN'
      ? 'सुन रही हूँ...'
      : 'Listening...'
    : isLoadingAi
      ? voiceLang === 'hi-IN'
        ? 'जवाब तैयार हो रहा है...'
        : 'Thinking...'
      : voice.isSpeaking && voice.isPaused
        ? voiceLang === 'hi-IN'
          ? 'रुका हुआ'
          : 'Paused'
        : voice.isSpeaking
          ? voiceLang === 'hi-IN'
            ? 'बोल रही हूँ'
            : 'Speaking'
          : voiceLang === 'hi-IN'
            ? 'मदद के लिए तैयार'
            : 'Ready to Assist';

  const activeTextPreview =
    voice.currentSpokenDisplay || (voiceLang === 'hi-IN' ? WELCOME_HI : WELCOME_EN);

  const quickPrompts = voiceLang === 'hi-IN' ? QUICK_PROMPTS_HI : QUICK_PROMPTS_EN;

  return (
    <>
      {/* Bottom-Right Floating JAL AI Trigger Button */}
      <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => onOpenChange(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="jal-ai-panel"
          aria-label={isOpen ? 'Close JAL EVENTS AI Assistant' : 'Open JAL EVENTS AI Voice Assistant'}
          className="group relative flex items-center gap-2.5 rounded-full border-2 border-[#E2B078] bg-gradient-to-r from-[#580C2B] via-[#871647] to-[#6B1037] px-4 py-3 text-[#FFF8F2] shadow-xl shadow-[#3B081D]/40 transition-all duration-200 hover:scale-[1.03] hover:border-[#FFE08A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#871647]"
        >
          {(voice.isSpeaking || voice.isListening) && !isOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 animate-ping rounded-full border border-[#E2B078]/70 opacity-60"
            />
          )}
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFE08A]/50 bg-[#FFF4EC]/15 text-[#FFE08A]">
            {voice.isListening ? (
              <Mic className="h-4 w-4 animate-pulse" aria-hidden="true" />
            ) : voice.isSpeaking && !voice.isPaused ? (
              <Volume2 className="h-4 w-4 animate-pulse" aria-hidden="true" />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <span className="text-left leading-tight">
            <span className="block text-sm font-bold tracking-wide text-[#FFFFFF]">
              JAL AI
            </span>
            <span className="hidden text-[10px] font-medium text-[#FAD8E4] sm:block">
              {voice.isListening
                ? voiceLang === 'hi-IN'
                  ? 'सुन रही हूँ'
                  : 'Listening'
                : voice.isSpeaking && !voice.isPaused
                  ? voiceLang === 'hi-IN'
                    ? 'बोल रही हूँ'
                    : 'Speaking'
                  : voiceLang === 'hi-IN'
                    ? 'हिंदी वॉइस गाइड'
                    : 'Voice Assistant'}
            </span>
          </span>
        </button>
      </div>

      {/* Expandable Premium Maroon / Cream / Rose Gold Voice Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="jal-ai-panel"
            role="dialog"
            aria-modal="false"
            aria-label="JAL EVENTS AI Female Voice Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-20 right-3 z-50 flex max-h-[calc(100vh-6.25rem)] w-[calc(100vw-1.5rem)] max-w-[420px] flex-col overflow-hidden rounded-3xl border border-[#DFAC67] bg-gradient-to-b from-[#FFFBF7] via-[#FFF4EC] to-[#FCE5DC] text-[#2A0B18] shadow-2xl shadow-[#38081B]/35 sm:bottom-24 sm:right-6 sm:max-h-[calc(100vh-7.5rem)]"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 border-b border-[#D9A76A]/60 bg-gradient-to-r from-[#3D091E] via-[#6B1037] to-[#4A0D25] px-4 py-3.5 text-[#FFF8F2]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFE08A]/70 bg-[#280614] text-[#FFE08A] shadow-inner">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                  <span
                    className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-[#3D091E] ${
                      voice.isListening
                        ? 'bg-[#34D399]'
                        : voice.isSpeaking && !voice.isPaused
                          ? 'bg-[#FDE047]'
                          : 'bg-[#E5B789]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg font-bold leading-none text-[#FFFFFF]">
                    JAL EVENTS AI
                  </h2>
                  <p className="mt-1 truncate text-[11px] font-medium text-[#F5D2DF]">
                    {voiceLang === 'hi-IN'
                      ? 'Hindi Female Assistant'
                      : 'Indian Female Assistant'}{' '}
                    · {statusText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className="inline-flex rounded-lg border border-[#E2B078]/50 bg-[#2B0615]/70 p-0.5 text-[10px] font-bold"
                  role="group"
                  aria-label="Assistant language selection"
                >
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('hi-IN')}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      voiceLang === 'hi-IN'
                        ? 'bg-[#E2B078] text-[#2B0615]'
                        : 'text-[#FADAE6] hover:text-white'
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('en-IN')}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      voiceLang === 'en-IN'
                        ? 'bg-[#E2B078] text-[#2B0615]'
                        : 'text-[#FADAE6] hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    voice.stopListening();
                    onOpenChange(false);
                  }}
                  aria-label={voiceLang === 'hi-IN' ? 'पैनल बंद करें' : 'Close panel'}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFE08A]/40 bg-[#FFFFFF]/10 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Active Spoken Text Card + Full Audio Controls */}
            <div className="border-b border-[#E7BC8A] bg-[#FFFFFF]/90 px-4 py-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#871647]">
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="truncate max-w-[190px]">
                    {activeCardTitle ||
                      (voiceLang === 'hi-IN' ? 'JAL EVENTS परिचय' : 'JAL EVENTS Guide')}
                  </span>
                </span>
                <span
                  className="truncate text-[10px] font-medium text-[#7A4A5D]"
                  title={voice.selectedVoiceLabel}
                >
                  {voice.ttsSupported
                    ? voice.hasHindiVoice || voiceLang === 'en-IN'
                      ? voiceLang === 'hi-IN'
                        ? 'hi-IN Voice Ready'
                        : 'en-IN Voice Ready'
                      : 'Nearest Voice Active'
                    : 'Text Mode'}
                </span>
              </div>

              <p className="mt-1.5 line-clamp-3 text-xs font-medium leading-relaxed text-[#3A1123]">
                {activeTextPreview}
              </p>

              {/* Required Voice Controls Toolbar */}
              <div
                className="mt-2.5 flex flex-wrap items-center gap-1.5"
                role="toolbar"
                aria-label="Voice playback controls"
              >
                <button
                  type="button"
                  onClick={handleStartSpeaking}
                  disabled={!voice.ttsSupported}
                  className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#871647] to-[#6B1037] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-45"
                  title={voiceLang === 'hi-IN' ? 'बोलना शुरू करें' : 'Start Speaking'}
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>{voiceLang === 'hi-IN' ? 'सुनें' : 'Speak'}</span>
                </button>

                {voice.isSpeaking && !voice.isPaused ? (
                  <button
                    type="button"
                    onClick={voice.pauseSpeaking}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-[#FFF5ED] px-2.5 py-1.5 text-[11px] font-bold text-[#4C2434] transition hover:border-[#871647] hover:text-[#871647]"
                    title="Pause"
                  >
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>{voiceLang === 'hi-IN' ? 'रोकें' : 'Pause'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={voice.resumeSpeaking}
                    disabled={!voice.isPaused}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-[#FFF5ED] px-2.5 py-1.5 text-[11px] font-bold text-[#4C2434] transition hover:border-[#871647] hover:text-[#871647] disabled:opacity-40"
                    title="Resume"
                  >
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>{voiceLang === 'hi-IN' ? 'आगे बढ़ाएं' : 'Resume'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={voice.stopSpeaking}
                  disabled={!voice.isSpeaking}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-[#FFF5ED] px-2 py-1.5 text-[11px] font-bold text-[#4C2434] transition hover:border-[#871647] hover:text-[#871647] disabled:opacity-40"
                  title={voiceLang === 'hi-IN' ? 'बंद करें' : 'Stop Speaking'}
                >
                  <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>{voiceLang === 'hi-IN' ? 'बंद' : 'Stop'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (voice.lastSpokenText) {
                      voice.replayLast();
                    } else {
                      handleStartSpeaking();
                    }
                  }}
                  disabled={!voice.ttsSupported}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-[#FFF5ED] px-2 py-1.5 text-[11px] font-bold text-[#4C2434] transition hover:border-[#871647] hover:text-[#871647] disabled:opacity-40"
                  title={voiceLang === 'hi-IN' ? 'दोबारा सुनें' : 'Replay'}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{voiceLang === 'hi-IN' ? 'रिप्ले' : 'Replay'}</span>
                </button>

                <button
                  type="button"
                  onClick={voice.toggleMute}
                  className={`ml-auto inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                    voice.isMuted
                      ? 'border-[#8B2E24]/50 bg-[#FDF0EE] text-[#8B2E24]'
                      : 'border-[#DFAC67] bg-[#FFF5ED] text-[#4C2434] hover:border-[#871647]'
                  }`}
                  title={voice.isMuted ? 'Unmute' : 'Mute'}
                  aria-pressed={voice.isMuted}
                >
                  {voice.isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Quick Section Read-Aloud Selector */}
            <div className="border-b border-[#E7BC8A]/80 bg-[#FFF6EE] px-4 py-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#7A4A5D]">
                <BookOpen className="h-3 w-3 text-[#871647]" aria-hidden="true" />
                <span>
                  {voiceLang === 'hi-IN'
                    ? 'सेक्शन सुनने के लिए चुनें'
                    : 'Listen to a Website Section'}
                </span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {presets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetRead(preset)}
                    className="shrink-0 whitespace-nowrap rounded-lg border border-[#DFAC67] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-semibold text-[#4C2434] shadow-xs transition hover:border-[#871647] hover:bg-[#FFF0F4] hover:text-[#871647]"
                  >
                    {voiceLang === 'hi-IN' ? preset.labelHi : preset.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Messages Thread */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs sm:min-h-[180px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-xs ${
                      msg.role === 'user'
                        ? 'rounded-br-md bg-gradient-to-r from-[#871647] to-[#6B1037] font-medium text-[#FFFFFF]'
                        : 'rounded-bl-md border border-[#E7BC8A] bg-[#FFFFFF] font-medium text-[#2A0B18]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.bookingPrefilled && (
                      <button
                        type="button"
                        onClick={onScrollToBooking}
                        className="mt-2 inline-flex items-center gap-1 rounded-md border border-[#187250]/35 bg-[#EDF8F3] px-2 py-1 text-[10px] font-bold text-[#187250] hover:bg-[#DCF2E7]"
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {voiceLang === 'hi-IN'
                            ? 'फॉर्म भर दिया गया है — जांच कर सबमिट करें'
                            : 'Form pre-filled — review & submit'}
                        </span>
                      </button>
                    )}
                    {msg.role === 'assistant' && voice.ttsSupported && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCardTitle(
                            voiceLang === 'hi-IN' ? 'JAL EVENTS AI उत्तर' : 'JAL EVENTS AI Reply'
                          );
                          voice.speak(msg.text);
                        }}
                        className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#871647] hover:underline"
                      >
                        <Volume2 className="h-3 w-3" aria-hidden="true" />
                        <span>{voiceLang === 'hi-IN' ? 'सुनें' : 'Play'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {isLoadingAi && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-[#E7BC8A] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-semibold text-[#6B1037]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>
                      {voiceLang === 'hi-IN' ? 'जवाब तैयार हो रहा है...' : 'Preparing reply...'}
                    </span>
                  </div>
                </div>
              )}

              {voice.isListening && (
                <div className="flex justify-end">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-br-md border border-[#187250]/40 bg-[#EDF8F3] px-3.5 py-2 text-xs font-semibold text-[#187250]">
                    <Mic className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                    <span>
                      {voice.interimTranscript ||
                        (voiceLang === 'hi-IN' ? 'बोलिए, मैं सुन रही हूँ...' : 'Speak now...')}
                    </span>
                  </div>
                </div>
              )}

              {messages.length <= 2 && !isLoadingAi && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {quickPrompts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="rounded-xl border border-[#DFAC67] bg-[#FFF5ED] px-2.5 py-1.5 text-left text-[11px] font-medium text-[#5B2E40] transition hover:border-[#871647] hover:text-[#871647]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Error Banner (STT / API) */}
            {(apiError || voice.sttError) && (
              <div
                role="alert"
                className="mx-4 mb-2 flex items-start gap-2 rounded-xl border border-[#B94A3E]/40 bg-[#FDF0EE] px-3 py-2 text-[11px] font-semibold text-[#8B2E24]"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{apiError || voice.sttError}</span>
              </div>
            )}

            {/* Input Footer: Microphone Voice Input + Text Chat Fallback */}
            <form
              onSubmit={handleFormSubmit}
              className="border-t border-[#DFAC67] bg-[#FFFFFF]/95 p-3"
            >
              {!voice.sttSupported && (
                <p className="mb-1.5 text-[10px] font-medium text-[#7A4A5D]">
                  {voiceLang === 'hi-IN'
                    ? 'इस ब्राउज़र में माइक उपलब्ध नहीं है — कृपया टेक्स्ट में पूछें।'
                    : 'Voice input unavailable in this browser — type your question below.'}
                </p>
              )}
              <div className="flex items-center gap-2">
                {voice.sttSupported && (
                  <button
                    type="button"
                    onClick={voice.isListening ? voice.stopListening : voice.startListening}
                    aria-label={
                      voice.isListening
                        ? voiceLang === 'hi-IN'
                          ? 'माइक्रोफ़ोन बंद करें'
                          : 'Stop listening'
                        : voiceLang === 'hi-IN'
                          ? 'हिंदी में बोलकर पूछें'
                          : 'Ask by voice'
                    }
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                      voice.isListening
                        ? 'border-[#187250] bg-[#187250] text-white shadow-md shadow-[#187250]/30'
                        : 'border-[#DFAC67] bg-[#FFF4EC] text-[#871647] hover:border-[#871647] hover:bg-[#FDE2EB]'
                    }`}
                  >
                    {voice.isListening ? (
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                )}

                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    voiceLang === 'hi-IN'
                      ? 'हिंदी में पूछें... जैसे स्टेज की कीमत?'
                      : 'Ask about stage, mandap, prices, booking...'
                  }
                  disabled={isLoadingAi}
                  className="h-10 min-w-0 flex-1 rounded-xl border border-[#DFAC67] bg-[#FFFBF7] px-3 text-xs font-semibold text-[#2A0B18] placeholder:font-normal placeholder:text-[#966879] focus:border-[#871647] focus:outline-none disabled:opacity-60"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim() || isLoadingAi}
                  aria-label={voiceLang === 'hi-IN' ? 'संदेश भेजें' : 'Send message'}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#871647] to-[#6B1037] text-white shadow-sm transition hover:brightness-110 disabled:opacity-45"
                >
                  {isLoadingAi ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              <p className="mt-1.5 text-center text-[10px] font-medium text-[#7A4A5D]">
                {voiceLang === 'hi-IN'
                  ? 'अंतिम बुकिंग आपकी अनुमति के बिना सबमिट नहीं होती।'
                  : 'Booking is never submitted without your permission.'}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
