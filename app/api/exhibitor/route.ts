import { NextResponse } from "next/server";
import {
  EXHIBITOR_FIELDS,
  normaliseWebsite,
  validateExhibitor,
  type ExhibitorValues,
} from "@/lib/exhibitor";

/**
 * Exhibitor expression-of-interest endpoint.
 *
 * Submissions are validated, then forwarded as JSON to EXHIBITOR_WEBHOOK_URL
 * (Google Apps Script, Zapier/Make, a form backend or the team's own API).
 * If EXHIBITOR_WEBHOOK_SECRET is set it is sent as a Bearer token so the
 * receiver can reject anything that did not come from this site.
 *
 * Protection appropriate to a single form on a static site:
 *  - JSON only, 16 KB limit, same-origin check
 *  - honeypot field and a minimum fill time (bots get a silent "ok")
 *  - per-IP rate limit (in-memory: per server instance — use a shared store
 *    such as Upstash/Redis if the site runs on many serverless instances)
 *
 * Personal data is never logged in production. Without a webhook:
 *  - development → the submission is printed to the console for testing
 *  - production  → 503, and the form tells the visitor nothing was sent
 */

const MAX_BYTES = 16_000;
const MIN_FILL_MS = 3_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): number | null {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return Math.ceil((WINDOW_MS - (now - recent[0])) / 1000);
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return null;
}

function json(body: unknown, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json({ ok: false, message: "Unsupported content type." }, 415);
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json({ ok: false, message: "Cross-origin request blocked." }, 403);
    } catch {
      return json({ ok: false, message: "Invalid origin." }, 403);
    }
  }

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return json({ ok: false, message: "Submission is too large." }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  // Bots: filled the hidden field, or submitted faster than a person could.
  const elapsed = Number(body._t);
  if ((typeof body._hp === "string" && body._hp.trim() !== "") || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) {
    return json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  const retryAfter = rateLimited(ip, Date.now());
  if (retryAfter !== null) {
    return json({ ok: false, message: "Too many submissions." }, 429, { "Retry-After": String(retryAfter) });
  }

  const values = Object.fromEntries(
    EXHIBITOR_FIELDS.map((field) => [field.name, typeof body[field.name] === "string" ? String(body[field.name]).trim() : ""]),
  ) as ExhibitorValues;

  const errors = validateExhibitor(values);
  if (Object.keys(errors).length > 0) return json({ ok: false, errors }, 422);

  const submission = {
    type: "nvisionx27-exhibitor-eoi",
    submittedAt: new Date().toISOString(),
    ...values,
    website: normaliseWebsite(values.website),
    consent: values.consent === "yes",
  };

  const webhook = process.env.EXHIBITOR_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[exhibitor] EXHIBITOR_WEBHOOK_URL not set — development submission:", submission);
      return json({ ok: true, dev: true });
    }
    return json({ ok: false, message: "Exhibitor submissions are not connected yet." }, 503);
  }

  try {
    const secret = process.env.EXHIBITOR_WEBHOOK_SECRET;
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { Authorization: `Bearer ${secret}` } : {}),
      },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook responded with status ${response.status}`);
  } catch (error) {
    // Log the failure only — never the submission contents.
    console.error("[exhibitor] Forwarding failed:", error instanceof Error ? error.message : "unknown error");
    return json({ ok: false, message: "Could not record the submission." }, 502);
  }

  return json({ ok: true });
}
