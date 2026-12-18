import "server-only";

/** Base URL of the Alterera API including /api/v1, e.g. https://api.alterera.net/api/v1 */
export function apiUrl(path: string): string {
  const base = process.env.API_URL;
  if (!base) {
    throw new Error("API_URL is not set. Copy .env.example to .env.local.");
  }
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

/** Pulls a readable message out of the API's error body ({ message, error }). */
export async function readApiError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { message?: string | string[] };
    if (Array.isArray(body.message)) return body.message.join(", ");
    if (body.message) return body.message;
  } catch {
    // Not JSON; fall through.
  }
  return `Request failed (${response.status})`;
}
