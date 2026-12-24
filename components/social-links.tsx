import { GITHUB, LEETCODE, LINKEDIN, MEDIUM, RESUME, TWITTER } from "@/lib/links";
import {
  FileTextIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  MediumIcon,
  XIcon,
} from "@/components/icons";

const LINKS = [
  { key: "github", label: "GitHub", href: GITHUB, Icon: GitHubIcon },
  { key: "linkedin", label: "LinkedIn", href: LINKEDIN, Icon: LinkedInIcon },
  { key: "x", label: "X (Twitter)", href: TWITTER, Icon: XIcon },
  { key: "medium", label: "Medium", href: MEDIUM, Icon: MediumIcon },
  { key: "leetcode", label: "LeetCode", href: LEETCODE, Icon: LeetCodeIcon },
  { key: "resume", label: "Résumé", href: RESUME, Icon: FileTextIcon },
] as const;

export function SocialLinks() {
  return (
    <nav aria-label="Social links" className="hero-socials">
      {LINKS.map((link) => (
        <a
          key={link.key}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${link.label} (opens in a new tab)`}
          title={link.label}
          className="social-link"
        >
          <link.Icon />
        </a>
      ))}
    </nav>
  );
}
