import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { blobPath } from '../lib/blob'
import { intro, profile } from '../data'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons'
import { Magnetic } from './Magnetic'

const blobA = blobPath({ seed: 11, points: 8, variance: 0.16 })
const blobB = blobPath({ seed: 29, points: 8, variance: 0.2 })

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const split = SplitText.create('.hero-word', { type: 'chars', charsClass: 'hero-char' })
        const chars = split.chars as HTMLElement[]

        // Intro: curtain lifts, letters bounce up like they're made of jelly.
        const tl = gsap.timeline({ delay: 0.15 })
        if (!window.location.hash) tl.to('.curtain', { yPercent: -100, duration: 1.05, ease: 'expo.inOut' })
        tl.from(
            chars,
            {
              yPercent: 120,
              rotate: (i) => (i % 2 ? 14 : -14),
              scaleY: 0.6,
              duration: 1.3,
              ease: 'elastic.out(1, 0.55)',
              stagger: 0.06,
            },
            '-=0.45',
          )
          .from('.hero-portrait', { yPercent: 22, opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=1.2')
          .from('.hero-blob', { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 1.4, ease: 'elastic.out(1, 0.6)' }, '<')
          .from('.hero-reveal', { y: 24, opacity: 0, stagger: 0.07, duration: 0.8 }, '-=1')

        // The blob behind the portrait breathes.
        gsap.to('.hero-blob path', { attr: { d: blobB }, duration: 6, ease: 'sine.inOut', yoyo: true, repeat: -1 })

        // Hover: each letter squashes and springs back.
        const cleanups = chars.map((c) => {
          const enter = () =>
            gsap.fromTo(c, { scaleY: 0.72, scaleX: 1.18 }, { scaleY: 1, scaleX: 1, duration: 1, ease: 'elastic.out(1.2, 0.3)', overwrite: true })
          c.addEventListener('pointerenter', enter)
          return () => c.removeEventListener('pointerenter', enter)
        })

        // Scroll away: letters drift apart, portrait sinks, colour deepens.
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(chars, { yPercent: (i) => -18 - (i % 3) * 14, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-word', { letterSpacing: '0.04em', ease: 'none', scrollTrigger: st })
        gsap.to('.hero-portrait', { yPercent: 14, scale: 0.94, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-blob', { rotate: 40, scale: 1.25, ease: 'none', scrollTrigger: st })

        return () => {
          cleanups.forEach((fn) => fn())
          split.revert()
        }
      })
      mm.add(MOTION.reduced, () => {
        if (!window.location.hash) gsap.set('.curtain', { display: 'none' })
      })
    },
    { scope: root },
  )

  return (
    <section className="hero" id="top" ref={root}>
      {/* Skipped when a link opens the page at a section. */}
      {!window.location.hash && (
        <div className="curtain" aria-hidden="true">
          <span>Ganesh Parajuli</span>
        </div>
      )}

      <div className="hero-top">
        <span className="hero-reveal mono">{profile.name}</span>
        <a className="hero-reveal mono hero-mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>

      <h1 className="hero-title">
        <span className="hero-word" aria-hidden="true">
          {profile.firstName}
        </span>
        <span className="sr-only">
          {profile.name}, {profile.role}
        </span>
      </h1>

      <div className="hero-figure" aria-hidden="true">
        <svg className="hero-blob" viewBox="0 0 100 100">
          <path d={blobA} />
        </svg>
        <img className="hero-portrait" src="/portrait-cutout.webp" alt="" width={533} height={650} fetchPriority="high" />
      </div>

      <div className="hero-bottom">
        <ul className="hero-social hero-reveal" aria-label="Social profiles">
          <li>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> ganeshparajuli11
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon /> Ganesh Parajuli
            </a>
          </li>
          <li>
            <a href={profile.links.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon /> ganeshparajuli44
            </a>
          </li>
        </ul>

        <div className="hero-pitch hero-reveal">
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{intro}</p>
          <div className="hero-actions">
            <Magnetic>
              <a className="btn btn-dark" href="#design">
                See my design
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-dark" href="#code">
                See my code
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <a className="scroll-cue hero-reveal" href="#work" aria-label="Scroll to work">
        <span className="mono">Scroll</span>
        <span className="scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
