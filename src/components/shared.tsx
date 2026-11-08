import { motion } from 'motion/react'
import type { Laptop } from '../data'

export function SectionTitle({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  const rule = `h-px flex-1 origin-center ${light ? 'bg-white/30' : 'bg-line'}`
  const reveal = {
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true },
    transition: { duration: 0.8 },
  }
  return (
    <div className="flex items-center gap-4 lg:gap-8">
      <motion.span aria-hidden className={rule} {...reveal} />
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`text-center text-2xl font-extrabold uppercase sm:text-3xl lg:text-4xl ${light ? 'text-white' : 'text-ink'}`}
      >
        {children}
      </motion.h2>
      <motion.span aria-hidden className={rule} {...reveal} />
    </div>
  )
}

const gen = (l: Laptop) => (l.cpu.startsWith('Ryzen') ? 'Ryzen' : `${l.gen}th Gen`)

// Drawn laptop with the shop logo on screen. It stands in until the shop's real product photos arrive.
export function LaptopArt({ laptop }: { laptop: Laptop }) {
  const dark = laptop.uses[0] === 'gaming'
  const body = dark ? '#2a2d34' : '#d5d9df'
  const edge = dark ? '#16181c' : '#a4aab4'
  return (
    <svg viewBox="0 0 240 150" role="img" aria-label={`${laptop.brand} ${laptop.model}, illustration`} className="w-full">
      <rect x="38" y="8" width="164" height="112" rx="7" fill={body} stroke={edge} />
      <rect x="44" y="14" width="152" height="100" rx="3" fill="#07090f" />
      <image href="brand/logo-wordmark.jpg" x="62" y="42" width="116" height="18" preserveAspectRatio="xMidYMid meet" />
      <text x="120" y="78" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600" fontFamily="Poppins, sans-serif">{laptop.brand} · {gen(laptop)}</text>
      <path d="M20 122 H220 L232 136 Q233 141 228 141 H12 Q7 141 8 136 Z" fill={body} stroke={edge} />
      <rect x="100" y="122" width="40" height="4" rx="2" fill={edge} />
    </svg>
  )
}

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
