'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import site from '../siteMetadata';

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="flex items-center justify-between border-b border-line py-5 sm:py-7">
      <Link
        href="/"
        aria-label={site.author}
        className="flex items-center gap-2 font-semibold tracking-tight text-lg"
      >
        <svg
          aria-hidden="true"
          width="34"
          height="34"
          viewBox="0 0 34 34"
          fill="currentColor"
          className="text-accent"
        >
          <path d="M1 27 13 6l5 9-7 12zM14 27l9-16 10 16z" />
        </svg>
        <span className="hidden sm:inline">{site.author}</span>
      </Link>
      <nav
        aria-label="Main"
        className="flex items-center gap-4 sm:gap-8 text-sm font-medium"
      >
        {['Home', 'Blog', 'Projects'].map((name) => {
          const href = name === 'Home' ? '/' : '/' + name.toLowerCase();
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className="py-3 text-muted hover:text-accent aria-current:text-accent aria-current:underline underline-offset-8 decoration-2"
            >
              {name}
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </header>
  );
}
