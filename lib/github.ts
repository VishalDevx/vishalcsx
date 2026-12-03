import { GITHUB_USERNAME } from '@/lib/profile'

/**
 * Public repo count from the GitHub API, refreshed at most once a day.
 * Returns null if GitHub is unreachable so the page still builds and renders.
 */
export async function getPublicRepoCount(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { public_repos?: unknown }
    return typeof data.public_repos === 'number' ? data.public_repos : null
  } catch {
    return null
  }
}
