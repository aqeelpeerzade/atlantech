import ContactForm from "@/components/ContactForm/ContactForm";
import { CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/contact.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import ContactDetails from "./ContactDetails";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("contact", {
    title: "Contact Us",
    description:
      "Talk to Atlantech Global's experts about AI, digital transformation, cloud and product engineering. Offices in India and Kuwait, with a response within 24 hours.",
    alternates: { canonical: "/contact/" },
  });

const pinIcon = (
  <>
    <path d="M12 22s7-7.4 7-12.5A7 7 0 0 0 5 9.5C5 14.6 12 22 12 22z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>
);

/** Icons of the three benefit cards, in order (texts: content/pages/contact.json → benefits). */
const benefitIcons = [
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </>,
  <path key="audit" d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z" />,
  pinIcon,
];

export default async function ContactPage() {
  const content = await getPageContent("contact", defaults);

  return (
    <CmsPage slug="contact" content={content}>
      <section className={styles.page}>
        <div className={`container ${styles.hero}`}>
          <p className="eyebrow-pill center">
            <T k="hero.eyebrow" />
          </p>
          <h1 className={styles.title}>
            <T k="hero.title" /> <span className="text-purple"><T k="hero.titleAccent" /></span>
          </h1>
          <p className="section-body center">
            <T k="hero.text" />
          </p>
        </div>

        <div className={`container ${styles.grid}`}>
          <div className={styles.infoCard}>
            <h2>
              <T k="details.heading" />
            </h2>
            <ContactDetails />
          </div>

          <div className={styles.formCard}>
            <p className="eyebrow-pill">
              <T k="form.eyebrow" />
            </p>
            <h2 className={styles.formTitle}>
              <T k="form.title" />
            </h2>
            <ContactForm />
          </div>
        </div>

        <ul className={`container ${styles.perks}`}>
          {content.benefits.items.map((_, i) => (
            <li className={styles.perk} key={i}>
              <span className={styles.perkIcon}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {benefitIcons[i]}
                </svg>
              </span>
              <h3>
                <T k={`benefits.items.${i}.title`} />
              </h3>
              <p>
                <T k={`benefits.items.${i}.text`} />
              </p>
            </li>
          ))}
        </ul>
      </section>
    </CmsPage>
  );
}
