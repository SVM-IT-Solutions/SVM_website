import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function POST(req: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("TURNSTILE_SECRET_KEY is not set");
    return NextResponse.json({ success: false, error: "captcha-not-configured" }, { status: 500 });
  }

  let token: unknown;
  try {
    ({ token } = await req.json());
  } catch {
    token = undefined;
  }
  if (typeof token !== "string" || !token || token.length > 2048) {
    return NextResponse.json({ success: false, error: "missing-token" }, { status: 400 });
  }

  const body = new URLSearchParams({ secret, response: token });
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip) body.append("remoteip", ip);

  try {
    const res = await fetch(VERIFY_URL, { method: "POST", body });
    const data = (await res.json()) as { success: boolean; "error-codes"?: string[] };
    return NextResponse.json(
      { success: Boolean(data.success), errors: data["error-codes"] ?? [] },
      { status: data.success ? 200 : 400 }
    );
  } catch (err) {
    console.error("Turnstile verification failed:", err);
    return NextResponse.json({ success: false, error: "verification-failed" }, { status: 502 });
  }
}
