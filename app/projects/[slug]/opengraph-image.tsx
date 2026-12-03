import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { getProjectBySlug, getProjects, splitTitle } from '@/lib/projects'

export const alt = 'Project case study by Vishal Singh'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  const { name, tagline } = splitTitle(project?.title ?? 'Project')
  return ogCard({
    eyebrow: 'Case study',
    title: tagline ? `${name}: ${tagline}` : name,
    subtitle: project?.description,
  })
}
