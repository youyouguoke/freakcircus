'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ITCH_IO_URL } from '@/lib/site-facts';

const navLinks = [
  { label: 'Archive', href: '/' },
  { label: 'Guides', href: '/guides' },
  { label: 'Characters', href: '/characters' },
  { label: 'Walkthroughs', href: '/walkthroughs' },
  { label: 'Endings', href: '/endings' },
  { label: 'Theories', href: '/theories' },
  { label: 'Lore', href: '/lore' },
];

const LANGS = [
  { code: 'en', label: 'EN', href: '/' },
  { code: 'es', label: 'ES', href: '/es/' },
  { code: 'ru', label: 'RU', href: '/ru/' },
  { code: 'pt', label: 'PT', href: '/pt/' },
] as const;

function langFromPath(pathname: string | null): string {
  if (!pathname) return 'en';
  if (pathname.startsWith('/es')) return 'es';
  if (pathname.startsWith('/ru')) return 'ru';
  if (pathname.startsWith('/pt')) return 'pt';
  return 'en';
}

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();
  const currentLang = langFromPath(pathname);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="nav-archive fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-12 py-3">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-2.5 group"
      >
        <img
          src="/favicon.png"
          alt="Freak Circus Hub"
          className="w-8 h-8 md:w-9 md:h-9 opacity-90 group-hover:opacity-100 transition-opacity"
        />
        <div className="flex flex-col">
          <span className="font-archive text-xs md:text-sm text-paper tracking-[0.2em] leading-none">
            FREAK CIRCUS
          </span>
          <span className="font-label text-circus-red text-[0.55rem] tracking-[0.3em]">
            THE FORBIDDEN ARCHIVE
          </span>
        </div>
      </Link>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link ${isActive(link.href) ? 'nav-link--active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <a
          href={ITCH_IO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-archive text-[0.65rem] py-2 px-4"
        >
          <span className="inline-block w-1.5 h-1.5 bg-status-confirmed rounded-full animate-pulse-slow" />
          PLAY ON ITCH.IO
        </a>
        {/* Language switcher — top-right, all pages (user directive 2026-09-28) */}
        <div className="flex items-center gap-1 rounded-full border border-dark-border bg-void-black/70 px-2 py-1 font-label text-[0.6rem] tracking-widest">
          <span aria-hidden className="px-0.5 text-circus-red">◍</span>
          {LANGS.map((l, i) => (
            <span key={l.code} className="flex items-center gap-1">
              {i > 0 && <span className="text-dark-border">·</span>}
              {l.code === currentLang ? (
                <span className="rounded-full bg-circus-red px-2 py-0.5 text-void-black font-bold" aria-current="true">
                  {l.label}
                </span>
              ) : (
                <Link href={l.href} className="px-1.5 py-0.5 text-faint-paper hover:text-paper transition-colors">
                  {l.label}
                </Link>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Mobile: language + hamburger */}
      <div className="flex md:hidden items-center gap-3">
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            aria-label="Change language"
            className="flex items-center gap-1 rounded-full border border-dark-border bg-void-black/70 px-2.5 py-1 font-label text-[0.6rem] tracking-widest text-paper"
          >
            <span aria-hidden className="text-circus-red">◍</span>
            {LANGS.find((l) => l.code === currentLang)?.label ?? 'EN'}
          </button>
          {langOpen && (
            <div className="absolute top-full right-0 mt-2 w-28 bg-archive-black border border-dark-border p-2 flex flex-col gap-1 shadow-2xl">
              {LANGS.map((l) =>
                l.code === currentLang ? (
                  <span
                    key={l.code}
                    className="rounded bg-circus-red px-2 py-1 text-void-black font-bold text-[0.6rem] font-label tracking-widest"
                    aria-current="true"
                  >
                    {l.label}
                  </span>
                ) : (
                  <Link
                    key={l.code}
                    href={l.href}
                    onClick={() => setLangOpen(false)}
                    className="rounded px-2 py-1 text-[0.6rem] font-label tracking-widest text-faint-paper hover:text-paper hover:bg-circus-red/15 transition-colors"
                  >
                    {l.label}
                  </Link>
                )
              )}
            </div>
          )}
        </div>
        <button
          className="text-muted-paper hover:text-paper transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full right-0 w-64 bg-archive-black border border-dark-border border-t-0 p-6 md:hidden flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link text-sm ${isActive(link.href) ? 'nav-link--active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="h-px bg-dark-border my-2" />
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive text-center text-[0.65rem] py-2"
          >
            PLAY ON ITCH.IO ↗
          </a>
        </div>
      )}
    </nav>
  );
}
