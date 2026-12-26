import { useCallback, useEffect, useRef, useState } from 'react';

export type AssistantVoiceLang = 'hi-IN' | 'en-IN';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

const FEMALE_HINTS = [
  'female',
  'woman',
  'swara',
  'heera',
  'kalpana',
  'lekha',
  'neerja',
  'ananya',
  'priya',
  'kavya',
  'kajal',
  'aditi',
  'raveena',
  'shruti',
  'meera',
  'divya',
  'google हिन्दी',
  'google hindi',
  'microsoft swara',
  'microsoft kalpana',
  'microsoft heera',
  'microsoft neerja',
];

const MALE_HINTS = [
  'male',
  'madhur',
  'prabhat',
  'ravi',
  'rishi',
  'hemant',
  'mohit',
  'arjun',
  'microsoft madhur',
  'microsoft prabhat',
  'microsoft ravi',
  'microsoft hemant',
];

function scoreVoice(voice: SpeechSynthesisVoice, targetLang: AssistantVoiceLang): number {
  const name = voice.name.toLowerCase();
  const vLang = (voice.lang || '').toLowerCase();
  const isHindiExact = vLang === 'hi-in';
  const isHindiAny = vLang.startsWith('hi');
  const isIndianEnglish = vLang === 'en-in';
  const isEnglishAny = vLang.startsWith('en');

  const looksFemale = FEMALE_HINTS.some((hint) => name.includes(hint));
  const looksMale = MALE_HINTS.some((hint) => name.includes(hint));
  const isNatural = name.includes('natural') || name.includes('online') || name.includes('google');

  let score = 0;

  if (targetLang === 'hi-IN') {
    if (isHindiExact) score += 100;
    else if (isHindiAny) score += 80;
    else if (isIndianEnglish) score += 35;
    else if (isEnglishAny) score += 10;
    else return -1;
  } else {
    if (isIndianEnglish) score += 100;
    else if (isEnglishAny) score += 70;
    else if (isHindiExact) score += 30;
    else return -1;
  }

  if (looksFemale) score += 45;
  if (looksMale) score -= 35;
  if (isNatural) score += 12;

  return score;
}

function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: AssistantVoiceLang
): { voice: SpeechSynthesisVoice | null; hasHindi: boolean } {
  if (!voices.length) return { voice: null, hasHindi: false };
  const hasHindi = voices.some((v) => (v.lang || '').toLowerCase().startsWith('hi'));

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestScore = -1;

  for (const voice of voices) {
    const score = scoreVoice(voice, targetLang);
    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return { voice: bestVoice, hasHindi };
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/[*_`#~]+/g, '')
    .replace(/\s+/g, ' ')
    .replace(/₹\s*(\d+),(\d+)/g, '$1$2 रुपये ')
    .trim();
}

function chunkTextForSpeech(text: string, maxLen = 220): string[] {
  const sentences = text
    .split(/(?<=[।.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length === 0) return text ? [text] : [];

  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (!current) {
      current = sentence;
    } else if (current.length + 1 + sentence.length <= maxLen) {
      current = `${current} ${sentence}`;
    } else {
      chunks.push(current);
      current = sentence;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export interface UseVoiceAssistantOptions {
  voiceLang: AssistantVoiceLang;
  onFinalTranscript?: (text: string) => void;
}

export function useVoiceAssistant({ voiceLang, onFinalTranscript }: UseVoiceAssistantOptions) {
  const [ttsSupported, setTtsSupported] = useState(false);
  const [sttSupported, setSttSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [sttError, setSttError] = useState('');
  const [lastSpokenText, setLastSpokenText] = useState('');
  const [currentSpokenDisplay, setCurrentSpokenDisplay] = useState('');

  const sessionIdRef = useRef(0);
  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef(0);
  const isMutedRef = useRef(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const onFinalTranscriptRef = useRef(onFinalTranscript);

  useEffect(() => {
    onFinalTranscriptRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const hasTts = typeof window !== 'undefined' && 'speechSynthesis' in window;
    setTtsSupported(hasTts);
    setSttSupported(Boolean(getSpeechRecognitionCtor()));

    if (!hasTts) return;

    const loadVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        if (list.length > 0) setVoices(list);
      } catch {
        // Ignore voice lookup failures
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cleanup failures
      }
    };
  }, []);

  const { voice: selectedVoice, hasHindi: hasHindiVoice } = selectBestVoice(voices, voiceLang);

  const selectedVoiceLabel = selectedVoice
    ? `${selectedVoice.name} (${selectedVoice.lang})`
    : voiceLang === 'hi-IN'
      ? 'Default Hindi (hi-IN)'
      : 'Default Indian English (en-IN)';

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        rec.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimTranscript('');
  }, []);

  const stopSpeaking = useCallback(() => {
    sessionIdRef.current += 1;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  const speakChunk = useCallback(
    (sessionId: number) => {
      if (sessionId !== sessionIdRef.current) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

      const idx = chunkIndexRef.current;
      const chunks = chunksRef.current;
      if (idx >= chunks.length) {
        setIsSpeaking(false);
        setIsPaused(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = voiceLang;
      utterance.rate = 1.0;
      utterance.pitch = 1.05;
      utterance.volume = isMutedRef.current ? 0 : 1.0;

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.onstart = () => {
        if (sessionId !== sessionIdRef.current) return;
        setIsSpeaking(true);
        setIsPaused(false);
      };

      utterance.onend = () => {
        if (sessionId !== sessionIdRef.current) return;
        chunkIndexRef.current += 1;
        speakChunk(sessionId);
      };

      utterance.onerror = (event) => {
        if (sessionId !== sessionIdRef.current) return;
        // 'interrupted' and 'canceled' happen normally on stop/replace
        if (event.error === 'interrupted' || event.error === 'canceled') {
          return;
        }
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [selectedVoice, voiceLang]
  );

  const speak = useCallback(
    (text: string) => {
      const displayClean = text.replace(/[*_`#~]+/g, '').trim();
      if (!displayClean) return;

      // Always stop microphone before speaking so assistant doesn't hear itself
      stopListening();

      setLastSpokenText(displayClean);
      setCurrentSpokenDisplay(displayClean);

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }

      // Cancel any ongoing speech immediately
      sessionIdRef.current += 1;
      const currentSession = sessionIdRef.current;
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }

      const speechSafe =
        voiceLang === 'hi-IN'
          ? cleanSpeechText(displayClean)
          : displayClean.replace(/[*_`#~]+/g, '').replace(/\s+/g, ' ').trim();

      const chunks = chunkTextForSpeech(speechSafe);
      chunksRef.current = chunks;
      chunkIndexRef.current = 0;

      if (chunks.length === 0) return;

      setIsSpeaking(true);
      setIsPaused(false);

      // Small delay prevents Chromium from dropping immediately queued speech after cancel()
      window.setTimeout(() => {
        speakChunk(currentSession);
      }, 45);
    },
    [speakChunk, stopListening, voiceLang]
  );

  const pauseSpeaking = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isSpeaking || isPaused) return;
    try {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } catch {
      // Ignore pause errors
    }
  }, [isPaused, isSpeaking]);

  const resumeSpeaking = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isPaused) return;
    try {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } catch {
      // Ignore resume errors
    }
  }, [isPaused]);

  const replayLast = useCallback(() => {
    if (!lastSpokenText) return;
    speak(lastSpokenText);
  }, [lastSpokenText, speak]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      // If muted while speaking, pause/cancel current audible utterance cleanly
      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          try {
            window.speechSynthesis.pause();
            setIsPaused(true);
          } catch {
            // Ignore pause failure
          }
        }
      } else if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.paused) {
          try {
            window.speechSynthesis.resume();
            setIsPaused(false);
          } catch {
            // Ignore resume failure
          }
        }
      }
      return next;
    });
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSttError(
        voiceLang === 'hi-IN'
          ? 'आपके ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया नीचे टेक्स्ट में लिखें।'
          : 'Voice input is not supported in this browser. Please type your question below.'
      );
      return;
    }

    // Stop speaking before opening the microphone
    stopSpeaking();
    stopListening();
    setSttError('');
    setInterimTranscript('');

    try {
      const recognition = new Ctor();
      recognition.lang = voiceLang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      let finalCaptured = '';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0]?.transcript || '';
          if (res.isFinal) {
            finalCaptured += `${text} `;
          } else {
            interim += text;
          }
        }
        setInterimTranscript(interim.trim() || finalCaptured.trim());
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setSttError(
            voiceLang === 'hi-IN'
              ? 'माइक्रोफ़ोन की अनुमति बंद है। कृपया ब्राउज़र में माइक्रोफ़ोन अनुमति दें या टेक्स्ट चैट का उपयोग करें।'
              : 'Microphone permission was denied. Please allow mic access or use text chat.'
          );
        } else if (event.error === 'no-speech') {
          setSttError(
            voiceLang === 'hi-IN'
              ? 'आवाज़ सुनाई नहीं दी। कृपया माइक्रोफ़ोन बटन दबाकर फिर बोलें।'
              : 'No speech detected. Please tap the mic and try again.'
          );
        } else if (event.error !== 'aborted') {
          setSttError(
            voiceLang === 'hi-IN'
              ? 'वॉइस पहचानने में समस्या आई। कृपया पुनः प्रयास करें या टाइप करें।'
              : 'Could not recognize speech. Please try again or type your message.'
          );
        }
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        setIsListening(false);
        const submitted = finalCaptured.trim();
        setInterimTranscript('');
        if (submitted && onFinalTranscriptRef.current) {
          onFinalTranscriptRef.current(submitted);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setSttError(
        voiceLang === 'hi-IN'
          ? 'माइक्रोफ़ोन शुरू नहीं हो सका। कृपया टेक्स्ट चैट का उपयोग करें।'
          : 'Could not start the microphone. Please use text chat.'
      );
    }
  }, [stopListening, stopSpeaking, voiceLang]);

  // Stop speech when tab is hidden or page unloads
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopListening();
        pauseSpeaking();
      }
    };
    const handleBeforeUnload = () => {
      stopListening();
      stopSpeaking();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      stopListening();
    };
  }, [pauseSpeaking, stopListening, stopSpeaking]);

  return {
    ttsSupported,
    sttSupported,
    hasHindiVoice,
    selectedVoiceLabel,
    isSpeaking,
    isPaused,
    isMuted,
    isListening,
    interimTranscript,
    sttError,
    lastSpokenText,
    currentSpokenDisplay,
    setCurrentSpokenDisplay,
    setSttError,
    speak,
    stopSpeaking,
    pauseSpeaking,
    resumeSpeaking,
    replayLast,
    toggleMute,
    startListening,
    stopListening,
  };
}
