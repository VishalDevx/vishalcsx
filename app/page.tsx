import Image from 'next/image'
import Link from 'next/link'
import { FileText, Mail } from 'lucide-react'
import { getProjects, splitTitle } from '@/lib/projects'
import { getBlogPosts } from '@/lib/blog'
import { getExperience } from '@/lib/experience'
import { getPublicRepoCount } from '@/lib/github'
import { getProfile, AVATAR_URL, GITHUB_USERNAME } from '@/lib/profile'
import { SocialLinks } from '@/components/SocialLinks'
import { PostList } from '@/components/PostList'
import { Section } from '@/components/Section'
import { RichText, Highlight } from '@/components/RichText'
import { WorkGrid } from '@/components/WorkGrid'
import { AtAGlance, type GlanceItem } from '@/components/AtAGlance'
import { Experience } from '@/components/Experience'
import { LocalTime } from '@/components/LocalTime'
import { CopyEmail } from '@/components/CopyEmail'

// Rebuild daily so "years" and the GitHub repo count stay current.
export const revalidate = 86400

export default async function HomePage() {
  const profile = getProfile()
  const projects = getProjects()
  // Featured projects first, then the rest.
  const shown = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].slice(0, 5)
  const posts = getBlogPosts().slice(0, 5)
  const jobs = getExperience()
  const current = jobs.find((job) => job.end === null)
  const companyName = (c: string) => c.replace(/\s+Pvt\.?\s*Ltd\.?$/i, '')
  const headline = profile.headline ?? profile.heroDescription

  // "At a glance": every number is derived from data, never typed in by hand.
  const firstStart = jobs.map((j) => j.start).sort()[0]
  const years = firstStart ? (Date.now() - Date.parse(firstStart)) / (365.25 * 24 * 3600 * 1000) : 0
  const repos = await getPublicRepoCount()
  const glance: GlanceItem[] = [
    ...(years >= 1 ? [{ value: `${Math.floor(years)}+ yrs`, label: 'building software professionally', href: '#experience' }] : []),
    { value: String(projects.length), label: 'products shipped, with case studies', href: '/projects' },
    { value: String(getBlogPosts().length), label: 'engineering articles written', href: '/blog' },
    ...(repos !== null ? [{ value: String(repos), label: 'public repositories on GitHub', href: `https://github.com/${GITHUB_USERNAME}` }] : []),
  ]

  return (
    <>
      {/* Intro — children fade up in sequence (see .enter in globals.css). */}
      <section className="enter container-page relative isolate pt-12 sm:pt-20">
        <div aria-hidden className="hero-backdrop" />
        <div className="flex items-center gap-3" style={{ '--i': 0 } as React.CSSProperties}>
          <Image
            src={AVATAR_URL}
            alt=""
            width={44}
            height={44}
            priority
            className="h-11 w-11 rounded-full border border-[var(--border-color)]"
          />
          <div className="min-w-0 leading-snug">
            <p className="text-[15px] font-medium text-[var(--text-primary)]">{profile.name}</p>
            <p className="text-sm text-[var(--text-muted)]">{profile.tagline}</p>
          </div>
        </div>

        {current && (
          <a
            href="#experience"
            className="mt-8 inline-flex max-w-full items-center gap-2 rounded-2xl sm:rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] py-1 pl-2.5 pr-3 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            <span aria-hidden className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>
              Now: {current.role} at <span className="font-medium text-[var(--text-primary)]">{companyName(current.company)}</span>
            </span>
          </a>
        )}

        <h1
          className="mt-6 text-[2.125rem] font-semibold leading-[1.15] tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.1]"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          <Highlight text={headline} highlights={profile.headlineHighlights} />
        </h1>

        <p className="mt-6 text-[17px] leading-8 text-[var(--text-secondary)]" style={{ '--i': 3 } as React.CSSProperties}>
          {profile.bio}
        </p>

        {/* Primary actions: a hiring manager should reach the résumé in one click. */}
        <div className="mt-7 flex flex-wrap items-center gap-3" style={{ '--i': 4 } as React.CSSProperties}>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <FileText size={16} aria-hidden />
            View résumé
          </a>
          <Link href="/contact" className="btn-secondary">
            <Mail size={16} aria-hidden />
            Get in touch
          </Link>
          {profile.available && (
            <span className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <span aria-hidden className="h-2 w-2 rounded-full bg-[var(--success)]" />
              Open to senior backend roles
            </span>
          )}
        </div>

        {profile.coreStack.length > 0 && (
          <ul aria-label="Core stack" className="mt-6 flex flex-wrap gap-1.5" style={{ '--i': 4 } as React.CSSProperties}>
            {profile.coreStack.map((tech) => (
              <li key={tech} className="tag">{tech}</li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3" style={{ '--i': 5 } as React.CSSProperties}>
          {/* -ml-2 cancels the icon buttons' padding so the first glyph sits on the text edge. */}
          <SocialLinks links={profile.socialLinks} className="-ml-2" />
          <p className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>{profile.location}</span>
            <span aria-hidden>·</span>
            <LocalTime timeZone={profile.timezone} />
          </p>
        </div>

        {profile.story && profile.story.length > 0 && (
          <ul
            className="mt-10 list-disc space-y-3 pl-5 text-[15px] leading-7 text-[var(--text-primary)] marker:text-[var(--text-muted)]"
            style={{ '--i': 6 } as React.CSSProperties}
          >
            {profile.story.map((item) => (
              <li key={item} className="pl-1">
                <RichText text={item} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <Section title="At a glance">
        <AtAGlance items={glance} />
      </Section>

      <Section id="experience" title="Experience" more={{ label: 'more about me', href: '/about' }}>
        <Experience />
      </Section>

      {shown.length > 0 && (
        <Section title="Projects" more={{ label: 'all projects', href: '/projects' }}>
          <WorkGrid
            projects={shown.map((p) => {
              const { name, tagline } = splitTitle(p.title)
              return { slug: p.slug, name, tagline, imageUrl: p.imageUrl, metrics: p.metrics ?? [], stack: p.techStack }
            })}
          />
        </Section>
      )}

      {posts.length > 0 && (
        <Section title="Writing" more={{ label: 'all writing', href: '/blog' }}>
          <PostList posts={posts} />
        </Section>
      )}

      <Section title="Activity">
        <figure>
          <div className="overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
            {/* Plain <img>: the chart is a third-party SVG; dark mode inverts it and rotates the hue back to blue. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://ghchart.rshah.org/4a5dfc/${GITHUB_USERNAME}`}
              alt={`${profile.name}'s GitHub contributions over the past year`}
              className="w-full dark:hue-rotate-180 dark:invert"
            />
          </div>
          <figcaption className="mt-3 text-sm text-[var(--text-muted)]">
            My GitHub contributions over the past year.{' '}
            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="dotted">
              See my GitHub
            </a>
          </figcaption>
        </figure>
      </Section>

      <Section title="Say hi">
        <p className="text-[15px] leading-7 text-[var(--text-secondary)]">
          Want to talk about a project, backend architecture or AI systems? I read every message.{' '}
          <Link href="/contact" className="dotted">Send me a note</Link> or grab my email:
        </p>
        <CopyEmail email={profile.email} className="mt-4" />
      </Section>
    </>
  )
}
