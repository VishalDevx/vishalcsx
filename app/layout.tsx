import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CommandMenu, type CommandLink } from '@/components/CommandMenu'
import { getProjects, splitTitle } from '@/lib/projects'
import { getBlogPosts } from '@/lib/blog'
import { getExperience } from '@/lib/experience'
import { getProfile, AVATAR_URL } from '@/lib/profile'
import { siteConfig } from '@/config/site'
import { Providers } from './providers'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'], display: 'swap' })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap' })
// Accent serif for highlighted words and section numbers.
const serif = Instrument_Serif({ variable: '--font-serif', subsets: ['latin'], weight: '400', style: ['normal', 'italic'], display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'Vishal Singh — Senior Software Engineer',
    template: '%s — Vishal Singh',
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Vishal Singh — Senior Software Engineer',
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: 'Vishal Singh',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vishal Singh — Senior Software Engineer',
    description: siteConfig.description,
    creator: '@vishalcsx',
  },
  robots: { index: true, follow: true },
  verification: { google: 'google4aba8522528b17ba.html' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0d' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = getProfile()
  const currentJob = getExperience().find((job) => job.end === null)
  const github = profile.socialLinks.find((l) => l.platform === 'github')?.url ?? ''
  const commandLinks: CommandLink[] = [
    { group: 'Pages', label: 'Home', href: '/' },
    { group: 'Pages', label: 'Projects', href: '/projects' },
    { group: 'Pages', label: 'Writing', href: '/blog' },
    { group: 'Pages', label: 'About', href: '/about' },
    { group: 'Pages', label: 'Contact', href: '/contact' },
    ...getProjects().map((p) => ({ group: 'Projects' as const, label: splitTitle(p.title).name, href: `/projects/${p.slug}` })),
    ...getBlogPosts().map((p) => ({ group: 'Writing' as const, label: p.title, href: `/blog/${p.slug}` })),
  ]

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteConfig.url,
    image: AVATAR_URL,
    jobTitle: currentJob?.role ?? 'Backend & AI Engineer',
    ...(currentJob && { worksFor: { '@type': 'Organization', name: currentJob.company } }),
    homeLocation: { '@type': 'Place', name: profile.location },
    sameAs: profile.socialLinks.filter((l) => l.url.startsWith('http')).map((l) => l.url),
  }

  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`}>
      <head>
        <link rel="alternate" type="application/rss+xml" title="RSS Feed" href="/rss.xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--bg-primary)] focus:px-3 focus:py-2 focus:text-sm"
          >
            Skip to content
          </a>
          <div className="lg:flex">
            <Navbar />
            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer name={profile.name} resumeUrl={profile.resumeUrl} />
            </div>
          </div>
          <CommandMenu links={commandLinks} email={profile.email} resumeUrl={profile.resumeUrl} githubUrl={github} />
        </Providers>
      </body>
    </html>
  )
}
