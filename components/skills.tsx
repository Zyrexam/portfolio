import { STACK_GROUPS } from "@/lib/stack";
import { TechChip } from "@/components/tech-chip";

export function Skills() {
  return (
    <div className="stack-groups">
      {STACK_GROUPS.map((group) => {
        const id = `stack-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section key={group.label} aria-labelledby={id} data-reveal>
            <h2 id={id} className="stack-label">
              {group.label}
            </h2>
            <ul className="stack-chips">
              {group.items.map((item) => (
                <TechChip key={item.name} name={item.name} full={item.full} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
