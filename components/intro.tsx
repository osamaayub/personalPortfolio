"use client";

import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { useSectionInView } from "@/hooks/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { Profile } from "@/lib/content-schema";
import type { PublicProject } from "@/lib/types";

export default function Intro({ profile, projects }: { profile: Profile; projects: PublicProject[] }) {
  const { ref } = useSectionInView("Home");
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const shots = projects.filter((p) => p.image).slice(0, 2);

  return (
    <section ref={ref} id="home" className="relative w-full">
      <div aria-hidden="true" className="stage-light" />

      <div className="wrap relative grid items-center gap-6 pb-16 pt-6 sm:pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:pb-24 lg:pt-32">
        <div className="rise order-2 lg:order-1">
          {profile.availability && (
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-3 pr-4 text-sm font-medium">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
              {profile.availability}
            </p>
          )}
          <h1 className="mt-6 text-[3.1rem] font-bold leading-[0.98] tracking-[-0.035em] sm:text-7xl xl:text-[5.25rem]">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-[32rem] text-xl font-medium leading-snug sm:text-2xl">
            I build web apps and AI products, from the database to the last pixel.
          </p>
          <p className="mt-3 max-w-[32rem] text-[17px] leading-8 text-ink-muted [text-wrap:pretty]">
            {profile.title} {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
              className="btn-primary"
            >
              Contact me
            </Link>
            <a href={profile.cvUrl} download className="btn-secondary">
              Download CV
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn-icon">
              <FaGithub aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn-icon">
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Portrait lit by the page, with two real projects around it */}
        <div className="relative order-1 mx-auto w-full max-w-[13.5rem] sm:max-w-[20rem] lg:order-2 lg:max-w-[27rem]">
          <div className="portrait rise-late">
            <Image
              src="/personal.jpg"
              alt={profile.name}
              width={1243}
              height={1266}
              priority
              sizes="(min-width: 1024px) 432px, 320px"
              className="aspect-[1/1.08] w-full object-cover object-[50%_40%]"
            />
          </div>
          {shots.map((p, i) => (
            <a
              key={p.id}
              href="#projects"
              className={`float-card rise-late ${i === 0 ? "-left-10 bottom-[6%] xl:-left-24" : "-right-6 top-[9%] xl:-right-12"}`}
            >
              <Image
                src={p.image}
                alt=""
                width={176}
                height={99}
                unoptimized={/^https?:/.test(p.image)}
                className="aspect-video w-full rounded-lg object-cover object-top"
              />
              <span className="mt-2 block px-1 text-[13px] font-semibold">{p.title.split(": ")[0]}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
