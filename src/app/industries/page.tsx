import Link from "next/link";
import type { ReactNode } from "react";
import { CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/industries.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("industries", {
    title: "Industries We Serve",
    description:
      "Technology built for your industry. Atlantech Global combines AI, cloud, data, engineering and digital transformation expertise for healthcare, enterprise SaaS, proptech, retail, financial services and manufacturing.",
    alternates: { canonical: "/industries/" },
  });

/* Small stroke icons on a 24x24 grid, styled via CSS. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons = {
  globe: (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </Icon>
  ),
  shieldCheck: (
    <Icon>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </Icon>
  ),
  shield: (
    <Icon>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
    </Icon>
  ),
  gear: (
    <Icon>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" />
    </Icon>
  ),
  hub: (
    <Icon>
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="12" cy="4" r="1.6" />
      <circle cx="4.5" cy="16.5" r="1.6" />
      <circle cx="19.5" cy="16.5" r="1.6" />
      <path d="M12 6v3.6M6 15.6l4-2.3M18 15.6l-4-2.3" />
    </Icon>
  ),
  checkCircle: (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </Icon>
  ),
  swap: (
    <Icon>
      <path d="M7 4L3 8l4 4M3 8h17M17 12l4 4-4 4M21 16H4" />
    </Icon>
  ),
  brain: (
    <Icon>
      <path d="M9 4a3 3 0 0 0-3 3v.5A3 3 0 0 0 4 10.5 3 3 0 0 0 5.5 13 3 3 0 0 0 7 17a3 3 0 0 0 5 1.5V5.5A2.5 2.5 0 0 0 9 4zM15 4a3 3 0 0 1 3 3v.5a3 3 0 0 1 2 3A3 3 0 0 1 18.5 13 3 3 0 0 1 17 17a3 3 0 0 1-5 1.5" />
    </Icon>
  ),
  arrow: (
    <Icon>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  ),
};

/** Icons of the trust strip, in order (texts: hero.trust). The last one is the purple item. */
const trustIcons = [icons.globe, icons.shieldCheck, icons.shield, icons.gear];
/** Colour and icon of the "How we help" cards, in order (texts: help.items). */
const pillarStyles = [
  { tone: "violet", icon: icons.swap },
  { tone: "indigo", icon: icons.brain },
];
/** Outcome cards whose dot is lit, by position. */
const litOutcomes = [false, true, true, false];

const pad = (n: number) => String(n).padStart(2, "0");

export default async function IndustriesPage() {
  const content = await getPageContent("industries", defaults);
  const capKeys = ["capability1", "capability2", "capability3", "capability4"] as const;
  const tagKeys = ["tag1", "tag2", "tag3", "tag4"] as const;

  return (
    <CmsPage slug="industries" content={content}>
      <div className={styles.page}>
        {/* ---------- Hero ---------- */}
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <span className={styles.eyebrowPill}>
                  <span className={styles.pillDot} />
                  <T k="hero.eyebrow" />
                </span>
                <h1 className={styles.heroTitle}>
                  <T k="hero.title" />
                  <br />
                  <T k="hero.titleLine2" />
                </h1>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <div className={styles.heroActions}>
                  <a href="#industries" className={styles.primaryBtn}>
                    <T k="hero.primaryButton" />
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  <Link href="/contact" className={styles.lightBtn}>
                    <T k="hero.secondaryButton" />
                  </Link>
                </div>
              </div>

              <div className={styles.heroArtCard}>
                <div className={styles.heroArtInner}>
                  <CmsImg
                    k="hero.image"
                    altKey="hero.imageAlt"
                    width={1200}
                    height={800}
                    fetchPriority="high"
                    className={styles.iso}
                    style={{ objectFit: "cover" }}
                  />
                  <span className={styles.nodeChip}>
                    <span className={styles.pillDot} />
                    <T k="hero.nodeChip" />
                  </span>
                  <span className={styles.industryChip}>
                    <T k="hero.industryChip" />
                  </span>
                  <span className={styles.heroBar}>
                    {icons.hub}
                    <b>
                      <T k="hero.imageBar" />
                    </b>
                    <span className={styles.barCheck}>{icons.checkCircle}</span>
                  </span>
                </div>
              </div>
            </div>

            <ul className={styles.trust}>
              {content.hero.trust.map((_, i) => (
                <li key={i} className={i === content.hero.trust.length - 1 ? styles.trustAccent : undefined}>
                  <span className={styles.trustIcon}>{trustIcons[i % trustIcons.length]}</span>
                  <T k={`hero.trust.${i}.text`} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Industry expertise ---------- */}
        <section className={`${styles.section} ${styles.paleSection}`} id="industries">
          <div className="container">
            <p className={styles.eyebrow}>
              <T k="industries.eyebrow" />
            </p>
            <h2 className={styles.title}>
              <T k="industries.title" />
            </h2>
            <p className={styles.lead}>
              <T k="industries.text" />
            </p>

            <ul className={styles.indGrid}>
              {content.industries.items.map((ind, i) => (
                <li className={styles.indCard} key={i}>
                  <div className={styles.indMedia}>
                    <CmsImg
                      k={`industries.items.${i}.image`}
                      altKey={`industries.items.${i}.imageAlt`}
                      width={1200}
                      height={675}
                      loading="lazy"
                      className={styles.iso}
                      style={{ objectFit: "cover" }}
                    />
                    <span className={styles.mediaChip}>
                      <T k={`industries.items.${i}.chip`} />
                    </span>
                  </div>
                  <div className={styles.indKicker}>
                    <span>
                      <T k={`industries.items.${i}.kicker`} />
                    </span>
                    <span className={styles.indArrow}>{icons.arrow}</span>
                  </div>
                  <h3>
                    <T k={`industries.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`industries.items.${i}.text`} />
                  </p>
                  <ul className={styles.tags}>
                    {tagKeys
                      .filter((key) => ind[key])
                      .map((key) => (
                        <li key={key}>
                          <T k={`industries.items.${i}.${key}`} />
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- How we help ---------- */}
        <section className={`${styles.section} ${styles.paleSection}`}>
          <div className="container">
            <p className={styles.eyebrow}>
              <T k="help.eyebrow" />
            </p>
            <h2 className={styles.title}>
              <T k="help.title" />
              <br />
              <T k="help.titleLine2" />
            </h2>
            <p className={styles.lead}>
              <T k="help.text" />
            </p>

            <div className={styles.pillarGrid}>
              {content.help.items.map((p, i) => {
                const look = pillarStyles[i % pillarStyles.length];
                return (
                  <article className={`${styles.pillar} ${styles[`tone_${look.tone}`]}`} key={i}>
                    <div className={styles.pillarTop}>
                      <p className={styles.pillarKicker}>
                        <span className={styles.pillarIcon}>{look.icon}</span>
                        <T k={`help.items.${i}.kicker`} />
                      </p>
                      <h3>
                        <T k={`help.items.${i}.title`} />
                      </h3>
                      <p>
                        <T k={`help.items.${i}.text`} />
                      </p>
                    </div>
                    <div className={styles.pillarBottom}>
                      <p className={styles.capLabel}>
                        <T k="help.capabilitiesLabel" />
                      </p>
                      <ul>
                        {capKeys
                          .filter((key) => p[key])
                          .map((key, n) => (
                            <li key={key}>
                              <span className={styles.capDot} />
                              {pad(n + 1)} <T k={`help.items.${i}.${key}`} />
                            </li>
                          ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Outcomes (dark) ---------- */}
        <section className={styles.dark}>
          <div className="container">
            <p className={styles.darkEyebrow}>
              <T k="outcomes.eyebrow" />
            </p>
            <h2 className={styles.darkTitle}>
              <T k="outcomes.title" />
            </h2>
            <p className={styles.darkLead}>
              <T k="outcomes.text" />
            </p>
            <ul className={styles.outGrid}>
              {content.outcomes.items.map((_, i) => (
                <li className={styles.outCard} key={i}>
                  <div className={styles.outTop}>
                    <span className={styles.outNum}>{pad(i + 1)}</span>
                    <span className={`${styles.outDot}${litOutcomes[i] ? ` ${styles.outDotLit}` : ""}`} />
                  </div>
                  <h3>
                    <T k={`outcomes.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`outcomes.items.${i}.text`} />
                  </p>
                  <span className={styles.outLink}>
                    <T k={`outcomes.items.${i}.linkText`} /> {icons.arrow}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className={styles.cta}>
          <div className="container">
            <h2>
              <T k="cta.title" />
            </h2>
            <p>
              <T k="cta.text" />
            </p>
            <Link href="/contact" className={styles.ctaBtn}>
              <T k="cta.button" />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
