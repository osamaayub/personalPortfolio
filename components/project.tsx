"use client";

import { useId, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { PublicProject } from "@/lib/types";
import SkillIcon from "./skill-icon";

// Descriptions longer than this are clamped and get a "Read more" button.
const CLAMP_FROM = 130;
// The three lights of the hero, taken in turn.
const TINTS = ["var(--light-1)", "var(--light-2)", "var(--light-3)"];

export default function Project({
  title,
  description,
  tags,
  image,
  url,
  github,
  index,
  size,
}: PublicProject & { index: number; size: "full" | "wide" | "narrow" }) {
  const [open, setOpen] = useState(false);
  const textId = useId();
  const long = description.length > CLAMP_FROM;
  const full = size === "full";

  // Titles are written "Name: what it is".
  const [name, ...rest] = title.split(": ");
  const what = rest.join(": ");

  return (
    <article
      style={{ "--tint": TINTS[index % TINTS.length] } as React.CSSProperties}
      className={clsx(
        "tile project-tile reveal group flex min-w-0 flex-col",
        full && "lg:col-span-12 lg:grid lg:grid-cols-[1fr_1.35fr]",
        size === "wide" && "lg:col-span-7",
        size === "narrow" && "lg:col-span-5",
      )}
    >
      <div className={clsx("flex flex-col p-6 sm:p-8", full && "lg:justify-center lg:p-12")}>
        <h3 className={clsx("font-bold tracking-[-0.025em]", full ? "text-4xl lg:text-5xl" : "text-3xl")}>{name}</h3>
        {what && <p className="mt-1.5 text-lg font-medium text-ink">{what}</p>}

        <p id={textId} className={clsx("mt-3 leading-7 text-ink-muted", long && !open && (full ? "line-clamp-3" : "line-clamp-2"))}>
          {description}
        </p>
        {long && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={textId}
            aria-label={`${open ? "Show less" : "Read more"} about ${name}`}
            onClick={() => setOpen((o) => !o)}
            className="min-h-9 self-start text-sm font-semibold underline decoration-ink-subtle underline-offset-4 hover:decoration-ink"
          >
            {open ? "Show less" : "Read more"}
          </button>
        )}

        <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              <SkillIcon name={tag} />
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${name} (opens in a new tab)`}
              className={full ? "btn-primary" : "btn-small bg-ink text-canvas hover:bg-ink/85"}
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
              className={full ? "btn-secondary" : "btn-small border border-ink-subtle/50 hover:border-ink"}
            >
              Source code
            </a>
          )}
        </div>
      </div>

      {/* The screenshot runs off the tile's edge, like a window standing on it */}
      <div className={clsx("flex flex-1 pl-6 sm:pl-8", full && "lg:mt-0 lg:self-end lg:pl-0 lg:pt-14")}>
        <div className="project-shot relative aspect-[16/9.4] min-h-full w-full overflow-hidden rounded-tl-xl border-l border-t border-white/15 bg-surface-2">
          {image ? (
            <Image
              src={image}
              alt={`Screenshot of ${name}`}
              fill
              unoptimized={/^https?:/.test(image)}
              sizes={full || size === "wide" ? "(min-width: 1024px) 660px, 100vw" : "(min-width: 1024px) 460px, 100vw"}
              className="object-cover object-left-top"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-ink-subtle">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
