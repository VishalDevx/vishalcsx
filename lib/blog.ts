import fs from 'fs'
import path from 'path'
import type { BlogPost } from '@/types'
import { calculateReadingTime } from '@/lib/utils'

const DATA_DIR = path.join(process.cwd(), 'data')
const BLOGS_FILE = path.join(DATA_DIR, 'blogs.json')

export function getBlogPosts(): BlogPost[] {
  const raw = fs.readFileSync(BLOGS_FILE, 'utf-8')
  const data = JSON.parse(raw)
  return (data.blogs || data || [])
    .filter((p: BlogPost) => p.published !== false)
    .sort(
      (a: BlogPost, b: BlogPost) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const posts = getBlogPosts()
  return posts.find((p) => p.slug === slug) || null
}

export function getBlogCategories(): string[] {
  const posts = getBlogPosts()
  return [...new Set(posts.map((p) => p.category).filter(Boolean))] as string[]
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getBlogPostBySlug(slug)
  if (!post) return []
  const posts = getBlogPosts().filter((p) => p.slug !== slug)
  return posts
    .sort((a, b) => {
      const aScore = a.tags.filter((t) => post.tags.includes(t)).length
      const bScore = b.tags.filter((t) => post.tags.includes(t)).length
      return bScore - aScore
    })
    .slice(0, limit)
}

/** Reading time from the post body with HTML tags stripped. */
export function getReadingTime(post: BlogPost): number {
  return Math.max(1, calculateReadingTime(post.content.replace(/<[^>]+>/g, ' ')))
}

export interface PostHeading {
  id: string
  text: string
  level: 2 | 3
}

/**
 * Gives every <h2>/<h3> in a post an id and a "#" anchor link, and returns the
 * headings so the page can render a table of contents.
 */
export function withHeadingAnchors(html: string): { html: string; headings: PostHeading[] } {
  const headings: PostHeading[] = []
  const used = new Set<string>()
  const out = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (match, level: string, attrs: string, inner: string) => {
    if (/\sid=/.test(attrs)) return match
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').trim()
    let id = text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-') || 'section'
    let n = 2
    const base = id
    while (used.has(id)) id = `${base}-${n++}`
    used.add(id)
    headings.push({ id, text, level: Number(level) as 2 | 3 })
    return `<h${level}${attrs} id="${id}">${inner}<a href="#${id}" class="heading-anchor" aria-label="Link to this section">#</a></h${level}>`
  })
  return { html: out, headings }
}
