import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/ui/brand-icons";

export function ProjectCard({
  project,
  reverse = false,
}: {
  project: Project;
  reverse?: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-background-elevated">
      <div
        className={cn(
          "grid gap-0 lg:grid-cols-2",
          reverse && "lg:[&>*:first-child]:order-2",
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-background-inset lg:aspect-auto">
          <Image
            src={project.image}
            alt={`${project.name} preview screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-9">
          <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-background-inset px-2.5 py-1 font-mono text-[11px] text-foreground-muted"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground-muted/60">
                Live demo unavailable
              </span>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Source code
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
