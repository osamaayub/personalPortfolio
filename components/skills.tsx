"use client";

import SectionHeading from "./section-heading";
import { useSectionInView } from "@/hooks/hooks";
import type { SectionsContent, SkillGroup } from "@/lib/content-schema";

export default function Skills({ groups, copy }: { groups: SkillGroup[]; copy: SectionsContent["skills"] }) {
  const { ref } = useSectionInView("Skills");

  return (
    <section id="skills" ref={ref} className="w-full bg-surface py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading subtitle={copy.subtitle}>{copy.title}</SectionHeading>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {groups.map((group) => (
            <div key={group.title} className="grid gap-3 py-6 md:grid-cols-[1fr_2fr] md:gap-16">
              <div>
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <p className="text-ink-muted">{group.blurb}</p>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-lg leading-8">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
