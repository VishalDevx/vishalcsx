import Link from 'next/link'

export function Footer({ name, resumeUrl }: { name: string; resumeUrl: string }) {
  return (
    <footer className="container-page pb-28 pt-16 lg:pb-12">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
        <Link href="/contact" className="hover:text-[var(--text-primary)]">Get in touch →</Link>
        <a href={resumeUrl} className="hover:text-[var(--text-primary)]">Résumé →</a>
        <Link href="/rss.xml" className="hover:text-[var(--text-primary)]">RSS</Link>
        <span className="sm:ml-auto">© {new Date().getFullYear()} {name}</span>
      </div>
    </footer>
  )
}
