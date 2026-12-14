import { TEAM_MEMBERS } from "../data/cerebroData";
import { LiquidGlassCard } from "./LiquidGlass";

interface TeamSectionProps {
  theme: "dark" | "light";
}

export function TeamSection({ theme }: TeamSectionProps) {
  const hultMarkSrc =
    theme === "dark"
      ? `${import.meta.env.BASE_URL}assets/ef-hult-prize-mark-white.png`
      : `${import.meta.env.BASE_URL}assets/ef-hult-prize-mark-color.png`;

  return (
    <section
      id="team"
      className="relative py-16 sm:py-22 px-4 sm:px-6 border-y border-[var(--rule-subtle)] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cerebro-ambient-team" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--rule-subtle)]">
          <div>
            <h2 className="font-secondary text-3xl sm:text-4xl text-[var(--ink-primary)] m-0">
              The Team
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)] max-w-[60ch]">
              The student founders behind CEREBRO.
            </p>
          </div>
          <div className="flex items-center gap-3.5 shrink-0">
            <img
              src={hultMarkSrc}
              alt="EF Hult Prize"
              className="h-9 sm:h-10 w-auto object-contain select-none"
            />
            <span className="h-6 w-px bg-[var(--rule-strong)]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
              3 Team Members
            </span>
          </div>
        </div>

        {/* 3 Tactile Liquid Glass Founder Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TEAM_MEMBERS.map((member) => (
            <LiquidGlassCard key={member.name} className="rounded-[24px] p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-2xl shrink-0 cerebro-brand-field flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(16,11,96,0.55)] border border-white/25"
                >
                  <span className="font-primary text-base tracking-tight text-white">
                    {member.initials}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-secondary text-xl sm:text-2xl text-[var(--ink-primary)] m-0 leading-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-muted)] m-0">
                    CEREBRO Team
                  </p>
                </div>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
