import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Coffee, Terminal, Moon, Sun, Printer } from 'lucide-react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio'
import { useTheme } from '../contexts/useTheme'
import { ScrollProgress } from './ScrollProgress'

interface HeaderProps {
  activeSection: string
  onOpenSupport?: () => void
  onOpenTerminal?: () => void
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onOpenSupport, onOpenTerminal }) => {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'header-scrolled backdrop-blur-md border-b shadow-2xs py-3'
          : 'header-base py-4'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Monogram Brand */}
        <a
          href="#"
          onClick={scrollToTop}
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-4 rounded-lg"
          aria-label="Pham Huu Canh - Return to top"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs tracking-tight transition-transform duration-200 group-hover:scale-105 group-hover:bg-blue-600 shadow-xs">
            {PERSONAL_INFO.initials}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-slate-900 leading-tight">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">
              {PERSONAL_INFO.title}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/85 backdrop-blur-sm border border-slate-200/80 rounded-full px-2.5 py-1 shadow-2xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-neutral-900 font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 bg-neutral-100/90 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="theme-toggle"
            title="Print or save resume as PDF"
            aria-label="Print or save resume as PDF"
          >
            <Printer size={14} />
          </button>
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-700 hover:text-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white/90 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
              title="Open interactive console (Ctrl+K)"
            >
              <Terminal size={13} className="text-emerald-600" />
              <span>Console</span>
            </button>
          )}

          {onOpenSupport && (
            <button
              type="button"
              onClick={onOpenSupport}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200/90 px-2.5 py-1.5 rounded-lg transition-all shadow-2xs cursor-pointer group"
              title="Buy me a coffee"
            >
              <Coffee size={13} className="text-amber-600 transition-transform group-hover:rotate-12" />
              <span>Coffee</span>
            </button>
          )}

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-blue-600 px-3 py-1.5 rounded-lg border border-slate-200 bg-white/90 hover:border-slate-300 transition-all duration-200 shadow-2xs focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <span>GitHub</span>
            <ArrowUpRight size={13} className="text-slate-400" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-b border-neutral-200 bg-[#fafaf9]/98 backdrop-blur-xl px-4 pt-4 pb-6 overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
            <div className="pt-3 mt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2 px-1">
              <button
                type="button"
                onClick={() => {
                  toggleTheme()
                  setMobileMenuOpen(false)
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg theme-toggle-mobile"
              >
                {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
                <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  window.print()
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg theme-toggle-mobile"
              >
                <Printer size={14} />
                <span>Resume</span>
              </button>
              {onOpenSupport && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenSupport()
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-amber-50 text-amber-900 font-semibold text-xs border border-amber-200"
                >
                  <Coffee size={14} className="text-amber-600" />
                  <span>Buy Me a Coffee</span>
                </button>
              )}
              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenTerminal()
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-900 text-white font-mono text-xs"
                >
                  <Terminal size={14} className="text-emerald-400" />
                  <span>Console</span>
                </button>
              )}
            </div>
            <div className="pt-3 mt-2 border-t border-neutral-200/80 flex items-center justify-between px-2">
              <span className="text-xs text-neutral-500">{PERSONAL_INFO.email}</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
              >
                GitHub Profile
                <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgress />
    </header>
  )
}
