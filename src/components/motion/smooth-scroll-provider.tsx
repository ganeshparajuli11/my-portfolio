import { type ReactNode, useEffect } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger } from '../../lib/gsap'

type SmoothScrollProviderProps = {
  children: ReactNode
  enabled: boolean
}

export function SmoothScrollProvider({ children, enabled }: SmoothScrollProviderProps) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    const lenis = new Lenis({
      duration: 1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1,
      syncTouch: false,
    })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }

    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [enabled])

  return <>{children}</>
}
