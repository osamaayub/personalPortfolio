"use client";

import { useState } from "react";
import SectionHeading from "./section-heading";
import Project from "./project";
import { useSectionInView } from "@/hooks/hooks";
import type { PublicProject } from "@/lib/types";
import type { SectionsContent } from "@/lib/content-schema";
import { PROJECT_TABS, inTab, type ProjectTab } from "@/lib/project-category";

export default function Projects({
  projects,
  copy,
}: {
  projects: PublicProject[];
  copy: SectionsContent["projects"];
}) {
  const { ref } = useSectionInView("Projects");
  const [tab, setTab] = useState<ProjectTab>("all");
  const shown = projects.filter((p) => inTab(p.category, tab));

  return (
    <section ref={ref} id="projects" className="w-full py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading subtitle={copy.subtitle}>{copy.title}</SectionHeading>

          <div role="group" aria-label="Filter projects" className="flex shrink-0 gap-1 self-start rounded-lg bg-surface-2 p-1 lg:self-auto">
            {PROJECT_TABS.map((t) => {
              const count = projects.filter((p) => inTab(p.category, t.id)).length;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  aria-controls="projects-grid"
                  onClick={() => setTab(t.id)}
                  className={`min-h-11 rounded-md px-4 text-sm font-semibold transition-colors ${
                    active ? "bg-action text-white" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {t.label} <span className="font-normal opacity-90">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* The first project gets the full width; so does the last when it would sit alone in its row. */}
        <div id="projects-grid" className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {shown.map((project, index) => (
            <Project key={project.id} {...project} lead={index === 0 || (index === shown.length - 1 && index % 2 === 1)} />
          ))}
        </div>
      </div>
    </section>
  );
}
