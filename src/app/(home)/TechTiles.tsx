"use client";

import { useState, type CSSProperties } from "react";
import { usePageContent } from "@/components/cms/Cms";
import { cmsImageUrl } from "@/lib/cms/urls";
import type content from "@/content/pages/home.json";
import styles from "./page.module.css";

type Tech = { icon: string; image: string; imageAlt: string; title: string; desc: string };

/** The technology tiles of the home page (texts: technologies.items), in two columns: 1st, 3rd, 5th… and 2nd, 4th, 6th…. */
export default function TechTiles() {
  const items: Tech[] = usePageContent<typeof content>().technologies.items.map((t) => ({
    icon: t.iconImage,
    image: t.image,
    imageAlt: t.imageAlt || t.title,
    title: t.title,
    desc: t.text,
  }));
  const columns = [0, 1].map((c) => items.filter((_, i) => i % 2 === c));
  const [hovered, setHovered] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);

  const all = columns.flat();
  const shown = hovered ?? active ?? all[0].title;

  return (
    <>
      <div className={`${styles.techImage} ${styles.reveal}`} data-reveal>
        {all.map((item, i) => (
          <img
            key={item.title}
            src={cmsImageUrl(item.image)}
            alt={item.imageAlt}
            width={600}
            height={800}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            className={item.title === shown ? styles.techImageShown : undefined}
          />
        ))}
        <span className={styles.techImageLabel}>{shown}</span>
      </div>

      {columns.map((col, c) => (
        <div className={styles.techCol} key={c} onMouseLeave={() => setHovered(null)}>
          {col.map((item, i) => (
            <div
              key={item.title}
              className={`${styles.techCell} ${styles.reveal}`}
              data-reveal
              style={{ "--d": `${(c * 3 + i) * 90}ms` } as CSSProperties}
            >
              <button
                type="button"
                className={`${styles.techItem}${active === item.title ? ` ${styles.techActive}` : ""}`}
                aria-expanded={active === item.title}
                onMouseEnter={() => setHovered(item.title)}
                onFocus={() => setHovered(item.title)}
                onBlur={() => setHovered(null)}
                onClick={() => setActive((cur) => (cur === item.title ? null : item.title))}
              >
                <img src={cmsImageUrl(item.icon)} alt="" width={44} height={44} className={styles.techIcon}  loading="lazy" decoding="async" />
                <span>
                  <span className={styles.techItemTitle}>{item.title}</span>
                  <span className={styles.techItemDesc}>{item.desc}</span>
                </span>
              </button>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
