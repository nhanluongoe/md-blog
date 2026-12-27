import Link from 'next/link';
import { formatDate, getBlogPosts } from 'app/blog/utils';

export function BlogPosts() {
  let allBlogs = getBlogPosts();

  return (
    <div>
      {allBlogs
        .sort((a, b) => {
          if (
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1;
          }
          return 1;
        })
        .map((post) => (
          <Link
            key={post.slug}
            className="group grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-3 py-2 mb-1"
            href={`/blog/${post.slug}`}
          >
            <p className="text-neutral-600 dark:text-neutral-400 tabular-nums text-sm leading-6">
              {formatDate(post.metadata.publishedAt, false)}
            </p>
            <p className="text-neutral-900 dark:text-neutral-100 tracking-tight group-hover:underline underline-offset-4">
              {post.metadata.title}
            </p>
          </Link>
        ))}
    </div>
  );
}
