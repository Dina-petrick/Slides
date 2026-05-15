import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function FlowDiagram({ steps, vertical = true }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
      }}
      className={`flex ${vertical ? 'flex-col items-stretch gap-2' : 'flex-wrap items-center justify-center gap-3'}`}
    >
      {steps.map((step, i) => (
        <div key={step.label ?? step} className="flex flex-col items-center gap-2">
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.92 },
              show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
            }}
            className="glass w-full rounded-xl px-5 py-3 text-left"
          >
            <p className="font-display text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {step.label ?? step}
            </p>
            {step.sub && (
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{step.sub}</p>
            )}
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              className="text-indigo-400"
            >
              <ChevronDown className="h-5 w-5 animate-pulse" />
            </motion.div>
          )}
        </div>
      ))}
    </motion.div>
  )
}
