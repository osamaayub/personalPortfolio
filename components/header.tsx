'use client';

import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { HiMenu, HiX } from 'react-icons/hi';
import { links } from '@/data/data';
import { useActiveSectionContext } from '@/context/active-section-context';
import ThemeSwitch from './theme-switch';

type LinkName = (typeof links)[number]['name'];

const Header = ({ name }: { name: string }) => {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const go = (name: LinkName) => {
    setActiveSection(name);
    setTimeOfLastClick(Date.now());
    setIsOpen(false);
  };

  const logo = (
    <Link
      href="#home"
      onClick={() => go('Home')}
      aria-label={`${name}, back to top`}
      className="group flex items-center gap-2.5"
    >
      <Image src="/logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
      <span className="hidden font-semibold tracking-tight min-[1100px]:inline">{name}</span>
    </Link>
  );

  return (
    <header>
      {/* Click-away layer for the mobile menu */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[1] cursor-default bg-gray-950/40 lg:hidden"
        />
      )}

      {/* Desktop */}
      <div
        className={clsx(
          'fixed inset-x-0 top-4 z-[2] mx-auto hidden w-[calc(100%-4rem)] max-w-[68rem] rounded-full border bg-surface/75 backdrop-blur-xl transition-[border-color,box-shadow] duration-200 lg:block',
          scrolled ? 'border-line shadow-card' : 'border-line/60',
        )}
      >
        <div className="flex h-16 items-center justify-between gap-4 pl-5 pr-3">
          {logo}

          <nav aria-label="Primary">
            <ul className="flex items-center gap-0.5 text-sm font-medium text-ink-muted">
              {links.map((link) => {
                const active = activeSection === link.name;
                return (
                  <li key={link.hash} className="relative">
                    <Link
                      href={link.hash}
                      onClick={() => go(link.name)}
                      aria-current={active ? 'true' : undefined}
                      className={clsx(
                        'relative flex items-center px-3.5 py-2 transition-colors hover:text-ink',
                        active ? 'text-ink' : 'text-ink-muted',
                      )}
                    >
                      {link.name}
                      {active && (
                        <m.span
                          layoutId="activeSection"
                          className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeSwitch inline />
            <Link
              href="#contact"
              onClick={() => go('Contact')}
              className="btn-primary min-h-10 px-5 text-sm"
            >
              Let&apos;s talk
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile / tablet */}
      <div
        className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-[2] mx-auto w-[calc(100%-1.5rem)] max-w-md rounded-full border border-line bg-surface/90 shadow-card backdrop-blur-xl lg:hidden"
      >
        <div className="flex h-14 items-center justify-between px-3">
          {logo}
          <div className="flex items-center gap-1">
            <ThemeSwitch inline />
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-ink-muted transition hover:bg-surface-2"
            >
              {isOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Primary"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+5rem)] left-3 right-3 z-[2] mx-auto max-h-[calc(100dvh-7rem)] max-w-md overflow-y-auto rounded-xl border border-line bg-surface p-3 shadow-card lg:hidden"
          >
            <m.ul
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
              className="flex flex-col gap-1"
            >
              {links.map((link) => {
                const active = activeSection === link.name;
                return (
                  <m.li
                    key={link.hash}
                    variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0 } }}
                  >
                    <Link
                      href={link.hash}
                      onClick={() => go(link.name)}
                      aria-current={active ? 'true' : undefined}
                      className={clsx(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors',
                        active
                          ? 'bg-brand-soft text-brand-ink'
                          : 'text-ink-muted hover:bg-surface-2',
                      )}
                    >
                      {link.name}
                      {active && <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />}
                    </Link>
                  </m.li>
                );
              })}
            </m.ul>
            <Link
              href="#contact"
              onClick={() => go('Contact')}
              className="mt-3 flex h-12 items-center justify-center rounded-md bg-action font-semibold text-white"
            >
              Let&apos;s talk
            </Link>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
