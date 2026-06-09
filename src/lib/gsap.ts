import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let didRegister = false

if (typeof window !== 'undefined' && !didRegister) {
  gsap.registerPlugin(ScrollTrigger)
  didRegister = true
}

export { gsap, ScrollTrigger }
