import Link from 'next/link';
import { BlogPosts } from '@/components/posts';

export default function Page() {
  return (
    <>
      <section>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
          Hey, I’m Nhan<span className="text-accent">.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
          I’m a senior software engineer interested in web development and open
          source. I write about what I learn along the way.
        </p>
      </section>
      <section className="mt-10 sm:mt-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">
            Latest posts
          </h2>
          <Link
            href="/blog"
            className="text-accent text-sm font-medium py-2 hover:underline underline-offset-4"
          >
            All posts →
          </Link>
        </div>
        <BlogPosts limit={5} />
      </section>
    </>
  );
}
