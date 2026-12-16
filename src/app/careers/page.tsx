import { CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/careers.json";
import { fetchJobs, withSlugs } from "@/lib/careers";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, GlobeIcon } from "@/lib/icons";
import OpenRoles from "./OpenRoles";
import SendResumeButton from "./ResumePopup";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("careers", {
    title: "Careers",
    description:
      "Build technology. Build your career. Live your life. Join Atlantech Global's digital engineering and consulting team: AI, cloud, product engineering and design roles in Pune.",
    alternates: { canonical: "/careers/" },
  });

/** Look of the three floating cards on the hero image, in order (texts: hero.cards). */
const floatCards = [
  {
    position: styles.cardTop,
    iconClass: styles.floatIcon,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    ),
  },
  { position: styles.cardMid, iconClass: `${styles.floatIcon} ${styles.floatIconBlue}`, icon: <GlobeIcon /> },
  {
    position: styles.cardBottom,
    iconClass: styles.floatIcon,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
      </svg>
    ),
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default async function CareersPage() {
  const content = await getPageContent("careers", defaults);
  // Read on the server at build time (no CORS there), so the roles show even before the browser's live check.
  const jobs = await fetchJobs();

  return (
    <CmsPage slug="careers" content={content}>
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
                  <br />
                  <span className={styles.gradText}>
                    <T k="hero.titleAccent" />
                  </span>
                </h1>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <div className={styles.heroActions}>
                  <a href="#openroles" className={styles.primaryBtn}>
                    <T k="hero.primaryButton" /> <ArrowIcon />
                  </a>
                  <SendResumeButton className={styles.lightBtn}>
                    <T k="hero.resumeButton" />
                  </SendResumeButton>
                </div>
                <ul className={styles.heroTags}>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="2.4" />
                      <circle cx="12" cy="4" r="1.6" />
                      <circle cx="4.5" cy="16.5" r="1.6" />
                      <circle cx="19.5" cy="16.5" r="1.6" />
                      <path d="M12 6v3.6M6 15.6l4-2.3M18 15.6l-4-2.3" />
                    </svg>
                    <T k="hero.tag1" />
                  </li>
                  <li>
                    <GlobeIcon />
                    <T k="hero.tag2" />
                  </li>
                </ul>
              </div>

              <div className={styles.heroArt}>
                <CmsImg k="hero.image" altKey="hero.imageAlt" width={1400} height={1000} fetchPriority="high" />
                {content.hero.cards.map((_, i) => {
                  const look = floatCards[i % floatCards.length];
                  return (
                    <span key={i} className={`${styles.floatCard} ${look.position}`}>
                      <span className={look.iconClass}>{look.icon}</span>
                      <span>
                        <small>
                          <T k={`hero.cards.${i}.label`} />
                        </small>
                        <b>
                          <T k={`hero.cards.${i}.text`} />
                        </b>
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Atlantech way + culture ---------- */}
        <section className={`${styles.section} ${styles.paleSection}`}>
          <div className="container">
            <div className={styles.wayGrid}>
              <div>
                <p className={styles.eyebrow}>
                  <T k="way.eyebrow" />
                </p>
                <h2 className={styles.title}>
                  <T k="way.title" />
                </h2>
              </div>
              <p className={styles.wayCopy}>
                <T k="way.text" />
              </p>
            </div>

            <figure className={styles.quote}>
              <span className={styles.quoteBlob} aria-hidden="true" />
              <blockquote>
                &ldquo;<T k="way.quote" />&rdquo;
              </blockquote>
              <figcaption>
                <span className={styles.quoteBar} aria-hidden="true" />
                <T k="way.quoteCaption" />
              </figcaption>
            </figure>

            <div className={styles.cultureHead}>
              <p className={styles.eyebrowDark}>
                <T k="way.principlesEyebrow" />
              </p>
              <h2 className={styles.subTitle}>
                <T k="way.principlesTitle" />
              </h2>
            </div>
            <ol className={styles.principles}>
              {content.way.items.map((_, i) => (
                <li key={i}>
                  <span className={styles.principleNum}>{pad(i + 1)}</span>
                  <div className={styles.principleCard}>
                    <p className={styles.principleHead}>
                      <span>
                        <T k={`way.items.${i}.tag`} />
                      </span>
                      <b>
                        <T k={`way.items.${i}.title`} />
                      </b>
                    </p>
                    <p>
                      <T k={`way.items.${i}.text`} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Why Atlantech ---------- */}
        <section className={`${styles.section} ${styles.tintSection}`}>
          <div className="container">
            <p className={styles.eyebrow}>
              <T k="reasons.eyebrow" />
            </p>
            <h2 className={styles.title}>
              <T k="reasons.title" />
            </h2>
            <p className={styles.lead}>
              <T k="reasons.text" />
            </p>
            <ul className={styles.reasonGrid}>
              {content.reasons.items.map((_, i) => (
                <li className={styles.reasonCard} key={i}>
                  <div className={styles.reasonTop}>
                    <span className={styles.reasonNum}>{pad(i + 1)}</span>
                    <span className={styles.reasonTag}>
                      <T k={`reasons.items.${i}.tag`} />
                    </span>
                  </div>
                  <h3>
                    <T k={`reasons.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`reasons.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Growth path ---------- */}
        <section className={`${styles.section} ${styles.paleSection}`}>
          <div className="container">
            <p className={styles.eyebrow}>
              <T k="growth.eyebrow" />
            </p>
            <h2 className={styles.title}>
              <T k="growth.title" />
            </h2>
            <p className={styles.lead}>
              <T k="growth.text" />
            </p>
            <ol className={styles.growthGrid}>
              {content.growth.items.map((_, i) => (
                <li className={styles.growthCard} key={i}>
                  <div className={styles.growthTop}>
                    <span className={`${styles.growthNum} ${styles[`step${(i % 5) + 1}`]}`}>{pad(i + 1)}</span>
                    <span className={styles.growthTag}>
                      <T k={`growth.items.${i}.tag`} />
                    </span>
                  </div>
                  <h3>
                    <T k={`growth.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`growth.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Open roles ---------- */}
        <section className={`${styles.section} ${styles.tintSection}`} id="openroles">
          <div className="container">
            <p className={styles.eyebrow}>
              <T k="roles.eyebrow" />
            </p>
            <h2 className={styles.title}>
              <T k="roles.title" />
            </h2>
            <p className={styles.lead}>
              <T k="roles.text" />
            </p>
            {/* Live from the ERP: HR publishes Job Openings there; applications become Job Applicants. */}
            <OpenRoles initialJobs={jobs ? withSlugs(jobs) : undefined} />
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className={styles.cta}>
          <svg className={styles.ctaLines} viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden="true">
            <g>
              <path d="M600 40L0 360" />
              <path d="M600 40L200 360" />
              <path d="M600 40L380 360" />
              <path d="M600 40L820 360" />
              <path d="M600 40L1000 360" />
              <path d="M600 40L1200 360" />
            </g>
          </svg>
          <div className={`container ${styles.ctaInner}`}>
            <p className={styles.ctaEyebrow}>
              <T k="cta.eyebrow" />
            </p>
            <h2>
              <T k="cta.title" />
            </h2>
            <p>
              <T k="cta.text" />
            </p>
            <SendResumeButton className={styles.primaryBtn}>
              <T k="cta.button" /> <ArrowIcon />
            </SendResumeButton>
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
