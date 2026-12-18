import Link from "next/link";
import { Accent, CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/managed-services.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import ContactPanel from "./ContactPanel";
import { PageFaq } from "./ServiceFaq";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("managed-services", {
    title: { absolute: "Managed IT Services US & UK | Atlantech Global" },
    description:
      "Managed IT services for US & UK businesses: 24/7 monitoring, managed IT support, AWS managed services and database management. Get a free IT audit.",
    alternates: { canonical: "/managed-services/" },
    openGraph: {
      title: "Managed IT Services for US & UK Businesses",
      description:
        "24/7 managed IT services in the US & UK: cloud, security, database management and IT support from one managed services provider.",
    },
  });

/** Icons of the expertise cards, in order (texts: expertise.items). */
const expertiseIcons = [
  <>
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </>,
  <>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18" />
  </>,
  <>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6M9 15l2 2 4-4" />
  </>,
  <path key="3" d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M15 9.5c-.4-1-1.6-1.7-3-1.7-1.8 0-3 .9-3 2.1 0 2.8 6 1.4 6 4.2 0 1.2-1.3 2.1-3 2.1-1.5 0-2.7-.7-3.1-1.8M12 6.5v11" />
  </>,
];

const pad = (n: number) => String(n).padStart(2, "0");
const pointKeys = ["point1", "point2", "point3"] as const;

export default async function ManagedServicesPage() {
  const content = await getPageContent("managed-services", defaults);

  return (
    <CmsPage slug="managed-services" content={content}>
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
                  <Accent k="hero.title" className={styles.gradText} />
                </h1>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <a href="#contact" className="btn btn-primary">
                  <T k="hero.button" />
                </a>
              </div>

              <div className={styles.heroArt}>
                <CmsImg k="hero.image" altKey="hero.imageAlt" width={512} height={286} fetchPriority="high" />
                <span className={`${styles.pill} ${styles.pillLive}`}>
                  <span className={styles.liveDot} />
                  <T k="hero.badge1" />
                </span>
                <span className={`${styles.pill} ${styles.pillSla}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                  </svg>
                  <T k="hero.badge2" />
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

        {/* ---------- Capabilities ---------- */}
        <section className={`${styles.section} ${styles.ruled}`}>
          <div className="container">
            <div className={styles.head}>
              <h2>
                <Accent k="infrastructure.title" className={styles.gradText} />
              </h2>
              <p>
                <T k="infrastructure.text" />
              </p>
            </div>
            <ul className={styles.capGrid}>
              {content.infrastructure.items.map((_, i) => (
                <li className={styles.capCard} key={i}>
                  <span className={styles.iconBox}>
                    <CmsImg k={`infrastructure.items.${i}.image`} alt="" width={20} height={20} />
                  </span>
                  <T k={`infrastructure.items.${i}.title`} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Expertise ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.splitHead}>
              <div className={`${styles.head} ${styles.headLeft}`}>
                <h2>
                  <Accent k="expertise.title" className={styles.gradText} />
                </h2>
                <p>
                  <T k="expertise.text" />
                </p>
              </div>
              <a href="#contact" className={styles.outlineBtn}>
                <T k="expertise.button" /> <ArrowIcon />
              </a>
            </div>
            <ul className={styles.expGrid}>
              {content.expertise.items.map((_, i) => (
                <li className={styles.expCard} key={i}>
                  <span className={styles.iconBox}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {expertiseIcons[i % expertiseIcons.length]}
                    </svg>
                  </span>
                  <h3>
                    <T k={`expertise.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`expertise.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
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
            <a href="#contact" className="btn btn-primary btn-small">
              <T k="cta.button" />
              <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </section>

        {/* ---------- Delivery approach ---------- */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.head}>
              <h2>
                <Accent k="delivery.title" className={styles.gradText} />
              </h2>
              <p>
                <T k="delivery.text" />
              </p>
            </div>
            <ol className={styles.steps}>
              {content.delivery.steps.map((_, i) => (
                <li className={styles.stepCard} key={i}>
                  <span className={styles.stepNum}>{pad(i + 1)}</span>
                  <span className={styles.stepLabel}>
                    <T k="delivery.stepLabel" /> {i + 1}
                  </span>
                  <h3>
                    <T k={`delivery.steps.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`delivery.steps.${i}.text`} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Benefits ---------- */}
        <section className={`${styles.section} ${styles.tinted} ${styles.ruled}`}>
          <div className="container">
            <div className={styles.head}>
              <h2>
                <Accent k="benefits.title" className={styles.gradText} />
              </h2>
              <p>
                <T k="benefits.text" />
              </p>
            </div>
            <ul className={styles.benefitGrid}>
              {content.benefits.items.map((_, i) => (
                <li className={styles.benefitCard} key={i}>
                  <span className={styles.numChip}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`benefits.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`benefits.items.${i}.text`} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Challenges ---------- */}
        <section className={`${styles.section} ${styles.ruled}`}>
          <div className="container">
            <div className={styles.head}>
              <h2>
                <Accent k="challenges.title" className={styles.gradText} />
              </h2>
              <p>
                <T k="challenges.text" />
              </p>
            </div>
            <ul className={styles.csList}>
              {content.challenges.items.map((_, i) => (
                <li className={styles.csRow} key={i}>
                  <div className={styles.csLeft}>
                    <span className={styles.redDot} />
                    <div>
                      <span className={styles.csLabel}>
                        <T k="challenges.challengeLabel" />
                      </span>
                      <h3>
                        <T k={`challenges.items.${i}.challenge`} />
                      </h3>
                    </div>
                  </div>
                  <div className={styles.csRight}>
                    <span className={styles.greenDot} />
                    <div>
                      <span className={styles.solLabel}>
                        <T k="challenges.solutionLabel" /> <T k={`challenges.items.${i}.solution`} />
                      </span>
                      <p>
                        <T k={`challenges.items.${i}.text`} />
                      </p>
                    </div>
                  </div>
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
                <h2>
                  <Accent k="contact.title" className={styles.gradText} breakBefore />
                </h2>
                <p>
                  <T k="contact.text" />
                </p>
                <div className={styles.auditBox}>
                  <p className={styles.auditHead}>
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
                <ul className={styles.checkList}>
                  {content.contact.assurances.map((_, i) => (
                    <li key={i}>
                      <CheckIcon /> <T k={`contact.assurances.${i}.text`} />
                    </li>
                  ))}
                </ul>
              </div>
              <ContactPanel source="Managed Services" />
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={styles.section} id="faq">
          <div className="container">
            <div className={styles.head}>
              <h2>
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
