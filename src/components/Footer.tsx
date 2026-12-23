import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, Mail, GitCommitHorizontal, ArrowUpRight, X, GitBranch, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { PERSONAL_INFO } from '../data/portfolio'
import { useGitCommits, formatRelativeTime } from '../hooks/useGitCommits'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onReplayIntro?: () => void
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const { commits, latestCommit, isLive } = useGitCommits()
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="border-t border-slate-200/80 bg-white py-10 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Copyright, Byline & Live Commit Telemetry */}
            <div className="text-center sm:text-left space-y-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Designed &amp; built by {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  &copy; {CURRENT_YEAR} All rights reserved.
                </p>
              </div>

              {latestCommit && (
                <button
                  type="button"
                  onClick={() => setIsHistoryOpen(true)}
                  className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-50 hover:bg-blue-50/70 border border-slate-200/90 hover:border-blue-200 text-[11px] font-mono text-slate-600 hover:text-blue-700 transition-all cursor-pointer group"
                  title="View recent commit history"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  <GitCommitHorizontal size={13} className="text-slate-400 group-hover:text-blue-600" />
                  <span className="font-semibold text-slate-800 group-hover:text-blue-700">
                    main @ {latestCommit.shortSha}
                  </span>
                  {latestCommit.date && (
                    <>
                      <span className="text-slate-300">&bull;</span>
                      <span>Updated {formatRelativeTime(latestCommit.date)}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Social Links & Back to Top */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-500">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:text-blue-600 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                  aria-label="Email Pham Huu Canh"
                >
                  <Mail size={17} />
                </a>
              </div>

              <div className="h-4 w-px bg-slate-200" />

              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 py-1.5 px-2.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Replay cursor assembly intro"
                >
                  <Sparkles size={13} />
                  <span className="hidden sm:inline">Replay Intro</span>
                </button>
              )}

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 py-1.5 px-3 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 cursor-pointer"
                aria-label="Back to top"
              >
                <span>Back to top</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Commit History Modal */}
      <AnimatePresence>
        {isHistoryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', damping: 24, stiffness: 300 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-[#fafafa]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                    <GitBranch size={16} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">Recent Deployments</h3>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        {isLive ? 'LIVE SYNC' : 'BUILD SNAPSHOT'}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-500">
                      canhhocit/canhhocit.github.io &bull; main
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsHistoryOpen(false)}
                  className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close commit history"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="p-5 space-y-2.5 max-h-[65vh] overflow-y-auto">
                {commits.map((commit, idx) => (
                  <a
                    key={commit.sha}
                    href={commit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#fafafa] hover:bg-blue-50/40 border border-slate-200/80 hover:border-blue-200 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-900 text-white">
                          {commit.shortSha}
                        </span>
                        {idx === 0 && (
                          <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">
                            HEAD
                          </span>
                        )}
                        {commit.date && (
                          <span className="text-[11px] font-mono text-slate-400">
                            {formatRelativeTime(commit.date)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-blue-700 truncate">
                        {commit.message}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-slate-400 group-hover:text-blue-600 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>

              <div className="px-5 py-3 border-t border-slate-100 bg-[#fafafa] flex items-center justify-between text-xs">
                <span className="text-slate-500 font-mono">GitHub Actions CI/CD</span>
                <a
                  href="https://github.com/canhhocit/canhhocit.github.io/commits/main"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                >
                  <span>View full history</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
