import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Button from '@components/Button'
import { banner } from '@data/banner'
import { destaque } from '@utils/destaque'
import './Banner.css'

gsap.registerPlugin(useGSAP)

const Banner = () => {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.banner__foto', {
        scale: 1.06,
        opacity: 0,
        duration: 1.8,
        ease: 'power3.out',
      })

      gsap.from('.banner__anima', {
        y: 32,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.2,
      })
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="banner" id="inicio">
      <div className="banner__foto" aria-hidden="true" />

      <div className="banner__conteudo container">

        <div className="banner__topo banner__anima">
          <span className="banner__rotulo">
            <span className="banner__ponto" aria-hidden="true" />
            {banner.rotulo}
          </span>
        </div>

        <div className="banner__base">
          <h1 className="banner__frase banner__anima">{destaque(banner.frase)}</h1>
          <div className="banner__anima">
            <Button href={banner.chamada.href}>{banner.chamada.texto}</Button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Banner
