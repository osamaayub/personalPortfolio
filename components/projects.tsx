"use client";

import { useState } from "react";
import SectionHeading from "./section-heading";
import Project from "./project";
import { useSectionInView } from "@/hooks/hooks";
import type { PublicProject } from "@/lib/types";
import type { SectionsContent } from "@/lib/content-schema";
import { PROJECT_TABS, inTab, type ProjectTab } from "@/lib/project-category";

const tileSize = (index: number, total: number) => {
  if (index === 0 || (index === total - 1 && index % 2 === 1)) return "full" as const;
  // Rows of two: 7 + 5 columns, then 5 + 7.
  return [1, 0].includes(index % 4) ? ("wide" as const) : ("narrow" as const);
};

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
    <section ref={ref} id="projects" className="w-full py-14 sm:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading subtitle={copy.subtitle}>{copy.title}</SectionHeading>

          <div role="group" aria-label="Filter projects" className="flex shrink-0 gap-1 self-start rounded-full border border-line bg-surface p-1 lg:self-auto">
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
                  className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
                    active ? "bg-action text-white" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {t.label} <span className="font-normal opacity-90">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-width tile first, then rows of two with alternating widths; a project left alone in its row goes full width. */}
        <div id="projects-grid" className="mt-10 grid gap-4 lg:grid-cols-12">
          {shown.map((project, index) => (
            <Project key={project.id} {...project} index={index} size={tileSize(index, shown.length)} />
          ))}
        </div>
      </div>
    </section>
  );
}
