import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { profile } from '../data'
import { ArrowUpRight, GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons'
import { Magnetic } from './Magnetic'

export function Contact() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const split = SplitText.create('.contact-title', { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 130,
          rotate: () => gsap.utils.random(-25, 25),
          duration: 1.4,
          ease: 'elastic.out(1, 0.45)',
          stagger: 0.05,
          scrollTrigger: { trigger: '.contact-title', start: 'top 85%' },
        })
        gsap.from('.contact-in', {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: '.contact-mail', start: 'top 90%' },
        })
        // The section rises over the previous one like a sheet.
        gsap.from(root.current, {
          borderRadius: '50% 50% 0 0 / 120px 120px 0 0',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: true },
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  const year = new Date().getFullYear()

  return (
    <section className="contact" id="contact" ref={root} aria-labelledby="contact-heading">
      <p className="eyebrow mono">06 — Contact</p>
      <h2 className="contact-title display" id="contact-heading">
        Let’s talk
      </h2>
      <p className="contact-lede contact-in">
        Open to full-time roles and freelance projects in product engineering and design. Tell me what you’re
        building.
      </p>

      <Magnetic strength={0.15}>
        <a className="contact-mail contact-in" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowUpRight />
        </a>
      </Magnetic>

      <div className="contact-row contact-in">
        <a href={profile.links.github} target="_blank" rel="noreferrer">
          <GitHubIcon /> GitHub
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
          <LinkedInIcon /> LinkedIn
        </a>
        <a href={profile.links.instagram} target="_blank" rel="noreferrer">
          <InstagramIcon /> Instagram
        </a>
        <a href={profile.cv} target="_blank" rel="noreferrer">
          Résumé (PDF) <ArrowUpRight />
        </a>
      </div>

      <footer className="footer">
        <span className="mono">© {year} {profile.name}</span>
        <span className="mono">{profile.location}</span>
        <span className="mono">Built with React, TypeScript & GSAP</span>
        <a className="mono" href="#top">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
