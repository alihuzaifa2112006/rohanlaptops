import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useMemo, useState } from 'react'
import { BrandTiles } from './components/BrandTiles'
import { CartDrawer } from './components/CartDrawer'
import { DetailSheet } from './components/DetailSheet'
import { Finder } from './components/Finder'
import { Announcement, Footer, Header, MobileNav, Toast } from './components/Layout'
import { HeroSlider } from './components/HeroSlider'
import { Installments } from './components/Installments'
import { ProductSection, Shop } from './components/Products'
import { Videos } from './components/Videos'
import { Visit } from './components/Visit'
import { WhyUs } from './components/WhyUs'
import { laptops, type Laptop } from './data'
import { emptyFilters, usePersisted, type Filters } from './store'

const newArrivals = laptops.filter((l) => l.isNew).slice(0, 8)
const onSale = laptops.filter((l) => l.oldPrice).slice(0, 4)

export default function App() {
  const [selected, setSelected] = useState<Laptop | null>(null)
  const [calcPrice, setCalcPrice] = useState(65000)
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = usePersisted<string[]>('rohaan-cart', [])
  const [wishlist, setWishlist] = usePersisted<string[]>('rohaan-wishlist', [])
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  const addToCart = useCallback((laptop: Laptop) => {
    setCart((c) => (c.includes(laptop.id) ? c : [...c, laptop.id]))
    setToast({ id: Date.now(), text: `${laptop.brand} ${laptop.model} added to cart` })
  }, [setCart])

  const toggleWish = useCallback((laptop: Laptop) => {
    setWishlist((w) => (w.includes(laptop.id) ? w.filter((x) => x !== laptop.id) : [...w, laptop.id]))
  }, [setWishlist])

  const goShop = useCallback((partial: Partial<Filters> = {}, focusSearch = false) => {
    setFilters({ ...emptyFilters, ...partial })
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView()
      if (focusSearch) document.getElementById('shop-search')?.focus({ preventScroll: true })
    }, 30)
  }, [])

  const planInstallments = useCallback((laptop: Laptop) => {
    setCalcPrice(laptop.price)
    setSelected(null)
    window.setTimeout(() => document.getElementById('installments')?.scrollIntoView(), 60)
  }, [])

  const products = useMemo(() => ({
    onOpen: setSelected,
    onAdd: addToCart,
    onWish: toggleWish,
    wishlist,
    cart,
  }), [addToCart, toggleWish, wishlist, cart])

  return (
    <MotionConfig reducedMotion="user">
      <Announcement />
      <Header
        query={filters.query}
        cartCount={cart.length}
        wishCount={wishlist.length}
        onSearch={(query) => setFilters((f) => ({ ...f, query, saved: false }))}
        onSubmitSearch={() => document.getElementById('shop')?.scrollIntoView()}
        onShop={goShop}
        onCart={() => setCartOpen(true)}
      />
      <main className="overflow-x-clip pb-16 lg:pb-0">
        <HeroSlider onShop={goShop} />
        <BrandTiles onShop={goShop} />
        <ProductSection id="new-arrivals" title="New Arrivals" items={newArrivals} {...products} />
        <ProductSection id="sale" title="On Sale" tinted={false} items={onSale} {...products} />
        <Finder {...products} />
        <Shop filters={filters} setFilters={setFilters} {...products} />
        <Installments price={calcPrice} onPriceChange={setCalcPrice} />
        <Videos />
        <WhyUs />
        <Visit />
      </main>
      <Footer onShop={goShop} />
      <MobileNav cartCount={cart.length} onShop={goShop} onCart={() => setCartOpen(true)} />
      <Toast toast={toast} onDone={() => setToast(null)} />
      <AnimatePresence>
        {selected && (
          <DetailSheet
            key={selected.id}
            laptop={selected}
            inCart={cart.includes(selected.id)}
            onAdd={addToCart}
            onClose={() => setSelected(null)}
            onPlan={planInstallments}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {cartOpen && <CartDrawer cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
