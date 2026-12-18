import { type NextRequest, NextResponse } from "next/server";
import { apiUrl } from "@/lib/server/api";
import {
  REFRESH_COOKIE,
  setSessionCookies,
  type TokenPair,
} from "@/lib/server/session";

/** Swaps the refresh cookie for a new token pair (the API rotates refresh tokens). */
export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) {
    return NextResponse.json({ message: "Not signed in" }, { status: 401 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(apiUrl("auth/refresh"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ message: "Can't reach the Alterera API." }, { status: 502 });
  }

  if (!upstream.ok) {
    // Cookies are left alone: another tab may have just rotated the token and
    // written fresh ones. The client sends the user to /login, and signing in
    // again overwrites them.
    return NextResponse.json({ message: "Session expired" }, { status: 401 });
  }

  const { data } = (await upstream.json()) as { data: TokenPair };
  const response = NextResponse.json({ ok: true });
  setSessionCookies(response.cookies, data);
  return response;
}
