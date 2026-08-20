import { motion } from 'framer-motion'
import { ArrowRight, Camera as Instagram, ChevronDown, Dumbbell, MapPin, Menu, Star, Volume2, VolumeX, X } from 'lucide-react'
import { useId, useState } from 'react'

const enquiryUrl = 'https://gym.geteasysoftware.com/awesome_fitness_club/webapp/enquiry.php?branch_id=UzN4eE9JUEUzaUltOERvTTJKVVNGUT09'
const mapUrl = 'https://maps.app.goo.gl/XQKS3GDrca44eJQu8'
const mapEmbedUrl = 'https://maps.google.com/maps?q=Vidyanagara+Main+Rd,+LIC+Colony,+Vidyanagar,+Davangere,+Karnataka+577005&hl=en&z=16&output=embed'
const instagramUrl = 'https://www.instagram.com/awesome_fitness_club/?hl=en'
const whatsappUrl = `https://wa.me/918660588875?text=${encodeURIComponent("Hi! I'm interested in learning more about Awesome Fitness Club membership.")}`

const transformations = Array.from({ length: 6 }, (_, index) => `/images/image${index + 1}.jpg`)
const reels = Array.from({ length: 5 }, (_, index) => `/videos/reel${index + 1}.mp4`)

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: 'easeOut' } }
}

function Button({ children, href, secondary = false, className = '' }) {
  return <a href={href} className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition duration-300 ${secondary ? 'border border-white/25 bg-white/[.04] text-white hover:border-electric hover:bg-electric/10' : 'bg-electric text-white shadow-glow hover:-translate-y-0.5 hover:bg-[#0070f3]'} ${className}`}>
    {children}<ArrowRight size={17} />
  </a>
}

function SectionTitle({ eyebrow, title, copy }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} className="mb-10 max-w-2xl">
    <p className="mb-3 text-xs font-extrabold uppercase tracking-[.26em] text-electric">{eyebrow}</p>
    <h2 className="text-4xl font-black italic uppercase leading-[.94] tracking-tight sm:text-5xl">{title}</h2>
    {copy && <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">{copy}</p>}
  </motion.div>
}

function Marquee({ children, duration = '36s', className = '' }) {
  return <div className={`marquee-pause overflow-hidden ${className}`}>
    <div className="marquee-track flex w-max gap-4 animate-marquee" style={{ '--marquee-duration': duration }}>
      {children}{children}
    </div>
  </div>
}

function ReelCard({ src, number, activeAudio, onAudioChange }) {
  const reelId = useId()
  const isUnmuted = activeAudio === reelId
  return <div className="group relative h-[420px] w-[236px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 sm:h-[510px] sm:w-[287px]">
    <video src={src} autoPlay muted={!isUnmuted} loop playsInline preload="metadata" className="h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
    <button onClick={() => onAudioChange(isUnmuted ? null : reelId)} aria-label={isUnmuted ? 'Mute reel' : 'Unmute reel'} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition hover:scale-110 hover:bg-electric">
      {isUnmuted ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
    <p className="absolute bottom-5 left-5 text-xs font-black uppercase tracking-[.18em]">@awesome_fitness_club · Reel {number}</p>
  </div>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = ['Home', 'Transformations', 'Reels', 'Reviews', 'Location']
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[.08] bg-ink/80 backdrop-blur-xl">
    <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
      <a href="#home" className="flex items-center gap-2.5" aria-label="Awesome Fitness Club home">
        <img src="/logo.png" alt="Awesome Fitness Club" className="h-12 w-12 rounded-full object-contain" />
        <span className="text-sm font-black uppercase italic tracking-tight sm:text-base">Awesome <span className="text-electric">Fitness</span></span>
      </a>
      <div className="hidden items-center gap-7 lg:flex">
        {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-bold uppercase tracking-wider text-zinc-300 transition hover:text-electric">{link}</a>)}
        <Button href={enquiryUrl} className="px-5 py-2.5">Enquire Now</Button>
      </div>
      <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden" aria-label="Toggle menu">{open ? <X size={18} /> : <Menu size={19} />}</button>
    </nav>
    {open && <div className="border-t border-white/10 bg-ink px-5 py-5 lg:hidden">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        {links.map(link => <a onClick={() => setOpen(false)} key={link} href={`#${link.toLowerCase()}`} className="text-sm font-bold text-zinc-300">{link}</a>)}
        <Button href={enquiryUrl}>Enquire Now</Button>
      </div>
    </div>}
  </header>
}

function Hero() {
  return <section id="home" className="relative isolate flex min-h-[780px] items-end overflow-hidden pb-20 pt-32 sm:pb-28 lg:min-h-screen">
    <img src="/images/hero-banner.png" alt="Athlete training at Awesome Fitness Club" className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,17,21,.96)_0%,rgba(15,17,21,.7)_48%,rgba(15,17,21,.22)_100%),linear-gradient(0deg,#0F1115_0%,transparent_40%)]" />
    <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
      <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .13 } } }} className="max-w-3xl">
        <motion.p variants={reveal} className="mb-5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.26em] text-electric"><span className="h-px w-10 bg-electric" />Davangere's premium training club</motion.p>
        <motion.h1 variants={reveal} className="max-w-3xl text-6xl font-black italic uppercase leading-[.85] tracking-[-.06em] sm:text-8xl lg:text-9xl">Make yourself <span className="text-electric">awesome.</span></motion.h1>
        <motion.p variants={reveal} className="mt-7 max-w-xl text-base font-medium leading-7 text-zinc-200 sm:text-lg">HIIT <span className="mx-1.5 text-electric">|</span> Strength &amp; Cardio <span className="mx-1.5 text-electric">|</span> Customized Diet Plans <span className="mx-1.5 text-electric">|</span> Certified Trainers</motion.p>
        <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-3"><Button href={enquiryUrl}>Start Your Journey</Button><Button secondary href="#transformations">View Transformations</Button></motion.div>
      </motion.div>
    </div>
    <a href="#transformations" aria-label="Scroll to transformations" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-zinc-400 sm:block"><ChevronDown className="animate-bounce" /></a>
  </section>
}

function Transformations() {
  return <section id="transformations" className="overflow-hidden py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Real people. Real work." title={<>Built through <span className="text-electric">consistency.</span></>} copy="Every transformation starts with a decision to show up. Here's what commitment looks like at Awesome Fitness Club." /></div>
    <Marquee duration="34s" className="pt-2">
      {transformations.map((src, index) => <div key={`${src}-${index}`} className="group relative h-[365px] w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 sm:h-[420px] sm:w-[300px]"><img src={src} alt={`Awesome Fitness Club client transformation ${index % transformations.length + 1}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5"><p className="text-xs font-black uppercase tracking-widest">Transformation</p></div></div>)}
    </Marquee>
  </section>
}

function Reels() {
  const [activeAudio, setActiveAudio] = useState(null)
  return <section id="reels" className="overflow-hidden border-y border-white/[.08] bg-[#12151b] py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Train with the energy" title={<>The <span className="text-stroke">club</span> in motion.</>} /></div>
    <Marquee duration="40s">
      {reels.map((src, index) => <ReelCard key={`${src}-${index}`} src={src} number={index % reels.length + 1} activeAudio={activeAudio} onAudioChange={setActiveAudio} />)}
    </Marquee>
  </section>
}

const facilities = [
  ['Daily Workouts', 'Your strongest routine starts here.', '/images/facility-workouts.png', 'col-span-1 md:col-span-2'],
  ['Results', 'Progress you can feel.', '/images/facility-results.png', 'col-span-1'],
  ['Games', 'Bring your best energy.', '/images/facility-games.png', 'col-span-1'],
  ['Celebrations', 'More than just a gym.', '/images/facility-celebrations.png', 'col-span-1 md:col-span-2']
]

function Facilities() {
  return <section className="py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="More reasons to show up" title={<>Train. recover. <span className="text-electric">belong.</span></>} copy="Our floor is built for serious training—and a community that makes every session count." />
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={{ visible: { transition: { staggerChildren: .12 } } }} className="grid auto-rows-[260px] gap-4 md:grid-cols-3">
      {facilities.map(([title, text, src, span]) => <motion.article variants={reveal} key={title} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 ${span}`}><img src={src} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" /><div className="absolute bottom-0 p-6"><Dumbbell size={20} className="mb-3 text-electric" /><h3 className="text-2xl font-black italic uppercase">{title}</h3><p className="mt-1 text-sm text-zinc-300">{text}</p></div></motion.article>)}
    </motion.div></div></section>
}

const reviews = [
  ['PAVAN PAUL', 'in the last week', 'Well Equipments'],
  ['Karthik Karthik', '2 weeks ago', ''],
  ['raghuveer m', '2 weeks ago', 'Awesome gym and great trainers']
]

function Reviews() {
  return <section id="reviews" className="bg-[#12151b] py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle eyebrow="Community first" title={<>Loved by our <span className="text-electric">members.</span></>} />
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: .12 } } }} className="grid gap-4 md:grid-cols-3">{reviews.map(([name, date, review]) => <motion.figure variants={reveal} key={name} className="rounded-2xl border border-white/10 bg-ink p-7"><div className="flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-full bg-electric/15 font-black text-electric">{name[0]}</div><div className="flex text-yellow-400">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</div></div><blockquote className="mt-7 min-h-12 text-lg font-semibold text-zinc-100">{review ? `“${review}”` : '“⭐⭐⭐⭐⭐”'}</blockquote><figcaption className="mt-8 text-xs font-bold uppercase tracking-wider text-zinc-400">{name} <span className="block pt-1 normal-case font-medium tracking-normal text-zinc-600">{date}</span></figcaption></motion.figure>)}</motion.div>
  </div></section>
}

function Footer() {
  return <footer id="location" className="border-t border-white/[.08] py-16"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-8"><div><img src="/logo.png" alt="Awesome Fitness Club" className="h-24 w-24 object-contain" /><h2 className="mt-5 text-3xl font-black italic uppercase leading-none">Your next level<br /><span className="text-electric">starts here.</span></h2><a href={enquiryUrl} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-electric">Enquire about membership <ArrowRight size={16} /></a><a href={instagramUrl} target="_blank" rel="noreferrer" className="mt-8 flex w-fit items-center gap-3 text-sm font-bold text-zinc-400 transition hover:text-electric"><Instagram size={21} />Follow us on Instagram</a></div>
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171c23]">
      <div className="relative min-h-[300px]">
        <iframe src={mapEmbedUrl} title="Awesome Fitness Club on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0 grayscale-[.15] contrast-[1.05]" />
      </div>
      <div className="border-t border-white/10 p-7">
        <div className="flex items-start gap-4">
          <MapPin className="mt-1 h-8 w-8 shrink-0 text-electric" fill="currentColor" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-electric">Find the club</p>
            <address className="mt-3 max-w-md text-lg font-bold not-italic leading-7">Vidyanagara Main Rd, LIC Colony, Vidyanagar, Davangere, Karnataka 577005 <span className="text-zinc-400">(Above Cafe Coffee Day)</span></address>
            <a href={mapUrl} target="_blank" rel="noreferrer" className="group mt-5 inline-flex items-center gap-2 text-sm font-bold underline decoration-electric underline-offset-4 transition hover:text-electric">Open in Google Maps <ArrowRight size={16} className="transition group-hover:translate-x-1" /></a>
          </div>
        </div>
      </div>
    </div>
  </div><p className="mx-auto mt-14 max-w-7xl px-5 text-xs text-zinc-600 lg:px-8">© {new Date().getFullYear()} Awesome Fitness Club. Make yourself awesome.</p></footer>
}

function InstagramIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg> }

function WhatsAppIcon() { return <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 fill-current"><path d="M16.02 3.2A12.69 12.69 0 0 0 5.13 22.4L3.2 28.8l6.56-1.88a12.79 12.79 0 1 0 6.26-23.72Zm0 22.88a10.1 10.1 0 0 1-5.15-1.4l-.37-.22-3.9 1.12 1.15-3.79-.24-.4a10.13 10.13 0 1 1 8.5 4.69Zm5.55-7.6c-.3-.15-1.76-.87-2.04-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.08-1.77-.88-2.94-1.56-4.1-3.54-.31-.53.3-.49.88-1.63.1-.2.05-.37-.03-.52-.08-.15-.67-1.6-.91-2.19-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.08c.15.2 2.13 3.25 5.15 4.56.72.31 1.28.5 1.72.64.72.22 1.38.19 1.9.12.58-.08 1.76-.72 2.01-1.42.25-.69.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35Z" /></svg> }

function FloatingSocial() {
  return <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 sm:bottom-6 sm:right-6 sm:gap-3">
    <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Follow us on Instagram" className="group relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-lg shadow-black/40 transition hover:scale-110 sm:h-14 sm:w-14 [&_svg]:h-5 [&_svg]:w-5 sm:[&_svg]:h-7 sm:[&_svg]:w-7">
      <span className="pointer-events-none absolute right-[52px] hidden whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-bold text-ink opacity-0 shadow-lg transition group-hover:opacity-100 sm:right-[68px] sm:block">Follow us!</span>
      <InstagramIcon />
    </a>
    <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" className="group relative grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-110 sm:h-14 sm:w-14 [&_svg]:h-5 [&_svg]:w-5 sm:[&_svg]:h-7 sm:[&_svg]:w-7">
      <span className="pointer-events-none absolute right-[52px] hidden whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-bold text-ink opacity-0 shadow-lg transition group-hover:opacity-100 sm:right-[68px] sm:block">Chat with us!</span>
      <WhatsAppIcon />
    </a>
  </div>
}

export default function App() { return <><Navbar /><main><Hero /><Transformations /><Reels /><Facilities /><Reviews /></main><Footer /><FloatingSocial /></> }
