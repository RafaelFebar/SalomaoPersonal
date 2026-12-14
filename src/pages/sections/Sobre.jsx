import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LuDumbbell } from 'react-icons/lu'
import SectionLabel from '@components/SectionLabel'
import Odometer from '@components/Odometer'
import { sobre } from '@data/sobre'
import { destaque } from '@utils/destaque'
import './Sobre.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const palavrasDoManifesto = sobre.manifesto.split(' ').map((palavra) => ({
  texto: palavra.replace(/\*/g, ''),
  destaque: palavra.startsWith('*'),
}))

const Sobre = () => {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.sobre__palavra',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.sobre__manifesto',
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: true,
          },
        },
      )

      const foto = gsap.timeline({
        scrollTrigger: {
          trigger: '.sobre__foto',
          start: 'top 90%',
          end: 'top 30%',
          scrub: true,
        },
      })
      foto
        .fromTo('.sobre__foto-mascara', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' })
        .fromTo('.sobre__foto-midia', { scale: 1.35 }, { scale: 1, ease: 'none' }, 0)

      gsap.from('.sobre__paragrafo', {
        y: 32,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sobre__texto', start: 'top 82%', toggleActions: 'play none none none' },
      })

      gsap.from('.sobre__credencial-linha', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: '.sobre__credenciais', start: 'top 85%', toggleActions: 'play none none none' },
      })

      gsap.from('.sobre__credencial-conteudo', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        delay: 0.25,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sobre__credenciais', start: 'top 85%', toggleActions: 'play none none none' },
      })

      gsap.from('.sobre__assinatura', {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 1.6,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: '.sobre__assinatura', start: 'top 92%', toggleActions: 'play none none none' },
      })

      gsap.from('.sobre__numero-divisor', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: '.sobre__numeros', start: 'top 85%', toggleActions: 'play none none none' },
      })

      gsap.from('.sobre__numero-icone svg', {
        rotate: -35,
        scale: 0.6,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
        ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.sobre__numeros', start: 'top 85%', toggleActions: 'play none none none' },
      })
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="sobre section" id="sobre">
      <div className="container">

        <SectionLabel index={1} text={sobre.label} />

        <h2 className="sobre__manifesto">
          {palavrasDoManifesto.map(({ texto, destaque }, i) => (
            <span key={i} className={`sobre__palavra${destaque ? ' accent' : ''}`}>
              {texto}{' '}
            </span>
          ))}
        </h2>

        <div className="sobre__grid">

          <figure className="sobre__foto">
            <div className="sobre__foto-mascara">
              {sobre.foto ? (
                <img
                  src={sobre.foto}
                  alt="Pedro Salomão, personal trainer"
                  className="sobre__foto-midia"
                  loading="lazy"
                />
              ) : (
                <div className="sobre__foto-midia sobre__foto-placeholder" aria-hidden="true">
                  <span className="sobre__foto-monograma">PS</span>
                  <span className="sobre__foto-aviso">Foto do Pedro em breve</span>
                </div>
              )}
            </div>
            <figcaption className="sobre__foto-legenda">
              <span>Pedro Salomão</span>
              <span>{sobre.legenda}</span>
            </figcaption>
          </figure>

          <div className="sobre__conteudo">
            <div className="sobre__texto">
              {sobre.paragrafos.map((paragrafo, i) => (
                <p key={i} className="sobre__paragrafo">{paragrafo}</p>
              ))}
            </div>

            <dl className="sobre__credenciais">
              {sobre.credenciais.map(({ titulo, valor }) => (
                <div key={titulo} className="sobre__credencial">
                  <span className="sobre__credencial-linha" aria-hidden="true" />
                  <div className="sobre__credencial-conteudo">
                    <dt>{titulo}</dt>
                    <dd>{destaque(valor)}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <p className="sobre__assinatura">{sobre.assinatura}</p>
          </div>

        </div>

        <ul className="sobre__numeros">
          {sobre.numeros.map(({ valor, prefixo, sufixo, icone, label }, i) => (
            <li key={label} className="sobre__numero">
              {i > 0 && <span className="sobre__numero-divisor" aria-hidden="true" />}
              {icone
                ? <span className="sobre__numero-icone" aria-hidden="true"><LuDumbbell /></span>
                : <Odometer valor={valor} prefixo={prefixo} sufixo={sufixo} />}
              <span className="sobre__numero-label">{label}</span>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}

export default Sobre
