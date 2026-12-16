import ConsultationForm from "@/components/ConsultationForm/ConsultationForm";
import { CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/who-we-are.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import { ArrowIcon, CheckIcon } from "@/lib/icons";
import ApproachCarousel from "./ApproachCarousel";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("who-we-are", {
    title: "Who We Are",
    description:
      "Meet Atlantech Global — a technology and consulting partner that designs, builds and scales the digital core of growing enterprises with AI, cloud and data.",
    alternates: { canonical: "/who-we-are/" },
  });

/** Mission and vision cards: icon + the section of the page content they show. */
const missionCards = [
  { section: "mission", icon: <path d="M5 3v18M5 4h13l-2.5 4L18 12H5" /> },
  {
    section: "vision",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </>
    ),
  },
] as const;

/** Icons of the four future-ready cards, in order (texts: future.items). */
const futureIcons = [
  <path key="0" d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />,
  <path key="1" d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
  <path key="2" d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />,
  <path key="3" d="M4 4v6h6M20 20v-6h-6M20 10a8 8 0 0 0-14.5-4.5L4 8M4 14a8 8 0 0 0 14.5 4.5L20 16" />,
];

export default async function WhoWeArePage() {
  const content = await getPageContent("who-we-are", defaults);

  return (
    <CmsPage slug="who-we-are" content={content}>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow-pill center">
            <T k="hero.eyebrow" />
          </p>
          <h1 className={styles.title}>
            <T k="hero.title" /> <span className="text-purple"><T k="hero.titleAccent" /></span>
          </h1>
          <p className="section-body center">
            <T k="hero.text" />
          </p>
          <a href="#contact" className="btn btn-primary">
            <T k="hero.button" /> <ArrowIcon />
          </a>
          <div className={styles.banner}>
            <CmsImg k="hero.image" altKey="hero.imageAlt" width={1600} height={686} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className={styles.about}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introPhoto}>
              <CmsImg k="about.image" altKey="about.imageAlt" width={800} height={900} loading="lazy" decoding="async" />
            </div>
            <div className={styles.introCard}>
              <p className={styles.kicker}>
                <T k="about.eyebrow" />
              </p>
              <h2 className={styles.heading}>
                <T k="about.title" />
              </h2>
              <p className={styles.body}>
                <T k="about.text" />
              </p>
              <p className={styles.body}>
                <T k="about.text2" />
              </p>
            </div>
          </div>

          <div className={styles.missionGrid}>
            {missionCards.map(({ section, icon }) => (
              <article className={styles.card} key={section}>
                <span className={styles.missionIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {icon}
                  </svg>
                </span>
                <h3>
                  <T k={`${section}.title`} />
                </h3>
                <p>
                  <T k={`${section}.text`} />
                </p>
                <ul className={styles.checks}>
                  {(["point1", "point2", "point3"] as const).map((point) => (
                    <li key={point}>
                      <span className={styles.check}>
                        <CheckIcon />
                      </span>
                      <T k={`${section}.${point}`} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.future}>
        <div className="container">
          <p className={styles.kicker}>
            <T k="future.eyebrow" />
          </p>
          <h2 className={styles.heading}>
            <T k="future.title" />
          </h2>

          <div className={styles.futureGrid}>
            <div className={styles.futureCards}>
              {content.future.items.map((_, i) => (
                <article className={styles.card} key={i}>
                  <span className={styles.futureIcon}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {futureIcons[i]}
                    </svg>
                  </span>
                  <h3>
                    <T k={`future.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`future.items.${i}.text`} />
                  </p>
                </article>
              ))}
            </div>
            <div className={styles.futureImage}>
              <CmsImg k="future.image" altKey="future.imageAlt" width={800} height={600} loading="lazy" decoding="async" />
              <div className={styles.futureCaption}>
                <span className={styles.liveTag}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2a10 10 0 1 0 10 10M12 12l4-4" />
                  </svg>
                  <T k="future.imageTag" />
                </span>
                <p>
                  <T k="future.imageCaption" />
                </p>
              </div>
            </div>
          </div>

          <div className={styles.compliance}>
            <span className={styles.complianceIcon}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </span>
            <div className={styles.complianceText}>
              <h3>
                <T k="compliance.title" />
              </h3>
              <p>
                <T k="compliance.text" />
              </p>
            </div>
            <a href="#approach" className={styles.complianceBtn}>
              <T k="compliance.button" />
            </a>
          </div>
        </div>
      </section>

      <section className={styles.approach} id="approach">
        <div className="container">
          <ApproachCarousel />
        </div>
      </section>

      <section className={styles.consultation} id="contact">
        <div className="container">
          <div className={styles.consultationCard}>
            <div className={styles.consultationInfo}>
              <p className="eyebrow-pill">
                <T k="contact.eyebrow" />
              </p>
              <h2>
                <T k="contact.title" />
              </h2>
              <p>
                <T k="contact.text" />
              </p>
              <div className={styles.consultationBenefit}>
                <span className={styles.consultationCheck}>
                  <CheckIcon />
                </span>
                <div>
                  <h3>
                    <T k="contact.benefitTitle" />
                  </h3>
                  <p>
                    <T k="contact.benefitText" />
                  </p>
                </div>
              </div>
            </div>
            <ConsultationForm source="Who We Are page" flat />
          </div>
        </div>
      </section>
    </CmsPage>
  );
}
