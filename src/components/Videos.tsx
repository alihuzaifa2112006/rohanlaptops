import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { shop, videos } from '../data'
import { SectionTitle } from './shared'

export function Videos() {
  const [playing, setPlaying] = useState<(typeof videos)[number] | null>(null)

  useEffect(() => {
    if (!playing) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPlaying(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [playing])

  return (
    <section id="videos" className="bg-night py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle urdu="آنے سے پہلے دیکھیں">Watch Before You Visit</SectionTitle>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate sm:text-base">
          Real stock tours from the Rohaan Laptops YouTube channel.
        </p>
      </div>

      <div className="no-scrollbar mx-auto mt-6 flex max-w-7xl snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-6">
        {videos.map((v, i) => (
          <motion.button
            key={v.id}
            type="button"
            onClick={() => setPlaying(v)}
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(i, 3) * 0.08 }}
            whileHover={{ y: -4 }}
            className="group w-[80vw] max-w-sm shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-panel text-left text-cream shadow-card sm:w-80 lg:w-auto lg:max-w-none"
          >
            <span className="relative block aspect-video overflow-hidden">
              <img src={`videos/${v.id}.jpg`} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full bg-gold text-night shadow-lg transition-transform group-hover:scale-110">
                  <Play size={22} aria-hidden className="ml-0.5 fill-current" />
                </span>
              </span>
              <span className="absolute right-2 bottom-2 rounded bg-black/85 px-1.5 py-0.5 text-xs font-semibold">{v.duration}</span>
            </span>
            <span className="block p-3 text-sm leading-snug font-semibold">{v.title}</span>
          </motion.button>
        ))}
      </div>

      <div className="mt-4 text-center">
        <a href={shop.youtubeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-gold/50 bg-transparent px-6 font-semibold text-gold-light transition-colors hover:bg-gold/10">
          All videos on YouTube <ExternalLink size={16} aria-hidden />
        </a>
      </div>

      <AnimatePresence>
        {playing && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={playing.title}
            className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlaying(null)}
          >
            <button type="button" autoFocus aria-label="Close video" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-panel text-cream">
              <X size={20} aria-hidden />
            </button>
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl" onClick={(e) => e.stopPropagation()}>
              <iframe
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1`}
                title={playing.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
