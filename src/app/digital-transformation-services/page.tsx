import Link from "next/link";
import { Accent, CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/digital-transformation-services.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import ContactPanel from "./ContactPanel";
import contactStyles from "./contact.module.css";
import { PageFaq } from "./DigitalFaq";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("digital-transformation-services", {
    title: { absolute: "Digital Transformation Services USA & UK | Atlantech Global" },
    description:
      "Digital transformation services for US and UK enterprises: consulting, strategy, application modernisation, ERP and AI solutions. Get a free assessment.",
    alternates: { canonical: "/digital-transformation-services/" },
    openGraph: {
      title: "Digital Transformation Company for USA & UK Enterprises",
      description:
        "Modernize legacy systems, automate operations and scale with AI and cloud. Digital transformation consulting for US and UK businesses.",
    },
  });

/** Icons of the technology cards, in order (texts: technologies.items). */
const technologyIcons = [
  <path key="0" d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 .5 9.5z" />,
  <>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z" />
  </>,
  <path key="2" d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
  </>,
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" />
  </>,
  <>
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </>,
  <>
    <path d="M20 12a8 8 0 0 0-14-5.3L4 9M4 4v5h5" />
    <path d="M4 12a8 8 0 0 0 14 5.3L20 15M20 20v-5h-5" />
  </>,
  <>
    <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0z" />
    <path d="M12 17v4" />
  </>,
];

/** Icons of the "Why choose us" cards, in order (texts: why.items). */
const reasonIcons = [
  <path key="0" d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 13l3 3 5-6" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 14a4.2 4.2 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 12V7M12 12l4 2" />
  </>,
];

const pad = (n: number) => String(n).padStart(2, "0");
const pointKeys = ["point1", "point2", "point3"] as const;

export default async function DigitalTransformationPage() {
  const content = await getPageContent("digital-transformation-services", defaults);

  return (
    <CmsPage slug="digital-transformation-services" content={content}>
      <div className={styles.page}>
        {/* ---------- Hero ---------- */}
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                  <Link href="/">
                    <T k="hero.breadcrumbHome" />
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span className={styles.breadcrumbCurrent} aria-current="page">
                    <T k="hero.breadcrumbCurrent" />
                  </span>
                </nav>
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
                <Link href="/contact" className={`btn btn-primary ${styles.heroBtn}`}>
                  <T k="hero.button" />
                  <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>

              <div className={styles.heroArt}>
                <CmsImg k="hero.image" altKey="hero.imageAlt" width={1200} height={900} fetchPriority="high" />
                <span className={`${styles.chip} ${styles.chipTop}`}>
                  <span className={styles.chipDot} />
                  <T k="hero.chip1" />
                </span>
                <span className={`${styles.chip} ${styles.chipDark}`}>
                  <CheckIcon />
                  <T k="hero.chip2" />
                </span>
              </div>
            </div>

            <dl className={styles.stats}>
              {content.hero.stats.map((_, i) => (
                <div key={i}>
                  <dt>
                    <T k={`hero.stats.${i}.value`} />
                  </dt>
                  <dd>
                    <b>
                      <T k={`hero.stats.${i}.label`} />
                    </b>
                    <span>
                      <T k={`hero.stats.${i}.text`} />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Intro ---------- */}
        <section className={`${styles.section} ${styles.ruled}`}>
          <div className={`container ${styles.introGrid}`}>
            <div>
              <h2 className={styles.introTitle}>
                <T k="intro.title" />
              </h2>
              <ul className={styles.highlights}>
                {content.intro.highlights.map((_, i) => (
                  <li key={i}>
                    <span className={styles.highlightCheck}>
                      <CheckIcon />
                    </span>
                    <T k={`intro.highlights.${i}.text`} />
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.introCard}>
              <p>
                <T k="intro.text" />
              </p>
              <ul className={styles.tagRow}>
                {content.intro.tags.map((_, i) => (
                  <li key={i}>
                    <T k={`intro.tags.${i}.text`} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section className={styles.section} id="ai-capabilities">
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <Accent k="services.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="services.text" />
              </p>
            </div>

            <ul className={styles.aicapGrid}>
              {content.services.items.map((c, i) => (
                <li className={styles.aicapCard} key={i}>
                  <span className={styles.aicapNum}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`services.items.${i}.title`} />
                  </h3>
                  <p className={styles.aicapDesc}>
                    <T k={`services.items.${i}.text`} />
                  </p>
                  <ul className={styles.aicapPoints}>
                    {pointKeys
                      .filter((key) => c[key])
                      .map((key) => (
                        <li key={key}>
                          <span className={styles.aitick}>
                            <CheckIcon />
                          </span>
                          <T k={`services.items.${i}.${key}`} />
                        </li>
                      ))}
                  </ul>
                  <p className={styles.aicapMetric}>
                    <a href={c.link} className="btn btn-primary" style={{ marginTop: "2rem" }}>
                      <T k="services.button" /> <ArrowIcon />
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Technologies ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <T k="technologies.title" />
              </h2>
              <p className={styles.body}>
                <T k="technologies.text" />
              </p>
            </div>
            <ul className={styles.techGrid}>
              {content.technologies.items.map((_, i) => (
                <li className={styles.techCard} key={i}>
                  <span className={styles.techIcon}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {technologyIcons[i % technologyIcons.length]}
                    </svg>
                  </span>
                  <h3>
                    <T k={`technologies.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`technologies.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Approach ---------- */}
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <T k="approach.title" />
              </h2>
              <p className={styles.body}>
                <T k="approach.text" />
              </p>
            </div>
            <ol className={styles.approachGrid}>
              {content.approach.steps.map((_, i) => (
                <li className={styles.approachCard} key={i}>
                  <span className={styles.numCircle}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`approach.steps.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`approach.steps.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Why choose us ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <T k="why.title" />
              </h2>
              <p className={styles.body}>
                <T k="why.text" />
              </p>
            </div>
            <ul className={styles.reasonGrid}>
              {content.why.items.map((_, i) => (
                <li className={styles.reasonCard} key={i}>
                  <div className={styles.reasonTop}>
                    <span className={styles.reasonIcon}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {reasonIcons[i % reasonIcons.length]}
                      </svg>
                    </span>
                    <div>
                      <h3>
                        <T k={`why.items.${i}.title`} />
                      </h3>
                      <p>
                        <T k={`why.items.${i}.text`} />
                      </p>
                    </div>
                  </div>
                  <div className={styles.reasonMetric}>
                    <span>
                      <T k={`why.items.${i}.metricLabel`} />
                    </span>
                    <b>
                      <T k={`why.items.${i}.metricValue`} />
                    </b>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Strategy timeline ---------- */}
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
              <h2 className={styles.title}>
                <T k="strategy.title" />
              </h2>
              <p className={styles.body}>
                <T k="strategy.text" />
              </p>
            </div>
            <ol className={styles.timeline}>
              {content.strategy.steps.map((_, i) => (
                <li key={i}>
                  <span className={styles.timelineNum}>{pad(i + 1)}</span>
                  <p>
                    <T k={`strategy.steps.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className={`${styles.section} ${styles.tinted}`} id="contact">
          <div className="container">
            <div className={contactStyles.contactCard}>
              <div className={contactStyles.contactLeft}>
                <h2>
                  <Accent k="contact.title" className={contactStyles.gradText} breakBefore />
                </h2>
                <p>
                  <T k="contact.text" />
                </p>
                <div className={contactStyles.auditBox}>
                  <p className={contactStyles.auditHead}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12l2.5 2.5L16 9" />
                    </svg>
                    <T k="contact.offerTitle" />
                  </p>
                  <p>
                    <T k="contact.offerText" />
                  </p>
                </div>
                <ul className={contactStyles.checkList}>
                  {content.contact.assurances.map((_, i) => (
                    <li key={i}>
                      <CheckIcon /> <T k={`contact.assurances.${i}.text`} />
                    </li>
                  ))}
                </ul>
              </div>
              <ContactPanel source="Digital Transformation" />
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={styles.section} id="faq">
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
              <h2 className={styles.title}>
                <T k="faq.title" />
              </h2>
            </div>
            <PageFaq />
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
