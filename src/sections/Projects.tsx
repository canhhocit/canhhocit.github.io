import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Layers, CheckCircle2, ChevronDown, ChevronUp, Sparkles, Lock, ArrowRight } from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { SectionHeading } from '../components/SectionHeading'
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolio'
import { ProjectDetailModal } from '../components/ProjectDetailModal'

const ArchitectureFlow: React.FC<{ architecture: string }> = ({ architecture }) => {
  const nodes = architecture.split('→').map((node) => node.trim()).filter(Boolean)

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {nodes.map((node, i) => (
        <React.Fragment key={i}>
          <span className="px-2 py-1 rounded-md bg-slate-900 text-slate-100 font-mono text-[11px] leading-tight border border-slate-800">
            {node}
          </span>
          {i < nodes.length - 1 && (
            <ArrowRight size={12} className="text-blue-500 shrink-0" />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

export const Projects: React.FC = () => {
  const [expandedArchitecture, setExpandedArchitecture] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const toggleArchitecture = (id: string) => {
    setExpandedArchitecture((prev) => (prev === id ? null : id))
  }

  const flagshipProject = PROJECTS_DATA[0]
  const secondaryProjects = PROJECTS_DATA.slice(1)

  const renderActionButtons = (project: ProjectItem) => (
    <div className="flex items-center gap-2 shrink-0">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-2xs"
        >
          <GithubIcon size={14} />
          <span>Source Code</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 border border-slate-200/80 text-slate-500">
          <Lock size={12} />
          <span>Enterprise Private</span>
        </span>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-2xs"
        >
          <span>Live Demo</span>
          <ExternalLink size={13} />
        </a>
      )}
    </div>
  )

  return (
    <section id="projects" className="py-20 md:py-24 border-t border-slate-200/70 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 / PORTFOLIO"
          title="Featured Projects"
          description="Distributed systems, enterprise microservices, and modern web applications engineered with production standards."
        />

        {/* Bento Showcase: 1 Flagship Full-Width + 2 Balanced Columns */}
        <div className="space-y-6">
          {flagshipProject && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="flagship-card p-6 sm:p-8 rounded-2xl border border-blue-200/90 bg-gradient-to-br from-blue-50/40 via-[#fafafa] to-white shadow-xs hover:border-blue-300 hover:shadow-sm transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedProject(flagshipProject)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') setSelectedProject(flagshipProject)
              }}
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100/80 text-blue-800 border border-blue-200/70">
                    {flagshipProject.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200/70">
                    <Sparkles size={11} className="text-amber-600" />
                    Flagship Architecture
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      setSelectedProject(flagshipProject)
                    }}
                    className="case-study-button"
                  >
                    Case Study
                  </button>
                  {renderActionButtons(flagshipProject)}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left: Summary & Highlights */}
                <div className="lg:col-span-7">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    {flagshipProject.title}
                  </h3>
                  <p className="text-sm font-medium text-blue-700 mt-1 mb-4">
                    {flagshipProject.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                    {flagshipProject.description}
                  </p>

                  <div className="space-y-2.5">
                    {flagshipProject.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 size={15} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Visual System Topology & Tech Stack */}
                <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-white border border-slate-200/90 p-5 shadow-2xs">
                  {flagshipProject.architecture && (
                    <div className="mb-5">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-3">
                        <Layers size={14} className="text-blue-600" />
                        <span>System Topology</span>
                      </div>
                      <ArchitectureFlow architecture={flagshipProject.architecture} />
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-100">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 block mb-2.5">
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {flagshipProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-md font-mono bg-slate-50 border border-slate-200/80 text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Secondary Balanced 2-Column Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {secondaryProjects.map((project: ProjectItem, index: number) => {
              const isArchExpanded = expandedArchitecture === project.id

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="p-6 sm:p-7 rounded-2xl border border-slate-200/90 bg-[#fafafa] hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200 flex flex-col justify-between h-full"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') setSelectedProject(project)
                  }}
                >
                  <div>
                    {/* Category & Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            setSelectedProject(project)
                          }}
                          className="case-study-button"
                        >
                          Details
                        </button>
                        {renderActionButtons(project)}
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1 mb-3.5">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Technical Highlights */}
                    <div className="space-y-2 mb-5">
                      {project.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                          <CheckCircle2 size={14} className="text-blue-600 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom: Optional Architecture + Tech Tags */}
                  <div>
                    {project.architecture && (
                      <div className="mb-4 rounded-xl border border-slate-200/90 bg-white overflow-hidden text-xs">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            toggleArchitecture(project.id)
                          }}
                          className="w-full px-3.5 py-2 flex items-center justify-between text-slate-800 font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2 text-blue-700">
                            <Layers size={13} />
                            <span>View Architecture Topology</span>
                          </div>
                          {isArchExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>

                        <AnimatePresence>
                          {isArchExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="px-3.5 py-3 border-t border-slate-100 bg-slate-950"
                            >
                              <ArchitectureFlow architecture={project.architecture} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/70">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-1 rounded-md font-mono bg-white border border-slate-200/80 text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
