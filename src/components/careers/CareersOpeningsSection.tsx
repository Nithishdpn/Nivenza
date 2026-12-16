"use client";

import { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import openingsJson from "@/data/careers-openings.json";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";

export interface CareerOpening {
  id: string;
  role: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  postedDate: string;
  summary: string;
  description: string;
  requiredSkills: string[];
  active?: boolean;
}

const ALL_OPENINGS: CareerOpening[] = (openingsJson.openings ?? []).filter(
  (job) => job.active !== false
);

export function CareersOpeningsSection() {
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);

  const positionOptions = ALL_OPENINGS.map((job) => job.role);

  const handleSelectOpening = (job: CareerOpening) => {
    setSelectedJob((prev) => {
      const next = prev?.id === job.id ? null : job;
      return next;
    });
    setShowApplyForm(false);
  };

  const handleApplyForSelected = () => {
    setShowApplyForm(true);
    window.setTimeout(() => {
      const applyEl = document.getElementById("apply");
      if (applyEl) {
        const top = applyEl.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }, 60);
  };

  return (
    <>
      {/* Open Positions — Clean text-only SpotlightCards (no images for positions) */}
      <section
        id="open-positions"
        className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 pb-20 sm:py-10 sm:pb-20 scroll-mt-24"
      >
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Open Roles
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Open Positions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#a4a4ab]">
              Click any opening below to inspect the full role details and apply
              directly.
            </p>
          </div>

          {ALL_OPENINGS.length === 0 ? (
            <HomeSpotlightCard className="relative z-10 mx-auto max-w-3xl rounded-[22px] p-8 sm:p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200">
                <Briefcase className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                We don&apos;t have any open positions at the moment, but
                we&apos;re always interested in connecting with talented people.
              </p>
              <div className="mt-7 flex justify-center">
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=Career%20Inquiry%20-%20PJN%20Technologies`}
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-[#151517] dark:text-slate-200 dark:hover:bg-[#19191d]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email {SITE_CONFIG.email}
                </a>
              </div>
            </HomeSpotlightCard>
          ) : (
            <div className="relative z-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ALL_OPENINGS.map((job) => {
                  const isSelected = selectedJob?.id === job.id;
                  return (
                    <button
                      key={job.id}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => handleSelectOpening(job)}
                      aria-expanded={isSelected}
                      className={`group text-left block h-full rounded-[22px] transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                        isSelected ? "ring-2 ring-purple-500/80" : ""
                      }`}
                    >
                      <HomeSpotlightCard className="flex h-full flex-col justify-between rounded-[22px] p-2">
                        <div>
                          <div className="mb-4 flex items-center justify-between gap-2 rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-3.5 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-purple-700 dark:text-purple-300">
                              {job.department}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-[#a4a4ab]">
                              <Calendar
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              {job.postedDate}
                            </span>
                          </div>

                          <div className="px-3">
                            <h3 className="text-[19px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                              {job.role}
                            </h3>

                            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-600 dark:text-[#a4a4ab]">
                              <span className="inline-flex items-center gap-1">
                                <Clock
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                {job.experience}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                {job.location}
                              </span>
                            </div>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                              {job.summary}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {job.requiredSkills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-[8px] border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-[#0b0b0c] dark:text-[#a4a4ab]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.025] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-purple-700 dark:border-white/[0.075] dark:bg-[#0b0b0c] dark:text-[#fafafa]">
                          <span>
                            {isSelected
                              ? "Viewing Details"
                              : "View Details & Apply"}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </HomeSpotlightCard>
                    </button>
                  );
                })}
              </div>

              {/* Expanded Role Details Panel when an Opening Card is Clicked */}
              {selectedJob && (
                <div id="selected-role-details">
                  <HomeSpotlightCard className="rounded-[22px] p-2 sm:p-3">
                    <div className="reactbits-dot-surface rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.02] p-5 sm:p-7 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-purple-700 dark:text-purple-300">
                            <span>{selectedJob.department}</span>
                            <span>&bull;</span>
                            <span>{selectedJob.employmentType}</span>
                            <span>&bull;</span>
                            <span>Posted {selectedJob.postedDate}</span>
                          </div>
                          <h3 className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                            {selectedJob.role}
                          </h3>
                          <div className="mt-2 flex flex-wrap gap-4 font-mono text-xs text-slate-600 dark:text-[#a4a4ab]">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-4 w-4" aria-hidden="true" />
                              Experience: {selectedJob.experience}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-4 w-4" aria-hidden="true" />
                              {selectedJob.location}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => {
                            setSelectedJob(null);
                            setShowApplyForm(false);
                          }}
                          aria-label="Close role details"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/15 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-5 grid gap-6 md:grid-cols-12">
                        <div className="md:col-span-7 space-y-3">
                          <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#a4a4ab]">
                            Role Overview
                          </h4>
                          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                            {selectedJob.description}
                          </p>
                        </div>

                        <div className="md:col-span-5 space-y-3">
                          <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#a4a4ab]">
                            Required Skills
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {selectedJob.requiredSkills.map((skill) => (
                              <li
                                key={skill}
                                className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200"
                              >
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400"
                                  aria-hidden="true"
                                />
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4 dark:border-white/[0.08]">
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#a4a4ab]">
                          {showApplyForm ? (
                            <>
                              Application form open below for{" "}
                              <strong className="text-slate-900 dark:text-[#fafafa]">
                                {selectedJob.role}
                              </strong>
                              .
                            </>
                          ) : (
                            <>
                              Ready to apply for{" "}
                              <strong className="text-slate-900 dark:text-[#fafafa]">
                                {selectedJob.role}
                              </strong>
                              ?
                            </>
                          )}
                        </p>
                        <button
                          type="button"
                          data-apply-role-btn
                          suppressHydrationWarning
                          onClick={handleApplyForSelected}
                          className="inline-flex items-center gap-2 rounded-[12px] bg-slate-950 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-[#fafafa] dark:text-[#0b0b0c] dark:hover:bg-white"
                        >
                          Apply for {selectedJob.role}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </HomeSpotlightCard>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Careers Application Form — hidden unless user selects a job opening AND clicks the Apply button */}
      {selectedJob && showApplyForm && (
        <section
          id="apply"
          className="mx-auto max-w-3xl px-4 sm:px-6 pt-2 pb-20 scroll-mt-24 animate-fade-up"
        >
          <div className="rounded-[22px] border border-purple-200/80 bg-white/95 p-2 shadow-[0_10px_36px_rgba(15,23,42,0.08)] dark:border-transparent dark:bg-[#151517] dark:shadow-[0_10px_40px_rgba(0,0,0,0.4),inset_0_0_0_1px_rgba(255,255,255,0.075)]">
            <div className="reactbits-dot-surface relative overflow-hidden rounded-[16px] border border-slate-900/[0.07] bg-white/90 p-5 sm:p-8 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_45%,rgba(255,255,255,0.82)_100%)] dark:bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_42%,rgba(11,11,12,0.86)_100%)]"
              />
              <div className="relative z-10">
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200/70 pb-3.5 dark:border-white/[0.08]">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-purple-700 dark:text-purple-300">
                    Role Application &bull; {selectedJob.department}
                  </span>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setShowApplyForm(false)}
                    aria-label="Close application form"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>

                <ContactForm
                  mode="careers"
                  heading={`Apply for ${selectedJob.role}`}
                  submitLabel="Submit Application"
                  selectedPosition={selectedJob.role}
                  positionOptions={positionOptions}
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
