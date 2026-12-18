import "server-only";

/** Satisfied by both `await cookies()` and `NextResponse#cookies`. */
interface ResponseCookies {
  set(
    name: string,
    value: string,
    options: {
      httpOnly: boolean;
      sameSite: "lax";
      secure: boolean;
      path: string;
      maxAge: number;
    },
  ): unknown;
}

/** httpOnly cookies that hold the API tokens; the browser's JS never sees them. */
export const ACCESS_COOKIE = "wa_at";
export const REFRESH_COOKIE = "wa_rt";

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  /** Access token lifetime as the API reports it, such as "15m". */
  expiresIn?: string;
}

const REFRESH_MAX_AGE = 7 * 24 * 60 * 60;

const baseCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

/** "15m" → 900. Falls back to 15 minutes for anything unexpected. */
export function durationToSeconds(value: string | undefined): number {
  const match = /^(\d+)\s*([smhd])$/.exec(value?.trim() ?? "");
  if (!match) return 15 * 60;
  const amount = Number(match[1]);
  const unit = { s: 1, m: 60, h: 3600, d: 86400 }[match[2] as "s" | "m" | "h" | "d"];
  return amount * unit;
}

/**
 * Stores both tokens. The access cookie expires a minute before the token does,
 * so a missing access cookie is the signal to refresh.
 */
export function setSessionCookies(cookies: ResponseCookies, tokens: TokenPair) {
  const accessMaxAge = Math.max(durationToSeconds(tokens.expiresIn) - 60, 30);
  cookies.set(ACCESS_COOKIE, tokens.accessToken, { ...baseCookie, maxAge: accessMaxAge });
  cookies.set(REFRESH_COOKIE, tokens.refreshToken, { ...baseCookie, maxAge: REFRESH_MAX_AGE });
}

export function clearSessionCookies(cookies: ResponseCookies) {
  cookies.set(ACCESS_COOKIE, "", { ...baseCookie, maxAge: 0 });
  cookies.set(REFRESH_COOKIE, "", { ...baseCookie, maxAge: 0 });
}
