import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { whatsappLink } from '../data'
import type { Filters } from '../store'
import { Star } from './shared'

type Slide = {
  eyebrow: string
  urdu: string
  title: string
  accent: string
  text: string
  cta: string
  screen: string
  glow: string
  go: { use?: string; href?: string }
}

const slides: Slide[] = [
  {
    eyebrow: 'Regal Trade Square · Saddar · Karachi',
    urdu: 'ایک ہی چھت تلے سو سے زائد لیپ ٹاپس',
    title: '100+ Laptop Models.',
    accent: 'One Trusted Shop.',
    text: 'From 4th to 12th Generation, for work, study and play. Checked, tested and ready to take home.',
    cta: 'Explore the Collection',
    screen: '100+ Models',
    glow: 'rgb(15 61 42 / 0.9)',
    go: { href: '#shop' },
  },
  {
    eyebrow: 'Gaming Series',
    urdu: 'گیمنگ کا اصل مزہ، اپنے بجٹ میں',
    title: 'Play GTA V Without',
    accent: 'Breaking the Bank.',
    text: 'Budget-friendly GTX and RTX laptops, ready for your favourite games.',
    cta: 'Shop Gaming',
    screen: 'Gaming Series',
    glow: 'rgb(90 60 15 / 0.75)',
    go: { use: 'gaming' },
  },
  {
    eyebrow: 'Easy Installments',
    urdu: 'نقد یا آسان اقساط، فیصلہ آپ کا',
    title: 'Cash or Installments.',
    accent: 'Your Choice.',
    text: 'Pick a laptop and see your monthly payment in seconds.',
    cta: 'Calculate Now',
    screen: 'Easy Qist',
    glow: 'rgb(20 80 55 / 0.85)',
    go: { href: '#installments' },
  },
]

function Laptop3D({ screen }: { screen: string }) {
  return (
    <div className="relative flex justify-center" aria-hidden>
      {/* Mughal arch behind the laptop */}
      <div className="mihrab absolute bottom-[6%] left-1/2 h-[118%] w-[min(78vw,420px)] -translate-x-1/2 border border-gold/40 bg-gradient-to-b from-gold/10 via-emerald/30 to-transparent lg:w-[460px]">
        <div className="mihrab absolute inset-3 border border-gold/20" />
      </div>
      <div className="laptop-stage relative flex justify-center">
        <motion.div
          className="laptop-scene relative"
          style={{ rotateX: 60 }}
          initial={{ rotateZ: -22, scale: 0.86 }}
          animate={{ rotateZ: 0, scale: 1 }}
          transition={{ duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="absolute -inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(212_175_92/0.35),transparent)]" />
          <div className="absolute inset-0 rounded-xl border border-gold-light/50 bg-gradient-to-b from-[#3a3428] to-[#15130e] p-[4%]">
            <div className="laptop-keys h-[58%] rounded-lg bg-[#0b0b09] p-1" />
            <div className="mx-auto mt-[4%] h-[28%] w-[36%] rounded-lg border border-gold/30 bg-[#2a261d]" />
          </div>
          <motion.div
            className="absolute inset-0 [transform-style:preserve-3d]"
            style={{ transformOrigin: '50% 0%', z: 1 }}
            initial={{ rotateX: 4 }}
            animate={{ rotateX: 116 }}
            transition={{ delay: 0.25, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="absolute inset-0 grid place-items-center rounded-xl border border-gold-light/50 bg-gradient-to-br from-[#3a3428] to-[#15130e] [backface-visibility:hidden]">
              <img src="brand/logo-wordmark.jpg" alt="" className="h-5 w-auto mix-blend-screen lg:h-8" />
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-xl border-[5px] border-[#0b0b09] bg-black [backface-visibility:hidden] [transform:rotateX(180deg)]">
              <div className="pattern-girih absolute inset-0 opacity-[0.12]" />
              <div className="relative flex h-full flex-col items-center justify-center gap-[4%] bg-[radial-gradient(circle_at_50%_15%,#14523a,transparent_72%)] p-[4%] text-center">
                <img src="brand/logo-wordmark.jpg" alt="" className="w-[72%] mix-blend-screen" />
                <p className="font-[family-name:var(--font-display)] text-[clamp(0.75rem,3vw,1.4rem)] leading-tight font-semibold text-gold-light">{screen}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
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
    }, 7000)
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
      className="relative h-[47rem] overflow-hidden bg-night sm:h-[44rem] lg:h-[38rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div aria-hidden className="pattern-girih absolute inset-0 opacity-[0.06]" />
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse 70% 80% at 70% 55%, ${slide.glow}, transparent 70%)` }}
          variants={{
            enter: (d: number) => ({ x: `${d * 100}%`, opacity: 0.4 }),
            center: { x: 0, opacity: 1 },
            exit: (d: number) => ({ x: `${d * -100}%`, opacity: 0.4 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.65, ease: [0.3, 0.7, 0.2, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(index + 1, 1)
            else if (info.offset.x > 60) go(index - 1, -1)
          }}
        >
          <div className="mx-auto grid h-full max-w-7xl content-center items-center gap-6 px-5 pb-10 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-16">
            <div className="text-center lg:text-left">
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 text-[0.7rem] font-medium tracking-[0.25em] text-gold uppercase sm:text-xs">
                <Star className="size-2.5" /> {slide.eyebrow} <Star className="size-2.5" />
              </motion.p>
              <motion.p lang="ur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="urdu mt-1 text-base text-gold-light/80 sm:text-lg lg:text-left">
                {slide.urdu}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="mt-1 text-[2.2rem] leading-[1.08] font-semibold text-cream sm:text-5xl lg:text-6xl"
              >
                {slide.title}
                <span className="text-gold-gradient block italic">{slide.accent}</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mx-auto mt-4 max-w-md text-sm leading-relaxed font-light text-cream/75 sm:text-base lg:mx-0 lg:text-lg">
                {slide.text}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <motion.button
                  type="button"
                  onClick={action}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-gold-gradient inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold tracking-wide text-night shadow-[0_10px_30px_-10px_rgb(212_175_92/0.7)]"
                >
                  {slide.cta} <ArrowRight size={18} aria-hidden />
                </motion.button>
                <a
                  href={whatsappLink('Assalam o Alaikum, I am interested in a laptop. Please share today\'s stock.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-gold/50 px-6 text-sm font-medium text-gold-light transition-colors hover:bg-gold/10"
                >
                  <MessageCircle size={17} aria-hidden /> WhatsApp
                </a>
              </motion.div>
            </div>
            <Laptop3D screen={slide.screen} />
          </div>
        </motion.div>
      </AnimatePresence>

      <button type="button" aria-label="Previous slide" onClick={() => go(index - 1, -1)} className="absolute top-1/2 left-3 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-gold/30 text-gold hover:bg-gold/10 lg:grid">
        <ChevronLeft aria-hidden />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => go(index + 1, 1)} className="absolute top-1/2 right-3 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-gold/30 text-gold hover:bg-gold/10 lg:grid">
        <ChevronRight aria-hidden />
      </button>

      <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i, i > index ? 1 : -1)}
            className="grid size-9 place-items-center"
          >
            <span className={`h-1 rounded-full transition-all ${i === index ? 'w-8 bg-gold' : 'w-2 bg-gold/35'}`} />
          </button>
        ))}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  )
}
