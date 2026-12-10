import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { blobPath, doubleEllipse, ellipseLength } from '../lib/blob'
import { skills, type SkillGroup } from '../data'

// Ring geometry, in the cluster's own 400 × 260 viewBox.
const RX = 176
const RY = 112
const RING = doubleEllipse(200, 130, RX, RY)
const LAP = ellipseLength(RX, RY)

// The two big background blobs, plus the shapes they morph into.
const blobTR = [
  blobPath({ seed: 7, points: 9, variance: 0.2, rx: 48, ry: 46 }),
  blobPath({ seed: 42, points: 9, variance: 0.24, rx: 48, ry: 46 }),
]
const blobBL = [
  blobPath({ seed: 3, points: 9, variance: 0.22, rx: 47, ry: 47 }),
  blobPath({ seed: 77, points: 9, variance: 0.2, rx: 47, ry: 47 }),
]

/** One skill area: a big squashed word with its skills running around it. */
function Cluster({ group }: { group: SkillGroup }) {
  // Repeat short lists so every ring is evenly filled instead of stretched.
  const once = group.items.join('  ·  ') + '  ·  '
  const ringText = once.repeat(Math.max(1, Math.round(110 / once.length)))
  return (
    <div className={`cluster cluster-${group.key}`}>
      <svg viewBox="0 0 400 260" className="cluster-art" aria-hidden="true">
        <path id={`ring-${group.key}`} d={RING} fill="none" />
        <text className="cluster-ring">
          <textPath href={`#ring-${group.key}`} startOffset="0" textLength={LAP} lengthAdjust="spacing">
            {ringText}
          </textPath>
        </text>
        <g className="cluster-word-wrap">
          <text
            className="cluster-word"
            x="200"
            y="168"
            textAnchor="middle"
            textLength="290"
            lengthAdjust="spacingAndGlyphs"
          >
            {group.label.toUpperCase()}
          </text>
        </g>
      </svg>
      <div className="sr-only">
        <h3>{group.label}</h3>
        <ul>
          {group.items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Skills() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        // Skill text loops around each word forever; hovering a cluster speeds it up.
        const loops = gsap.utils.toArray<SVGTextPathElement>('.cluster-ring textPath').map((tp, i) =>
          gsap.fromTo(
            tp,
            { attr: { startOffset: i % 2 ? LAP : 0 } },
            { attr: { startOffset: i % 2 ? 0 : LAP }, duration: 34 + i * 4, ease: 'none', repeat: -1 },
          ),
        )
        const hovers = gsap.utils.toArray<HTMLElement>('.cluster').map((el, i) => {
          const on = () => {
            gsap.to(loops[i], { timeScale: 4, duration: 0.6 })
            gsap.to(el.querySelector('.cluster-word-wrap'), { scale: 1.06, rotate: i % 2 ? 2 : -2, duration: 0.8, ease: 'elastic.out(1, 0.4)', transformOrigin: '50% 50%' })
          }
          const off = () => {
            gsap.to(loops[i], { timeScale: 1, duration: 1 })
            gsap.to(el.querySelector('.cluster-word-wrap'), { scale: 1, rotate: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
          }
          el.addEventListener('pointerenter', on)
          el.addEventListener('pointerleave', off)
          return () => {
            el.removeEventListener('pointerenter', on)
            el.removeEventListener('pointerleave', off)
          }
        })

        // Blobs breathe on their own and stretch as the section scrolls.
        gsap.to('.sk-blob-tr path', { attr: { d: blobTR[1] }, duration: 7, yoyo: true, repeat: -1, ease: 'sine.inOut' })
        gsap.to('.sk-blob-bl path', { attr: { d: blobBL[1] }, duration: 8, yoyo: true, repeat: -1, ease: 'sine.inOut' })

        const title = SplitText.create('.skills-title', { type: 'chars' })
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.skills-stage', start: 'top 70%' } })
        tl.from('.sk-blob', { scale: 0, transformOrigin: '50% 50%', duration: 1.6, ease: 'elastic.out(1, 0.5)', stagger: 0.15 })
          .from(
            title.chars,
            { yPercent: 140, scaleY: 0.4, rotate: (i) => (i % 2 ? 16 : -16), duration: 1.4, ease: 'elastic.out(1, 0.45)', stagger: 0.07 },
            '-=1.3',
          )
          .from('.cluster-word-wrap', { scale: 0, transformOrigin: '50% 50%', duration: 1.2, ease: 'elastic.out(1, 0.5)', stagger: 0.12 }, '-=1.1')
          .from('.cluster-ring', { opacity: 0, duration: 1, stagger: 0.12 }, '-=1')
          .from('.skill-col', { y: 30, opacity: 0, stagger: 0.08, duration: 0.8 }, '-=0.8')

        gsap.to('.sk-blob-tr', {
          yPercent: -12,
          rotate: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
        gsap.to('.sk-blob-bl', {
          yPercent: 10,
          rotate: -10,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
        gsap.to('.skills-title', {
          yPercent: -16,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })

        return () => {
          hovers.forEach((f) => f())
          title.revert()
        }
      })
    },
    { scope: root },
  )

  return (
    <section className="skills" id="skills" ref={root} aria-labelledby="skills-heading">
      <p className="eyebrow mono skills-eyebrow">04 — Skills</p>
      <div className="skills-stage">
        <svg className="sk-blob sk-blob-tr" viewBox="0 0 100 100" aria-hidden="true">
          <path d={blobTR[0]} />
        </svg>
        <svg className="sk-blob sk-blob-bl" viewBox="0 0 100 100" aria-hidden="true">
          <path d={blobBL[0]} />
        </svg>

        <h2 className="skills-title display" id="skills-heading">
          Skills
        </h2>

        {skills.map((g) => (
          <Cluster key={g.key} group={g} />
        ))}
      </div>

      {/* Plain, scannable version for recruiters and small screens. */}
      <div className="skill-cols">
        {skills.map((g) => (
          <div key={g.key} className="skill-col" aria-hidden="true">
            <h3 className="mono">{g.label}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
