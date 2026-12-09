import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ChevronDown, Heart, Home, LayoutGrid, Menu, Phone, Play, Search, ShoppingCart, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { brands, shop, useLabels, type Use } from '../data'
import type { Filters } from '../store'

type GoShop = (partial?: Partial<Filters>, focusSearch?: boolean) => void

const pageLinks = [
  { href: '#top', label: 'Home' },
  { href: '#new-arrivals', label: 'New Arrivals' },
  { href: '#sale', label: 'Sale' },
  { href: '#shop', label: 'Shop' },
  { href: '#installments', label: 'Installments' },
  { href: '#videos', label: 'Videos' },
  { href: '#visit', label: 'Contact' },
]

const messages = [
  '100+ laptop models in one shop',
  'Cash or easy installments',
  '4th to 12th Generation',
  'Regal Trade Square, Saddar, Karachi',
  'Demo store: stock and prices are sample data',
]

export function Announcement() {
  return (
    <div className="bg-gold-gradient overflow-hidden py-2 text-xs font-medium tracking-wide text-night sm:text-sm" aria-label="Store announcements">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {[...messages, ...messages].map((m, i) => (
              <li key={i} className="flex items-center whitespace-nowrap">
                <span className="px-5">{m}</span>
                <span aria-hidden className="size-1.5 rotate-45 bg-night/60" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export function Logo({ className = 'h-8' }: { className?: string }) {
  return (
    <span className="inline-block px-0.5 py-1">
      <img src="brand/logo-wordmark.jpg" alt="Rohaan Laptops" className={`${className} w-auto mix-blend-screen`} />
    </span>
  )
}

function CountBadge({ count }: { count: number }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-gold text-[0.68rem] font-semibold text-night"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

function CategoryLinks({ onPick }: { onPick: (partial: Partial<Filters>) => void }) {
  return (
    <>
      <p className="px-4 pt-3 pb-1 text-xs font-semibold tracking-wide text-slate uppercase">By use</p>
      {(Object.keys(useLabels) as Use[]).map((u) => (
        <button key={u} type="button" onClick={() => onPick({ use: u })} className="block min-h-11 w-full px-4 text-left text-sm font-medium text-cream hover:bg-gold-tint">
          {useLabels[u]}
        </button>
      ))}
      <p className="border-t border-line px-4 pt-3 pb-1 text-xs font-semibold tracking-wide text-slate uppercase">By brand</p>
      <div className="grid grid-cols-2">
        {brands.map((b) => (
          <button key={b} type="button" onClick={() => onPick({ brand: b })} className="min-h-11 px-4 text-left text-sm font-medium text-cream hover:bg-gold-tint">
            {b}
          </button>
        ))}
      </div>
    </>
  )
}

export function Header({ query, cartCount, wishCount, onSearch, onSubmitSearch, onShop, onCart }: {
  query: string
  cartCount: number
  wishCount: number
  onSearch: (q: string) => void
  onSubmitSearch: () => void
  onShop: GoShop
  onCart: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  useEffect(() => {
    const open = () => setMenuOpen(true)
    window.addEventListener('rohaan:open-menu', open)
    return () => window.removeEventListener('rohaan:open-menu', open)
  }, [])

  useEffect(() => {
    if (!menuOpen && !catOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); setCatOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, catOpen])

  const pick = (partial: Partial<Filters>) => {
    setMenuOpen(false)
    setCatOpen(false)
    onShop(partial)
  }

  return (
    <>
      <header id="top" className="sticky top-0 z-40 border-b border-line bg-night/90 backdrop-blur-md lg:static">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-24 lg:px-6">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="grid size-11 place-items-center lg:hidden"
          >
            <Menu size={24} aria-hidden />
          </button>

          <a href="#top" aria-label="Rohaan Laptops home">
            <Logo className="h-7 lg:h-10" />
          </a>

          <form
            role="search"
            className="relative hidden max-w-xl flex-1 lg:block"
            onSubmit={(e) => { e.preventDefault(); onSubmitSearch() }}
          >
            <label htmlFor="header-search" className="sr-only">Search laptops</label>
            <input
              id="header-search"
              type="search"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search the store"
              className="h-12 w-full rounded-full border border-line bg-panel pr-14 pl-6 text-sm text-cream placeholder:text-slate/70 shadow-card focus:border-gold focus:outline-none"
            />
            <button type="submit" aria-label="Search" className="absolute top-0 right-1 grid size-12 place-items-center text-cream hover:text-gold">
              <Search size={20} aria-hidden />
            </button>
          </form>

          <div className="flex items-center gap-1 lg:gap-5">
            <button
              type="button"
              onClick={() => onShop({ saved: true })}
              aria-label={`Wishlist, ${wishCount} saved`}
              className="relative hidden flex-col items-center gap-0.5 text-xs font-medium hover:text-gold lg:flex"
            >
              <span className="relative"><Heart size={24} aria-hidden /><CountBadge count={wishCount} /></span>
              Wishlist
            </button>
            <button
              type="button"
              onClick={onCart}
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              className="relative grid size-11 place-items-center hover:text-gold lg:flex lg:size-auto lg:flex-col lg:gap-0.5 lg:text-xs lg:font-medium"
            >
              <span className="relative"><ShoppingCart size={24} aria-hidden /><CountBadge count={cartCount} /></span>
              <span className="hidden lg:block">Cart</span>
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-line bg-deep text-cream">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-sm font-semibold lg:px-6">
          <a href={`tel:${shop.phoneTel}`} className="inline-flex min-h-10 items-center gap-2 hover:text-gold">
            <Phone size={15} aria-hidden /> {shop.phoneDisplay}
          </a>
          <a href={shop.youtubeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 hover:text-gold">
            <span className="grid size-6 place-items-center rounded-full bg-gold text-night"><Play size={11} aria-hidden className="fill-current" /></span>
            YouTube
          </a>
        </div>
      </div>

      <nav aria-label="Main" className="sticky top-0 z-40 hidden border-b border-line bg-night/90 text-cream backdrop-blur-md lg:block">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-6">
          <div className="relative">
            <button
              type="button"
              aria-expanded={catOpen}
              onClick={() => setCatOpen((v) => !v)}
              className="flex h-14 items-center gap-2 border-r border-line pr-6 text-sm font-semibold tracking-[0.18em] text-gold"
            >
              <LayoutGrid size={18} aria-hidden /> CATEGORIES
              <ChevronDown size={16} aria-hidden className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 z-50 w-72 rounded-b-xl border border-line bg-panel pb-2 shadow-2xl"
                >
                  <CategoryLinks onPick={pick} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {pageLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-cream/85 underline-offset-8 transition-colors hover:text-gold">{l.label}</a>
          ))}
        </div>
        <motion.div aria-hidden style={{ scaleX }} className="h-0.5 origin-left bg-gold" />
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
            <motion.nav
              aria-label="Mobile"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 36 }}
              className="absolute inset-y-0 left-0 w-[84vw] max-w-sm overflow-y-auto bg-panel pb-8"
            >
              <div className="flex h-16 items-center justify-between bg-gold-gradient px-4 text-night">
                <span className="font-semibold">Menu</span>
                <button type="button" autoFocus aria-label="Close menu" onClick={() => setMenuOpen(false)} className="grid size-11 place-items-center">
                  <X size={22} aria-hidden />
                </button>
              </div>
              {pageLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center border-b border-line px-4 font-semibold">
                  {l.label}
                </a>
              ))}
              <CategoryLinks onPick={pick} />
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

export function MobileNav({ cartCount, onShop, onCart }: { cartCount: number; onShop: GoShop; onCart: () => void }) {
  const item = 'flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-medium text-cream/80'
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-night/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid grid-cols-5">
        <a href="#top" className={item}><Home size={20} aria-hidden /> Home</a>
        <button type="button" className={item} onClick={() => onShop({}, true)}><Search size={20} aria-hidden /> Search</button>
        <button type="button" className={item} onClick={() => window.dispatchEvent(new Event('rohaan:open-menu'))}><LayoutGrid size={20} aria-hidden /> Categories</button>
        <a href={`tel:${shop.phoneTel}`} className={item}><Phone size={20} aria-hidden /> Call</a>
        <button type="button" className={item} onClick={onCart}>
          <span className="relative"><ShoppingCart size={20} aria-hidden /><CountBadge count={cartCount} /></span> Cart
        </button>
      </div>
    </nav>
  )
}

export function Toast({ toast, onDone }: { toast: { id: number; text: string } | null; onDone: () => void }) {
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(onDone, 2400)
    return () => window.clearTimeout(t)
  }, [toast, onDone])

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[45] flex justify-center px-4 lg:bottom-6">
      <AnimatePresence>
        {toast && (
          <motion.p
            key={toast.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="rounded-full border border-gold/40 bg-panel px-5 py-2.5 text-center text-sm font-medium text-cream shadow-lg"
          >
            {toast.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Footer({ onShop }: { onShop: GoShop }) {
  const link = 'block py-1.5 text-sm text-cream/70 transition-colors hover:text-gold text-left'
  return (
    <footer className="relative border-t border-line bg-deep pb-16 text-cream lg:pb-0">
      <div aria-hidden className="pattern-girih pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div>
          <img src="brand/logo-mark.jpg" alt="Rohaan Laptops logo" loading="lazy" className="w-40 mix-blend-screen" />
          <p className="mt-3 text-sm leading-relaxed text-cream/70">{shop.addressLine1}, {shop.addressLine2}</p>
          <p lang="ur" className="urdu mt-2 text-left text-lg text-gold-light/80">اعتماد کا دوسرا نام</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gold">Pages</h3>
          <div className="mt-2">
            {pageLinks.slice(1).map((l) => <a key={l.href} href={l.href} className={link}>{l.label}</a>)}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gold">Categories</h3>
          <div className="mt-2">
            {(Object.keys(useLabels) as Use[]).map((u) => (
              <button key={u} type="button" className={link} onClick={() => onShop({ use: u })}>{useLabels[u]}</button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gold">Brands</h3>
          <div className="mt-2 grid grid-cols-2">
            {brands.map((b) => <button key={b} type="button" className={link} onClick={() => onShop({ brand: b })}>{b}</button>)}
          </div>
        </div>
      </div>
      <div className="relative border-t border-line">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs leading-relaxed text-cream/55 lg:px-6">
          Concept demo. Stock, prices and installment figures are sample data. The name, logo, address and videos come from the Rohaan Laptops YouTube channel.
        </p>
      </div>
    </footer>
  )
}
