"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { personal, socialLinks } from "@/data/personal";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/ui/availability-badge";
import { CodeWindow } from "@/components/ui/code-window";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border pt-16 lg:pt-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,_rgba(79,140,255,0.12),_transparent)]"
      />

      <Container className="grid items-center gap-16 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-24">
        <div>
          <motion.div {...fadeUp(0)}>
            <AvailabilityBadge />
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.3rem]"
          >
            {personal.heroHeadline}{" "}
            <span className="text-foreground-muted">
              {personal.heroSubheadline}
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 max-w-lg text-base leading-relaxed text-foreground-muted"
          >
            {personal.heroDescription}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" variant="accent">
              View My Projects
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button href={personal.resumePath} variant="secondary" download>
              <Download className="h-4 w-4" strokeWidth={2} />
              Download CV
            </Button>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-8 flex items-center gap-4"
          >
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <CodeWindow />
        </motion.div>
      </Container>
    </section>
  );
}
