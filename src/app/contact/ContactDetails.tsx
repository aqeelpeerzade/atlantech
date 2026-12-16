"use client";

/** The contact list: e-mail, phones and offices come from the admin's Settings. */
import { T, useSettings } from "@/components/cms/Cms";
import styles from "./page.module.css";

const phoneIcon = (
  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" />
);
const pinIcon = (
  <>
    <path d="M12 22s7-7.4 7-12.5A7 7 0 0 0 5 9.5C5 14.6 12 22 12 22z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>
);
const officeIcon = (
  <>
    <path d="M7 22V2h10v20" />
    <path d="M4 22h16" />
    <path d="M10 6h1M14 6h1M10 10h1M14 10h1M10 14h1M14 14h1M10 18h1M14 18h1" />
  </>
);
const mailIcon = (
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </>
);

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export default function ContactDetails() {
  const s = useSettings();
  const items = [
    { id: "email", label: s.email, href: `mailto:${s.email}`, icon: mailIcon },
    { id: "offices", label: <T k="details.officesLabel" />, icon: officeIcon },
    { id: "addressIndia", label: s.addressIndia, icon: pinIcon },
    { id: "phoneIndia", label: s.phoneIndia, href: telHref(s.phoneIndia), icon: phoneIcon },
    { id: "addressKuwait", label: s.addressKuwait, icon: pinIcon },
    { id: "phoneKuwait", label: s.phoneKuwait, href: telHref(s.phoneKuwait), icon: phoneIcon },
  ];

  return (
    <ul className={styles.infoList}>
      {items.map((item) => (
        <li key={item.id}>
          <span className={styles.infoIcon}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {item.icon}
            </svg>
          </span>
          {item.href ? <a href={item.href}>{item.label}</a> : item.label}
        </li>
      ))}
    </ul>
  );
}
