"use client";

import { useRef, useState } from "react";
import { Accent, T, usePageContent } from "@/components/cms/Cms";
import type content from "@/content/pages/data-analytics-services.json";
import styles from "./page.module.css";

const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Testimonials carousel of the Data & Analytics page (texts: stories). */
export default function ClientStories() {
  const items = usePageContent<typeof content>().stories.items;
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);

  function go(step: number) {
    const next = (active + step + items.length) % items.length;
    setActive(next);
    // On mobile the cards sit in a horizontal scroller; bring the selected one into view.
    const track = trackRef.current;
    const card = track?.children[next] as HTMLElement | undefined;
    if (track && card && track.scrollWidth > track.clientWidth) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  }

  return (
    <>
      <div className={styles.storiesHead}>
        <h2 className={styles.title}>
          <Accent k="stories.title" className={styles.gradText} />
        </h2>
        <div className={styles.storiesNav}>
          <span className={styles.mono} aria-live="polite">
            {pad(active + 1)} / {pad(items.length)}
          </span>
          <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" aria-label="Next testimonial" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <ul className={styles.stories} ref={trackRef}>
        {items.map((s, i) => (
          <li key={i} className={`${styles.story}${i === active ? ` ${styles.storyActive}` : ""}`}>
            <span className={styles.quoteMark} aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>{s.quote}</blockquote>
            <div className={styles.author}>
              <span className={styles.avatar}>{initials(s.name)}</span>
              <span>
                <b>{s.name}</b>
                <small>{s.role}</small>
              </span>
            </div>
          </li>
        ))}
        <li className={styles.scorecard}>
          <small>
            <T k="stories.scoreLabel" />
          </small>
          <b>
            <T k="stories.scoreValue" />
          </b>
          <p>
            <T k="stories.scoreText" />
          </p>
          <strong>
            <T k="stories.scoreNote" />
          </strong>
        </li>
      </ul>
    </>
  );
}
