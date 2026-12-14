import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Barra from './Barra.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const SectionLabel = ({ index, text, tema = 'claro' }) => {
  const ref = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top 90%', toggleActions: 'play none none none' },
      })

      tl.from('.section-label__texto', { opacity: 0, y: 8, duration: 0.6, ease: 'power3.out' })
        .from('.barra--esquerda .barra__eixo', { scaleX: 0, transformOrigin: '100% 50%', duration: 0.7, ease: 'power3.inOut' }, 0.1)
        .from('.barra--direita .barra__eixo', { scaleX: 0, transformOrigin: '100% 50%', duration: 0.7, ease: 'power3.inOut' }, 0.1)
        .from('.barra__anilha', {
          scaleY: 0,
          transformOrigin: '50% 50%',
          duration: 0.5,
          stagger: { each: 0.08, from: 'end' },
          ease: 'back.out(3)',
        }, 0.55)
    })
  }, { scope: ref })

  return (
    <p ref={ref} className={`section-label section-label--${tema}`}>
      <span className="section-label__index">({String(index).padStart(2, '0')})</span>
      <Barra lado="esquerda" />
      <span className="section-label__texto">{text}</span>
      <Barra lado="direita" />
    </p>
  )
}

export default SectionLabel
