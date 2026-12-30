import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { openSource, profile } from '../data'
import { ArrowUpRight, GitHubIcon } from './Icons'
import { Screenshot } from './Screenshot'

export function OpenSource() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const split = SplitText.create('.oss-title', { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: () => gsap.utils.random(-18, 18),
          duration: 1.2,
          ease: 'elastic.out(1, 0.55)',
          stagger: 0.04,
          scrollTrigger: { trigger: '.oss-title', start: 'top 85%' },
        })
        gsap.utils.toArray<HTMLElement>('.oss-item').forEach((el) => {
          gsap.from(el, { y: 50, opacity: 0, scrollTrigger: { trigger: el, start: 'top 90%' } })
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <section className="oss" id="open-source" ref={root} aria-labelledby="oss-heading">
      <p className="eyebrow mono">05 — Open source</p>
      <h2 className="oss-title display" id="oss-heading">
        Open source
      </h2>

      <ul className="oss-list">
        {openSource.map((p) => (
          <li key={p.name} className={p.image ? 'oss-item' : 'oss-item oss-item-text'}>
            {p.image && <Screenshot src={p.image} alt={`${p.name} screenshot`} />}
            <div className="site-copy">
              <h3 className="site-name">{p.name}</h3>
              <p className="project-kind mono">{p.kind}</p>
              <p>{p.summary}</p>
              <ul className="tags" aria-label="Tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${l.label}: ${p.name}`}>
                    {l.label} <ArrowUpRight />
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <a className="btn btn-dark" href={profile.links.github} target="_blank" rel="noreferrer">
        <GitHubIcon /> All repositories on GitHub
      </a>
    </section>
  )
}
