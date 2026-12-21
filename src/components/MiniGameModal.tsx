import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  RotateCcw,
  Trophy,
  Gamepad2,
  Play,
  Pause,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'

interface MiniGameModalProps {
  isOpen: boolean
  onClose: () => void
}

interface Point {
  x: number
  y: number
}

const GRID_SIZE = 16
const INITIAL_SNAKE: Point[] = [
  { x: 8, y: 8 },
  { x: 7, y: 8 },
  { x: 6, y: 8 },
]
const INITIAL_DIR: Point = { x: 1, y: 0 }
const HIGH_SCORE_KEY = 'canh_bughunter_highscore'

function spawnTarget(snake: Point[]): Point {
  let candidate: Point
  do {
    candidate = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (snake.some((seg) => seg.x === candidate.x && seg.y === candidate.y))
  return candidate
}

export const MiniGameModal: React.FC<MiniGameModalProps> = ({ isOpen, onClose }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE)
  const [target, setTarget] = useState<Point>({ x: 12, y: 8 })
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(HIGH_SCORE_KEY) || 0)
    } catch {
      return 0
    }
  })
  const [isRunning, setIsRunning] = useState(false)
  const [isGameOver, setIsGameOver] = useState(false)

  const dirRef = useRef<Point>(INITIAL_DIR)
  const nextDirRef = useRef<Point>(INITIAL_DIR)

  const resetGame = useCallback(() => {
    const startSnake = [...INITIAL_SNAKE]
    setSnake(startSnake)
    setTarget(spawnTarget(startSnake))
    setScore(0)
    setIsGameOver(false)
    dirRef.current = INITIAL_DIR
    nextDirRef.current = INITIAL_DIR
    setIsRunning(true)
  }, [])

  const changeDirection = useCallback((newDir: Point) => {
    const current = dirRef.current
    if (current.x + newDir.x === 0 && current.y + newDir.y === 0) return
    nextDirRef.current = newDir
  }, [])

  const handleClose = useCallback(() => {
    setIsRunning(false)
    onClose()
  }, [onClose])

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
        return
      }

      if (e.key === ' ' && !isGameOver) {
        e.preventDefault()
        setIsRunning((prev) => !prev)
        return
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault()
          changeDirection({ x: 0, y: -1 })
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault()
          changeDirection({ x: 0, y: 1 })
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          changeDirection({ x: -1, y: 0 })
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          changeDirection({ x: 1, y: 0 })
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, isGameOver, changeDirection, handleClose])

  // Game tick
  useEffect(() => {
    if (!isOpen || !isRunning || isGameOver) return

    const speedMs = Math.max(75, 145 - Math.floor(score / 3) * 8)

    const timer = setInterval(() => {
      setSnake((prevSnake) => {
        const dir = nextDirRef.current
        dirRef.current = dir

        const head = prevSnake[0]
        const nextHead: Point = {
          x: (head.x + dir.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + dir.y + GRID_SIZE) % GRID_SIZE,
        }

        // Self collision
        if (prevSnake.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
          setIsGameOver(true)
          setIsRunning(false)
          return prevSnake
        }

        const ateTarget = nextHead.x === target.x && nextHead.y === target.y
        const nextSnake = [nextHead, ...prevSnake]
        if (!ateTarget) {
          nextSnake.pop()
        } else {
          setScore((prevScore) => {
            const updated = prevScore + 1
            if (updated > highScore) {
              setHighScore(updated)
              try {
                localStorage.setItem(HIGH_SCORE_KEY, String(updated))
              } catch {
                // ignore storage errors
              }
            }
            return updated
          })
          setTarget(spawnTarget(nextSnake))
        }

        return nextSnake
      })
    }, speedMs)

    return () => clearInterval(timer)
  }, [isOpen, isRunning, isGameOver, target, score, highScore])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          {/* Game Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-[#fafafa]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center">
                  <Gamepad2 size={17} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Bug Hunter</h3>
                  <p className="text-[11px] font-mono text-slate-500">Catch bugs &bull; Arrow keys / WASD</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close game"
              >
                <X size={17} />
              </button>
            </div>

            {/* Scoreboard */}
            <div className="px-5 py-3 flex items-center justify-between border-b border-slate-100 bg-white">
              <div className="flex items-center gap-4 text-xs font-mono">
                <div>
                  <span className="text-slate-400 uppercase">Bugs Fixed: </span>
                  <span className="font-bold text-blue-600 text-sm">{score}</span>
                </div>
                <div className="flex items-center gap-1 text-amber-600">
                  <Trophy size={13} />
                  <span className="font-bold">{highScore}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {!isGameOver && (
                  <button
                    type="button"
                    onClick={() => setIsRunning((prev) => !prev)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {isRunning ? <Pause size={12} /> : <Play size={12} />}
                    <span>{isRunning ? 'Pause' : 'Play'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetGame}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Board */}
            <div className="p-5 flex flex-col items-center bg-[#fafafa]">
              <div
                className="relative w-full max-w-[304px] aspect-square rounded-xl bg-slate-950 border border-slate-800 p-1.5 grid shadow-inner overflow-hidden"
                style={{
                  gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                  const x = idx % GRID_SIZE
                  const y = Math.floor(idx / GRID_SIZE)
                  const isHead = snake[0].x === x && snake[0].y === y
                  const isBody = !isHead && snake.some((seg) => seg.x === x && seg.y === y)
                  const isTarget = target.x === x && target.y === y

                  return (
                    <div key={idx} className="p-[1px] flex items-center justify-center">
                      {isHead && <div className="w-full h-full rounded-[3px] bg-blue-500 shadow-xs" />}
                      {isBody && <div className="w-full h-full rounded-[3px] bg-blue-400/75" />}
                      {isTarget && (
                        <div className="w-full h-full rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      )}
                    </div>
                  )
                })}

                {/* Start / Game Over Overlay */}
                {(!isRunning || isGameOver) && (
                  <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-4">
                    {isGameOver ? (
                      <>
                        <p className="text-sm font-mono font-bold text-rose-400 mb-1">
                          PRODUCTION CRASH!
                        </p>
                        <p className="text-xs text-slate-300 mb-3">
                          You squashed <span className="font-bold text-white">{score}</span> bugs.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-mono font-bold text-emerald-400 mb-1">
                          READY TO DEBUG
                        </p>
                        <p className="text-xs text-slate-300 mb-3">
                          Press Space or click Play to start
                        </p>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={isGameOver ? resetGame : () => setIsRunning(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-md cursor-pointer"
                    >
                      <Play size={13} />
                      <span>{isGameOver ? 'Play Again' : 'Start Game'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile / Touch D-Pad */}
              <div className="mt-4 grid grid-cols-3 gap-1.5 w-36 sm:hidden">
                <div />
                <button
                  type="button"
                  onClick={() => changeDirection({ x: 0, y: -1 })}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 active:bg-blue-50 flex items-center justify-center"
                  aria-label="Move up"
                >
                  <ArrowUp size={16} />
                </button>
                <div />
                <button
                  type="button"
                  onClick={() => changeDirection({ x: -1, y: 0 })}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 active:bg-blue-50 flex items-center justify-center"
                  aria-label="Move left"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => changeDirection({ x: 0, y: 1 })}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 active:bg-blue-50 flex items-center justify-center"
                  aria-label="Move down"
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => changeDirection({ x: 1, y: 0 })}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 active:bg-blue-50 flex items-center justify-center"
                  aria-label="Move right"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
