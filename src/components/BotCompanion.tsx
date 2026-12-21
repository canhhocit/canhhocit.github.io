import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bot, Radar } from 'lucide-react'

interface BotCompanionProps {
  activeSection: string
  onOpenTerminal?: () => void
}

const SECTION_TELEMETRY: Record<string, string> = {
  hero: 'UNIT: IDLE // READY',
  about: 'SCAN: PROFILE_BIO',
  experience: 'SCAN: CAREER_LOG',
  projects: 'SCAN: ARCHITECTURE',
  skills: 'SCAN: TECH_STACK',
  'career-focus': 'SCAN: SDLC_PIPELINE',
  contact: 'LINK: COMMS_OPEN',
}

const BOT_QUIPS = [
  'Sensors nominal. Ready to ship clean code.',
  'Lidar sweep complete: 0 bugs detected in prod.',
  'Spring Boot + React actuators calibrated.',
  'Tip: Press Ctrl+K for interactive CLI.',
  'Caffeine fuel level: optimal for deployment.',
]

export const BotCompanion: React.FC<BotCompanionProps> = ({ activeSection, onOpenTerminal }) => {
  const [isMinimized, setIsMinimized] = useState(false)
  const [quipIndex, setQuipIndex] = useState<number | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 })
  const botRef = useRef<HTMLDivElement>(null)

  // Smooth eye tracking following pointer
  useEffect(() => {
    if (isMinimized) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!botRef.current) return
      const rect = botRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const dx = e.clientX - centerX
      const dy = e.clientY - centerY
      const angle = Math.atan2(dy, dx)
      const distance = Math.min(3.5, Math.hypot(dx, dy) / 60)

      setPupilOffset({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isMinimized])

  const handleBotClick = () => {
    setIsScanning(true)
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % BOT_QUIPS.length))
    setTimeout(() => setIsScanning(false), 700)
  }

  useEffect(() => {
    if (quipIndex === null) return
    const timer = setTimeout(() => setQuipIndex(null), 4000)
    return () => clearTimeout(timer)
  }, [quipIndex])

  const telemetryText = SECTION_TELEMETRY[activeSection] || 'SYS: ONLINE'

  if (isMinimized) {
    return (
      <button
        type="button"
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-5 left-5 z-40 hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg text-xs font-mono text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-all hover:scale-105 cursor-pointer"
        title="Restore C-BOT Companion"
        aria-label="Restore robot companion"
      >
        <Bot size={15} className="text-blue-600" />
        <span>C-BOT</span>
      </button>
    )
  }

  return (
    <div
      ref={botRef}
      className="fixed bottom-5 left-5 z-40 hidden md:flex flex-col items-start gap-2 select-none"
    >
      {/* Speech / Telemetry Bubble */}
      <AnimatePresence>
        {quipIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            className="max-w-[230px] px-3 py-2 rounded-xl bg-slate-900 text-slate-100 text-[11px] font-mono leading-relaxed shadow-xl border border-slate-700/80"
          >
            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold mb-0.5">
              <Radar size={11} className="animate-spin" />
              <span>C-BOT TELEMETRY</span>
            </div>
            <p>{BOT_QUIPS[quipIndex]}</p>
            {onOpenTerminal && quipIndex === 3 && (
              <button
                type="button"
                onClick={onOpenTerminal}
                className="mt-1.5 text-[10px] text-blue-400 hover:underline cursor-pointer"
              >
                &gt; Open Console
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Robot Chassis Card */}
      <div className="relative group flex items-center gap-2.5 p-2 pr-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg hover:border-blue-300 transition-all">
        {/* Minimize button */}
        <button
          type="button"
          onClick={() => setIsMinimized(true)}
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-slate-700 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
          title="Minimize C-BOT"
          aria-label="Minimize robot companion"
        >
          <X size={11} />
        </button>

        {/* Interactive SVG Robot Head */}
        <button
          type="button"
          onClick={handleBotClick}
          className="relative w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center overflow-hidden cursor-pointer shrink-0 ring-1 ring-slate-800 group-hover:ring-blue-500/40 transition-all"
          title="Click C-BOT to run sensor ping"
          aria-label="Interactive robot companion"
        >
          {/* Radar pulse on click */}
          {isScanning && (
            <span className="absolute inset-0 rounded-xl border-2 border-emerald-400 animate-ping opacity-75" />
          )}

          <svg viewBox="0 0 44 44" className="w-9 h-9" aria-hidden="true">
            {/* Antenna */}
            <line x1="22" y1="3" x2="22" y2="9" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
            <circle
              cx="22"
              cy="3"
              r="2.2"
              className={isScanning ? 'fill-emerald-400' : 'fill-blue-400'}
            />

            {/* Head shell */}
            <rect
              x="7"
              y="9"
              width="30"
              height="24"
              rx="6"
              fill="#1e293b"
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Visor screen */}
            <rect x="10.5" y="13.5" width="23" height="11" rx="3.5" fill="#020617" />

            {/* Left & Right Eyes (tracking cursor) */}
            <circle
              cx={16.5 + pupilOffset.x}
              cy={19 + pupilOffset.y}
              r="2.3"
              fill={isScanning ? '#34d399' : '#38bdf8'}
            />
            <circle
              cx={27.5 + pupilOffset.x}
              cy={19 + pupilOffset.y}
              r="2.3"
              fill={isScanning ? '#34d399' : '#38bdf8'}
            />

            {/* Mouth / Status Bar */}
            <rect x="15" y="27.5" width="14" height="2" rx="1" fill="#334155" />
            <rect
              x="17"
              y="27.5"
              width={isScanning ? '10' : '6'}
              height="2"
              rx="1"
              fill={isScanning ? '#34d399' : '#3b82f6'}
            />
          </svg>
        </button>

        {/* Telemetry Readout */}
        <button
          type="button"
          onClick={handleBotClick}
          className="text-left cursor-pointer"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-slate-900">
              C-BOT v2.4
            </span>
          </div>
          <span className="block text-[10px] font-mono text-slate-500 mt-0.5 w-[118px] truncate">
            {telemetryText}
          </span>
        </button>
      </div>
    </div>
  )
}
