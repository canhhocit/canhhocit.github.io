import React from 'react'
import { motion } from 'framer-motion'
import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { EXPERIENCE_DATA } from '../data/portfolio'

const EXPERIENCE_STACK = ['Spring Boot 3', 'Spring Security 6', 'React', 'TypeScript', 'Tailwind CSS', 'WCAG 2.2 AA']

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-24 border-t border-slate-200/70 bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 / CAREER"
          title="Experience"
          description="Professional positions and engineering internship experience."
        />

        <div className="space-y-6">
          {EXPERIENCE_DATA.map((exp, index) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all duration-200 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Role, Company, Timeline */}
                <div className="lg:col-span-5 lg:border-r lg:border-slate-100 lg:pr-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-mono font-semibold border border-blue-200/70 mb-4">
                    <Calendar size={12} />
                    <span>{exp.period}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-2 mt-2 text-sm font-semibold text-blue-600">
                    <Building2 size={15} />
                    <span>{exp.company}</span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={13} className="text-slate-400 shrink-0" />
                    <span>Hai Phong &bull; Enterprise GovTech Environment</span>
                  </div>
                </div>

                {/* Right Column: Engineering Scope & Stack */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 block mb-2.5">
                      Engineering Scope &amp; Contributions
                    </span>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                      <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50/80 border border-slate-200/60 rounded-xl p-3">
                        <CheckCircle2 size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>Modular Spring Boot 3 APIs &amp; citizen session lifecycle</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50/80 border border-slate-200/60 rounded-xl p-3">
                        <CheckCircle2 size={14} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>Gateway AP monitoring &amp; mobile-first captive UI</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                    {EXPERIENCE_STACK.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md font-mono bg-slate-50 border border-slate-200/80 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
