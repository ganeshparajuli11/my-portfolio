import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { blobPath } from '../lib/blob'
import { experiences } from '../data'

const shapes = experiences.map((_, i) => [
  blobPath({ seed: 101 + i * 7, points: 9, variance: 0.08, rx: 48, ry: 47 }),
  blobPath({ seed: 203 + i * 5, points: 9, variance: 0.1, rx: 48, ry: 47 }),
])

export function Experience() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION.full, () => {
        const split = SplitText.create('.exp-title', { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 120,
          scaleY: 1.6,
          transformOrigin: '50% 100%',
          duration: 1.2,
          ease: 'elastic.out(1, 0.5)',
          stagger: 0.04,
          scrollTrigger: { trigger: '.exp-title', start: 'top 85%' },
        })
        shapes.forEach(([, b], i) => {
          gsap.to(`.exp-card-${i} .exp-blob path`, {
            attr: { d: b },
            duration: 5 + i,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })
        })
        return () => split.revert()
      })

      // Desktop: the section pins and the cards travel sideways.
      mm.add(MOTION.desktop, () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-pin',
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        gsap.utils.toArray<HTMLElement>('.exp-card').forEach((card) => {
          gsap.from(card.querySelectorAll('.exp-reveal'), {
            y: 40,
            opacity: 0,
            stagger: 0.08,
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 75%' },
          })
          gsap.fromTo(
            card,
            { rotate: 1.5 },
            {
              rotate: -1.5,
              ease: 'none',
              scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
        gsap.to('.exp-progress span', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.exp-pin', start: 'top top', end: () => '+=' + distance(), scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="exp" id="experience" ref={root} aria-labelledby="exp-heading">
      <div className="exp-pin">
        <div className="exp-track" ref={track}>
          <header className="exp-head">
            <p className="eyebrow mono">02 — Experience</p>
            <h2 className="exp-title display" id="exp-heading">
              Experience
            </h2>
            <p className="exp-lede">Four years across design leadership and full-stack delivery.</p>
          </header>

          {experiences.map((role, i) => (
            <article key={role.company} className={`exp-card exp-card-${i}`}>
              <svg className="exp-blob" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={shapes[i][0]} />
              </svg>
              <div className="exp-body">
                <div className="exp-top exp-reveal">
                  <span className="exp-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{role.title}</h3>
                    <p className="exp-meta">
                      {role.company} · {role.location}
                    </p>
                    <p className="exp-date mono">{role.date}</p>
                  </div>
                </div>
                <ul>
                  {role.bullets.map((b) => (
                    <li key={b} className="exp-reveal">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="exp-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
