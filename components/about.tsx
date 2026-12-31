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
    <section ref={ref} id="about" className="w-full py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading>{copy.title}</SectionHeading>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="space-y-4 text-lg leading-8 text-ink-muted">
            {about.paragraphs.map((text, i) => (
              <p key={i}>{withBold(text)}</p>
            ))}
          </div>

          {about.highlights.length > 0 && (
            <ul className="card divide-y divide-line self-start px-6">
              {about.highlights.map((h) => (
                <li key={h.title} className="py-5">
                  <p className="font-semibold">{h.title}</p>
                  <p className="mt-1 leading-6 text-ink-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {stats.length > 0 && (
          <dl className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="card flex flex-col-reverse justify-end p-5">
                <dt className="text-sm text-ink-muted">{stat.label}</dt>
                <dd className="text-xl font-bold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
