"use client";

import SectionHeading from "./section-heading";
import { useSectionInView } from "@/hooks/hooks";
import type { SectionsContent, SkillGroup } from "@/lib/content-schema";

export default function Skills({ groups, copy }: { groups: SkillGroup[]; copy: SectionsContent["skills"] }) {
  const { ref } = useSectionInView("Skills");

  return (
    <section id="skills" ref={ref} className="w-full py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading subtitle={copy.subtitle}>{copy.title}</SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title} className="card-hover p-6">
              <div>
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <p className="text-ink-muted">{group.blurb}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
