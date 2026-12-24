import { TECH_META } from "@/lib/tech-icons";

/**
 * pill: white Abhi tech-stack chip with icon + label.
 * tile: compact white icon square for project cards.
 */
export function TechChip({
  name,
  full,
  variant = "pill",
}: {
  name: string;
  full?: string;
  variant?: "pill" | "tile";
}) {
  const meta = TECH_META[name];

  if (variant === "tile") {
    if (!meta) {
      return (
        <li>
          <span className="tech-text">{name}</span>
        </li>
      );
    }

    return (
      <li>
        <a
          href={meta.href}
          target="_blank"
          rel="noreferrer noopener"
          className="tech-tile"
          aria-label={`${name} website (opens in a new tab)`}
          title={full ?? name}
        >
          <svg
            className="chip-icon"
            aria-hidden="true"
            viewBox="0 0 24 24"
            style={{ color: meta.color }}
          >
            <use href={`/stack-icons.svg#i-${meta.icon}`} />
          </svg>
        </a>
      </li>
    );
  }

  const body = (
    <>
      {meta ? (
        <svg
          className="chip-icon"
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ color: meta.color }}
        >
          <use href={`/stack-icons.svg#i-${meta.icon}`} />
        </svg>
      ) : null}
      <span className="tech-pill-label">{name}</span>
    </>
  );

  return (
    <li>
      {meta ? (
        <a
          href={meta.href}
          target="_blank"
          rel="noreferrer noopener"
          className="tech-pill"
          title={full ?? `${name} website (opens in a new tab)`}
        >
          {body}
        </a>
      ) : (
        <span className="tech-pill" title={full}>
          {body}
        </span>
      )}
    </li>
  );
}
