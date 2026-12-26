"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RESUME } from "@/lib/links";
import {
  BriefcaseIcon,
  FolderIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  PenIcon,
} from "@/components/icons";

const PRIMARY = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
];

const MORE = [
  { href: "/stack", label: "Stack" },
  { href: "/articles", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

const DOCK = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/projects", label: "Projects", Icon: FolderIcon },
  { href: "/experience", label: "Experience", Icon: BriefcaseIcon },
  { href: "/stack", label: "Stack", Icon: LayersIcon },
  { href: "/articles", label: "Writing", Icon: PenIcon },
  { href: "/contact", label: "Contact", Icon: MailIcon },
];

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreActive = MORE.some((item) => isActive(pathname, item.href));
  const [lastPathname, setLastPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMoreOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)");
    function onChange() {
      if (!media.matches) setMoreOpen(false);
    }
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;

    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="site-header-inner">
          <Link href="/" className="site-name" aria-label="Mohit Kumar, home">
            <span aria-hidden="true">MK</span>
          </Link>

          <div className="site-header-right">
            <nav aria-label="Primary" className="site-nav">
              {PRIMARY.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}

              <div className="site-more" ref={moreRef}>
                <button
                  ref={moreButtonRef}
                  type="button"
                  className="site-more-button"
                  aria-expanded={moreOpen}
                  aria-controls="more-menu"
                  data-active={moreActive || undefined}
                  onClick={() => setMoreOpen((open) => !open)}
                >
                  More
                  <svg
                    className="site-more-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {moreOpen ? (
                  <ul id="more-menu" className="site-more-menu">
                    {MORE.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                          onClick={() => setMoreOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </nav>

            <a
              href={RESUME}
              target="_blank"
              rel="noreferrer noopener"
              className="site-resume-pill"
            >
              Résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <nav aria-label="Mobile" className="mobile-dock">
        <div className="mobile-dock-inner">
          {DOCK.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              title={item.label}
            >
              <item.Icon />
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
