import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { websites } from '../data'
import { cases } from '../cases'
import { ArrowUpRight } from './Icons'
import { Compare } from './Compare'
import { Screenshot } from './Screenshot'

const taan = cases.find((c) => c.slug === 'taan')!

/** Projects that are both design and code. Work that is mainly one or the other follows in Design and Code. */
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
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-heading">
      <div className="work-head">
        <h2 className="work-title display" id="work-heading">
          Work
        </h2>
        <p className="work-lede">
          Designed and coded together. For one side only, go to <a href="#design">design</a> or <a href="#code">code</a>.
        </p>
      </div>

      <article className="feature">
        <Compare />
        <div className="feature-copy">
          <h3 className="feature-name">{taan.name}</h3>
          <div>
            <p className="project-kind mono">{taan.kind}</p>
            <p>{taan.summary} Drag across the screen to see the code behind it.</p>
          </div>
          <div className="project-links">
            <a href="/projects/taan">Read the story</a>
            <a href={taan.links[0].href} target="_blank" rel="noreferrer" aria-label="See Taan live">
              {taan.links[0].label} <ArrowUpRight />
            </a>
          </div>
        </div>
      </article>

      <ul className="sites">
        {websites.map((w) => (
          <li key={w.name} className="site">
            <Screenshot src={w.image} alt={w.alt ?? `${w.name} home page`} />
            <div className="site-copy">
              <h3 className="site-name">{w.name}</h3>
              <p className="project-kind mono">{w.kind}</p>
              <p>{w.summary}</p>
              <ul className="tags" aria-label="Tags">
                {w.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-links">
                {w.project && (
                  <a href={`/projects/${w.project}`} aria-label={`Read the story of ${w.name}`}>
                    Read the story
                  </a>
                )}
                {w.link && (
                  <a href={w.link.href} target="_blank" rel="noreferrer" aria-label={`${w.link.label}: ${w.name}`}>
                    {w.link.label} <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
