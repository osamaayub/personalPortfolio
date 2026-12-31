"use client";

import Image from "next/image";
import Link from "next/link";
import { useSectionInView } from "@/hooks/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { Profile } from "@/lib/content-schema";

export default function Intro({ profile }: { profile: Profile }) {
  const { ref } = useSectionInView("Home");
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      className="grid w-full lg:min-h-[min(88svh,50rem)] lg:grid-cols-[1.15fr_1fr] lg:pl-[max(2rem,calc(50%-34rem))]"
    >
      <div className="relative h-[36svh] min-h-64 lg:order-2 lg:mt-16 lg:h-auto">
        <Image
          src="/personal.jpg"
          alt={profile.name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[50%_30%] lg:object-[50%_35%]"
        />
      </div>

      <div className="flex flex-col justify-center px-5 pb-24 pt-8 sm:px-8 lg:px-0 lg:pb-16 lg:pr-14 lg:pt-28">
        <h1 className="text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl xl:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-5 max-w-[34rem] text-xl font-medium leading-snug text-ink sm:text-2xl">
          I build web apps and AI products, from the database to the last pixel.
        </p>
        <p className="mt-4 max-w-[34rem] text-lg leading-8 text-ink-muted [text-wrap:pretty]">
          {profile.title} {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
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
        </div>

        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {profile.availability && (
            <li className="flex items-center gap-2 text-ink-muted">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability}
            </li>
          )}
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
