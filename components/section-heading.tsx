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
      <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.5rem]">{children}</h2>
      {subtitle ? <p className="mt-3 max-w-[40rem] text-lg leading-8 text-ink-muted">{subtitle}</p> : null}
    </div>
  );
}
