import { animate, motion, useInView, useMotionValue, useMotionValueEvent } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { formatPrice, monthlyInstalment, whatsappLink } from '../data'

const monthOptions = [3, 6, 9, 12]

function AnimatedRupees({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const [shown, setShown] = useState(0)
  useMotionValueEvent(mv, 'change', (v) => setShown(Math.round(v / 10) * 10))
  useEffect(() => {
    if (!inView) return
    const controls = animate(mv, value, { duration: 0.5, ease: 'easeOut' })
    return () => controls.stop()
  }, [value, inView, mv])
  return <span ref={ref}>{formatPrice(shown)}</span>
}

export function Installments({ price, onPriceChange }: { price: number; onPriceChange: (n: number) => void }) {
  const [advance, setAdvance] = useState(30)
  const [months, setMonths] = useState(6)
  const monthly = monthlyInstalment(price, advance, months)
  const advanceAmount = Math.round((price * advance) / 100)
  const message = `Hello, my laptop budget is ${formatPrice(price)}. Please tell me about installments with ${advance}% advance over ${months} months.`

  return (
    <section id="installments" className="relative overflow-hidden border-y border-line bg-gradient-to-br from-emerald via-deep to-night text-cream">
      <div aria-hidden className="pattern-girih pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 lg:grid-cols-2 lg:gap-16 lg:px-6 lg:py-16">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center lg:text-left">
          <p className="text-xs font-medium tracking-[0.25em] text-gold uppercase sm:text-sm">Easy Installments</p>
          <p lang="ur" className="urdu mt-1 text-xl text-gold-light/90 lg:text-left">آسان اقساط، بے فکر خریداری</p>
          <h2 className="mt-1 text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">Buy now. <span className="text-gold-gradient italic">Pay monthly.</span></h2>
          <p className="mx-auto mt-3 max-w-lg font-light text-cream/75 sm:text-lg lg:mx-0">
            Buy with cash or on installments. Move the sliders to see your monthly payment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="rounded-2xl border border-gold/30 bg-night/80 p-5 text-cream shadow-2xl backdrop-blur lg:p-8"
        >
          <label className="block">
            <span className="flex justify-between text-sm font-semibold sm:text-base">
              <span>Laptop price</span>
              <span data-calc-price>{formatPrice(price)}</span>
            </span>
            <input type="range" min={22000} max={250000} step={1000} value={price} onChange={(e) => onPriceChange(Number(e.target.value))} className="mt-2 h-8 w-full" />
          </label>

          <label className="mt-3 block">
            <span className="flex justify-between text-sm font-semibold sm:text-base">
              <span>Advance ({advance}%)</span>
              <span>{formatPrice(advanceAmount)}</span>
            </span>
            <input type="range" min={20} max={60} step={5} value={advance} onChange={(e) => setAdvance(Number(e.target.value))} className="mt-2 h-8 w-full" />
          </label>

          <fieldset className="mt-3">
            <legend className="text-sm font-semibold sm:text-base">Months</legend>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {monthOptions.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={months === m}
                  onClick={() => setMonths(m)}
                  className={`min-h-12 rounded-lg font-semibold transition-colors ${months === m ? 'bg-gold-gradient text-night' : 'border border-line bg-panel hover:border-gold/60'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 rounded-xl border border-gold/25 bg-gradient-to-br from-emerald to-panel p-4 text-center text-cream">
            <p className="text-sm text-cream/70">Your monthly payment</p>
            <p className="text-gold-gradient mt-0.5 font-[family-name:var(--font-display)] text-4xl font-semibold sm:text-5xl" aria-hidden data-monthly>
              <AnimatedRupees value={monthly} />
            </p>
            <p className="sr-only" aria-live="polite">{formatPrice(monthly)} a month</p>
            <p className="mt-0.5 text-xs text-cream/55">Sample calculation. The shop confirms actual terms.</p>
          </div>

          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-gold-gradient rounded-full font-semibold text-night transition-opacity hover:opacity-90">
            <MessageCircle size={18} aria-hidden /> Send this plan on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
