"use client";

import { FaBolt, FaLayerGroup, FaShieldHalved } from "react-icons/fa6";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/hooks/hooks";
import type { AboutContent, Profile, SectionsContent } from "@/lib/content-schema";

const highlightIcons = [FaBolt, FaShieldHalved, FaLayerGroup];

/** Renders **bold** markers from the admin editor as <strong> elements. */
const withBold = (text: string) =>
  text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );

export default function About({
  about,
  copy,
  stats,
}: {
  about: AboutContent;
  copy: SectionsContent["about"];
  stats: Profile["stats"];
}) {
  const { ref } = useSectionInView("About");

  return (
    <section ref={ref} id="about" className="w-full py-14 sm:py-20">
      <div className="wrap grid gap-4 lg:grid-cols-12">
        <div className="tile reveal p-7 sm:p-10 lg:col-span-8">
          <SectionHeading>{copy.title}</SectionHeading>
          <div className="mt-6 space-y-4 text-[17px] leading-8 text-ink-muted">
            {about.paragraphs.map((text, i) => (
              <p key={i}>{withBold(text)}</p>
            ))}
          </div>
        </div>

        {about.highlights.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {about.highlights.map((h, i) => {
              const Icon = highlightIcons[i % highlightIcons.length];
              return (
                <li key={h.title} className="tile reveal flex flex-col justify-center p-6">
                  <Icon aria-hidden="true" className="text-xl text-brand" />
                  <p className="mt-3 text-lg font-semibold">{h.title}</p>
                  <p className="mt-1 leading-6 text-ink-muted">{h.text}</p>
                </li>
              );
            })}
          </ul>
        )}

        {stats.length > 0 && (
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-12">
            {stats.map((stat) => (
              <div key={stat.label} className="tile reveal flex flex-col-reverse justify-end p-6">
                <dt className="mt-1 text-ink-muted">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-[-0.02em]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
