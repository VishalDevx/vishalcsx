import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { splitTitle } from '@/lib/projects'
import type { Project } from '@/types'

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { name, tagline } = splitTitle(project.title)
  const href = `/projects/${project.slug}`

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] transition-colors hover:border-[var(--border-hover)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${name} screenshot`}
            fill
            sizes="(min-width: 768px) 640px, 100vw"
            className="object-cover object-top"
            priority={priority}
          />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-sm text-[var(--text-muted)]">{name}</div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-baseline justify-between gap-3">
          <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
            {/* Stretched link: the whole card opens the case study. */}
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {name}
            </Link>
          </h3>
          {project.category && <span className="shrink-0 text-xs text-[var(--text-muted)]">{project.category}</span>}
        </div>
        {tagline && <p className="mb-3 text-sm text-[var(--text-secondary)]">{tagline}</p>}
        <p className="mb-4 line-clamp-3 text-sm leading-6 text-[var(--text-muted)]">{project.description}</p>

        {project.techStack.length > 0 && (
          <ul className="mb-5 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <li key={tech} className="tag">{tech}</li>
            ))}
          </ul>
        )}

        <div className="relative z-10 mt-auto flex items-center gap-4 text-sm">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)]">
              Live site <ArrowUpRight size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              <FaGithub size={14} /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
