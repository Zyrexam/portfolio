import Link from "next/link";

export function SectionHead({
  id,
  label,
  title,
  upper = false,
}: {
  id?: string;
  label?: string;
  title: string;
  upper?: boolean;
}) {
  return (
    <div className="section-head">
      {upper ? (
        <h2 id={id} className="section-upper">
          {title}
        </h2>
      ) : (
        <>
          {label ? <p className="section-eyebrow">{label}</p> : null}
          <h2 id={id} className="section-title">
            {title}
          </h2>
        </>
      )}
    </div>
  );
}
