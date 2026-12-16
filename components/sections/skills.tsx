import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border py-24 lg:py-32">
      <Container>
        <SectionHeading
          title="Technical skills"
          description="Technologies Paul has trained with and used to build the projects below. This stack will keep growing as he takes on new work."
          className="mb-14"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal
              key={category.id}
              delay={i * 0.05}
              className={cn(
                "rounded-2xl border border-border bg-background-elevated p-6",
                i === 0 && "sm:col-span-2 lg:col-span-1 lg:row-span-2",
              )}
            >
              <h3 className="font-display text-base font-semibold text-foreground">
                {category.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background-inset px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    <Image
                      src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color}`}
                      alt=""
                      aria-hidden
                      width={14}
                      height={14}
                      unoptimized
                      className="h-3.5 w-3.5"
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
