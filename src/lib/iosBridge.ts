/**
 * Native iOS-Bridge für die GründerX-App (@capacitor/browser, @capacitor/app,
 * @capacitor/push-notifications, @capacitor-community/apple-sign-in, Web Share API).
 * Alle Funktionen fallen im regulären Webbrowser sicher und lautlos zurück.
 */
import { isGruenderXIosApp, initIosApp } from "./iosApp";
import { hapticLight, hapticSuccess } from "./haptics";

interface CapacitorBrowserPlugin {
  open?: (opts: { url: string; presentationStyle?: "fullscreen" | "popover"; toolbarColor?: string }) => Promise<void>;
  close?: () => Promise<void>;
}

interface CapacitorAppleSignInResponse {
  response?: {
    user?: string | null;
    email?: string | null;
    givenName?: string | null;
    familyName?: string | null;
    identityToken?: string | null;
    authorizationCode?: string | null;
  };
}

interface CapacitorAppleSignInPlugin {
  authorize?: (opts: {
    clientId: string;
    redirectURI: string;
    scopes?: string;
    state?: string;
    nonce?: string;
  }) => Promise<CapacitorAppleSignInResponse>;
}

type ListenerHandle = { remove?: () => Promise<void> | void };
type ListenerReturn = ListenerHandle | Promise<ListenerHandle> | void;

interface CapacitorAppPlugin {
  addListener?: (
    event: "appUrlOpen" | "appStateChange",
    cb: (data: { url?: string; isActive?: boolean }) => void,
  ) => ListenerReturn;
}

interface CapacitorPushPlugin {
  checkPermissions?: () => Promise<{ receive: "prompt" | "prompt-with-rationale" | "granted" | "denied" }>;
  requestPermissions?: () => Promise<{ receive: "prompt" | "prompt-with-rationale" | "granted" | "denied" }>;
  register?: () => Promise<void>;
  addListener?: (
    event: "registration" | "registrationError",
    cb: (data: { value?: string; error?: string }) => void,
  ) => ListenerReturn;
}

function safeAddListener(
  addFn: ((...args: any[]) => ListenerReturn) | undefined,
  event: string,
  cb: (data: any) => void,
  onHandle: (h: ListenerHandle) => void,
): void {
  if (typeof addFn !== "function") return;
  try {
    const res = addFn(event, cb);
    if (!res) return;
    // Natives Capacitor-8-Bridge-JS gibt { remove } synchron zurück; @capacitor/app gibt ein Promise zurück.
    void Promise.resolve(res)
      .then((handle) => {
        if (handle && typeof handle.remove === "function") {
          onHandle(handle);
        }
      })
      .catch(() => {
        /* ignore */
      });
  } catch {
    /* ignore */
  }
}

interface CapacitorWindow {
  Capacitor?: {
    Plugins?: {
      Browser?: CapacitorBrowserPlugin;
      App?: CapacitorAppPlugin;
      PushNotifications?: CapacitorPushPlugin;
      SignInWithApple?: CapacitorAppleSignInPlugin;
    };
  };
}

function getPlugins() {
  if (typeof window === "undefined") return null;
  return (window as unknown as CapacitorWindow).Capacitor?.Plugins ?? null;
}

let capturedIosOAuthReturn: { search: string; hash: string } | null = null;

/**
 * Sichert `?ios_oauth_return=1` inkl. `#access_token=...` oder `?code=...`,
 * bevor der Supabase-Client die URL im SFSafariViewController bereinigt.
 */
export function captureIosOAuthReturn(): void {
  if (typeof window === "undefined") return;
  try {
    const search = window.location.search || "";
    if (!search.includes("ios_oauth_return=1")) return;
    if (isGruenderXIosApp()) return;
    capturedIosOAuthReturn = {
      search,
      hash: window.location.hash || "",
    };
  } catch {
    /* ignore */
  }
}

export function getCapturedIosOAuthReturn(): { search: string; hash: string } | null {
  return capturedIosOAuthReturn;
}

/**
 * Öffnet externe URLs in der iOS-App im nativen SFSafariViewController
 * statt die WebView zu verlassen oder den Nutzer auszusperren.
 */
export async function openExternalInIosApp(url: string): Promise<boolean> {
  if (!isGruenderXIosApp()) return false;
  const browser = getPlugins()?.Browser;
  if (!browser?.open) return false;
  try {
    hapticLight();
    await browser.open({
      url,
      presentationStyle: "popover",
      toolbarColor: "#122b64",
    });
    return true;
  } catch {
    return false;
  }
}

export async function closeIosBrowser(): Promise<void> {
  if (!isGruenderXIosApp()) return;
  try {
    await getPlugins()?.Browser?.close?.();
  } catch {
    /* ignore */
  }
}

export function hasNativeAppleSignIn(): boolean {
  if (!isGruenderXIosApp()) return false;
  return typeof getPlugins()?.SignInWithApple?.authorize === "function";
}

async function generateNoncePair(): Promise<{ rawNonce: string; hashedNonce: string }> {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const rawNonce = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(rawNonce));
  const hashedNonce = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  return { rawNonce, hashedNonce };
}

export type NativeAppleSignInResult =
  | {
      status: "ok";
      identityToken: string;
      rawNonce: string;
      givenName?: string;
      familyName?: string;
    }
  | { status: "cancelled" }
  | { status: "unavailable" }
  | { status: "error"; message: string };

/**
 * Startet natives „Mit Apple anmelden“ über @capacitor-community/apple-sign-in.
 * Fällt mit `unavailable` sauber zurück, wenn Plugin oder Entitlement noch nicht aktiv sind.
 */
export async function signInWithAppleNative(): Promise<NativeAppleSignInResult> {
  if (!isGruenderXIosApp()) return { status: "unavailable" };
  const plugin = getPlugins()?.SignInWithApple;
  if (!plugin?.authorize) return { status: "unavailable" };

  try {
    const { rawNonce, hashedNonce } = await generateNoncePair();
    const res = await plugin.authorize({
      clientId: "de.gruenderx.app",
      redirectURI: `${window.location.origin}/auth`,
      scopes: "email name",
      nonce: hashedNonce,
    });
    const identityToken = res?.response?.identityToken;
    if (!identityToken) {
      return { status: "error", message: "Apple hat keinen gültigen Anmeldetoken zurückgegeben." };
    }
    return {
      status: "ok",
      identityToken,
      rawNonce,
      givenName: res.response?.givenName || undefined,
      familyName: res.response?.familyName || undefined,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err ?? "");
    const code = (err as { code?: unknown } | null)?.code;
    if (
      code === 1001 ||
      code === "1001" ||
      /cancel|abgebrochen|1001/i.test(msg)
    ) {
      return { status: "cancelled" };
    }
    if (/entitlement|not implemented|unimplemented|capability|1000/i.test(msg)) {
      return { status: "unavailable" };
    }
    return { status: "error", message: msg || "Apple-Anmeldung fehlgeschlagen." };
  }
}

/**
 * Natives iOS Share Sheet (navigator.share) mit sauberem Zwischenablage-Fallback im Browser.
 */
export async function shareNative(opts: {
  title: string;
  text?: string;
  url: string;
}): Promise<"shared" | "copied" | "cancelled"> {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      hapticLight();
      await navigator.share({ title: opts.title, text: opts.text, url: opts.url });
      return "shared";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return "cancelled";
    }
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(opts.url);
      hapticSuccess();
      return "copied";
    }
  } catch {
    /* ignore */
  }
  return "cancelled";
}

const PUSH_STATUS_KEY = "gx-ios-push-status";
const PUSH_TOKEN_KEY = "gx-ios-push-token";

export type IosPushStatus = "granted" | "denied" | "prompt" | "unsupported";

export async function getIosPushStatus(): Promise<IosPushStatus> {
  if (!isGruenderXIosApp()) return "unsupported";
  const push = getPlugins()?.PushNotifications;
  if (!push?.checkPermissions) return "unsupported";
  try {
    const res = await push.checkPermissions();
    if (res.receive === "granted") {
      try {
        localStorage.setItem(PUSH_STATUS_KEY, "granted");
      } catch {
        /* ignore */
      }
      return "granted";
    }
    if (res.receive === "denied") return "denied";
    return "prompt";
  } catch {
    return "unsupported";
  }
}

export async function requestIosPushNotifications(): Promise<{ status: IosPushStatus; token?: string }> {
  if (!isGruenderXIosApp()) return { status: "unsupported" };
  const push = getPlugins()?.PushNotifications;
  if (!push?.requestPermissions || !push?.register) return { status: "unsupported" };
  try {
    const perm = await push.requestPermissions();
    if (perm.receive !== "granted") {
      try {
        localStorage.setItem(PUSH_STATUS_KEY, perm.receive === "denied" ? "denied" : "prompt");
      } catch {
        /* ignore */
      }
      return { status: perm.receive === "denied" ? "denied" : "prompt" };
    }

    let token: string | undefined;
    try {
      token = await new Promise<string | undefined>((resolve) => {
        let done = false;
        const listenerHandles: ListenerHandle[] = [];
        const cleanupListeners = () => {
          listenerHandles.forEach((h) => {
            try {
              void Promise.resolve(h.remove?.()).catch(() => undefined);
            } catch {
              /* ignore */
            }
          });
          listenerHandles.length = 0;
        };
        const finish = (val?: string) => {
          if (done) return;
          done = true;
          cleanupListeners();
          resolve(val);
        };
        const timer = window.setTimeout(() => finish(undefined), 4000);
        safeAddListener(
          push.addListener?.bind(push),
          "registration",
          (data) => {
            window.clearTimeout(timer);
            if (data?.value) {
              try {
                localStorage.setItem(PUSH_TOKEN_KEY, String(data.value).slice(0, 12));
              } catch {
                /* ignore */
              }
            }
            finish(data?.value);
          },
          (h) => {
            if (done) void Promise.resolve(h.remove?.()).catch(() => undefined);
            else listenerHandles.push(h);
          },
        );
        safeAddListener(
          push.addListener?.bind(push),
          "registrationError",
          () => {
            window.clearTimeout(timer);
            finish(undefined);
          },
          (h) => {
            if (done) void Promise.resolve(h.remove?.()).catch(() => undefined);
            else listenerHandles.push(h);
          },
        );
        void Promise.resolve(push.register?.()).catch(() => {
          window.clearTimeout(timer);
          finish(undefined);
        });
      });
    } catch {
      /* APNs-Registrierung optional (z. B. Simulator) */
    }

    try {
      localStorage.setItem(PUSH_STATUS_KEY, "granted");
    } catch {
      /* ignore */
    }
    hapticSuccess();
    return { status: "granted", token };
  } catch {
    return { status: "unsupported" };
  }
}

export function getSavedIosPushTokenPreview(): string | null {
  try {
    return localStorage.getItem(PUSH_TOKEN_KEY);
  } catch {
    return null;
  }
}

async function handleIosOAuthCallbackUrl(rawUrl: string, navigate: (path: string) => void): Promise<void> {
  await closeIosBrowser();
  try {
    const normalized = rawUrl.replace(/^gruenderx:\/\//i, "https://gruenderx.local/");
    const parsed = new URL(normalized);
    const queryParams = parsed.searchParams;
    const hashParams = new URLSearchParams(parsed.hash.replace(/^#/, ""));

    const accessToken = hashParams.get("access_token") ?? queryParams.get("access_token");
    const refreshToken = hashParams.get("refresh_token") ?? queryParams.get("refresh_token");
    const code = queryParams.get("code") ?? hashParams.get("code");

    if (!accessToken && !code) {
      navigate("/auth?oauth_error=1");
      return;
    }

    const { ladeSupabase } = await import("@/integrations/supabase/lazy");
    const supabase = await ladeSupabase();

    if (accessToken && refreshToken) {
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
      if (error) {
        navigate("/auth?oauth_error=1");
        return;
      }
      hapticSuccess();
      navigate("/onboarding");
      return;
    }

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        navigate("/auth?oauth_error=1");
        return;
      }
      hapticSuccess();
      navigate("/onboarding");
    }
  } catch {
    navigate("/auth?oauth_error=1");
  }
}

/**
 * Verarbeitet Universal Links (https://gruenderx.de/...), OAuth-Rücksprünge (gruenderx://auth-callback)
 * und Custom-Scheme-Deep-Links (gruenderx://...) direkt im React Router und hält die Statusleiste nach App-Resume hell.
 */
export function attachIosDeepLinks(navigate: (path: string) => void): () => void {
  if (!isGruenderXIosApp()) return () => undefined;
  const app = getPlugins()?.App;
  if (!app?.addListener) return () => undefined;

  const handles: ListenerHandle[] = [];
  let active = true;

  const parseInternalTarget = (rawUrl: string): string | null => {
    try {
      if (rawUrl.startsWith("gruenderx://")) {
        const stripped = rawUrl.replace(/^gruenderx:\/\//i, "");
        return stripped.startsWith("/") ? stripped : `/${stripped}`;
      }
      const parsed = new URL(rawUrl);
      if (parsed.hostname === "gruenderx.de" || parsed.hostname === "www.gruenderx.de") {
        return `${parsed.pathname || "/"}${parsed.search}${parsed.hash}`;
      }
    } catch {
      return null;
    }
    return null;
  };

  safeAddListener(
    app.addListener.bind(app),
    "appUrlOpen",
    (event) => {
      if (!active || !event?.url) return;
      if (/^gruenderx:\/\/auth-callback/i.test(event.url)) {
        void handleIosOAuthCallbackUrl(event.url, navigate);
        return;
      }
      const target = parseInternalTarget(event.url);
      if (target) {
        hapticLight();
        navigate(target);
      }
    },
    (h) => {
      if (active) handles.push(h);
      else void Promise.resolve(h.remove?.()).catch(() => undefined);
    },
  );

  safeAddListener(
    app.addListener.bind(app),
    "appStateChange",
    (state) => {
      if (active && state?.isActive) {
        initIosApp();
      }
    },
    (h) => {
      if (active) handles.push(h);
      else void Promise.resolve(h.remove?.()).catch(() => undefined);
    },
  );

  return () => {
    active = false;
    handles.forEach((h) => {
      try {
        void Promise.resolve(h.remove?.()).catch(() => undefined);
      } catch {
        /* ignore */
      }
    });
  };
}

export function reloadIosApp(): void {
  hapticLight();
  window.location.reload();
}
