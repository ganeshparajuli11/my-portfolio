import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { projects, websites } from '../data'
import { ArrowUpRight } from './Icons'
import { Screenshot } from './Screenshot'

export function Work() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const split = SplitText.create('.work-title', { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: () => gsap.utils.random(-20, 20),
          duration: 1.2,
          ease: 'elastic.out(1, 0.55)',
          stagger: 0.05,
          scrollTrigger: { trigger: '.work-title', start: 'top 85%' },
        })
        gsap.utils.toArray<HTMLElement>('.site').forEach((site) => {
          gsap.from(site, { y: 60, opacity: 0, duration: 1, scrollTrigger: { trigger: site, start: 'top 88%' } })
        })
        gsap.utils.toArray<HTMLElement>('.project').forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%' } })
          tl.from(row.querySelector('.project-rule'), { scaleX: 0, transformOrigin: 'left', duration: 1.1, ease: 'expo.out' }).from(
            row.querySelectorAll('.project-in'),
            { yPercent: 60, opacity: 0, stagger: 0.06, duration: 0.8 },
            '<0.1',
          )
        })
        return () => split.revert()
      })

      // A blob follows the pointer over the list and shows the project's kind.
      mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
        const cursor = root.current!.querySelector<HTMLElement>('.work-cursor')!
        const label = cursor.querySelector<HTMLElement>('span')!
        const xTo = gsap.quickTo(cursor, 'x', { duration: 0.5, ease: 'power3' })
        const yTo = gsap.quickTo(cursor, 'y', { duration: 0.5, ease: 'power3' })
        const list = root.current!.querySelector<HTMLElement>('.work-list')!
        const move = (e: PointerEvent) => {
          xTo(e.clientX)
          yTo(e.clientY)
        }
        const rows = gsap.utils.toArray<HTMLElement>('.project')
        const enters = rows.map((row) => {
          const fn = () => {
            label.textContent = row.dataset.kind ?? ''
            gsap.to(cursor, { scale: 1, opacity: 1, rotate: gsap.utils.random(-8, 8), duration: 0.5, ease: 'back.out(2)' })
          }
          row.addEventListener('pointerenter', fn)
          return () => row.removeEventListener('pointerenter', fn)
        })
        const leave = () => gsap.to(cursor, { scale: 0.3, opacity: 0, duration: 0.3 })
        window.addEventListener('pointermove', move)
        list.addEventListener('pointerleave', leave)
        return () => {
          window.removeEventListener('pointermove', move)
          list.removeEventListener('pointerleave', leave)
          enters.forEach((f) => f())
        }
      })
    },
    { scope: root },
  )

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-heading">
      <div className="work-head">
        <p className="eyebrow mono">03 — Selected work</p>
        <h2 className="work-title display" id="work-heading">
          Work
        </h2>
        <p className="work-lede">Websites and products I designed, built, or both.</p>
      </div>

      <ul className="sites">
        {websites.map((w) => (
          <li key={w.name} className="site">
            <Screenshot src={w.image} alt={`${w.name} home page`} />
            <div className="site-copy">
              <h3 className="site-name">{w.name}</h3>
              <p className="project-kind mono">{w.kind}</p>
              <p>{w.summary}</p>
              <ul className="tags" aria-label="Tags">
                {w.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {w.link && (
                <div className="project-links">
                  <a href={w.link.href} target="_blank" rel="noreferrer" aria-label={`${w.link.label}: ${w.name}`}>
                    {w.link.label} <ArrowUpRight />
                  </a>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="work-sub mono">More work</h3>
      <ol className="work-list">
        {projects.map((p, i) => (
          <li key={p.name} className="project" data-kind={p.kind}>
            <span className="project-rule" aria-hidden="true" />
            <span className="project-idx mono project-in">{String(i + 1).padStart(2, '0')}</span>
            <div className="project-main">
              <h4 className="project-name project-in">{p.name}</h4>
              <p className="project-kind mono project-in">{p.kind}</p>
            </div>
            <div className="project-detail project-in">
              <p>{p.summary}</p>
              <ul className="tags" aria-label="Tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.links && (
                <div className="project-links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label} <ArrowUpRight />
                    </a>
                  ))}
                </div>
              )}
            </div>
            <span className="project-year mono project-in">{p.year}</span>
          </li>
        ))}
      </ol>
      <div className="work-cursor" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
