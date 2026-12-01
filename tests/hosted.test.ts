import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import handler from "../api/state";
import { BROWSER_STATE_KEY, createBrowserDemoStore } from "../src/lib/browserDemo";
import { INITIAL_ORDERS } from "../src/data/crafts";

test("Vercel bootstrap serves JSON and describes device-local persistence", async () => {
  const server = createServer(handler);
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    const address = server.address() as { port: number };
    const url = `http://127.0.0.1:${address.port}/api/state`;
    const response = await fetch(url);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type")!, /application\/json/);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const state = await response.json();
    assert.equal(state.storage, "browser");
    assert.equal(state.demoMode, true);
    assert.equal(state.orders.length, 3);
    assert.equal((await fetch(url, { method: "HEAD" })).status, 200);
    assert.equal((await fetch(url, { method: "POST" })).status, 405);
  } finally { await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())); }
});

test("hosted demo persists requests, chat and reset across tabs; failed storage never reports success", async () => {
  const values = new Map<string, string>();
  let quotaExceeded = false;
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { if (quotaExceeded) throw new Error("Quota exceeded"); values.set(key, value); },
  };
  const updates: { count: number; reset: boolean }[] = [];
  const tabA = createBrowserDemoStore(storage, (state, reset) => updates.push({ count: state.orders.length, reset }));
  const tabB = createBrowserDemoStore(storage);
  const request = async (store: typeof tabA, url: string, method = "GET", body?: unknown) => {
    const response = store.handle(url, { method, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, data: await response.json() };
  };
  assert.equal((await request(tabA, "/api/state")).data.orders.length, 3);
  for (const [index, seed] of INITIAL_ORDERS.entries()) {
    const order = { ...seed, id: `KK-hosted-${index}`, totalPrice: 0 };
    const saved = await request(tabA, "/api/orders", "POST", order);
    assert.equal(saved.status, 201);
    assert.ok(saved.data.order.totalPrice > 0);
    assert.equal((await request(tabA, "/api/orders", "POST", order)).status, 200);
  }
  assert.equal(tabB.read().orders.length, 6);
  assert.equal((await request(tabB, "/api/orders/KK-hosted-0", "PATCH", { status: "active", progressStep: 0 })).status, 200);
  await request(tabB, "/api/orders/KK-hosted-0", "PATCH", { progressStep: 2 });
  assert.equal(tabA.read().orders.find(o => o.id === "KK-hosted-0")!.progressStep, 2);
  assert.equal((await request(tabB, "/api/orders/KK-hosted-1", "PATCH", { status: "declined" })).status, 200);
  const sent = await request(tabA, "/api/chat/KK-hosted-0/messages", "POST", { text: "Can we keep the motif border slightly wider?", senderRole: "customer", sourceLanguage: "English", targetLanguages: ["Hindi", "Tamil"] });
  assert.equal(sent.status, 201);
  assert.ok(sent.data.message.translations.Hindi);
  assert.ok(tabB.read().messagesByOrder["KK-hosted-0"][0].translations.Tamil);
  assert.equal(createBrowserDemoStore(storage).read().orders.length, 6, "refresh restores saved orders");
  assert.equal((await request(tabA, "/api/orders", "POST", {})).status, 400);
  assert.equal((await request(tabA, "/api/orders/KK-hosted-0", "PATCH", { status: "declined" })).status, 400);
  assert.equal((await request(tabA, "/api/chat/missing/messages", "POST", { text: "hello", senderRole: "customer" })).status, 404);
  assert.equal((await request(tabA, "/api/gemini/translate", "POST", { text: "unprepared text", targetLanguage: "Hindi" })).status, 422);
  assert.equal((await request(tabA, "/api/gemini/design-brief", "POST", { garmentType: "Kurti", artFormName: "Chikankari", placement: "Full Body" })).data.demo, true);
  assert.equal((await request(tabA, "/api/gemini/voice-instruction", "POST", {})).data.engine, "browser");
  quotaExceeded = true;
  const savedBeforeFailure = values.get(BROWSER_STATE_KEY);
  const eventsBeforeFailure = updates.length;
  assert.equal((await request(tabA, "/api/orders", "POST", { ...INITIAL_ORDERS[0], id: "KK-failed" })).status, 507);
  assert.equal(values.get(BROWSER_STATE_KEY), savedBeforeFailure);
  assert.equal(updates.length, eventsBeforeFailure);
  quotaExceeded = false;
  const reset = await request(tabA, "/api/demo/reset", "POST");
  assert.equal(reset.status, 200);
  assert.equal(tabB.read().orders.length, 3);
  assert.equal(tabB.read().messagesByOrder["KK-hosted-0"], undefined);
  assert.equal(updates.at(-1)!.reset, true);
  // Reset also recovers corrupted persisted data.
  values.set(BROWSER_STATE_KEY, "corrupted");
  assert.equal((await request(tabA, "/api/state")).status, 507);
  assert.equal((await request(tabA, "/api/demo/reset", "POST")).status, 200);
});
