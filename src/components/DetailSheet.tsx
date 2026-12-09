import { motion, useDragControls } from 'motion/react'
import { Calculator, Check, Cpu, Gamepad2, HardDrive, MemoryStick, MessageCircle, Monitor, Phone, ShoppingCart, X, Zap } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { formatPrice, monthlyInstalment, shop, whatsappLink, type Laptop } from '../data'
import { LaptopArt } from './shared'

export function DetailSheet({ laptop, inCart, onAdd, onClose, onPlan }: {
  laptop: Laptop
  inCart: boolean
  onAdd: (l: Laptop) => void
  onClose: () => void
  onPlan: (l: Laptop) => void
}) {
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const drag = useDragControls()

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const items = panel.current.querySelectorAll<HTMLElement>('a[href], button')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [onClose])

  const specs = [
    { icon: Cpu, label: 'Processor', value: laptop.cpu },
    { icon: MemoryStick, label: 'RAM', value: laptop.ram },
    { icon: HardDrive, label: 'Storage', value: laptop.storage },
    { icon: Zap, label: 'Graphics', value: laptop.gpu },
    { icon: Monitor, label: 'Screen', value: laptop.screen },
    ...(laptop.games ? [{ icon: Gamepad2, label: 'Games', value: laptop.games }] : []),
  ]
  const message = `Hello, is the ${laptop.brand} ${laptop.model} (${laptop.cpu}, ${laptop.ram}) available? What is the final price?`

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <motion.div aria-hidden className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={`${laptop.brand} ${laptop.model}`}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, info) => { if (info.offset.y > 110) onClose() }}
        className="relative flex max-h-[90svh] w-full max-w-3xl flex-col rounded-t-3xl bg-panel sm:rounded-3xl"
      >
        <div aria-hidden onPointerDown={(e) => drag.start(e)} className="flex h-7 shrink-0 cursor-grab touch-none items-center justify-center sm:hidden">
          <span className="h-1 w-12 rounded-full bg-line" />
        </div>
        <button ref={closeBtn} type="button" aria-label="Close" onClick={onClose} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-deep hover:bg-gold-tint">
          <X size={20} aria-hidden />
        </button>

        <div className="min-h-0 overflow-y-auto px-5 pb-4 sm:p-8 sm:pb-4">
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-2 sm:gap-8">
            <div className="sm:pt-2">
              <LaptopArt laptop={laptop} />
              <p className="mt-1 text-center text-[0.68rem] leading-tight text-slate sm:text-xs">Illustration. Real photos will come from the shop.</p>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gold">{laptop.brand}</p>
              <h3 className="pr-10 text-xl leading-tight font-semibold sm:text-3xl">{laptop.model}</h3>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 sm:mt-2">
                {laptop.oldPrice && <s className="text-sm text-slate">{formatPrice(laptop.oldPrice)}</s>}
                <span className="text-xl font-semibold text-gold sm:text-3xl">{formatPrice(laptop.price)}</span>
              </p>
              <p className="text-xs text-slate sm:text-sm">Sample price. About {formatPrice(monthlyInstalment(laptop.price, 30, 12))} a month on installments.</p>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-2">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-lg bg-deep p-3">
                <Icon size={18} aria-hidden className="shrink-0 text-gold" />
                <div>
                  <dt className="text-xs text-slate">{label}</dt>
                  <dd className="text-sm font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-line p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-8 sm:py-4">
          {!laptop.soldOut && (
            <button
              type="button"
              onClick={() => onAdd(laptop)}
              className={`col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg font-semibold ${inCart ? 'bg-gold-tint text-gold-light' : 'bg-gold-gradient text-night hover:opacity-90'}`}
            >
              {inCart ? <><Check size={18} aria-hidden /> In cart</> : <><ShoppingCart size={18} aria-hidden /> Add to cart</>}
            </button>
          )}
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-gold/40 bg-panel px-2 text-sm font-semibold text-gold-light hover:bg-gold/10 sm:text-base">
            <MessageCircle size={18} aria-hidden /> WhatsApp
          </a>
          <a href={`tel:${shop.phoneTel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-gold/40 bg-panel px-2 text-sm font-semibold text-gold-light hover:bg-gold/10 sm:text-base">
            <Phone size={18} aria-hidden /> Call
          </a>
          <button type="button" onClick={() => onPlan(laptop)} className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line text-sm font-semibold hover:border-gold">
            <Calculator size={17} aria-hidden /> Plan installments
          </button>
        </div>
      </motion.div>
    </div>
  )
}
