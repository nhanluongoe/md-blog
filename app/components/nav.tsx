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
        className="hidden sm:inline font-semibold tracking-tight text-lg"
      >
        {site.author}
      </Link>
      <nav
        aria-label="Main"
        className="flex w-full justify-between sm:w-auto items-center gap-4 sm:gap-8 text-sm font-medium"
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
