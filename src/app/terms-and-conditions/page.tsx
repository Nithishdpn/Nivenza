import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions - PJN Technologies",
  description:
    "Terms and Conditions governing use of the PJN Technologies website and inquiry services.",
  alternates: {
    canonical: `${SITE_URL}/terms-and-conditions`,
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      title="Terms & Conditions"
      lastUpdated="December 14, 2026"
      currentPath="/terms-and-conditions"
    >
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using <code>pjntech.com</code> (the &ldquo;Site&rdquo;),
          operated by {SITE_CONFIG.legalName} (&ldquo;PJN Technologies&rdquo;),
          you agree to comply with these Terms &amp; Conditions. If you do not
          agree, please refrain from using the Site.
        </p>
      </section>

      <section>
        <h2>2. Informational Purpose &amp; Client Engagements</h2>
        <p>
          Content published on this Site—including service descriptions, metrics,
          and case studies—is provided for general informational purposes. Any
          commercial software development, consulting, AI, or marketing
          engagement with {SITE_CONFIG.legalName} is governed solely by a
          separate written Master Services Agreement (MSA) or Statement of Work
          (SOW) executed by both parties.
        </p>
      </section>

      <section>
        <h2>3. Intellectual Property</h2>
        <p>
          All website text, graphics, brand marks, and code on this Site belong
          to {SITE_CONFIG.legalName} or their respective owners and partners
          displayed with attribution. You may not copy, redistribute, or scrape
          Site materials for commercial resale without prior written permission.
        </p>
      </section>

      <section>
        <h2>4. Acceptable Use</h2>
        <ul>
          <li>
            You agree not to submit automated spam, malicious payloads, or
            unauthorized requests to our contact or API endpoints.
          </li>
          <li>
            You agree not to attempt to bypass security controls, rate limits,
            or access non-public infrastructure.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Third-Party Links</h2>
        <p>
          Portfolio items, case studies, and footer links may reference external
          client or social media websites. {SITE_CONFIG.legalName} is not
          responsible for the content or availability of external sites.
        </p>
      </section>

      <section>
        <h2>6. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, the Site is
          provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          basis without warranties of uninterrupted availability.
        </p>
      </section>

      <section>
        <h2>7. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the
          laws of{" "}
          <strong>
            [Confirm governing country/state jurisdiction and venue courts with
            company legal counsel]
          </strong>
          .
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
