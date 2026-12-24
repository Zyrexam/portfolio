export function PageHeader({
  label,
  title,
  description,
}: {
  label?: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-header">
      {label ? <p className="page-header-eyebrow">{label}</p> : null}
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
