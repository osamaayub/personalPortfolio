import SectionHeading from "./section-heading";
import type { TestimonialsContent } from "@/lib/content-schema";

export default function Testimonials({ items }: { items: TestimonialsContent }) {
  const list = items.filter((t) => t.quote && t.quote.trim().length > 0);

  if (list.length === 0) return null;

  return (
    <section className="w-full pb-20 sm:pb-28">
      <div className="wrap">
        <SectionHeading>What clients say</SectionHeading>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {list.map((t, i) => (
            <figure key={`${t.name}-${i}`} className="border-l-2 border-accent pl-6">
              <blockquote className="text-lg leading-8">“{t.quote}”</blockquote>
              <figcaption className="mt-4">
                <span className="block font-semibold">{t.name}</span>
                {(t.role || t.company) && (
                  <span className="block text-sm text-ink-muted">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
