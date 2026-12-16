import type { Metadata } from "next";
import styles from "@/components/Legal/legal.module.css";
import { EmailLink } from "@/components/cms/Cms";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Atlantech Global collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {

  return (
    <div className={styles.content}>
      <h1>Privacy Policy</h1>
      <p className={styles.updated}>Last updated: 17th January 2026</p>
      <p>
        Atlantech Global respects your privacy and is committed to protecting your personal data in accordance with the
        Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and
        Sensitive Personal Data or Information) Rules, 2011.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect the following information:</p>
      <ul>
        <li>Name, email address, phone number, company details</li>
        <li>Business inquiries and communication data</li>
        <li>Technical data such as IP address, browser type, and device information</li>
      </ul>

      <h2>2. Sensitive Personal Data</h2>
      <p>
        We do not intentionally collect sensitive personal data such as passwords, financial information, health data, or
        biometric data unless explicitly required and consented.
      </p>

      <h2>3. Purpose of Data Collection</h2>
      <p>Your information is collected to:</p>
      <ul>
        <li>Respond to inquiries</li>
        <li>Provide services and support</li>
        <li>Improve our website and offerings</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>4. Consent</h2>
      <p>
        By submitting your personal information on our website, you consent to its collection, storage, processing, and use
        in accordance with this Privacy Policy.
      </p>

      <h2>5. Data Storage &amp; Security</h2>
      <p>
        We implement reasonable security practices including administrative, technical, and physical safeguards to protect
        your data from unauthorized access, loss, or misuse.
      </p>

      <h2>6. Data Sharing &amp; Disclosure</h2>
      <p>We do not sell or rent your personal data. Information may be shared:</p>
      <ul>
        <li>With authorized employees or service providers</li>
        <li>When required by law or government authorities</li>
        <li>To protect our legal rights</li>
      </ul>

      <h2 id="cookies">7. Cookies &amp; Tracking Technologies</h2>
      <p>
        Our website may use cookies and similar technologies to enhance user experience. You may disable cookies through your
        browser settings.
      </p>

      <h2>8. Data Retention</h2>
      <p>We retain personal data only for as long as necessary to fulfill the purposes outlined or as required by law.</p>

      <h2>9. User Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access and review your personal data</li>
        <li>Request correction or deletion</li>
        <li>Withdraw consent by contacting us</li>
      </ul>

      <h2>10. Grievance Officer</h2>
      <p>In accordance with IT Rules, the grievance officer details are:</p>
      <p>
        <strong>Name:</strong> Arunim Das
        <br />
        <strong>Email:</strong> <a href="mailto:arunim.d@atlantechglobal.com">arunim.d@atlantechglobal.com</a>
      </p>
      <p>We will address grievances within the time prescribed by law.</p>

      <h2>11. Changes to Privacy Policy</h2>
      <p>We may update this Privacy Policy periodically. Updates will be posted on this page.</p>

      <h2>12. Contact us</h2>
      <p>
        For privacy-related concerns, contact:
        <br />
        <strong>Email:</strong> <EmailLink />
      </p>

      <div className={styles.notice}>
        Disclaimer: This document is a general template and does not constitute legal advice. For complete compliance,
        consult a qualified legal professional.
      </div>
    </div>
  );
}
