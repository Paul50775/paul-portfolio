import { GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="border-b border-border py-24 lg:py-32">
      <Container>
        <SectionHeading title="Education & training" className="mb-12" />

        <div className="space-y-4">
          {education.map((entry) => (
            <Reveal key={entry.institution}>
              <div className="flex flex-col gap-5 rounded-2xl border border-border bg-background-elevated p-7 sm:flex-row sm:items-start sm:p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {entry.institution}
                    </h3>
                    <span className="font-mono text-xs text-foreground-muted">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground-muted">
                    {entry.credential}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground-muted">
                    {entry.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
