import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { getBlogPostBySlug, getBlogPosts } from '@/lib/blog'

export const alt = 'Article by Vishal Singh'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  return ogCard({
    eyebrow: post?.category ? `Writing · ${post.category}` : 'Writing',
    title: post?.title ?? 'Writing',
    subtitle: post?.excerpt,
  })
}
