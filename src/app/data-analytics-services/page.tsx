import Link from "next/link";
import { Accent, CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/data-analytics-services.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import { PageFaq } from "./AnalyticsFaq";
import ClientStories from "./ClientStories";
import ContactPanel from "./ContactPanel";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("data-analytics-services", {
    title: { absolute: "Data Analytics Services US & UK | Atlantech Global" },
    description:
      "Data analytics services for US & UK businesses: data engineering, BI dashboards, data quality management and advanced analytics. Book a free data audit.",
    alternates: { canonical: "/data-analytics-services/" },
    openGraph: {
      title: "Data Analytics Services for US & UK Businesses",
      description:
        "Data analytics consulting for the US & UK: data engineering, BI, governance and AI-ready platforms from one data analytics company.",
    },
  });

/** Fill (%) of the health bars on the dashboard card, in order (texts: partner.bars). */
const barFills = [84, 94, 78];

const pad = (n: number) => String(n).padStart(2, "0");
const pointKeys = ["point1", "point2", "point3", "point4"] as const;
const arrow = (
  <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function DataAnalyticsPage() {
  const content = await getPageContent("data-analytics-services", defaults);

  return (
    <CmsPage slug="data-analytics-services" content={content}>
      <div className={styles.page}>
        {/* ---------- Hero ---------- */}
        <section className={styles.hero}>
          <div className="container">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">
                <T k="hero.breadcrumbHome" />
              </Link>
              <span aria-hidden="true">/</span>
              <span className={styles.breadcrumbCurrent} aria-current="page">
                <T k="hero.breadcrumbCurrent" />
              </span>
            </nav>

            <div className={styles.heroGrid}>
              <div>
                <h1 className={styles.heroTitle}>
                  <Accent k="hero.title" className={styles.gradText} breakBefore />
                </h1>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <div className={styles.heroActions}>
                  <a href="#contact" className="btn btn-primary">
                    <T k="hero.primaryButton" />
                    {arrow}
                  </a>
                  <a href="#ai-capabilities" className={styles.ghostBtn}>
                    <T k="hero.secondaryButton" />
                  </a>
                </div>
              </div>

              <div className={styles.heroArt}>
                <CmsImg k="hero.image" altKey="hero.imageAlt" width={512} height={279} fetchPriority="high" />
                <span className={`${styles.pill} ${styles.pillTop}`}>
                  <span className={`${styles.dot} ${styles.dotGreen}`} />
                  <span>
                    <small>
                      <T k="hero.badge1Label" />
                    </small>
                    <T k="hero.badge1Text" />
                  </span>
                </span>
                <span className={`${styles.pill} ${styles.pillBottom}`}>
                  <span className={`${styles.dot} ${styles.dotPurple}`} />
                  <span>
                    <small>
                      <T k="hero.badge2Label" />
                    </small>
                    <b>
                      <T k="hero.badge2Text" />
                    </b>
                  </span>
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
                    <T k={`hero.stats.${i}.label`} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Intro + telemetry ---------- */}
        <section className={`${styles.section} ${styles.ruled}`}>
          <div className={`container ${styles.introGrid}`}>
            <div>
              <h2 className={styles.title}>
                <Accent k="intro.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="intro.text" />
              </p>
              <ul className={styles.chips}>
                {content.intro.chips.map((_, i) => (
                  <li key={i}>
                    <CheckIcon /> <T k={`intro.chips.${i}.text`} />
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.telemetry}>
              <div className={styles.telemetryHead}>
                <span className={`${styles.dot} ${styles.dotGreen}`} />
                <T k="intro.diagramTitle" />
                <span className={styles.syncBadge}>
                  <T k="intro.diagramBadge" />
                </span>
              </div>
              <ol className={styles.flow}>
                {content.intro.layers.map((_, i, all) => (
                  <li key={i} className={i === all.length - 1 ? styles.flowFinal : undefined}>
                    <span className={styles.flowNum}>{pad(i + 1)}</span>
                    <b>
                      <T k={`intro.layers.${i}.title`} />
                    </b>
                    <span className={styles.mono}>
                      <T k={`intro.layers.${i}.text`} />
                    </span>
                  </li>
                ))}
              </ol>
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

        {/* ---------- Dark CTA ---------- */}
        <section className={styles.darkCta}>
          <div className="container">
            <h2>
              <T k="cta.title" />
            </h2>
            <p>
              <T k="cta.text" />
            </p>
            <a href="#contact" className="btn btn-primary btn-small">
              <T k="cta.button" />
              {arrow}
            </a>
          </div>
        </section>

        {/* ---------- Consulting partner ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={`${styles.head} ${styles.headLeft}`}>
              <h2 className={styles.title}>
                <Accent k="partner.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="partner.text" />
              </p>
            </div>
            <div className={styles.partnerGrid}>
              <div className={styles.console} aria-label="Sample analytics health dashboard">
                <div className={styles.consoleHead}>
                  <span>
                    <span className={`${styles.dot} ${styles.dotGreen}`} /> <T k="partner.consoleStatus" />
                  </span>
                  <span className={styles.consoleMuted}>
                    <T k="partner.consoleRegion" />
                  </span>
                </div>
                <div className={styles.consoleStats}>
                  <div>
                    <small>
                      <T k="partner.stat1Label" />
                    </small>
                    <b>
                      <T k="partner.stat1Value" />{" "}
                      <em>
                        <T k="partner.stat1Note" />
                      </em>
                    </b>
                  </div>
                  <div>
                    <small>
                      <T k="partner.stat2Label" />
                    </small>
                    <b>
                      <T k="partner.stat2Value" />{" "}
                      <em>
                        <T k="partner.stat2Note" />
                      </em>
                    </b>
                  </div>
                </div>
                <ul className={styles.bars}>
                  {content.partner.bars.map((_, i) => (
                    <li key={i}>
                      <span className={styles.barLabel}>
                        <T k={`partner.bars.${i}.label`} />
                        <span>
                          <T k={`partner.bars.${i}.value`} />
                        </span>
                      </span>
                      <span className={styles.barTrack}>
                        <span style={{ width: `${barFills[i % barFills.length]}%` }} />
                      </span>
                    </li>
                  ))}
                </ul>
                <div className={styles.consoleFoot}>
                  <span>
                    <T k="partner.consoleFooter" />
                  </span>
                  <span className={styles.consoleAccent}>
                    <T k="partner.consoleRefresh" />
                  </span>
                </div>
              </div>

              <ol className={styles.points}>
                {content.partner.items.map((_, i) => (
                  <li key={i}>
                    <h3>
                      <span className={styles.pointNum}>{pad(i + 1)}</span>
                      <T k={`partner.items.${i}.title`} />
                    </h3>
                    <p>
                      <T k={`partner.items.${i}.text`} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- Client stories ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className="container">
            <ClientStories />
          </div>
        </section>

        {/* ---------- Industries ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={`${styles.head} ${styles.headLeft}`}>
              <h2 className={styles.title}>
                <Accent k="industries.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="industries.text" />
              </p>
            </div>
            <ul className={styles.industryGrid}>
              {content.industries.items.map((_, i) => (
                <li className={styles.industryCard} key={i}>
                  <span className={styles.industryTag}>
                    {pad(i + 1)} <T k={`industries.items.${i}.tag`} />
                  </span>
                  <h3>
                    <T k={`industries.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`industries.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`} id="contact">
          <div className="container">
            <div className={styles.contactCard}>
              <div className={styles.contactLeft}>
                <h2 className={styles.title}>
                  <Accent k="contact.title" className={styles.gradText} breakBefore />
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
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="13" r="8" />
                      <path d="M12 9v4l2.5 2.5M9 2h6" />
                    </svg>
                    <T k="contact.assurance1" />
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                    <T k="contact.assurance2" />
                  </li>
                </ul>
              </div>
              <ContactPanel source="Data & Analytics" />
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={styles.section} id="faq">
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <Accent k="faq.title" className={styles.gradText} />
              </h2>
            </div>
            <PageFaq />
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
