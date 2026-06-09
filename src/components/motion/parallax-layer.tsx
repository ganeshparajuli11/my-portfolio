import { type ReactNode, useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/use-prefers-reduced-motion'

type ParallaxLayerProps = {
  children: ReactNode
  className?: string
  speed?: number
  axis?: 'x' | 'y'
}

export function ParallaxLayer({
  children,
  className,
  speed = 80,
  axis = 'y',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!ref.current || reducedMotion) return

    const distance = axis === 'y' ? { y: speed } : { x: speed }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { [axis]: -speed * 0.25 },
        {
          ...distance,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            scrub: 0.8,
            start: 'top bottom',
            end: 'bottom top',
          },
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [axis, reducedMotion, speed])

  return <div ref={ref} className={className}>{children}</div>
}
