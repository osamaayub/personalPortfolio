"use client";

import { useId, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { PublicProject } from "@/lib/types";

// Descriptions longer than this are clamped and get a "Read more" button.
const CLAMP_FROM = 190;

export default function Project({
  title,
  description,
  tags,
  image,
  url,
  github,
  lead,
}: PublicProject & { lead: boolean }) {
  const [open, setOpen] = useState(false);
  const textId = useId();
  const long = description.length > CLAMP_FROM;

  // Titles are written "Name: what it is".
  const [name, ...rest] = title.split(": ");
  const what = rest.join(": ");

  return (
    <article className={clsx("card-hover flex min-w-0 flex-col overflow-hidden", lead && "md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]")}>
      <div className={clsx("relative aspect-video overflow-hidden border-b border-line bg-surface-2", lead && "lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 lg:border-r")}>
        {image ? (
          <Image
            src={image}
            alt={`Screenshot of ${name}`}
            fill
            unoptimized={/^https?:/.test(image)}
            sizes={lead ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 520px, 100vw"}
            className="object-cover object-top"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-ink-subtle">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <div className={clsx("flex flex-1 flex-col p-6", lead && "lg:justify-center lg:p-8")}>
        <h3 className={clsx("font-bold tracking-[-0.015em]", lead ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl")}>{name}</h3>
        {what && <p className="mt-1 font-medium text-brand">{what}</p>}

        <p id={textId} className={clsx("mt-3 leading-7 text-ink-muted", long && !open && "line-clamp-3")}>
          {description}
        </p>
        {long && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={textId}
            aria-label={`${open ? "Show less" : "Read more"} about ${name}`}
            onClick={() => setOpen((o) => !o)}
            className="mt-1 min-h-9 self-start text-sm font-semibold text-ink underline decoration-ink-subtle underline-offset-4 hover:decoration-ink"
          >
            {open ? "Show less" : "Read more"}
          </button>
        )}

        <ul aria-label="Built with" className="mb-6 mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        <div className={clsx("flex flex-wrap items-center gap-x-6 gap-y-3", !lead && "mt-auto")}>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${name} (opens in a new tab)`}
              className={lead ? "btn-primary" : "text-link"}
            >
              Live demo
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code of ${name} on GitHub (opens in a new tab)`}
              className="text-link"
            >
              Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
