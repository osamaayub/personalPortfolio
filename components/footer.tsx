import { links } from "@/data/data";

export default function Footer({ name, text }: { name: string; text: string }) {
  return (
    <footer className="border-t border-line py-10 text-sm text-ink-muted">
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p>
            &copy; {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p className="mt-1 max-w-[34rem]">{text}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) => (
            <a key={l.hash} href={l.hash} className="transition-colors hover:text-ink">
              {l.name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
