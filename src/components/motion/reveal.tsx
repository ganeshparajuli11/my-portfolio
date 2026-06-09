import { type ReactNode, useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/use-prefers-reduced-motion'

type RevealProps = {
  children: ReactNode
  className?: string
  y?: number
  delay?: number
}

export function Reveal({
  children,
  className,
  y = 40,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: reducedMotion ? 0 : y },
        {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? 0.3 : 0.8,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 88%',
            once: true,
          },
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [delay, reducedMotion, y])

  return <div ref={ref} className={className}>{children}</div>
}
