import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { bio, education, stats } from '../data'

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const title = SplitText.create('.about-title', { type: 'chars' })
        gsap.from(title.chars, {
          yPercent: 110,
          rotate: () => gsap.utils.random(-18, 18),
          duration: 1.2,
          ease: 'elastic.out(1, 0.6)',
          stagger: 0.045,
          scrollTrigger: { trigger: '.about-title', start: 'top 80%' },
        })

        // Bio reads in line by line as it scrolls past.
        const lines = SplitText.create('.about-bio p', { type: 'lines', mask: 'lines' })
        gsap.from(lines.lines, {
          yPercent: 100,
          duration: 0.9,
          stagger: 0.06,
          scrollTrigger: { trigger: '.about-bio', start: 'top 80%' },
        })

        gsap.from('.about-photo', {
          clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)',
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.about-photo', start: 'top 80%' },
        })
        gsap.to('.about-photo img', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })

        // Stats: circles pop, numbers count up.
        gsap.from('.stat', {
          scale: 0.5,
          opacity: 0,
          duration: 1.1,
          ease: 'elastic.out(1, 0.55)',
          stagger: 0.12,
          scrollTrigger: { trigger: '.stats', start: 'top 85%' },
        })
        gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
          const end = Number(el.dataset.value)
          const counter = { v: 0 }
          gsap.to(counter, {
            v: end,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
            onUpdate: () => (el.textContent = String(Math.round(counter.v))),
          })
        })

        gsap.from('.edu-item', {
          y: 30,
          opacity: 0,
          stagger: 0.12,
          scrollTrigger: { trigger: '.edu', start: 'top 85%' },
        })

        return () => {
          title.revert()
          lines.revert()
        }
      })
    },
    { scope: root },
  )

  return (
    <section className="about" id="about" ref={root} aria-labelledby="about-heading">
      <div className="about-grid">
        <figure className="about-photo">
          <img src="/portrait-full.webp" alt="Ganesh Parajuli" width={525} height={649} loading="lazy" />
        </figure>

        <div className="about-copy">
          <p className="eyebrow mono">01 — About</p>
          <h2 className="about-title display" id="about-heading">
            Who am I
          </h2>
          <div className="about-bio">
            {bio.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>

          <ul className="stats" aria-label="At a glance">
            {stats.map((s, i) => (
              <li key={s.label} className={`stat stat-${i}`}>
                <span className="stat-value">
                  <span className="stat-num" data-value={s.value}>
                    {s.value}
                  </span>
                  <sup>{s.suffix}</sup>
                </span>
                <span className="stat-label">{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="edu">
            <h3 className="mono">Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.title} className="edu-item">
                  <strong>{e.title}</strong>
                  <span>{e.place}</span>
                  <time className="mono">{e.date}</time>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
