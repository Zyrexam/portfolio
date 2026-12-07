import { GITHUB, LEETCODE, LINKEDIN, MEDIUM, TWITTER } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <p className="meta">Sikar, India · 2026</p>
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9rem]">
          <a href={GITHUB} target="_blank" rel="noreferrer noopener" className="text-link">
            GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer noopener" className="text-link">
            LinkedIn
          </a>
          <a href={TWITTER} target="_blank" rel="noreferrer noopener" className="text-link">
            X
          </a>
          <a href={LEETCODE} target="_blank" rel="noreferrer noopener" className="text-link">
            LeetCode
          </a>
          <a href={MEDIUM} target="_blank" rel="noreferrer noopener" className="text-link">
            Medium
          </a>
          <a href="/contact" className="text-link">
            Contact
          </a>
        </nav>
      </div>
      <p className="meta mt-3">
        <a href="#main" className="hover:text-foreground">
          Back to top ↑
        </a>
      </p>
    </footer>
  );
}
