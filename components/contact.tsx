"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import SectionHeading from "./section-heading";
import SubmitBtn from "./submit-btn";
import { useSectionInView } from "@/hooks/hooks";
import { HiCheckCircle } from "react-icons/hi";
import type { Profile, SectionsContent } from "@/lib/content-schema";

const MAX_MESSAGE = 5000;

const inputClass =
  "rounded-xl border border-ink-subtle/60 bg-canvas px-4 text-ink placeholder:text-ink-subtle transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";

const Contact = ({ profile, copy }: { profile: Profile; copy: SectionsContent["contact"] }) => {
  const info = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Based in", value: profile.location },
    { label: "Response time", value: copy.responseTime },
  ] as const;

  const { ref } = useSectionInView("Contact");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [length, setLength] = useState(0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSubmitting(true);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          website: data.website,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Something went wrong");

      toast.success("Message sent. I'll get back to you soon!");
      form.reset();
      setLength(0);
      setSent(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="relative w-full py-14 sm:py-24">
      <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading subtitle={copy.subtitle}>{copy.title}</SectionHeading>

          <dl className="mt-10 space-y-5">
            {info.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-ink-muted">{item.label}</dt>
                <dd className="text-lg font-semibold">
                  {"href" in item ? (
                    <a href={item.href} className="text-link break-all">
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex gap-6">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          </div>
        </div>

        <div className="tile p-6 sm:p-8">
          {sent ? (
            <div role="status" className="flex h-full flex-col items-center justify-center py-10 text-center">
              <HiCheckCircle className="text-6xl text-emerald-500" />
              <p className="mt-3 text-xl font-semibold">Thanks, your message is in.</p>
              <p className="mt-1 text-ink-muted">I usually reply within a day or two.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 text-sm font-medium text-brand underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-4 text-left" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-sm font-medium">
                    Name <span className="font-normal text-ink-subtle">(optional)</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Jane Doe"
                    disabled={submitting}
                    className={`h-12 ${inputClass}`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={320}
                    autoComplete="email"
                    placeholder="you@example.com"
                    disabled={submitting}
                    className={`h-12 ${inputClass}`}
                  />
                </div>
              </div>

              {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={MAX_MESSAGE}
                  placeholder="Tell me about your project…"
                  disabled={submitting}
                  onChange={(e) => setLength(e.target.value.length)}
                  className={`h-44 resize-none p-4 ${inputClass}`}
                />
                <span className="self-end text-xs text-ink-subtle" aria-live="polite">
                  {length}/{MAX_MESSAGE}
                </span>
              </div>

              <SubmitBtn disabled={submitting} />
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
