"use client";

import SectionHeading from "./section-heading";
import { useSectionInView } from "@/hooks/hooks";
import type { AboutContent, Profile, SectionsContent } from "@/lib/content-schema";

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
    <section ref={ref} id="about" className="w-full bg-surface py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading>{copy.title}</SectionHeading>

        <div>
          <div className="max-w-[42rem] space-y-5 text-lg leading-8 text-ink-muted">
            {about.paragraphs.map((text, i) => (
              <p key={i}>{withBold(text)}</p>
            ))}
          </div>

          {about.highlights.length > 0 && (
            <ul className="mt-12 grid gap-8 sm:grid-cols-3">
              {about.highlights.map((h) => (
                <li key={h.title} className="border-t-2 border-accent pt-4">
                  <p className="font-semibold">{h.title}</p>
                  <p className="mt-1 leading-6 text-ink-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          )}

          {stats.length > 0 && (
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm text-ink-muted">{stat.label}</dt>
                  <dd className="text-lg font-semibold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
