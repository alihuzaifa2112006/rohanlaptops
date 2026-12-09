import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Briefcase, Gamepad2, GraduationCap, PenTool, RotateCcw, type LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { budgets, laptops, useLabels, useOptions, type Laptop, type Use } from '../data'
import { ProductCard, type ProductActions } from './Products'
import { SectionTitle } from './shared'

const icons: Record<Use, LucideIcon> = {
  student: GraduationCap,
  business: Briefcase,
  gaming: Gamepad2,
  graphics: PenTool,
}

const slide = {
  initial: { opacity: 0, x: 36 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -36 },
  transition: { duration: 0.25 },
}

export function Finder(actions: ProductActions) {
  const [use, setUse] = useState<Use | null>(null)
  const [budget, setBudget] = useState<string | null>(null)
  const step = !use ? 0 : !budget ? 1 : 2

  const matches = useMemo(() => {
    if (!use || !budget) return { list: [] as Laptop[], exact: false }
    const b = budgets.find((x) => x.id === budget)!
    const forUse = laptops.filter((l) => l.uses.includes(use) && !l.soldOut)
    const exact = forUse.filter((l) => l.price >= b.min && l.price < b.max)
    if (exact.length) return { list: exact.slice(0, 4), exact: true }
    // Nothing fits this budget, so show the closest prices for the same kind of work.
    const target = b.max === Infinity ? b.min : (b.min + b.max) / 2
    const nearest = [...forUse].sort((x, y) => Math.abs(x.price - target) - Math.abs(y.price - target))
    return { list: nearest.slice(0, 4), exact: false }
  }, [use, budget])

  const optionClass = 'min-h-20 rounded-xl border border-line bg-night/60 p-3 text-left transition-colors hover:border-gold lg:p-4'

  return (
    <section id="finder" className="bg-night py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle urdu="اپنا لیپ ٹاپ تلاش کریں">Find Your Laptop</SectionTitle>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate sm:text-base">
          Not sure about specs? Answer two quick questions and see what fits.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-emerald/60 to-panel p-4 lg:p-8">
          <div className="mb-5 flex gap-2" role="progressbar" aria-label="Finder progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-gold/15">
                <motion.span className="block h-full origin-left bg-gold" initial={false} animate={{ scaleX: step >= i ? 1 : 0 }} />
              </span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="use" {...slide}>
                <h3 className="text-lg font-semibold sm:text-xl">What will you use it for?</h3>
                <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {useOptions.map(({ id, hint }) => {
                    const Icon = icons[id]
                    return (
                      <motion.button key={id} type="button" whileTap={{ scale: 0.97 }} whileHover={{ y: -3 }} onClick={() => setUse(id)} className={optionClass}>
                        <Icon size={24} aria-hidden className="text-gold" />
                        <span className="mt-1.5 block text-sm font-semibold sm:text-base">{useLabels[id]}</span>
                        <span className="block text-xs text-slate sm:text-sm">{hint}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="budget" {...slide}>
                <button type="button" onClick={() => setUse(null)} className="mb-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-light">
                  <ArrowLeft size={16} aria-hidden /> Back
                </button>
                <h3 className="text-lg font-semibold sm:text-xl">What is your budget?</h3>
                <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {budgets.map((b) => (
                    <motion.button key={b.id} type="button" whileTap={{ scale: 0.97 }} whileHover={{ y: -3 }} onClick={() => setBudget(b.id)} className={optionClass}>
                      <span className="block text-sm font-semibold text-gold-light sm:text-base">{b.label}</span>
                      <span className="mt-1 block text-xs text-slate sm:text-sm">{b.hint}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="result" {...slide}>
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h3 className="text-lg font-semibold sm:text-xl">{matches.exact ? 'Best matches for you' : 'Closest matches to your budget'}</h3>
                  <button type="button" onClick={() => { setUse(null); setBudget(null) }} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-light">
                    <RotateCcw size={15} aria-hidden /> Start over
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
                  {matches.list.map((l, i) => (
                    <motion.div key={l.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                      <ProductCard laptop={l} {...actions} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
