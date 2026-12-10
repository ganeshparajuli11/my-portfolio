import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { paper } from '../data'
import { ArrowUpRight } from './Icons'
import { Magnetic } from './Magnetic'

export function Research() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.paper', start: 'top 75%' } })
        tl.from('.paper', { y: 80, rotate: -2, opacity: 0, duration: 1.2, ease: 'expo.out' })
          .from('.paper-in', { y: 24, opacity: 0, stagger: 0.07, duration: 0.7 }, '-=0.8')
          .from('.bar-fill', { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.out', stagger: 0.15 }, '-=0.4')
        gsap.utils.toArray<HTMLElement>('.bar-num').forEach((el) => {
          const end = Number(el.dataset.value)
          const o = { v: 0 }
          tl.to(o, { v: end, duration: 1.4, ease: 'expo.out', onUpdate: () => (el.textContent = o.v.toFixed(2)) }, '<')
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="research" id="research" ref={root} aria-labelledby="research-heading">
      <div className="research-head">
        <p className="eyebrow mono">05 — Research</p>
        <h2 className="display research-title" id="research-heading">
          Published research
        </h2>
      </div>

      <article className="paper">
        <div className="paper-copy">
          <p className="mono paper-in paper-meta">
            {paper.institution} · {paper.year}
          </p>
          <h3 className="paper-in">{paper.title}</h3>
          <p className="paper-sub paper-in">{paper.subtitle}</p>
          <p className="paper-authors paper-in">{paper.authors}</p>
          <p className="paper-abstract paper-in">{paper.abstract}</p>
          <ul className="tags paper-in" aria-label="Topics">
            {paper.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="paper-in">
            <Magnetic>
              <a className="btn btn-dark" href={paper.pdf} target="_blank" rel="noreferrer">
                Read the paper (PDF) <ArrowUpRight />
              </a>
            </Magnetic>
          </div>
        </div>

        <figure className="paper-chart" aria-label="Model accuracy, R squared">
          <figcaption className="mono">Model fit (R²) on 10,387 films</figcaption>
          {paper.results.map((r) => (
            <div key={r.label} className="bar">
              <div className="bar-label">
                <span>{r.label}</span>
                <span className="bar-num mono" data-value={r.r2}>
                  {r.r2.toFixed(2)}
                </span>
              </div>
              <div className="bar-track">
                <span className="bar-fill" style={{ width: `${r.r2 * 100}%` }} />
              </div>
            </div>
          ))}
        </figure>
      </article>
    </section>
  )
}
