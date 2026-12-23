import React from 'react'
import {
  CAREER_FOCUS_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  PROGRAMMING_LANGUAGES,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
  ABOUT_DATA,
} from '../data/portfolio'

export const PrintResume: React.FC = () => (
  <article className="print-resume" aria-label="Printable resume">
    <header>
      <h1>{PERSONAL_INFO.name}</h1>
      <p className="print-title">{PERSONAL_INFO.title}</p>
      <p>{PERSONAL_INFO.email} | {PERSONAL_INFO.github} | {PERSONAL_INFO.linkedin}</p>
    </header>

    <section>
      <h2>Summary</h2>
      <p>{ABOUT_DATA.bio}</p>
    </section>

    <section>
      <h2>Experience</h2>
      {EXPERIENCE_DATA.map((item) => (
        <div className="print-entry" key={item.role}>
          <div className="print-entry-head">
            <strong>{item.role} — {item.company}</strong>
            <span>{item.period}</span>
          </div>
          <p>{item.description}</p>
        </div>
      ))}
    </section>

    <section>
      <h2>Projects</h2>
      {PROJECTS_DATA.map((project) => (
        <div className="print-entry" key={project.id}>
          <div className="print-entry-head">
            <strong>{project.title}</strong>
            <span>{project.category}</span>
          </div>
          <p>{project.description}</p>
          <p className="print-tags">{project.tags.join(' • ')}</p>
        </div>
      ))}
    </section>

    <section>
      <h2>Skills</h2>
      <p><strong>Languages:</strong> {PROGRAMMING_LANGUAGES.map((item) => item.name).join(', ')}</p>
      {SKILL_CATEGORIES.map((category) => (
        <p key={category.name}><strong>{category.name}:</strong> {category.skills.join(', ')}</p>
      ))}
    </section>

    <section>
      <h2>Career Focus</h2>
      <p>{CAREER_FOCUS_DATA.content}</p>
    </section>
  </article>
)
