import type { Metadata } from 'next'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { Mail, MapPin } from 'lucide-react'
import { getProfile } from '@/lib/profile'
import { PageHeader } from '@/components/Section'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Vishal Singh about backend and AI engineering roles or freelance work.',
  alternates: { canonical: '/contact' },
}

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaXTwitter,
  email: Mail,
}

export default function ContactPage() {
  const profile = getProfile()

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch."
        description="Have a project, an idea or a question about backend and AI systems? Send a message and I'll get back to you."
      />
      <div className="container-page grid gap-12 pt-10">
        <ContactForm email={profile.email} />

        <aside className="grid gap-8 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2">
          <div>
            <h2 className="label mb-4">Elsewhere</h2>
            <ul className="space-y-3">
              {profile.socialLinks.map((link) => {
                const Icon = ICONS[link.platform]
                const external = !link.url.startsWith('mailto:')
                return (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex items-center gap-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {Icon && <Icon size={16} />}
                      {link.platform === 'email' ? profile.email : link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
          <div>
            <h2 className="label mb-4">Based in</h2>
            <p className="inline-flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <MapPin size={16} /> {profile.location}
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
