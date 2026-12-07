'use client';

import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { HiMenu, HiX } from 'react-icons/hi';
import { BsArrowRight } from 'react-icons/bs';
import { links } from '@/data/data';
import { useActiveSectionContext } from '@/context/active-section-context';
import ThemeSwitch from './theme-switch';

type LinkName = (typeof links)[number]['name'];

const Header = ({ name }: { name: string }) => {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const reduceMotion = useReducedMotion();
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
      <m.span
        aria-hidden="true"
        whileHover={reduceMotion ? undefined : { rotate: -6, scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        className="relative flex h-9 w-9 items-center justify-center"
      >
        <Image
          src="/logo.svg"
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 rounded-xl shadow-md shadow-indigo-500/25 ring-1 ring-inset ring-white/25"
        />
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-emerald-500" />
      </m.span>
      <span className="hidden text-sm font-semibold tracking-tight min-[1100px]:inline">
        {name}
      </span>
    </Link>
  );

  const barClass = clsx(
    'fixed inset-x-0 z-[2] mx-auto w-[calc(100%-1.5rem)] rounded-2xl border transition-all duration-300',
    scrolled
      ? 'border-line bg-surface/80 shadow-[0_8px_32px_-12px_rgb(var(--brand)/0.35)] backdrop-blur-2xl dark:border-white/10 dark:bg-surface/60'
      : 'border-line/70 bg-surface/60 shadow-none backdrop-blur-xl dark:border-white/[0.06] dark:bg-surface/30',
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
          className="fixed inset-0 z-[1] cursor-default bg-gray-950/20 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Desktop */}
      <m.div
        initial={reduceMotion ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className={clsx(barClass, 'top-5 hidden max-w-6xl rounded-full lg:block')}
      >
        <div className="flex h-14 items-center justify-between gap-4 px-3 pl-4">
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
                          className="absolute inset-0 -z-10 rounded-full border border-brand/25 bg-brand/[0.12] shadow-[0_0_18px_-4px_rgb(var(--brand)/0.6)]"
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
              className="btn-glow group flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-all"
            >
              Let&apos;s talk
              <BsArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </m.div>

      {/* Mobile / tablet */}
      <m.div
        initial={reduceMotion ? false : { y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className={clsx(
          barClass,
          'bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] max-w-md rounded-full lg:hidden',
        )}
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
      </m.div>

      <AnimatePresence>
        {isOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Primary"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+5rem)] left-3 right-3 z-[2] mx-auto max-h-[calc(100dvh-7rem)] max-w-md overflow-y-auto rounded-2xl border border-line bg-surface/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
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
                      {active && <span className="h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true" />}
                    </Link>
                  </m.li>
                );
              })}
            </m.ul>
            <Link
              href="#contact"
              onClick={() => go('Contact')}
              className="mt-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-ink font-medium text-canvas"
            >
              Let&apos;s talk
              <BsArrowRight />
            </Link>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
