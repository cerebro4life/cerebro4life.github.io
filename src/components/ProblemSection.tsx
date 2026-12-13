import { PROBLEM_POINTS } from "../data/cerebroData";

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-secondary text-3xl sm:text-5xl leading-[1.08] text-[var(--ink-primary)] m-0">
              The Problem
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[46ch]">
              University computer labs still run unmanaged Windows 10 machines alongside
              disconnected file portals. Students lose lecture projects the moment a PC resets,
              doctors juggle different platforms for every class, and shared workstations drift
              into clutter.
            </p>

            <div className="mt-8 pt-6 border-t border-[var(--rule-subtle)] space-y-3 text-sm text-[var(--ink-muted)]">
              <p className="m-0">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Targeted Segments:
                </strong>{" "}
                College Students (Years 1–4 across CS, Engineering, Design, Business) and College
                Doctors / TAs.
              </p>
              <p className="m-0">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Current Reality:
                </strong>{" "}
                Google Drive for one course, Google Classroom for another, USB drives for lab
                backups, and open Windows 10 desktops anyone can modify.
              </p>
            </div>
          </div>

          {/* Right Editorial Hairline List (no repetitive icon card grid) */}
          <div className="lg:col-span-7 border-t border-[var(--rule-strong)]">
            {PROBLEM_POINTS.map((point) => (
              <article
                key={point.title}
                className="py-7 sm:py-8 border-b border-[var(--rule-subtle)] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3">
                  <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-[var(--bg-surface-alt)] text-[var(--ink-secondary)] border border-[var(--rule-subtle)]">
                    {point.audience}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-secondary text-xl sm:text-2xl text-[var(--ink-primary)] m-0 leading-snug">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed m-0 max-w-[60ch]">
                    {point.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
