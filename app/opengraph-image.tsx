import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { getProfile } from '@/lib/profile'
import { getExperience } from '@/lib/experience'

export const alt = 'Vishal Singh — Senior Software Engineer'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  const profile = getProfile()
  const current = getExperience().find((job) => job.end === null)
  return ogCard({
    eyebrow: current ? current.role : 'Backend & AI Engineer',
    title: profile.headline ?? 'I build backend systems and AI products.',
    subtitle: 'APIs, queues, multi-tenant SaaS and LLM pipelines with Node.js, TypeScript, PostgreSQL, Redis and Python.',
  })
}
