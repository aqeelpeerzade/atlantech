import Link from "next/link";
import ConsultationForm from "@/components/ConsultationForm/ConsultationForm";
import { Accent, CmsImg, CmsPage, EmailLink, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/home.json";
import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import { getPageContent, pageMetadata, siteOpenGraph } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import { PageFaq } from "./Faq";
import HeroScroll from "./HeroScroll";
import LazyVideo from "./LazyVideo";
import RevealOnScroll from "./RevealOnScroll";
import TechTiles from "./TechTiles";
import styles from "./page.module.css";

// The home page keeps the site's title and description (Settings) unless the SEO menu sets its own.
/** The home page's share card has its own title and text (US & UK content plan). */
const OG_TITLE = "Atlantech Global – IT Consulting Services in the US & UK";
const OG_DESCRIPTION =
  "AI, cloud, data and digital transformation from a technology consulting firm that helps US and UK enterprises grow with confidence.";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await pageMetadata("home", {});
  return {
    ...meta,
    openGraph: { ...(await siteOpenGraph()), ...meta.openGraph, title: OG_TITLE, description: OG_DESCRIPTION },
    twitter: { card: "summary_large_image", title: OG_TITLE, description: OG_DESCRIPTION },
  };
}

/** Icons of the three delivery highlights, in order (texts: about.highlights). */
const highlightIcons = [
  <path key="0" d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 010 18 15 15 0 010-18z" />
  </>,
  <path key="2" d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function HomePage() {
  const content = await getPageContent("home", defaults);

  return (
    <CmsPage slug="home" content={content}>
      <RevealOnScroll />
      <HeroScroll />

      <section className={styles.section} id="about">
        <div className={`container ${styles.aboutIntro}`}>
          <div className={styles.aboutMedia}>
            <CmsImg k="about.image" altKey="about.imageAlt" width={800} height={600} loading="lazy" decoding="async" />
            <p className={styles.aboutStat}>
              <strong>
                <T k="about.statValue" />
              </strong>
              <span>
                <T k="about.statLabel" />
              </span>
            </p>
          </div>
          <div>
            <p className="eyebrow-pill">
              <T k="about.eyebrow" />
            </p>
            <h2 className="section-title">
              <Accent k="about.title" className="text-purple" />
            </h2>
            <p className="section-body">
              <T k="about.text" />
            </p>
            {content.about.text2 && (
              <p className="section-body">
                <T k="about.text2" />
              </p>
            )}
            <ul className={styles.checks}>
              {content.about.highlights.map((_, i) => (
                <li key={i}>
                  <CheckIcon />
                  <T k={`about.highlights.${i}.title`} />
                </li>
              ))}
            </ul>
            <Link href="/who-we-are" className="btn btn-primary">
              <T k="about.button" /> <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className={`container ${styles.highlights}`}>
          {content.about.highlights.map((_, i) => (
            <article className={`${styles.highlight} ${styles.reveal}`} data-reveal style={delay(i * 90)} key={i}>
              <div className={styles.highlightHead}>
                <span className={styles.highlightIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {highlightIcons[i % highlightIcons.length]}
                  </svg>
                </span>
                <h3>
                  <T k={`about.highlights.${i}.title`} />
                </h3>
              </div>
              <p>
                <T k={`about.highlights.${i}.text`} />
              </p>
            </article>
          ))}
        </div>

        <div className={`container ${styles.impact}`}>
          <p className="eyebrow-pill center">
            <T k="impact.eyebrow" />
          </p>
          <h2 className="section-title center">
            <T k="impact.title" />
          </h2>
          <div className={styles.impactGrid}>
            {content.impact.items.map((_, i) => (
              <div className={`${styles.impactCard} ${styles.reveal}`} data-reveal style={delay(i * 90)} key={i}>
                <span className={styles.impactIcon}>
                  <img loading="lazy" decoding="async" src={asset("/images/starr.svg")} alt="" width={24} height={24} />
                </span>
                <p className={styles.impactNum}>
                  <T k={`impact.items.${i}.value`} />
                </p>
                <h3 className={styles.impactTitle}>
                  <T k={`impact.items.${i}.title`} />
                </h3>
                <p className={styles.impactSub}>
                  <T k={`impact.items.${i}.text`} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="services">
        <div className="container">
          <p className="eyebrow-pill">
            <T k="services.eyebrow" />
          </p>
          <h2 className="section-title">
            <Accent k="services.title" className="text-purple" />
          </h2>
          <p className="section-body">
            <T k="services.text" />
          </p>
          <div className={styles.serviceGrid}>
            {content.services.items.map((s, i) => (
              <article className={`${styles.serviceCard} ${styles.reveal}`} data-reveal style={delay((i % 3) * 90)} key={i}>
                <CmsImg k={`services.items.${i}.image`} alt="" width={640} height={480} loading="lazy" decoding="async" />
                <h3>
                  <T k={`services.items.${i}.title`} />
                </h3>
                <p>
                  <T k={`services.items.${i}.text`} />
                </p>
                <Link href={s.link} className={styles.serviceLink}>
                  <T k={`services.items.${i}.button`} /> <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
          <div className={styles.ctaStrip}>
            <LazyVideo src={asset(content.cta.video)} className={styles.ctaVideo} />
            <div className={styles.ctaOverlay} />
            <h2>
              <Accent k="cta.title" className="text-purple-light" />
            </h2>
            <p>
              <T k="cta.text" />
            </p>
            <a href="#contact" className="btn btn-primary">
              <T k="cta.button" /> <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="solutions">
        <div className="container">
          <div className={styles.reveal} data-reveal>
            <h2 className="section-title center">
              <Accent k="technologies.title" className="text-purple" />
            </h2>
            <p className="section-body center">
              <T k="technologies.text" />
            </p>
          </div>
          <div className={styles.techGrid}>
            <TechTiles />
          </div>
        </div>
      </section>

      <section className={styles.section} id="industries"></section>

      <section className={styles.section}>
        <div className="container">
          <p className="eyebrow-pill center">
            <T k="platforms.eyebrow" />
          </p>
          <h2 className="section-title center">
            <Accent k="platforms.title" className="text-purple" />
          </h2>
          <p className="section-body center">
            <T k="platforms.text" />
          </p>
          <ul className={styles.platformGrid}>
            {content.platforms.items.map((platform, i) => (
              <li className={styles.platform} key={i}>
                <span className={styles.platformIcon}>
                  <CmsImg k={`platforms.items.${i}.iconImage`} alt={`${platform.text} platform`} width={18} height={18} loading="lazy" decoding="async" />
                </span>
                <T k={`platforms.items.${i}.text`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`}>
        <div className="container">
          <p className="eyebrow-pill center">
            <T k="process.eyebrow" />
          </p>
          <h2 className="section-title center">
            <Accent k="process.title" className="text-purple" />
          </h2>
          <ol className={styles.process}>
            {content.process.steps.map((_, i) => (
              <li className={styles.step} key={i}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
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

      <section className={styles.section}>
        <div className="container">
          <div className={styles.splitHeader}>
            <div>
              <p className="eyebrow-pill">
                <T k="why.eyebrow" />
              </p>
              <h2 className="section-title">
                <Accent k="why.title" className="text-purple" />
              </h2>
            </div>
            <a href="contact" className="btn btn-primary">
              <T k="why.button" /> <ArrowIcon />
            </a>
          </div>
          <div className={styles.whyGrid}>
            {content.why.items.map((_, i) => (
              <article className={`${styles.whyCard} ${styles.reveal}`} data-reveal style={delay((i % 3) * 90)} key={i}>
                <span className={styles.whyIcon}>
                  <CmsImg k={`why.items.${i}.iconImage`} alt="" width={22} height={22} loading="lazy" decoding="async" />
                </span>
                <h3>
                  <T k={`why.items.${i}.title`} />
                </h3>
                <p>
                  <T k={`why.items.${i}.text`} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="insights">
        <div className="container">
          <p className="eyebrow-pill">
            <T k="insights.eyebrow" />
          </p>
          <h2 className="section-title">
            <Accent k="insights.title" className="text-purple" />
          </h2>
          <div className={styles.insightsGrid}>
            <article className={styles.featured}>
              <CmsImg k="insights.featuredImage" alt="" width={900} height={600} loading="lazy" decoding="async" />
              <span className={styles.featuredTag}>
                <T k="insights.featuredTag" />
              </span>
              <h3>
                <T k="insights.featuredTitle" />
              </h3>
              <p>
                <T k="insights.featuredMeta" />
              </p>
            </article>
            <div className={styles.articles}>
              {content.insights.articles.map((_, i) => (
                <article className={styles.article} key={i}>
                  <CmsImg k={`insights.articles.${i}.image`} alt="" width={140} height={140} loading="lazy" decoding="async" />
                  <div>
                    <span className={styles.articleCat}>
                      <T k={`insights.articles.${i}.category`} />
                    </span>
                    <h3>
                      <T k={`insights.articles.${i}.title`} />
                    </h3>
                    <p>
                      <T k={`insights.articles.${i}.readTime`} />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.darkCta}>
            <span className="eyebrow-pill dark">
              <T k="darkCta.eyebrow" />
            </span>
            <h2>
              <Accent k="darkCta.title" className="text-purple-light" />
            </h2>
            <p>
              <T k="darkCta.text" />
            </p>
            <div className={styles.actions}>
              <a href="#contact" className="btn btn-primary">
                <T k="darkCta.primaryButton" /> <ArrowIcon />
              </a>
              <Link href="/contact" className="btn btn-outline-dark">
                <T k="darkCta.secondaryButton" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className="container">
          <h2 className="section-title center">
            <Accent k="faq.title" className="text-purple" />
          </h2>
          <PageFaq />
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="contact">
        <div className={`container ${styles.contactGrid}`}>
          <div className={styles.contactInfo}>
            <p className="eyebrow-pill">
              <T k="contact.eyebrow" />
            </p>
            <h2 className="section-title">
              <Accent k="contact.title" className="text-purple" />
            </h2>
            <p className="section-body">
              <T k="contact.text" />
            </p>
            {content.contact.benefits.map((_, i) => (
              <div className={styles.benefit} key={i}>
                <span className={styles.benefitCheck}>
                  <CheckIcon />
                </span>
                <div>
                  <h3>
                    <T k={`contact.benefits.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`contact.benefits.${i}.text`} />
                  </p>
                </div>
              </div>
            ))}
            <dl className={styles.contactMeta}>
              <div>
                <dt>
                  <T k="contact.officesLabel" />
                </dt>
                <dd>
                  <T k="contact.offices" />
                </dd>
              </div>
              <div>
                <dt>
                  <T k="contact.emailLabel" />
                </dt>
                <dd>
                  <EmailLink />
                </dd>
              </div>
            </dl>
          </div>
          <ConsultationForm source="Homepage" />
        </div>
      </section>
    </CmsPage>
  );
}
