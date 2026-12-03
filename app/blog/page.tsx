import type { Metadata } from 'next'
import { getBlogPosts } from '@/lib/blog'
import { PostList } from '@/components/PostList'
import { PageHeader } from '@/components/Section'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Articles on backend engineering, system design and building AI products.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  const posts = getBlogPosts()

  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Notes from building things."
        description="Write-ups on backend architecture, reliability and AI systems: what worked, what didn't, and why."
      />
      <div className="container-page pt-10">
        {posts.length > 0 ? (
          <PostList posts={posts} showExcerpt />
        ) : (
          <p className="text-sm text-[var(--text-muted)]">No posts yet.</p>
        )}
      </div>
    </>
  )
}
