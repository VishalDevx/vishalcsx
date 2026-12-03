import { readDataFile } from '@/lib/data'

export interface SocialLink {
  platform: string
  label: string
  url: string
}

export interface SiteProfile {
  name: string
  location: string
  email: string
  resumeUrl: string
  bio: string
  heroDescription: string
  available: boolean
  availabilityText: string
  roles: string[]
  coreStack: string[]
  socialLinks: SocialLink[]
  /** Big one-line statement on the home page. */
  headline?: string
  /** Phrases inside `headline` shown in the accent colour. */
  headlineHighlights?: string[]
  tagline?: string
  /** Short story bullets; supports [text](href) links. */
  story?: string[]
  /** IANA timezone for the live clock, e.g. "Asia/Kolkata". */
  timezone?: string
}

/** Avatar comes straight from GitHub, so it always matches the GitHub profile. */
export const GITHUB_USERNAME = 'VishalDevx'
export const AVATAR_URL = `https://avatars.githubusercontent.com/${GITHUB_USERNAME}`

export function getProfile(): SiteProfile {
  return readDataFile<SiteProfile>('profile.json')
}
