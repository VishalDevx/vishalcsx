import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { readDataFile } from '@/lib/data'
import { getProfile, AVATAR_URL } from '@/lib/profile'
import { SkillGroups } from '@/components/SkillGroups'
import { SocialLinks } from '@/components/SocialLinks'
import { Section } from '@/components/Section'
import { Experience } from '@/components/Experience'
import { getExperience } from '@/lib/experience'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Vishal Singh: Senior Software Engineer building backend systems and AI products. Experience, skills and background.',
  alternates: { canonical: '/about' },
}

interface AboutData {
  introSection: { description: string; currentDirection: string }
  focusAreas: { label: string; title: string; desc: string }[]
  quickFacts: { label: string; value: string; sub: string }[]
}

export default function AboutPage() {
  const profile = getProfile()
  const about = readDataFile<AboutData>('about.json')
  const current = getExperience().find((job) => job.end === null)
  // Degree only; school boards read as filler on a professional profile.
  const education = about.quickFacts.filter((fact) => !/^class\b/i.test(fact.label))

  return (
    <>
      <header className="container-page pt-12 sm:pt-20">
        <Image
          src={AVATAR_URL}
          alt={profile.name}
          width={72}
          height={72}
          priority
          className="h-[72px] w-[72px] rounded-full border border-[var(--border-color)]"
        />
        <h1 className="display mt-6 text-4xl text-[var(--text-primary)] sm:text-5xl">
          Hi, I&apos;m <span className="hl text-[var(--accent)]">{profile.name.split(' ')[0]}</span>.
        </h1>
        <p className="mt-2 text-[15px] text-[var(--text-muted)]">
          {current ? `${current.role} at ${current.company.replace(/\s+Pvt\.?\s*Ltd\.?$/i, '')}` : profile.tagline} · {profile.location}
        </p>
        <div className="mt-6 space-y-4 text-[17px] leading-8 text-[var(--text-secondary)]">
          <p>{profile.bio}</p>
          <p>{about.introSection.description}</p>
        </div>
        <SocialLinks links={profile.socialLinks} className="-ml-2 mt-5" />
      </header>

      <Section id="experience" title="Experience">
        <Experience />
      </Section>

      <Section title="What I focus on">
        <ul className="space-y-6">
          {about.focusAreas.map((area) => (
            <li key={area.label}>
              <h3 className="text-[15px] font-medium text-[var(--text-primary)]">
                {area.label} <span className="font-normal text-[var(--text-muted)]">— {area.title}</span>
              </h3>
              <p className="mt-1.5 text-[15px] leading-7 text-[var(--text-secondary)]">{area.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <SkillGroups />
      </Section>

      {education.length > 0 && (
        <Section title="Education">
          <ul className="space-y-3">
            {education.map((fact) => (
              <li key={fact.label} className="text-[15px]">
                <span className="font-medium text-[var(--text-primary)]">{fact.value}</span>
                <span className="text-[var(--text-muted)]"> — {fact.sub}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Résumé">
        <p className="text-[15px] leading-7 text-[var(--text-secondary)]">
          The one-page version of all this is{' '}
          <a href={profile.resumeUrl} download className="dotted">my résumé (PDF)</a>. For anything else,{' '}
          <Link href="/contact" className="dotted">get in touch</Link>.
        </p>
      </Section>
    </>
  )
}
