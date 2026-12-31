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
      className="hero-light w-full"
    >
      <div className="wrap grid items-center gap-8 pb-12 pt-8 sm:pt-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-16 lg:pt-28">
        <Image
          src="/personal.jpg"
          alt={profile.name}
          width={1243}
          height={1266}
          priority
          sizes="(min-width: 1024px) 400px, 176px"
          className="h-44 w-44 rounded-2xl border border-line object-cover object-[50%_40%] shadow-card lg:order-2 lg:aspect-[1/1.02] lg:h-auto lg:max-h-[26rem] lg:w-auto lg:max-w-full lg:justify-self-end"
        />

        <div>
          <h1 className="text-[2.6rem] font-bold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-[34rem] text-xl font-medium leading-snug text-ink sm:text-2xl">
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
      </div>
    </section>
  );
}
