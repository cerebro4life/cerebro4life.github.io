import { useState } from "react";
import {
  COMPETITIVE_ADVANTAGES,
  COMPETITOR_CATEGORIES,
  FEATURE_MATRIX,
} from "../data/cerebroData";
import { IconCheck, IconCross } from "./AkarIcons";
import { LiquidSegmented } from "./LiquidGlass";

function renderCellBadge(value: string, isCerebro = false) {
  const upper = value.toUpperCase();
  if (isCerebro) {
    return (
      <span className="inline-flex items-center gap-1.5 font-secondary text-xs sm:text-[13px] px-3 py-1 rounded-full bg-[var(--pill-active-bg)] text-[var(--pill-active-ink)]">
        <IconCheck size={13} />
        <span>{value}</span>
      </span>
    );
  }
  if (upper === "YES") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--yes-bg)] text-[var(--yes-ink)] border border-[var(--yes-border)]">
        <IconCheck size={12} />
        <span>YES</span>
      </span>
    );
  }
  if (upper === "NO") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--no-bg)] text-[var(--no-ink)]">
        <IconCross size={11} />
        <span>NO</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--partial-bg)] text-[var(--partial-ink)]">
      {value}
    </span>
  );
}

export function ComparisonSection() {
  const [selectedCategory, setSelectedCategory] = useState(COMPETITOR_CATEGORIES[0].id);
  const currentCategory =
    COMPETITOR_CATEGORIES.find((cat) => cat.id === selectedCategory) ??
    COMPETITOR_CATEGORIES[0];

  return (
    <section
      id="comparison"
      className="relative py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--rule-subtle)] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cerebro-ambient-comparison" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="font-secondary text-3xl sm:text-5xl leading-[1.08] text-[var(--ink-primary)] m-0">
            Competitive Analysis
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[66ch]">
            No single incumbent combines OS-level lab control for doctors, a student academic hub,
            and automatic project syncing. Today, universities patch together 3 to 4 separate tools
            — and still leave the student workflow broken.
          </p>
        </div>

        {/* Full 10-Row Feature Comparison Matrix */}
        <div className="mt-10 rounded-[26px] lg-glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--rule-strong)] lg-glass-header">
                  <th
                    scope="col"
                    className="py-4 pl-6 pr-4 font-secondary text-sm text-[var(--ink-primary)] w-[30%]"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-4 font-primary text-xs tracking-wide text-white cerebro-brand-field text-center w-[15%]"
                  >
                    CEREBRO
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-3.5 font-secondary text-xs text-[var(--ink-secondary)] text-center"
                  >
                    Veyon / NetSupport / LanSchool
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-3.5 font-secondary text-xs text-[var(--ink-secondary)] text-center"
                  >
                    Safe Exam Browser / Respondus
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-3.5 font-secondary text-xs text-[var(--ink-secondary)] text-center"
                  >
                    Moodle / Canvas / Blackboard
                  </th>
                  <th
                    scope="col"
                    className="py-4 pl-3.5 pr-6 font-secondary text-xs text-[var(--ink-secondary)] text-center"
                  >
                    Drive / GitHub / USBs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rule-subtle)]">
                {FEATURE_MATRIX.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-[var(--bg-surface-alt)]/55 transition-colors"
                  >
                    <th
                      scope="row"
                      className="py-3.5 pl-6 pr-4 text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {row.feature}
                    </th>
                    <td className="py-3.5 px-4 text-center bg-[var(--yes-bg)]/45 border-x border-[var(--rule-subtle)]">
                      {renderCellBadge(row.cerebro, true)}
                    </td>
                    <td className="py-3.5 px-3.5 text-center">{renderCellBadge(row.labTools)}</td>
                    <td className="py-3.5 px-3.5 text-center">{renderCellBadge(row.examTools)}</td>
                    <td className="py-3.5 px-3.5 text-center">{renderCellBadge(row.lms)}</td>
                    <td className="py-3.5 pl-3.5 pr-6 text-center">
                      {renderCellBadge(row.manualTools)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4 Competitor Categories Breakdown */}
        <div className="mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="font-secondary text-2xl sm:text-3xl text-[var(--ink-primary)] m-0">
                Four Fragmented Categories We Replace
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)] m-0">
                Select a category to inspect what existing tools cover — and where they fall short
                against CEREBRO.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <LiquidSegmented
              options={COMPETITOR_CATEGORIES.map((cat) => ({
                id: cat.id,
                label: `${cat.code}. ${cat.name}`,
              }))}
              value={currentCategory.id}
              onChange={setSelectedCategory}
              ariaLabel="Competitor categories"
              size="sm"
              className="rounded-[24px] lg:rounded-full"
            />
          </div>

          <div className="mt-5 rounded-[24px] lg-glass-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            <div className="md:col-span-4 md:border-r md:border-[var(--rule-subtle)] md:pr-6">
              <h4 className="font-secondary text-xl text-[var(--ink-primary)] m-0">
                {currentCategory.name}
              </h4>
              <p className="mt-2 text-sm font-medium text-[var(--cerebro-violet)] m-0">
                {currentCategory.examples}
              </p>
            </div>
            <div className="md:col-span-4">
              <div className="font-secondary text-sm text-[var(--ink-muted)]">
                What They Do Well
              </div>
              <p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed m-0">
                {currentCategory.strengths}
              </p>
            </div>
            <div className="md:col-span-4">
              <div className="font-secondary text-sm text-[var(--ink-primary)]">
                Gaps vs. CEREBRO
              </div>
              <p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed m-0">
                {currentCategory.gaps}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Competitive Advantages — Hairline Editorial Strip */}
        <div className="mt-16 pt-12 border-t border-[var(--rule-subtle)]">
          <h3 className="font-secondary text-2xl sm:text-3xl text-[var(--ink-primary)] m-0">
            Why Universities Switch to CEREBRO
          </h3>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-8">
            {COMPETITIVE_ADVANTAGES.map((adv) => (
              <div key={adv.title} className="py-5 sm:py-0">
                <h4 className="font-secondary text-lg text-[var(--ink-primary)] m-0">
                  {adv.title}
                </h4>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed m-0">
                  {adv.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
