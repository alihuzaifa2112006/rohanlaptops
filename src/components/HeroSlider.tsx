import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Filters } from '../store'

type Slide = {
  eyebrow: string
  title: string
  text: string
  cta: string
  screen: string
  bg: string
  go: { use?: string; href?: string }
}

const slides: Slide[] = [
  {
    eyebrow: 'Regal Trade Square, Saddar, Karachi',
    title: '100+ Laptop Models. One Shop.',
    text: 'From 4th to 12th Generation, for work, study and play.',
    cta: 'Shop Now',
    screen: '100+ Models',
    bg: 'from-ink via-[#0a1c55] to-blue',
    go: { href: '#shop' },
  },
  {
    eyebrow: 'Gaming Series',
    title: 'Play GTA V Without Breaking the Bank',
    text: 'Budget-friendly GTX and RTX laptops, ready for your favorite games.',
    cta: 'Shop Gaming',
    screen: 'Gaming Series',
    bg: 'from-blue-deep via-[#0a1c55] to-ink',
    go: { use: 'gaming' },
  },
  {
    eyebrow: 'Easy Installments',
    title: 'Cash or Installments. Your Choice.',
    text: 'Pick a laptop and see your monthly payment in seconds.',
    cta: 'Calculate Now',
    screen: 'Easy Installments',
    bg: 'from-ink via-charcoal to-blue-deep',
    go: { href: '#installments' },
  },
]

function Laptop3D({ screen }: { screen: string }) {
  return (
    <div className="laptop-stage flex justify-center" aria-hidden>
      <motion.div
        className="laptop-scene relative"
        style={{ rotateX: 60 }}
        initial={{ rotateZ: -22, scale: 0.86 }}
        animate={{ rotateZ: 0, scale: 1 }}
        transition={{ duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="absolute -inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(120_170_255/0.45),transparent)]" />
        <div className="absolute inset-0 rounded-xl border border-white/60 bg-gradient-to-b from-[#e6e9ee] to-[#a9afb9] p-[4%]">
          <div className="laptop-keys h-[58%] rounded-md bg-[#0d0e11] p-1" />
          <div className="mx-auto mt-[4%] h-[28%] w-[36%] rounded-md border border-[#8d939d] bg-[#c8cdd5]" />
        </div>
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ transformOrigin: '50% 0%', z: 1 }}
          initial={{ rotateX: 4 }}
          animate={{ rotateX: 116 }}
          transition={{ delay: 0.25, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="absolute inset-0 grid place-items-center rounded-xl border border-white/60 bg-gradient-to-br from-[#eef0f4] to-[#a9afb9] [backface-visibility:hidden]">
            <span className="rounded bg-black px-2 py-1"><img src="brand/logo-wordmark.jpg" alt="" className="h-5 w-auto lg:h-8" /></span>
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-xl border-[5px] border-[#14161b] bg-black [backface-visibility:hidden] [transform:rotateX(180deg)]">
            <div className="flex h-full flex-col items-center justify-center gap-[4%] bg-[radial-gradient(circle_at_50%_15%,#123a9c,#000_72%)] p-[4%] text-center">
              <img src="brand/logo-wordmark.jpg" alt="" className="w-[72%] mix-blend-screen" />
              <p className="text-[clamp(0.7rem,3vw,1.35rem)] leading-tight font-bold text-white">{screen}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export function HeroSlider({ onShop }: { onShop: (partial?: Partial<Filters>) => void }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const slide = slides[index]

  const go = (next: number, dir: number) => {
    setDirection(dir)
    setIndex((next + slides.length) % slides.length)
  }

  useEffect(() => {
    if (paused || reduce) return
    const t = window.setTimeout(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % slides.length)
    }, 6000)
    return () => window.clearTimeout(t)
  }, [index, paused, reduce])

  const action = () => {
    if (slide.go.use) onShop({ use: slide.go.use })
    else if (slide.go.href) document.querySelector(slide.go.href)?.scrollIntoView()
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className="relative h-[33rem] overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          className={`absolute inset-0 bg-gradient-to-br ${slide.bg}`}
          variants={{
            enter: (d: number) => ({ x: `${d * 100}%` }),
            center: { x: 0 },
            exit: (d: number) => ({ x: `${d * -100}%` }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.3, 0.7, 0.2, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(index + 1, 1)
            else if (info.offset.x > 60) go(index - 1, -1)
          }}
        >
          <div className="mx-auto grid h-full max-w-7xl content-center items-center gap-2 px-5 pb-8 text-white lg:grid-cols-2 lg:gap-8 lg:px-16">
            <div className="text-center lg:text-left">
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xs font-semibold tracking-widest text-blue-tint uppercase sm:text-sm">
                {slide.eyebrow}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.55 }}
                className="mt-2 text-[1.85rem] leading-[1.15] font-extrabold sm:text-4xl lg:text-5xl"
              >
                {slide.title}
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }} className="mt-2 text-sm text-white/85 sm:text-base lg:text-lg">
                {slide.text}
              </motion.p>
              <motion.button
                type="button"
                onClick={action}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.52 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 font-bold text-ink"
              >
                {slide.cta} <ArrowRight size={18} aria-hidden />
              </motion.button>
            </div>
            <Laptop3D screen={slide.screen} />
          </div>
        </motion.div>
      </AnimatePresence>

      <button type="button" aria-label="Previous slide" onClick={() => go(index - 1, -1)} className="absolute top-1/2 left-3 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 lg:grid">
        <ChevronLeft aria-hidden />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => go(index + 1, 1)} className="absolute top-1/2 right-3 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 lg:grid">
        <ChevronRight aria-hidden />
      </button>

      <div className="absolute inset-x-0 bottom-1 z-10 flex justify-center">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i, i > index ? 1 : -1)}
            className="grid size-9 place-items-center"
          >
            <span className={`h-1.5 rounded-full transition-all ${i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/50'}`} />
          </button>
        ))}
      </div>
    </section>
  )
}
