import { motion } from 'motion/react'
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { shop, whatsappLink } from '../data'
import { SectionTitle } from './shared'

function isOpenNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(new Date())
  const day = parts.find((p) => p.type === 'weekday')?.value
  const hour = Number(parts.find((p) => p.type === 'hour')?.value)
  return day !== 'Sun' && hour >= shop.openHour && hour < shop.closeHour
}

export function Visit() {
  const open = isOpenNow()
  return (
    <section id="visit" className="bg-deep py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionTitle urdu="ہماری دکان کا پتہ">Our Location</SectionTitle>
        <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-2xl border border-line bg-panel p-5 shadow-card lg:p-8">
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={22} aria-hidden className="mt-0.5 shrink-0 text-gold" />
                <span>
                  <span className="block font-semibold">{shop.addressLine1}</span>
                  <span className="text-sm text-slate sm:text-base">{shop.addressLine2}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock size={22} aria-hidden className="mt-0.5 shrink-0 text-gold" />
                <span>
                  <span className="block font-semibold">{shop.hours}. {shop.closedDay}.</span>
                  <span className={`mt-1 inline-flex items-center gap-1.5 text-sm font-semibold ${open ? 'text-gold' : 'text-slate'}`}>
                    <span className={`size-2 rounded-full ${open ? 'bg-gold' : 'bg-slate'}`} />
                    {open ? 'Open now' : 'Closed now'}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={22} aria-hidden className="shrink-0 text-gold" />
                <a href={`tel:${shop.phoneTel}`} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">{shop.phoneDisplay}</a>
              </li>
            </ul>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a href={shop.mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold-gradient px-5 font-semibold text-night hover:bg-gold-deep">
                <Navigation size={18} aria-hidden /> Get directions
              </a>
              <a
                href={whatsappLink('Hello, I would like to visit the shop. Are you open today?')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-gold/40 bg-panel px-5 font-semibold text-gold-light hover:bg-gold/10"
              >
                <MessageCircle size={18} aria-hidden /> WhatsApp
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            className="min-h-72 overflow-hidden rounded-2xl border border-line bg-panel shadow-card"
          >
            <iframe title="Map of Regal Chowk, Saddar, Karachi" src={shop.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-72 border-0" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
