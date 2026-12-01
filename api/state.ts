import type { IncomingMessage, ServerResponse } from "node:http";
import { INITIAL_MESSAGES, INITIAL_ORDERS } from "../src/data/crafts.js";

// Vercel bootstrap for the hosted prototype. Mutable activity is stored per browser,
// never in ephemeral function memory or Vercel's read-only deployment filesystem.
export default function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "Method not allowed." }));
    return;
  }
  res.statusCode = 200;
  res.end(req.method === "HEAD" ? undefined : JSON.stringify({
    demoMode: true,
    storage: "browser",
    orders: INITIAL_ORDERS,
    messagesByOrder: INITIAL_MESSAGES,
  }));
}
