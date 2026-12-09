import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { brands, laptops } from '../data'
import type { Filters } from '../store'
import { LaptopArt, SectionTitle } from './shared'

const tones = [
  'from-emerald to-panel',
  'from-[#2a2414] to-panel',
  'from-charcoal to-night',
  'from-[#2a2414] to-panel',
  'from-emerald to-panel',
  'from-charcoal to-night',
]

export function BrandTiles({ onShop }: { onShop: (partial?: Partial<Filters>) => void }) {
  return (
    <section aria-label="Shop by brand" className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
      <SectionTitle urdu="اپنا پسندیدہ برانڈ چنیں">Shop by Brand</SectionTitle>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-10 lg:gap-5">
        {brands.map((brand, i) => {
          const sample = laptops.find((l) => l.brand === brand)!
          return (
            <motion.button
              key={brand}
              type="button"
              onClick={() => onShop({ brand })}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              whileHover="hover"
              className={`group relative flex h-44 flex-col items-start justify-start overflow-hidden rounded-2xl border border-line bg-gradient-to-br p-4 text-left text-cream transition-colors hover:border-gold/60 sm:h-56 lg:h-64 lg:p-6 ${tones[i]}`}
            >
              <span aria-hidden className="pattern-girih absolute inset-0 opacity-[0.05] transition-opacity group-hover:opacity-[0.1]" />
              <span className="relative block font-[family-name:var(--font-display)] text-2xl font-semibold sm:text-3xl lg:text-4xl">{brand}</span>
              <span className="relative mt-1 inline-flex items-center gap-1 text-xs font-medium tracking-[0.2em] text-gold uppercase">
                Laptops <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
              <motion.span
                variants={{ hover: { scale: 1.08, y: -6 } }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="absolute right-[-4%] bottom-[-6%] block w-[68%] lg:w-[58%]"
              >
                <span aria-hidden className="block"><LaptopArt laptop={sample} /></span>
              </motion.span>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
