import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './Odometer.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const CICLO = [...'0123456789', ...'0123456789']
const PASSO = 100 / CICLO.length

// Cada dígito para no segundo ciclo da tira para dar uma volta completa antes de assentar.
const posicaoFinal = (digito) => -(10 + Number(digito)) * PASSO

const Odometer = ({ valor, prefixo = '', sufixo = '' }) => {
  const ref = useRef(null)
  const digitos = String(valor).split('')

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tiras = gsap.utils.toArray('.odometer__tira', ref.current)

      tiras.forEach((tira, i) => {
        gsap.fromTo(
          tira,
          { y: 0, yPercent: 0 },
          {
            y: 0,
            yPercent: posicaoFinal(digitos[i]),
            duration: 1.6 + (tiras.length - i) * 0.25,
            ease: 'power4.out',
            scrollTrigger: { trigger: ref.current, start: 'top 88%', toggleActions: 'play none none reset' },
          },
        )
      })
    })
  }, { scope: ref })

  return (
    <span ref={ref} className="odometer" aria-label={`${prefixo}${valor}${sufixo}`}>
      <span aria-hidden="true" className="odometer__inner">
        {prefixo && <span className="odometer__extra">{prefixo}</span>}
        {digitos.map((digito, i) => (
          <span key={i} className="odometer__janela">
            <span
              className="odometer__tira"
              style={{ transform: `translateY(${posicaoFinal(digito)}%)` }}
            >
              {CICLO.map((n, j) => <span key={j}>{n}</span>)}
            </span>
          </span>
        ))}
        {sufixo && <span className="odometer__extra">{sufixo}</span>}
      </span>
    </span>
  )
}

export default Odometer
