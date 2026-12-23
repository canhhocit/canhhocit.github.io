import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, SkipForward } from 'lucide-react'

interface BuilderIntroProps {
  isOpen: boolean
  onFinish: () => void
}

interface CursorTask {
  id: string
  name: string
  color: string
  label: string
  size: string
  boxStyle: React.CSSProperties
  startDelay: number
  cursorPath: {
    x: number[]
    y: number[]
  }
}

const TASKS: CursorTask[] = [
  {
    id: 'header',
    name: 'UI-Bot',
    color: '#2563eb',
    label: 'Header / Nav',
    size: '1024 × 56',
    boxStyle: { top: '4%', left: '8%', right: '8%', height: '8%' },
    startDelay: 0.05,
    cursorPath: { x: [80, 320, 680, 920], y: [30, 52, 46, 56] },
  },
  {
    id: 'hero',
    name: 'Hero-Agent',
    color: '#10b981',
    label: 'Hero Typography',
    size: '580 × 260',
    boxStyle: { top: '20%', left: '8%', width: '48%', height: '38%' },
    startDelay: 0.2,
    cursorPath: { x: [120, 260, 480, 540], y: [180, 290, 340, 250] },
  },
  {
    id: 'vision',
    name: 'Vision-Unit',
    color: '#06b6d4',
    label: 'Portrait + Reticles',
    size: '320 × 360',
    boxStyle: { top: '18%', right: '8%', width: '30%', height: '42%' },
    startDelay: 0.32,
    cursorPath: { x: [960, 790, 880, 980], y: [140, 260, 380, 310] },
  },
  {
    id: 'grid',
    name: 'Sys-Arch',
    color: '#8b5cf6',
    label: 'Bento Grid',
    size: '1024 × 190',
    boxStyle: { bottom: '8%', left: '8%', right: '8%', height: '24%' },
    startDelay: 0.45,
    cursorPath: { x: [180, 480, 760, 860], y: [560, 510, 590, 520] },
  },
]

const CursorPointer: React.FC<{ color: string; name: string; status: string }> = ({
  color,
  name,
  status,
}) => (
  <div className="flex items-start gap-1 select-none pointer-events-none">
    <svg
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-md"
    >
      <path
        d="M1.5 1.5L16 8.2L9.2 10.6L6.8 17.5L1.5 1.5Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
    <div
      className="mt-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold text-white shadow-md whitespace-nowrap flex items-center gap-1"
      style={{ backgroundColor: color }}
    >
      <span>{name}</span>
      <span className="opacity-80 font-normal">&middot; {status}</span>
    </div>
  </div>
)

export const BuilderIntro: React.FC<BuilderIntroProps> = ({ isOpen, onFinish }) => {
  useEffect(() => {
    if (!isOpen) return

    const finishTimer = window.setTimeout(onFinish, 3200)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onFinish()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(finishTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onFinish])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio assembly animation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          onClick={onFinish}
          className="builder-intro-overlay fixed inset-0 z-[90] overflow-hidden flex flex-col justify-between p-5 sm:p-8 cursor-pointer"
        >
          {/* Top Bar: status & skip */}
          <div className="relative z-20 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 text-slate-100 border border-slate-700/80 text-[11px] font-mono shadow-lg">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>ASSEMBLING INTERFACE &bull; 4 AGENTS ACTIVE</span>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onFinish()
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 border border-slate-200 hover:bg-blue-50 hover:border-blue-300 text-xs font-semibold shadow-md transition-colors cursor-pointer"
            >
              <span>Skip</span>
              <SkipForward size={13} />
            </button>
          </div>

          {/* Wireframe Canvas Layer */}
          <div className="absolute inset-0 pointer-events-none">
            {TASKS.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: task.startDelay + 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  ...task.boxStyle,
                  borderColor: task.color,
                }}
                className="builder-wireframe absolute rounded-2xl border-2 border-dashed"
              >
                {/* Dimension & Component Badge */}
                <div
                  className="absolute -top-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold text-white shadow-sm flex items-center gap-1.5"
                  style={{ backgroundColor: task.color }}
                >
                  <span>{task.label}</span>
                  <span className="opacity-75 font-normal">{task.size}</span>
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: task.startDelay + 1.55, duration: 0.25 }}
                    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-white/25"
                  >
                    <Check size={9} strokeWidth={3} />
                  </motion.span>
                </div>

                {/* Inner skeleton blocks for drafting feel */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: task.startDelay + 0.5, duration: 0.6, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                  className="m-4 h-3 w-1/3 rounded-full bg-current opacity-15"
                />
                {task.id !== 'header' && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: task.startDelay + 0.72, duration: 0.65, ease: 'easeOut' }}
                    style={{ transformOrigin: 'left' }}
                    className="mx-4 h-2.5 w-2/3 rounded-full bg-current opacity-10"
                  />
                )}
              </motion.div>
            ))}

            {/* Animated Multiplayer Cursors */}
            <div className="relative w-full h-full max-w-6xl mx-auto hidden sm:block">
              {TASKS.map((task) => (
                <motion.div
                  key={`cursor-${task.id}`}
                  initial={{
                    x: task.cursorPath.x[0],
                    y: task.cursorPath.y[0],
                    opacity: 0,
                  }}
                  animate={{
                    x: task.cursorPath.x,
                    y: task.cursorPath.y,
                    opacity: [0, 1, 1, 1],
                  }}
                  transition={{
                    delay: task.startDelay,
                    duration: 1.9,
                    times: [0, 0.3, 0.7, 1],
                    ease: 'easeInOut',
                  }}
                  className="absolute top-0 left-0"
                >
                  <CursorPointer color={task.color} name={task.name} status="building" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-20 max-w-sm mx-auto w-full">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1.5">
              <span>DEPLOYING LAYOUT</span>
              <span>PHC-2027</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
