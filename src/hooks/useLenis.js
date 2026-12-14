import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lenisAtivo } from '@utils/rolarPara'

gsap.registerPlugin(ScrollTrigger)

const useLenis = () => {
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { duration: 1.6 } })
    const raf = (time) => lenis.raf(time * 1000)
    lenisAtivo.instancia = lenis

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenisAtivo.instancia = null
      lenis.destroy()
    }
  }, [])
}

export default useLenis
