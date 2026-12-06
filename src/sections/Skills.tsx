import React from 'react'
import { motion } from 'framer-motion'
import { Server, Layout, Database, Wrench, Compass, Blocks, Code2 } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { SKILL_CATEGORIES, PROGRAMMING_LANGUAGES } from '../data/portfolio'

export const Skills: React.FC = () => {
  const categoryIcons: Record<string, React.ElementType> = {
    Backend: Server,
    Frontend: Layout,
    'Database & Caching': Database,
    'Integrations & Cloud APIs': Blocks,
    'Tools & Workflow': Wrench,
    'Additional Interests': Compass,
  }

  const categorySubtitles: Record<string, string> = {
    Backend: 'Server-side & APIs',
    Frontend: 'UI & Web Applications',
    'Database & Caching': 'Storage & Performance',
    'Integrations & Cloud APIs': 'Third-party SDKs & Webhooks',
    'Tools & Workflow': 'Version Control & DevOps',
    'Additional Interests': 'Areas of Exploration',
  }

  return (
    <section id="skills" className="py-20 md:py-24 border-t border-slate-200/70 bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 / CAPABILITIES"
          title="Technical Skills"
          description="Programming languages, specialized stacks, and cloud services I actively work with and explore."
        />

        {/* Featured Programming Languages Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mb-6 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <Code2 size={18} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Programming Languages
                </h3>
                <p className="text-xs text-slate-500">
                  Primary engineering languages and multi-platform foundations
                </p>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                <span className="text-slate-700 font-medium">Core</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-400" />
                <span className="text-slate-500 font-medium">Familiar</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {PROGRAMMING_LANGUAGES.map((lang, idx) => {
              const isCore = lang.level === 'Core'

              return (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all duration-200 ${
                    isCore
                      ? 'bg-blue-50/40 border-blue-200/80 hover:bg-blue-50/70 hover:border-blue-300'
                      : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/70 hover:border-slate-300'
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900 mb-2">
                    {lang.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCore ? 'bg-blue-600' : 'bg-slate-400'
                      }`}
                    />
                    <span
                      className={`text-[11px] font-mono ${
                        isCore ? 'text-blue-700 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {lang.level}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Uniform Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIndex) => {
            const Icon = categoryIcons[category.name] || Wrench
            const subtitle = categorySubtitles[category.name] || 'Core practical toolkit'

            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: catIndex * 0.05 }}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-200/80 transition-all duration-200 shadow-2xs hover:shadow-sm flex flex-col justify-between h-full"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3.5 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700">
                        <Icon size={16} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {category.name}
                        </h3>
                        <span className="text-[11px] text-slate-500 block">
                          {subtitle}
                        </span>
                      </div>
                    </div>

                    <span className="text-[11px] font-mono text-slate-400">
                      {category.skills.length}
                    </span>
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-lg font-medium bg-slate-50/90 border border-slate-200/80 text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
