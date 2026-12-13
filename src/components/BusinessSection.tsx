import { useState } from "react";
import {
  BUSINESS_CANVAS_BLOCKS,
  CASH_FLOW_ROWS,
  REVENUE_STREAMS,
} from "../data/cerebroData";
import { LiquidSegmented } from "./LiquidGlass";

type CanvasFilter = "all" | "value" | "operations" | "revenue";

function formatUsd(val: number, showSign = false): string {
  const abs = Math.abs(val).toLocaleString("en-US");
  if (val < 0) return `-$${abs}`;
  if (showSign && val > 0) return `+$${abs}`;
  return `$${abs}`;
}

export function BusinessSection() {
  const [canvasFilter, setCanvasFilter] = useState<CanvasFilter>("all");

  const visibleBlocks =
    canvasFilter === "all"
      ? BUSINESS_CANVAS_BLOCKS
      : BUSINESS_CANVAS_BLOCKS.filter((b) => b.group === canvasFilter);

  const maxFlow = 260000;

  return (
    <section
      id="business"
      className="py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--rule-subtle)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="font-secondary text-3xl sm:text-5xl leading-[1.08] text-[var(--ink-primary)] m-0">
            Business Model &amp; 3-Year Financials
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[66ch]">
            A hybrid B2B2C SaaS model starting with 1 pilot university in Year 1 (at a 50% pilot
            discount), scaling to 4 universities in Year 2 and 10 universities in Year 3. All
            figures below are in USD.
          </p>
        </div>

        {/* 3 Revenue Streams Strip */}
        <div className="mt-10 rounded-[26px] border border-[var(--rule-strong)] bg-[var(--bg-surface)] overflow-hidden shadow-[var(--lg-shadow)]">
          <div className="px-6 py-4 bg-[var(--bg-surface-alt)] border-b border-[var(--rule-subtle)] flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-secondary text-lg sm:text-xl text-[var(--ink-primary)] m-0">
              Revenue Streams
            </h3>
            <span className="text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
              Hybrid B2B2C SaaS · Core lab layer stays free for students
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--rule-subtle)]">
            {REVENUE_STREAMS.map((stream) => (
              <div key={stream.name} className="p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-secondary text-xl text-[var(--ink-primary)] m-0">
                    {stream.name}
                  </h4>
                  <span className="font-primary text-lg text-[var(--cerebro-violet)] tabular-nums">
                    {stream.share}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)] m-0">
                  {stream.price}
                </p>
                <p className="mt-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed m-0">
                  {stream.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Year Cash Flow Chart + Table */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Clean Data Visualization (Inflow vs Outflow per Year) */}
          <div className="lg:col-span-5 rounded-[26px] border border-[var(--rule-subtle)] bg-[var(--bg-elevated)] p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-secondary text-xl sm:text-2xl text-[var(--ink-primary)] m-0">
                Cash Inflow vs. Outflow
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)] m-0">
                Reaching profitability in Year 2 and full recovery in Year 3.
              </p>

              <div className="mt-4 flex items-center gap-5 text-xs font-medium text-[var(--ink-secondary)]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-[var(--cerebro-violet)]" />
                  Total Cash Inflow
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-[var(--cerebro-lavender)]/45 border border-[var(--rule-strong)]" />
                  Total Cash Outflow
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {CASH_FLOW_ROWS.map((row) => {
                const inflowPct = Math.max(row.inflow > 0 ? 4 : 0, (row.inflow / maxFlow) * 100);
                const outflowPct = Math.max(4, (row.outflow / maxFlow) * 100);
                return (
                  <div key={row.year}>
                    <div className="flex items-baseline justify-between text-xs sm:text-sm mb-1.5">
                      <span className="font-secondary text-[var(--ink-primary)]">
                        {row.year}{" "}
                        <span className="font-body text-xs text-[var(--ink-muted)] font-normal">
                          · {row.universities}
                        </span>
                      </span>
                      <span
                        className={`font-semibold tabular-nums text-xs ${
                          row.net >= 0
                            ? "text-[var(--cerebro-violet)]"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        Net {formatUsd(row.net, true)}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-3 rounded-full bg-[var(--bg-inset)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--cerebro-violet)] transition-all duration-500"
                          style={{ width: `${inflowPct}%` }}
                          aria-label={`${row.year} inflow ${formatUsd(row.inflow)}`}
                        />
                      </div>
                      <div className="h-2.5 rounded-full bg-[var(--bg-inset)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--cerebro-lavender)]/45 transition-all duration-500"
                          style={{ width: `${outflowPct}%` }}
                          aria-label={`${row.year} outflow ${formatUsd(row.outflow)}`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--rule-subtle)] text-xs sm:text-sm text-[var(--ink-secondary)] space-y-2">
              <p className="m-0">
                <strong className="text-[var(--ink-primary)] font-semibold">
                  Funding Needed:
                </strong>{" "}
                Cash low point is <span className="tabular-nums font-semibold">-$42,240</span> at
                the end of Year 1. A{" "}
                <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                  $45,000–$50,000
                </span>{" "}
                incubator, pre-seed, or SDG 4 education grant reaches self-sustainability.
              </p>
            </div>
          </div>

          {/* Right: Complete Year 0–3 Cash Flow Table & Key Drivers */}
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-6">
            <div className="rounded-[26px] border border-[var(--rule-strong)] bg-[var(--bg-surface)] overflow-hidden shadow-[var(--lg-shadow)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left tabular-nums">
                  <thead>
                    <tr className="bg-[var(--bg-surface-alt)] border-b border-[var(--rule-strong)]">
                      <th scope="col" className="py-3.5 pl-6 pr-3 font-secondary text-xs text-[var(--ink-secondary)]">
                        Metric (USD)
                      </th>
                      {CASH_FLOW_ROWS.map((row) => (
                        <th
                          key={row.year}
                          scope="col"
                          className="py-3.5 px-3 font-secondary text-xs text-[var(--ink-primary)] text-right last:pr-6"
                        >
                          {row.year}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--rule-subtle)] text-sm">
                    <tr>
                      <th scope="row" className="py-3.5 pl-6 pr-3 font-medium text-[var(--ink-secondary)]">
                        Total cash inflow
                      </th>
                      {CASH_FLOW_ROWS.map((r) => (
                        <td key={r.year} className="py-3.5 px-3 text-right last:pr-6 text-[var(--ink-primary)]">
                          {formatUsd(r.inflow)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="py-3.5 pl-6 pr-3 font-medium text-[var(--ink-secondary)]">
                        Total cash outflow
                      </th>
                      {CASH_FLOW_ROWS.map((r) => (
                        <td key={r.year} className="py-3.5 px-3 text-right last:pr-6 text-[var(--ink-secondary)]">
                          {formatUsd(r.outflow)}
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-[var(--bg-surface-alt)]/45">
                      <th scope="row" className="py-3.5 pl-6 pr-3 font-semibold text-[var(--ink-primary)]">
                        Net cash flow
                      </th>
                      {CASH_FLOW_ROWS.map((r) => (
                        <td
                          key={r.year}
                          className={`py-3.5 px-3 text-right last:pr-6 font-semibold ${
                            r.net >= 0
                              ? "text-[var(--cerebro-violet)]"
                              : "text-[var(--ink-primary)]"
                          }`}
                        >
                          {formatUsd(r.net, true)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="py-3.5 pl-6 pr-3 font-semibold text-[var(--ink-primary)]">
                        Cumulative cash flow
                      </th>
                      {CASH_FLOW_ROWS.map((r) => (
                        <td
                          key={r.year}
                          className={`py-3.5 px-3 text-right last:pr-6 font-semibold ${
                            r.cumulative >= 0
                              ? "text-[var(--cerebro-violet)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {formatUsd(r.cumulative, true)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Key Drivers & Financial Risk (honest, unvarnished) */}
            <div className="rounded-[24px] border border-[var(--rule-subtle)] bg-[var(--bg-elevated)] p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-secondary text-base text-[var(--ink-primary)] m-0">
                  Biggest Cost Driver
                </h4>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed m-0">
                  The core engineering, security, and onboarding team — growing from{" "}
                  <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                    $24,000
                  </span>{" "}
                  to{" "}
                  <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                    $108,000
                  </span>{" "}
                  and representing most fixed operating costs.
                </p>
              </div>
              <div>
                <h4 className="font-secondary text-base text-[var(--ink-primary)] m-0">
                  Biggest Financial Risk
                </h4>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed m-0">
                  Signing universities on schedule. If Year 2 or Year 3 slips (for example, 2
                  universities instead of 4), net cash flow turns negative again quickly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Business Model Canvas Explorer */}
        <div className="mt-16 pt-12 border-t border-[var(--rule-subtle)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <h3 className="font-secondary text-2xl sm:text-3xl text-[var(--ink-primary)] m-0">
                Business Model Canvas
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)] m-0">
                Filter across value delivery, campus operations, and cost structure.
              </p>
            </div>

            <LiquidSegmented<CanvasFilter>
              options={[
                { id: "all", label: "All Blocks" },
                { id: "value", label: "Value & Customers" },
                { id: "operations", label: "Operations & Partners" },
                { id: "revenue", label: "Costs" },
              ]}
              value={canvasFilter}
              onChange={setCanvasFilter}
              ariaLabel="Business Model Canvas groups"
              size="sm"
              className="rounded-[26px] sm:rounded-full self-start"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 border-t border-[var(--rule-subtle)] pt-8">
            {visibleBlocks.map((block) => (
              <div
                key={block.key}
                className="pb-6 border-b border-[var(--rule-subtle)]"
              >
                <h4 className="font-secondary text-lg sm:text-xl text-[var(--ink-primary)] m-0">
                  {block.title}
                </h4>
                <ul className="mt-3 space-y-2.5 pl-4 text-sm text-[var(--ink-secondary)] leading-relaxed list-disc marker:text-[var(--cerebro-violet)]">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
