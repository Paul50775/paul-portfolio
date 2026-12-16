import { Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { personal } from "@/data/personal";

const facts = [
  { icon: MapPin, label: "Based in", value: personal.location },
  { icon: GraduationCap, label: "Trained at", value: "Codetrain Africa" },
  { icon: Code2, label: "Focus", value: "Full-stack web development" },
  { icon: Sparkles, label: "Currently", value: "Open to new opportunities" },
];

export function About() {
  return (
    <section id="about" className="border-b border-border py-24 lg:py-32">
      <Container>
        <SectionHeading
          title="A developer in the making, with the drive to match."
          className="mb-14"
        />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal className="space-y-5">
            {personal.aboutParagraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-foreground-muted"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="divide-y divide-border rounded-2xl border border-border bg-background-elevated">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-4 px-5 py-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <fact.icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <dt className="text-xs text-foreground-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
