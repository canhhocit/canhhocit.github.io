import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { execSync } from 'node:child_process'

function getRecentCommits() {
  try {
    const raw = execSync('git log -n 5 --format="%H|%h|%s|%cI|%an"', {
      encoding: 'utf8',
    }).trim()

    if (!raw) return []

    return raw.split('\n').map((line) => {
      const [sha, shortSha, message, date, author] = line.split('|')
      return {
        sha,
        shortSha,
        message,
        date,
        author,
        url: `https://github.com/canhhocit/canhhocit.github.io/commit/${sha}`,
      }
    })
  } catch {
    return []
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  define: {
    __BUILD_COMMITS__: JSON.stringify(getRecentCommits()),
  },
})
