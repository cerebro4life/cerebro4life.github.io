import { NAV_ITEMS, SOCIAL_LINKS, TEAM_MEMBERS } from "../data/cerebroData";
import { IconFacebook, IconInstagram, IconTikTok, IconYouTube } from "./AkarIcons";
import { LiquidPillButton } from "./LiquidGlass";

interface FooterProps {
  theme: "dark" | "light";
}

function renderSocialIcon(icon: (typeof SOCIAL_LINKS)[number]["icon"]) {
  switch (icon) {
    case "tiktok":
      return <IconTikTok size={18} />;
    case "instagram":
      return <IconInstagram size={18} />;
    case "youtube":
      return <IconYouTube size={18} />;
    case "facebook":
      return <IconFacebook size={18} />;
  }
}

export function Footer({ theme }: FooterProps) {
  const logoSrc =
    theme === "dark"
      ? `${import.meta.env.BASE_URL}assets/cerebro-logo-white.png`
      : `${import.meta.env.BASE_URL}assets/cerebro-logo-indigo.png`;

  const hultLockupSrc =
    theme === "dark"
      ? `${import.meta.env.BASE_URL}assets/ef-hult-prize-sams-white.png`
      : `${import.meta.env.BASE_URL}assets/ef-hult-prize-sams-color.png`;

  return (
    <footer className="border-t border-[var(--rule-strong)] bg-[var(--bg-inset)] py-14 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[var(--rule-subtle)]">
          {/* Brand & Competition Identity */}
          <div className="lg:col-span-5">
            <a href="#introduction" className="inline-block" aria-label="Back to top">
              <img src={logoSrc} alt="CEREBRO" className="h-5 w-auto select-none" />
            </a>
            <p className="mt-4 text-sm text-[var(--ink-secondary)] max-w-[44ch] leading-relaxed">
              An all-in-one OS lock layer and university cloud ecosystem uniting shared campus
              labs, doctors, and students under UN SDG 4: Quality Education.
            </p>
            <div className="mt-5 pt-4 border-t border-[var(--rule-subtle)]">
              <img
                src={hultLockupSrc}
                alt="EF Hult Prize — Sadat Academy For Management Sciences"
                className="h-8 sm:h-9 w-auto max-w-full object-contain select-none"
              />
            </div>
          </div>

          {/* Quick Anchors */}
          <div className="lg:col-span-3">
            <h2 className="font-secondary text-sm text-[var(--ink-primary)] m-0">Sections</h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 gap-x-4 list-none p-0 m-0 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Social Links */}
          <div className="lg:col-span-4">
            <h2 className="font-secondary text-sm text-[var(--ink-primary)] m-0">
              Follow CEREBRO
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <LiquidPillButton
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  title={`${social.name} · ${social.handle}`}
                  tone="glass"
                  className="px-4 py-2.5 text-sm font-medium"
                >
                  <span className="text-[var(--cerebro-violet)]">
                    {renderSocialIcon(social.icon)}
                  </span>
                  <span className="font-secondary text-[13px]">{social.name}</span>
                </LiquidPillButton>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <p className="m-0">
            © {new Date().getFullYear()} CEREBRO · {TEAM_MEMBERS.map((m) => m.name).join(" · ")}
          </p>
          <p className="m-0">
            English · Unified University Lab Ecosystem
            <span className="hidden lg:inline"> · Hold M + Scroll for Liquid Magnifier</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
