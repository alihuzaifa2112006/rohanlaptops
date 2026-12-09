import { motion } from 'motion/react'
import type { Laptop } from '../data'

// Small eight-point star, the ornament used between gold rules.
export function Star({ className = 'size-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d="M12 0 L14.6 7.2 L21.9 4.4 L18.6 11.4 L24 12 L18.6 12.6 L21.9 19.6 L14.6 16.8 L12 24 L9.4 16.8 L2.1 19.6 L5.4 12.6 L0 12 L5.4 11.4 L2.1 4.4 L9.4 7.2 Z" fill="currentColor" />
    </svg>
  )
}

export function SectionTitle({ children, urdu }: { children: React.ReactNode; urdu?: string; light?: boolean }) {
  const reveal = {
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true },
    transition: { duration: 0.9 },
  }
  return (
    <div className="text-center">
      {urdu && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="urdu text-lg text-gold sm:text-xl"
          lang="ur"
        >
          {urdu}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl"
      >
        {children}
      </motion.h2>
      <div aria-hidden className="mx-auto mt-4 flex max-w-xs items-center gap-3 text-gold">
        <motion.span className="h-px flex-1 origin-right bg-gradient-to-l from-gold to-transparent" {...reveal} />
        <Star className="size-3.5" />
        <motion.span className="h-px flex-1 origin-left bg-gradient-to-r from-gold to-transparent" {...reveal} />
      </div>
    </div>
  )
}

const gen = (l: Laptop) => (l.cpu.startsWith('Ryzen') ? 'Ryzen' : `${l.gen}th Gen`)

// Drawn laptop with the shop logo on screen. It stands in until the shop's real product photos arrive.
export function LaptopArt({ laptop }: { laptop: Laptop }) {
  const dark = laptop.uses[0] === 'gaming'
  const body = dark ? '#23241f' : '#b9ad92'
  const edge = dark ? '#0f100d' : '#7d6f50'
  const id = `scr-${laptop.id}`
  return (
    <svg viewBox="0 0 240 150" role="img" aria-label={`${laptop.brand} ${laptop.model}, illustration`} className="w-full">
      <defs>
        <radialGradient id={id} cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#123d2b" />
          <stop offset="100%" stopColor="#030806" />
        </radialGradient>
      </defs>
      <rect x="38" y="8" width="164" height="112" rx="7" fill={body} stroke={edge} />
      <rect x="44" y="14" width="152" height="100" rx="3" fill={`url(#${id})`} />
      <image href="brand/logo-wordmark.jpg" x="62" y="40" width="116" height="18" preserveAspectRatio="xMidYMid meet" style={{ mixBlendMode: 'screen' }} />
      <text x="120" y="78" textAnchor="middle" fill="#d4af5c" fontSize="10" fontWeight="600" fontFamily="Poppins, sans-serif">{laptop.brand} · {gen(laptop)}</text>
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
