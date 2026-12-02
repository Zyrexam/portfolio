import Link from "next/link";

const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/stack", label: "Stack" },
  { href: "/articles", label: "Writing" },
];

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-name">
        Mohit Kumar
      </Link>
      <nav aria-label="Primary" className="site-nav">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
