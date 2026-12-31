"use client";

import Image from "next/image";
import { FaUpwork } from "react-icons/fa6";
import SectionHeading from "./section-heading";
import type { Experience as ExperienceItem, SectionsContent } from "@/lib/content-schema";
import { useSectionInView } from "@/hooks/hooks";

/** One bullet per line. Text saved as a single paragraph is split into sentences instead. */
const toBullets = (text: string) =>
  text
    .split(text.includes("\n") ? /\n+/ : /(?<=\.)\s+(?=[A-Z])/)
    .map((point) => point.trim())
    .filter(Boolean);

export default function Experience({ items, copy }: { items: ExperienceItem[]; copy: SectionsContent["experience"] }) {
  const { ref } = useSectionInView("Experience");

  return (
    <section id="experience" ref={ref} className="w-full py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading>{copy.title}</SectionHeading>

        <ol className="relative mt-10 space-y-4">
          {items.map((item) => (
            <li key={item.title + item.date} className="tile reveal grid gap-4 p-6 sm:p-8 md:grid-cols-[1fr_2.2fr] md:gap-10">
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt=""
                      unoptimized={/^https?:/.test(item.logo)}
                      width={56}
                      height={56}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : /^upwork/i.test(item.location) ? (
                    <FaUpwork aria-hidden="true" className="text-3xl text-[#14a800]" />
                  ) : (
                    <span aria-hidden="true" className="font-bold text-[#3034a8]">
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
                <h3 className="text-2xl font-bold tracking-[-0.02em]">{item.title}</h3>
                <ul className="mt-3 max-w-[44rem] list-disc space-y-2 pl-5 leading-7 text-ink-muted marker:text-brand">
                  {toBullets(item.description).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
