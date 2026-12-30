import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { profile } from '../data'

// On a project page, section links go back to the home page.
const home = window.location.pathname === '/' ? '' : '/'

const links = [
  { href: `${home}#work`, label: 'Work' },
  { href: `${home}#design`, label: 'Design' },
  { href: `${home}#code`, label: 'Code' },
  { href: `${home}#about`, label: 'About' },
  { href: `${home}#experience`, label: 'Experience' },
  { href: `${home}#skills`, label: 'Skills' },
  { href: `${home}#research`, label: 'Research' },
  { href: '#contact', label: 'Contact' },
]

function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: profile.timezone, hour: '2-digit', minute: '2-digit' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const time = useLocalTime()

  // Hide on scroll down, show on scroll up.
  useGSAP(() => {
    const show = gsap.to(ref.current, { yPercent: -130, paused: true, duration: 0.45, ease: 'power2.inOut' })
    ScrollTrigger.create({
      start: 'top -120',
      onUpdate: (self) => (self.direction === 1 ? show.play() : show.reverse()),
    })
  })

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="nav" ref={ref}>
        <a className="nav-logo" href={`${home}#top`} aria-label="Ganesh Parajuli, home">
          <span className="nav-mark" aria-hidden="true">gp</span>
          <span className="nav-name">Ganesh Parajuli</span>
        </a>
        <nav aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              <span data-text={l.label}>{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav-meta">
          <span className="nav-time" title={`Local time in ${profile.location}`}>
            <span className="dot" aria-hidden="true" /> {profile.timezoneLabel} {time}
          </span>
          <a className="nav-cta" href={profile.cv} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open} data-lenis-prevent>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ ['--i' as string]: i }}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
