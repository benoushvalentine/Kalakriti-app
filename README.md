# Kalakriti-app

A shared customer–artisan workspace for exploring Indian crafts, customizing pieces, sending requests, chatting and tracking workshop progress.

## Run

Use Node.js 22.12+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Demo mode is enabled by default and needs no API key. Optional settings can be copied from `.env.example` to `.env.local`.

For a production preview with the API and live sync:

```sh
npm run build
npm start
```

Use this full server for presentations; `npm run preview` serves only the frontend and has no order/chat API.

## Five-minute walkthrough

1. In Explore Crafts, select **Lucknowi Chikankari** and click Customize.
2. Choose **Indian Ethnic Wear → Kurti**, then Pure Cotton White and a motif placement.
3. Click **Generate Styling & Artisan Spec** for prepared demo guidance. Optionally upload an image under 4 MB and adjust its overlay. The image preview is a manual illustration, not a fitted virtual try-on.
4. Confirm the design to see the calculated wage/material breakdown, then send the request. Wait for the saved confirmation.
5. Open the artisan view from the confirmation. Accept the incoming request and set **Handcrafting in Progress**.
6. Open its chat and send one of the prepared update buttons. View the message in Hindi or Tamil.
7. Switch to Order History to see the same progress and reply with a prepared customer phrase. You can also open this page in a second browser tab to show live updates.
8. Use **Reset demo → Reset workspace** to restore the three sample orders. Reset affects every connected tab.

Repeat with Kutchi mirror earrings or a Kashmiri denim jacket to show the catalogue and previews. Prepared translations cover **English, Hindi and Tamil**; use one of those languages for the translation demonstration.

## What is real and what is simulated

- Order creation, acceptance/decline, price calculation, chat delivery, live updates and local persistence work through the Express/WebSocket server.
- Styling briefs and phrase translations are prepared examples in demo mode. Free text is delivered as written; unsupported translations preserve the original rather than inventing a translation.
- Customer and artisan modes use shared sample profiles, with all demo orders visible. This prototype does not have authentication, payments, actual artisan dispatch or shipping.
- Photo previews and their adjustments are saved with each request. Drafts stay intact while switching views in the same tab; refreshing resets the unfinished studio draft.
- Voice recording needs browser microphone support/permission. Playback uses installed browser/device voices in demo mode; the text remains available if no suitable voice exists.
- State is written atomically to `.data/demo-state.json`. Restarting preserves it. Use one server process and a writable persistent disk; this local prototype is not configured for multiple backend instances.

## Vercel demo deployment

The Vercel project uses the Vite preset, `npm run build`, and output directory `dist` (configured in `vercel.json`). The `api/state.ts` function serves the seed state and selects **browser demo storage**. No Express process or writable server filesystem is required for the hosted demo.

On Vercel, orders, messages and photo previews are saved in this browser's local storage. Tabs of the same site and browser profile sync through storage events. Refreshing keeps the demo state; clearing site data removes it. Different devices, browser profiles and deployment domains have separate workspaces. The workspace banner identifies this mode. Only `/api/state` is a hosted bootstrap endpoint; demo mutations and prepared AI examples run in the browser. This hosted mode does not use a Gemini key.

For shared orders across different devices, use the full Express server with persistent storage or connect a shared hosted database. Do not use function memory or `/tmp` as durable shared storage. The local server mode still uses its original disk persistence and WebSocket sync.

## Optional live AI

Set `DEMO_MODE=false` and `GEMINI_API_KEY` in `.env.local`, then restart. `GEMINI_MODEL` and `GEMINI_TTS_MODEL` can override the existing model defaults with IDs available to your account. Live AI needs a network connection and an available model; it is not required or verified by the deterministic demo tests. Reset is disabled outside demo mode.

## Checks

```sh
npm run lint
npm run build
npm test
```

The integration test uses a temporary data file and its own server port. It checks three craft/item requests, server-calculated prices, idempotent retries, validation, acceptance/decline, progress, prepared translations, WebSocket events, persisted chats, restart/reconnect and reset. It does not change your demo workspace.
