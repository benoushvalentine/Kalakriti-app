import { BROWSER_STATE_KEY, createBrowserDemoStore, type DemoState } from "./browserDemo";

let browserStore: ReturnType<typeof createBrowserDemoStore> | null = null;
const changeEvent = "kalakriti:demo-change";
export function subscribeBrowserState(listener: (state: DemoState, reset: boolean) => void) {
  let resetId = browserStore?.read().resetId;
  const local = (event: Event) => {
    const detail = (event as CustomEvent).detail;
    resetId = detail.state.resetId;
    listener(detail.state, detail.reset);
  };
  const otherTab = (event: StorageEvent) => {
    if (event.key !== BROWSER_STATE_KEY || !event.newValue) return;
    try {
      // An event may wait behind another tab's write. Read the latest snapshot.
      const next = browserStore?.read();
      if (!next) return;
      const reset = resetId !== undefined && next.resetId !== resetId;
      resetId = next.resetId;
      listener(next, reset);
    } catch { /* The next save or reload reports invalid storage. */ }
  };
  window.addEventListener(changeEvent, local);
  window.addEventListener("storage", otherTab);
  return () => { window.removeEventListener(changeEvent, local); window.removeEventListener("storage", otherTab); };
}
async function browserResponse(url: string, options: RequestInit) {
  // Serialize mutations across same-origin tabs when the browser supports Web Locks.
  if (navigator.locks) return navigator.locks.request("kalakriti-demo-state", () => browserStore!.handle(url, options));
  return browserStore!.handle(url, options);
}
export async function appFetch(url: string, options: RequestInit = {}): Promise<Response> {
  if (browserStore) return browserResponse(url, options);
  const response = await fetch(url, { ...options, signal: options.signal ?? AbortSignal.timeout(20000) });
  if (url === "/api/state" && response.ok) {
    const initial = await response.clone().json();
    if (initial.storage === "browser") {
      browserStore = createBrowserDemoStore(window.localStorage, (state, reset) => {
        window.dispatchEvent(new CustomEvent(changeEvent, { detail: { state, reset } }));
      });
      return browserResponse(url, options);
    }
  }
  return response;
}
export async function api<T = any>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await appFetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status}). Please try again.`);
  return data;
}
