import { useState } from "react";
import { SOLUTION_PERSPECTIVES, type SolutionPerspective } from "../data/cerebroData";
import { IconCheck } from "./AkarIcons";
import { LiquidSegmented } from "./LiquidGlass";

export function SolutionSection() {
  const [activeId, setActiveId] = useState<SolutionPerspective["id"]>("students");
  const active =
    SOLUTION_PERSPECTIVES.find((item) => item.id === activeId) ?? SOLUTION_PERSPECTIVES[0];

  return (
    <section
      id="solution"
      className="relative py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--rule-subtle)] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cerebro-ambient-solution" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="font-secondary text-3xl sm:text-5xl leading-[1.08] text-[var(--ink-primary)] m-0">
            Our Solution
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[64ch]">
            An all-in-one software space and OS lock layer that unifies the university database,
            doctors' assignments, course materials, student info, and personal project syncing —
            built for both sides of the lab.
          </p>
        </div>

        {/* Optical Liquid-Glass Sliding Segmented Control */}
        <div className="mt-10">
          <LiquidSegmented
            options={SOLUTION_PERSPECTIVES.map((p) => ({ id: p.id, label: p.label }))}
            value={active.id}
            onChange={setActiveId}
            ariaLabel="CEREBRO solution perspectives"
            idPrefix="tab"
            panelPrefix="panel"
            className="rounded-[28px] sm:rounded-full"
          />
        </div>

        {/* Active Perspective Panel — Layered Translucent Liquid Glass Surface */}
        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-8 rounded-[28px] lg-glass-card overflow-hidden"
        >
          <div className="p-6 sm:p-10 border-b border-[var(--rule-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h3 className="font-secondary text-2xl sm:text-3xl text-[var(--ink-primary)] m-0 leading-tight">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--ink-secondary)] max-w-[64ch] m-0 leading-relaxed">
                {active.summary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-[var(--yes-bg)] text-[var(--yes-ink)] border border-[var(--yes-border)]">
                <IconCheck size={15} />
                <span>Included in CEREBRO Core</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-[var(--rule-subtle)]">
            {active.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className={`p-6 sm:p-8 ${
                  idx % 2 === 1 ? "md:border-l md:border-[var(--rule-subtle)]" : ""
                } ${idx >= 2 ? "md:border-t md:border-[var(--rule-subtle)]" : ""}`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-[var(--yes-bg)] text-[var(--cerebro-violet)] border border-[var(--yes-border)]">
                    <IconCheck size={14} />
                  </span>
                  <div>
                    <h4 className="font-secondary text-lg sm:text-xl text-[var(--ink-primary)] m-0 leading-snug">
                      {cap.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed m-0">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
