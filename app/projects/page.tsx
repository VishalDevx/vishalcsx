import type { Metadata } from 'next'
import { getProjects } from '@/lib/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { PageHeader } from '@/components/Section'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Products and systems built by Vishal Singh: AI agents, multi-tenant SaaS and developer tools.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  const projects = getProjects()

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've built."
        description="Each project links to a write-up covering the problem, the architecture and the trade-offs I made."
      />
      <div className="container-page pt-10">
        {projects.length > 0 ? (
          <div className="grid gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} priority={i < 2} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[var(--border-color)] p-10 text-center text-sm text-[var(--text-muted)]">
            New projects are on the way.
          </p>
        )}
      </div>
    </>
  )
}
