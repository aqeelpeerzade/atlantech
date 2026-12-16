const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Uploaded media lives on the CMS backend, not on the site origin. Strip any
 * `/api/...` suffix so `NEXT_PUBLIC_CMS_API_URL` can point at the API root.
 */
const CMS_ORIGIN = (process.env.NEXT_PUBLIC_CMS_API_URL ?? "http://localhost:4000")
  .replace(/\/api(\/.*)?$/, "")
  .replace(/\/+$/, "");

export function asset(path: string): string {
  if (path.startsWith("/uploads/")) {
    return `${CMS_ORIGIN}${path}`;
  }
  return `${BASE_PATH}${path}`;
}
