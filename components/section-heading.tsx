import React from "react";

export default function SectionHeading({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">{children}</h2>
      {subtitle ? <p className="mt-4 max-w-[38rem] leading-7 text-ink-muted">{subtitle}</p> : null}
    </div>
  );
}
