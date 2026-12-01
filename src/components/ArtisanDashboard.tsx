import { appFetch } from "../lib/api";
import React, { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Volume2,
  Square,
  Check,
  X,
  MessageSquare,
  Package,
  Scissors,
  Truck,
  Bell,
  Loader2,
  IndianRupee,
  Languages,
} from "lucide-react";
import {
  ART_FORMS,
  ArtisanOrder,
  ChatMessage,
  OrderProgressStep,
  VoiceLanguage,
  buildRegionalVoiceScript,
} from "../data/crafts";
import { GarmentPreviewCanvas } from "./GarmentPreviewCanvas";

interface ArtisanDashboardProps {
  orders: ArtisanOrder[];
  messagesByOrder: Record<string, ChatMessage[]>;
  onAcceptOrder: (orderId: string) => void;
  onDeclineOrder: (orderId: string) => void;
  onUpdateProgress: (orderId: string, step: OrderProgressStep) => void;
  onOpenChat: (order: ArtisanOrder) => void;
  onOpenVoiceMode: () => void;
}

const PROGRESS_STEPS: { step: OrderProgressStep; label: string; icon: React.ReactNode }[] = [
  { step: 0, label: "Raw Fabric Ready", icon: <Package className="w-4 h-4" /> },
  { step: 1, label: "Handcrafting in Progress", icon: <Scissors className="w-4 h-4" /> },
  { step: 2, label: "Ready to Ship", icon: <Truck className="w-4 h-4" /> },
];

export const ArtisanDashboard: React.FC<ArtisanDashboardProps> = ({
  orders,
  messagesByOrder,
  onAcceptOrder,
  onDeclineOrder,
  onUpdateProgress,
  onOpenChat,
  onOpenVoiceMode,
}) => {
  const [selectedLangByOrder, setSelectedLangByOrder] = useState<Record<string, VoiceLanguage>>({});
  const [playingOrderId, setPlayingOrderId] = useState<string | null>(null);
  const [loadingAudioOrderId, setLoadingAudioOrderId] = useState<string | null>(null);
  const [activeTranscriptByOrder, setActiveTranscriptByOrder] = useState<
    Record<string, { nativeScript: string; englishMeaning: string; lang: VoiceLanguage; engine: string }>
  >({});

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const incomingOrders = orders.filter((o) => o.status === "incoming");
  const activeOrders = orders.filter((o) => o.status === "active");
  const securedEarnings = activeOrders.reduce((sum, o) => sum + o.artisanWage, 0);

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingOrderId(null);
  };

  const handlePlayVoiceInstruction = async (order: ArtisanOrder) => {
    if (playingOrderId === order.id) {
      stopPlayback();
      return;
    }

    stopPlayback();
    const lang: VoiceLanguage = selectedLangByOrder[order.id] ?? order.defaultLanguage;
    const script = buildRegionalVoiceScript(order, lang);

    setLoadingAudioOrderId(order.id);
    setActiveTranscriptByOrder((prev) => ({
      ...prev,
      [order.id]: { ...script, lang, engine: "Synthesizing..." },
    }));

    try {
      const res = await appFetch("/api/gemini/voice-instruction", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: lang,
          transcript: script.nativeScript,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.audioBase64) {
          const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
          audioRef.current = audio;
          setActiveTranscriptByOrder((prev) => ({
            ...prev,
            [order.id]: { ...script, lang, engine: `Gemini Regional Voice (${lang})` },
          }));
          setPlayingOrderId(order.id);
          setLoadingAudioOrderId(null);
          audio.onended = () => setPlayingOrderId(null);
          audio.onerror = () => setPlayingOrderId(null);
          await audio.play();
          return;
        }
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(script.nativeScript);
        utter.lang = lang === "Tamil" ? "ta-IN" : lang === "Kashmiri" ? "ks-IN" : "hi-IN";
        utter.rate = 0.92;
        setActiveTranscriptByOrder((prev) => ({
          ...prev,
          [order.id]: { ...script, lang, engine: `Regional Voice Assist (${lang})` },
        }));
        setPlayingOrderId(order.id);
        setLoadingAudioOrderId(null);
        utter.onend = () => setPlayingOrderId(null);
        utter.onerror = () => setPlayingOrderId(null);
        window.speechSynthesis.speak(utter);
      } else {
        setLoadingAudioOrderId(null);
      }
    } catch {
      if ("speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(script.nativeScript);
        utter.lang = lang === "Tamil" ? "ta-IN" : lang === "Kashmiri" ? "ks-IN" : "hi-IN";
        setPlayingOrderId(order.id);
        utter.onend = () => setPlayingOrderId(null);
        window.speechSynthesis.speak(utter);
      }
      setLoadingAudioOrderId(null);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-10">
      {/* Artisan Bridge Header */}
      <div className="border-b border-[#E5DCD0] pb-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#8B2635]">
              Artisan Mode · Pan-India Rural Craftsperson Portal
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1 text-balance">
              Live Notification &amp; Order Bridge Dashboard
            </h1>
            <p className="text-sm text-[#525866] mt-2 max-w-2xl">
              Clear visual specs, regional voice briefs (Tamil, Hindi, Kashmiri), direct artisan wage breakdowns, and chat with sample customers. This shared workshop represents all demo artisans.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenVoiceMode}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#FAF7F2] bg-[#1F2937] hover:bg-[#111827] px-4 py-2.5 rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <Languages className="w-4 h-4 text-[#D4AF37]" />
            <span>Open Voice &amp; Translation Mode</span>
          </button>
        </div>

        {/* 4-Column Artisan Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-[#E5DCD0] p-4 sm:p-5">
            <p className="text-xs text-[#6B5E51] flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-[#8B2635]" />
              <span>Incoming Requests</span>
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#8B2635] tabular-nums mt-1">
              {incomingOrders.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#E5DCD0] p-4 sm:p-5">
            <p className="text-xs text-[#6B5E51] flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-[#A6831E]" />
              <span>Active Orders</span>
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1F2937] tabular-nums mt-1">
              {activeOrders.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#E5DCD0] p-4 sm:p-5">
            <p className="text-xs text-[#6B5E51] flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#8B2635]" />
              <span>Secured Direct Wages</span>
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1F2937] tabular-nums mt-1">
              ₹{securedEarnings.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#E5DCD0] p-4 sm:p-5">
            <p className="text-xs text-[#6B5E51]">Middleman Deduction</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#244D3D] tabular-nums mt-1">
              0%
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 1: Live Incoming Order Notifications */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1F2937]">
              Live Incoming Order Notifications
            </h2>
            <p className="text-xs text-[#525866] mt-0.5">
              New custom designs submitted by customers appear here instantly. Listen to regional instructions before accepting.
            </p>
          </div>
        </div>

        {incomingOrders.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#E5DCD0] p-10 text-center space-y-2">
            <Bell className="w-7 h-7 text-[#8B2635]/50 mx-auto" />
            <p className="font-display text-lg font-semibold text-[#1F2937]">
              All incoming requests reviewed
            </p>
            <p className="text-xs text-[#525866]">
              Switch to Customer Mode and submit any custom jewelry, denim, western, or ethnic design in the Studio to trigger a live alert here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {incomingOrders.map((order) => {
              const craft = ART_FORMS.find((c) => c.id === order.craftId) ?? ART_FORMS[0];
              const activeLang: VoiceLanguage =
                selectedLangByOrder[order.id] ?? order.defaultLanguage;
              const isPlaying = playingOrderId === order.id;
              const isLoadingAudio = loadingAudioOrderId === order.id;
              const transcriptInfo = activeTranscriptByOrder[order.id];

              return (
                <article
                  key={order.id}
                  className={`bg-white rounded-xl border p-6 flex flex-col justify-between gap-5 transition-all ${
                    order.isNewSessionOrder
                      ? "border-[#D4AF37] ring-1 ring-[#D4AF37]/40"
                      : "border-[#E5DCD0]"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Metadata Line (Clean unboxed typography) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-[#8B2635]">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>Customer from {order.customerCity}</span>
                      </div>
                      <span className="font-mono text-[#6B5E51] tabular-nums">
                        {order.id} · {order.isNewSessionOrder ? "New Live Order" : order.createdAt}
                      </span>
                    </div>

                    {/* Visual Garment Specs + Direct Payout */}
                    <div className="flex items-start gap-4 min-w-0">
                      <GarmentPreviewCanvas
                        garmentType={order.garmentType}
                        fabricHex={order.fabricColorHex}
                        craftId={order.craftId}
                        placement={order.placement}
                        {...order.preview}
                        compact
                      />
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <h3 className="font-display text-xl font-bold text-[#1F2937]">
                          {craft.name}
                        </h3>
                        <p className="text-sm text-[#374151]">
                          <strong>{order.garmentType}</strong> · {order.fabricColorName} · Motif on{" "}
                          <strong>{order.placement}</strong>
                        </p>
                        <p className="text-xs text-[#525866]">
                          Cluster: {order.artisanName} ({order.artisanVillage}) · Timeline:{" "}
                          <span className="tabular-nums">{order.estimatedDays}</span>
                        </p>
                        {order.customNote && (
                          <p className="text-xs text-[#4B5563] bg-[#FAF7F2] border border-[#ECE4D8] rounded-md px-3 py-2 mt-2">
                            “{order.customNote}”
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Direct Artisan Payout Strip */}
                    <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E5DCD0] flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-xs text-[#6B5E51]">
                          Direct Artisan Payout (0% Middleman Fee)
                        </span>
                        <span className="text-[11px] text-[#525866]">
                          Plus ₹{order.materialCost.toLocaleString("en-IN")} raw material allowance
                        </span>
                      </div>
                      <span className="font-mono text-2xl font-bold text-[#8B2635] tabular-nums">
                        ₹{order.artisanWage.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Regional Voice Instruction Control */}
                    <div className="p-3.5 rounded-lg bg-[#F5EFE4] border border-[#E2D6C3] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1F2937]">
                          Voice Instruction Language
                        </span>
                        <div className="inline-flex items-center gap-1 bg-white p-0.5 rounded-md border border-[#DFD4C3]">
                          {(["Tamil", "Hindi", "Kashmiri"] as VoiceLanguage[]).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() =>
                                setSelectedLangByOrder((prev) => ({
                                  ...prev,
                                  [order.id]: lang,
                                }))
                              }
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                                activeLang === lang
                                  ? "bg-[#8B2635] text-white"
                                  : "text-[#525866] hover:text-[#1F2937]"
                              }`}
                            >
                              {lang}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handlePlayVoiceInstruction(order)}
                        disabled={isLoadingAudio}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1F2937] hover:bg-[#111827] disabled:opacity-70 text-[#FAF7F2] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {isLoadingAudio ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
                            <span>Preparing {activeLang} Voice Brief...</span>
                          </>
                        ) : isPlaying ? (
                          <>
                            <Square className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                            <span>Stop Voice Instruction ({activeLang})</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                            <span>Play Voice Instruction ({activeLang})</span>
                          </>
                        )}
                      </button>

                      {transcriptInfo && (
                        <div className="text-xs bg-white/90 rounded-md p-3 border border-[#E5DCD0] space-y-1">
                          <p className="text-[10px] font-semibold text-[#8B2635]">
                            {transcriptInfo.engine}
                          </p>
                          <p className="text-[#1F2937] font-medium leading-relaxed">
                            {transcriptInfo.nativeScript}
                          </p>
                          <p className="text-[#6B5E51] text-[11px] leading-relaxed">
                            {transcriptInfo.englishMeaning}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Accept / Decline Buttons */}
                  <div className="pt-3 border-t border-[#F0E9DE] grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onAcceptOrder(order.id)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Accept Order</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeclineOrder(order.id)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white hover:bg-[#FAF7F2] border border-[#D8CCBA] text-[#374151] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      <span>Decline</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* SECTION 2: Active Orders with 3-Step Progress Updater & Translated Chat */}
      <section className="space-y-5 pt-4 border-t border-[#E5DCD0]">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1F2937]">
            Active Orders &amp; Workshop Progress
          </h2>
          <p className="text-xs text-[#525866] mt-0.5">
            Update crafting stages in one tap—customers see progress immediately and can chat with you in your own regional language.
          </p>
        </div>

        {activeOrders.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#E5DCD0] p-10 text-center space-y-2">
            <Scissors className="w-7 h-7 text-[#8B2635]/50 mx-auto" />
            <p className="font-display text-lg font-semibold text-[#1F2937]">
              No active orders in progress yet
            </p>
            <p className="text-xs text-[#525866]">
              Click &ldquo;Accept Order&rdquo; on any incoming notification above to start handcrafting and unlock the 3-step tracker.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {activeOrders.map((order) => {
              const craft = ART_FORMS.find((c) => c.id === order.craftId) ?? ART_FORMS[0];
              const msgCount = (messagesByOrder[order.id] ?? []).length;

              return (
                <article
                  key={order.id}
                  className="bg-white rounded-xl border border-[#E5DCD0] p-6 space-y-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                    <div className="flex items-start gap-4 min-w-0">
                      <GarmentPreviewCanvas
                        garmentType={order.garmentType}
                        fabricHex={order.fabricColorHex}
                        craftId={order.craftId}
                        placement={order.placement}
                        {...order.preview}
                        compact
                      />
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-[#8B2635] break-all">
                            {order.id}
                          </span>
                          <span className="text-[#6B5E51]">·</span>
                          <span className="font-medium text-[#1F2937]">
                            Customer from {order.customerCity}
                          </span>
                          <span className="text-[#6B5E51]">·</span>
                          <span className="font-mono font-semibold text-[#244D3D] tabular-nums">
                            Payout: ₹{order.artisanWage.toLocaleString("en-IN")}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#1F2937]">
                          {craft.name} — {order.fabricColorName} {order.garmentType} ({order.placement})
                        </h3>
                        <p className="text-xs text-[#525866]">
                          Artisan Lead: {order.artisanName} ({order.artisanVillage}) · Speaks{" "}
                          {order.artisanLanguage} · Customer speaks {order.customerLanguage}
                        </p>
                      </div>
                    </div>

                    {/* Chat with Customer Button (AI Auto-Translated) */}
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handlePlayVoiceInstruction(order)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE2] border border-[#D8CCBA] text-xs font-semibold text-[#1F2937] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4 text-[#8B2635]" />
                        <span>
                          {playingOrderId === order.id ? "Stop Voice" : "Hear Specs"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenChat(order)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>
                          Chat with Customer ({order.artisanLanguage} ↔ {order.customerLanguage})
                          {msgCount > 0 ? ` · ${msgCount}` : ""}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* 3-Step Interactive Progress Updater */}
                  <div className="pt-4 border-t border-[#F0E9DE] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#1F2937]">
                        Update Handcrafting Progress
                      </span>
                      <span className="font-medium text-[#8B2635]">
                        Current Stage: {PROGRESS_STEPS[order.progressStep].label}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PROGRESS_STEPS.map(({ step, label, icon }) => {
                        const isActiveStep = order.progressStep === step;
                        const isCompleted = order.progressStep > step;

                        return (
                          <button
                            key={step}
                            type="button"
                            onClick={() => onUpdateProgress(order.id, step)}
                            className={`flex items-center gap-3 p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                              isActiveStep
                                ? "bg-[#8B2635] text-white border-[#8B2635] shadow-xs"
                                : isCompleted
                                  ? "bg-[#FDF8F4] text-[#1F2937] border-[#8B2635]/40 hover:border-[#8B2635]"
                                  : "bg-[#FAF7F2] text-[#4B5563] border-[#E5DCD0] hover:border-[#8B2635]/50"
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
                                isActiveStep
                                  ? "bg-white/15 text-[#F5DC8B]"
                                  : isCompleted
                                    ? "bg-[#8B2635]/10 text-[#8B2635]"
                                    : "bg-white text-[#6B5E51] border border-[#E5DCD0]"
                              }`}
                            >
                              {isCompleted ? <Check className="w-4 h-4" /> : icon}
                            </span>
                            <div>
                              <span className="block text-[11px] opacity-80">
                                Step {step + 1}
                              </span>
                              <span className="block text-xs font-semibold">{label}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
