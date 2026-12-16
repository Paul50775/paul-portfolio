import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact-form";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { personal, socialLinks } from "@/data/personal";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: socialLinks.email,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/paul-mensah-dev",
    href: socialLinks.linkedin,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/paul-codes",
    href: socialLinks.github,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              Have a project in mind? Let&apos;s build something great.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-foreground-muted">
              Whether it&apos;s a full-time role, an internship, or a
              freelance project, Paul would love to hear from you. Reach out
              directly or use the form.
            </p>

            <ul className="mt-9 space-y-4">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center gap-3.5 rounded-xl border border-border bg-background-elevated px-4 py-3.5 transition-colors hover:border-border-strong"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <channel.icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="block text-xs text-foreground-muted">
                        {channel.label}
                      </span>
                      <span className="block text-sm font-medium text-foreground">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-background-elevated p-7 sm:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
