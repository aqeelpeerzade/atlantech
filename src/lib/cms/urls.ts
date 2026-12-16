/**
 * Address of the admin backend, and image paths saved in the admin → addresses a browser can load.
 * No React and no Node-only code: used by pages, the build and browser components alike.
 */
import { asset } from "@/lib/asset";

/** The admin backend, e.g. https://atlantechglobal.com/atlantech-admin-api (NEXT_PUBLIC_CMS_API_URL). */
export const CMS_API_URL = (
  process.env.NEXT_PUBLIC_CMS_API_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

/**
 *   /api/uploads/x.jpg   → {backend}/api/uploads/x.jpg   (Media library)
 *   /images/x.webp       → /images/x.webp                 (a file of the website)
 *   https://…            → unchanged
 */
export function cmsImageUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("/api/")) return CMS_API_URL ? `${CMS_API_URL}${path}` : "";
  if (/^https?:\/\//.test(path)) return path;
  return asset(path);
}

/**
 * Where the browser asks the backend. When it is on the site's own domain, ask it on the address the
 * visitor is on (atlantechglobal.com or www.atlantechglobal.com): a same-origin request needs no CORS.
 */
export function browserApiBase(): string {
  if (typeof window === "undefined" || !CMS_API_URL) return CMS_API_URL;
  try {
    const url = new URL(CMS_API_URL);
    const bare = (host: string) => host.replace(/^www\./, "");
    if (bare(url.host) === bare(window.location.host)) return url.pathname.replace(/\/+$/, "");
  } catch {
    /* not a full URL: use it as it is */
  }
  return CMS_API_URL;
}
