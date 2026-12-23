import { useEffect, useState } from 'react'

interface GitHubStats {
  publicRepos: number
  followers: number
  totalStars: number
  topLanguages: string[]
  live: boolean
}

const CACHE_KEY = 'canh-github-stats-v1'

export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState<GitHubStats>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) return JSON.parse(cached) as GitHubStats
    } catch {
      // Ignore unavailable session storage.
    }
    return {
      publicRepos: 0,
      followers: 0,
      totalStars: 0,
      topLanguages: [],
      live: false,
    }
  })

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      fetch('https://api.github.com/users/canhhocit', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }).then((response) => (response.ok ? response.json() : null)),
      fetch('https://api.github.com/users/canhhocit/repos?per_page=100&sort=updated', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }).then((response) => (response.ok ? response.json() : null)),
    ])
      .then(([profile, repos]: [Record<string, unknown> | null, Array<Record<string, unknown>> | null]) => {
        if (!profile || !Array.isArray(repos)) return

        const languageCounts = new Map<string, number>()
        let totalStars = 0
        repos.forEach((repo) => {
          totalStars += Number(repo.stargazers_count || 0)
          const language = typeof repo.language === 'string' ? repo.language : ''
          if (language) languageCounts.set(language, (languageCounts.get(language) || 0) + 1)
        })
        const topLanguages = [...languageCounts.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 4)
          .map(([language]) => language)

        const next: GitHubStats = {
          publicRepos: Number(profile.public_repos || 0),
          followers: Number(profile.followers || 0),
          totalStars,
          topLanguages,
          live: true,
        }
        setStats(next)
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(next))
        } catch {
          // Ignore unavailable session storage.
        }
      })
      .catch(() => {
        // Preserve cache or zero-state fallback.
      })

    return () => controller.abort()
  }, [])

  return stats
}
