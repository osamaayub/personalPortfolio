"use client";

import React, { useState } from "react";
import SectionHeading from "./section-heading";
import Project from "./project";
import { useSectionInView } from "@/hooks/hooks";
import { m, useReducedMotion } from "framer-motion";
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
  const { ref } = useSectionInView("Projects", 0.5);
  const reduceMotion = useReducedMotion();
  const [tab, setTab] = useState<ProjectTab>("all");
  const shown = projects.filter((p) => inTab(p.category, tab));

  return (
    <section
      ref={ref}
      id="projects"
      className="mb-32 w-full max-w-6xl scroll-mt-28 sm:mb-40"
    >
      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <SectionHeading eyebrow={copy.eyebrow} subtitle={copy.subtitle}>
          {copy.title}
        </SectionHeading>
      </m.div>

      <div role="tablist" aria-label="Filter projects" className="mb-6 flex flex-wrap justify-center gap-2">
        {PROJECT_TABS.map((t) => {
          const count = projects.filter((p) => inTab(p.category, t.id)).length;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="projects-grid"
              onClick={() => setTab(t.id)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-[0_8px_24px_-8px_rgb(124_58_237/0.7)]"
                  : "border-line bg-surface/70 text-ink-muted backdrop-blur hover:border-brand/40 hover:text-brand-ink dark:border-white/10"
              }`}
            >
              {t.label}
              <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-brand-soft text-brand-ink"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div id="projects-grid" role="tabpanel" className="grid items-stretch gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
        {shown.map((project, index) => (
          <Project key={project.id} {...project} index={index} />
        ))}
      </div>
    </section>
  );
}
