/**
 * Browser-side calls to the Alterera API, through this app's /api/wa forwarder.
 * On a 401 it refreshes the session once (shared by all requests in flight)
 * and retries; if that fails, it sends the user to /login.
 */

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

let refreshing: Promise<boolean> | null = null;

function refreshSession(): Promise<boolean> {
  refreshing ??= fetch("/api/session/refresh", { method: "POST" })
    .then((response) => response.ok)
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

function goToLogin() {
  const next = window.location.pathname + window.location.search;
  // A full page load on purpose: it drops all cached data from the old session.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`/login?next=${encodeURIComponent(next)}`);
}

async function errorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { message?: string | string[] };
    if (Array.isArray(body.message)) return body.message.join(", ");
    if (body.message) return body.message;
  } catch {
    // ignore
  }
  return `Request failed (${response.status})`;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  headers?: Record<string, string>;
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = `/api/wa/${path.replace(/^\/+/, "")}`;
  const init: RequestInit = {
    method: options.method ?? "GET",
    headers: {
      ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  };

  let response = await fetch(url, init);

  if (response.status === 401) {
    await refreshSession();
    // Retry even if this refresh failed: it may have lost a race with another
    // tab, whose fresh cookies are now in the jar.
    response = await fetch(url, init);
    if (response.status === 401) {
      goToLogin();
      throw new ApiError("Your session has expired. Please sign in again.", 401);
    }
  }

  if (!response.ok) {
    throw new ApiError(await errorMessage(response), response.status);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

/** Unwraps the API's `{ data }` envelope. */
export async function apiData<T>(path: string, options?: RequestOptions): Promise<T> {
  const { data } = await api<{ data: T }>(path, options);
  return data;
}
