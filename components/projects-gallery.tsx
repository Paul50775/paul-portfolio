"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { allTechTags, projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import { cn } from "@/lib/utils";

const filters = ["All", ...allTechTags];

export function ProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.tech.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by technology"
        className="flex flex-wrap gap-2"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              activeFilter === filter
                ? "border-accent bg-accent-soft text-accent"
                : "border-border text-foreground-muted hover:border-border-strong hover:text-foreground",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {visibleProjects.length > 0 ? (
            visibleProjects.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} reverse={i % 2 === 1} />
              </motion.div>
            ))
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-dashed border-border py-16 text-center text-sm text-foreground-muted"
            >
              No projects use {activeFilter} yet. Try another filter.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
