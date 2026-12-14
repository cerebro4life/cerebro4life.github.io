import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Introduction } from "./components/Introduction";
import { TeamSection } from "./components/TeamSection";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { SdgSection } from "./components/SdgSection";
import { BusinessSection } from "./components/BusinessSection";
import { SwotSection } from "./components/SwotSection";
import { Footer } from "./components/Footer";
import { LiquidCursor } from "./components/LiquidGlass";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem("cerebro-theme");
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("cerebro-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <a
        href="#introduction"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--pill-active-bg)] focus:text-white focus:font-secondary"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        <Introduction theme={theme} />
        <TeamSection theme={theme} />
        <ProblemSection />
        <SolutionSection />
        <ComparisonSection />
        <SdgSection />
        <BusinessSection />
        <SwotSection />
      </main>

      <Footer theme={theme} />
      <LiquidCursor />
    </div>
  );
}
