"use client";

import SectionHeading from "./section-heading";
import SkillIcon from "./skill-icon";
import { useSectionInView } from "@/hooks/hooks";
import type { SectionsContent, SkillGroup } from "@/lib/content-schema";

// Tile widths on a 12-column grid, so the larger groups get more room.
const SPANS = ["lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5", "lg:col-span-7", "lg:col-span-5"];

export default function Skills({ groups, copy }: { groups: SkillGroup[]; copy: SectionsContent["skills"] }) {
  const { ref } = useSectionInView("Skills");

  return (
    <section id="skills" ref={ref} className="w-full py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading subtitle={copy.subtitle}>{copy.title}</SectionHeading>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {groups.map((group, i) => (
            <div key={group.title} className={`tile reveal p-6 sm:p-8 ${SPANS[i % SPANS.length]}`}>
              <h3 className="text-2xl font-bold tracking-[-0.02em]">{group.title}</h3>
              <p className="mt-1 text-ink-muted">{group.blurb}</p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip px-3.5 py-2 text-[15px] text-ink">
                    <SkillIcon name={skill} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
