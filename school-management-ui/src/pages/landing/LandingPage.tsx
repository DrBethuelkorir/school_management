import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, Menu, X, Phone, Mail, MapPin } from 'lucide-react'
import type { Role } from '../../types'

const SCHOOL = 'Soliat Boys High School'
const MOTTO = 'Your school motto here' // TODO

const portals: { role: Role; title: string; desc: string }[] = [
  { role: 'admin', title: 'Administrator', desc: 'School management and records.' },
  { role: 'teacher', title: 'Teacher', desc: 'Classes, subjects and timetable.' },
  { role: 'student', title: 'Student', desc: 'Subjects, results and notices.' },
  { role: 'parent', title: 'Parent', desc: 'Your son’s progress and fees.' },
  { role: 'staff', title: 'Staff', desc: 'Notices and department details.' },
]

// TODO: replace with the school's real details
const facts = [
  { label: 'Classes', value: 'Form 1 – 4' },
  { label: 'Category', value: 'Boys’ Boarding' },
  { label: 'Curriculum', value: '8-4-4 / KCSE' },
  { label: 'Location', value: 'Your county' },
]

const values = [
  { title: 'Our Mission', text: 'To nurture disciplined, knowledgeable and responsible young men who contribute positively to society.' },
  { title: 'Our Vision', text: 'To be a leading boys’ high school known for academic excellence and strong character.' },
  { title: 'Our Values', text: 'Discipline, integrity, hard work, respect and teamwork.' },
]

const container = 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'

function Crest({ light = false }: { light?: boolean }) {
  return (
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-accent
      ${light ? 'bg-white/10 text-accent' : 'bg-brand-600 text-accent'}`}>
      <GraduationCap size={20} />
    </span>
  )
}

function TopBar() {
  return (
    <div className="hidden bg-brand-700 text-xs text-slate-200 sm:block">
      <div className={`${container} flex h-9 items-center justify-between`}>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5"><Phone size={13} /> +254 700 000 000</span>
          <span className="flex items-center gap-1.5"><Mail size={13} /> info@soliat.sc.ke</span>
        </div>
        <span>Online School Portal</span>
      </div>
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Portals', href: '#portals' },
    { label: 'Contact', href: '#contact' },
  ]
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <a href="#home" className="flex items-center gap-3">
          <Crest />
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold text-brand-700">{SCHOOL}</span>
            <span className="block text-xs text-muted">{MOTTO}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-700 hover:text-brand-600">
              {l.label}
            </a>
          ))}
          <a href="#portals"
             className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
            Portal Login
          </a>
        </nav>

        <button className="p-2 text-slate-700 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
               className="block py-2 text-sm font-medium text-slate-700">{l.label}</a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="bg-brand-600 text-white">
      <div className={`${container} py-16 sm:py-20`}>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">Welcome to</p>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{SCHOOL}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
          Raising disciplined and capable young men through quality education, strong values and
          dedicated teaching.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#portals"
             className="rounded bg-accent px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-accent-dark hover:text-white">
            Access Portal
          </a>
          <a href="#about"
             className="rounded border border-white/40 px-5 py-2.5 text-sm font-medium hover:bg-white/10">
            About the School
          </a>
        </div>
      </div>
    </section>
  )
}

function Facts() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <dl className={`${container} grid grid-cols-2 sm:grid-cols-4`}>
        {facts.map((f, i) => (
          <div key={f.label} className={`px-4 py-5 ${i > 0 ? 'sm:border-l sm:border-slate-200' : ''}`}>
            <dt className="text-xs uppercase tracking-wide text-muted">{f.label}</dt>
            <dd className="mt-1 text-[15px] font-semibold text-brand-700">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-14">
      <div className={container}>
        <h2 className="text-2xl font-semibold text-brand-700">About Us</h2>
        <div className="mt-1 h-0.5 w-12 bg-accent" />
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-slate-600">
          {SCHOOL} is committed to providing a safe and focused learning environment where every
          student can grow academically, socially and morally. {/* TODO: add real school history */}
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded border border-slate-200 border-t-2 border-t-accent bg-white p-5">
              <h3 className="text-base font-semibold text-brand-700">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Portals() {
  return (
    <section id="portals" className="border-y border-slate-200 bg-white py-14">
      <div className={container}>
        <h2 className="text-2xl font-semibold text-brand-700">School Portal</h2>
        <div className="mt-1 h-0.5 w-12 bg-accent" />
        <p className="mt-5 text-[15px] text-slate-600">Select your account type to sign in.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {portals.map((p) => (
            <Link key={p.role} to={`/login/${p.role}`}
                  className="rounded border border-slate-200 p-4 transition hover:border-brand-600 hover:bg-brand-50">
              <h3 className="text-[15px] font-semibold text-brand-700">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.desc}</p>
              <span className="mt-3 inline-block text-sm font-medium text-brand-600">Sign in →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="bg-brand-700 text-sm text-slate-300">
      <div className={`${container} grid gap-8 py-10 md:grid-cols-3`}>
        <div className="flex items-start gap-3">
          <Crest light />
          <div>
            <p className="font-semibold text-white">{SCHOOL}</p>
            <p className="mt-1 text-slate-400">{MOTTO}</p>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#portals" className="hover:text-white">School Portal</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li className="flex items-center gap-2"><MapPin size={14} /> P.O. Box 000, Your Town</li>
            <li className="flex items-center gap-2"><Phone size={14} /> +254 700 000 000</li>
            <li className="flex items-center gap-2"><Mail size={14} /> info@soliat.sc.ke</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {SCHOOL}. All rights reserved.
      </div>
    </footer>
  )
}

export default function LandingPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Facts />
        <About />
        <Portals />
      </main>
      <Footer />
    </>
  )
}