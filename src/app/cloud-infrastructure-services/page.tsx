import Link from "next/link";
import { Accent, CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/cloud-infrastructure-services.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import { PageFaq } from "./CloudFaq";
import ContactPanel from "./ContactPanel";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("cloud-infrastructure-services", {
    title: { absolute: "Cloud Infrastructure Services US & UK | Atlantech Global" },
    description:
      "Cloud infrastructure services for US & UK businesses: AWS cloud services, migration, managed cloud, security and DevOps. Book a free cloud readiness audit.",
    alternates: { canonical: "/cloud-infrastructure-services/" },
    openGraph: {
      title: "Cloud Infrastructure Services for US & UK Businesses",
      description:
        "Secure, scalable cloud infrastructure services in the US & UK: strategy, migration, cloud managed services, security and DevOps from one partner.",
    },
  });

/** Badges on the hero image, in order (texts: hero.badges). */
const badgeLooks = [
  { position: styles.pillTop, dot: styles.dotPurple },
  { position: styles.pillBottom, dot: styles.dotGreen },
];

const pad = (n: number) => String(n).padStart(2, "0");
const pointKeys = ["point1", "point2", "point3", "point4", "point5", "point6"] as const;

export default async function CloudInfrastructurePage() {
  const content = await getPageContent("cloud-infrastructure-services", defaults);

  return (
    <CmsPage slug="cloud-infrastructure-services" content={content}>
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
                  </a>
                  <a href="#architecture" className={styles.ghostBtn}>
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
          </div>
        </section>

        {/* ---------- Intro + architecture flow ---------- */}
        <section className={`${styles.section} ${styles.ruled}`} id="architecture">
          <div className={`container ${styles.introGrid}`}>
            <div>
              <h2 className={styles.title}>
                <T k="intro.title" />
              </h2>
              <span className={styles.accentBar} aria-hidden="true" />
              <p className={styles.body}>
                <T k="intro.text" />
              </p>
            </div>

            <div className={styles.flowCard}>
              <div className={styles.flowHead}>
                <div>
                  <h3>
                    <T k="intro.diagramTitle" />
                  </h3>
                  <p>
                    <T k="intro.diagramText" />
                  </p>
                </div>
                <span className={styles.liveBadge}>
                  <T k="intro.diagramBadge" />
                </span>
              </div>
              <ol className={styles.flow}>
                {content.intro.layers.map((_, i, all) => (
                  <li key={i} className={i === all.length - 1 ? styles.flowFinal : undefined}>
                    <span className={styles.flowNum}>{pad(i + 1)}</span>
                    <span className={styles.flowText}>
                      <b>
                        <T k={`intro.layers.${i}.title`} />
                      </b>
                      <span>
                        <T k={`intro.layers.${i}.text`} />
                      </span>
                    </span>
                    <span className={styles.flowTag}>
                      <T k={`intro.layers.${i}.tag`} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- Consulting services ---------- */}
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

        {/* ---------- Transformation journey ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
              <h2 className={styles.title}>
                <T k="journey.title" />
              </h2>
              <p className={styles.body}>
                <T k="journey.text" />
              </p>
            </div>
            <ol className={styles.steps}>
              {content.journey.steps.map((_, i, all) => (
                <li className={`${styles.stepCard}${i === all.length - 1 ? ` ${styles.stepFinal}` : ""}`} key={i}>
                  <span className={styles.stepNum}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`journey.steps.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`journey.steps.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Business outcomes ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className={`container ${styles.impactGrid}`}>
            <div>
              <h2 className={styles.title}>
                <T k="outcomes.title" />
              </h2>
              <p className={styles.body}>
                <T k="outcomes.text" />
              </p>
              <div className={styles.metrics}>
                <div className={styles.metric}>
                  <strong className={styles.metricAccent}>
                    <T k="outcomes.metric1Value" />
                  </strong>
                  <span>
                    <T k="outcomes.metric1Label" />
                  </span>
                  <p>
                    <T k="outcomes.metric1Text" />
                  </p>
                </div>
                <div className={styles.metric}>
                  <strong>
                    <T k="outcomes.metric2Value" />
                  </strong>
                  <span>
                    <T k="outcomes.metric2Label" />
                  </span>
                  <p>
                    <T k="outcomes.metric2Text" />
                  </p>
                </div>
              </div>
            </div>
            <ol className={styles.outcomes}>
              {content.outcomes.items.map((_, i) => (
                <li key={i}>
                  <span className={styles.outcomeNum}>{pad(i + 1)}</span>
                  <p>
                    <T k={`outcomes.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Dark foundation ---------- */}
        <section className={styles.dark}>
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
              <h2>
                <T k="foundation.title" />
              </h2>
              <p>
                <T k="foundation.text" />
              </p>
            </div>
            <ul className={styles.foundGrid}>
              {content.foundation.items.map((_, i) => (
                <li className={`${styles.foundCard} ${i % 2 === 0 ? styles.tonePurple : styles.toneCyan}`} key={i}>
                  <span className={styles.foundHead}>
                    <span className={styles.foundNum}>{pad(i + 1)}</span>
                    <span className={styles.foundDot} />
                  </span>
                  <h3>
                    <T k={`foundation.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`foundation.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={`${styles.section} ${styles.tinted}`} id="faq">
          <div className="container">
            <div className={`${styles.head} ${styles.headNarrow}`}>
              <h2 className={styles.title}>
                <T k="faq.title" />
              </h2>
            </div>
            <PageFaq />
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`} id="contact">
          <div className={`container ${styles.contactGrid}`}>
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
            </div>
            <ContactPanel source="Cloud Infrastructure" />
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
