"use client";

import Link from "next/link";
import { FaDatabase, FaMobileAlt, FaReact, FaServer, FaCode, FaRobot, FaChartLine, FaGlobe, FaTools } from "react-icons/fa";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/hooks/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { SectionsContent, ServicesContent } from "@/lib/content-schema";

const serviceIcons = {
  react: FaReact,
  server: FaServer,
  mobile: FaMobileAlt,
  database: FaDatabase,
  code: FaCode,
  ai: FaRobot,
  dashboard: FaChartLine,
  globe: FaGlobe,
  tools: FaTools,
} as const;

const UPWORK_URL = "https://www.upwork.com/freelancers/~01c0c3cf471b66a427";

export default function Services({ content, copy }: { content: ServicesContent; copy: SectionsContent["services"] }) {
  const { ref } = useSectionInView("Services");
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section ref={ref} id="services" className="w-full py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading subtitle={content.intro}>{copy.title}</SectionHeading>

        <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {content.items.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article key={service.title} className="grid grid-cols-[2rem_1fr] gap-x-4">
                <Icon aria-hidden="true" className="mt-0.5 text-2xl text-brand" />
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.01em]">{service.title}</h3>
                  <p className="mt-2 leading-7 text-ink-muted">{service.description}</p>
                  <ul className="mt-4 grid list-disc gap-x-8 gap-y-1 pl-5 text-[15px] leading-6 marker:text-ink-subtle sm:grid-cols-2">
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Same fill in both themes, so its colors are fixed instead of tokens. */}
        <div className="mt-20 grid gap-8 rounded-xl bg-[#1b46b4] p-7 text-white sm:p-10 lg:grid-cols-[1.6fr_auto] lg:items-center lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.015em] sm:text-3xl">{copy.ctaTitle}</h3>
            <p className="mt-3 max-w-[38rem] leading-7 text-white/90">{copy.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:flex-col">
            <Link
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
              className="btn bg-white text-[#0d1a33] hover:bg-[#e0e9fd]"
            >
              {copy.ctaButton}
            </Link>
            <a
              href={UPWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/60 text-white hover:bg-white/10"
            >
              Hire me on Upwork
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
