"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/**
 * Cloudflare Turnstile widget (spam protection for forms).
 *
 * Usage:
 *   const captchaRef = useRef<TurnstileHandle>(null);
 *   const [captchaToken, setCaptchaToken] = useState("");
 *   <Turnstile ref={captchaRef} onVerify={setCaptchaToken} />
 *   // on submit: if (!(await verifyTurnstile(captchaToken))) { ...stop... }
 *   // after submit: captchaRef.current?.reset(); setCaptchaToken("");
 *
 * The token is checked on the server by /api/verify-turnstile (uses TURNSTILE_SECRET_KEY).
 */

type TurnstileRenderOptions = {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "flexible" | "compact";
  callback?: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: TurnstileRenderOptions) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

export const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAG4fuDG_XqwBPbNX";

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error("Cloudflare Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

export type TurnstileHandle = { reset: () => void };

type Props = {
  /** Called with the token when solved, and with "" when it expires or errors. */
  onVerify: (token: string) => void;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "flexible" | "compact";
  className?: string;
};

const Turnstile = forwardRef<TurnstileHandle, Props>(function Turnstile(
  { onVerify, theme = "light", size = "flexible", className },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  onVerifyRef.current = onVerify;

  useEffect(() => {
    let cancelled = false;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme,
          size,
          callback: (token) => onVerifyRef.current(token),
          "expired-callback": () => onVerifyRef.current(""),
          "error-callback": () => onVerifyRef.current(""),
        });
      })
      .catch((err) => console.error(err));

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
    };
  }, [theme, size]);

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
      onVerifyRef.current("");
    },
  }));

  return <div ref={containerRef} className={className} />;
});

export default Turnstile;

/** Asks our server to confirm the Turnstile token with Cloudflare. Tokens are single-use. */
export async function verifyTurnstile(token: string): Promise<boolean> {
  if (!token) return false;
  try {
    const res = await fetch("/api/verify-turnstile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const data = await res.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
}
