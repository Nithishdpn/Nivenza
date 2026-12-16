import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";

export const metadata: Metadata = {
  title: "Cookie Policy - PJN Technologies",
  description:
    "Cookie Policy explaining browser storage, theme preferences, and tag management technologies used on pjntech.com.",
  alternates: {
    canonical: `${SITE_URL}/cookie-policy`,
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalDocumentLayout
      title="Cookie Policy"
      lastUpdated="December 14, 2026"
      currentPath="/cookie-policy"
    >
      <section>
        <h2>1. What Are Cookies &amp; Local Storage?</h2>
        <p>
          Cookies and browser local storage are small files stored on your
          device by websites to remember preferences, ensure technical
          functionality, and measure site usage.
        </p>
      </section>

      <section>
        <h2>2. Essential &amp; Preference Storage</h2>
        <p>
          Our Site uses browser storage strictly necessary to remember your
          selected display theme (Light Mode or Dark Mode) across page visits
          and ensure consistent page rendering.
        </p>
      </section>

      <section>
        <h2>3. Tag Management &amp; Analytics</h2>
        <p>
          This Site loads Google Tag Manager (container ID{" "}
          <code>{SITE_CONFIG.gtmId}</code>). Depending on which analytics or
          measurement tags are active inside that container, third-party
          analytics cookies may be set to understand aggregated visitor activity.{" "}
          <strong>
            [Confirm exact analytics/marketing tags active in GTM and whether a
            cookie consent banner is required for target regions]
          </strong>
          .
        </p>
      </section>

      <section>
        <h2>4. Managing Browser Preferences</h2>
        <p>
          You can control, block, or clear cookies and local storage at any time
          through your browser settings. Note that disabling local storage may
          reset your saved Light/Dark theme selection to your operating
          system default.
        </p>
      </section>

      <section>
        <h2>5. Updates &amp; Contact</h2>
        <p>
          We may update this Cookie Policy when integrations change. For
          questions, contact{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
