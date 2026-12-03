import Link from 'next/link'

export interface GlanceItem {
  value: string
  label: string
  href?: string
}

/** A row of honest, data-backed numbers. Each tile links to the proof. */
export function AtAGlance({ items }: { items: GlanceItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--border-color)] sm:grid-cols-4">
      {items.map((item) => {
        const body = (
          <>
            <span className="block font-mono text-2xl font-semibold tabular-nums tracking-tight text-[var(--text-primary)]">
              {item.value}
            </span>
            <span className="mt-1 block text-xs leading-5 text-[var(--text-muted)]">{item.label}</span>
          </>
        )
        return (
          <li key={item.label} className="bg-[var(--card-bg)]">
            {item.href ? (
              <Link href={item.href} className="block h-full p-4 transition-colors hover:bg-[var(--bg-secondary)]">
                {body}
              </Link>
            ) : (
              <div className="h-full p-4">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
