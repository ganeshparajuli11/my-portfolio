import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './lib/gsap'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Marquee } from './components/Marquee'
import { Experience } from './components/Experience'
import { Work } from './components/Work'
import { Design } from './components/Design'
import { Code } from './components/Code'
import { Case } from './components/Case'
import { cases } from './cases'
import { Skills } from './components/Skills'
import { Research } from './components/Research'
import { Contact } from './components/Contact'

/** Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync. */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: 0 } })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}

// Two kinds of page, each loaded in full: the home page and /projects/<slug>. Anything else shows home.
const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]
const project = cases.find((c) => c.slug === slug)

export default function App() {
  useSmoothScroll()

  // Fonts change text widths; re-measure every trigger once they're ready.
  useEffect(() => {
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh()
      // The browser looks for a link's section before React has drawn it, so go there now.
      const { hash } = window.location
      if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {project ? (
          <Case data={project} />
        ) : (
          <>
            <Hero />
            <Work />
            <Design />
            <Code />
            <About />
            <Marquee />
            <Experience />
            <Skills />
            <Research />
          </>
        )}
        <Contact />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
