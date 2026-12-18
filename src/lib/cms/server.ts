/**
 * Admin content read at BUILD time (npm run build), so the HTML files already carry what the admin
 * holds: page texts, contact details, titles, descriptions. Google reads these, and visitors see no
 * flash of old text. The browser loads the same content again when a page opens
 * (components/cms/Cms.tsx), so later admin changes show without a new build.
 *
 * Where the build reads from: CMS_BUILD_API_URL, else NEXT_PUBLIC_CMS_API_URL. When the backend cannot
 * be reached, every page builds with the texts of src/content (the website's own text).
 */
import type { Metadata } from "next";
import settingsDefaults from "@/content/settings.json";
import { shape, type CmsObject } from "./shape";
import { CMS_API_URL, cmsImageUrl } from "./urls";

export type SiteSettings = typeof settingsDefaults;
export interface PageSeo {
  title: string;
  description: string;
  ogImage: string;
}
/** GET /api/public/site */
export interface CmsSite {
  pages?: Record<string, CmsObject>;
  settings?: Record<string, string>;
  seo?: Record<string, PageSeo>;
}

const BUILD_API_URL = (process.env.CMS_BUILD_API_URL || CMS_API_URL).replace(/\/+$/, "");

let site: Promise<CmsSite | null> | undefined;

/** Loads /api/public/site once per build. */
export function getCmsSite(): Promise<CmsSite | null> {
  site ??= BUILD_API_URL
    ? fetch(`${BUILD_API_URL}/api/public/site`, { cache: "force-cache", signal: AbortSignal.timeout(10000) })
        .then((res) => (res.ok ? (res.json() as Promise<CmsSite>) : null))
        .catch(() => {
          console.warn(`[cms] ${BUILD_API_URL} not reachable – using the website's own texts.`);
          return null;
        })
    : Promise.resolve(null);
  return site;
}

/** A page's content: the admin's saved texts over the page's own texts (src/content/pages/<slug>.json). */
export async function getPageContent<T extends CmsObject>(slug: string, defaults: T): Promise<T> {
  return shape(defaults, (await getCmsSite())?.pages?.[slug]);
}

/** Site-wide settings (name, footer text, contact details, SEO defaults, favicon, share image). */
export async function getSiteSettings(): Promise<SiteSettings> {
  return shape(settingsDefaults, (await getCmsSite())?.settings);
}

/**
 * Metadata of a page: the SEO saved in the admin (SEO menu) wins, otherwise the page's own values.
 *   export const generateMetadata = () => pageMetadata("contact", { title: "Contact Us", description: "…" });
 * A page can give its share card its own text: openGraph: { title, description }. The admin has no field
 * for these, so they stay as the page gives them, and the share image stays the site's (or the SEO menu's).
 */
export async function pageMetadata(slug: string, fallback: Metadata): Promise<Metadata> {
  const seo = (await getCmsSite())?.seo?.[slug];
  const own = fallback.openGraph as { title?: string; description?: string } | undefined;
  if (!seo?.title && !seo?.description && !seo?.ogImage && !own) return fallback;
  const description = seo?.description || fallback.description;
  const ogDescription = own?.description || description;
  const image = seo?.ogImage ? cmsImageUrl(seo.ogImage) : "";
  // A page's openGraph replaces the site's (layout.tsx) as a whole, so start from the site's.
  const site = await siteOpenGraph();
  return {
    ...fallback,
    title: seo?.title ? { absolute: seo.title } : fallback.title,
    description,
    openGraph: {
      ...site,
      ...(own?.title ? { title: own.title } : {}),
      ...(ogDescription ? { description: ogDescription } : {}),
      ...(image ? { images: [{ url: image, alt: (await getSiteSettings()).siteName }] } : {}),
    },
    ...(own?.title
      ? { twitter: { card: "summary_large_image", title: own.title, ...(ogDescription ? { description: ogDescription } : {}) } }
      : {}),
  };
}

/**
 * The site's share card (layout.tsx). The share image points at a fixed address on the admin backend,
 * which always serves the image currently chosen in Settings: a new pick shows in link previews
 * without a new build.
 */
export async function siteOpenGraph() {
  const settings = await getSiteSettings();
  return {
    type: "website" as const,
    siteName: settings.siteName,
    locale: "en_IN",
    images: [{ url: fixedImage("share-image", settings.ogImage) || "/images/who-are-we.webp", width: 1600, height: 1200, alt: settings.siteName }],
  };
}

/** Address of a Settings image: the backend's fixed route when there is a backend, else the file itself. */
export function fixedImage(route: "share-image" | "favicon", value: string): string {
  return CMS_API_URL ? `${CMS_API_URL}/api/public/${route}` : value ? cmsImageUrl(value) : "";
}
