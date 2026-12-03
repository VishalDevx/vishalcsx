import Link from 'next/link'
import type { BlogPost } from '@/types'

const monthYear = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

/** Compact list: title on the left, "Jun 2026" on the right. */
export function PostList({ posts, showExcerpt = false }: { posts: BlogPost[]; showExcerpt?: boolean }) {
  return (
    <ul className="-mx-2">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex items-baseline justify-between gap-6 rounded-md px-2 py-2.5 transition-colors hover:bg-[var(--bg-secondary)]"
          >
            <span className="min-w-0">
              <span className="text-[15px] text-[var(--text-primary)]">{post.title}</span>
              {showExcerpt && (
                <span className="mt-1 line-clamp-2 block text-sm leading-6 text-[var(--text-muted)]">{post.excerpt}</span>
              )}
            </span>
            <time dateTime={post.createdAt} className="shrink-0 text-sm tabular-nums text-[var(--text-muted)]">
              {monthYear(post.createdAt)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  )
}
