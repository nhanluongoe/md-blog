'use client';

import Giscus from '@giscus/react';
import { useTheme } from 'next-themes';

export function Comments() {
  const { resolvedTheme } = useTheme();

  return (
    <section className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">Comments</h2>
      <Giscus
        repo="nhanluongoe/md-blog"
        repoId="R_kgDOPrPXQQ"
        category="Announcements"
        categoryId="DIC_kwDOPrPXQc4DOe05"
        mapping="pathname"
        strict="1"
        reactionsEnabled="1"
        theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
        lang="en"
        loading="lazy"
      />
    </section>
  );
}
