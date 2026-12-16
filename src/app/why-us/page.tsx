import Link from "next/link";
import { CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/why-us.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon, QuoteIcon } from "@/lib/icons";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("why-us", {
    title: "Why Atlantech Global",
    description:
      "Engineering confidence, delivering outcomes. See why enterprises choose Atlantech Global for precision engineering, scalable architecture and data-driven insights.",
    alternates: { canonical: "/why-us/" },
  });

/** Icons of the four strength cards, in order (texts: strengths.items). */
const strengthIcons = [
  <>
    <path d="M12 21s7-7.5 7-12a7 7 0 10-14 0c0 4.5 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </>,
  <path key="1" d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />,
  <path key="2" d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
  <path key="3" d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />,
];

export default async function WhyUsPage() {
  const content = await getPageContent("why-us", defaults);

  return (
    <CmsPage slug="why-us" content={content}>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow-pill center">
            <T k="hero.eyebrow" />
          </p>
          <h1 className={styles.title}>
            <T k="hero.title" />
            <br />
            <T k="hero.titleLine2" /> <span className="text-purple"><T k="hero.titleAccent" /></span>
          </h1>
          <p className="section-body center">
            <T k="hero.text" />
          </p>
          <ul className={styles.badges}>
            {content.hero.badges.map((_, i) => (
              <li key={i}>
                <CheckIcon />
                <T k={`hero.badges.${i}.text`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <h2 className={`section-title ${styles.barTitle}`}>
            <T k="strengths.title" />
          </h2>
          <div className={styles.strengths}>
            <ul className={styles.strengthCards}>
              {content.strengths.items.map((_, i) => (
                <li className={styles.strengthCard} key={i}>
                  <span className={styles.strengthIcon}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {strengthIcons[i]}
                    </svg>
                  </span>
                  <h3>
                    <T k={`strengths.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`strengths.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
            <div className={styles.strengthImage}>
              <CmsImg k="strengths.image" altKey="strengths.imageAlt" width={800} height={600} loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className={styles.panel}>
          <h2 className="section-title center">
            <T k="impact.title" /> <span className="text-purple"><T k="impact.titleAccent" /></span>
          </h2>
          <p className="section-body center">
            <T k="impact.text" />
          </p>
          <dl className={styles.stats}>
            {content.impact.items.map((_, i) => (
              <div className={styles.stat} key={i}>
                <dt>
                  <T k={`impact.items.${i}.label`} />
                </dt>
                <dd>
                  <T k={`impact.items.${i}.value`} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <h2 className={`section-title center ${styles.barTitle} ${styles.barCenter}`}>
            <T k="process.title" />
          </h2>
          <ol className={styles.steps}>
            {content.process.steps.map((_, i) => (
              <li className={styles.step} key={i}>
                <span className={styles.stepNum}>{i + 1}</span>
                <h3>
                  <T k={`process.steps.${i}.title`} />
                </h3>
                <p>
                  <T k={`process.steps.${i}.text`} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container">
        <figure className={`${styles.panel} ${styles.quote}`}>
          <QuoteIcon className={styles.quoteIcon} />
          <blockquote>
            &ldquo;<T k="quote.quote" />&rdquo;
          </blockquote>
          <figcaption className={styles.author}>
            <span className={styles.avatar} aria-hidden="true">
              <T k="quote.initials" />
            </span>
            <span>
              <strong>
                <T k="quote.name" />
              </strong>
              <small>
                <T k="quote.company" />
              </small>
            </span>
          </figcaption>
        </figure>
      </section>

      <section className={`container ${styles.ctaWrap}`}>
        <div className={styles.cta}>
          <h2>
            <T k="cta.title" />
          </h2>
          <p>
            <T k="cta.text" />
          </p>
          <Link href="/contact" className="btn btn-white">
            <T k="cta.button" /> <ArrowIcon />
          </Link>
        </div>
      </section>
    </CmsPage>
  );
}
