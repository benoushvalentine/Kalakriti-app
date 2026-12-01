import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtemp, readFile, mkdir, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { INITIAL_ORDERS } from '../src/data/crafts';

// Full-stack contract test with isolated data; never modifies the presenter's workspace.
test('demo orders, chats, persistence, reconnect and reset', { timeout: 60000 }, async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'kalakriti-test-'));
  const port = 32000 + Math.floor(Math.random() * 10000);
  const base = `http://127.0.0.1:${port}`;
  const stateFile = path.join(directory, 'state.json');
  let child: ChildProcess;
  let logs = '';
  const start = async () => {
    child = spawn(process.execPath, ['--import', 'tsx', 'server.ts'], { env: { ...process.env, PORT: String(port), NODE_ENV: 'production', DEMO_MODE: 'true', DEMO_DATA_FILE: stateFile }, stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout?.on('data', data => { logs += data; });
    child.stderr?.on('data', data => { logs += data; });
    for (let attempt = 0; attempt < 100; attempt++) {
      try { if ((await fetch(`${base}/api/health`)).ok) return; } catch {}
      if (child.exitCode !== null) throw new Error(logs);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error(`Server failed to start: ${logs}`);
  };
  const stop = async () => {
    if (child && child.exitCode === null) { const exited = new Promise(resolve => child.once('exit', resolve)); child.kill(); await exited; }
  };
  const request = async (route: string, method = 'GET', body?: unknown) => {
    const response = await fetch(`${base}${route}`, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, data: await response.json() };
  };
  let socket: WebSocket | undefined;
  try {
    await start();
    assert.equal((await request('/api/state')).data.demoMode, true);
    const connected = new Promise<any>(resolve => {
      socket = new WebSocket(`ws://127.0.0.1:${port}/ws`);
      socket.once('message', message => resolve(JSON.parse(String(message))));
    });
    assert.equal((await connected).type, 'state:init');
    for (const [index, seed] of INITIAL_ORDERS.entries()) {
      const createdEvent = new Promise<any>(resolve => socket!.once('message', message => resolve(JSON.parse(String(message)))));
      const order = { ...seed, id: `KK-test-${index}`, totalPrice: 0 };
      const created = await request('/api/orders', 'POST', order);
      assert.equal(created.status, 201);
      assert.ok(created.data.order.totalPrice > 0, 'server calculates the price');
      assert.equal((await createdEvent).order.id, order.id);
      assert.equal((await request('/api/orders', 'POST', order)).status, 200, 'retry is idempotent');
    }
    assert.equal((await request('/api/state')).data.orders.length, INITIAL_ORDERS.length + 3);
    assert.equal((await request('/api/orders', 'POST', {})).status, 400);
    // Simulate disk failure and ensure the server does not claim or retain a save.
    await mkdir(`${stateFile}.tmp`);
    assert.equal((await request('/api/orders', 'POST', { ...INITIAL_ORDERS[0], id: 'KK-failed-write' })).status, 500);
    assert.equal((await request('/api/state')).data.orders.some((o: any) => o.id === 'KK-failed-write'), false);
    await rmdir(`${stateFile}.tmp`);
    assert.equal((await request('/api/orders/KK-test-0', 'PATCH', { progressStep: 1 })).status, 400);
    assert.equal((await request('/api/orders/KK-test-0', 'PATCH', { status: 'active', progressStep: 0 })).status, 200);
    assert.equal((await request('/api/orders/KK-test-0', 'PATCH', { progressStep: 2 })).data.order.progressStep, 2);
    assert.equal((await request('/api/orders/KK-test-0', 'PATCH', { status: 'declined' })).status, 400);
    assert.equal((await request('/api/orders/KK-test-1', 'PATCH', { status: 'declined' })).status, 200);
    const chat = await request('/api/chat/KK-test-0/messages', 'POST', { senderRole: 'customer', sourceLanguage: 'English', text: 'Can we keep the motif border slightly wider?', targetLanguages: ['Hindi', 'Tamil'] });
    assert.equal(chat.status, 201);
    assert.ok(chat.data.message.translations.Tamil);
    assert.ok(chat.data.message.translations.Hindi);
    assert.equal((await request('/api/chat/missing/messages', 'POST', { senderRole: 'customer', text: 'hello' })).status, 404);
    assert.equal((await request('/api/gemini/translate', 'POST', { text: 'unprepared text', sourceLanguage: 'English', targetLanguage: 'Tamil' })).status, 422);
    assert.equal((await request('/api/gemini/design-brief', 'POST', { garmentType: 'Kurti', artFormName: 'Chikankari', placement: 'Full Body' })).data.demo, true);
    assert.equal((await request('/api/gemini/voice-instruction', 'POST', { transcript: 'Hello' })).data.engine, 'browser');
    assert.equal((await request('/api/unknown')).status, 404);
    assert.equal(JSON.parse(await readFile(stateFile, 'utf8')).orders.length, INITIAL_ORDERS.length + 3);
    socket?.close(); socket = undefined;
    await stop(); await start();
    const restored = (await request('/api/state')).data;
    assert.equal(restored.orders.find((o: any) => o.id === 'KK-test-0').progressStep, 2);
    assert.equal(restored.messagesByOrder['KK-test-0'].length, 1);
    const reconnected = await new Promise<any>(resolve => {
      socket = new WebSocket(`ws://127.0.0.1:${port}/ws`);
      socket.once('message', message => resolve(JSON.parse(String(message))));
    });
    assert.equal(reconnected.orders.length, INITIAL_ORDERS.length + 3);
    const resetEvent = new Promise<any>(resolve => socket!.once('message', message => resolve(JSON.parse(String(message)))));
    assert.equal((await request('/api/demo/reset', 'POST')).data.orders.length, INITIAL_ORDERS.length);
    assert.equal((await resetEvent).type, 'state:init');
    await stop(); await start();
    assert.equal((await request('/api/state')).data.orders.length, INITIAL_ORDERS.length);
  } finally { socket?.close(); await stop(); }
});
