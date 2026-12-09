import { AnimatePresence, motion } from 'motion/react'
import { MessageCircle, ShoppingCart, Trash2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { formatPrice, laptops, whatsappLink } from '../data'
import { LaptopArt } from './shared'

export function CartDrawer({ cart, setCart, onClose }: {
  cart: string[]
  setCart: React.Dispatch<React.SetStateAction<string[]>>
  onClose: () => void
}) {
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const items = laptops.filter((l) => cart.includes(l.id))
  const total = items.reduce((sum, l) => sum + l.price, 0)
  const message = `Hello, I would like to order:\n${items.map((l) => `- ${l.brand} ${l.model} (${formatPrice(l.price)})`).join('\n')}\nTotal: ${formatPrice(total)}\nPlease confirm stock and final price.`

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const all = panel.current.querySelectorAll<HTMLElement>('a[href], button')
      const first = all[0]
      const last = all[all.length - 1]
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

  return (
    <div className="fixed inset-0 z-50">
      <motion.div aria-hidden className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 340, damping: 36 }}
        className="absolute inset-y-0 right-0 flex w-[92vw] max-w-md flex-col bg-panel"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line bg-night px-4 text-cream">
          <h2 className="font-semibold">Your Cart ({items.length})</h2>
          <button ref={closeBtn} type="button" aria-label="Close cart" onClick={onClose} className="grid size-11 place-items-center">
            <X size={22} aria-hidden />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <ShoppingCart size={44} aria-hidden className="text-slate" />
            <p className="mt-3 text-lg font-semibold">Your cart is empty</p>
            <p className="mt-1 text-sm text-slate">Add a laptop to send your order to the shop on WhatsApp.</p>
            <a href="#new-arrivals" onClick={onClose} className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-gold-gradient px-6 font-semibold text-night">See new arrivals</a>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-4">
              <AnimatePresence initial={false}>
                {items.map((l) => (
                  <motion.li key={l.id} exit={{ opacity: 0, x: 40 }} className="flex items-center gap-3 py-3">
                    <span className="w-20 shrink-0"><LaptopArt laptop={l} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-snug font-semibold">{l.brand} {l.model}</span>
                      <span className="block text-sm font-semibold text-gold">{formatPrice(l.price)}</span>
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${l.model}`}
                      onClick={() => setCart((c) => c.filter((id) => id !== l.id))}
                      className="grid size-11 shrink-0 place-items-center text-slate hover:text-cream"
                    >
                      <Trash2 size={18} aria-hidden />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="shrink-0 border-t border-line p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <p className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span data-cart-total>{formatPrice(total)}</span>
              </p>
              <p className="mt-0.5 text-xs text-slate">Sample prices. The shop confirms stock and the final price.</p>
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold-gradient font-semibold text-night hover:bg-gold-deep">
                <MessageCircle size={18} aria-hidden /> Order on WhatsApp
              </a>
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
