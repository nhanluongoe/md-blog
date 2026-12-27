import Link from 'next/link';
import { formatDate, getBlogPosts } from 'app/blog/utils';

export function BlogPosts({ limit }: { limit?: number }) {
  const posts = getBlogPosts()
    .sort(
      (a, b) =>
        Date.parse(b.metadata.publishedAt) - Date.parse(a.metadata.publishedAt),
    )
    .slice(0, limit);

  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map(({ slug, metadata }) => (
        <li key={slug}>
          <Link
            href={`/blog/${slug}`}
            className="group grid grid-cols-[1fr_auto] sm:grid-cols-[6rem_1fr_auto] items-center gap-x-4 gap-y-1 py-5 sm:py-6 hover:text-accent focus-visible:text-accent"
          >
            <time
              dateTime={metadata.publishedAt}
              className="font-mono text-sm text-muted"
            >
              {formatDate(metadata.publishedAt)}
            </time>
            <span className="col-start-1 sm:col-start-2 text-lg font-medium tracking-tight">
              {metadata.title}
            </span>
            <span
              aria-hidden="true"
              className="col-start-2 sm:col-start-3 row-start-1 row-span-2 sm:row-span-1 text-xl text-muted group-hover:text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
