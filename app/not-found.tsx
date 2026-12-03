import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-page py-28">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">Page not found</h1>
      <p className="mt-3 text-[var(--text-secondary)]">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/projects" className="btn-secondary">See projects</Link>
      </div>
    </div>
  )
}
