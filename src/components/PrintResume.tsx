import React from 'react'
import type { Lang } from '../contexts/languageCtx'
import { CV_PROJECTS, PROFILE_DATA } from '../data/resumeData'

export interface CvPrintOptions {
  lang: Lang
  selectedIds: string[]
  showAvatar: boolean
  showDob: boolean
  showPhone: boolean
}

interface PrintResumeProps {
  options: CvPrintOptions
  preview?: boolean
}

export const PrintResume: React.FC<PrintResumeProps> = ({ options, preview = false }) => {
  const { lang, selectedIds, showAvatar, showDob, showPhone } = options
  const isVi = lang === 'vi'
  const projects = CV_PROJECTS.filter((p) => selectedIds.includes(p.id))

  // Dynamically tighten spacing when 4+ projects are chosen so everything stays on 1 A4 page
  const isCompact = projects.length >= 4
  const isSuperCompact = projects.length >= 5

  return (
    <article
      className={`${preview ? 'cv-preview-sheet' : 'print-resume'} ${
        isSuperCompact ? 'cv-super-compact' : isCompact ? 'cv-compact' : ''
      }`}
      aria-label="Printable CV"
    >
      {/* HEADER (Exact PDF form: photo left, details right) */}
      <div className="cv-header">
        {showAvatar && (
          <div className="cv-avatar-wrap">
            <img src={PROFILE_DATA.avatar} alt={PROFILE_DATA.fullName[lang]} className="cv-avatar" />
          </div>
        )}
        <div className="cv-identity">
          <h1 className="cv-name">{PROFILE_DATA.fullName[lang]}</h1>
          <p className="cv-role">{PROFILE_DATA.title[lang]}</p>

          <div className="cv-info-grid">
            {showDob && (
              <p>
                <strong>{isVi ? 'Ngày sinh:' : 'Date of birth:'}</strong> {PROFILE_DATA.dob}
              </p>
            )}
            {showPhone && (
              <p>
                <strong>{isVi ? 'Số điện thoại:' : 'Phone:'}</strong> {PROFILE_DATA.phone}
              </p>
            )}
            <p>
              <strong>Email:</strong> {PROFILE_DATA.email}
            </p>
            <p>
              <strong>{isVi ? 'Địa chỉ:' : 'Address:'}</strong> {PROFILE_DATA.address[lang]}
            </p>
            <p>
              <strong>GitHub:</strong>{' '}
              <a href={PROFILE_DATA.github} target="_blank" rel="noreferrer">
                {PROFILE_DATA.github}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* OBJECTIVE / SUMMARY */}
      <section className="cv-section">
        <h2 className="cv-section-title">{isVi ? 'MỤC TIÊU' : 'OBJECTIVE'}</h2>
        <p className="cv-summary">{PROFILE_DATA.summary[lang]}</p>
      </section>

      {/* EDUCATION */}
      <section className="cv-section">
        <h2 className="cv-section-title">{isVi ? 'HỌC VẤN' : 'EDUCATION'}</h2>
        <div className="cv-row">
          <div className="cv-row-left">{PROFILE_DATA.education.period}</div>
          <div className="cv-row-right">
            <p className="cv-strong">{PROFILE_DATA.education.school[lang]}</p>
            <p>
              {isVi ? 'Ngành:' : 'Major:'} {PROFILE_DATA.education.major[lang]} &nbsp;|&nbsp;{' '}
              {PROFILE_DATA.education.degree[lang]} &nbsp;|&nbsp; GPA: {PROFILE_DATA.education.gpa}
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="cv-section">
        <h2 className="cv-section-title">{isVi ? 'KỸ NĂNG' : 'SKILLS'}</h2>
        <div className="cv-skills-list">
          {PROFILE_DATA.skills[lang].map((skill) => (
            <div className="cv-row cv-skill-row" key={skill.label}>
              <div className="cv-row-left cv-strong">{skill.label}</div>
              <div className="cv-row-right">{skill.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE / PROJECTS */}
      <section className="cv-section">
        <h2 className="cv-section-title">
          {isVi ? 'KINH NGHIỆM / DỰ ÁN' : 'EXPERIENCE & PROJECTS'}
        </h2>
        <div className="cv-projects-list">
          {projects.map((project) => (
            <div className="cv-row cv-project-row" key={project.id}>
              <div className="cv-row-left">{project.period}</div>
              <div className="cv-row-right">
                <div className="cv-project-head">
                  <strong className="cv-project-title">{project.title[lang]}</strong>
                  <span className="cv-project-role">{project.role[lang]}</span>
                </div>
                <p className="cv-project-tech">
                  <strong>{isVi ? 'Công nghệ:' : 'Tech Stack:'}</strong> {project.techStack}
                </p>
                <ul className="cv-bullets">
                  {(isSuperCompact
                    ? project.bullets[lang].slice(0, 2)
                    : isCompact
                      ? project.bullets[lang].slice(0, 3)
                      : project.bullets[lang]
                  ).map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
                {project.githubUrl && (
                  <p className="cv-project-link">
                    <strong>GitHub:</strong> {project.githubUrl}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
