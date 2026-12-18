import { type NextRequest, NextResponse } from "next/server";

// Kept in sync with lib/server/session.ts (proxy can't import server-only modules).
const REFRESH_COOKIE = "wa_rt";

/**
 * Sends visitors without a session to /login. Whether the session is still
 * valid is decided by the API: an expired one surfaces as a 401 that the
 * client handles by refreshing or returning to /login.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.has(REFRESH_COOKIE)) {
    return NextResponse.next();
  }

  const login = new URL("/login", request.url);
  const next = request.nextUrl.pathname + request.nextUrl.search;
  if (next !== "/") login.searchParams.set("next", next);
  return NextResponse.redirect(login);
}

export const config = {
  // Everything except the login page, our own API routes, Next internals and static files.
  matcher: ["/((?!login|api/|_next/|brand/|icon\\.png|favicon\\.ico|robots\\.txt).*)"],
};
