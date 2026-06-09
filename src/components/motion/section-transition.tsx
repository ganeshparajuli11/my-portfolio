import { ParallaxLayer } from './parallax-layer'

type SectionTransitionProps = {
  from: 'green' | 'cream'
  to: 'green' | 'cream'
}

export function SectionTransition({ from, to }: SectionTransitionProps) {
  return (
    <div className={`section-transition section-transition-${from}-to-${to}`} aria-hidden="true">
      <ParallaxLayer className="section-transition-blob section-transition-blob-a" speed={40}>
        <span />
      </ParallaxLayer>
      <ParallaxLayer className="section-transition-blob section-transition-blob-b" speed={65}>
        <span />
      </ParallaxLayer>
    </div>
  )
}
