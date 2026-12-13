import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/cerebroData";
import { IconCross, IconMenu, IconMoon, IconSun } from "./AkarIcons";
import { LiquidNavLinks, LiquidPanel, LiquidPillButton, LiquidSwitch } from "./LiquidGlass";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("introduction");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;

      // Always highlight Introduction at the top of the page
      if (scrollY < 80) {
        setActiveId(sections[0].id);
        return;
      }

      // Highlight the last section when scrolled to the very bottom
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      // Pick the last section whose top has crossed the activation line below the floating navbar
      const triggerY = Math.min(180, window.innerHeight * 0.25);
      let current = sections[0].id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= triggerY) {
          current = sec.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const logoSrc =
    theme === "dark"
      ? `${import.meta.env.BASE_URL}assets/cerebro-logo-white.png`
      : `${import.meta.env.BASE_URL}assets/cerebro-logo-indigo.png`;

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <LiquidPanel
          as="nav"
          aria-label="Primary Navigation"
          variant="bar"
          className="rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5"
        >
          <div className="flex items-center justify-between gap-3">
            <a
              href="#introduction"
              className="flex items-center shrink-0 rounded-full px-1.5 py-1 focus-visible:outline-none"
              aria-label="CEREBRO home"
            >
              <img
                src={logoSrc}
                alt="CEREBRO"
                className="h-4 sm:h-[18px] w-auto select-none"
              />
            </a>

            {/* Desktop Optical Liquid-Glass Sliding Nav Indicator */}
            <LiquidNavLinks items={NAV_ITEMS} activeId={activeId} />

            <div className="flex items-center gap-2.5">
              {/* Refractive Droplet Theme Toggle */}
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs font-medium text-[var(--ink-muted)] select-none">
                  {theme === "dark" ? "Dark" : "Light"}
                </span>
                <LiquidSwitch
                  checked={theme === "dark"}
                  onChange={onToggleTheme}
                  ariaLabel={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  thumbIcon={theme === "dark" ? <IconMoon size={13} /> : <IconSun size={13} />}
                />
              </div>

              {/* Mobile-only burger button (lg:hidden now properly wins over @layer components) */}
              <LiquidPillButton
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="lg:hidden w-9 h-9"
              >
                {mobileOpen ? <IconCross size={17} /> : <IconMenu size={18} />}
              </LiquidPillButton>
            </div>
          </div>
        </LiquidPanel>

        {/* Mobile Glass Dropdown */}
        {mobileOpen && (
          <LiquidPanel
            variant="dropdown"
            className="lg:hidden mt-2.5 rounded-[28px] p-3"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`font-secondary text-sm px-4 py-2.5 rounded-full text-center transition-colors ${
                      isActive
                        ? "bg-[var(--pill-active-bg)] text-[var(--pill-active-ink)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--yes-bg)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </LiquidPanel>
        )}
      </div>
    </header>
  );
}
