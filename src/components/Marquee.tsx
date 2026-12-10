import { useRef } from 'react'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'
import { marquee } from '../data'

/** Endless tool ticker. It speeds up and flips direction with your scroll. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const loop = gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 })
        let dir = 1
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const v = self.getVelocity()
            if (Math.abs(v) > 50) dir = v > 0 ? 1 : -1
            gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 400, 5)), duration: 0.2, overwrite: true })
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' })
          },
        })
        gsap.fromTo('.marquee', { rotate: -2.5 }, {
          rotate: 1.5,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: root },
  )

  const row = [...marquee, ...marquee]
  return (
    <div className="marquee-wrap" ref={root} aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track">
          {row.map((t, i) => (
            <span key={i}>
              {t}
              <svg viewBox="0 0 20 20">
                <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
