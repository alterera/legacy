/**
 * Media URLs, served from the Cloudflare R2 bucket "alterera".
 *
 * Every media path in the site is written as it appears under /public
 * (e.g. "/assets/videos/hero.mp4"). When NEXT_PUBLIC_MEDIA_BASE_URL is set,
 * the same path is requested from the bucket's public domain instead:
 *
 *   /assets/videos/hero.mp4  ->  https://media.alterera.net/assets/videos/hero.mp4
 *
 * So the object key inside the bucket is the path without the leading slash
 * ("assets/videos/hero.mp4"). Run `npm run media:upload` to copy
 * public/assets into the bucket with exactly those keys.
 *
 * With the variable unset (local dev without R2), files come from /public.
 */

const RAW_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "";
export const MEDIA_BASE_URL = RAW_BASE.replace(/\/+$/, "");

/** Absolute URL for a media path such as "/assets/icons/web.jpg". */
export function mediaUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return MEDIA_BASE_URL ? `${MEDIA_BASE_URL}${clean}` : clean;
}

export interface VideoMedia {
  src: string;
  poster: string;
}

function video(name: string, poster: string): VideoMedia {
  return {
    src: mediaUrl(`/assets/videos/${name}.mp4`),
    // A still image shown before the video loads and to visitors who
    // prefer reduced motion. Served from R2 like every other file.
    poster: mediaUrl(poster),
  };
}

/** Named videos used across the site. */
export const media = {
  about: video("test", "/assets/about/we.webp"),
  services: video("cubes", "/assets/backgrounds/ship.jpg"),
  industries: video("industry", "/assets/about/data-centre-girl.webp"),
} as const;
