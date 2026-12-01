import { useState, useEffect, useCallback, useRef } from "react";
import {
  ArtForm,
  ArtisanOrder,
  ChatMessage,
  CraftId,
  CraftSampleProduct,
  GarmentType,
  OrderProgressStep,
  RegionalLanguage,
} from "./data/crafts";
import { api, subscribeBrowserState } from "./lib/api";
import { Navbar, ActiveTab, AppMode } from "./components/Navbar";
import { ExploreCrafts } from "./components/ExploreCrafts";
import { CraftDetailModal } from "./components/CraftDetailModal";
import { DesignStudio } from "./components/DesignStudio";
import { CustomerOrderHistory } from "./components/CustomerOrderHistory";
import { ArtisanDashboard } from "./components/ArtisanDashboard";
import { OrderChatDrawer } from "./components/OrderChatDrawer";
import { Sdg9Modal } from "./components/Sdg9Modal";
import { VoiceTranslateModal } from "./components/VoiceTranslateModal";

export default function App() {
  const [mode, setMode] = useState<AppMode>("customer");
  const [activeTab, setActiveTab] = useState<ActiveTab>("explore");

  const [selectedCraftModal, setSelectedCraftModal] = useState<ArtForm | null>(null);
  const [studioCraftId, setStudioCraftId] = useState<CraftId>("kutchi-mirror");
  const [studioItem, setStudioItem] = useState<GarmentType | null>("Earring (Single Piece)");
  const [studioSample, setStudioSample] = useState<CraftSampleProduct | null>(null);
  const [sdg9Open, setSdg9Open] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  const [orders, setOrders] = useState<ArtisanOrder[]>([]);
  const [messagesByOrder, setMessagesByOrder] =
    useState<Record<string, ChatMessage[]>>({});
  const [browserStorage, setBrowserStorage] = useState(false);
  const [demoMode, setDemoMode] = useState(true);
  const [stateReady, setStateReady] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [studioKey, setStudioKey] = useState(0);
  const [wsConnected, setWsConnected] = useState(false);

  const [chatOrderId, setChatOrderId] = useState<string | null>(null);
  const [chatViewerRole, setChatViewerRole] = useState<"customer" | "artisan">("customer");

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);

  const upsertOrder = useCallback((incoming: ArtisanOrder) => {
    setOrders((prev) => {
      const idx = prev.findIndex((o) => o.id === incoming.id);
      if (idx === -1) {
        return [incoming, ...prev];
      }
      const next = [...prev];
      next[idx] = { ...next[idx], ...incoming };
      return next;
    });
  }, []);

  const appendMessage = useCallback((orderId: string, msg: ChatMessage) => {
    setMessagesByOrder((prev) => {
      const list = prev[orderId] ?? [];
      if (list.some((m) => m.id === msg.id)) {
        return prev;
      }
      return {
        ...prev,
        [orderId]: [...list, msg],
      };
    });
  }, []);

  const cacheTranslation = useCallback(
    (
      orderId: string,
      messageId: string,
      language: RegionalLanguage,
      translatedText: string
    ) => {
      setMessagesByOrder((prev) => {
        const list = prev[orderId];
        if (!list) return prev;
        return {
          ...prev,
          [orderId]: list.map((m) =>
            m.id === messageId
              ? {
                  ...m,
                  translations: {
                    ...m.translations,
                    [language]: translatedText,
                  },
                }
              : m
          ),
        };
      });
    },
    []
  );

  useEffect(() => {
    let active = true;
    let unsubscribeBrowser = () => {};

    api("/api/state")
      .then((data) => {
        if (!active) return;
        setDemoMode(data.demoMode);
        // Bootstrap selects the hosted browser store or the full server transport.
        if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
          setOrders(data.orders); setMessagesByOrder(data.messagesByOrder);
        }
        setStateReady(true);
        setActionError(null);
        if (data.storage === "browser") {
          setBrowserStorage(true);
          setWsConnected(true);
          unsubscribeBrowser = subscribeBrowserState((state, reset) => {
            setOrders(state.orders); setMessagesByOrder(state.messagesByOrder);
            if (reset) { setStudioKey(key => key + 1); setChatOrderId(null); setActionError(null); }
          });
        } else { connectWs(); }
      })
      .catch((error) => { if (active) setActionError(error instanceof Error ? error.message : "Cannot connect to the server. Check the connection and reload to retry."); });

    const connectWs = () => {
      if (!active) return;
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const wsUrl = `${protocol}//${window.location.host}/ws`;
      const socket = new WebSocket(wsUrl);
      wsRef.current = socket;

      socket.onopen = () => {
        if (active) setWsConnected(true);
      };

      socket.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "state:init") {
            if (payload.reset) { setStudioKey(key => key + 1); setChatOrderId(null); setActionError(null); }
            setStateReady(true);
            if (Array.isArray(payload.orders)) setOrders(payload.orders);
            if (payload.messagesByOrder) setMessagesByOrder(payload.messagesByOrder);
          } else if (payload.type === "order:created" || payload.type === "order:updated") {
            if (payload.order) upsertOrder(payload.order);
          } else if (payload.type === "chat:message") {
            if (payload.orderId && payload.message) {
              appendMessage(payload.orderId, payload.message);
            }
          } else if (payload.type === "chat:translated") {
            if (payload.orderId && payload.messageId && payload.language && payload.translatedText) {
              cacheTranslation(
                payload.orderId,
                payload.messageId,
                payload.language,
                payload.translatedText
              );
            }
          }
        } catch {
          // Ignore malformed frame
        }
      };

      socket.onclose = () => {
        if (!active) return;
        setWsConnected(false);
        reconnectTimerRef.current = window.setTimeout(connectWs, 3000);
      };

      socket.onerror = () => {
        socket.close();
      };
    };

    return () => {
      unsubscribeBrowser();
      active = false;
      if (reconnectTimerRef.current) window.clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) wsRef.current.close();
    };
  }, [upsertOrder, appendMessage, cacheTranslation]);

  const handleNavigate = (tab: ActiveTab) => {
    if (tab === "sdg9") {
      setSdg9Open(true);
      return;
    }
    if (tab === "bridge") {
      setMode("artisan");
      setActiveTab("bridge");
    } else {
      setMode("customer");
      setActiveTab(tab);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleModeChange = (nextMode: AppMode) => {
    setMode(nextMode);
    if (nextMode === "artisan") {
      setActiveTab("bridge");
    } else if (activeTab === "bridge") {
      setActiveTab("explore");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartCustomize = (
    craft?: ArtForm,
    sample?: CraftSampleProduct,
    item?: GarmentType
  ) => {
    setStudioKey(key => key + 1);
    if (craft) {
      setStudioCraftId(craft.id);
    }
    setStudioItem(item ?? null);
    setStudioSample(sample ?? null);
    setSelectedCraftModal(null);
    setMode("customer");
    setActiveTab("studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOrderCreated = async (newOrder: ArtisanOrder) => {
    const data = await api("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newOrder) });
    upsertOrder(data.order);
  };

  const handlePatchOrder = async (orderId: string, patch: { status?: ArtisanOrder["status"]; progressStep?: OrderProgressStep }) => {
    setActionError(null);
    try {
      const data = await api(`/api/orders/${encodeURIComponent(orderId)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) });
      upsertOrder(data.order);
    } catch (error) { setActionError(error instanceof Error ? error.message : "Could not update order. Please try again."); }
  };

  const resetDemo = async () => {
    setResetting(true); setActionError(null);
    try {
      const data = await api("/api/demo/reset", { method: "POST" });
      if (!stateReady) { window.location.reload(); return; }
      setOrders(data.orders); setMessagesByOrder(data.messagesByOrder);
      setChatOrderId(null); setSelectedCraftModal(null); setStudioSample(null);
      setStudioCraftId("kutchi-mirror"); setStudioItem("Earring (Single Piece)");
      setStudioKey(key => key + 1); setMode("customer"); setActiveTab("explore"); setResetOpen(false);
    } catch (error) { setActionError(error instanceof Error ? error.message : "Reset failed. Please try again."); }
    finally { setResetting(false); }
  };

  const handleOpenChat = (order: ArtisanOrder, role: "customer" | "artisan") => {
    setChatViewerRole(role);
    setChatOrderId(order.id);
  };

  const incomingCount = orders.filter((o) => o.status === "incoming").length;
  const activeOrdersCount = orders.length;
  const activeChatOrder = chatOrderId
    ? orders.find((o) => o.id === chatOrderId) ?? null
    : null;

  const dialogKey = resetOpen ? "reset" : chatOrderId ? `chat-${chatOrderId}` : voiceModalOpen ? "voice" : sdg9Open ? "impact" : selectedCraftModal ? "craft" : "";
  useEffect(() => {
    if (!dialogKey) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"]')).at(-1);
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]') ?? []).filter(element => element.getClientRects().length > 0);
    const frame = requestAnimationFrame(() => focusable()[0]?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !resetting) {
        setResetOpen(false); setChatOrderId(null); setVoiceModalOpen(false); setSdg9Open(false); setSelectedCraftModal(null);
      }
      if (event.key !== "Tab") return;
      const elements = focusable(), first = elements[0], last = elements.at(-1);
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("keydown", onKey); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, [dialogKey, resetting]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1F2937]">
      <Navbar
        mode={mode}
        activeTab={activeTab}
        incomingCount={incomingCount}
        activeOrdersCount={activeOrdersCount}
        onNavigate={handleNavigate}
        onModeChange={handleModeChange}
        onOpenVoiceMode={() => setVoiceModalOpen(true)}
      />

      <div className="bg-[#F3EDE2] border-b border-[#E5DCD0] px-4 sm:px-8 py-3 text-xs text-[#525866]">
        <div className="max-w-[1296px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div><strong className="text-[#8B2635]">{demoMode ? "Demo workspace" : "Live AI workspace"}</strong> · {browserStorage ? "Saved on this device · tabs stay in sync" : wsConnected ? "Live sync connected" : "Reconnecting to live sync…"}
            <p className="mt-1">{demoMode ? "Prepared styling & translations (English, Hindi, Tamil). Shared sample profiles; no payment or real dispatch." : "AI features require a configured Gemini key. Shared prototype profiles; no payment or real dispatch."}</p>
          </div>
          {demoMode && <button className="px-3 py-2 border border-[#D8CCBA] rounded-lg font-semibold text-[#8B2635]" onClick={() => setResetOpen(true)}>Reset demo</button>}
        </div>
      </div>
      {actionError && <div role="alert" className="p-4 bg-amber-50 text-amber-900 flex justify-between gap-3">{actionError}<button onClick={() => setActionError(null)}>Dismiss</button></div>}
      {resetOpen && <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="reset-title">
        <div className="bg-[#FAF7F2] rounded-xl p-6 max-w-sm space-y-4"><h2 id="reset-title" className="text-xl font-bold">Reset demo workspace?</h2><p className="text-sm">This removes demo requests and messages in the shared workspace and restores the sample orders.</p><div className="flex gap-3"><button autoFocus disabled={resetting} className="px-4 py-2 border rounded-lg" onClick={() => setResetOpen(false)}>Cancel</button><button disabled={resetting} className="px-4 py-2 bg-[#8B2635] text-white rounded-lg" onClick={resetDemo}>{resetting ? "Resetting…" : "Reset workspace"}</button></div></div>
      </div>}
      <main className="flex-1">
        {!stateReady && <p role="status" className="text-center p-8">Connecting to your workspace…</p>}
        <div hidden={activeTab !== "studio" || mode !== "customer" || !stateReady}>
          <DesignStudio key={studioKey} initialCraftId={studioCraftId} initialItem={studioItem} initialSample={studioSample} onOrderCreated={handleOrderCreated} onSwitchToArtisanMode={() => handleModeChange("artisan")} onOpenOrderHistory={() => handleNavigate("orders")} onOpenVoiceMode={() => setVoiceModalOpen(true)} />
        </div>
        {stateReady && <>

        {mode === "artisan" || activeTab === "bridge" ? (
          <ArtisanDashboard
            orders={orders}
            messagesByOrder={messagesByOrder}
            onAcceptOrder={(id) => handlePatchOrder(id, { status: "active", progressStep: 0 })}
            onDeclineOrder={(id) => handlePatchOrder(id, { status: "declined" })}
            onUpdateProgress={(id, step) => handlePatchOrder(id, { progressStep: step })}
            onOpenChat={(order) => handleOpenChat(order, "artisan")}
            onOpenVoiceMode={() => setVoiceModalOpen(true)}
          />
        ) : activeTab === "studio" ? null : activeTab === "orders" ? (
          <CustomerOrderHistory
            orders={orders}
            messagesByOrder={messagesByOrder}
            onOpenChat={(order) => handleOpenChat(order, "customer")}
            onStartNewDesign={() => { setStudioKey(key => key + 1); handleNavigate("studio"); }}
          />
        ) : (
          <ExploreCrafts
            onSelectCraftModal={(craft) => setSelectedCraftModal(craft)}
            onStartCustomize={handleStartCustomize}
            onOpenSdg9={() => setSdg9Open(true)}
            onOpenVoiceMode={() => setVoiceModalOpen(true)}
          />
        )}
        </>}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5DCD0] bg-[#F3EDE2]/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525866]">
          <div>
            <span className="font-display text-base font-bold text-[#8B2635]">
              KalaKriti
            </span>
            <span className="mx-2 text-[#C4B7A6]">·</span>
            <span>Indian Heritage, Customized For You</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate("explore")}
              className="hover:text-[#8B2635] transition-colors cursor-pointer"
            >
              24 Indian Art Forms
            </button>
            <button
              type="button"
              onClick={() => handleNavigate("studio")}
              className="hover:text-[#8B2635] transition-colors cursor-pointer"
            >
              32+ Items Studio
            </button>
            <button
              type="button"
              onClick={() => setVoiceModalOpen(true)}
              className="hover:text-[#8B2635] transition-colors cursor-pointer font-medium text-[#8B2635]"
            >
              Voice &amp; Translation Mode
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("artisan")}
              className="hover:text-[#8B2635] transition-colors cursor-pointer"
            >
              Artisan Bridge
            </button>
            <button
              type="button"
              onClick={() => setSdg9Open(true)}
              className="hover:text-[#8B2635] transition-colors cursor-pointer"
            >
              UN SDG 9 Impact
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CraftDetailModal
        craft={selectedCraftModal}
        onClose={() => setSelectedCraftModal(null)}
        onCustomize={handleStartCustomize}
      />

      <OrderChatDrawer
        order={activeChatOrder}
        viewerRole={chatViewerRole}
        messages={chatOrderId ? messagesByOrder[chatOrderId] ?? [] : []}
        wsConnected={wsConnected}
        browserStorage={browserStorage}
        onClose={() => setChatOrderId(null)}
        onMessageSentLocal={appendMessage}
        onTranslationCached={cacheTranslation}
      />

      <VoiceTranslateModal
        open={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
      />

      <Sdg9Modal
        open={sdg9Open}
        onClose={() => setSdg9Open(false)}
        onLaunchStudio={() => handleNavigate("studio")}
      />
    </div>
  );
}
