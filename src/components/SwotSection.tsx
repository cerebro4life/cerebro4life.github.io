import { useState } from "react";
import { SWOT_DATA } from "../data/cerebroData";
import { LiquidSegmented } from "./LiquidGlass";

type SwotKey = keyof typeof SWOT_DATA;
type SwotFilter = "all" | SwotKey;

const QUADRANTS: SwotKey[] = ["strengths", "weaknesses", "opportunities", "threats"];

export function SwotSection() {
  const [filter, setFilter] = useState<SwotFilter>("all");
  const visible = filter === "all" ? QUADRANTS : [filter];

  return (
    <section
      id="swot"
      className="relative py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--rule-subtle)] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cerebro-ambient-swot" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-secondary text-3xl sm:text-5xl leading-[1.08] text-[var(--ink-primary)] m-0">
              SWOT Analysis
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed m-0">
              A candid look at CEREBRO's advantages, technical and IT hurdles, campus market
              tailwinds, and competitive risks.
            </p>
          </div>

          <LiquidSegmented<SwotFilter>
            options={[
              { id: "all", label: "All 4" },
              { id: "strengths", label: "Strengths" },
              { id: "weaknesses", label: "Weaknesses" },
              { id: "opportunities", label: "Opportunities" },
              { id: "threats", label: "Threats" },
            ]}
            value={filter}
            onChange={setFilter}
            ariaLabel="Filter SWOT quadrants"
            size="sm"
            className="rounded-[24px] sm:rounded-full lg:flex-nowrap lg:shrink-0 max-w-full self-start"
          />
        </div>

        {/* Clean Architectural 2x2 Hairline Matrix */}
        <div
          className={`mt-10 rounded-[28px] lg-glass-card overflow-hidden grid grid-cols-1 ${
            visible.length > 1 ? "lg:grid-cols-2" : ""
          }`}
        >
          {visible.map((key, idx) => {
            const quad = SWOT_DATA[key];
            const isPositive = key === "strengths" || key === "opportunities";
            return (
              <div
                key={key}
                className={`p-6 sm:p-9 ${
                  visible.length > 1 && idx % 2 === 1
                    ? "lg:border-l lg:border-[var(--rule-subtle)]"
                    : ""
                } ${
                  visible.length > 1 && idx >= 2
                    ? "border-t border-[var(--rule-subtle)]"
                    : idx > 0
                      ? "border-t lg:border-t-0 border-[var(--rule-subtle)]"
                      : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[var(--rule-subtle)]">
                  <div>
                    <h3 className="font-secondary text-2xl sm:text-3xl text-[var(--ink-primary)] m-0">
                      {quad.label}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)] m-0">{quad.summary}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full shrink-0 ${
                      isPositive
                        ? "bg-[var(--yes-bg)] text-[var(--yes-ink)] border border-[var(--yes-border)]"
                        : "bg-[var(--partial-bg)] text-[var(--partial-ink)]"
                    }`}
                  >
                    {quad.items.length} points
                  </span>
                </div>

                <ul className="mt-6 space-y-5 list-none p-0 m-0">
                  {quad.items.map((item) => (
                    <li key={item.title}>
                      <h4 className="font-secondary text-base sm:text-lg text-[var(--ink-primary)] m-0 leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed m-0">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
