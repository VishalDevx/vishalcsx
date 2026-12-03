import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getBlogPostBySlug, getBlogPosts, getRelatedPosts, getReadingTime, withHeadingAnchors } from '@/lib/blog'
import { formatDate } from '@/lib/utils'
import { PostList } from '@/components/PostList'
import { ReadingProgress } from '@/components/ReadingProgress'
import { CodeCopy } from '@/components/CodeCopy'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.createdAt,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 2)
  const { html, headings } = withHeadingAnchors(post.content)
  const toc = headings.filter((h) => h.level === 2)

  return (
    <article className="container-page pt-10 sm:pt-16">
      <ReadingProgress />
      <div>
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          <ArrowLeft size={14} /> All writing
        </Link>

        <header className="mb-10 mt-6">
          <h1 className="display text-3xl text-[var(--text-primary)] sm:text-[2.5rem]">{post.title}</h1>
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            <span className="mx-2">·</span>
            {getReadingTime(post)} min read
            {post.category && (
              <>
                <span className="mx-2">·</span>
                {post.category}
              </>
            )}
          </p>
        </header>

        {/* Post bodies are HTML authored in data/blogs.json (trusted, owner-written content). */}
        {toc.length >= 3 && (
          <details className="toc mb-10 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3">
            <summary className="cursor-pointer select-none text-sm font-medium text-[var(--text-primary)]">On this page</summary>
            <ol className="mt-3 space-y-1.5 border-l border-[var(--border-color)] pl-4 text-sm">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-[var(--text-secondary)] hover:text-[var(--accent-text)]">{h.text}</a>
                </li>
              ))}
            </ol>
          </details>
        )}

        <div id="post-body" className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        <CodeCopy containerId="post-body" />

        {post.tags?.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}
          </ul>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="label mb-4">Keep reading</h2>
            <PostList posts={related} showExcerpt={false} />
          </section>
        )}
      </div>
    </article>
  )
}
