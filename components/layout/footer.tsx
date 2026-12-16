import Link from "next/link";
import { Mail } from "lucide-react";
import { navLinks, personal, socialLinks } from "@/data/personal";
import { Container } from "@/components/ui/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-elevated">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link
            href="#home"
            className="font-display text-lg font-semibold tracking-tight text-foreground"
          >
            {personal.name}
            <span className="text-accent">.</span>dev
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            Software developer building modern, responsive, user-focused
            digital experiences.
          </p>
        </div>

        <div className="flex flex-wrap gap-12">
          <div>
            <p className="text-sm font-medium text-foreground">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.email}
                  className="flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-foreground-muted sm:flex-row">
          <p>
            &copy; {year} {personal.fullName}. All rights reserved.
          </p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </Container>
      </div>
    </footer>
  );
}
