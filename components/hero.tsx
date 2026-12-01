import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { RESUME } from "@/lib/links";
import { GridPattern } from "@/components/ui/grid-pattern";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { TextReveal } from "@/components/ui/text-reveal";
import { HeroTerminal } from "@/components/hero-terminal";

const STATS = [
  { label: "Codeforces", value: "1300+" },
  { label: "LeetCode contest", value: "1500+" },
  { label: "Problems solved", value: "800+" },
];

export function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
      <GridPattern className="opacity-70" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-center lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/profile.jpeg"
              alt="Mohit Kumar"
              width={44}
              height={44}
              priority
              className="size-11 rounded-full border border-border object-cover object-top"
            />
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-foreground">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[var(--accent)]" />
                </span>
                Available for full-time
              </span>
              <span className="rounded-full border border-border px-3 py-1.5">Jodhpur, IN</span>
              <span className="hidden rounded-full border border-border px-3 py-1.5 sm:inline">
                IIT Jodhpur &apos;26
              </span>
            </div>
          </div>

          <h1 className="mt-8 font-display text-[clamp(3.5rem,10vw,7.5rem)] font-semibold leading-[0.86] tracking-[-0.065em]">
            <TextReveal text="Mohit" className="block" />
            <TextReveal text="Kumar." delay={0.12} className="block text-muted-foreground" />
          </h1>

          <p className="mt-8 max-w-xl text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.18] tracking-[-0.03em]">
            I build the systems behind reliable products.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground">
            I build APIs and asynchronous services for video pipelines, durable jobs, payments, and the
            retries and restarts between them.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                View selected work
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href={RESUME}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                <FileText className="size-4" />
                Résumé
              </a>
            </MagneticButton>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-card px-4 py-3.5">
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroTerminal />
      </div>
    </section>
  );
}
