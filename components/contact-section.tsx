import { ContactForm } from "@/components/contact-form";
import { GITHUB, LINKEDIN, RESUME, TWITTER } from "@/lib/links";
import {
  ArrowUpRightIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  PinIcon,
  XIcon,
} from "@/components/icons";

const CHANNELS = [
  {
    label: "LinkedIn",
    desc: "Fastest way to reach me",
    href: LINKEDIN,
    Icon: LinkedInIcon,
  },
  { label: "GitHub", desc: "Code, projects, and source", href: GITHUB, Icon: GitHubIcon },
  { label: "X", desc: "Quick conversations and ideas", href: TWITTER, Icon: XIcon },
  { label: "Résumé", desc: "One-page record of the work", href: RESUME, Icon: FileTextIcon },
];

export function ContactSection({
  id = "contact",
  heading = true,
}: {
  id?: string;
  heading?: boolean;
}) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-20">
      {heading ? (
        <div className="section-head">
          <h2 className="section-upper">Let&apos;s talk</h2>
        </div>
      ) : null}

      <div className="contact-grid-layout">
        <div className="glass-card contact-card" data-reveal>
          <div className="contact-card-head">
            <h3 id={headingId} className="contact-card-title">
              Have something in mind?
            </h3>
            <p className="contact-card-desc">
              I&apos;m open to full-time roles in backend, distributed systems, and AI
              infrastructure. LinkedIn is the fastest way to reach me.
            </p>
          </div>

          <ul className="contact-channels">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="contact-channel"
                >
                  <channel.Icon className="contact-channel-icon" />
                  <span className="contact-channel-main">
                    <span className="contact-channel-label">{channel.label}</span>
                    <span className="contact-channel-desc">{channel.desc}</span>
                  </span>
                  <ArrowUpRightIcon className="contact-channel-arrow" />
                </a>
              </li>
            ))}
          </ul>

          <div className="contact-card-foot">
            <p>
              <span className="status-dot" aria-hidden="true" />
              Available for full-time roles
            </p>
            <p>
              <PinIcon />
              Based in Sikar, India
            </p>
          </div>
        </div>

        <div className="glass-card contact-card" data-reveal>
          <div className="contact-form-wrap">
            <h3 className="contact-card-title">Send a Message</h3>
            <p className="contact-card-desc">
              Share a little about the role or project, and I&apos;ll reply by email.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
