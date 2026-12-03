import { readDataFile } from '@/lib/data'

interface SkillGroup {
  slug: string
  title: string
  tools: string[]
}

export function SkillGroups() {
  const groups = readDataFile<SkillGroup[]>('skills.json')

  // The same tool often appears in several groups in skills.json; show each one once.
  const seen = new Set<string>()
  const deduped = groups
    .map((group) => ({
      ...group,
      tools: group.tools.filter((tool) => {
        const key = tool.toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
      }),
    }))
    .filter((group) => group.tools.length > 0)

  return (
    <dl className="grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
      {deduped.map((group) => (
        <div key={group.slug}>
          <dt className="mb-2.5 text-sm font-medium text-[var(--text-primary)]">{group.title}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {group.tools.map((tool) => (
              <span key={tool} className="tag">{tool}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
