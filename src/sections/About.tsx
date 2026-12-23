import React from 'react'
import { motion } from 'framer-motion'
import { Layers, Server, Sparkles } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { ABOUT_DATA } from '../data/portfolio'
import { SpotlightCard } from '../components/SpotlightCard'
import { useGitHubStats } from '../hooks/useGitHubStats'
import { GithubIcon } from '../components/BrandIcons'

export const About: React.FC = () => {
  const icons = [Layers, Server, Sparkles]
  const githubStats = useGitHubStats()

  return (
    <section id="about" className="py-20 md:py-24 border-t border-slate-200/70 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 / OVERVIEW"
          title={ABOUT_DATA.heading}
        />

        {/* Narrative Paragraph */}
        <SpotlightCard
          className="mb-10 max-w-3xl"
        >
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {ABOUT_DATA.bio}
          </p>
        </SpotlightCard>

        {/* 3 Focus Areas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_DATA.focusAreas.map((area, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group p-6 rounded-2xl bg-[#fafafa] border border-slate-200/80 shadow-2xs hover:bg-white hover:shadow-sm hover:border-blue-200/80 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-slate-700 flex items-center justify-center mb-5 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-200 transition-colors shadow-2xs">
                    <Icon size={19} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <SpotlightCard className="github-strip mt-6">
          <div className="flex items-center gap-3">
            <div className="github-strip-icon"><GithubIcon size={18} /></div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">GitHub Activity</p>
              <p className="text-sm font-bold text-slate-900">
                {githubStats.live ? 'Live public profile' : 'Public profile snapshot'}
              </p>
            </div>
          </div>
          <div className="github-stats">
            <div><strong>{githubStats.publicRepos || '—'}</strong><span>Repositories</span></div>
            <div><strong>{githubStats.followers || '—'}</strong><span>Followers</span></div>
            <div><strong>{githubStats.totalStars || '—'}</strong><span>Stars</span></div>
            <div><strong>{githubStats.topLanguages.slice(0, 3).join(' / ') || 'Java / TypeScript'}</strong><span>Top Languages</span></div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}
