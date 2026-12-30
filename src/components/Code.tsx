import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { openSource, profile } from '../data'
import { ArrowUpRight, GitHubIcon } from './Icons'
import { Screenshot } from './Screenshot'

/** Work that is mainly code: open source apps and tools. */
export function Code() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const split = SplitText.create('.code-title', { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: () => gsap.utils.random(-18, 18),
          duration: 1.2,
          ease: 'elastic.out(1, 0.55)',
          stagger: 0.04,
          scrollTrigger: { trigger: '.code-title', start: 'top 85%' },
        })
        gsap.utils.toArray<HTMLElement>('.code-item').forEach((el) => {
          gsap.from(el, { y: 50, opacity: 0, scrollTrigger: { trigger: el, start: 'top 90%' } })
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <section className="code" id="code" ref={root} aria-labelledby="code-heading">
      <div className="code-inner">
      <h2 className="code-title display" id="code-heading">
        Code
      </h2>
      <p className="code-lede">Open source apps and tools. Every one is free to use, and you can read how it works.</p>

      <ul className="code-list">
        {openSource.map((p) => (
          <li key={p.name} className={p.image ? 'code-item' : 'code-item code-item-text'}>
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
                {p.project && (
                  <a href={`/projects/${p.project}`} aria-label={`Read the story of ${p.name}`}>
                    Read the story
                  </a>
                )}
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

      <a className="btn btn-light" href={profile.links.github} target="_blank" rel="noreferrer">
        <GitHubIcon /> All repositories on GitHub
      </a>
      </div>
    </section>
  )
}
