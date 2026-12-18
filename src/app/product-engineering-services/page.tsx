import Link from "next/link";
import { Accent, CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/product-engineering-services.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import ContactPanel from "./ContactPanel";
import { PageFaq } from "./ProductFaq";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("product-engineering-services", {
    title: { absolute: "Product Engineering Services in US & UK | Atlantech Global" },
    description:
      "Product engineering services for US and UK businesses. We design, build and scale software products with AI, cloud and agile engineering. Talk to an expert.",
    alternates: { canonical: "/product-engineering-services/" },
    openGraph: {
      title: "Product Engineering Services for US & UK Businesses",
      description:
        "From idea to launch and beyond: Atlantech Global builds secure, scalable software products for growing companies in the US and UK.",
    },
  });

/** Badges on the hero image, in order (texts: hero.badges). */
const badgeLooks = [
  { position: styles.pillTop, dot: styles.dotPurple },
  { position: styles.pillBottom, dot: styles.dotGreen },
];

/** Colour and icon of the solution cards, in order (texts: solutions.items). */
const solutionLooks = [
  {
    tone: "violet",
    icon: (
      <>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <rect x="10" y="10" width="4" height="4" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      </>
    ),
  },
  {
    tone: "indigo",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </>
    ),
  },
  {
    tone: "deep",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 21l4-5 4 5M7 12l3-3 3 2 4-4" />
      </>
    ),
  },
];

/** Icons of the lifecycle phases, in order (texts: lifecycle.steps). */
const phaseIcons = [
  <>
    <circle cx="11" cy="11" r="6" />
    <path d="M20 20l-4.2-4.2" />
  </>,
  <>
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
  </>,
  <path key="2" d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
];

function ArrowSvg() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");
const pointKeys = ["point1", "point2", "point3"] as const;

export default async function ProductEngineeringPage() {
  const content = await getPageContent("product-engineering-services", defaults);

  return (
    <CmsPage slug="product-engineering-services" content={content}>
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
                  <Accent k="hero.title" className={styles.gradText} breakBefore />
                </h1>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <div className={styles.heroActions}>
                  <a href="#contact" className="btn btn-primary">
                    <T k="hero.primaryButton" />
                    <ArrowSvg />
                  </a>
                  <a href="#services" className={styles.ghostBtn}>
                    <T k="hero.secondaryButton" />
                  </a>
                </div>
              </div>

              <div className={styles.heroArt}>
                <CmsImg k="hero.image" altKey="hero.imageAlt" width={1200} height={900} fetchPriority="high" />
                {content.hero.badges.map((_, i) => {
                  const look = badgeLooks[i % badgeLooks.length];
                  return (
                    <span key={i} className={`${styles.pill} ${look.position}`}>
                      <span className={`${styles.dot} ${look.dot}`} />
                      <span>
                        <small>
                          <T k={`hero.badges.${i}.label`} />
                        </small>
                        <b>
                          <T k={`hero.badges.${i}.text`} />
                        </b>
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>

            <dl className={styles.stats}>
              {content.hero.stats.map((_, i) => (
                <div key={i}>
                  <dt>
                    <T k={`hero.stats.${i}.value`} />
                  </dt>
                  <dd>
                    <T k={`hero.stats.${i}.label`} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Intro ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className={`container ${styles.introGrid}`}>
            <div className={styles.suiteCard}>
              <div className={styles.suiteHead}>
                <span className={styles.mono}>
                  <T k="intro.cardLabel" />
                </span>
                <span className={styles.liveBadge}>
                  <T k="intro.cardBadge" />
                </span>
              </div>
              <div className={styles.velocity}>
                <span className={styles.velocityLabel}>
                  <T k="intro.velocityLabel" />{" "}
                  <b>
                    <T k="intro.velocityValue" />
                  </b>
                </span>
                <span className={styles.velocityTrack}>
                  <span style={{ width: "80%" }} />
                </span>
              </div>
              <div className={styles.miniGrid}>
                <div className={styles.miniTile}>
                  <small>
                    <T k="intro.tile1Label" />
                  </small>
                  <strong>
                    <T k="intro.tile1Value" />
                  </strong>
                  <span className={styles.miniGreen}>
                    <T k="intro.tile1Note" />
                  </span>
                </div>
                <div className={styles.miniTile}>
                  <small>
                    <T k="intro.tile2Label" />
                  </small>
                  <strong>
                    <T k="intro.tile2Value" />
                  </strong>
                  <span className={styles.miniPurple}>
                    <T k="intro.tile2Note" />
                  </span>
                </div>
              </div>
              <div className={styles.rollout}>
                <span className={styles.rolloutIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                  </svg>
                </span>
                <span className={styles.rolloutText}>
                  <b>
                    <T k="intro.rolloutTitle" />
                  </b>
                  <span>
                    <T k="intro.rolloutText" />
                  </span>
                </span>
                <span className={`${styles.dot} ${styles.dotGreen}`} />
              </div>
              <div className={styles.suiteFoot}>
                <div>
                  <b>
                    <T k="intro.cardTitle" />
                  </b>
                  <span>
                    <T k="intro.cardAccent" />
                  </span>
                </div>
                <p>
                  <T k="intro.cardText" />
                </p>
              </div>
            </div>

            <div>
              <h2 className={styles.title}>
                <Accent k="intro.title" className={styles.gradText} />
              </h2>
              <p className={`${styles.body} ${styles.lead}`}>
                <T k="intro.text" />
              </p>
              <ul className={styles.benefits}>
                {content.intro.benefits.map((_, i) => (
                  <li key={i}>
                    <span className={styles.benefitCheck}>
                      <CheckIcon />
                    </span>
                    <T k={`intro.benefits.${i}.text`} />
                  </li>
                ))}
              </ul>
              <p className={styles.body}>
                <T k="intro.note" />{" "}
                <mark className={styles.mark}>
                  <T k="intro.noteHighlight" />
                </mark>
                <T k="intro.noteAfter" />
              </p>
              <a href="#contact" className={`btn btn-primary ${styles.introCta}`}>
                <T k="intro.button" />
                <ArrowSvg />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- End-to-end services ---------- */}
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

        {/* ---------- Digital solutions ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <Accent k="solutions.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="solutions.text" />
              </p>
            </div>
            <ul className={styles.solGrid}>
              {content.solutions.items.map((_, i) => {
                const look = solutionLooks[i % solutionLooks.length];
                return (
                  <li className={styles.solCard} key={i}>
                    <span className={`${styles.solIcon} ${styles[`icon_${look.tone}`]}`}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {look.icon}
                      </svg>
                    </span>
                    <h3>
                      <T k={`solutions.items.${i}.title`} />
                    </h3>
                    <p>
                      <T k={`solutions.items.${i}.text`} />
                    </p>
                    <div className={styles.solMetric}>
                      <span>
                        <T k={`solutions.items.${i}.metricLabel`} />
                      </span>
                      <b className={styles[`val_${look.tone}`]}>
                        <T k={`solutions.items.${i}.metricValue`} />
                      </b>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className={styles.center}>
              <a href="#contact" className="btn btn-primary btn-small">
                <T k="solutions.button" />
                <ArrowSvg />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Lifecycle ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <Accent k="lifecycle.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="lifecycle.text" />
              </p>
            </div>
            <ol className={styles.phases}>
              {content.lifecycle.steps.map((_, i) => (
                <li key={i}>
                  <span className={styles.phaseIcon}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {phaseIcons[i % phaseIcons.length]}
                    </svg>
                  </span>
                  <span className={styles.phaseLabel}>
                    <T k="lifecycle.phaseLabel" /> {pad(i + 1)}
                  </span>
                  <h3>
                    <T k={`lifecycle.steps.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`lifecycle.steps.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
            <div className={styles.center}>
              <a href="#contact" className="btn btn-primary btn-small">
                <T k="lifecycle.button" />
                <ArrowSvg />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={`${styles.section} ${styles.faqSection}`} id="faq">
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
              <h2 className={styles.title}>
                <Accent k="faq.title" className={styles.gradText} />
              </h2>
            </div>
            <PageFaq />
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className={`${styles.section} ${styles.tinted}`} id="contact">
          <div className="container">
            <div className={styles.contactCard}>
              <div className={styles.contactLeft}>
                <h2 className={styles.title}>
                  <T k="contact.title" />
                  <br />
                  <T k="contact.titleLine2" />
                </h2>
                <p>
                  <T k="contact.text" />
                </p>
                <div className={styles.auditBox}>
                  <span className={styles.auditCheck}>
                    <CheckIcon />
                  </span>
                  <div>
                    <p className={styles.auditTitle}>
                      <T k="contact.offerTitle" />
                    </p>
                    <p>
                      <T k="contact.offerText" />
                    </p>
                  </div>
                </div>
                <ul className={styles.assurances}>
                  {content.contact.assurances.map((_, i) => (
                    <li key={i}>
                      <CheckIcon /> <T k={`contact.assurances.${i}.text`} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.formWrap}>
                <ContactPanel source="Product Engineering" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
