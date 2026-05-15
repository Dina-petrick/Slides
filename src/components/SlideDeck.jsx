import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Moon, Sun } from 'lucide-react'
import { slides } from '../data/slides'
import { useTheme } from '../context/ThemeContext'
import { SlideRenderer } from './slides/SlideRenderer'

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -48 : 48,
    opacity: 0,
    transition: { duration: 0.3 },
  }),
}

export default function SlideDeck() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const { toggle, isDark } = useTheme()
  const total = slides.length
  const current = slides[index]

  const go = useCallback(
    (next) => {
      if (next < 0 || next >= total) return
      setDirection(next > index ? 1 : -1)
      setIndex(next)
    },
    [index, total],
  )

  const next = () => go(index + 1)
  const prev = () => go(index - 1)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        go(index + 1)
      }
      if (e.key === 'ArrowLeft') go(index - 1)
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(total - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, total])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/15"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-600/10"
        animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
      />

      <header className="relative z-20 flex items-center justify-between gap-4 border-b border-slate-200/80 bg-white/60 px-4 py-2.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 md:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <nav
            className="flex shrink-0 items-center gap-2"
            aria-label="Slide navigation"
          >
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:border-indigo-300 hover:text-indigo-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-500"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <span className="font-display min-w-[4.5rem] text-center text-sm font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
            {index + 1} / {total}
          </span>

          <button
            type="button"
            onClick={next}
            disabled={index === total - 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 transition hover:shadow-indigo-500/40 disabled:opacity-40"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          </nav>

          <div className="hidden h-6 w-px bg-slate-200 dark:bg-slate-700 sm:block" />

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-bold text-white">
              SDK
            </div>
            <p className="font-display hidden truncate text-sm font-semibold sm:block">
              Web SDK Presentation
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggle}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="slide-grid-bg relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-6 md:px-10 md:py-8">
        <div className="slide-viewport mx-auto w-full max-w-6xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="slide-panel"
            >
              <div className="slide-content">
                <SlideRenderer slide={current} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
