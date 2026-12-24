import { GITHUB, LEETCODE, LINKEDIN, MEDIUM, TWITTER } from "@/lib/links";

const ELSEWHERE = [
  { label: "GitHub", href: GITHUB },
  { label: "LinkedIn", href: LINKEDIN },
  { label: "X", href: TWITTER },
  { label: "Medium", href: MEDIUM },
  { label: "LeetCode", href: LEETCODE },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-left">
          <p>© 2026 Mohit Kumar</p>
        </div>

        <div className="footer-right">
          <nav aria-label="Elsewhere" className="footer-links">
            {ELSEWHERE.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="footer-top-link">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
