import Image from "next/image";
import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const CLIENT_LOGO_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

interface ContactShowcaseProps {
  mode: "contact" | "getstart";
  formHeading: string;
  submitLabel: string;
}

export function ContactShowcase({
  mode,
  formHeading,
  submitLabel,
}: ContactShowcaseProps) {
  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#0c101d] grid md:grid-cols-12">
      {/* Left section: Clients + Stats */}
      <div className="md:col-span-5 bg-slate-900 p-6 sm:p-8 text-white flex flex-col justify-between dark:bg-[#080b14] md:border-r md:border-white/10">
        <div>
          <h2 className="text-lg font-semibold mb-5 text-white">Our Clients</h2>
          <div className="grid grid-cols-3 gap-3 mb-8">
            {CLIENT_LOGO_IDS.map((num) => (
              <div
                key={num}
                className="flex h-12 items-center justify-center rounded-lg bg-white/5 px-2 py-1.5 border border-white/10"
              >
                <Image
                  src={`/assets/clients_contact/${num}.png`}
                  alt={`PJN Technologies client ${num}`}
                  width={90}
                  height={36}
                  className="h-8 w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
            <div>
              <p className="text-xl font-semibold text-blue-400">
                <AnimatedCounter value="50+" />
              </p>
              <p className="text-xs text-slate-400">Projects Delivered</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-indigo-400">
                <AnimatedCounter value="12+" />
              </p>
              <p className="text-xs text-slate-400">Years Expertise</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-purple-400">
                <AnimatedCounter value="450+" />
              </p>
              <p className="text-xs text-slate-400">Talented Minds</p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5">
          <p className="text-xs uppercase tracking-wider text-slate-400 mb-2">
            Direct Email
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-300 hover:text-blue-200 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>

      {/* Right section: Form */}
      <div className="md:col-span-7 p-6 sm:p-8">
        <ContactForm
          mode={mode}
          heading={formHeading}
          submitLabel={submitLabel}
        />
      </div>
    </div>
  );
}
