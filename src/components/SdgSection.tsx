import { SDG4_PILLARS } from "../data/cerebroData";
import { IconBookOpen } from "./AkarIcons";
import { LiquidPanel } from "./LiquidGlass";

export function SdgSection() {
  return (
    <section
      id="sdg"
      className="cerebro-brand-field py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* Subtle geometric radial depth inside the Figma #100A60 -> #6C64C7 brand field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, #E5E3FF 0%, rgba(229,227,255,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: SDG 4 Official Alignment Identity */}
          <div className="lg:col-span-5">
            <LiquidPanel
              variant="sdg"
              className="inline-block rounded-3xl px-5 py-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#100B60] flex items-center justify-center shrink-0">
                  <span className="font-primary text-3xl leading-none">4</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#E5E3FF] text-xs font-medium">
                    <IconBookOpen size={16} />
                    <span>UN Sustainable Development Goal</span>
                  </div>
                  <div className="font-secondary text-xl sm:text-2xl text-white leading-tight mt-0.5">
                    Quality Education
                  </div>
                </div>
              </div>
            </LiquidPanel>

            <h2 className="mt-7 font-secondary text-3xl sm:text-5xl leading-[1.08] text-white m-0">
              Making university computing equitable, clean, and built to last.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#E5E3FF] leading-relaxed max-w-[48ch]">
              CEREBRO directly targets <strong className="text-white font-semibold">SDG 4</strong>{" "}
              by removing the technical friction inside shared campus labs, protecting student work
              across every faculty, and helping budget-constrained universities keep older lab PCs
              fast and productive.
            </p>
          </div>

          {/* Right: 4 Concrete SDG 4 Impact Mechanisms (hairline divider grid) */}
          <div className="lg:col-span-7 border-t border-white/25">
            {SDG4_PILLARS.map((pillar) => (
              <div key={pillar.title} className="py-6 sm:py-7 border-b border-white/20">
                <h3 className="font-secondary text-xl sm:text-2xl text-white m-0 leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#E5E3FF] leading-relaxed m-0 max-w-[60ch]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
