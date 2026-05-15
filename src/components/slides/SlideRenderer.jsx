import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  Download,
  Gauge,
  Layers,
  LayoutDashboard,
  Megaphone,
  MousePointerClick,
  RefreshCw,
  Rocket,
  Shield,
  Target,
  Users,
  Zap,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { AnimatedItem, AnimatedList, FadeIn, SlideTitle } from '../ui/AnimatedList'
import { FlowDiagram } from '../ui/FlowDiagram'
import { DonutVisual, MiniChart } from '../ui/MiniChart'

const iconMap = {
  building: Building2,
  megaphone: Megaphone,
  code: Code2,
  layers: Layers,
  rocket: Rocket,
  zap: Zap,
  layout: LayoutDashboard,
  users: Users,
  target: Target,
  download: Download,
  bell: Bell,
  gauge: Gauge,
}

const layerColors = {
  indigo: 'from-indigo-500/20 to-indigo-600/5 border-indigo-300/40 dark:border-indigo-500/30',
  violet: 'from-violet-500/20 to-violet-600/5 border-violet-300/40 dark:border-violet-500/30',
  cyan: 'from-cyan-500/20 to-cyan-600/5 border-cyan-300/40 dark:border-cyan-500/30',
  amber: 'from-amber-500/20 to-amber-600/5 border-amber-300/40 dark:border-amber-500/30',
  emerald: 'from-emerald-500/20 to-emerald-600/5 border-emerald-300/40 dark:border-emerald-500/30',
}

function Badge({ children }) {
  return (
    <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300">
      {children}
    </span>
  )
}

function Card({ title, text, className = '' }) {
  return (
    <div className={`glass rounded-xl p-4 ${className}`}>
      <h3 className="font-display text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
    </div>
  )
}

function BulletList({ items }) {
  return (
    <AnimatedList className="space-y-2">
      {items.map((item) => (
        <AnimatedItem
          key={item}
          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
        >
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
          {item}
        </AnimatedItem>
      ))}
    </AnimatedList>
  )
}

export function SlideRenderer({ slide }) {
  switch (slide.type) {
    case 'title':
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-full flex-col items-center justify-center text-center"
        >
          {/* <FadeIn>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Slide 1 — Title Slide
            </p>
          </FadeIn> */}
          <FadeIn delay={0.08}>
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              <span className="gradient-text">{slide.title}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              {slide.subtitle}
            </p>
          </FadeIn>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-3 text-left md:grid-cols-3"
          >
            {slide.meta.map((m) => (
              <motion.div
                key={m.label}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-xl px-4 py-3"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{m.label}</p>
                <p className="font-display text-sm font-semibold text-slate-800 dark:text-white">{m.value}</p>
              </motion.div>
            ))}
          </motion.div>
          <FadeIn delay={0.4} className="mt-8 flex flex-wrap justify-center gap-2">
            {slide.tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </FadeIn>
        </motion.div>
      )

    case 'abstract':
      return (
        <motion.div className="space-y-6">
          <SlideTitle>{slide.title}</SlideTitle>
          <FadeIn delay={0.1}>
            <p className="max-w-3xl text-slate-600 dark:text-slate-300">{slide.description}</p>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-3">
            {slide.sections.map((sec, i) => (
              <FadeIn key={sec.heading} delay={0.15 + i * 0.08} className="glass rounded-xl p-5">
                <h3 className="font-display mb-3 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {sec.heading}
                </h3>
                <BulletList items={sec.items} />
              </FadeIn>
            ))}
          </div>
        </motion.div>
      )

    case 'split':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <motion.div className="grid gap-5 lg:grid-cols-2">
            {slide.columns.map((col, ci) => (
              <FadeIn key={col.heading} delay={ci * 0.1}>
                <motion.div
                  className={`rounded-2xl border p-5 ${
                    col.icon === 'alert'
                      ? 'border-amber-200/80 bg-amber-50/50 dark:border-amber-500/20 dark:bg-amber-500/5'
                      : 'border-emerald-200/80 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-500/5'
                  }`}
                >
                  <div className="mb-4 flex items-center gap-2">
                    {col.icon === 'alert' ? (
                      <AlertTriangle className="h-5 w-5 text-amber-600" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    )}
                    <h3 className="font-display font-semibold text-slate-800 dark:text-white">
                      {col.heading}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {col.cards.map((c, i) => (
                      <motion.div
                        key={c.title}
                        initial={{ opacity: 0, x: ci ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                        className="glass rounded-lg p-3"
                      >
                        <p className="font-display text-sm font-semibold">{c.title}</p>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{c.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </motion.div>
        </motion.div>
      )

    case 'grid':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {slide.items.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-4"
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-500/20">
                  <Zap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )

    case 'audience':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slide.items.map((item, i) => {
              const Icon = iconMap[item.icon] || Users
              return (
                <FadeIn key={item.title} delay={i * 0.07}>
                  <motion.div whileHover={{ scale: 1.03 }} className="glass rounded-xl p-5 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display font-semibold">{item.title}</h3>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{item.text}</p>
                  </motion.div>
                </FadeIn>
              )
            })}
          </div>
        </motion.div>
      )

    case 'flow':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-6 lg:grid-cols-2">
            <FlowDiagram steps={slide.steps} />
            <FadeIn delay={0.35}>
              <motion.div className="glass rounded-xl p-5">
                <h3 className="font-display mb-3 font-semibold text-indigo-600 dark:text-indigo-400">
                  Features
                </h3>
                <BulletList items={slide.features} />
              </motion.div>
            </FadeIn>
          </div>
        </motion.div>
      )

    case 'architecture':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slide.layers.map((layer, i) => (
              <FadeIn key={layer.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`rounded-xl border bg-gradient-to-br p-4 ${layerColors[layer.color]}`}
                >
                  <h3 className="font-display mb-2 text-sm font-bold">{layer.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {layer.items.map((it) => (
                      <Badge key={it}>{it}</Badge>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </motion.div>
      )

    case 'sdk-flow': {
      const stepIcons = [MousePointerClick, Code2, Activity, Database, LayoutDashboard]
      const featureIcons = [Zap, Users, RefreshCw, Database]
      return (
        <motion.div className="flex h-full flex-col gap-3">
          <SlideTitle className="!text-2xl md:!text-3xl">{slide.title}</SlideTitle>
          <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-2 lg:gap-4">
            <FadeIn className="glass flex flex-col rounded-xl p-4">
              <h3 className="font-display mb-3 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                Processing Pipeline
              </h3>
              <div className="relative flex flex-1 flex-col justify-center pl-8">
                <div
                  aria-hidden
                  className="absolute top-3 bottom-3 left-[15px] w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-400"
                />
                {slide.steps.map((step, i) => {
                  const StepIcon = stepIcons[i] || Activity
                  return (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.07 }}
                      className="relative mb-2.5 flex items-center gap-3 last:mb-0"
                    >
                      <span className="absolute -left-8 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-[10px] font-bold text-white shadow-md shadow-indigo-500/30">
                        {i + 1}
                      </span>
                      <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/50">
                        <StepIcon className="h-4 w-4 shrink-0 text-indigo-500" />
                        <p className="font-display text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {step}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </FadeIn>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {slide.features.map((f, i) => {
                const FeatureIcon = featureIcons[i] || Zap
                return (
                  <FadeIn key={f.title} delay={0.12 + i * 0.06}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="glass flex h-full flex-col rounded-xl p-3 sm:p-4"
                    >
                      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-500/20">
                        <FeatureIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <h3 className="font-display text-xs font-semibold sm:text-sm">{f.title}</h3>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400 sm:text-xs">
                        {f.text}
                      </p>
                    </motion.div>
                  </FadeIn>
                )
              })}
            </div>
          </div>
        </motion.div>
      )
    }
    case 'features':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <motion.div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slide.items.map((item, i) => {
              const Icon = iconMap[item.icon] || Activity
              return (
                <FadeIn key={item.title} delay={i * 0.05}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="glass flex gap-3 rounded-xl p-4"
                  >
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 4, delay: i * 0.3 }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-500/20"
                    >
                      <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    </motion.div>
                    <motion.div>
                      <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{item.text}</p>
                    </motion.div>
                  </motion.div>
                </FadeIn>
              )
            })}
          </motion.div>
        </motion.div>
      )

    case 'detail':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-4 lg:grid-cols-3">
            <FadeIn className="glass rounded-xl p-4">
              <h3 className="font-display mb-2 text-sm font-semibold text-indigo-600">Features</h3>
              <BulletList items={slide.features} />
            </FadeIn>
            <FadeIn delay={0.1} className="glass rounded-xl p-4">
              <h3 className="font-display mb-2 text-sm font-semibold text-emerald-600">Benefits</h3>
              <BulletList items={slide.benefits} />
            </FadeIn>
            <FadeIn delay={0.2} className="glass rounded-xl p-4">
              <h3 className="font-display mb-2 text-sm font-semibold text-violet-600">Supported Events</h3>
              <BulletList items={slide.events} />
            </FadeIn>
          </div>
        </motion.div>
      )

    case 'dashboard':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <motion.div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <FadeIn className="glass rounded-xl p-4">
                <h3 className="font-display mb-2 text-sm font-semibold">Dashboard Modules</h3>
                <BulletList items={slide.modules} />
              </FadeIn>
              <FadeIn delay={0.1} className="glass rounded-xl p-4">
                <h3 className="font-display mb-2 text-sm font-semibold">Visual Reports</h3>
                <BulletList items={slide.visuals} />
              </FadeIn>
            </div>
            <div className="space-y-3">
              <MiniChart />
              <FadeIn delay={0.2} className="glass flex items-center justify-between rounded-xl p-4">
                <div>
                  <h3 className="font-display text-sm font-semibold">Benefits</h3>
                  <BulletList items={slide.benefits} />
                </div>
                <DonutVisual />
              </FadeIn>
            </div>
          </motion.div>
        </motion.div>
      )

    case 'session':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <FadeIn>
            <p className="glass rounded-xl p-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="font-display font-semibold text-slate-800 dark:text-white">
                Session Tracking:{' '}
              </span>
              {slide.tracking}
            </p>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-2">
            <FadeIn delay={0.1} className="glass rounded-xl p-4">
              <h3 className="font-display mb-2 text-sm font-semibold">Features</h3>
              <BulletList items={slide.features} />
            </FadeIn>
            <FadeIn delay={0.15} className="glass rounded-xl p-4">
              <h3 className="font-display mb-2 text-sm font-semibold">Advantages</h3>
              <BulletList items={slide.advantages} />
            </FadeIn>
          </div>
          <motion.div
            animate={{ width: ['0%', '72%'] }}
            transition={{ duration: 2, ease: 'easeOut', delay: 0.4 }}
            className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
          />
          <p className="text-center text-xs text-slate-500">Active session load — live simulation</p>
        </motion.div>
      )

    case 'analytics':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="grid gap-2 sm:grid-cols-2">
              {slide.insights.map((ins, i) => (
                <FadeIn key={ins.title} delay={i * 0.07}>
                  <motion.div whileHover={{ scale: 1.02 }} className="glass rounded-xl p-4">
                    <BarChart3 className="mb-2 h-5 w-5 text-indigo-500" />
                    <h3 className="font-display text-sm font-semibold">{ins.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{ins.text}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={0.25}>
              <div className="glass rounded-xl p-4">
                <MiniChart />
                <h3 className="font-display mt-4 mb-2 text-sm font-semibold">Business Benefits</h3>
                <BulletList items={slide.benefits} />
              </div>
            </FadeIn>
          </div>
        </motion.div>
      )

    case 'notification':
      return (
        <motion.div className="flex h-full flex-col gap-3">
          <SlideTitle className="!text-2xl md:!text-3xl">{slide.title}</SlideTitle>
          <motion.div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-2 lg:gap-4">
            <FadeIn className="glass flex flex-col rounded-xl p-4">
              <h3 className="font-display mb-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                Workflow
              </h3>
              <div className="flex flex-1 flex-col justify-center gap-1">
                {slide.flow.map((step, i) => (
                  <div key={step} className="flex flex-col items-stretch gap-1">
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                      className="rounded-lg border border-indigo-200/60 bg-indigo-50/50 px-3 py-2 dark:border-indigo-500/30 dark:bg-indigo-500/10"
                    >
                      <p className="font-display text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {step}
                      </p>
                    </motion.div>
                    {i < slide.flow.length - 1 && (
                      <span className="text-center text-xs text-indigo-400">↓</span>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>

            <div className="grid min-h-0 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <FadeIn delay={0.08} className="glass rounded-xl p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Bell className="h-5 w-5 shrink-0 text-amber-500" />
                  <h3 className="font-display text-sm font-semibold">Features</h3>
                </div>
                <BulletList items={slide.features} />
              </FadeIn>
              <FadeIn delay={0.14} className="glass rounded-xl p-4">
                <h3 className="font-display mb-2 text-sm font-semibold">Benefits</h3>
                <BulletList items={slide.benefits} />
              </FadeIn>
            </div>
          </motion.div>
        </motion.div>
      )

    case 'security':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slide.items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <motion.div whileHover={{ y: -3 }} className="glass rounded-xl p-4">
                  <Shield className="mb-2 h-5 w-5 text-indigo-500" />
                  <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.text}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </motion.div>
      )

    case 'value':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-5 lg:grid-cols-2">
            <FadeIn>
              <motion.div className="rounded-2xl border border-indigo-200/60 bg-indigo-50/40 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/5">
                <h3 className="font-display mb-3 text-lg font-semibold">For Businesses</h3>
                <motion.div className="space-y-3">
                  {slide.business.map((b) => (
                    <Card key={b.title} title={b.title} text={b.text} />
                  ))}
                </motion.div>
              </motion.div>
            </FadeIn>
            <FadeIn delay={0.12}>
              <motion.div className="rounded-2xl border border-cyan-200/60 bg-cyan-50/40 p-5 dark:border-cyan-500/20 dark:bg-cyan-500/5">
                <h3 className="font-display mb-3 text-lg font-semibold">Technical Advantages</h3>
                <motion.div className="space-y-3">
                  {slide.technical.map((t) => (
                    <Card key={t.title} title={t.title} text={t.text} />
                  ))}
                </motion.div>
              </motion.div>
            </FadeIn>
          </div>
        </motion.div>
      )

    case 'comparison':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <FadeIn>
            <div className="glass overflow-hidden rounded-xl">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-800/50">
                    <th className="px-4 py-3 font-display font-semibold">System</th>
                    <th className="px-4 py-3 font-display font-semibold">Limitations</th>
                  </tr>
                </thead>
                <tbody>
                  {slide.table.map((row, i) => (
                    <motion.tr
                      key={row.system}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="border-b border-slate-100 last:border-0 dark:border-slate-800"
                    >
                      <td className="px-4 py-3 font-medium">{row.system}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.limitation}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h3 className="font-display mb-3 text-lg font-semibold">Our System Advantages</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {slide.advantages.map((a) => (
                <Card key={a.title} title={a.title} text={a.text} />
              ))}
            </div>
          </FadeIn>
        </motion.div>
      )

    case 'conclusion':
      return (
        <motion.div className="space-y-5">
          <SlideTitle>{slide.title}</SlideTitle>
          <div className="grid gap-5 lg:grid-cols-2">
            <FadeIn className="glass rounded-xl p-5">
              <h3 className="font-display mb-3 font-semibold text-emerald-600 dark:text-emerald-400">
                Project Success
              </h3>
              <BulletList items={slide.success} />
            </FadeIn>
            <FadeIn delay={0.12}>
              <h3 className="font-display mb-3 font-semibold text-violet-600 dark:text-violet-400">
                Future Enhancements
              </h3>
              <div className="space-y-2">
                {slide.future.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="glass rounded-lg p-3"
                  >
                    <p className="font-display text-sm font-semibold">{f.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{f.text}</p>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </motion.div>
      )

    case 'thanks':
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex h-full flex-col items-center justify-center text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-white shadow-xl shadow-indigo-500/30"
          >
            <span className="font-display text-3xl font-bold">✓</span>
          </motion.div>
          <h1 className="font-display text-5xl font-extrabold md:text-6xl">
            <span className="gradient-text">{slide.title}</span>
          </h1>
          <p className="mt-4 text-xl text-slate-600 dark:text-slate-300">{slide.subtitle}</p>
        </motion.div>
      )

    default:
      return null
  }
}
