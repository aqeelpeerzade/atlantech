import type { Metadata } from "next";
import styles from "@/components/Legal/legal.module.css";
import { EmailLink } from "@/components/cms/Cms";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions for using the Atlantech Global website and services.",
  alternates: { canonical: "/terms-of-service/" },
};

export default function TermsOfServicePage() {

  return (
    <div className={styles.content}>
      <h1>Terms &amp; Conditions</h1>
      <p className={styles.updated}>Last updated: 17th January 2026</p>
      <p>
        Welcome to Atlantech Global (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;). By accessing or
        using our website and services, you agree to be bound by these Terms &amp; Conditions (&quot;Terms&quot;). If you do
        not agree, please do not use the website.
      </p>

      <h2>1. About Atlantech Global</h2>
      <p>
        Atlantech Global provides IT solutions, digital transformation services, software development, consulting, and
        related services. The information on this website is for general informational purposes only.
      </p>

      <h2>2. Eligibility</h2>
      <p>By using this website, you confirm that:</p>
      <ul>
        <li>You are legally capable of entering into a binding contract under Indian law.</li>
        <li>You are at least 18 years of age.</li>
      </ul>

      <h2>3. Use of Website</h2>
      <p>You agree to use the website only for lawful purposes and in compliance with:</p>
      <ul>
        <li>The Information Technology Act, 2000</li>
        <li>Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021</li>
        <li>Applicable rules, regulations, and laws in India</li>
      </ul>
      <p>You must not:</p>
      <ul>
        <li>Violate any applicable law or regulation</li>
        <li>Upload malicious code, viruses, or harmful data</li>
        <li>Attempt unauthorized access to systems or networks</li>
        <li>Misuse content or intellectual property</li>
      </ul>

      <h2>4. Intellectual Property Rights</h2>
      <p>
        All content on this website including text, graphics, logos, designs, software, and trademarks are the property of
        Atlantech Global or its licensors and are protected under Indian intellectual property laws.
      </p>
      <p>You may not copy, reproduce, distribute, or exploit any content without prior written consent.</p>

      <h2>5. Services &amp; Engagement</h2>
      <p>
        Any engagement for services shall be governed by a separate written agreement, proposal, or contract. Website content
        does not constitute a binding offer.
      </p>

      <h2>6. Third-Party Links</h2>
      <p>
        Our website may use links to third-party websites. Atlantech Global does not control or endorse such websites and is
        not responsible for their content, policies, or practices.
      </p>

      <h2>7. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law:</p>
      <ul>
        <li>Atlantech Global shall not be liable for any indirect, incidental, consequential, or special damages.</li>
        <li>We do not guarantee uninterrupted or error-free operation of the website.</li>
      </ul>

      <h2>8. Disclaimer</h2>
      <p>
        The website and its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis. We make no
        warranties, express or implied, regarding accuracy, reliability, or suitability.
      </p>

      <h2>9. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless Atlantech Global, its directors, employees, and partners from any claims
        arising out of your use of the website or violation of these Terms.
      </p>

      <h2>10. Termination</h2>
      <p>
        We reserve the right to suspend or terminate access to the website without notice for any violation of these Terms or
        applicable laws.
      </p>

      <h2>11. Governing Law &amp; Jurisdiction</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of India. Courts located in India shall
        have exclusive jurisdiction.
      </p>

      <h2>12. Changes to Terms</h2>
      <p>We may update these Terms from time to time. Continued use of the website constitutes acceptance of the revised Terms.</p>

      <h2>13. Contact Information</h2>
      <p>
        For any queries regarding these Terms, contact us at:
        <br />
        <strong>Email:</strong> <EmailLink />
      </p>
    </div>
  );
}
