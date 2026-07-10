"use client";

import { IconSun, IconMoon } from "@tabler/icons-react";
import clsx from "clsx";
import { useTheme } from "@/components/theme-provider";

export type TabId = "problem" | "demo" | "how-it-works" | "build-guide" | "sources";

interface NavTab {
  id: TabId;
  label: string;
}

const TABS: NavTab[] = [
  { id: "problem", label: "The Problem" },
  { id: "demo", label: "Live Demo" },
  { id: "how-it-works", label: "How It Works" },
  { id: "build-guide", label: "Build Guide" },
  { id: "sources", label: "Sources" },
];

interface NavTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function NavTabs({ activeTab, onTabChange }: NavTabsProps) {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-surface/90 backdrop-blur-xl shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <button
          type="button"
          onClick={() => onTabChange("problem")}
          className="text-h2 font-medium text-text-primary"
        >
          Groundtruth
        </button>

        <div className="flex items-center gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={clsx(
                "rounded-pill px-4 py-1.5 text-body transition-colors duration-200",
                activeTab === tab.id
                  ? "bg-grounded-accent/10 text-grounded-accent font-semibold"
                  : "text-text-muted hover:text-text-secondary hover:bg-elevated/50"
              )}
            >
              {tab.label}
            </button>
          ))}

          <button
            onClick={toggle}
            className="ml-2 flex items-center justify-center rounded-pill border border-surface-border p-2 text-text-muted transition-colors duration-200 hover:bg-elevated hover:text-text-primary"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <IconMoon size={16} /> : <IconSun size={16} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
