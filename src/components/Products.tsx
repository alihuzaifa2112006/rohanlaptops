import { AnimatePresence, motion } from 'motion/react'
import { Bell, Check, Heart, MessageCircle, Search, ShoppingCart } from 'lucide-react'
import { useMemo, useState } from 'react'
import { brands, discount, formatPrice, genRanges, laptops, useLabels, whatsappLink, type Laptop, type Use } from '../data'
import { emptyFilters, type Filters } from '../store'
import { LaptopArt, SectionTitle } from './shared'

export type ProductActions = {
  onOpen: (l: Laptop) => void
  onAdd: (l: Laptop) => void
  onWish: (l: Laptop) => void
  wishlist: string[]
  cart: string[]
}

export function ProductCard({ laptop, onOpen, onAdd, onWish, wishlist, cart }: { laptop: Laptop } & ProductActions) {
  const saved = wishlist.includes(laptop.id)
  const inCart = cart.includes(laptop.id)
  const off = discount(laptop)

  return (
    <motion.article
      data-product={laptop.id}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="relative flex h-full flex-col rounded-2xl border border-line bg-gradient-to-b from-panel to-deep p-3 shadow-card transition-shadow hover:shadow-lift sm:p-4"
    >
      <div className="absolute top-2 left-2 z-10 flex flex-col items-start gap-1">
        {laptop.isNew && <span className="rounded bg-gold-gradient px-1.5 py-0.5 text-[0.65rem] font-semibold text-night">New</span>}
        {off > 0 && <span className="rounded border border-gold/50 bg-night px-1.5 py-0.5 text-[0.65rem] font-semibold text-gold">-{off}%</span>}
        {laptop.soldOut && <span className="rounded bg-slate/30 px-1.5 py-0.5 text-[0.65rem] font-semibold text-cream">Sold out</span>}
      </div>
      <motion.button
        type="button"
        aria-label={saved ? `Remove ${laptop.model} from wishlist` : `Save ${laptop.model} to wishlist`}
        aria-pressed={saved}
        whileTap={{ scale: 1.3 }}
        onClick={() => onWish(laptop)}
        className="absolute top-0.5 right-0.5 z-10 grid size-11 place-items-center"
      >
        <Heart size={20} aria-hidden className={saved ? 'fill-gold text-gold' : 'text-slate'} />
      </motion.button>

      <button type="button" onClick={() => onOpen(laptop)} className="flex flex-1 flex-col text-left" aria-label={`View ${laptop.brand} ${laptop.model}`}>
        <span className={`block overflow-hidden px-1 pt-6 ${laptop.soldOut ? 'opacity-50' : ''}`}>
          <span className="block transition-transform duration-500 hover:scale-105"><LaptopArt laptop={laptop} /></span>
        </span>
        <span className="mt-2 line-clamp-2 text-sm leading-snug font-medium text-cream sm:text-base">
          {laptop.brand} {laptop.model}, {laptop.cpu}, {laptop.ram}, {laptop.storage}
        </span>
        <span className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          {laptop.oldPrice && <s className="text-xs font-medium text-slate sm:text-sm">{formatPrice(laptop.oldPrice)}</s>}
          <span className="text-base font-semibold text-gold sm:text-lg">{formatPrice(laptop.price)}</span>
        </span>
      </button>

      {laptop.soldOut ? (
        <a
          href={whatsappLink(`Hello, please notify me when the ${laptop.brand} ${laptop.model} is back in stock.`)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-gold/40 bg-panel text-xs font-semibold text-gold-light uppercase sm:text-sm"
        >
          <Bell size={15} aria-hidden /> Notify me
        </a>
      ) : (
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => onAdd(laptop)}
          className={`mt-3 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold uppercase transition-colors sm:text-sm ${
            inCart ? 'bg-gold-tint text-gold-light' : 'bg-gold-gradient text-night hover:opacity-90'
          }`}
        >
          {inCart ? <><Check size={15} aria-hidden /> In cart</> : <><ShoppingCart size={15} aria-hidden /> Add to cart</>}
        </motion.button>
      )}
    </motion.article>
  )
}

const urduTitles: Record<string, string> = { 'New Arrivals': 'نئی آمد', 'On Sale': 'خصوصی رعایت' }

export function ProductSection({ id, title, items, tinted = true, ...actions }: {
  id: string
  title: string
  items: Laptop[]
  tinted?: boolean
} & ProductActions) {
  return (
    <section id={id} className={`py-10 lg:py-14 ${tinted ? 'bg-deep' : 'bg-night'}`}>
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle urdu={urduTitles[title]}>{title}</SectionTitle>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-8 lg:grid-cols-4 lg:gap-5">
          {items.map((l, i) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
            >
              <ProductCard laptop={l} {...actions} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const PAGE = 8
const selectClass = 'min-h-11 w-full rounded-lg border border-line bg-panel px-2 text-sm font-medium text-cream focus:border-gold focus:outline-none'

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
        active ? 'border-gold bg-gold text-night' : 'border-line bg-panel text-cream hover:border-gold'
      }`}
    >
      {children}
    </button>
  )
}

export function Shop({ filters, setFilters, ...actions }: {
  filters: Filters
  setFilters: React.Dispatch<React.SetStateAction<Filters>>
} & ProductActions) {
  const [visible, setVisible] = useState(PAGE)
  const set = (partial: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...partial }))
    setVisible(PAGE)
  }

  const list = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    const range = genRanges.find((g) => g.id === filters.gen)!
    return laptops
      .filter((l) => (filters.use === 'all' || l.uses.includes(filters.use as Use)) && (filters.brand === 'all' || l.brand === filters.brand) && range.test(l.gen))
      .filter((l) => !filters.saved || actions.wishlist.includes(l.id))
      .filter((l) => !q || `${l.brand} ${l.model} ${l.cpu} ${l.gpu}`.toLowerCase().includes(q))
      .sort((a, b) => (filters.sort === 'low' ? a.price - b.price : b.price - a.price))
  }, [filters, actions.wishlist])

  return (
    <section id="shop" className="bg-deep py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle urdu="تمام لیپ ٹاپس">Shop All Laptops</SectionTitle>

        <div className="mt-6 rounded-xl border border-line bg-panel p-3 shadow-card lg:p-4">
          <label className="relative block">
            <span className="sr-only">Search laptops</span>
            <Search size={18} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-slate" />
            <input
              id="shop-search"
              type="search"
              value={filters.query}
              onChange={(e) => set({ query: e.target.value })}
              placeholder="Search Dell, i7, GTX 1650..."
              className="min-h-11 w-full rounded-lg border border-line pr-3 pl-10 text-base focus:border-gold focus:outline-none"
            />
          </label>
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
            <Chip active={filters.use === 'all' && !filters.saved} onClick={() => set({ use: 'all', saved: false })}>All</Chip>
            {(Object.keys(useLabels) as Use[]).map((u) => (
              <Chip key={u} active={filters.use === u} onClick={() => set({ use: u, saved: false })}>{useLabels[u]}</Chip>
            ))}
            <Chip active={filters.saved} onClick={() => set({ saved: !filters.saved })}>Saved ({actions.wishlist.length})</Chip>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <label>
              <span className="sr-only">Brand</span>
              <select aria-label="Brand" value={filters.brand} onChange={(e) => set({ brand: e.target.value })} className={selectClass}>
                <option value="all">All brands</option>
                {brands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">Generation</span>
              <select aria-label="Generation" value={filters.gen} onChange={(e) => set({ gen: e.target.value })} className={selectClass}>
                {genRanges.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
              </select>
            </label>
            <label className="col-span-2 sm:col-span-1">
              <span className="sr-only">Sort</span>
              <select aria-label="Sort" value={filters.sort} onChange={(e) => set({ sort: e.target.value })} className={selectClass}>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>

        <p className="mt-4 text-sm font-medium text-slate" aria-live="polite">{list.length} {list.length === 1 ? 'laptop' : 'laptops'} found</p>

        {list.length === 0 ? (
          <div className="mt-3 rounded-xl border border-line bg-panel p-8 text-center shadow-card">
            <p className="text-lg font-semibold">No laptops match this search</p>
            <p className="mt-1 text-sm text-slate">Clear the filters, or ask the shop. There are 100+ models in store.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => { setFilters(emptyFilters); setVisible(PAGE) }} className="min-h-11 rounded-lg bg-gold-gradient px-5 font-semibold text-night">Clear filters</button>
              <a
                href={whatsappLink(`Hello, do you have this laptop: ${filters.query}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gold/40 bg-panel px-5 font-semibold text-gold-light hover:bg-gold/10"
              >
                <MessageCircle size={17} aria-hidden /> Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <motion.div layout className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.slice(0, visible).map((l) => (
                <motion.div
                  key={l.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22 }}
                >
                  <ProductCard laptop={l} {...actions} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {visible < list.length && (
          <div className="mt-6 text-center">
            <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="min-h-12 rounded-lg border border-gold/50 bg-transparent px-8 font-semibold text-gold-light transition-colors hover:bg-gold/10">
              Load more ({list.length - visible})
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
