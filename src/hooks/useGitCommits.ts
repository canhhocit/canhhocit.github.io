import { useEffect, useState } from 'react'

export interface GitCommitInfo {
  sha: string
  shortSha: string
  message: string
  date: string
  author: string
  url: string
}

declare const __BUILD_COMMITS__: GitCommitInfo[]

const FALLBACK_COMMITS: GitCommitInfo[] =
  typeof __BUILD_COMMITS__ !== 'undefined' && Array.isArray(__BUILD_COMMITS__)
    ? __BUILD_COMMITS__
    : []

export function formatRelativeTime(isoDate: string): string {
  const timestamp = new Date(isoDate).getTime()
  if (Number.isNaN(timestamp)) return ''

  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000))
  if (diffSec < 60) return 'just now'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour}h ago`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 30) return `${diffDay}d ago`
  const diffMonth = Math.floor(diffDay / 30)
  if (diffMonth < 12) return `${diffMonth}mo ago`
  return `${Math.floor(diffMonth / 12)}y ago`
}

interface GitHubApiCommit {
  sha: string
  html_url: string
  commit: {
    message: string
    author?: {
      name?: string
      date?: string
    }
  }
}

export function useGitCommits() {
  const [commits, setCommits] = useState<GitCommitInfo[]>(FALLBACK_COMMITS)
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://api.github.com/repos/canhhocit/canhhocit.github.io/commits?per_page=5', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubApiCommit[] | null) => {
        if (!Array.isArray(data) || data.length === 0) return
        const mapped: GitCommitInfo[] = data.map((item) => ({
          sha: item.sha,
          shortSha: item.sha.slice(0, 7),
          message: item.commit.message.split('\n')[0],
          date: item.commit.author?.date || '',
          author: item.commit.author?.name || 'canhhocit',
          url: item.html_url,
        }))
        setCommits(mapped)
        setIsLive(true)
      })
      .catch(() => {
        // Keep build-time fallback commits silently on offline/rate-limit
      })

    return () => controller.abort()
  }, [])

  return {
    commits,
    latestCommit: commits[0] ?? null,
    isLive,
  }
}
