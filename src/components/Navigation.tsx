'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ITCH_IO_URL } from '@/lib/site-facts';
import { localizedPath } from '@/i18n/routes';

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
  { code: 'en', label: 'English', short: 'EN', href: '/' },
  { code: 'de', label: 'Deutsch', short: 'DE', href: '/de/' },
  { code: 'es', label: 'Español', short: 'ES', href: '/es/' },
  { code: 'ja', label: '日本語', short: 'JA', href: '/ja/' },
  { code: 'ko', label: '한국어', short: 'KO', href: '/ko/' },
  { code: 'fr', label: 'Français', short: 'FR', href: '/fr/' },
  { code: 'ru', label: 'Русский', short: 'RU', href: '/ru/' },
  { code: 'pt', label: 'Português', short: 'PT', href: '/pt/' },
  { code: 'zh', label: '中文', short: 'ZH', href: '/zh/' },
  { code: 'vi', label: 'Tiếng Việt', short: 'VI', href: '/vi/' },
] as const;

function langFromPath(pathname: string | null): string {
  if (!pathname) return 'en';
  if (pathname.startsWith('/de')) return 'de';
  if (pathname.startsWith('/es')) return 'es';
  if (pathname.startsWith('/ja')) return 'ja';
  if (pathname.startsWith('/ko')) return 'ko';
  if (pathname.startsWith('/fr')) return 'fr';
  if (pathname.startsWith('/ru')) return 'ru';
  if (pathname.startsWith('/pt')) return 'pt';
  if (pathname.startsWith('/zh')) return 'zh';
  if (pathname.startsWith('/vi')) return 'vi';
  return 'en';
}

/** Language dropdown — used in header on ALL pages (desktop + mobile). */
function LangMenu({ currentLang }: { currentLang: string }) {
  const [open, setOpen] = useState(false);
  const current = LANGS.find((l) => l.code === currentLang) ?? LANGS[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Change language"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-dark-border bg-void-black/70 px-3 py-1.5 font-label text-[0.6rem] tracking-widest text-paper hover:border-circus-red/60 transition-colors"
      >
        <span aria-hidden className="text-circus-red">◍</span>
        {current.short}
        <span aria-hidden className={`text-[0.5rem] transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute top-full right-0 mt-2 w-36 bg-archive-black border border-dark-border p-1.5 flex flex-col gap-0.5 shadow-2xl z-50">
            {LANGS.map((l) =>
              l.code === currentLang ? (
                <span
                  key={l.code}
                  className="rounded px-2.5 py-1.5 text-void-black bg-circus-red font-bold text-[0.65rem] font-label tracking-widest flex items-center justify-between"
                  aria-current="true"
                >
                  {l.label}
                  <span className="text-[0.55rem] opacity-70">{l.short}</span>
                </span>
              ) : (
                <Link
                  key={l.code}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded px-2.5 py-1.5 text-[0.65rem] font-label tracking-widest text-faint-paper hover:text-paper hover:bg-circus-red/15 transition-colors flex items-center justify-between"
                >
                  {l.label}
                  <span className="text-[0.55rem] opacity-50">{l.short}</span>
                </Link>
              )
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const currentLang = langFromPath(pathname);

  // Archive（语言首页）只做精确匹配，否则 /ru 会命中所有 /ru/* 子页
  const isActive = (href: string, isHome = false) => {
    if (isHome) return pathname === href;
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="nav-archive fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-12 py-3">
      {/* Logo */}
      <Link
        href={localizedPath('/', currentLang)}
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
            href={localizedPath(link.href, currentLang)}
            className={`nav-link ${isActive(localizedPath(link.href, currentLang), link.href === '/') ? 'nav-link--active' : ''}`}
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
        {/* Language dropdown — top-right, all pages (user directive 2026-09-28) */}
        <LangMenu currentLang={currentLang} />
      </div>

      {/* Mobile: language + hamburger */}
      <div className="flex md:hidden items-center gap-3">
        <LangMenu currentLang={currentLang} />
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
              href={localizedPath(link.href, currentLang)}
              className={`nav-link text-sm ${isActive(localizedPath(link.href, currentLang), link.href === '/') ? 'nav-link--active' : ''}`}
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
