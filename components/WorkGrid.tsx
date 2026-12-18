'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export interface WorkItem {
  slug: string
  name: string
  tagline?: string
  imageUrl?: string
  metrics: { val: string; label: string }[]
  stack: string[]
}

/** "Next.js 15" → "Next.js", "NextAuth.js v4" → "NextAuth.js", "Ink (React for CLI)" → "Ink". */
export function baseTech(name: string): string {
  return name
    .replace(/\s*\(.*?\)\s*/g, '')
    .replace(/\s+v?\d+(\.\d+)*\+?$/i, '')
    .trim()
}

/**
 * Project cards with a technology filter. Picking a tech keeps matching
 * projects bright and fades the rest, so the layout never jumps.
 */
export function WorkGrid({ projects }: { projects: WorkItem[] }) {
  const [active, setActive] = useState<string | null>(null)

  // Techs used by 2+ projects first (the useful filters), then by name.
  const techs = useMemo(() => {
    const count = new Map<string, number>()
    for (const p of projects) for (const t of new Set(p.stack.map(baseTech))) count.set(t, (count.get(t) ?? 0) + 1)
    return [...count.entries()]
      // Skip techs every project uses: filtering on them changes nothing.
      .filter(([, n]) => n >= 2 && n < projects.length)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([t]) => t)
      .slice(0, 8)
  }, [projects])

  const matches = (p: WorkItem) => !active || p.stack.some((t) => baseTech(t) === active)
  const shown = projects.filter(matches).length

  return (
    <div>
      <div role="group" aria-label="Filter projects by technology" className="mb-5 flex flex-wrap items-center gap-1.5">
        <Chip on={active === null} onClick={() => setActive(null)}>
          All
        </Chip>
        {techs.map((t) => (
          <Chip key={t} on={active === t} onClick={() => setActive(active === t ? null : t)}>
            {t}
          </Chip>
        ))}
        <span className="ml-auto text-xs tabular-nums text-[var(--text-muted)]" aria-live="polite">
          {active ? `${shown} of ${projects.length} use ${active}` : `${projects.length} projects`}
        </span>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((project, i) => {
          const on = matches(project)
          return (
            <li
              key={project.slug}
              className={`min-w-0 transition-[opacity,filter] duration-300 ${on ? '' : 'opacity-35 grayscale'}`}
              aria-hidden={on ? undefined : true}
            >
              <Link
                href={`/projects/${project.slug}`}
                tabIndex={on ? undefined : -1}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.25)]"
              >
                {project.imageUrl && (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                    <Image
                      src={project.imageUrl}
                      alt={`${project.name} screenshot`}
                      fill
                      sizes="(min-width: 640px) 320px, 100vw"
                      priority={i < 2}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{project.name}</h3>
                      {project.tagline && <p className="mt-0.5 text-sm text-[var(--text-muted)]">{project.tagline}</p>}
                    </div>
                    <ArrowUpRight
                      size={16}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-[var(--text-muted)] transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]"
                    />
                  </div>

                  {project.metrics.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {project.metrics.slice(0, 2).map((m) => (
                        <p key={m.label} className="min-w-0">
                          <span className="block font-mono text-lg font-semibold tabular-nums tracking-tight text-[var(--text-primary)]">
                            {m.val}
                          </span>
                          <span className="block truncate text-xs text-[var(--text-muted)]">{m.label}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {project.stack.length > 0 && (
                    <p className="mt-auto pt-4 font-mono text-[11px] leading-5 text-[var(--text-muted)]">
                      {/* With a filter on, the matching tech moves to the front so it's always visible. */}
                      {[...project.stack]
                        .sort((a, b) => Number(baseTech(b) === active) - Number(baseTech(a) === active))
                        .slice(0, 4)
                        .map((t, j) => (
                        <span key={t}>
                          {j > 0 && ' · '}
                          <span className={active && baseTech(t) === active ? 'text-[var(--accent-text)]' : ''}>{t}</span>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors ${
        on
          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
          : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
      }`}
    >
      {children}
    </button>
  )
}
