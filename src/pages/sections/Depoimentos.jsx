import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import SectionLabel from '@components/SectionLabel'
import { depoimentos } from '@data/depoimentos'
import { destaque } from '@utils/destaque'
import './Depoimentos.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const { itens } = depoimentos
const total = String(itens.length).padStart(2, '0')
const DURACAO = 8

const iniciais = (nome) => nome.split(' ').map((parte) => parte[0]).join('').slice(0, 2)

const Depoimentos = () => {
  const sectionRef = useRef(null)
  const progressoRef = useRef(null)
  const visivelRef = useRef(false)
  const [atual, setAtual] = useState(0)

  const item = itens[atual]

  const trocar = (direcao) => setAtual((i) => (i + direcao + itens.length) % itens.length)

  const atualizarPausa = () => {
    const tween = progressoRef.current
    if (!tween) return
    if (visivelRef.current) tween.resume()
    else tween.pause()
  }

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.depoimentos__cabecalho-anima', {
        y: 32,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' },
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 30%',
        onToggle: ({ isActive }) => {
          visivelRef.current = isActive
          atualizarPausa()
        },
      })
    })
  }, { scope: sectionRef })

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.depoimentos__palavra', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.018,
        ease: 'power3.out',
      })
      gsap.from('.depoimentos__autor-anima', {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.3,
        ease: 'power3.out',
      })

      progressoRef.current = gsap.fromTo(
        `.depoimentos__barra:nth-child(${atual + 1}) .depoimentos__barra-cheia`,
        { scaleX: 0 },
        { scaleX: 1, duration: DURACAO, ease: 'none', paused: true, onComplete: () => trocar(1) },
      )
      atualizarPausa()

      return () => { progressoRef.current = null }
    })
  }, { scope: sectionRef, dependencies: [atual], revertOnUpdate: true })

  return (
    <section ref={sectionRef} className="depoimentos section" id="depoimentos">
      <div className="container">

        <header className="depoimentos__cabecalho">
          <div>
            <div className="depoimentos__cabecalho-anima">
              <SectionLabel index={4} text={depoimentos.label} />
            </div>
            <h2 className="depoimentos__titulo depoimentos__cabecalho-anima">{destaque(depoimentos.titulo)}</h2>
          </div>

          <div className="depoimentos__navegacao depoimentos__cabecalho-anima">
            <span className="depoimentos__contador">
              {String(atual + 1).padStart(2, '0')} <span>/ {total}</span>
            </span>
            <button type="button" className="depoimentos__seta" onClick={() => trocar(-1)} aria-label="Depoimento anterior">
              <LuArrowLeft />
            </button>
            <button type="button" className="depoimentos__seta" onClick={() => trocar(1)} aria-label="Próximo depoimento">
              <LuArrowRight />
            </button>
          </div>
        </header>

        <div className="depoimentos__palco">
          <span className="depoimentos__aspas" aria-hidden="true">“</span>

          <figure className="depoimentos__figura" aria-live="polite">
            <blockquote key={atual} className="depoimentos__texto">
              {item.texto.split(' ').map((palavra, i) => (
                <span key={i} className="depoimentos__palavra">{palavra} </span>
              ))}
            </blockquote>

            <figcaption className="depoimentos__autor">
              <span className="depoimentos__avatar depoimentos__autor-anima" aria-hidden="true">
                {iniciais(item.nome)}
              </span>
              <span className="depoimentos__autor-dados depoimentos__autor-anima">
                <span className="depoimentos__nome">{item.nome}</span>
                <span className="depoimentos__detalhe">{item.detalhe}</span>
              </span>
              <span className="depoimentos__resultado depoimentos__autor-anima">{item.resultado}</span>
            </figcaption>
          </figure>
        </div>

        <div className="depoimentos__barras" role="tablist" aria-label="Escolher depoimento">
          {itens.map(({ nome }, i) => (
            <button
              key={nome}
              type="button"
              role="tab"
              aria-selected={i === atual}
              aria-label={`Depoimento de ${nome}`}
              className={`depoimentos__barra${i < atual ? ' is-vista' : ''}${i === atual ? ' is-atual' : ''}`}
              onClick={() => setAtual(i)}
            >
              <span className="depoimentos__barra-cheia" />
            </button>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Depoimentos
