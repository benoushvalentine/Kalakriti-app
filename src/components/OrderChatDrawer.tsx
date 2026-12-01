import { appFetch } from "../lib/api";
import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Send,
  Languages,
  Volume2,
  Loader2,
  MapPin,
  CheckCheck,
  AlertCircle,
} from "lucide-react";
import {
  ART_FORMS,
  ArtisanOrder,
  ChatMessage,
  RegionalLanguage,
  SUPPORTED_LANGUAGES,
} from "../data/crafts";
import { GarmentPreviewCanvas } from "./GarmentPreviewCanvas";

interface OrderChatDrawerProps {
  order: ArtisanOrder | null;
  viewerRole: "customer" | "artisan";
  messages: ChatMessage[];
  wsConnected: boolean;
  browserStorage?: boolean;
  onClose: () => void;
  onMessageSentLocal: (orderId: string, msg: ChatMessage) => void;
  onTranslationCached: (
    orderId: string,
    messageId: string,
    language: RegionalLanguage,
    translatedText: string
  ) => void;
}

export const OrderChatDrawer: React.FC<OrderChatDrawerProps> = ({
  order,
  viewerRole,
  messages,
  wsConnected,
  browserStorage,
  onClose,
  onMessageSentLocal,
  onTranslationCached,
}) => {
  const craft = order ? ART_FORMS.find((c) => c.id === order.craftId) ?? ART_FORMS[0] : null;

  const defaultLang: RegionalLanguage = order
    ? viewerRole === "customer"
      ? order.customerLanguage || "English"
      : order.artisanLanguage || craft?.primaryLanguage || "Hindi"
    : "English";

  const [myLanguage, setMyLanguage] = useState<RegionalLanguage>(defaultLang);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [translatingIds, setTranslatingIds] = useState<Record<string, boolean>>({});
  const [playingMsgId, setPlayingMsgId] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const attemptedTranslations = useRef(new Set<string>());
  const [showOriginals, setShowOriginals] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (order) {
      setMyLanguage(
        viewerRole === "customer"
          ? order.customerLanguage || "English"
          : order.artisanLanguage || craft?.primaryLanguage || "Hindi"
      );
      setErrorBanner(null);
    }
  }, [order?.id, viewerRole, craft?.primaryLanguage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, order?.id]);

  // Whenever user switches language or new messages arrive without that translation, auto-translate via Gemini
  useEffect(() => {
    if (!order) return;
    const missing = messages.filter(
      (m) =>
        m.originalLanguage !== myLanguage &&
        !m.translations[myLanguage] &&
        !translatingIds[m.id] && !attemptedTranslations.current.has(`${m.id}:${myLanguage}`)
    );
    if (missing.length === 0) return;

    missing.forEach(async (msg) => {
      attemptedTranslations.current.add(`${msg.id}:${myLanguage}`);
      setTranslatingIds((prev) => ({ ...prev, [msg.id]: true }));
      try {
        const res = await appFetch("/api/gemini/translate", {
          method: "POST",
        signal: AbortSignal.timeout(20000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            messageId: msg.id,
            text: msg.originalText,
            sourceLanguage: msg.originalLanguage,
            targetLanguage: myLanguage,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.translatedText) {
            onTranslationCached(order.id, msg.id, myLanguage, data.translatedText);
          }
        }
      } catch {
        // Silent retry on next toggle; original text remains visible
      } finally {
        setTranslatingIds((prev) => {
          const next = { ...prev };
          delete next[msg.id];
          return next;
        });
      }
    });
  }, [messages, myLanguage, order?.id]);

  useEffect(() => {
    if (!order) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [order, onClose]);

  if (!order || !craft) return null;

  const counterpartName =
    viewerRole === "customer"
      ? `${order.artisanName} (${order.artisanVillage})`
      : `${order.customerName} (${order.customerCity})`;

  const counterpartLang: RegionalLanguage =
    viewerRole === "customer"
      ? order.artisanLanguage || craft.primaryLanguage
      : order.customerLanguage || "English";

  const quickPrompts =
    viewerRole === "customer"
      ? [
          "Can we keep the motif border slightly wider?",
          "Please share an update when handcrafting begins.",
          "Thank you! Looking forward to this heirloom piece.",
        ]
      : [
          "Raw fabric is dyed and ready on the loom.",
          "Handcrafting is halfway complete and looking sharp.",
          "Your garment is ready for final finishing and dispatch.",
        ];

  const handleSend = async (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content || sending) return;

    setSending(true);
    setErrorBanner(null);

    try {
      const targetLanguages = Array.from(
        new Set<RegionalLanguage>([
          "English",
          "Hindi",
          "Tamil",
          myLanguage,
          counterpartLang,
          craft.primaryLanguage,
        ])
      );

      const res = await appFetch(`/api/chat/${encodeURIComponent(order.id)}/messages`, {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderRole: viewerRole,
          senderName:
            viewerRole === "customer"
              ? `${order.customerName} (${order.customerCity})`
              : `${order.artisanName} (${order.artisanVillage})`,
          text: content,
          sourceLanguage: textToSend ? "English" : myLanguage,
          targetLanguages,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send message.");
      }

      if (data.message) {
        onMessageSentLocal(order.id, data.message);
      }
      if (data.translationWarning) {
        setErrorBanner(`Message delivered: ${data.translationWarning}`);
      }
      if (!textToSend) {
        setDraft("");
      }
    } catch (err: unknown) {
      setErrorBanner(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  const handleListen = async (msg: ChatMessage, textToSpeak: string) => {
    if (playingMsgId === msg.id) {
      audioRef.current?.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setPlayingMsgId(null);
      return;
    }

    setPlayingMsgId(msg.id);
    try {
      const res = await appFetch("/api/gemini/voice-instruction", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: myLanguage,
          transcript: textToSpeak,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.audioBase64) {
          const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
          audioRef.current = audio;
          audio.onended = () => setPlayingMsgId(null);
          audio.onerror = () => setPlayingMsgId(null);
          await audio.play();
          return;
        }
      }
      // Browser SpeechSynthesis fallback
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(textToSpeak);
        utter.lang =
          myLanguage === "Tamil"
            ? "ta-IN"
            : myLanguage === "Hindi" || myLanguage === "Marathi" || myLanguage === "Maithili"
              ? "hi-IN"
              : myLanguage === "Gujarati"
                ? "gu-IN"
                : myLanguage === "Bengali"
                  ? "bn-IN"
                  : myLanguage === "Telugu"
                    ? "te-IN"
                    : myLanguage === "Kannada"
                      ? "kn-IN"
                      : myLanguage === "Malayalam"
                        ? "ml-IN"
                        : myLanguage === "Punjabi"
                          ? "pa-IN"
                          : "en-IN";
        utter.onend = () => setPlayingMsgId(null);
        utter.onerror = () => setPlayingMsgId(null);
        window.speechSynthesis.speak(utter);
      } else {
        setPlayingMsgId(null);
      }
    } catch {
      setPlayingMsgId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2937]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#FAF7F2] border-l border-[#DFD4C3] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Chat Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E5DCD0] flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <GarmentPreviewCanvas
              garmentType={order.garmentType}
              fabricHex={order.fabricColorHex}
              craftId={order.craftId}
              placement={order.placement}
              compact
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#6B5E51]">
                <span className="font-mono font-semibold text-[#8B2635] break-all">{order.id}</span>
                <span>·</span>
                <span>{browserStorage ? "Tab sync · this device" : wsConnected ? "Live Sync" : "Reconnecting"}</span>
              </div>
              <h2
                id="chat-drawer-title"
                className="font-display text-lg font-bold text-[#1F2937] truncate"
              >
                {viewerRole === "customer" ? "Chat with Artisan" : "Chat with Customer"}
              </h2>
              <p className="text-xs text-[#525866] truncate flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#8B2635] shrink-0" />
                <span className="truncate">{counterpartName}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="p-2 rounded-lg text-[#525866] hover:bg-[#FAF7F2] hover:text-[#1F2937] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multilingual AI Translation Control Bar */}
        <div className="px-5 py-3 bg-[#F3EDE2] border-b border-[#E5DCD0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#1F2937]">
            <Languages className="w-4 h-4 text-[#8B2635] shrink-0" />
            <label htmlFor="chat-lang-select" className="font-semibold whitespace-nowrap">
              My Language:
            </label>
            <select
              id="chat-lang-select"
              value={myLanguage}
              onChange={(e) => setMyLanguage(e.target.value as RegionalLanguage)}
              className="px-2.5 py-1.5 rounded-md bg-white border border-[#D8CCBA] text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635] cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label} ({lang.nativeLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[#525866]">
            <span>
              Translate ↔ <strong className="text-[#1F2937]">{counterpartLang}</strong>
            </span>
            <button
              type="button"
              onClick={() => setShowOriginals((v) => !v)}
              className="text-[#8B2635] font-medium hover:underline cursor-pointer"
            >
              {showOriginals ? "Hide originals" : "Show originals"}
            </button>
          </div>
        </div>

        {errorBanner && (
          <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
            <span>{errorBanner}</span>
          </div>
        )}

        {/* Messages Thread */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-10 space-y-2">
              <Languages className="w-8 h-8 text-[#8B2635]/50" />
              <p className="font-display text-lg font-semibold text-[#1F2937]">
                Start a Direct Translated Conversation
              </p>
              <p className="text-xs text-[#525866] max-w-sm leading-relaxed">
                Send a prepared phrase to demonstrate English, Hindi and Tamil translations, or type your own message. Unsupported translations keep the original text.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMine = msg.senderRole === viewerRole;
              const isTranslating = Boolean(translatingIds[msg.id]);
              const displayedText =
                msg.translations[myLanguage] ||
                (msg.originalLanguage === myLanguage ? msg.originalText : msg.originalText);
              const wasTranslated =
                msg.originalLanguage !== myLanguage && Boolean(msg.translations[myLanguage]);

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-2 text-[11px] text-[#6B5E51] mb-1 px-1">
                    <span className="font-medium text-[#1F2937]">{msg.senderName}</span>
                    <span>·</span>
                    <span className="tabular-nums">{msg.createdAt}</span>
                  </div>

                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed border ${
                      isMine
                        ? "bg-[#8B2635] text-white border-[#8B2635]"
                        : "bg-white text-[#1F2937] border-[#E5DCD0]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{displayedText}</p>
                    {!wasTranslated && msg.originalLanguage !== myLanguage && !isTranslating && <p className="text-[11px] mt-2 opacity-75">Original ({msg.originalLanguage}) · translation unavailable</p>}

                    {isTranslating && (
                      <p
                        className={`mt-1.5 text-[11px] flex items-center gap-1.5 ${
                          isMine ? "text-white/80" : "text-[#8B2635]"
                        }`}
                      >
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Translating to {myLanguage}...</span>
                      </p>
                    )}

                    {showOriginals && wasTranslated && (
                      <div
                        className={`mt-2 pt-2 border-t text-xs ${
                          isMine
                            ? "border-white/20 text-white/80"
                            : "border-[#F0E9DE] text-[#6B5E51]"
                        }`}
                      >
                        <span className="block text-[10px] font-medium opacity-80">
                          Translated ({msg.originalLanguage} → {myLanguage}) · Original:
                        </span>
                        <span className="italic">{msg.originalText}</span>
                      </div>
                    )}

                    <div
                      className={`mt-2 flex items-center justify-between gap-3 text-[11px] ${
                        isMine ? "text-white/80" : "text-[#6B5E51]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleListen(msg, displayedText)}
                        className={`inline-flex items-center gap-1 font-medium cursor-pointer hover:underline ${
                          isMine ? "text-[#F5DC8B]" : "text-[#8B2635]"
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {playingMsgId === msg.id ? "Stop Audio" : `Listen (${myLanguage})`}
                        </span>
                      </button>

                      {isMine && (
                        <span className="inline-flex items-center gap-1">
                          <CheckCheck className="w-3.5 h-3.5" />
                          <span>Synced</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts + Composer */}
        <div className="p-4 bg-white border-t border-[#E5DCD0] space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={sending}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-md bg-[#FAF7F2] hover:bg-[#F3EDE2] border border-[#E5DCD0] text-[11px] text-[#374151] transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Write in ${myLanguage} (prepared phrases translate to ${counterpartLang})...`}
              disabled={sending}
              className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm text-[#1F2937] placeholder:text-[#78716C] focus:outline-none focus:border-[#8B2635] focus:ring-2 focus:ring-[#8B2635]/15"
            />
            <button
              type="submit"
              disabled={sending || !draft.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              {sending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
