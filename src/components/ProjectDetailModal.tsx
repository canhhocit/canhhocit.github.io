import React, { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Lock, X } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import type { ProjectItem } from '../data/portfolio'

interface ProjectDetailModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 modal-backdrop"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="modal-surface relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
          >
            <div className="modal-header sticky top-0 z-10 flex items-start justify-between gap-4 px-5 py-4 sm:px-7">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-blue-600 mb-1">
                  Case Study / {project.category}
                </p>
                <h2 id="project-detail-title" className="text-xl sm:text-2xl font-bold tracking-tight">
                  {project.title}
                </h2>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} className="modal-close" aria-label="Close project details">
                <X size={18} />
              </button>
            </div>

            <div className="px-5 py-6 sm:px-7">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-7">
                {project.metrics.map((metric) => (
                  <div key={metric} className="metric-card">
                    <span>{metric}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
                <section className="detail-panel">
                  <h3>Problem</h3>
                  <p>{project.problem}</p>
                </section>
                <section className="detail-panel">
                  <h3>Solution</h3>
                  <p>{project.solution}</p>
                </section>
              </div>

              <section className="mb-7">
                <h3 className="detail-section-title">System Architecture</h3>
                <div className="architecture-grid">
                  {project.architectureNodes.map((node, index) => (
                    <React.Fragment key={node}>
                      <div className="architecture-node">{node}</div>
                      {index < project.architectureNodes.length - 1 && (
                        <ArrowRight className="architecture-arrow" size={16} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </section>

              <section className="mb-7">
                <h3 className="detail-section-title">Engineering Takeaways</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.learnings.map((learning) => (
                    <div key={learning} className="learning-item">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{learning}</span>
                    </div>
                  ))}
                </div>
              </section>

              <div className="modal-actions">
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="primary-detail-action">
                    <GithubIcon size={15} />
                    <span>Source Code</span>
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="private-detail-action">
                    <Lock size={14} />
                    <span>Enterprise Private</span>
                  </span>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="secondary-detail-action">
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
