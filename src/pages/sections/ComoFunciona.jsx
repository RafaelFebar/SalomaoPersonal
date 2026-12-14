import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LuMessagesSquare, LuNotebookPen, LuDumbbell, LuTrendingUp, LuArrowRight } from 'react-icons/lu'
import SectionLabel from '@components/SectionLabel'
import { comoFunciona } from '@data/comoFunciona'
import { destaque } from '@utils/destaque'
import './ComoFunciona.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const ICONES = {
  conversa: LuMessagesSquare,
  planejamento: LuNotebookPen,
  treino: LuDumbbell,
  evolucao: LuTrendingUp,
}

const total = String(comoFunciona.etapas.length).padStart(2, '0')

const ComoFunciona = () => {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const section = sectionRef.current
    const etapas = gsap.utils.toArray('.como__etapa')
    const mm = gsap.matchMedia()

    mm.add({
      horizontal: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      vertical: '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
    }, ({ conditions }) => {
      if (conditions.horizontal) {
        section.classList.add('como--horizontal')

        const trilho = section.querySelector('.como__trilho')
        const distancia = () => trilho.scrollWidth - window.innerWidth
        const fimDoPin = () => `+=${distancia()}`

        const mover = gsap.to(trilho, {
          x: () => -distancia(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: fimDoPin,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })

        gsap.fromTo('.como__progresso-barra', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: fimDoPin, scrub: 1 },
        })

        // A primeira etapa já está na tela quando o pin começa, então anima com a entrada da seção.
        // A última termina de preencher quando o trilho para, senão o número nunca fica completo.
        etapas.forEach((etapa, i) => {
          const ultima = i === etapas.length - 1
          const gatilhoNumero = i === 0
            ? { trigger: section, start: 'top 75%', end: 'top top', scrub: true }
            : { trigger: etapa, containerAnimation: mover, start: 'left 90%', end: ultima ? 'right right' : 'left 40%', scrub: true }
          const gatilhoConteudo = i === 0
            ? { trigger: section, start: 'top 35%', toggleActions: 'play none none reverse' }
            : { trigger: etapa, containerAnimation: mover, start: 'left 70%', toggleActions: 'play none none reverse' }

          gsap.fromTo(etapa.querySelector('.como__numero-cheio'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: gatilhoNumero },
          )

          gsap.from(etapa.querySelectorAll('.como__anima'), {
            y: 48,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: gatilhoConteudo,
          })
        })

        return () => section.classList.remove('como--horizontal')
      }

      gsap.fromTo('.como__linha-progresso', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.como__etapas', start: 'top 65%', end: 'bottom 65%', scrub: true },
      })

      etapas.forEach((etapa) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: etapa, start: 'top 75%', toggleActions: 'play none none none' },
        })
        tl.fromTo(etapa.querySelector('.como__numero-cheio'),
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut' },
        ).from(etapa.querySelectorAll('.como__anima'), {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
        }, 0.2)
      })
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="como" id="como-funciona">
      <div className="como__trilho">

        <header className="como__intro">
          <SectionLabel index={2} text={comoFunciona.label} tema="escuro" />
          <h2 className="como__titulo">{destaque(comoFunciona.titulo)}</h2>
          <p className="como__texto-intro">{comoFunciona.intro}</p>
          <p className="como__dica" aria-hidden="true">
            {comoFunciona.dica}
            <LuArrowRight />
          </p>
        </header>

        <div className="como__etapas">
          <span className="como__linha" aria-hidden="true">
            <span className="como__linha-progresso" />
          </span>

          <ol className="como__lista">
            {comoFunciona.etapas.map(({ icone, titulo, texto, itens }, i) => {
              const Icone = ICONES[icone]
              const numero = String(i + 1).padStart(2, '0')

              return (
                <li key={titulo} className="como__etapa">
                  <div className="como__etapa-topo">
                    <span className="como__icone"><Icone /></span>
                    <span className="como__contador">Etapa {numero} / {total}</span>
                  </div>

                  <span className="como__numero" aria-hidden="true">
                    <span className="como__numero-contorno">{numero}</span>
                    <span className="como__numero-cheio">{numero}</span>
                  </span>

                  <div className="como__etapa-corpo">
                    <h3 className="como__etapa-titulo como__anima">{destaque(titulo)}</h3>
                    <p className="como__etapa-texto como__anima">{texto}</p>
                    <ul className="como__itens">
                      {itens.map((item) => (
                        <li key={item} className="como__item como__anima">{item}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

      </div>

      <div className="como__progresso" aria-hidden="true">
        <span className="como__progresso-barra" />
      </div>
    </section>
  )
}

export default ComoFunciona
