"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { RESUME } from "@/lib/links";
import { applyTheme, getThemeServerSnapshot, getThemeSnapshot, subscribeTheme } from "@/lib/theme";
import { TooltipHint } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const shortcut =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent)
      ? "⌘K"
      : "Ctrl K";

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = NAV.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const activeId =
    active ?? (pathname === "/projects" ? "work" : pathname === "/articles" ? "writing" : null);

  function toggleTheme() {
    applyTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-border bg-[var(--glass)] p-1.5 pl-2 shadow-[var(--shadow-dock)] backdrop-blur-xl">
        <Link href="/" aria-label="Mohit Kumar, home" className="flex shrink-0 items-center gap-2 rounded-full px-1.5 py-1">
          <span className="grid size-7 place-items-center rounded-full bg-primary font-display text-[10.5px] font-bold tracking-tight text-primary-foreground">
            MK
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-[-0.03em] sm:block">
            mohit<span className="text-[var(--accent)]">.</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              aria-current={activeId === item.id ? "true" : undefined}
              className={cn(
                "relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors",
                activeId === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {activeId === item.id ? (
                <motion.span
                  layoutId="dock-pill"
                  className="absolute inset-0 rounded-full bg-muted"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <TooltipHint label="Command menu">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command"))}
              aria-label="Open command menu"
              aria-keyshortcuts="Meta+K Control+K"
              className="flex items-center gap-1.5 rounded-full border border-border px-2 py-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-2.5"
            >
              <Search className="size-3" />
              <kbd suppressHydrationWarning className="hidden tracking-[0.08em] sm:inline">
                {shortcut}
              </kbd>
            </button>
          </TooltipHint>

          <TooltipHint label={theme === "dark" ? "Switch to light" : "Switch to dark"}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </TooltipHint>

          <a
            href={RESUME}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-[var(--accent)] px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] md:inline-flex"
          >
            Résumé
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-menu" : undefined}
            className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 flex w-full max-w-3xl flex-col gap-1 rounded-2xl border border-border bg-[var(--glass)] p-2 backdrop-blur-xl md:hidden"
          >
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESUME}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--accent)]"
            >
              Résumé
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
