import { useEffect, useState } from 'react'

export interface RepoMeta {
  stars: number
  pushedAt: string
  url: string
}

const CACHE_KEY = 'folio-gh-repo-meta-v1'

export function useGitHubRepoMeta(): Record<string, RepoMeta> {
  const [meta, setMeta] = useState<Record<string, RepoMeta>>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      return cached ? (JSON.parse(cached) as Record<string, RepoMeta>) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/canhhocit/repos?per_page=100&sort=updated', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((repos: Array<Record<string, unknown>> | null) => {
        if (!Array.isArray(repos)) return
        const next: Record<string, RepoMeta> = {}
        repos.forEach((repo) => {
          const name = typeof repo.name === 'string' ? repo.name : ''
          if (!name) return
          next[name] = {
            stars: Number(repo.stargazers_count || 0),
            pushedAt: typeof repo.pushed_at === 'string' ? repo.pushed_at : '',
            url: typeof repo.html_url === 'string' ? repo.html_url : '',
          }
        })
        setMeta(next)
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // Silent fallback on offline / rate limit
      })

    return () => controller.abort()
  }, [])

  return meta
}
