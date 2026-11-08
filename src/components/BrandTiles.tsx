import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { brands, laptops } from '../data'
import type { Filters } from '../store'
import { LaptopArt } from './shared'

const tones = [
  'bg-blue text-white',
  'bg-ink text-white',
  'bg-blue-tint text-ink',
  'bg-ink text-white',
  'bg-blue-tint text-ink',
  'bg-blue text-white',
]

export function BrandTiles({ onShop }: { onShop: (partial?: Partial<Filters>) => void }) {
  return (
    <section aria-label="Shop by brand" className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-6 sm:grid-cols-3 lg:gap-5 lg:px-6 lg:py-8">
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
            className={`group relative flex h-44 flex-col items-start justify-start overflow-hidden rounded-xl p-4 text-left sm:h-56 lg:h-64 lg:p-6 ${tones[i]}`}
          >
            <span className="block text-2xl font-extrabold uppercase sm:text-3xl lg:text-4xl">{brand}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold sm:text-sm">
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
    </section>
  )
}
