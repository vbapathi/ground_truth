"use client";

import Link from "next/link";
import { IconSun, IconMoon } from "@tabler/icons-react";
import clsx from "clsx";
import { useTheme } from "@/components/theme-provider";

interface NavTab {
  label: string;
  href: string;
}

const TABS: NavTab[] = [
  { label: "Live Demo", href: "#live-demo" },
  { label: "Explorer", href: "#explorer" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Sources", href: "#sources" },
];

export function NavTabs() {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-surface/90 backdrop-blur-xl shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="text-h2 font-medium text-text-primary">
          Groundtruth
        </Link>

        <div className="flex items-center gap-1">
          {TABS.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className={clsx(
                "rounded-pill px-4 py-1.5 text-body transition-colors duration-200",
                "text-text-muted hover:text-text-secondary hover:bg-elevated/50"
              )}
            >
              {tab.label}
            </a>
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
