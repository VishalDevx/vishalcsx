import Link from 'next/link'

interface SectionProps {
  id?: string
  title: string
  more?: { label: string; href: string }
  children: React.ReactNode
}

/** Page section: auto-numbered heading (CSS counter), content, optional "all … →" link. */
export function Section({ id, title, more, children }: SectionProps) {
  return (
    <section id={id} className="container-page scroll-mt-8 pt-14">
      <h2 className="section-title mb-6">
        <span>{title}</span>
      </h2>
      {children}
      {more && (
        <Link href={more.href} className="mt-5 inline-block text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          {more.label} →
        </Link>
      )}
    </section>
  )
}

export function PageHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <header className="container-page pt-12 sm:pt-20">
      {eyebrow && <p className="mb-2 text-[15px] text-[var(--text-muted)]">{eyebrow}</p>}
      <h1 className="display text-4xl text-[var(--text-primary)] sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">{description}</p>}
    </header>
  )
}
