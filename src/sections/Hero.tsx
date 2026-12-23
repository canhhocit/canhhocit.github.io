import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Mail, FolderGit2, Printer } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { PERSONAL_INFO } from '../data/portfolio'

interface HeroProps {
  onOpenSupport?: () => void
}

export const Hero: React.FC<HeroProps> = () => {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const navOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - navOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-dot-grid"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-blue-50/70 via-white/40 to-transparent"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Single Clean Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200/90 bg-white/95 text-slate-700 text-xs font-medium shadow-2xs mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
              </span>
              <span className="font-semibold text-slate-900">{PERSONAL_INFO.currentRole}</span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-slate-600">{PERSONAL_INFO.company}</span>
            </motion.div>

            {/* Small Intro */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="text-xs font-mono font-semibold tracking-widest text-blue-600 uppercase mb-2.5"
            >
              {PERSONAL_INFO.heroSubtitle}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-3"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Professional Title */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="text-xl sm:text-2xl font-semibold text-slate-600 tracking-tight mb-5"
            >
              {PERSONAL_INFO.title}
            </motion.h2>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mb-3"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mb-8"
            >
              {PERSONAL_INFO.heroSupporting}
            </motion.p>

            {/* Clean CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="flex flex-wrap items-center gap-3 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="hero-primary-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-blue-600 text-sm font-semibold transition-all duration-200 shadow-xs hover:shadow-md focus-visible:outline-2 focus-visible:outline-slate-900 focus-visible:outline-offset-2 cursor-pointer"
              >
                <FolderGit2 size={16} />
                <span>Featured Projects</span>
                <ArrowDown size={14} className="opacity-70" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200/90 text-slate-800 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/40 text-sm font-semibold transition-all duration-200 shadow-2xs focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 cursor-pointer"
              >
                <Mail size={16} />
                <span>Get In Touch</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200/90 text-slate-800 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/40 text-sm font-semibold transition-all duration-200 shadow-2xs focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 cursor-pointer"
              >
                <Printer size={16} />
                <span>Resume</span>
              </button>

              {/* Direct Social Links */}
              <div className="flex items-center gap-1.5 sm:ml-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors shadow-2xs focus-visible:outline-2 focus-visible:outline-blue-600"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-2xs focus-visible:outline-2 focus-visible:outline-blue-600"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Architectural Profile Bento Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group w-full max-w-[320px]">
              {/* Soft ambient glow */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/12 via-slate-200/40 to-transparent blur-xl group-hover:from-blue-500/18 transition-all duration-500" />

              {/* Main Card Frame */}
              <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-sm p-3 transition-all duration-300 group-hover:shadow-md group-hover:border-slate-300">
                {/* Clean Portrait Image (no cluttered overlays on face) */}
                <div className="relative aspect-[4/4.3] w-full rounded-xl overflow-hidden bg-slate-900">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-top filter contrast-[1.03] transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Subtle precision vision-system corner brackets */}
                  <span className="pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-white/60 rounded-tl-xs" />
                  <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-white/60 rounded-bl-xs" />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-white/60 rounded-br-xs" />

                  {/* Subtle top-right live status pill */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-white flex items-center gap-1.5 shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-mono font-medium tracking-wider uppercase">
                      2027 Grad
                    </span>
                  </div>
                </div>

                {/* Clean Engineering Spec Strip Below Photo */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                  <div className="px-1.5 py-1 rounded-lg bg-slate-50/80">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Core
                    </span>
                    <span className="block text-xs font-semibold text-slate-800 mt-0.5 truncate">
                      Java / React
                    </span>
                  </div>
                  <div className="px-1.5 py-1 rounded-lg bg-slate-50/80">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Focus
                    </span>
                    <span className="block text-xs font-semibold text-slate-800 mt-0.5 truncate">
                      Microservices
                    </span>
                  </div>
                  <div className="px-1.5 py-1 rounded-lg bg-slate-50/80">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Base
                    </span>
                    <span className="block text-xs font-semibold text-slate-800 mt-0.5 truncate">
                      Hai Phong
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
