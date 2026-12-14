import {
  IconArrowRight,
  IconChevronRight,
  IconCloudSync,
  IconDesktop,
  IconLockOn,
  IconMobile,
} from "./AkarIcons";
import { LiquidPanel, LiquidPillButton } from "./LiquidGlass";

interface IntroductionProps {
  theme: "dark" | "light";
}

export function Introduction({ theme }: IntroductionProps) {
  const hultLockupSrc =
    theme === "dark"
      ? `${import.meta.env.BASE_URL}assets/ef-hult-prize-sams-white.png`
      : `${import.meta.env.BASE_URL}assets/ef-hult-prize-sams-color.png`;

  return (
    <section
      id="introduction"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle Figma Indigo-Violet Ambient Wash + Optical Grid (no wallpaper image) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "var(--ambient-top), var(--ambient-left)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cerebro-optic-grid" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Direct Introduction Copy (No eyebrow above H1) */}
          <div className="lg:col-span-7 min-w-0">
            <h1 className="font-primary text-[clamp(1.2rem,2.3vw,2.15rem)] leading-[1.3] text-[var(--ink-primary)] text-balance m-0">
              One locked OS ecosystem for every university lab.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[var(--ink-secondary)] max-w-[62ch] leading-relaxed">
              <strong className="font-semibold text-[var(--ink-primary)]">CEREBRO</strong> is an
              all-in-one OS and app lock layer that turns shared university computers into a
              clean, unified academic space — syncing lab projects straight to the university
              cloud and students' personal companion apps while letting doctors run sessions,
              materials, and practical exams from one console.
            </p>

            {/* Real Optical Liquid-Glass Pill Actions with 60fps Direct-DOM Spring Press-Squish */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <LiquidPillButton
                href="#solution"
                tone="accent"
                className="font-secondary px-6 py-3.5 text-sm sm:text-base tracking-wide"
              >
                <span>Explore Our Solution</span>
                <IconArrowRight size={17} />
              </LiquidPillButton>

              <LiquidPillButton
                href="#comparison"
                tone="glass"
                className="font-secondary px-6 py-3.5 text-sm sm:text-base tracking-wide"
              >
                <span>Compare Against Existing Tools</span>
              </LiquidPillButton>
            </div>

            {/* Clean Architectural Scope Strip with EF Hult Prize SAMS Lockup */}
            <dl className="mt-11 pt-6 border-t border-[var(--rule-subtle)] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6">
                <dt className="sr-only">Competition</dt>
                <dd className="m-0">
                  <img
                    src={hultLockupSrc}
                    alt="EF Hult Prize — Sadat Academy For Management Sciences"
                    className="h-10 sm:h-12 w-auto max-w-full object-contain select-none"
                  />
                </dd>
              </div>
              <div className="sm:col-span-3">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">Targeted UN Goal</dt>
                <dd className="mt-1.5 font-secondary text-base text-[var(--ink-primary)] m-0">
                  SDG 4 · Quality Education
                </dd>
              </div>
              <div className="sm:col-span-3">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">Built For</dt>
                <dd className="mt-1.5 font-secondary text-base text-[var(--ink-primary)] m-0">
                  Students &amp; Doctors
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Clean Architectural Ecosystem Flow Panel (no magnifier on hero) */}
          <div className="lg:col-span-5">
            <LiquidPanel
              aria-label="CEREBRO Lab-to-Cloud architecture overview"
              variant="panel"
              className="rounded-[28px] p-5 sm:p-6"
            >
              {/* Top Minimal Window Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--rule-subtle)]">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
                  <IconLockOn size={15} className="text-[var(--cerebro-violet)]" />
                  <span>CEREBRO Ecosystem Flow</span>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--yes-bg)] text-[var(--yes-ink)] border border-[var(--yes-border)]">
                  Unified Layer
                </span>
              </div>

              {/* Three Layered Planes: Lab PC -> Campus Cloud -> Personal App */}
              <div className="space-y-3">
                <div className="rounded-2xl p-4 bg-[var(--bg-surface-alt)] border border-[var(--rule-subtle)] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center bg-[var(--cerebro-deep)] text-[#E5E3FF]">
                    <IconDesktop size={19} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-secondary text-[15px] text-[var(--ink-primary)]">
                      1. Locked University Lab PC
                    </div>
                    <p className="mt-0.5 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-snug">
                      Clean OS lock layer over Windows or Linux supporting IDEs, AutoCAD, Adobe,
                      MATLAB &amp; Office.
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center justify-center gap-1.5 text-[var(--cerebro-violet)] py-0.5"
                  aria-hidden="true"
                >
                  <span className="h-px w-8 bg-[var(--rule-strong)]" />
                  <IconChevronRight size={14} className="rotate-90" />
                  <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                    Auto-Collect &amp; Sync
                  </span>
                  <IconChevronRight size={14} className="rotate-90" />
                  <span className="h-px w-8 bg-[var(--rule-strong)]" />
                </div>

                <div className="rounded-2xl p-4 cerebro-brand-field flex items-start gap-3.5 shadow-[0_12px_28px_-10px_rgba(16,11,96,0.6)]">
                  <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center bg-white/15 text-white border border-white/25">
                    <IconCloudSync size={19} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-secondary text-[15px] text-white">
                      2. University Cloud &amp; Doctor Console
                    </div>
                    <p className="mt-0.5 text-xs sm:text-[13px] text-[#E5E3FF] leading-snug">
                      Push tasks, lock exams, monitor screens, track attendance, and organize
                      every course in one database.
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center justify-center gap-1.5 text-[var(--cerebro-violet)] py-0.5"
                  aria-hidden="true"
                >
                  <span className="h-px w-8 bg-[var(--rule-strong)]" />
                  <IconChevronRight size={14} className="rotate-90" />
                  <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                    Continue at Home
                  </span>
                  <IconChevronRight size={14} className="rotate-90" />
                  <span className="h-px w-8 bg-[var(--rule-strong)]" />
                </div>

                <div className="rounded-2xl p-4 bg-[var(--bg-surface-alt)] border border-[var(--rule-subtle)] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center bg-[var(--cerebro-royal)] text-[#E5E3FF]">
                    <IconMobile size={19} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-secondary text-[15px] text-[var(--ink-primary)]">
                      3. Personal Companion App
                    </div>
                    <p className="mt-0.5 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-snug">
                      Access session projects anywhere, explore majors before specializing, and
                      grow a verified portfolio.
                    </p>
                  </div>
                </div>
              </div>
            </LiquidPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
