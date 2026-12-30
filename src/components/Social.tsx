import { useRef, useState } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { social, type SocialPiece } from '../data'

export function Social() {
  const root = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<SocialPiece | null>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const split = SplitText.create('.social-title', { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: () => gsap.utils.random(-18, 18),
          duration: 1.2,
          ease: 'elastic.out(1, 0.55)',
          stagger: 0.04,
          scrollTrigger: { trigger: '.social-title', start: 'top 85%' },
        })
        gsap.utils.toArray<HTMLElement>('.piece').forEach((el) => {
          gsap.from(el, { y: 50, opacity: 0, scrollTrigger: { trigger: el, start: 'top 90%' } })
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  const open = (piece: SocialPiece) => {
    setActive(piece)
    dialog.current?.showModal()
  }

  return (
    <section className="social" id="social" ref={root} aria-labelledby="social-heading">
      <div className="social-inner">
        <p className="eyebrow mono">04 — Social media design</p>
        <h2 className="social-title display" id="social-heading">
          Social
        </h2>
        <p className="social-lede">
          Posts and store banners for a family of learn-to-code apps. Select a design to see it full size.
        </p>

        <ul className="pieces">
          {social.map((p) => (
            <li key={p.image} className={p.format === 'Social post' ? 'piece' : 'piece piece-wide'}>
              <button type="button" onClick={() => open(p)} aria-label={`View ${p.title} full size`}>
                <img src={p.image} alt={p.alt} width={p.width} height={p.height} loading="lazy" />
              </button>
              <p className="piece-caption">
                {p.title} <span className="mono">{p.format}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* A click on the backdrop lands on the dialog itself; Escape closes it natively. */}
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={active?.title}
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {active && <img src={active.image} alt={active.alt} width={active.width} height={active.height} />}
        <form method="dialog">
          <button className="btn btn-dark">Close</button>
        </form>
      </dialog>
    </section>
  )
}
