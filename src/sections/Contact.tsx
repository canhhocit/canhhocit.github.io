import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowUpRight, Copy, Check, Coffee } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { SectionHeading } from '../components/SectionHeading'
import { CONTACT_DATA } from '../data/portfolio'

interface ContactProps {
  onOpenSupport?: () => void
}

export const Contact: React.FC<ContactProps> = ({ onOpenSupport }) => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const channels = [
    {
      title: 'Email',
      value: CONTACT_DATA.email,
      href: `mailto:${CONTACT_DATA.email}`,
      icon: Mail,
      isExternal: false,
      action: 'Send an email',
    },
    {
      title: 'GitHub',
      value: 'canhhocit',
      href: CONTACT_DATA.github,
      icon: GithubIcon,
      isExternal: true,
      action: 'View profile',
    },
    {
      title: 'LinkedIn',
      value: 'Pham Huu Canh',
      href: CONTACT_DATA.linkedin,
      icon: LinkedinIcon,
      isExternal: true,
      action: 'Connect on LinkedIn',
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-24 border-t border-slate-200/70 bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 / GET IN TOUCH"
          title={CONTACT_DATA.heading}
          description={CONTACT_DATA.text}
        />

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {channels.map((ch, index) => {
            const Icon = ch.icon

            return (
              <motion.div
                key={ch.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-blue-200/80 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    {ch.title === 'Email' && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Copy email address"
                        aria-label="Copy email address"
                      >
                        {copied ? (
                          <>
                            <Check size={13} className="text-emerald-600" />
                            <span className="text-emerald-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <h3 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {ch.title}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-slate-900 truncate">
                    {ch.value}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href={ch.href}
                    target={ch.isExternal ? '_blank' : undefined}
                    rel={ch.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors group"
                  >
                    <span>{ch.action}</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Direct Email + Optional Coffee Support */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="contact-cta-card rounded-2xl bg-slate-900 text-white p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
              Have a project or opportunity in mind?
            </h3>
            <p className="text-sm text-slate-300 max-w-lg leading-relaxed">
              Feel free to reach out directly via email. I&apos;m open to software engineering opportunities, technical discussions, and collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
            {onOpenSupport && (
              <button
                type="button"
                onClick={onOpenSupport}
                className="contact-cta-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-semibold text-xs transition-colors cursor-pointer"
              >
                <Coffee size={15} className="text-amber-400" />
                <span>Buy Me a Coffee</span>
              </button>
            )}
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="contact-cta-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-blue-50 font-semibold text-sm transition-all duration-200 shadow-xs focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <Mail size={16} />
              <span>Say Hello</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
