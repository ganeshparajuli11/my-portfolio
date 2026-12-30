import { Fragment, useRef, useState, type CSSProperties } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

// Shortened from site/desk.tsx in the Taan repository, which draws the screen in the picture.
const code = `<Table
  caption="Bookings"
  rows={rows}
  columns={[
    { label: "Guest", cell: (r) =>
      <Avatar name={r.guest} /> },
    { label: "Room", cell: (r) => r.room },
    { label: "Status", cell: (r) =>
      <Tag status={r.status}>{r.word}</Tag> },
  ]}
/>
<Progress label="Rooms taken"
  value={rows.length} max={BEDS} />
<Notice status="warn"
  title="Jonas Weber hasn't replied">
  Hold the Dhaulagiri room until 6 pm.
</Notice>
<Switch label="Take walk-in guests" />`

/** Strings and component names get a colour; everything else stays plain. */
const tokens = code.split(/("[^"]*"|<\/?[A-Z]\w*)/).map((t, i) => (
  <Fragment key={i}>{i % 2 ? <span className={t[0] === '"' ? 'tk-str' : 'tk-tag'}>{t}</span> : t}</Fragment>
))

/** One screen, two views: drag to uncover its code on the left or its design on the right. */
export function Compare() {
  const root = useRef<HTMLDivElement>(null)
  const [split, setSplit] = useState(46)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION.full, () => {
        const pos = { v: 8 }
        const tween = gsap.to(pos, {
          v: 46,
          duration: 1.6,
          ease: 'expo.inOut',
          onUpdate: () => setSplit(pos.v),
          scrollTrigger: { trigger: root.current, start: 'top 65%' },
        })
        // The visitor's hand wins over the intro.
        const stop = () => tween.kill()
        const el = root.current!
        el.addEventListener('pointerdown', stop)
        el.addEventListener('keydown', stop)
        return () => {
          el.removeEventListener('pointerdown', stop)
          el.removeEventListener('keydown', stop)
        }
      })
    },
    { scope: root },
  )

  return (
    <div className="compare" ref={root} style={{ '--v': split / 100 } as CSSProperties}>
      <pre className="compare-code" aria-hidden="true">
        <code>{tokens}</code>
      </pre>
      <picture className="compare-design">
        <source media="(max-width: 640px)" srcSet="/work/taan-desk-phone.webp" width={792} height={1140} />
        <img
          src="/work/taan-desk.webp"
          alt="A homestay booking screen made with Taan: guests with woven avatars, payment status, rooms taken and a warning."
          width={2368}
          height={968}
          loading="lazy"
        />
      </picture>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Show more code or more design"
        aria-valuetext={`${Math.round(split)}% code, ${100 - Math.round(split)}% design`}
      />
      <span className="compare-handle" aria-hidden="true">
        <i>Code</i>
        <i>Design</i>
      </span>
    </div>
  )
}
