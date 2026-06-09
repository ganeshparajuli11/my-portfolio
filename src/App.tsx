import { useLayoutEffect, useRef } from 'react'
import './App.css'
import { SmoothScrollProvider } from './components/motion/smooth-scroll-provider'
import { Reveal } from './components/motion/reveal'
import { ParallaxLayer } from './components/motion/parallax-layer'
import { SectionTransition } from './components/motion/section-transition'
import { gsap } from './lib/gsap'
import { usePrefersReducedMotion } from './hooks/use-prefers-reduced-motion'
import { useMediaQuery } from './hooks/use-media-query'

const heroLetters = 'Portfolio'.split('')

const experiences = [
  {
    title: 'Full Stack Developer / Product Designer',
    company: 'Blynt Tech',
    location: 'Kathmandu',
    date: 'Jun 2025 - Mar 2026',
    bullets: [
      'Built HimalayanUltra with event listings, registrations, and winner highlights.',
      'Shipped RaceTiming with service discovery and inquiry journeys.',
      'Delivered Flutter hospital management app for appointments and reports.',
    ],
  },
  {
    title: 'UI/UX Designer -> Team Lead',
    company: 'Void Nepal Pvt Ltd · Codynn',
    location: 'Kathmandu',
    date: 'Jun 2022 - Mar 2025',
    bullets: [
      'Grew from UI/UX designer to team lead driving design and content delivery.',
      'Led web and mobile launches with consistent systems and clean handoffs.',
      'Directed research, wireframes, prototypes, and usability testing.',
      'Aligned design decisions with product and engineering goals.',
    ],
  },
  {
    title: 'UI/UX Designer',
    company: 'FlipIQ',
    location: 'Kathmandu',
    date: 'Sep 2025 - Dec 2025',
    bullets: [
      'Designed real-estate platform flows for buyers, sellers, and agents.',
      'Mapped listing, buying, and selling journeys for clarity and speed.',
      'Collaborated with teams to align UX with product requirements.',
    ],
  },
]

const skills = ['Frontend', 'Backend', 'Design', 'Mobile']

function App() {
  const heroRef = useRef<HTMLElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const expRef = useRef<HTMLElement>(null)
  const skillsRef = useRef<HTMLElement>(null)

  const prefersReducedMotion = usePrefersReducedMotion()
  const isTabletUp = useMediaQuery('(min-width: 768px)')
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const enableSmoothScroll = !prefersReducedMotion && isTabletUp

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-bg-blob', { opacity: 0, scale: 0.9, duration: 0.8 })
        .from('.hero-letter', { yPercent: 110, opacity: 0, stagger: 0.06, duration: 0.8 }, '-=0.4')
        .from('.hero-portrait', { x: 32, opacity: 0, duration: 0.8 }, '-=0.45')
        .from('.hero-meta > *', { y: 18, opacity: 0, stagger: 0.12, duration: 0.5 }, '-=0.25')

      if (prefersReducedMotion || !heroRef.current) return

      gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
        .to('.hero-title', { yPercent: -20, scale: 0.94, transformOrigin: '50% 50%' }, 0)
        .to('.hero-portrait', { yPercent: 12, xPercent: 3 }, 0)
        .to('.hero-bg-blob', { yPercent: -12, xPercent: 6 }, 0)
    }, heroRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-line', {
        y: prefersReducedMotion ? 0 : 24,
        opacity: 0,
        duration: prefersReducedMotion ? 0.2 : 0.6,
        stagger: 0.08,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 70%',
          once: true,
        },
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const counter = { value: 0 }

        gsap.to(counter, {
          value: target,
          duration: prefersReducedMotion ? 0.01 : 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}+`
          },
        })
      })
    }, aboutRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  useLayoutEffect(() => {
    const section = expRef.current
    if (!section || prefersReducedMotion || !isDesktop) return

    const ctx = gsap.context(() => {
      gsap.set('.exp-role', { autoAlpha: 0, y: 60 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=180%',
          scrub: 1,
          pin: true,
        },
      })

      gsap.utils.toArray<HTMLElement>('.exp-role').forEach((_, index) => {
        const isLast = index === experiences.length - 1

        timeline
          .to(`.exp-role-${index + 1}`, { autoAlpha: 1, y: 0, duration: 0.28 })
          .from(`.exp-role-${index + 1} .exp-bullet`, { autoAlpha: 0, y: 20, stagger: 0.07, duration: 0.2 }, '<0.05')

        if (!isLast) {
          timeline.to(`.exp-role-${index + 1}`, { autoAlpha: 0, y: -40, duration: 0.2 }, '+=0.22')
        }
      })
    }, expRef)

    return () => ctx.revert()
  }, [isDesktop, prefersReducedMotion])

  useLayoutEffect(() => {
    const section = skillsRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom top',
            scrub: 1,
          },
        })
          .fromTo('.skills-core-word', { scale: 0.86, y: 20 }, { scale: 1.04, y: -14, ease: 'none' })
          .fromTo('.skills-orbit', { rotate: -10 }, { rotate: 12, ease: 'none' }, 0)
      }

      gsap.from('.skill-card', {
        opacity: 0,
        y: prefersReducedMotion ? 0 : 20,
        stagger: 0.12,
        duration: prefersReducedMotion ? 0.2 : 0.6,
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 82%',
          once: true,
        },
      })
    }, skillsRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <SmoothScrollProvider enabled={enableSmoothScroll}>
      <div className={`app ${prefersReducedMotion ? 'reduced-motion' : ''}`}>
        <main>
          <section className="hero" id="hero" ref={heroRef}>
            <ParallaxLayer className="hero-bg-blob" speed={58}>
              <span />
            </ParallaxLayer>
            <div className="hero-stage">
              <h1 className="hero-title" aria-label="Portfolio">
                {heroLetters.map((letter, index) => (
                  <span key={`${letter}-${index}`} className="hero-letter">
                    {letter}
                  </span>
                ))}
              </h1>

              <img className="hero-portrait" src="/portrait-cutout.png" alt="Ganesh Parajuli" />

              <div className="hero-meta">
                <p className="hero-name">Ganesh Parajuli</p>
                <a className="hero-email" href="mailto:parajuliganesh44@gmail.com">parajuliganesh44@gmail.com</a>
                <div className="hero-social">
                  <a href="https://www.instagram.com/ganeshparajuli44" target="_blank" rel="noreferrer">Instagram</a>
                  <a href="https://www.linkedin.com/in/ganesh-parajuli" target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
                <p className="hero-role">Full Stack Developer · Product Designer</p>
              </div>
            </div>
          </section>

          <SectionTransition from="green" to="cream" />

          <section className="about" id="about" ref={aboutRef}>
            <div className="about-layout">
              <ParallaxLayer className="about-portrait-wrap" speed={90}>
                <Reveal>
                  <img className="about-portrait" src="/portrait-full.png" alt="Ganesh in profile" />
                </Reveal>
              </ParallaxLayer>

              <div className="about-content">
                <Reveal className="about-heading-wrap" y={20}>
                  <h2 className="about-heading">Who am I</h2>
                </Reveal>

                <p className="about-bio">
                  <span className="about-line">I am a full-stack product architect who pairs AI-augmented development</span>
                  <span className="about-line">with strong software architecture to ship polished interfaces quickly.</span>
                  <span className="about-line">As a cybersecurity tutor, I design with an adversarial mindset.</span>
                  <span className="about-line">I bridge rapid execution, intuitive UX, and resilient defense.</span>
                  <span className="about-line">I build tools that help teams move at the speed of thought.</span>
                </p>

                <div className="about-stats">
                  <ParallaxLayer className="stat-card" speed={38}><strong data-count="3">0+</strong><span>years in product</span></ParallaxLayer>
                  <ParallaxLayer className="stat-card" speed={48}><strong data-count="6">0+</strong><span>projects built</span></ParallaxLayer>
                  <ParallaxLayer className="stat-card" speed={58}><strong data-count="3">0+</strong><span>teams led</span></ParallaxLayer>
                </div>
              </div>
            </div>
          </section>

          <SectionTransition from="cream" to="green" />

          <section className="experience" id="experience" ref={expRef}>
            <div className="experience-stage">
              <Reveal y={24}>
                <h2 className="experience-heading">Experience</h2>
              </Reveal>

              <div className="experience-journey">
                {experiences.map((role, index) => (
                  <article key={role.title} className={`exp-role exp-role-${index + 1}`}>
                    <ParallaxLayer className="exp-role-blob" speed={36 + index * 14}>
                      <span />
                    </ParallaxLayer>
                    <div className="exp-role-content">
                      <div className="exp-role-top">
                        <span className="exp-number">{String(index + 1).padStart(2, '0')}</span>
                        <div>
                          <h3>{role.title}</h3>
                          <p>{role.company} · {role.location} / {role.date}</p>
                        </div>
                      </div>
                      <ul>
                        {role.bullets.map((bullet) => (
                          <li key={bullet} className="exp-bullet">{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <SectionTransition from="green" to="cream" />

          <section className="skills" id="skills" ref={skillsRef}>
            <div className="skills-stage">
              <div className="skills-core">
                <h2 className="skills-core-word">Skill</h2>
                <span className="skills-orbit" aria-hidden="true">creative system · product thinking · engineering</span>
              </div>

              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <article key={skill} className={`skill-card skill-card-${index + 1}`} tabIndex={0}>
                    <h3>{skill}</h3>
                    <p>
                      {skill === 'Frontend' && 'React, TypeScript, animation systems, responsive interfaces.'}
                      {skill === 'Backend' && 'APIs, auth flows, data modeling, system-level integration.'}
                      {skill === 'Design' && 'UX architecture, visual systems, micro-interactions, prototypes.'}
                      {skill === 'Mobile' && 'Flutter experiences, adaptive layouts, product-focused shipping.'}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </SmoothScrollProvider>
  )
}

export default App
