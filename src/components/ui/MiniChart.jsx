import { motion } from 'framer-motion'

const bars = [42, 58, 45, 72, 68, 85, 78]

export function MiniChart() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="glass flex h-36 items-end justify-between gap-2 rounded-xl p-4"
    >
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-full max-w-8 rounded-t-md bg-gradient-to-t from-indigo-600 to-cyan-400"
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </motion.div>
  )
}

export function DonutVisual() {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="h-28 w-28"
      initial={{ rotate: -90, opacity: 0 }}
      animate={{ rotate: -90, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-700" strokeWidth="12" />
      <motion.circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        stroke="url(#donutGrad)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="301.59"
        initial={{ strokeDashoffset: 301.59 }}
        animate={{ strokeDashoffset: 75 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <defs>
        <linearGradient id="donutGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
    </motion.svg>
  )
}
