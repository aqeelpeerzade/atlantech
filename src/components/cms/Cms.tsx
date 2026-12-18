"use client";

/**
 * Admin content in the browser.
 *
 *   <CmsProvider settings={…}>      (app/layout.tsx)  site-wide: loads the latest content once per visit
 *     <CmsPage slug="contact" content={…}>            one page: its texts, built at build time
 *       <T k="hero.title" />                          one text of that page
 *       <CmsImg k="about.image" alt="…" />            one image of that page
 *       <Setting name="email" />                      one value from Settings
 *
 * Pages are built with the admin's content of that moment (lib/cms/server.ts), so the HTML already has
 * the right text. When a page opens, the provider asks the backend for the latest content
 * (GET /api/public/site) and every <T> updates: a change saved in the admin shows on the next page load,
 * without a new build. If the backend cannot be reached, the built text stays.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CmsSite, SiteSettings } from "@/lib/cms/server";
import { lookup, shape, type CmsObject } from "@/lib/cms/shape";
import { browserApiBase, cmsImageUrl } from "@/lib/cms/urls";

// ---------------------------------------------------------------------------
// Site: latest content from the backend + settings
// ---------------------------------------------------------------------------

interface SiteValue {
  /** Latest content from the backend (null until loaded, or when it cannot be reached). */
  live: CmsSite | null;
  settings: SiteSettings;
}

const SiteContext = createContext<SiteValue | null>(null);

// One request per page view, shared by everything on the page.
let siteRequest: Promise<CmsSite | null> | null = null;
function loadSite(): Promise<CmsSite | null> {
  siteRequest ??= fetch(`${browserApiBase()}/api/public/site`, { cache: "no-store" })
    .then((res) => (res.ok ? (res.json() as Promise<CmsSite>) : null))
    .catch(() => null)
    .finally(() => {
      // Ask again after a client-side navigation, so edits made meanwhile show too.
      setTimeout(() => (siteRequest = null), 0);
    });
  return siteRequest;
}

export function CmsProvider({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  const [live, setLive] = useState<CmsSite | null>(null);

  useEffect(() => {
    let active = true;
    loadSite().then((data) => active && data && setLive(data));
    return () => {
      active = false;
    };
  }, []);

  const value: SiteValue = { live, settings: live?.settings ? shape(settings, live.settings) : settings };
  return (
    <SiteContext.Provider value={value}>
      <LiveHead />
      {children}
    </SiteContext.Provider>
  );
}

/** Website settings (latest from the admin, else the built ones). */
export function useSettings(): SiteSettings {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSettings must be used inside <CmsProvider>.");
  return site.settings;
}

/** One value from Settings as text, e.g. <Setting name="email" />. */
export function Setting({ name }: { name: keyof SiteSettings }) {
  return <>{useSettings()[name]}</>;
}

/** The contact e-mail from Settings, as a mailto link. */
export function EmailLink(props: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { email } = useSettings();
  return (
    <a href={`mailto:${email}`} {...props}>
      {email}
    </a>
  );
}

// ---------------------------------------------------------------------------
// Page: the texts of one page
// ---------------------------------------------------------------------------

const PageContext = createContext<CmsObject | null>(null);

/**
 * Wraps a page. `content` = the page's texts at build time (admin values over src/content/pages/<slug>.json).
 * The latest values from the backend replace them after load.
 */
export function CmsPage({ slug, content, children }: { slug: string; content: CmsObject; children: ReactNode }) {
  const site = useContext(SiteContext);
  const fresh = site?.live?.pages?.[slug];
  return (
    <PageContext.Provider value={fresh ? shape(content, fresh) : content}>
      <LiveSeo slug={slug} />
      {children}
    </PageContext.Provider>
  );
}

/**
 * The page's title and description: the latest from the admin (SEO menu; home: Settings → SEO), so an
 * SEO change shows in the browser and to Google without a new build. Link previews (WhatsApp, LinkedIn)
 * read the built HTML and change with the next build.
 */
function LiveSeo({ slug }: { slug: string }) {
  const site = useContext(SiteContext);
  const seo = site?.live?.seo?.[slug];
  const settings = site?.live?.settings;
  const title = seo?.title?.trim() || (slug === "home" ? settings?.seoTitle?.trim() : "") || "";
  const description = seo?.description?.trim() || (slug === "home" ? settings?.seoDescription?.trim() : "") || "";

  useEffect(() => {
    if (title) document.title = title;
    if (description) document.head.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [slug, title, description]);

  return null;
}

/** The whole content of the current page (for client components that render lists). */
export function usePageContent<T extends CmsObject = CmsObject>(): T {
  const page = useContext(PageContext);
  if (!page) throw new Error("usePageContent must be used inside <CmsPage>.");
  return page as T;
}

/** A text of the current page, e.g. usePageText("hero.title"). */
export function usePageText(k: string): string {
  const value = lookup(usePageContent(), k);
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

/**
 * A text of the current page. `k` is its place in the page's content file ("hero.title",
 * "services.items.2.text"). Line breaks in the text become <br> when `lines` is set.
 */
export function T({ k, lines }: { k: string; lines?: boolean }) {
  const text = usePageText(k);
  if (!lines || !text.includes("\n")) return <>{text}</>;
  const parts = text.split("\n");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

/**
 * A heading with a coloured part: the texts `k`, `kAccent` (coloured) and `kAfter`, e.g. k="hero.title"
 * reads hero.title, hero.titleAccent and hero.titleAfter. Empty parts are left out with their space.
 * `breakBefore` puts the coloured part on its own line.
 */
export function Accent({ k, className, breakBefore }: { k: string; className?: string; breakBefore?: boolean }) {
  const before = usePageText(k);
  const accent = usePageText(`${k}Accent`);
  const after = usePageText(`${k}After`);
  return (
    <>
      {before}
      {before && accent && (breakBefore ? <br /> : " ")}
      {accent && <span className={className}>{accent}</span>}
      {after && (before || accent) && " "}
      {after}
    </>
  );
}

/** An image of the current page that the admin can replace. Same props as <img>, plus `k`. */
export function CmsImg({ k, alt, altKey, ...rest }: { k: string; altKey?: string } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const src = cmsImageUrl(usePageText(k));
  const altText = usePageText(altKey ?? "") || alt;
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt={altText ?? ""} {...rest} /> : null;
}

// ---------------------------------------------------------------------------
// <head>: favicon (every page) from Settings, kept up to date in the browser
// ---------------------------------------------------------------------------

function LiveHead() {
  const site = useContext(SiteContext);
  const favicon = site?.live?.settings?.favicon?.trim();

  useEffect(() => {
    if (!favicon) return;
    const href = cmsImageUrl(favicon);
    if (!href) return;
    // Edit the existing tags in place: Next.js keeps them and would put back any that are removed.
    const apply = () => {
      const links = document.head.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]');
      links.forEach((link) => {
        if (link.getAttribute("href") !== href) link.setAttribute("href", href);
        link.removeAttribute("sizes");
        link.removeAttribute("type");
      });
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true });
    return () => observer.disconnect();
  }, [favicon]);

  return null;
}
