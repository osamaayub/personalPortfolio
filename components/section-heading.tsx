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
      <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">{children}</h2>
      {subtitle ? <p className="mt-4 max-w-[40rem] text-lg leading-8 text-ink-muted">{subtitle}</p> : null}
    </div>
  );
}
