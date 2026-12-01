import { appFetch } from "../lib/api";
import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  MicOff,
  Languages,
  Volume2,
  Square,
  ArrowLeftRight,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import {
  RegionalLanguage,
  SUPPORTED_LANGUAGES,
  VOICE_PRESET_PHRASES,
} from "../data/crafts";

interface VoiceTranslateModalProps {
  open: boolean;
  onClose: () => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

export const VoiceTranslateModal: React.FC<VoiceTranslateModalProps> = ({
  open,
  onClose,
}) => {
  const [sourceLang, setSourceLang] = useState<RegionalLanguage>("English");
  const [targetLang, setTargetLang] = useState<RegionalLanguage>("Tamil");
  const [selectedPreset, setSelectedPreset] = useState<string>(
    VOICE_PRESET_PHRASES[0].text
  );
  const [inputText, setInputText] = useState<string>(VOICE_PRESET_PHRASES[0].text);
  const [translatedText, setTranslatedText] = useState<string>("");
  const [translating, setTranslating] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [loadingSpeech, setLoadingSpeech] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      recognitionRef.current?.stop();
      audioRef.current?.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [open, onClose]);

  const runTranslation = async (
    textToTranslate: string,
    src: RegionalLanguage,
    tgt: RegionalLanguage
  ) => {
    const clean = textToTranslate.trim();
    if (!clean) return;
    setTranslatedText("");
    setTranslating(true);
    setStatusError(null);
    try {
      const res = await appFetch("/api/gemini/translate", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: clean,
          sourceLanguage: src,
          targetLanguage: tgt,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Translation failed.");
      }
      setTranslatedText(data.translatedText || clean);
    } catch (err: unknown) {
      setStatusError(
        err instanceof Error ? err.message : "Could not translate right now."
      );
    } finally {
      setTranslating(false);
    }
  };

  useEffect(() => {
    if (open && inputText && !translatedText) {
      runTranslation(inputText, sourceLang, targetLang);
    }
  }, [open]);

  if (!open) return null;

  const handleSwapLanguages = () => {
    const prevSrc = sourceLang;
    const prevTgt = targetLang;
    setSourceLang(prevTgt);
    setTargetLang(prevSrc);
    if (translatedText) {
      setInputText(translatedText);
      runTranslation(translatedText, prevTgt, prevSrc);
    }
  };

  const handleToggleMic = () => {
    setStatusError(null);
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      setStatusError(
        "Live microphone speech capture is not supported in this browser. Pick any quick phrase from the dropdown below and press Translate & Speak."
      );
      return;
    }

    const langObj =
      SUPPORTED_LANGUAGES.find((l) => l.code === sourceLang) ??
      SUPPORTED_LANGUAGES[0];

    const recognition = new RecognitionCtor();
    recognition.lang = langObj.speechLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript;
      if (spoken) {
        setInputText(spoken);
        runTranslation(spoken, sourceLang, targetLang);
      }
      setListening(false);
    };

    recognition.onerror = (event) => {
      setListening(false);
      setStatusError(
        event.error === "not-allowed"
          ? "Microphone permission was blocked. You can still select any phrase from the dropdown below for instant AI voice translation."
          : "Could not hear speech clearly. Try speaking again or choose a phrase from the dropdown."
      );
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const handleSpeakTranslated = async () => {
    const textToSpeak = (translatedText || inputText).trim();
    if (!textToSpeak) return;

    if (speaking) {
      audioRef.current?.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    setLoadingSpeech(true);
    setStatusError(null);

    try {
      const res = await appFetch("/api/gemini/voice-instruction", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: targetLang,
          transcript: textToSpeak,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.audioBase64) {
          const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
          audioRef.current = audio;
          setSpeaking(true);
          setLoadingSpeech(false);
          audio.onended = () => setSpeaking(false);
          audio.onerror = () => setSpeaking(false);
          await audio.play();
          return;
        }
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const langObj =
          SUPPORTED_LANGUAGES.find((l) => l.code === targetLang) ??
          SUPPORTED_LANGUAGES[0];
        const utter = new SpeechSynthesisUtterance(textToSpeak);
        utter.lang = langObj.speechLocale;
        setSpeaking(true);
        setLoadingSpeech(false);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
      } else {
        setLoadingSpeech(false);
      }
    } catch {
      setLoadingSpeech(false);
      setSpeaking(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2937]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-translate-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] rounded-xl border border-[#DFD4C3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#8B2635] text-white flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#F5DC8B] flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" />
              <span>Regional Voice &amp; Translation</span>
            </p>
            <h2
              id="voice-translate-title"
              className="font-display text-2xl font-bold"
            >
              Voice & Translation
            </h2>
            <p className="text-xs text-white/85">
              In demo mode, pick a prepared phrase and English, Hindi or Tamil. Voice playback uses voices available on your device.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close voice and translation mode"
            className="p-2 rounded-lg text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Language Pair Dropdown Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-end">
            <div className="sm:col-span-5">
              <label
                htmlFor="vt-source-lang"
                className="block text-xs font-semibold text-[#374151] mb-1.5"
              >
                Speak / Input Language
              </label>
              <select
                id="vt-source-lang"
                value={sourceLang}
                onChange={(e) => {
                  const next = e.target.value as RegionalLanguage;
                  setSourceLang(next);
                  runTranslation(inputText, next, targetLang);
                }}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label} ({lang.nativeLabel})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={handleSwapLanguages}
                aria-label="Swap source and target languages"
                className="p-2.5 rounded-lg bg-[#EDE5D8] hover:bg-[#DFD4C3] text-[#8B2635] transition-colors cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="vt-target-lang"
                className="block text-xs font-semibold text-[#374151] mb-1.5"
              >
                Translate &amp; Speak Into
              </label>
              <select
                id="vt-target-lang"
                value={targetLang}
                onChange={(e) => {
                  const next = e.target.value as RegionalLanguage;
                  setTargetLang(next);
                  runTranslation(inputText, sourceLang, next);
                }}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label} ({lang.nativeLabel})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Voice Mode Microphone Control + Quick No-Typing Phrase Dropdown */}
          <div className="bg-white rounded-xl border border-[#E5DCD0] p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={handleToggleMic}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                  listening
                    ? "bg-[#1F2937] text-[#F5DC8B] ring-2 ring-[#D4AF37]"
                    : "bg-[#8B2635] hover:bg-[#6D1C28] text-white"
                }`}
              >
                {listening ? (
                  <>
                    <MicOff className="w-4 h-4" />
                    <span>Listening in {sourceLang}... Tap to Stop</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    <span>Start Voice Mode ({sourceLang})</span>
                  </>
                )}
              </button>

              <div className="flex-1">
                <label
                  htmlFor="vt-phrase-dropdown"
                  className="block text-[11px] font-semibold text-[#6B5E51] mb-1"
                >
                  Or Pick a Ready Phrase (No Typing Needed)
                </label>
                <select
                  id="vt-phrase-dropdown"
                  value={selectedPreset}
                  onChange={(e) => {
                    const phrase = e.target.value;
                    setSelectedPreset(phrase);
                    setInputText(phrase);
                    runTranslation(phrase, sourceLang, targetLang);
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-xs text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                >
                  {VOICE_PRESET_PHRASES.map((item) => (
                    <option key={item.text} value={item.text}>
                      [{item.role === "customer" ? "Customer" : "Artisan"}] {item.text}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="vt-input-text"
                className="block text-xs font-semibold text-[#374151] mb-1"
              >
                Spoken / Selected Message
              </label>
              <textarea
                id="vt-input-text"
                rows={2}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  disabled={translating || !inputText.trim()}
                  onClick={() => runTranslation(inputText, sourceLang, targetLang)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F2937] hover:bg-[#111827] disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {translating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
                      <span>Translating...</span>
                    </>
                  ) : (
                    <>
                      <Languages className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Translate to {targetLang}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {statusError && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{statusError}</span>
            </div>
          )}

          {/* Translated Output + Audio Playback */}
          <div className="bg-white rounded-xl border border-[#D4AF37]/80 p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#8B2635]">
                Translation Output ({targetLang})
              </span>
              <button
                type="button"
                onClick={handleSpeakTranslated}
                disabled={loadingSpeech || (!translatedText && !inputText)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {loadingSpeech ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Preparing Audio...</span>
                  </>
                ) : speaking ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Voice</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Speak in {targetLang}</span>
                  </>
                )}
              </button>
            </div>

            <div className="min-h-[72px] p-4 rounded-lg bg-[#FAF7F2] border border-[#E5DCD0] text-base font-medium text-[#1F2937] leading-relaxed">
              {translating ? (
                <span className="text-sm text-[#6B5E51] inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#8B2635]" />
                  <span>Translating naturally into {targetLang}...</span>
                </span>
              ) : (
                translatedText || "Select a phrase or tap Start Voice Mode to translate."
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
