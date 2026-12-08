import { afterEach, describe, expect, it, vi } from "vitest";
import { attachIosDeepLinks } from "@/lib/iosBridge";

const origUA = navigator.userAgent;

function setUa(ua: string) {
  Object.defineProperty(navigator, "userAgent", {
    value: ua,
    configurable: true,
  });
}

describe("iOS Capacitor Bridge (White-Screen-Regression)", () => {
  afterEach(() => {
    setUa(origUA);
    delete (window as unknown as { Capacitor?: unknown }).Capacitor;
  });

  it("crasht nicht, wenn Capacitor 8 App.addListener synchron { remove } statt Promise zurückgibt", () => {
    setUa("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148 GruenderXApp-iOS/1.0");
    const listeners: Record<string, (data: unknown) => void> = {};
    const removeSpy = vi.fn();

    // Exaktes Verhalten von native-bridge.js + JSExport.swift in Capacitor 8:
    // addListener gibt synchron { remove } zurück (kein Promise, kein .then).
    (window as unknown as { Capacitor: unknown }).Capacitor = {
      Plugins: {
        App: {
          addListener: (event: string, cb: (data: unknown) => void) => {
            listeners[event] = cb;
            return { remove: removeSpy };
          },
        },
        StatusBar: {
          setStyle: () => Promise.resolve(),
          setOverlaysWebView: () => Promise.resolve(),
        },
      },
    };

    const navSpy = vi.fn();
    let cleanup: (() => void) | undefined;
    expect(() => {
      cleanup = attachIosDeepLinks(navSpy);
    }).not.toThrow();

    // Deep-Link via Custom-Scheme & Universal Link
    listeners.appUrlOpen?.({ url: "gruenderx://felix" });
    expect(navSpy).toHaveBeenCalledWith("/felix");

    listeners.appUrlOpen?.({ url: "https://gruenderx.de/dashboard?view=tools" });
    expect(navSpy).toHaveBeenCalledWith("/dashboard?view=tools");

    // Resume-Event bleibt stabil
    expect(() => listeners.appStateChange?.({ isActive: true })).not.toThrow();

    // Cleanup ruft remove() auf, ohne zu werfen
    expect(() => cleanup?.()).not.toThrow();
  });

  it("funktioniert ebenfalls mit Promise-basiertem addListener und wirft auch bei kaputtem Plugin nicht", () => {
    setUa("Mozilla/5.0 (iPhone) GruenderXApp-iOS/1.0");
    const removeSpy = vi.fn().mockResolvedValue(undefined);
    (window as unknown as { Capacitor: unknown }).Capacitor = {
      Plugins: {
        App: {
          addListener: () => Promise.resolve({ remove: removeSpy }),
        },
      },
    };

    const cleanup = attachIosDeepLinks(vi.fn());
    expect(() => cleanup()).not.toThrow();

    // Defektes Plugin darf App niemals herunterreißen
    (window as unknown as { Capacitor: unknown }).Capacitor = {
      Plugins: {
        App: {
          addListener: () => {
            throw new Error("broken bridge");
          },
        },
      },
    };
    expect(() => attachIosDeepLinks(vi.fn())).not.toThrow();
  });
});
