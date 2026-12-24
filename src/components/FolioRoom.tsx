import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Check,
  Coffee,
  Copy,
  ExternalLink,
  Gamepad2,
  Grid3X3,
  Lock,
  Mail,
  Orbit,
  Printer,
  Search,
  Terminal,
  X,
} from 'lucide-react'
import {
  CATEGORY_LABELS,
  FOLIO_CATEGORIES,
  getFolioBooks,
  type FolioBook,
  type FolioCategory,
} from '../data/folioBooks'
import { BookCoverArt } from './BookCoverArt'
import { GithubIcon } from './BrandIcons'
import { PROFILE_DATA } from '../data/resumeData'
import { useLanguage } from '../contexts/useLanguage'

interface FolioRoomProps {
  onOpenSupport: () => void
  onOpenTerminal: () => void
  onOpenGame: () => void
  onOpenCvBuilder: () => void
}

interface SpringProp {
  p: number
  v: number
}

interface BookState {
  x: SpringProp
  y: SpringProp
  z: SpringProp
  rx: SpringProp
  ry: SpringProp
  rz: SpringProp
  s: SpringProp
  o: SpringProp
  open: SpringProp
  extraTilt: number
  released: boolean
}

interface ArcPoint {
  x: number
  y: number
  s: number
}

const THROW_TOASTS = {
  en: ['Nice throw.', 'It always comes back.', 'Gravity: optional.'],
  vi: ['Ném đẹp đấy!', 'Sách luôn bay về chỗ cũ.', 'Trọng lực: tùy chọn.'],
}
const SHELF_KEY = 'folio-room-shelf-v1'

const normalizeText = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

function buildSuperellipseLUT(rx: number, ry: number, samples = 720): { pts: ArcPoint[]; total: number } {
  const pts: ArcPoint[] = []
  let total = 0
  let prevX = 0
  let prevY = 0

  for (let i = 0; i <= samples; i++) {
    const theta = (i / samples) * Math.PI * 2
    const ct = Math.cos(theta)
    const st = Math.sin(theta)
    const x = Math.sign(ct) * Math.pow(Math.abs(ct), 0.5) * rx
    const y = Math.sign(st) * Math.pow(Math.abs(st), 0.5) * ry
    if (i > 0) {
      total += Math.hypot(x - prevX, y - prevY)
    }
    pts.push({ x, y, s: total })
    prevX = x
    prevY = y
  }

  return { pts, total }
}

function sampleLUT(lut: { pts: ArcPoint[]; total: number }, tNorm: number): { x: number; y: number } {
  const wrapped = ((tNorm % 1) + 1) % 1
  const target = wrapped * lut.total
  const { pts } = lut
  let lo = 0
  let hi = pts.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (pts[mid].s < target) lo = mid + 1
    else hi = mid
  }
  const p = pts[lo]
  return { x: p.x, y: p.y }
}

function stepSpring(prop: SpringProp, target: number, k: number, c: number, dt: number) {
  const f = (target - prop.p) * k - prop.v * c
  prop.v += f * dt
  prop.p += prop.v * dt
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim()
  if (!q) return text
  const normText = normalizeText(text)
  const normQ = normalizeText(q)
  const idx = normText.indexOf(normQ)
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <mark className="folio-mark">{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  )
}

export const FolioRoom: React.FC<FolioRoomProps> = ({
  onOpenSupport,
  onOpenTerminal,
  onOpenGame,
  onOpenCvBuilder,
}) => {
  const { lang, setLang } = useLanguage()
  const isVi = lang === 'vi'
  const books = useMemo(() => getFolioBooks(lang), [lang])
  const booksRef = useRef(books)
  useEffect(() => {
    booksRef.current = books
  }, [books])

  const [layout, setLayout] = useState<'orbit' | 'grid'>('orbit')
  const [activeCategory, setActiveCategory] = useState<FolioCategory | null>(null)
  const [query, setQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchIdx, setSearchIdx] = useState(0)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [pageIdx, setPageIdx] = useState(0)
  const [sampleOpen, setSampleOpen] = useState(false)
  const [shelfOpen, setShelfOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [shelfBump, setShelfBump] = useState(false)
  const [miniIndex, setMiniIndex] = useState(0)
  const [miniFlip, setMiniFlip] = useState(0)
  const [tooltip, setTooltip] = useState<{ title: string; author: string; x: number; y: number } | null>(null)

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SHELF_KEY)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })

  const stageRef = useRef<HTMLDivElement>(null)
  const bookRefs = useRef<(HTMLDivElement | null)[]>([])
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([])
  const frontRefs = useRef<(HTMLDivElement | null)[]>([])
  const searchInputRef = useRef<HTMLInputElement>(null)
  const shelfBtnRef = useRef<HTMLButtonElement>(null)
  const headerCenterRef = useRef<HTMLDivElement>(null)
  const headerLeftRef = useRef<HTMLDivElement>(null)
  const footerLeftRef = useRef<HTMLDivElement>(null)
  const footerRightRef = useRef<HTMLDivElement>(null)
  const toastTimerRef = useRef<number | null>(null)
  const openTimerRef = useRef<number | null>(null)

  // Live physics state kept in refs for 60fps loop
  const layoutRef = useRef(layout)
  const focusIdRef = useRef(focusId)
  const sampleOpenRef = useRef(sampleOpen)
  const activeIdsRef = useRef<Set<string>>(new Set(books.map((b) => b.id)))
  const pointerRef = useRef({ mx: 0.5, my: 0.5, px: -9999, py: -9999 })
  const phaseRef = useRef({ value: 0, v: 0 })
  const hoverIdRef = useRef<string | null>(null)
  const dragRef = useRef<{
    type: 'book' | 'stage'
    bookIndex: number
    startX: number
    startY: number
    lastX: number
    lastY: number
    lastT: number
    vx: number
    vy: number
    moved: boolean
  } | null>(null)

  const statesRef = useRef<BookState[]>(
    books.map((b) => ({
      x: { p: window.innerWidth / 2, v: 0 },
      y: { p: window.innerHeight * 0.52, v: 0 },
      z: { p: -80, v: 0 },
      rx: { p: 0, v: 0 },
      ry: { p: 0, v: 0 },
      rz: { p: b.baseTilt * 1.4, v: 0 },
      s: { p: 0.15, v: 0 },
      o: { p: 0, v: 0 },
      open: { p: 0, v: 0 },
      extraTilt: 0,
      released: false,
    }))
  )

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  // Active books based on search + category chip
  const filteredBooks = useMemo(() => {
    const nq = normalizeText(query.trim())
    return books.filter((book) => {
      if (activeCategory && book.category !== activeCategory) return false
      if (!nq) return true
      const haystack = normalizeText(
        `${book.title} ${book.author} ${book.category} ${book.categoryLabel} ${book.tags.join(' ')}`
      )
      return haystack.includes(nq)
    })
  }, [books, activeCategory, query])

  const searchResults = useMemo(() => {
    const nq = normalizeText(query.trim())
    if (!nq) return []
    return books
      .filter((book) =>
        normalizeText(
          `${book.title} ${book.author} ${book.category} ${book.categoryLabel} ${book.tags.join(' ')}`
        ).includes(nq)
      )
      .slice(0, 6)
  }, [books, query])

  const focusedBook = useMemo(
    () => (focusId ? books.find((b) => b.id === focusId) ?? null : null),
    [books, focusId]
  )

  const categoryCounts = useMemo(() => {
    const map: Record<FolioCategory, number> = {
      Projects: 0,
      Engineering: 0,
      Journey: 0,
      Connect: 0,
    }
    books.forEach((b) => {
      map[b.category] += 1
    })
    return map
  }, [books])

  // Sync refs
  useEffect(() => {
    layoutRef.current = layout
  }, [layout])

  useEffect(() => {
    focusIdRef.current = focusId
  }, [focusId])

  useEffect(() => {
    sampleOpenRef.current = sampleOpen
  }, [sampleOpen])

  useEffect(() => {
    activeIdsRef.current = new Set(filteredBooks.map((b) => b.id))
  }, [filteredBooks])

  // Inline mini book auto-flip every 2.6s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setMiniFlip((f) => f + 180)
      window.setTimeout(() => {
        setMiniIndex((idx) => (idx + 1) % booksRef.current.length)
      }, 280)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  // Release intro stagger
  useEffect(() => {
    const timers = booksRef.current.map((_, i) =>
      window.setTimeout(() => {
        statesRef.current[i].released = true
      }, 240 + i * 65)
    )
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [])

  // Open focus view helper
  const openBook = useCallback((id: string) => {
    setFocusId(id)
    setPageIdx(0)
    setSampleOpen(false)
    setSearchFocused(false)
    setShelfOpen(false)
    setTooltip(null)
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
    openTimerRef.current = window.setTimeout(() => {
      setSampleOpen(true)
    }, 620)
  }, [])

  const closeBook = useCallback(() => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
    setSampleOpen(false)
    setFocusId(null)
  }, [])

  const navigateBook = useCallback(
    (delta: number) => {
      if (!focusId) return
      const idx = books.findIndex((b) => b.id === focusId)
      const next = books[(idx + delta + books.length) % books.length]
      openBook(next.id)
    },
    [books, focusId, openBook]
  )

  // Keyboard shortcuts ('/', Escape, Arrows)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const inInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA'

      if (e.key === '/' && !inInput && !focusId) {
        e.preventDefault()
        searchInputRef.current?.focus()
        return
      }
      if (e.key === 'Escape') {
        if (focusId) closeBook()
        else if (shelfOpen) setShelfOpen(false)
        else if (searchFocused) setSearchFocused(false)
        return
      }
      if (focusId && e.key === 'ArrowRight') navigateBook(1)
      if (focusId && e.key === 'ArrowLeft') navigateBook(-1)
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [focusId, closeBook, navigateBook, shelfOpen, searchFocused])

  // Switch Orbit <-> Grid with energy kick
  const toggleLayout = useCallback((next?: 'orbit' | 'grid') => {
    setLayout((prev) => {
      const target = next ?? (prev === 'orbit' ? 'grid' : 'orbit')
      if (target !== prev) {
        statesRef.current.forEach((st) => {
          st.rz.v += (Math.random() - 0.5) * 420
          st.z.v += 280 + Math.random() * 160
        })
      }
      return target
    })
  }, [])

  // Shuffle ring on mini book click
  const shuffleRing = useCallback(() => {
    phaseRef.current.v += (Math.random() > 0.5 ? 1 : -1) * 2.2
    statesRef.current.forEach((st) => {
      st.extraTilt = (Math.random() - 0.5) * 30
      st.rz.v += (Math.random() - 0.5) * 360
      st.z.v += 260 + Math.random() * 180
    })
    showToast(isVi ? 'Đã xáo trộn kệ sách' : 'Shelf shuffled')
  }, [isVi, showToast])

  // Add to shelf with flying cover clone animation
  const toggleSaveBook = useCallback(
    (book: FolioBook, sourceEl?: HTMLElement | null) => {
      const alreadySaved = savedIds.includes(book.id)
      if (alreadySaved) {
        const next = savedIds.filter((id) => id !== book.id)
        setSavedIds(next)
        try {
          localStorage.setItem(SHELF_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
        showToast(isVi ? 'Đã bỏ khỏi kệ' : 'Removed from shelf')
        return
      }

      const next = [...savedIds, book.id]
      setSavedIds(next)
      try {
        localStorage.setItem(SHELF_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }

      // Flying cover clone animation
      const destRect = shelfBtnRef.current?.getBoundingClientRect()
      const srcRect = sourceEl?.getBoundingClientRect()
      if (destRect) {
        const clone = document.createElement('div')
        const startX = srcRect ? srcRect.left + srcRect.width / 2 : window.innerWidth * 0.42
        const startY = srcRect ? srcRect.top + srcRect.height / 2 : window.innerHeight * 0.5
        clone.style.position = 'fixed'
        clone.style.left = `${startX - 42}px`
        clone.style.top = `${startY - 56}px`
        clone.style.width = '84px'
        clone.style.height = '112px'
        clone.style.borderRadius = '6px'
        clone.style.background = book.coverBg
        clone.style.boxShadow = '0 16px 36px rgba(20,20,20,0.28)'
        clone.style.zIndex = '999'
        clone.style.pointerEvents = 'none'
        document.body.appendChild(clone)

        const dx = destRect.left + destRect.width / 2 - startX
        const dy = destRect.top + destRect.height / 2 - startY

        clone.animate(
          [
            { transform: 'translate(0px, 0px) rotate(-6deg) scale(1)', opacity: 1 },
            {
              transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 90}px) rotate(22deg) scale(0.55)`,
              opacity: 0.95,
              offset: 0.55,
            },
            { transform: `translate(${dx}px, ${dy}px) rotate(48deg) scale(0.08)`, opacity: 0.2 },
          ],
          { duration: 850, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        ).onfinish = () => clone.remove()
      }

      setShelfBump(true)
      window.setTimeout(() => setShelfBump(false), 380)
      showToast(isVi ? 'Đã thêm vào Kệ của tôi' : 'Added to My Shelf')
    },
    [isVi, savedIds, showToast]
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email)
      setCopiedEmail(true)
      showToast(isVi ? 'Đã sao chép email' : 'Email copied')
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      showToast(isVi ? 'Không thể sao chép' : 'Could not copy email')
    }
  }

  // Main 60fps requestAnimationFrame spring physics loop
  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    let elapsed = 0
    let cachedW = window.innerWidth
    let cachedH = window.innerHeight
    let lut = buildSuperellipseLUT(cachedW * 0.42, cachedH * 0.42)

    const handleResize = () => {
      cachedW = window.innerWidth
      cachedH = window.innerHeight
      const isMob = cachedW < 760
      lut = buildSuperellipseLUT(
        isMob ? cachedW * 0.44 : cachedW * 0.43,
        isMob ? cachedH * 0.34 : cachedH * 0.33
      )
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    const tick = (now: number) => {
      const rawDt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      elapsed += rawDt

      const W = cachedW
      const H = cachedH
      const isMob = W < 760
      const BW = isMob ? Math.min(W * 0.25, 118) : Math.max(118, Math.min(W * 0.105, 178))
      const BH = BW * 1.327
      const BD = BW * 0.085

      if (stageRef.current) {
        stageRef.current.style.setProperty('--bw', `${BW}px`)
        stageRef.current.style.setProperty('--bh', `${BH}px`)
        stageRef.current.style.setProperty('--bd', `${BD}px`)
      }

      const { mx, my, px, py } = pointerRef.current
      const curFocus = focusIdRef.current
      const curLayout = layoutRef.current
      const activeSet = activeIdsRef.current

      // Orbit drift & momentum
      if (!curFocus && curLayout === 'orbit' && dragRef.current?.type !== 'stage') {
        phaseRef.current.value += 0.032 * rawDt + phaseRef.current.v * rawDt
        phaseRef.current.v *= 0.93
      } else if (dragRef.current?.type !== 'stage') {
        phaseRef.current.v *= 0.9
      }

      const curBooks = booksRef.current
      const activeList = curBooks.filter((b) => activeSet.has(b.id))
      const activeCount = Math.max(1, activeList.length)
      const cols = isMob ? 3 : 6
      const substeps = 4
      const dt = rawDt / substeps

      const depthOrder: { idx: number; z: number }[] = []

      curBooks.forEach((book, i) => {
        const st = statesRef.current[i]
        const isActive = activeSet.has(book.id)
        const isFocused = curFocus === book.id
        const isHovered = hoverIdRef.current === book.id && !curFocus
        const isDragging = dragRef.current?.type === 'book' && dragRef.current.bookIndex === i

        // Default target
        let tx = W / 2
        let ty = H * 0.52
        let tz = 0
        let trx = 0
        let try_ = 0
        let trz = book.baseTilt + st.extraTilt
        let ts = 1
        let to = 1
        let topen = 0

        if (!st.released) {
          tx = W / 2
          ty = H * 0.52
          tz = -100
          ts = 0.15
          to = 0
        } else if (curFocus) {
          if (isFocused) {
            const fScale = isMob ? Math.min(1.18, (H * 0.36) / BH) : Math.min(1.52, (H * 0.55) / BH)
            tx = isMob ? W * 0.5 : Math.max(BW * fScale * 0.9 + 24, W * 0.41)
            ty = isMob ? H * 0.32 : H * 0.5
            tz = 120
            ts = fScale
            trz = 0
            try_ = isMob ? -8 : -12 + (mx - 0.5) * 10
            trx = (my - 0.5) * -6
            topen = sampleOpenRef.current ? 0.92 : 0.04
            to = 1
          } else {
            const angle = Math.atan2(st.y.p - H * 0.5, st.x.p - W * 0.5)
            tx = W / 2 + Math.cos(angle) * W * 0.72
            ty = H / 2 + Math.sin(angle) * H * 0.72
            tz = -160
            ts = 0.65
            to = 0
          }
        } else if (!isActive) {
          tx = st.x.p
          ty = H + BH * 1.35
          tz = -120
          trz = book.baseTilt * 2.2
          ts = 0.8
          to = 0
        } else if (curLayout === 'grid') {
          const idxInActive = activeList.findIndex((b) => b.id === book.id)
          const rows = Math.ceil(activeCount / cols)
          const row = Math.floor(idxInActive / cols)
          const col = idxInActive % cols
          const cellW = Math.min(W * (isMob ? 0.29 : 0.135), 175)
          const cellH = Math.min(H * (isMob ? 0.21 : 0.25), 220)
          const gScale = isMob
            ? Math.min(0.68, (H * 0.16) / BH)
            : Math.min(0.76, (H * 0.23) / BH)
          tx = W / 2 + (col - (cols - 1) / 2) * cellW + (mx - 0.5) * -14
          ty = H * (isMob ? 0.65 : 0.64) + (row - (rows - 1) / 2) * cellH + (my - 0.5) * -10
          tz = isHovered ? 75 : 0
          ts = isHovered ? gScale * 1.12 : gScale
          trz = isHovered ? 0 : (book.seed - 0.5) * 6
          trx = (my - 0.5) * -12
          try_ = (mx - 0.5) * 16
          topen = isHovered ? 0.08 : 0
        } else {
          // Orbit layout (superellipse arc-length parameterized)
          const idxInActive = activeList.findIndex((b) => b.id === book.id)
          const tNorm = phaseRef.current.value / (Math.PI * 2) + idxInActive / activeCount
          const pos = sampleLUT(lut, tNorm)
          const depth = 0.6 + book.seed * 0.8

          tx = W / 2 + pos.x
          ty = H * 0.565 + pos.y

          // Gentle top clearance so books never cover the wordmark & search bar
          if (pos.y < -H * 0.12) {
            const topBand = Math.min(1, (-pos.y - H * 0.12) / (H * 0.2))
            ty += topBand * (H * 0.055)
            ts *= 1 - topBand * 0.16
          }

          // Subtle bob, sway & parallax
          tx += (mx - 0.5) * -28 * depth
          ty += (my - 0.5) * -18 * depth + Math.sin(elapsed * 0.72 + i * 1.7) * 4
          trz = book.baseTilt + st.extraTilt + Math.sin(elapsed * 0.5 + i * 1.3) * 2.2
          trx = (my - 0.5) * -16
          try_ = (mx - 0.5) * 22

          // Cursor repel
          if (!isHovered && !isDragging && !isMob) {
            const dx = tx - px
            const dy = ty - py
            const dist = Math.hypot(dx, dy)
            const radius = BW * 1.25
            if (dist < radius && dist > 1) {
              const push = (1 - dist / radius) * BW * 0.32
              tx += (dx / dist) * push
              ty += (dy / dist) * push
            }
          }

          if (isHovered) {
            tz = 74
            ts *= 1.07
            trz *= 0.45
            topen = 0.07
          }
        }

        if (isDragging && dragRef.current) {
          st.x.p = dragRef.current.lastX
          st.y.p = dragRef.current.lastY
          st.x.v = 0
          st.y.v = 0
          tz = 115
          ts = 1.08
          trz = book.baseTilt + dragRef.current.vx * 1.6
          try_ = dragRef.current.vx * 2.2
          trx = -dragRef.current.vy * 2.2
          topen = 0.05
        }

        for (let s = 0; s < substeps; s++) {
          if (!isDragging) {
            stepSpring(st.x, tx, 120, 17, dt)
            stepSpring(st.y, ty, 120, 17, dt)
          }
          stepSpring(st.z, tz, 140, 20, dt)
          stepSpring(st.rx, trx, 160, 18, dt)
          stepSpring(st.ry, try_, 160, 18, dt)
          stepSpring(st.rz, trz, 120, 15, dt)
          stepSpring(st.s, ts, 170, 21, dt)
          stepSpring(st.o, to, 90, 19, dt)
          stepSpring(st.open, topen, 110, 20, dt)
        }

        depthOrder.push({ idx: i, z: isFocused ? 9999 : isDragging ? 9000 : isHovered ? 8000 : st.z.p + st.y.p * 0.05 })

        const wrapEl = bookRefs.current[i]
        if (wrapEl) {
          wrapEl.style.transform = `translate3d(${st.x.p - BW / 2}px, ${st.y.p - BH / 2}px, ${st.z.p}px) rotateZ(${st.rz.p}deg) rotateX(${st.rx.p}deg) rotateY(${st.ry.p}deg) scale(${st.s.p})`
          wrapEl.style.opacity = String(Math.max(0, Math.min(1, st.o.p)))
          wrapEl.style.pointerEvents = st.o.p > 0.25 && (!curFocus || isFocused) ? 'auto' : 'none'
          wrapEl.style.setProperty('--open', String(Math.max(0, Math.min(1, st.open.p))))
        }

        const frontEl = frontRefs.current[i]
        if (frontEl) {
          frontEl.style.setProperty('--gx', String(st.ry.p * 1.4))
        }

        const shEl = shadowRefs.current[i]
        if (shEl) {
          const lift = Math.max(0, st.z.p)
          shEl.style.transform = `translate3d(${lift * 0.14}px, ${14 + lift * 0.22}px, -40px) scale(${1 + lift * 0.002})`
          shEl.style.opacity = String(Math.max(0.08, 0.55 - lift * 0.0022))
        }
      })

      depthOrder.sort((a, b) => a.z - b.z)
      depthOrder.forEach((item, rank) => {
        const el = bookRefs.current[item.idx]
        if (el) el.style.zIndex = String(10 + rank)
      })

      // Auto-dim HUD elements smoothly whenever an orbiting book passes over them
      const dimZone = (el: HTMLElement | null) => {
        if (!el) return
        if (curFocus || curLayout !== 'orbit') {
          el.style.opacity = ''
          return
        }
        const rect = el.getBoundingClientRect()
        if (rect.width === 0 || rect.height === 0) return
        let overlapped = false
        for (let i = 0; i < curBooks.length; i++) {
          const st = statesRef.current[i]
          if (st.o.p < 0.3) continue
          const halfW = (BW * st.s.p) * 0.52
          const halfH = (BH * st.s.p) * 0.52
          if (
            st.x.p + halfW > rect.left &&
            st.x.p - halfW < rect.right &&
            st.y.p + halfH > rect.top &&
            st.y.p - halfH < rect.bottom
          ) {
            overlapped = true
            break
          }
        }
        el.style.opacity = overlapped ? '0.26' : '1'
      }

      dimZone(headerCenterRef.current)
      dimZone(headerLeftRef.current)
      dimZone(footerLeftRef.current)
      dimZone(footerRightRef.current)

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Pointer & wheel handlers on stage
  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const W = window.innerWidth
    const H = window.innerHeight
    pointerRef.current = {
      mx: e.clientX / W,
      my: e.clientY / H,
      px: e.clientX,
      py: e.clientY,
    }

    if (tooltip) {
      setTooltip((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY } : null))
    }

    const drag = dragRef.current
    if (!drag) return

    const now = e.timeStamp
    const dt = Math.max(8, now - drag.lastT)
    const dx = e.clientX - drag.lastX
    const dy = e.clientY - drag.lastY
    drag.vx = (dx / dt) * 16
    drag.vy = (dy / dt) * 16
    drag.lastX = e.clientX
    drag.lastY = e.clientY
    drag.lastT = now

    if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 6) {
      drag.moved = true
    }

    if (drag.type === 'stage' && layoutRef.current === 'orbit' && !focusIdRef.current) {
      phaseRef.current.v = dx * 0.045
      phaseRef.current.value += dx * 0.004
    }
  }

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.closest('button, a, input, aside, header, footer, [role="button"]')) return
    if (focusIdRef.current) {
      closeBook()
      return
    }
    dragRef.current = {
      type: 'stage',
      bookIndex: -1,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: e.timeStamp,
      vx: 0,
      vy: 0,
      moved: false,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    dragRef.current = null
    if (!drag) return

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    if (drag.type === 'book') {
      const book = booksRef.current[drag.bookIndex]
      const st = statesRef.current[drag.bookIndex]
      if (!drag.moved) {
        if (focusIdRef.current === book.id) {
          setSampleOpen((o) => !o)
        } else {
          openBook(book.id)
        }
      } else {
        st.x.v = drag.vx * 60
        st.y.v = drag.vy * 60
        st.rz.v += drag.vx * 18
        if (Math.hypot(drag.vx, drag.vy) > 4) {
          const list = THROW_TOASTS[lang]
          const msg = list[Math.floor(Math.random() * list.length)]
          showToast(msg)
        }
      }
    }
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (focusId || layout !== 'orbit') return
    phaseRef.current.v += e.deltaY * 0.0009
  }

  const handleBookPointerDown = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (focusIdRef.current === booksRef.current[index].id && target.closest('.folio-leaf')) {
      e.stopPropagation()
      return
    }
    e.stopPropagation()
    dragRef.current = {
      type: 'book',
      bookIndex: index,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: e.timeStamp,
      vx: 0,
      vy: 0,
      moved: false,
    }
    stageRef.current?.parentElement?.setPointerCapture(e.pointerId)
  }

  const miniBook = books[miniIndex % books.length]
  const savedBooks = books.filter((b) => savedIds.includes(b.id))

  return (
    <div
      className="app-shell relative w-screen h-screen overflow-hidden select-none cursor-grab active:cursor-grabbing"
      onPointerMove={handleStagePointerMove}
      onPointerDown={handleStagePointerDown}
      onPointerUp={handleStagePointerUp}
      onWheel={handleWheel}
      onPointerLeave={() => {
        pointerRef.current = { mx: 0.5, my: 0.5, px: -9999, py: -9999 }
        hoverIdRef.current = null
        setTooltip(null)
      }}
    >
      {/* FULL-SCREEN 3D BOOK STAGE */}
      <div ref={stageRef} className="folio-stage">
        {books.map((book, i) => (
          <div
            key={book.id}
            ref={(el) => {
              bookRefs.current[i] = el
            }}
            className="folio-book-wrap"
            onPointerDown={(e) => handleBookPointerDown(i, e)}
            onPointerEnter={(e) => {
              hoverIdRef.current = book.id
              if (!focusId) {
                setTooltip({ title: book.title, author: book.author, x: e.clientX, y: e.clientY })
              }
            }}
            onPointerLeave={() => {
              if (hoverIdRef.current === book.id) hoverIdRef.current = null
              setTooltip(null)
            }}
          >
            {/* Floor shadow */}
            <div
              ref={(el) => {
                shadowRefs.current[i] = el
              }}
              className="folio-book-shadow"
            />

            <div className="folio-b3d">
              {/* Real 3D Turning Page Leaves Stack (only raised when book is open; never pokes through closed cover) */}
              <div
                className="folio-page1"
                style={{ visibility: focusId === book.id ? 'visible' : 'hidden' }}
              >
                {book.pages.map((pg, lIdx) => {
                  const isFocusedBook = focusId === book.id
                  const isTurned = isFocusedBook && lIdx < pageIdx
                  const total = book.pages.length
                  const zOffset = isTurned ? lIdx * 0.12 : (total - lIdx) * 0.12

                  return (
                    <div
                      key={pg.label}
                      className={`folio-leaf ${isTurned ? 'is-turned' : ''}`}
                      style={{
                        transform: isTurned
                          ? `translateZ(${zOffset}px) rotateY(-156deg)`
                          : `translateZ(${zOffset}px) rotateY(0deg)`,
                        zIndex: isTurned ? lIdx + 1 : total - lIdx + 1,
                      }}
                      onClick={(e) => {
                        if (!isFocusedBook || !sampleOpen) return
                        e.stopPropagation()
                        if (isTurned) {
                          setPageIdx(Math.max(0, lIdx))
                        } else if (lIdx < total - 1) {
                          setPageIdx(lIdx + 1)
                        } else {
                          setPageIdx(0)
                        }
                      }}
                      title={
                        isFocusedBook && sampleOpen
                          ? isTurned
                            ? isVi
                              ? 'Bấm để lật lại trang trước'
                              : 'Click to turn back'
                            : isVi
                              ? 'Bấm để lật trang tiếp'
                              : 'Click to turn page'
                          : undefined
                      }
                    >
                      {/* Front face of leaf */}
                      <div className="folio-leaf-front">
                        <div className="overflow-hidden">
                          <span className="block font-mono uppercase tracking-[0.12em] text-[#86827a] text-[calc(var(--bw)*0.044)]">
                            {book.categoryLabel} · {pg.label}
                          </span>
                          <h4 className="font-display font-bold leading-[1.06] tracking-tight mt-1 text-[calc(var(--bw)*0.095)]">
                            {pg.heading}
                          </h4>
                          <p className="mt-2 leading-[1.45] text-[#3a3732] text-[calc(var(--bw)*0.052)] whitespace-pre-line">
                            {pg.body}
                          </p>
                          {pg.bullets && pg.bullets.length > 0 && (
                            <ul className="mt-2 space-y-1 pl-3 list-disc text-[calc(var(--bw)*0.046)] text-[#45423d] leading-snug">
                              {pg.bullets.map((item, bIdx) => (
                                <li key={bIdx}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="pt-2 border-t border-black/10 flex items-center justify-between font-mono text-[calc(var(--bw)*0.042)] text-[#6b675f]">
                          <span className="truncate">{book.title}</span>
                          <span>
                            p.{String(lIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      {/* Reverse face of leaf (visible after turning left) */}
                      <div className="folio-leaf-back">
                        <span className="block font-mono uppercase tracking-[0.14em] text-[#86827a] text-[calc(var(--bw)*0.042)]">
                          {book.edition}
                        </span>
                        <div className="mt-auto pt-2 border-t border-black/10 flex items-center justify-between font-mono text-[calc(var(--bw)*0.042)] text-[#86827a]">
                          <span>← {isVi ? 'Lật lại' : 'Back'}</span>
                          <span>p.{String(lIdx + 1).padStart(2, '0')}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Front Cover + Reverse Endpaper */}
              <div className="folio-front-pivot">
                <div
                  ref={(el) => {
                    frontRefs.current[i] = el
                  }}
                  className="folio-cover"
                  style={{ fontSize: 'calc(var(--bw) * 0.145)' }}
                >
                  <BookCoverArt book={book} />
                </div>
                <div
                  className="folio-inside"
                  style={{ backgroundColor: book.endpaperBg, color: book.endpaperInk }}
                >
                  <span className="font-mono uppercase tracking-[0.16em] text-[calc(var(--bw)*0.048)] opacity-75">
                    {book.edition}
                  </span>
                </div>
              </div>

              {/* Back Cover */}
              <div
                className="folio-face folio-back"
                style={{ backgroundColor: book.spineBg }}
              />

              {/* Spine */}
              <div
                className="folio-face folio-spine"
                style={{ backgroundColor: book.spineBg }}
              />

              {/* Cream Page Edges */}
              <div className="folio-face folio-fore" />
              <div className="folio-face folio-top" />
              <div className="folio-face folio-bottom" />
            </div>
          </div>
        ))}
      </div>

      {/* TOP BAR */}
      <header
        className={`fixed top-0 inset-x-0 z-30 px-4 sm:px-7 py-3.5 flex items-start justify-between gap-4 pointer-events-none transition-opacity duration-300 ${
          focusId ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Top Left: Clean Counter (commit pill hidden as requested) */}
        <div
          ref={headerLeftRef}
          className="hidden md:flex flex-col items-start gap-1 pointer-events-auto transition-opacity duration-300"
        >
          <p className="text-xs font-medium text-[#6b675f]">
            <span className="font-semibold text-[#141414]">
              {isVi ? '12 tập hồ sơ' : '12 volumes'}
            </span>{' '}
            · {PROFILE_DATA.fullName[lang]}
          </p>
        </div>

        {/* Top Center: Stacked Wordmark + Pill Search */}
        <div
          ref={headerCenterRef}
          className="flex flex-col items-center gap-2.5 mx-auto pointer-events-auto transition-opacity duration-300"
        >
          <button
            type="button"
            onClick={() => {
              closeBook()
              setActiveCategory(null)
              setQuery('')
              toggleLayout('orbit')
            }}
            className="text-center font-display font-bold text-[22px] sm:text-[25px] leading-[0.86] tracking-[-0.04em] text-[#141414] cursor-pointer hover:opacity-75 transition-opacity"
          >
            Canh&apos;s
            <br />
            Folio
          </button>

          {/* Search Pill */}
          <div className="relative w-[min(340px,84vw)]">
            <div className="flex items-center gap-2 px-3.5 h-10 rounded-full bg-[#fbfaf6]/88 backdrop-blur-md border border-black/10 shadow-[0_6px_24px_rgba(20,20,20,0.06)] focus-within:border-black/30 transition-colors">
              <Search size={14} className="text-[#86827a] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onFocus={() => {
                  setSearchFocused(true)
                  setSearchIdx(0)
                }}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 160)}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSearchIdx(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    setSearchIdx((i) => Math.min(searchResults.length - 1, i + 1))
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    setSearchIdx((i) => Math.max(0, i - 1))
                  } else if (e.key === 'Enter' && searchResults[searchIdx]) {
                    openBook(searchResults[searchIdx].id)
                  }
                }}
                placeholder={isVi ? 'Tìm dự án, kỹ năng, thông tin...' : 'Search projects, skills, bio...'}
                className="flex-1 bg-transparent outline-none text-xs text-[#141414] placeholder-[#86827a]"
                aria-label={isVi ? 'Tìm kiếm hồ sơ' : 'Search portfolio volumes'}
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[#86827a] hover:text-[#141414] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              ) : (
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/5 text-[#6b675f] border border-black/10">
                  /
                </kbd>
              )}
            </div>

            {/* Search Dropdown */}
            <AnimatePresence>
              {searchFocused && query.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute top-12 inset-x-0 rounded-2xl bg-[#fbfaf6]/98 backdrop-blur-xl border border-black/10 shadow-2xl overflow-hidden p-1.5 z-50"
                >
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-[#86827a]">
                      {isVi ? `Không có kết quả cho “${query}”` : `No volumes match “${query}”`}
                    </p>
                  ) : (
                    searchResults.map((book, idx) => (
                      <button
                        key={book.id}
                        type="button"
                        onMouseDown={() => openBook(book.id)}
                        className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          idx === searchIdx ? 'bg-black/6' : 'hover:bg-black/4'
                        }`}
                      >
                        <div
                          className="w-8 h-10 rounded-[4px] shrink-0 overflow-hidden shadow-xs"
                          style={{ backgroundColor: book.coverBg }}
                        >
                          <BookCoverArt book={book} compact />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#141414] truncate">
                            {highlightMatch(book.title, query)}
                          </p>
                          <p className="text-[11px] text-[#6b675f] truncate">
                            {highlightMatch(book.author, query)} · {highlightMatch(book.categoryLabel, query)}
                          </p>
                        </div>
                      </button>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Top Right: EN | VI Toggle + Buy Me a Coffee (KEPT!) + My Shelf */}
        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto relative">
          {/* Language Switch */}
          <div
            className="inline-flex items-center p-0.5 rounded-full bg-[#fbfaf6]/92 border border-black/12 shadow-[0_4px_14px_rgba(20,20,20,0.06)] h-9"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 h-full rounded-full text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                lang === 'en' ? 'bg-[#141414] text-[#f4f1ea]' : 'text-[#6b675f] hover:text-[#141414]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`px-2.5 h-full rounded-full text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                lang === 'vi' ? 'bg-[#141414] text-[#f4f1ea]' : 'text-[#6b675f] hover:text-[#141414]'
              }`}
            >
              VI
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSupport}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 h-9 rounded-full bg-amber-100/95 hover:bg-amber-200 text-amber-950 border border-amber-300/80 text-xs font-semibold shadow-[0_4px_14px_rgba(20,20,20,0.06)] transition-all hover:scale-[1.03] cursor-pointer"
            title={isVi ? 'Mời tôi ly cà phê (VietQR)' : 'Buy me a coffee (VietQR)'}
            aria-label="Buy me a coffee"
          >
            <Coffee size={14} className="text-amber-700" />
            <span className="hidden sm:inline">{isVi ? 'Mời cà phê' : 'Buy Me a Coffee'}</span>
          </button>

          <button
            ref={shelfBtnRef}
            type="button"
            onClick={() => setShelfOpen((o) => !o)}
            className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 h-9 rounded-full bg-[#fbfaf6]/92 hover:bg-white border border-black/12 text-xs font-semibold text-[#141414] shadow-[0_4px_14px_rgba(20,20,20,0.06)] transition-transform cursor-pointer ${
              shelfBump ? 'scale-110' : 'scale-100'
            }`}
          >
            <BookOpen size={14} />
            <span className="hidden sm:inline">{isVi ? 'Kệ của tôi' : 'My Shelf'}</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#141414] text-[#f4f1ea] font-mono text-[10px]">
              {savedIds.length}
            </span>
          </button>

          {/* My Shelf Dropdown */}
          <AnimatePresence>
            {shelfOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                className="absolute right-0 top-12 w-72 rounded-2xl bg-[#fbfaf6]/98 backdrop-blur-xl border border-black/10 shadow-2xl p-3 z-50"
              >
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#6b675f] font-semibold">
                    {isVi ? `Đã lưu (${savedBooks.length})` : `Saved Volumes (${savedBooks.length})`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShelfOpen(false)}
                    className="text-[#86827a] hover:text-[#141414] cursor-pointer"
                    aria-label="Close shelf"
                  >
                    <X size={13} />
                  </button>
                </div>

                {savedBooks.length === 0 ? (
                  <p className="text-xs text-[#86827a] py-4 px-2 text-center">
                    {isVi
                      ? 'Mở bất kỳ cuốn nào và bấm “Lưu vào kệ” để đánh dấu.'
                      : 'Click any volume and press “Add to shelf” to bookmark it here.'}
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {savedBooks.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => openBook(book.id)}
                        className="group flex flex-col items-center gap-1 cursor-pointer"
                      >
                        <div className="w-full aspect-[3/4] rounded-[5px] overflow-hidden shadow-xs group-hover:-translate-y-1 transition-transform">
                          <BookCoverArt book={book} compact />
                        </div>
                        <span className="text-[10px] font-medium text-[#141414] truncate w-full text-center">
                          {book.title}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* CENTER HERO COPY */}
      <div
        className={`fixed inset-0 z-20 flex flex-col items-center justify-center px-4 text-center pointer-events-none transition-all duration-700 ${
          focusId
            ? 'opacity-0 scale-95'
            : layout === 'grid'
              ? '-translate-y-[22vh] scale-[0.58] opacity-100'
              : 'opacity-100 scale-100'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <h1 className="font-display font-medium text-[#141414] text-[clamp(34px,5.2vw,82px)] leading-[1.03] tracking-[-0.045em]">
          <span className="folio-line-mask">
            <span className="block folio-rise">
              {isVi ? 'Phạm Hữu Cảnh' : 'Pham Huu Canh'}
            </span>
          </span>
          <span className="folio-line-mask">
            <span className="block folio-rise-delay">
              {isVi ? 'Code, Hệ Thống &' : 'Code, Systems &'}{' '}
              <span
                className="folio-mini-wrap pointer-events-auto"
                onClick={shuffleRing}
                title={isVi ? 'Click để xáo trộn vòng quay' : 'Click to shuffle the orbit'}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') shuffleRing()
                }}
              >
                <span
                  className="folio-mini-book block rounded-[2px] overflow-hidden shadow-md"
                  style={{ transform: `rotate(-9deg) rotateY(${miniFlip}deg)` }}
                >
                  <BookCoverArt book={miniBook} compact />
                </span>
              </span>{' '}
              {isVi ? 'Sáng Tạo.' : 'Craft.'}
            </span>
          </span>
        </h1>

        <p className="mt-4 text-sm sm:text-base text-[#6b675f] max-w-md leading-relaxed">
          {isVi
            ? 'Java Backend · Spring Boot · Microservices · React & TypeScript.'
            : 'Java Backend · Spring Boot · Microservices · React & TypeScript.'}
        </p>

        {/* Primary CTA */}
        <div className="mt-6 flex items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => toggleLayout()}
            className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#141414] hover:bg-[#2a2a2a] text-[#f4f1ea] text-sm font-semibold shadow-[0_8px_24px_rgba(20,20,20,0.18)] transition-all cursor-pointer"
          >
            <span>
              {layout === 'orbit'
                ? isVi
                  ? 'Xem Bộ Sưu Tập'
                  : 'View Collections'
                : isVi
                  ? 'Về Quỹ Đạo'
                  : 'Back to Orbit'}
            </span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:-rotate-45"
            />
          </button>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 pointer-events-auto">
          {FOLIO_CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory((prev) => (prev === cat ? null : cat))}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#141414] text-[#f4f1ea] border-[#141414]'
                    : 'bg-[#fbfaf6]/82 text-[#524f49] border-black/10 hover:border-black/30 hover:text-[#141414]'
                }`}
              >
                {CATEGORY_LABELS[lang][cat]}{' '}
                <span className={`font-mono text-[10px] ${active ? 'opacity-70' : 'text-[#86827a]'}`}>
                  {categoryCounts[cat]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* BOTTOM CORNERS */}
      <footer
        className={`fixed bottom-0 inset-x-0 z-30 px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4 pointer-events-none transition-opacity duration-300 ${
          focusId ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Bottom Left: Utility Links + Hints */}
        <div
          ref={footerLeftRef}
          className="hidden md:flex items-center gap-2.5 pointer-events-auto transition-opacity duration-300"
        >
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#fbfaf6]/85 hover:bg-white border border-black/10 text-[11px] font-mono text-[#524f49] hover:text-[#141414] transition-colors cursor-pointer"
            title="Open CLI Console (Ctrl+K)"
          >
            <Terminal size={12} />
            <span>Console</span>
          </button>
          <button
            type="button"
            onClick={onOpenGame}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#fbfaf6]/85 hover:bg-white border border-black/10 text-[11px] font-mono text-[#524f49] hover:text-[#141414] transition-colors cursor-pointer"
            title="Play Bug Hunter mini-game"
          >
            <Gamepad2 size={12} />
            <span>Game</span>
          </button>
          <button
            type="button"
            onClick={onOpenCvBuilder}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#fbfaf6]/85 hover:bg-white border border-black/10 text-[11px] font-mono text-[#524f49] hover:text-[#141414] transition-colors cursor-pointer"
            title={isVi ? 'Mở CV Builder & In 1 trang A4' : 'Open CV Builder & Print 1-Page A4'}
          >
            <Printer size={12} />
            <span>{isVi ? 'In CV' : 'Resume'}</span>
          </button>
          <span className="text-[11px] text-[#86827a] ml-1">
            {isVi ? 'Kéo để ném · Cuộn để xoay · Bấm để mở' : 'Drag to throw · Scroll to spin · Click to open'}
          </span>
        </div>

        {/* Bottom Right (Centered on Mobile): Orbit / Grid Segmented Switch */}
        <div
          ref={footerRightRef}
          className="pointer-events-auto mx-auto md:mx-0 inline-flex items-center p-1 rounded-full bg-[#fbfaf6]/90 backdrop-blur-md border border-black/10 shadow-[0_6px_20px_rgba(20,20,20,0.06)] transition-opacity duration-300"
        >
          <button
            type="button"
            onClick={() => toggleLayout('orbit')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              layout === 'orbit' ? 'bg-[#141414] text-[#f4f1ea]' : 'text-[#6b675f] hover:text-[#141414]'
            }`}
          >
            <Orbit size={13} />
            <span>{isVi ? 'Quỹ đạo' : 'Orbit'}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleLayout('grid')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              layout === 'grid' ? 'bg-[#141414] text-[#f4f1ea]' : 'text-[#6b675f] hover:text-[#141414]'
            }`}
          >
            <Grid3X3 size={13} />
            <span>{isVi ? 'Lưới' : 'Grid'}</span>
          </button>
        </div>
      </footer>

      {/* HOVER CURSOR TOOLTIP */}
      {tooltip && !focusId && (
        <div
          className="fixed z-40 pointer-events-none px-3 py-1.5 rounded-full bg-[#141414] text-[#f4f1ea] text-[11px] font-medium shadow-xl whitespace-nowrap"
          style={{
            left: tooltip.x + 14,
            top: tooltip.y + 14,
          }}
        >
          <span className="font-semibold">{tooltip.title}</span>
          <span className="opacity-60"> · {tooltip.author}</span>
        </div>
      )}

      {/* FOCUS VIEW OVERLAY */}
      <AnimatePresence>
        {focusedBook && (
          <>
            {/* Close Button (Top Left) */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              type="button"
              onClick={closeBook}
              className="fixed top-5 left-5 z-50 w-11 h-11 rounded-full bg-[#141414] hover:bg-[#2a2a2a] text-[#f4f1ea] flex items-center justify-center shadow-xl cursor-pointer"
              aria-label="Close focus view"
            >
              <X size={18} />
            </motion.button>

            {/* Right / Bottom Side Panel (Scrollable for rich long descriptions) */}
            <motion.aside
              key={focusedBook.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed z-40 bottom-16 left-3 right-3 max-h-[46vh] overflow-y-auto md:max-h-[76vh] md:bottom-auto md:right-8 md:left-[55%] md:top-1/2 md:-translate-y-1/2 max-w-xl rounded-2xl bg-[#f4f1ea]/95 md:bg-[#f4f1ea]/70 backdrop-blur-md border border-black/10 md:border-black/8 p-4 sm:p-6 shadow-2xl md:shadow-none"
            >
              <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6b675f] mb-1">
                {focusedBook.categoryLabel} · {focusedBook.year} · {focusedBook.edition}
              </p>

              <h2 className="font-display font-semibold text-[clamp(26px,3.6vw,50px)] leading-[0.98] tracking-[-0.04em] text-[#141414]">
                {focusedBook.title}
              </h2>

              <p className="mt-1 text-xs sm:text-sm text-[#6b675f]">
                {isVi ? 'bởi' : 'by'} <span className="font-medium text-[#141414]">{focusedBook.author}</span>
              </p>

              {/* Multi-Page Book Flipper Controls */}
              {focusedBook.pages.length > 1 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSampleOpen(true)
                      setPageIdx((p) => (p - 1 + focusedBook.pages.length) % focusedBook.pages.length)
                    }}
                    className="w-7 h-7 rounded-full bg-white border border-black/12 hover:border-black/35 flex items-center justify-center cursor-pointer"
                    aria-label={isVi ? 'Trang trước' : 'Previous page'}
                  >
                    <ArrowLeft size={13} />
                  </button>
                  {focusedBook.pages.map((pg, idx) => (
                    <button
                      key={pg.label}
                      type="button"
                      onClick={() => {
                        setSampleOpen(true)
                        setPageIdx(idx)
                      }}
                      className={`px-2.5 h-7 rounded-full text-[10px] font-mono font-semibold border transition-colors cursor-pointer ${
                        pageIdx === idx
                          ? 'bg-[#141414] text-[#f4f1ea] border-[#141414]'
                          : 'bg-white/80 text-[#524f49] border-black/10 hover:border-black/30'
                      }`}
                    >
                      p.{idx + 1} {pg.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setSampleOpen(true)
                      setPageIdx((p) => (p + 1) % focusedBook.pages.length)
                    }}
                    className="w-7 h-7 rounded-full bg-white border border-black/12 hover:border-black/35 flex items-center justify-center cursor-pointer"
                    aria-label={isVi ? 'Trang sau' : 'Next page'}
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}

              {/* Hairline Meta Row */}
              <div className="mt-3.5 py-2.5 border-y border-black/10 grid grid-cols-3 gap-3">
                {[focusedBook.metaA, focusedBook.metaB, focusedBook.metaC].map((m) => (
                  <div key={m.label}>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#86827a]">
                      {m.label}
                    </span>
                    <span className="block text-xs sm:text-sm font-semibold text-[#141414] mt-0.5">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Long Detailed Project Story */}
              <div className="mt-3.5 space-y-2.5 text-xs sm:text-[13.5px] text-[#35322d] leading-relaxed">
                {focusedBook.longDescription.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {/* Detailed Engineering Highlights */}
              {focusedBook.bullets.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 pl-4 list-disc text-xs text-[#3f3c37] leading-relaxed">
                  {focusedBook.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {/* Tags */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {focusedBook.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/6 text-[#2c2a26]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSampleOpen((o) => !o)}
                  className="h-10 px-4 rounded-full bg-[#141414] hover:bg-[#2a2a2a] text-[#f4f1ea] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {sampleOpen
                    ? isVi
                      ? 'Đóng bìa'
                      : 'Close cover'
                    : isVi
                      ? 'Đọc trang đầu'
                      : 'Read sample'}
                </button>

                <button
                  type="button"
                  onClick={(e) => toggleSaveBook(focusedBook, e.currentTarget)}
                  className={`h-10 px-4 rounded-full text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    savedIds.includes(focusedBook.id)
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-transparent text-[#141414] border-black/20 hover:border-black/50'
                  }`}
                >
                  {savedIds.includes(focusedBook.id) ? (
                    <>
                      <Check size={13} />
                      <span>{isVi ? 'Đã lưu kệ' : 'On your shelf'}</span>
                    </>
                  ) : (
                    <span>{isVi ? 'Lưu vào kệ' : 'Add to shelf'}</span>
                  )}
                </button>

                {focusedBook.githubUrl && (
                  <a
                    href={focusedBook.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5"
                  >
                    <GithubIcon size={13} />
                    <span>
                      {focusedBook.actionType === 'email' || focusedBook.actionType === 'github'
                        ? 'GitHub'
                        : 'Source'}
                    </span>
                    <ExternalLink size={11} />
                  </a>
                )}

                {focusedBook.isPrivate && (
                  <span className="h-10 px-3.5 rounded-full bg-black/5 text-xs font-medium text-[#6b675f] inline-flex items-center gap-1.5">
                    <Lock size={12} />
                    <span>Private</span>
                  </span>
                )}

                {focusedBook.actionType === 'email' && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedEmail ? <Check size={13} className="text-emerald-700" /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
                  </button>
                )}

                {focusedBook.actionType === 'email' && (
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5"
                  >
                    <Mail size={13} />
                    <span>Mail</span>
                  </a>
                )}

                {focusedBook.actionType === 'resume' && (
                  <button
                    type="button"
                    onClick={onOpenCvBuilder}
                    className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer size={13} />
                    <span>{isVi ? 'Mở CV Builder' : 'Open CV Builder'}</span>
                  </button>
                )}

                {focusedBook.actionType === 'terminal' && (
                  <>
                    <button
                      type="button"
                      onClick={onOpenTerminal}
                      className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Terminal size={13} />
                      <span>Console</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenGame}
                      className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Gamepad2 size={13} />
                      <span>{isVi ? 'Chơi Game' : 'Play Game'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenCvBuilder}
                      className="h-10 px-3.5 rounded-full bg-[#fbfaf6] border border-black/15 hover:border-black/40 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer size={13} />
                      <span>{isVi ? 'In CV (A4)' : 'CV Builder'}</span>
                    </button>
                  </>
                )}
              </div>
            </motion.aside>

            {/* Bottom Center Prev / Next Arrows */}
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateBook(-1)}
                className="w-10 h-10 rounded-full bg-[#fbfaf6]/95 border border-black/12 hover:border-black/40 text-[#141414] flex items-center justify-center shadow-md cursor-pointer"
                aria-label="Previous volume"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigateBook(1)}
                className="w-10 h-10 rounded-full bg-[#fbfaf6]/95 border border-black/12 hover:border-black/40 text-[#141414] flex items-center justify-center shadow-md cursor-pointer"
                aria-label="Next volume"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[80] px-4 py-2 rounded-full bg-[#141414] text-[#f4f1ea] text-xs font-semibold shadow-2xl pointer-events-none"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
