import {
  ART_FORMS, GARMENT_SPECS, PLACEMENT_SPECS, INITIAL_ORDERS, INITIAL_MESSAGES,
  calculateCustomizationQuote, type ArtisanOrder, type ChatMessage,
} from "../data/crafts";
import { demoBrief, preparedTranslations } from "./demo";

export const BROWSER_STATE_KEY = "kalakriti:demo:v1";
export interface DemoState {
  orders: ArtisanOrder[];
  messagesByOrder: Record<string, ChatMessage[]>;
  resetId: string;
}
const snapshot = (state: DemoState) => ({ ...state, demoMode: true, storage: "browser" });
export function createBrowserDemoStore(storage: Pick<Storage, "getItem" | "setItem">, onChange: (state: DemoState, reset: boolean) => void = () => {}) {
  const fresh = (): DemoState => ({ orders: structuredClone(INITIAL_ORDERS), messagesByOrder: structuredClone(INITIAL_MESSAGES), resetId: crypto.randomUUID() });
  const read = (): DemoState => {
    const raw = storage.getItem(BROWSER_STATE_KEY);
    if (raw === null) {
      const initial = fresh();
      storage.setItem(BROWSER_STATE_KEY, JSON.stringify(initial));
      return initial;
    }
    const state = JSON.parse(raw);
    if (!Array.isArray(state.orders) || !state.messagesByOrder || typeof state.resetId !== "string") throw new Error("Saved demo data is invalid. Use Reset demo to restore it.");
    return state;
  };
  const write = (state: DemoState, reset = false) => {
    // Notify only after a successful durable write, including quota/privacy errors.
    storage.setItem(BROWSER_STATE_KEY, JSON.stringify(state));
    onChange(state, reset);
  };
  const json = (body: unknown, status = 200) => Response.json(body, { status });
  const missing = () => json({ error: "Order not found." }, 404);
  const bad = (error = "Invalid request details.") => json({ error }, 400);
  return {
    read,
    handle(url: string, options: RequestInit = {}): Response {
      try {
        const method = options.method || "GET";
        const body = typeof options.body === "string" ? JSON.parse(options.body) : {};
        if (url === "/api/demo/reset" && method === "POST") {
          const state = fresh(); write(state, true); return json(snapshot(state));
        }
        const state = read();
        if (url === "/api/state" && method === "GET") return json(snapshot(state));
        if (url === "/api/orders" && method === "POST") {
          const craft = ART_FORMS.find(c => c.id === body.craftId);
          if (!craft || typeof body.id !== "string" || !/^KK-[a-zA-Z0-9-]+$/.test(body.id) ||
              !GARMENT_SPECS.some(g => g.type === body.garmentType) ||
              !PLACEMENT_SPECS.some(p => p.placement === body.placement) ||
              ![body.customerName, body.customerCity, body.fabricColorName].every(v => typeof v === "string" && v.trim() && v.length < 200) ||
              !/^#[0-9a-f]{6}$/i.test(body.fabricColorHex || "")) return bad();
          const existing = state.orders.find(o => o.id === body.id);
          if (existing) return json({ order: existing });
          const order: ArtisanOrder = {
            ...body, ...calculateCustomizationQuote(craft, body.garmentType, body.placement),
            createdAt: new Date().toISOString(), status: "incoming", progressStep: 0,
            artisanName: craft.masterArtisanName, artisanVillage: craft.artisanVillage,
            artisanLanguage: craft.primaryLanguage,
          };
          write({ ...state, orders: [order, ...state.orders] });
          return json({ order }, 201);
        }
        const orderMatch = url.match(/^\/api\/orders\/([^/]+)$/);
        if (orderMatch && method === "PATCH") {
          const order = state.orders.find(o => o.id === decodeURIComponent(orderMatch[1]));
          if (!order) return missing();
          const { status, progressStep } = body;
          if ((status !== undefined && !["active", "declined"].includes(status)) ||
              (progressStep !== undefined && ![0, 1, 2].includes(progressStep)) ||
              (status === undefined && progressStep === undefined) ||
              (status !== undefined && order.status !== "incoming" && order.status !== status) ||
              (progressStep !== undefined && (status ?? order.status) !== "active")) return bad("Invalid order transition.");
          const updated = { ...order, ...(status !== undefined ? { status } : {}), ...(progressStep !== undefined ? { progressStep } : {}) };
          write({ ...state, orders: state.orders.map(o => o.id === order.id ? updated : o) });
          return json({ order: updated });
        }
        const chatMatch = url.match(/^\/api\/chat\/([^/]+)\/messages$/);
        if (chatMatch && method === "POST") {
          const orderId = decodeURIComponent(chatMatch[1]);
          if (!state.orders.some(o => o.id === orderId)) return missing();
          if (!["customer", "artisan"].includes(body.senderRole) || typeof body.text !== "string" || !body.text.trim() || body.text.length > 4000) return bad("Enter a message under 4,000 characters.");
          const source = typeof body.sourceLanguage === "string" ? body.sourceLanguage : "English";
          const targets = Array.isArray(body.targetLanguages) ? body.targetLanguages : ["English", "Hindi", "Tamil"];
          const translations = preparedTranslations(body.text.trim(), source, targets);
          const message: ChatMessage = {
            id: `msg-${crypto.randomUUID()}`, orderId, senderRole: body.senderRole,
            senderName: body.senderName || "Demo participant", originalText: body.text.trim(),
            originalLanguage: source as ChatMessage["originalLanguage"], translations,
            createdAt: new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }),
          };
          write({ ...state, messagesByOrder: { ...state.messagesByOrder, [orderId]: [...(state.messagesByOrder[orderId] || []), message] } });
          return json({ message, translationWarning: targets.some((language: string) => !translations[language]) ? "Demo translations support prepared phrases in English, Hindi and Tamil. Other messages retain their original text." : undefined }, 201);
        }
        if (url === "/api/gemini/translate" && method === "POST") {
          if (typeof body.text !== "string" || !body.text.trim() || typeof body.targetLanguage !== "string") return bad();
          const translatedText = preparedTranslations(body.text, body.sourceLanguage || "English", [body.targetLanguage])[body.targetLanguage];
          if (!translatedText) return json({ error: "Demo mode: choose a prepared phrase and English, Hindi or Tamil. Original text is preserved." }, 422);
          const messages = state.messagesByOrder[body.orderId];
          if (messages?.some(m => m.id === body.messageId)) {
            write({ ...state, messagesByOrder: { ...state.messagesByOrder, [body.orderId]: messages.map(m => m.id === body.messageId ? { ...m, translations: { ...m.translations, [body.targetLanguage]: translatedText } } : m) } });
          }
          return json({ language: body.targetLanguage, translatedText });
        }
        if (url === "/api/gemini/design-brief" && method === "POST") {
          if (!body.garmentType || !body.artFormName || !body.placement) return bad();
          return json(demoBrief(body));
        }
        if (url === "/api/gemini/voice-instruction" && method === "POST") return json({ engine: "browser", demo: true });
        return json({ error: "Demo route not found." }, 404);
      } catch (error) {
        return json({ error: error instanceof Error && error.message.includes("Saved demo data") ? error.message : "Could not save demo data on this device. Allow site storage, reduce the photo size, or reset the demo and try again." }, 507);
      }
    },
  };
}
