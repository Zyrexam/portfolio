import { ArrowDown, Mail } from "lucide-react";
import { GITHUB, LEETCODE, LINKEDIN, MEDIUM } from "@/lib/links";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { BlurFade } from "@/components/ui/text-reveal";

const SOCIALS = [
  { label: "GitHub", href: GITHUB },
  { label: "LinkedIn", href: LINKEDIN },
  { label: "LeetCode", href: LEETCODE },
  { label: "Medium", href: MEDIUM },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SectionHeading index="05" title="Contact">
            I&apos;m open to full-time software engineering roles, research collaborations, and freelance
            systems work.
          </SectionHeading>

          <BlurFade delay={0.05}>
            <h3 className="mt-8 max-w-md font-display text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              Tell me what you&apos;re building.
            </h3>

            <MagneticButton className="mt-7">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-2 font-display text-[clamp(1.05rem,2vw,1.35rem)] font-medium tracking-[-0.02em] text-[var(--accent)]"
              >
                <Mail className="size-4" />
                Send a message
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-muted-foreground">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.1}>
          <div id="contact-form" className="scroll-mt-28 rounded-2xl border border-border bg-card p-5 sm:p-7">
            <h3 className="font-display text-lg font-semibold tracking-[-0.03em]">Send a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
            <p className="mt-6 border-t border-border pt-4 text-[12px] leading-5 text-muted-foreground">
              Your name, email, and message are sent to me by email so I can reply. Please don&apos;t
              include sensitive information.
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
