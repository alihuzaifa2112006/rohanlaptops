import { animate, motion, useInView, useMotionValue, useMotionValueEvent } from 'motion/react'
import { Eye, Layers, MessageCircle, Wallet } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { shop, whatsappLink } from '../data'
import { SectionTitle } from './shared'

function Count({ to, suffix = '', decimals = 0, divide = 1 }: { to: number; suffix?: string; decimals?: number; divide?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const mv = useMotionValue(0)
  const [v, setV] = useState(0)
  useMotionValueEvent(mv, 'change', setV)
  useEffect(() => {
    if (!inView) return
    const c = animate(mv, to, { duration: 1.4, ease: 'easeOut' })
    return () => c.stop()
  }, [inView, mv, to])
  return <span ref={ref}>{(v / divide).toFixed(decimals)}{suffix}</span>
}

const reasons = [
  { icon: Layers, title: '100+ Models', text: 'Dell, HP, Lenovo, Asus, MSI and Apple, all in one shop.' },
  { icon: Wallet, title: 'Cash or Installments', text: 'Pay in full or spread the cost over monthly payments.' },
  { icon: Eye, title: 'See It First', text: 'Watch the stock tour on YouTube, then check it in person at the shop.' },
  { icon: MessageCircle, title: 'Questions?', text: 'Call or send a WhatsApp message about any laptop on this site.' },
]

export function WhyUs() {
  const stats = [
    { node: <Count to={100} suffix="+" />, label: 'Laptop models' },
    { node: <>4th-12th</>, label: 'Generations' },
    { node: <Count to={shop.videoCount} />, label: 'YouTube videos' },
    { node: <Count to={shop.subscribers} divide={1000} decimals={2} suffix="K" />, label: 'Subscribers' },
  ]

  return (
    <>
      <section className="bg-ink py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionTitle light>Why Shop With Us</SectionTitle>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-8 lg:grid-cols-4 lg:gap-5">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: (i % 4) * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-lg border border-white/25 bg-charcoal p-4 text-center text-white lg:p-6"
              >
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-blue">
                  <Icon size={22} aria-hidden />
                </span>
                <h3 className="mt-3 text-sm font-bold uppercase sm:text-base">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-6">
          <h2 className="text-2xl leading-tight font-extrabold sm:text-3xl lg:text-4xl">Your laptop shop in Saddar, Karachi</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
            Rohaan Laptops is at <strong className="text-ink">Regal Trade Square</strong>, with <strong className="text-ink">100+ models</strong> from 4th to 12th Generation. Whether you are a student, a freelancer, a gamer or a business owner, you can find a laptop for your work and budget.
          </p>
        </div>
        <dl className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-3 px-4 lg:grid-cols-4 lg:px-6">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-blue-tint p-4 text-center">
              <dd className="text-2xl font-extrabold text-blue-deep sm:text-3xl">{s.node}</dd>
              <dt className="mt-0.5 text-xs font-medium text-slate sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ink py-10 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-xl font-extrabold text-white uppercase sm:text-2xl">Get Today's Stock List</h2>
          <p className="mt-1.5 text-sm text-white/85">Ask the shop on WhatsApp for current stock and prices.</p>
          <a
            href={whatsappLink("Hello, please send me today's laptop stock list and prices.")}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-md bg-blue px-7 font-bold text-white transition-colors hover:bg-blue-deep"
          >
            <MessageCircle size={18} aria-hidden /> Message on WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
