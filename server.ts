import express from "express";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { WebSocketServer, WebSocket } from "ws";
import { GoogleGenAI, Type } from "@google/genai";
import { config } from "dotenv";
import fs from "node:fs";
import { ART_FORMS, GARMENT_SPECS, PLACEMENT_SPECS, INITIAL_ORDERS, INITIAL_MESSAGES, calculateCustomizationQuote } from "./src/data/crafts";
import { demoBrief, preparedTranslations } from "./src/lib/demo";
config({ path: ".env.local" });
config();
const demoMode = process.env.DEMO_MODE !== "false";
const statePath = path.resolve(process.env.DEMO_DATA_FILE || ".data/demo-state.json");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "12mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (demoMode || !apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 15000,
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Authoritative server-side real-time state for Orders & Order Chats
interface ServerOrder {
  id: string;
  createdAt: string;
  isNewSessionOrder?: boolean;
  customerName: string;
  customerCity: string;
  customerLanguage: string;
  artisanName: string;
  artisanVillage: string;
  artisanLanguage: string;
  craftId: string;
  garmentType: string;
  fabricColorName: string;
  fabricColorHex: string;
  placement: string;
  artisanWage: number;
  materialCost: number;
  totalPrice: number;
  estimatedDays: string;
  customNote?: string;
  defaultLanguage: string;
  status: "incoming" | "active" | "declined";
  progressStep: 0 | 1 | 2;
  aiBrief?: unknown;
}

interface ServerChatMessage {
  id: string;
  orderId: string;
  senderRole: "customer" | "artisan";
  senderName: string;
  originalText: string;
  originalLanguage: string;
  translations: Record<string, string>;
  createdAt: string;
}

let ordersStore = structuredClone(INITIAL_ORDERS) as ServerOrder[];
let messagesStore = structuredClone(INITIAL_MESSAGES) as Record<string, ServerChatMessage[]>;
if (fs.existsSync(statePath)) {
  const saved = JSON.parse(fs.readFileSync(statePath, "utf8"));
  if (!Array.isArray(saved.orders) || !saved.messagesByOrder) throw new Error("Invalid saved demo state.");
  ordersStore = saved.orders;
  messagesStore = saved.messagesByOrder;
}
function persistState() {
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
  fs.writeFileSync(`${statePath}.tmp`, JSON.stringify({ orders: ordersStore, messagesByOrder: messagesStore }));
  fs.renameSync(`${statePath}.tmp`, statePath);
}
function commitState(orders: ServerOrder[], messages: Record<string, ServerChatMessage[]>) {
  const previousOrders = ordersStore, previousMessages = messagesStore;
  ordersStore = orders; messagesStore = messages;
  try { persistState(); } catch (error) {
    ordersStore = previousOrders; messagesStore = previousMessages; throw error;
  }
}
app.post("/api/demo/reset", (_req, res) => {
  if (!demoMode) { res.status(403).json({ error: "Reset is only available in demo mode." }); return; }
  commitState(structuredClone(INITIAL_ORDERS) as ServerOrder[], structuredClone(INITIAL_MESSAGES) as Record<string, ServerChatMessage[]>);
  broadcastEvent({ type: "state:init", orders: ordersStore, messagesByOrder: messagesStore, reset: true });
  res.json({ orders: ordersStore, messagesByOrder: messagesStore });
});

// Create HTTP server & WebSocket server on the same port (3000)
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });

wss.on("error", (err) => {
  console.error("WebSocket server error:", err.message);
});

function broadcastEvent(payload: Record<string, unknown>) {
  const encoded = JSON.stringify(payload);
  for (const client of wss.clients) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(encoded);
    }
  }
}

wss.on("connection", (ws) => {
  // Send full authoritative initial state on connect
  ws.send(
    JSON.stringify({
      type: "state:init",
      orders: ordersStore,
      messagesByOrder: messagesStore,
    })
  );
});

async function translateBatchWithGemini(
  text: string,
  sourceLanguage: string,
  targetLanguages: string[]
): Promise<Record<string, string>> {
  const uniqueTargets = Array.from(
    new Set(targetLanguages.filter((lang) => lang && lang !== sourceLanguage))
  );
  const result: Record<string, string> = {
    [sourceLanguage]: text,
  };

  if (uniqueTargets.length === 0) {
    return result;
  }

  if (demoMode) return preparedTranslations(text, sourceLanguage, uniqueTargets);
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error(
      "Gemini API key is not configured on the server. Please check Settings > Secrets."
    );
  }

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-4-hydrogen",
    contents: `Translate the following message from a heritage apparel customer/artisan chat into each requested Indian regional language accurately, naturally, and respectfully (preserving textile/craft terms like Zari, Pashmina, Jaali, Ikat, Korvai, Sozni, Chikankari, Kantha, Paithani).
Use native scripts for Indian languages (Devanagari for Hindi/Marathi/Maithili/Kashmiri, Tamil script for Tamil, Gujarati script for Gujarati, Bengali script for Bengali/Assamese, Telugu script for Telugu, Kannada script for Kannada, Malayalam script for Malayalam, Gurmukhi for Punjabi, Odia script for Odia).

Source language: ${sourceLanguage}
Target languages: ${uniqueTargets.join(", ")}
Original message: """${text}"""`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          translations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                language: { type: Type.STRING },
                text: { type: Type.STRING },
              },
              required: ["language", "text"],
            },
          },
        },
        required: ["translations"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as {
    translations?: Array<{ language: string; text: string }>;
  };

  for (const item of parsed.translations ?? []) {
    if (item.language && item.text) {
      result[item.language] = item.text;
    }
  }
  return result;
}

// REST: Get full state (fallback/sync)
app.get("/api/state", (_req, res) => {
  res.json({
    demoMode,
    orders: ordersStore,
    messagesByOrder: messagesStore,
  });
});

// REST: Create live order (Customer Mode -> Server -> WebSocket broadcast)
app.post("/api/orders", (req, res) => {
  const order = req.body as ServerOrder;
  const craft = ART_FORMS.find(c => c.id === order?.craftId);
  if (!order || typeof order.id !== "string" || !/^KK-[a-zA-Z0-9-]+$/.test(order.id) || !craft ||
      !GARMENT_SPECS.some(g => g.type === order.garmentType) ||
      !PLACEMENT_SPECS.some(p => p.placement === order.placement) ||
      ![order.customerName, order.customerCity, order.fabricColorName].every(v => typeof v === "string" && v.trim().length > 0 && v.length < 200) ||
      !/^#[0-9a-f]{6}$/i.test(order.fabricColorHex || "")) {
    res.status(400).json({ error: "Invalid order details. Please review your design." }); return;
  }
  const existing = ordersStore.find(o => o.id === order.id);
  if (existing) { res.json({ order: existing }); return; }
  const quote = calculateCustomizationQuote(craft, order.garmentType as any, order.placement as any);
  const saved = { ...order, ...quote, status: "incoming" as const, progressStep: 0 as const,
    createdAt: new Date().toISOString(), artisanName: craft.masterArtisanName, artisanVillage: craft.artisanVillage,
    artisanLanguage: craft.primaryLanguage };
  commitState([saved, ...ordersStore], messagesStore);
  broadcastEvent({ type: "order:created", order: saved });
  res.status(201).json({ order: saved });
});

app.patch("/api/orders/:id", (req, res) => {
  const order = ordersStore.find(o => o.id === req.params.id);
  if (!order) { res.status(404).json({ error: "Order not found." }); return; }
  const { status, progressStep } = req.body ?? {};
  if ((status !== undefined && !["active", "declined"].includes(status)) ||
      (progressStep !== undefined && ![0, 1, 2].includes(progressStep)) ||
      (status === undefined && progressStep === undefined) ||
      (status !== undefined && order.status !== "incoming" && order.status !== status) ||
      (progressStep !== undefined && (status ?? order.status) !== "active")) {
    res.status(400).json({ error: "Invalid order transition." }); return;
  }
  const updated = { ...order, ...(status !== undefined ? { status } : {}), ...(progressStep !== undefined ? { progressStep } : {}) };
  commitState(ordersStore.map(o => o.id === order.id ? updated : o), messagesStore);
  broadcastEvent({ type: "order:updated", order: updated });
  res.json({ order: updated });
});

// REST: Send real-time translated chat message for an order
app.post("/api/chat/:orderId/messages", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { senderRole, senderName, text, sourceLanguage, targetLanguages } =
      req.body ?? {};

    if (!ordersStore.some(o => o.id === orderId)) { res.status(404).json({ error: "Order not found." }); return; }
    if (!["customer", "artisan"].includes(senderRole)) { res.status(400).json({ error: "Invalid sender." }); return; }
    if (!text || typeof text !== "string" || !text.trim() || text.length > 4000) {
      res.status(400).json({ error: "Message text is required." });
      return;
    }

    const srcLang = typeof sourceLanguage === "string" ? sourceLanguage : "English";
    const requestedTargets = Array.isArray(targetLanguages)
      ? targetLanguages.filter((l): l is string => typeof l === "string")
      : ["English", "Hindi", "Tamil", "Kashmiri"];

    let translations: Record<string, string> = { [srcLang]: text.trim() };
    let translationWarning: string | undefined;

    try {
      translations = await translateBatchWithGemini(
        text.trim(),
        srcLang,
        requestedTargets
      );
    } catch (err: unknown) {
      translationWarning =
        err instanceof Error ? err.message : "Translation temporarily unavailable.";
      console.error("Auto-translate error:", translationWarning);
    }

    const now = new Date();
    const formattedTime = now.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });

    const newMessage: ServerChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      orderId,
      senderRole: senderRole === "artisan" ? "artisan" : "customer",
      senderName: senderName || (senderRole === "artisan" ? "Master Artisan" : "Customer"),
      originalText: text.trim(),
      originalLanguage: srcLang,
      translations,
      createdAt: formattedTime,
    };

    commitState(ordersStore, { ...messagesStore, [orderId]: [...(messagesStore[orderId] || []), newMessage] });
    if (demoMode && requestedTargets.some(lang => !translations[lang])) translationWarning = "Demo translations support prepared phrases in English, Hindi and Tamil. Other messages retain their original text.";

    broadcastEvent({
      type: "chat:message",
      orderId,
      message: newMessage,
    });

    res.status(201).json({ message: newMessage, translationWarning });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to send message.";
    res.status(500).json({ error: message });
  }
});

// REST: On-demand AI Translation when a user switches preferred language in chat
app.post("/api/gemini/translate", async (req, res) => {
  try {
    const { orderId, messageId, text, sourceLanguage, targetLanguage } =
      req.body ?? {};

    if (!text || !targetLanguage) {
      res.status(400).json({ error: "Text and targetLanguage are required." });
      return;
    }

    const translatedMap = await translateBatchWithGemini(
      String(text),
      String(sourceLanguage || "English"),
      [String(targetLanguage)]
    );

    const translatedText = translatedMap[String(targetLanguage)];
    if (!translatedText) { res.status(422).json({ error: "Demo mode: choose a prepared phrase and English, Hindi or Tamil. Original text is preserved." }); return; }

    // Cache translation on server message if found
    if (orderId && messageId && messagesStore[orderId]) {
      const msg = messagesStore[orderId].find((m) => m.id === messageId);
      if (msg) {
        const updated = { ...msg, translations: { ...msg.translations, [String(targetLanguage)]: translatedText } };
        commitState(ordersStore, { ...messagesStore, [orderId]: messagesStore[orderId].map(m => m.id === messageId ? updated : m) });
        broadcastEvent({
          type: "chat:translated",
          orderId,
          messageId,
          language: String(targetLanguage),
          translatedText,
        });
      }
    }

    res.json({ language: targetLanguage, translatedText });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Translation failed.";
    res.status(500).json({ error: message });
  }
});

// POST /api/gemini/design-brief
app.post("/api/gemini/design-brief", async (req, res) => {
  try {
    if (demoMode) {
      if (!req.body?.garmentType || !req.body?.artFormName || !req.body?.placement) { res.status(400).json({ error: "Select an item, craft and placement." }); return; }
      res.json(demoBrief(req.body)); return;
    }
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.",
      });
      return;
    }

    const {
      garmentType,
      fabricColorName,
      fabricColorHex,
      artFormName,
      artFormRegion,
      placement,
      customerCity,
      photoBase64,
      photoMimeType,
    } = req.body ?? {};

    if (!garmentType || !artFormName || !placement) {
      res
        .status(400)
        .json({ error: "Missing required garment customization details." });
      return;
    }

    const textPrompt = `You are a master Indian textile curator and bespoke couture advisor for KalaKriti.
A customer from ${customerCity || "India"} is customizing a ${garmentType} in ${fabricColorName || "heritage"} (${fabricColorHex || "#8B2635"}) fabric featuring authentic ${artFormName} (${artFormRegion || "India"}) placed on the ${placement}.
${photoBase64 ? "The customer has also uploaded their portrait photo for virtual try-on. Tailor the styling, drape, and proportion recommendations thoughtfully to complement the photo without commenting on body weight or sensitive physical traits." : ""}

Provide concise, practical, domain-authentic guidance in JSON format:
- stylingNote: 2 sentences explaining how this motif placement and fabric hue harmonize for occasions.
- threadPalette: array of 3 specific traditional thread/dye colors recommended for the artisan.
- artisanSpec: 2 clear sentences of technical stitch/weave instructions for the craftsperson.
- regionalSummary: 1 warm, respectful sentence in the craft's regional tone summarizing the work.`;

    const parts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = [];
    if (photoBase64 && typeof photoBase64 === "string" && photoBase64.length > 0) {
      const cleanBase64 = photoBase64.includes(",")
        ? photoBase64.split(",")[1]
        : photoBase64;
      parts.push({
        inlineData: {
          mimeType: photoMimeType || "image/jpeg",
          data: cleanBase64,
        },
      });
    }
    parts.push({ text: textPrompt });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-4-hydrogen",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            stylingNote: { type: Type.STRING },
            threadPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            artisanSpec: { type: Type.STRING },
            regionalSummary: { type: Type.STRING },
          },
          required: [
            "stylingNote",
            "threadPalette",
            "artisanSpec",
            "regionalSummary",
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unable to generate AI design brief.";
    console.error("Design brief error:", message);
    res.status(500).json({ error: message });
  }
});

// POST /api/gemini/voice-instruction
app.post("/api/gemini/voice-instruction", async (req, res) => {
  try {
    if (demoMode) { res.json({ engine: "browser", demo: true }); return; }
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Gemini API key is not configured on the server.",
      });
      return;
    }

    const { language, transcript } = req.body ?? {};
    if (!transcript || typeof transcript !== "string") {
      res
        .status(400)
        .json({ error: "Transcript is required for voice instruction." });
      return;
    }

    const langLabel = language || "Hindi";
    const styleNote =
      langLabel === "Tamil"
        ? "Warm, respectful, clear South Indian Tamil speaker reading slowly and clearly"
        : langLabel === "Kashmiri"
          ? "Warm, respectful, calm Kashmiri-accented coordinator speaking clearly"
          : `Warm, respectful, clear Indian ${langLabel} speaker reading calmly and clearly`;

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-lite-tts",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: transcript,
              speechMetadata: {
                style: styleNote,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Kore" },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      res.status(502).json({ error: "No audio returned by Gemini TTS." });
      return;
    }

    res.json({
      audioBase64: base64Audio,
      mimeType: "audio/wav",
      language: langLabel,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : "Unable to synthesize voice instruction.";
    console.error("Voice instruction error:", message);
    res.status(500).json({ error: message });
  }
});

app.use("/api", (_req, res) => { res.status(404).json({ error: "API route not found." }); });
app.use((error: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error.message);
  res.status(500).json({ error: "Could not save changes. Please try again." });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`KalaKriti server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start KalaKriti server:", err);
  process.exit(1);
});
