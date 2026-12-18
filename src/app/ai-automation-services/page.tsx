import Link from "next/link";
import { Accent, CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/ai-automation-services.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import { PageFaq } from "./AutomationFaq";
import ContactPanel from "./ContactPanel";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("ai-automation-services", {
    title: { absolute: "AI Automation Services in the US & UK | Atlantech Global" },
    description:
      "AI automation services for US and UK businesses: generative AI, machine learning and intelligent process automation that cut manual work and costs.",
    alternates: { canonical: "/ai-automation-services/" },
    openGraph: {
      title: "AI Automation Services for US & UK Businesses | Atlantech Global",
      description:
        "Generative AI, machine learning and intelligent automation from an AI automation company that delivers pilot to production in 12 weeks.",
    },
  });

/** Dot colour of the two badges on the hero image, in order (texts: hero.badges). */
const badgeLooks = [
  { position: styles.pillTop, dot: styles.dotPurple },
  { position: styles.pillBottom, dot: styles.dotGreen },
];

/** Colour, icon and bar fill (%) of the impact cards, in order (texts: impact.items). */
const impactLooks = [
  { tone: "purple", fill: 82, icon: <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" /> },
  {
    tone: "green",
    fill: 75,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9.5c-.4-1-1.6-1.7-3-1.7-1.8 0-3 .9-3 2.1 0 2.8 6 1.4 6 4.2 0 1.2-1.3 2.1-3 2.1-1.5 0-2.7-.7-3.1-1.8M12 6.5v11" />
      </>
    ),
  },
  { tone: "indigo", fill: 96, icon: <path d="M4 20V11h4v9M10 20V4h4v16M16 20v-6h4v6" /> },
];

const pad = (n: number) => String(n).padStart(2, "0");
const pointKeys = ["point1", "point2", "point3"] as const;

export default async function AiAutomationPage() {
  const content = await getPageContent("ai-automation-services", defaults);

  return (
    <CmsPage slug="ai-automation-services" content={content}>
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
                  <Accent k="hero.title" className={styles.gradText} />
                </h1>
                <p className={styles.heroSub}>
                  <T k="hero.subtitle" />
                </p>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <div className={styles.heroActions}>
                  <a href="#contact" className="btn btn-primary">
                    <T k="hero.primaryButton" />
                  </a>
                  <a href="#capabilities" className={styles.ghostBtn}>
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

        {/* ---------- Why choose us ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className="container">
            <div className={`${styles.head} ${styles.headLeft}`}>
              <h2 className={styles.title}>
                <Accent k="why.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="why.text" />
              </p>
            </div>

            <div className={styles.whyGrid}>
              <div className={styles.archCard}>
                <div className={styles.archHead}>
                  <span className={styles.mono}>
                    <T k="why.cardLabel" />
                  </span>
                  <span className={styles.liveBadge}>
                    <T k="why.cardBadge" />
                  </span>
                </div>

                <CmsImg
                  k="why.image"
                  altKey="why.imageAlt"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className={styles.archSvg}
                />

                <div className={styles.archFoot}>
                  <div>
                    <b>
                      <T k="why.cardTitle" />
                    </b>
                    <span className={styles.archAccent}>
                      <T k="why.cardAccent" />
                    </span>
                  </div>
                  <p>
                    <T k="why.cardText" />
                  </p>
                </div>
              </div>

              <ol className={styles.reasons}>
                {content.why.items.map((_, i) => (
                  <li key={i}>
                    <span className={styles.reasonNum}>{pad(i + 1)}</span>
                    <h3>
                      <T k={`why.items.${i}.title`} />
                    </h3>
                    <p>
                      <T k={`why.items.${i}.text`} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- Core capabilities ---------- */}
        <section className={styles.section} id="capabilities">
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <Accent k="capabilities.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="capabilities.text" />
              </p>
            </div>
            <ul className={styles.capGrid}>
              {content.capabilities.items.map((c, i) => (
                <li className={styles.capCard} key={i}>
                  <span className={styles.capNum}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`capabilities.items.${i}.title`} />
                  </h3>
                  <p className={styles.capDesc}>
                    <T k={`capabilities.items.${i}.text`} />
                  </p>
                  <ul className={styles.capPoints}>
                    {pointKeys
                      .filter((key) => c[key])
                      .map((key) => (
                        <li key={key}>
                          <span className={styles.tick}>
                            <CheckIcon />
                          </span>
                          <T k={`capabilities.items.${i}.${key}`} />
                        </li>
                      ))}
                  </ul>
                  <p className={styles.capMetric}>
                    <strong>
                      <T k={`capabilities.items.${i}.metricValue`} />
                    </strong>{" "}
                    <T k={`capabilities.items.${i}.metricLabel`} />
                    <a href={c.link} className="btn btn-primary" style={{ marginTop: "2rem" }}>
                      <T k="capabilities.button" /> <ArrowIcon />
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Advanced capabilities ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className="container">
            <div className={styles.splitHead}>
              <h2 className={styles.title}>
                <Accent k="advanced.title" className={styles.gradText} />
              </h2>
              <a href="#contact" className="btn btn-primary btn-small">
                <T k="advanced.button" />
                <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <ul className={styles.advGrid}>
              {content.advanced.items.map((_, i) => (
                <li className={styles.advCard} key={i}>
                  <span className={styles.numChip}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`advanced.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`advanced.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Business impact ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.head}>
              <h2 className={styles.title}>
                <Accent k="impact.title" className={styles.gradText} />
              </h2>
              <p className={styles.body}>
                <T k="impact.text" />
              </p>
            </div>
            <ul className={styles.impactGrid}>
              {content.impact.items.map((_, i) => {
                const look = impactLooks[i % impactLooks.length];
                return (
                  <li className={`${styles.impactCard} ${styles[`tone_${look.tone}`]}`} key={i}>
                    <span className={styles.impactIcon}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {look.icon}
                      </svg>
                    </span>
                    <h3>
                      <T k={`impact.items.${i}.title`} />
                    </h3>
                    <p>
                      <T k={`impact.items.${i}.text`} />
                    </p>
                    <div className={styles.meter}>
                      <span className={styles.meterLabel}>
                        <T k={`impact.items.${i}.meterLabel`} />
                        <b>
                          <T k={`impact.items.${i}.meterValue`} />
                        </b>
                      </span>
                      <span className={styles.meterTrack}>
                        <span style={{ width: `${look.fill}%` }} />
                      </span>
                    </div>
                    <p className={styles.impactNote}>
                      <T k={`impact.items.${i}.note`} />
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- Implementation framework ---------- */}
        <section className={styles.dark}>
          <div className="container">
            <div className={`${styles.head} ${styles.headLeft}`}>
              <h2>
                <T k="framework.title" />
              </h2>
              <p>
                <T k="framework.text" />
              </p>
            </div>
            <ol className={styles.phases}>
              {content.framework.steps.map((_, i) => (
                <li className={styles.phaseCard} key={i}>
                  <span className={styles.phaseNum}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`framework.steps.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`framework.steps.${i}.text`} />
                  </p>
                  <span className={styles.phaseTime}>
                    <T k={`framework.steps.${i}.time`} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Industries ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.splitHead}>
              <div>
                <h2 className={styles.title}>
                  <Accent k="industries.title" className={styles.gradText} />
                </h2>
                <p className={styles.body}>
                  <T k="industries.text" />
                </p>
              </div>
              <a href="#contact" className={styles.outlineBtn}>
                <T k="industries.button" /> <ArrowIcon />
              </a>
            </div>
            <ul className={styles.indGrid}>
              {content.industries.items.map((_, i) => (
                <li className={styles.indCard} key={i}>
                  <span className={styles.indTag}>
                    <T k={`industries.items.${i}.tag`} />
                    <span className={styles.indDot} aria-hidden="true" />
                  </span>
                  <h3>
                    <T k={`industries.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`industries.items.${i}.text`} />
                  </p>
                  <p className={styles.indMetric}>
                    <T k="industries.metricLabel" />{" "}
                    <b>
                      <T k={`industries.items.${i}.metric`} />
                    </b>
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
                  {content.contact.assurances.map((_, i) => (
                    <li key={i}>
                      <CheckIcon /> <T k={`contact.assurances.${i}.text`} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.formWrap}>
                <ContactPanel source="AI & Automation" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={styles.section} id="faq">
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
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
