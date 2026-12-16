"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import styles from "./CookieBanner.module.css";

const STORAGE_KEY = "atl-cookie-consent";
const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000; // choice is remembered for 6 months
const OPEN_EVENT = "atl:open-cookie-preferences";
const SHOW_DELAY_MS = 2500; // banner appears 2.5 seconds after the page opens
const POLICY_HREF = "/privacy-policy/#cookies";

/** analytics = Google Analytics; performance = Mixpanel (clicks and session recordings). */
type Choice = { analytics: boolean; performance: boolean };
type Consent = Choice & { ts: number };

const ALL_ON: Choice = { analytics: true, performance: true };
const ESSENTIAL_ONLY: Choice = { analytics: false, performance: false };

declare global {
  interface Window {
    dataLayer?: unknown[];
    mixpanel?: {
      opt_in_tracking?: () => void;
      opt_out_tracking?: () => void;
    };
  }
}

/** The visitor's saved choice, or null if they have not chosen yet (or it is older than 6 months). */
function readConsent(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") as Partial<Consent> | null;
    if (!saved || typeof saved.analytics !== "boolean" || !saved.ts || Date.now() - saved.ts >= MAX_AGE_MS) return null;
    // Choices saved before "Performance" existed used one switch for both tools.
    return { analytics: saved.analytics, performance: saved.performance ?? saved.analytics, ts: saved.ts };
  } catch {
    return null;
  }
}

/** Same queue as the gtag snippet in layout.tsx (gtag.js needs the Arguments object, not an array). */
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Turns Google Analytics and Mixpanel on or off for this visitor. Never throws. */
function applyConsent(choice: Choice, previous: Consent | null) {
  try {
    gtag("consent", "update", { analytics_storage: choice.analytics ? "granted" : "denied" });
  } catch {}
  try {
    const mp = window.mixpanel;
    if (!choice.performance) mp?.opt_out_tracking?.();
    else if (previous && !previous.performance) mp?.opt_in_tracking?.(); // only if it was turned off before
  } catch {}
}

const CATEGORIES: { key: "essential" | keyof Choice; title: string; desc: string }[] = [
  {
    key: "essential",
    title: "Essential",
    desc: "These cookies are needed for the website to work properly, for example to remember your cookie choice and to protect our forms from spam. They are always on and cannot be switched off.",
  },
  {
    key: "analytics",
    title: "Analytics",
    desc: "These cookies help us count visits and see which pages are most useful, so we can improve our content. The information is collected in aggregate.",
  },
  {
    key: "performance",
    title: "Performance",
    desc: "These cookies help us understand how visitors use the site, such as clicks and anonymous session recordings, so we can make it faster and easier to use.",
  },
];

export default function CookieBanner() {
  const [showBar, setShowBar] = useState(false);
  const [choice, setChoice] = useState<Choice>(ALL_ON);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const saved = readConsent();
    if (saved) setChoice({ analytics: saved.analytics, performance: saved.performance });
    // First visit: show the notice after a short pause so it does not distract from the page loading.
    const timer = saved ? undefined : window.setTimeout(() => setShowBar(true), SHOW_DELAY_MS);

    // Footer "Cookies" link opens the preferences again.
    const open = () => {
      const current = readConsent();
      setChoice(current ? { analytics: current.analytics, performance: current.performance } : ALL_ON);
      dialog.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      window.clearTimeout(timer);
    };
  }, []);

  function save(next: Choice) {
    applyConsent(next, readConsent());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, ts: Date.now() }));
    } catch {}
    setChoice(next);
    setShowBar(false);
    dialog.current?.close();
  }

  function openPreferences() {
    setChoice(ALL_ON);
    dialog.current?.showModal();
  }

  return (
    <>
      {showBar && (
        <div className={styles.bar} role="region" aria-label="Cookie notice">
          <div className={styles.inner}>
            <p className={styles.text}>
              We use cookies to give you the best possible experience while you browse through our website. By continuing
              to use our website you implicitly agree to the usage of cookies on this site.{" "}
              <Link href={POLICY_HREF} className={styles.link}>
                Learn more
              </Link>
            </p>
            <div className={styles.actions}>
              <button type="button" className="btn btn-primary btn-small" onClick={() => save(ALL_ON)}>
                Accept All
              </button>
              <button type="button" className={`btn btn-small ${styles.prefBtn}`} onClick={openPreferences}>
                Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="cookie-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close(); // click on the dark backdrop
        }}
      >
        <div className={styles.dialogHead}>
          <h3 id="cookie-title" className={styles.title}>
            Your Cookie Preference
          </h3>
          <p className={styles.sub}>
            We use different types of cookies to improve your experience on our website. Switch on the categories you want
            to allow. To learn more, read our{" "}
            <Link href={POLICY_HREF} className={styles.dialogLink} onClick={() => dialog.current?.close()}>
              Cookie Policy
            </Link>
            .
          </p>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close">
            ×
          </button>
        </div>

        <div className={styles.dialogBody}>
          {CATEGORIES.map((category) => {
            const locked = category.key === "essential";
            const checked = locked ? true : choice[category.key as keyof Choice];
            return (
              <label key={category.key} className={`${styles.category} ${locked ? styles.locked : ""}`}>
                <span>
                  <b className={styles.catTitle}>
                    {category.title}
                    {locked && <span className={styles.always}>Always on</span>}
                  </b>
                  <span className={styles.catDesc}>{category.desc}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  className={styles.switch}
                  checked={checked}
                  disabled={locked}
                  aria-label={`${category.title} cookies`}
                  onChange={(event) =>
                    setChoice((prev) => ({ ...prev, [category.key]: event.target.checked }))
                  }
                />
              </label>
            );
          })}
        </div>

        <div className={styles.dialogFoot}>
          <button type="button" className="btn btn-outline btn-small" onClick={() => save(ESSENTIAL_ONLY)}>
            Use Essential Only
          </button>
          <button type="button" className="btn btn-primary btn-small" onClick={() => save(choice)}>
            Accept
          </button>
        </div>
      </dialog>
    </>
  );
}

/** Footer "Cookies" link: reopens the cookie preferences. */
export function CookieSettingsLink({ children }: { children: ReactNode }) {
  return (
    <button type="button" className={styles.footerLink} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {children}
    </button>
  );
}
