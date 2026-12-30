import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './lib/gsap'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Marquee } from './components/Marquee'
import { Experience } from './components/Experience'
import { Work } from './components/Work'
import { Social } from './components/Social'
import { OpenSource } from './components/OpenSource'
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

export default function App() {
  useSmoothScroll()

  // Fonts change text widths; re-measure every trigger once they're ready.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Experience />
        <Work />
        <Social />
        <OpenSource />
        <Skills />
        <Research />
        <Contact />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
