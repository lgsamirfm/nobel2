"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme();

  const toggle = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="تغییر حالت روشن و تاریک"
      title="تغییر تم"
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground backdrop-blur transition-colors hover:border-gold hover:text-gold theme-transition ${className}`}
    >
      {/* Moon — visible in light mode */}
      <Moon className="h-5 w-5 flex dark:hidden" />
      {/* Sun — visible in dark mode */}
      <Sun className="h-5 w-5 hidden dark:flex" />
    </button>
  );
}
