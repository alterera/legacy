"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiUrl, readApiError } from "@/lib/server/api";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  clearSessionCookies,
  setSessionCookies,
  type TokenPair,
} from "@/lib/server/session";

export interface LoginState {
  error?: string;
  email?: string;
}

/** Only same-app paths are allowed as a post-login destination. */
function safeNext(value: FormDataEntryValue | null): string {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter your email and password.", email };
  }

  let response: Response;
  try {
    response = await fetch(apiUrl("auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    return { error: "Can't reach the Alterera API. Try again in a moment.", email };
  }

  if (response.status === 401) {
    return { error: "That email and password don't match.", email };
  }
  if (response.status === 429) {
    return { error: "Too many attempts. Wait a minute and try again.", email };
  }
  if (!response.ok) {
    return { error: await readApiError(response), email };
  }

  const { data } = (await response.json()) as { data: TokenPair };
  setSessionCookies(await cookies(), data);

  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  const jar = await cookies();
  const refreshToken = jar.get(REFRESH_COOKIE)?.value;
  const accessToken = jar.get(ACCESS_COOKIE)?.value;

  if (refreshToken && accessToken) {
    // Revoke the refresh token; sign out locally even if the API is unreachable.
    await fetch(apiUrl("auth/logout"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    }).catch(() => undefined);
  }

  clearSessionCookies(jar);
  redirect("/login");
}
