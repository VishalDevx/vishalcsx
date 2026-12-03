import { readDataFile } from '@/lib/data'
import type { Project } from '@/types'

type RawProject = Partial<Project> & {
  // Field names written by the admin "New project" form.
  stack?: string[]
  image?: string
  points?: string[]
}

const asList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v.trim() !== '') : []

// Accepts both the full case-study shape and the shorter admin-form shape,
// so a project added either way renders correctly.
function normalize(raw: RawProject): Project {
  const now = new Date().toISOString()
  return {
    ...raw,
    slug: raw.slug ?? '',
    title: raw.title ?? 'Untitled project',
    description: raw.description ?? '',
    category: raw.category ?? '',
    techStack: asList(raw.techStack).length ? asList(raw.techStack) : asList(raw.stack),
    highlights: asList(raw.highlights).length ? asList(raw.highlights) : asList(raw.points),
    imageUrl: raw.imageUrl || raw.image || undefined,
    liveUrl: raw.liveUrl || undefined,
    githubUrl: raw.githubUrl || undefined,
    featured: raw.featured !== false,
    published: raw.published !== false,
    createdAt: raw.createdAt ?? now,
    updatedAt: raw.updatedAt ?? raw.createdAt ?? now,
  }
}

export function getProjects(): Project[] {
  const data = readDataFile<RawProject[] | { projects: RawProject[] }>('projects.json')
  const list = Array.isArray(data) ? data : data.projects ?? []
  return list.map(normalize).filter((p) => p.slug && p.published)
}

export function getProjectBySlug(slug: string): Project | null {
  return getProjects().find((p) => p.slug === slug) ?? null
}

/** Splits "Astra — Terminal AI Coding Agent" into a name and a tagline. */
export function splitTitle(title: string): { name: string; tagline?: string } {
  const [name, ...rest] = title.split(/\s+[—–-]\s+/)
  return { name: name.trim(), tagline: rest.join(' — ').trim() || undefined }
}
