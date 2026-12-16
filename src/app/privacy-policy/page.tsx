import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata: Metadata = {
  title: "Privacy Policy - PJN Technologies",
  description:
    "Privacy Policy for PJN Technologies Pvt Ltd outlining how website inquiries, technical telemetry, and contact details are handled.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      lastUpdated="December 14, 2026"
      currentPath="/privacy-policy"
    >
      <section>
        <h2>1. Introduction</h2>
        <p>
          This Privacy Policy describes how {SITE_CONFIG.legalName} (&ldquo;PJN
          Technologies&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
          &ldquo;us&rdquo;) handles information submitted through{" "}
          <code>pjntech.com</code> and related service inquiry pages.
        </p>
      </section>

      <section>
        <h2>2. Information You Provide</h2>
        <p>
          When you submit a contact, project-initiation, consultation, or career
          inquiry form on our website, we collect only the details you choose to
          provide, such as:
        </p>
        <ul>
          <li>First and last name</li>
          <li>Email address and phone number</li>
          <li>Project details, inquiry message, or optional portfolio/resume links</li>
        </ul>
      </section>

      <section>
        <h2>3. Technical &amp; Analytics Information</h2>
        <p>
          Our website uses Google Tag Manager (container ID{" "}
          <code>{SITE_CONFIG.gtmId}</code>) and standard web server logs to
          understand traffic patterns and maintain site reliability. Specific
          analytics tags configured within Google Tag Manager should be audited
          and documented here before production launch:{" "}
          <strong>
            [Confirm active GTM tags / GA4 properties &amp; cookie consent
            requirements]
          </strong>
          .
        </p>
      </section>

      <section>
        <h2>4. How We Use Information</h2>
        <ul>
          <li>To respond to business, technical consultation, and career inquiries</li>
          <li>To prepare project proposals or schedules requested by you</li>
          <li>To protect our forms against automated spam and abuse</li>
        </ul>
        <p className="mt-3">
          We do not sell your personal contact information to third parties.
        </p>
      </section>

      <section>
        <h2>5. Email Delivery &amp; Service Providers</h2>
        <p>
          Form submissions are processed server-side to deliver inquiries to our
          internal team inbox and, where enabled, send confirmation replies.{" "}
          <strong>
            [Confirm production email service provider — e.g., Resend or Google
            Workspace SMTP — and hosting region prior to production]
          </strong>
          .
        </p>
      </section>

      <section>
        <h2>6. Data Retention &amp; Your Rights</h2>
        <p>
          We retain inquiry records only as long as needed to communicate with
          you or fulfill legitimate business purposes.{" "}
          <strong>
            [Confirm exact retention period and applicable regional rights — e.g.
            DPDP, GDPR, or CCPA — with company legal counsel]
          </strong>
          . You may request access, correction, or deletion of your submitted
          contact details by emailing{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>7. Contact Information</h2>
        <p>
          {SITE_CONFIG.legalName}
          <br />
          Registered Address:{" "}
          <strong>[Confirm official registered business address]</strong>
          <br />
          Email:{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
