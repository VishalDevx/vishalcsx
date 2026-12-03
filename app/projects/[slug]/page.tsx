import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { getProjectBySlug, getProjects, splitTitle } from '@/lib/projects'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  const { name, tagline } = splitTitle(project.title)
  return {
    title: tagline ? `${name}: ${tagline}` : name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.description, type: 'article' },
  }
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="section-title mb-4"><span>{title}</span></h2>
      <div className="text-[15px] leading-7 text-[var(--text-secondary)]">{children}</div>
    </section>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const all = getProjects()
  const index = all.findIndex((p) => p.slug === project.slug)
  const next = all.length > 1 ? all[(index + 1) % all.length] : null
  const { name, tagline } = splitTitle(project.title)
  const metrics = project.metrics ?? []
  const decisions = project.architectureDecisions ?? []

  return (
    <article className="container-page pt-10 sm:pt-16">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
        <ArrowLeft size={14} /> All projects
      </Link>

      <header className="mt-6">
        {project.category && <p className="mb-2 text-[15px] text-[var(--text-muted)]">{project.category}</p>}
        <h1 className="display text-4xl text-[var(--text-primary)] sm:text-5xl">{name}</h1>
        {tagline && <p className="mt-2 text-lg text-[var(--text-secondary)]">{tagline}</p>}
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--text-secondary)]">{project.description}</p>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit live site <ArrowUpRight size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FaGithub size={15} /> View source
              </a>
            )}
          </div>
        )}
      </header>

      {metrics.length > 0 && (
        <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] sm:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`p-5 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t sm:border-t-0' : ''} ${i >= 1 ? 'sm:border-l' : ''} border-[var(--border-color)]`}
            >
              <dt className="text-xs text-[var(--text-muted)]">{m.label}</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums tracking-tight text-[var(--text-primary)]">{m.val}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.imageUrl && (
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
          <Image src={project.imageUrl} alt={`${name} screenshot`} fill priority sizes="(min-width: 768px) 640px, 100vw" className="object-cover object-top" />
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 gap-12">
        <div className="min-w-0 space-y-10">
          {project.domain && (
            <Block title="The problem">
              <p>{project.domain}</p>
            </Block>
          )}
          {project.fullDescription && (
            <Block title="What I built">
              <p>{project.fullDescription}</p>
            </Block>
          )}
          {project.highlights && project.highlights.length > 0 && (
            <Block title="Highlights">
              <ul className="list-disc space-y-1.5 pl-5 marker:text-[var(--text-muted)]">
                {project.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </Block>
          )}
          {project.architecture && (
            <Block title="How it works">
              <p>{project.architecture}</p>
            </Block>
          )}
          {project.challenges && (
            <Block title="Hardest problem">
              <p>{project.challenges}</p>
            </Block>
          )}
          {decisions.length > 0 && (
            <Block title="Key decisions">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-[var(--text-muted)]">
                    <tr className="border-b border-[var(--border-color)]">
                      <th className="py-2 pr-4 font-medium">Decision</th>
                      <th className="py-2 pr-4 font-medium">Chose</th>
                      <th className="py-2 font-medium">Over</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decisions.map((d) => (
                      <tr key={d.decision} className="border-b border-[var(--border-subtle)] align-top">
                        <td className="py-3 pr-4 text-[var(--text-primary)]">{d.decision}</td>
                        <td className="py-3 pr-4">{d.chosen}</td>
                        <td className="py-3 text-[var(--text-muted)]">{d.rejected}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>
          )}
          {project.security && (
            <Block title="Security">
              <p>{project.security}</p>
            </Block>
          )}
          {project.lessonsLearned && (
            <Block title="What I'd do differently">
              <p>{project.lessonsLearned}</p>
            </Block>
          )}
        </div>

        <aside className="grid gap-8 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-12">
          {project.techStack.length > 0 && (
            <div>
              <h2 className="label mb-3">Stack</h2>
              <ul className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => <li key={tech} className="tag">{tech}</li>)}
              </ul>
            </div>
          )}
          {(project.liveUrl || project.githubUrl) && (
            <div>
              <h2 className="label mb-3">Links</h2>
              <ul className="space-y-2 text-[15px]">
                {project.liveUrl && (
                  <li><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="dotted">Live site</a></li>
                )}
                {project.githubUrl && (
                  <li><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="dotted">Source code</a></li>
                )}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {next && (
        <nav className="mt-12 border-t border-[var(--border-subtle)] pt-8" aria-label="Next project">
          <Link href={`/projects/${next.slug}`} className="group inline-flex flex-col">
            <span className="text-sm text-[var(--text-muted)]">Next project</span>
            <span className="mt-1 inline-flex items-center gap-2 text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
              {splitTitle(next.title).name} <ArrowRight size={16} />
            </span>
          </Link>
        </nav>
      )}
    </article>
  )
}
