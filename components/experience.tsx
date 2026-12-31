"use client";

import Image from "next/image";
import SectionHeading from "./section-heading";
import type { Experience as ExperienceItem, SectionsContent } from "@/lib/content-schema";
import { useSectionInView } from "@/hooks/hooks";

export default function Experience({ items, copy }: { items: ExperienceItem[]; copy: SectionsContent["experience"] }) {
  const { ref } = useSectionInView("Experience");

  return (
    <section id="experience" ref={ref} className="w-full bg-surface py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading>{copy.title}</SectionHeading>

        <ol className="mt-12 divide-y divide-line border-t border-line">
          {items.map((item) => (
            <li key={item.title + item.date} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-16">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt=""
                      unoptimized={/^https?:/.test(item.logo)}
                      width={44}
                      height={44}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <span aria-hidden="true" className="font-bold text-[#183ea3]">
                      {item.location.charAt(0)}
                    </span>
                  )}
                </span>
                <div>
                  <p className="font-semibold">{item.location}</p>
                  <p className="text-ink-muted">{item.date}</p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-2 max-w-[42rem] leading-7 text-ink-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
