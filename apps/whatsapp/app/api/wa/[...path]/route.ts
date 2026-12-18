import { type NextRequest, NextResponse } from "next/server";
import { apiUrl } from "@/lib/server/api";
import { ACCESS_COOKIE } from "@/lib/server/session";

/**
 * Server-side forwarder from the browser to the Alterera API. It adds the
 * staff member's access token from the httpOnly cookie, so tokens never reach
 * client JavaScript. Only the routes this app uses are allowed through.
 */
const ID = "[A-Za-z0-9-]+";
const ALLOWED: Array<[method: string, pattern: RegExp]> = [
  ["GET", /^auth\/me$/],
  ["GET", /^whatsapp\/stats\/overview$/],
  ["GET", /^whatsapp\/conversations$/],
  ["GET", new RegExp(`^whatsapp/conversations/${ID}$`)],
  ["PATCH", new RegExp(`^whatsapp/conversations/${ID}$`)],
  ["POST", new RegExp(`^whatsapp/conversations/${ID}/(messages|read)$`)],
  ["GET", /^whatsapp\/messages$/],
  ["GET", /^whatsapp\/templates$/],
  ["POST", /^whatsapp\/templates\/sync$/],
  ["GET", new RegExp(`^whatsapp/templates/${ID}$`)],
];

async function forward(request: NextRequest, ctx: RouteContext<"/api/wa/[...path]">) {
  const { path } = await ctx.params;
  const target = path.join("/");

  if (!ALLOWED.some(([method, pattern]) => method === request.method && pattern.test(target))) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!accessToken) {
    // The client refreshes the session and retries (see lib/client/api.ts).
    return NextResponse.json(
      { message: "Session expired", code: "session_expired" },
      { status: 401 },
    );
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    Accept: "application/json",
  };
  const idempotencyKey = request.headers.get("idempotency-key");
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;

  let body: string | undefined;
  if (request.method !== "GET") {
    body = await request.text();
    if (body) headers["Content-Type"] = "application/json";
  }

  let upstream: Response;
  try {
    upstream = await fetch(apiUrl(target) + request.nextUrl.search, {
      method: request.method,
      headers,
      body: body || undefined,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { message: "Can't reach the Alterera API." },
      { status: 502 },
    );
  }

  const text = await upstream.text();
  return new NextResponse(text || null, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "application/json" },
  });
}

export const GET = forward;
export const POST = forward;
export const PATCH = forward;
