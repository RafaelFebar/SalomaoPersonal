import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LuChevronsLeftRight, LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import SectionLabel from '@components/SectionLabel'
import { antesDepois } from '@data/antesDepois'
import { destaque } from '@utils/destaque'
import './AntesDepois.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const { casos } = antesDepois
const total = String(casos.length).padStart(2, '0')
const limitar = (valor) => Math.min(100, Math.max(0, valor))

const Foto = ({ src, tipo, nome }) => (
  src ? (
    <img src={src} alt={`${nome}, ${tipo}`} className="antes-depois__foto" loading="lazy" draggable="false" />
  ) : (
    <div className={`antes-depois__foto antes-depois__placeholder antes-depois__placeholder--${tipo}`}>
      <span className="antes-depois__placeholder-texto">{tipo}</span>
      <span className="antes-depois__placeholder-aviso">Foto em breve</span>
    </div>
  )
)

const AntesDepois = () => {
  const sectionRef = useRef(null)
  const molduraRef = useRef(null)
  const alcaRef = useRef(null)
  const manualRef = useRef(false)
  const arrastandoRef = useRef(false)
  const [atual, setAtual] = useState(0)
  const atualAnteriorRef = useRef(atual)

  const caso = casos[atual]

  const aplicarPosicao = (valor) => {
    const posicao = limitar(valor)
    molduraRef.current.style.setProperty('--pos', `${posicao}%`)
    alcaRef.current.setAttribute('aria-valuenow', Math.round(posicao))
  }

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const proxy = { pos: 88 }

      gsap.to(proxy, {
        pos: 12,
        ease: 'none',
        onUpdate: () => !manualRef.current && aplicarPosicao(proxy.pos),
        scrollTrigger: {
          trigger: molduraRef.current,
          start: 'top 75%',
          end: 'bottom 40%',
          scrub: 0.6,
        },
      })

      gsap.from('.antes-depois__moldura', {
        clipPath: 'inset(12% 12% 12% 12%)',
        duration: 1.4,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: '.antes-depois__moldura', start: 'top 85%', toggleActions: 'play none none none' },
      })

      gsap.from('.antes-depois__cabecalho-anima', {
        y: 32,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.antes-depois__cabecalho', start: 'top 82%', toggleActions: 'play none none none' },
      })
    })
  }, { scope: sectionRef })

  useGSAP(() => {
    if (atualAnteriorRef.current === atual) return
    atualAnteriorRef.current = atual

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.antes-depois__foto',
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' },
      )
      gsap.fromTo('.antes-depois__info-anima',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power3.out' },
      )
    })
  }, { scope: sectionRef, dependencies: [atual] })

  const posicaoDoPonteiro = (e) => {
    const { left, width } = molduraRef.current.getBoundingClientRect()
    return ((e.clientX - left) / width) * 100
  }

  const aoPressionar = (e) => {
    manualRef.current = true
    arrastandoRef.current = true
    molduraRef.current.setPointerCapture(e.pointerId)
    aplicarPosicao(posicaoDoPonteiro(e))
  }

  const aoMover = (e) => {
    if (arrastandoRef.current) aplicarPosicao(posicaoDoPonteiro(e))
  }

  const aoSoltar = () => {
    arrastandoRef.current = false
  }

  const aoTeclar = (e) => {
    const passos = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }
    if (!(e.key in passos)) return
    e.preventDefault()
    manualRef.current = true
    const atualPos = Number(alcaRef.current.getAttribute('aria-valuenow'))
    aplicarPosicao(atualPos + passos[e.key])
  }

  const trocar = (direcao) => {
    setAtual((i) => (i + direcao + casos.length) % casos.length)
  }

  return (
    <section ref={sectionRef} className="antes-depois section" id="resultados">
      <div className="container">

        <header className="antes-depois__cabecalho">
          <div>
            <div className="antes-depois__cabecalho-anima">
              <SectionLabel index={3} text={antesDepois.label} />
            </div>
            <h2 className="antes-depois__titulo antes-depois__cabecalho-anima">{destaque(antesDepois.titulo)}</h2>
          </div>
          <p className="antes-depois__intro antes-depois__cabecalho-anima">{antesDepois.intro}</p>
        </header>

        <div
          ref={molduraRef}
          className="antes-depois__moldura"
          style={{ '--pos': '50%' }}
          onPointerDown={aoPressionar}
          onPointerMove={aoMover}
          onPointerUp={aoSoltar}
          onPointerCancel={aoSoltar}
        >
          <div className="antes-depois__camada">
            <Foto src={caso.depois} tipo="depois" nome={caso.nome} />
          </div>
          <div className="antes-depois__camada antes-depois__camada--antes">
            <Foto src={caso.antes} tipo="antes" nome={caso.nome} />
          </div>

          <span className="antes-depois__etiqueta antes-depois__etiqueta--antes">Antes</span>
          <span className="antes-depois__etiqueta antes-depois__etiqueta--depois">Depois</span>

          <div className="antes-depois__divisor">
            <span
              ref={alcaRef}
              className="antes-depois__alca"
              role="slider"
              tabIndex={0}
              aria-label="Comparar antes e depois"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={50}
              onKeyDown={aoTeclar}
            >
              <LuChevronsLeftRight />
            </span>
          </div>
        </div>

        <div className="antes-depois__info">
          <dl className="antes-depois__dados">
            <div className="antes-depois__dado antes-depois__info-anima">
              <dt>Aluno</dt>
              <dd>{caso.nome}</dd>
            </div>
            <div className="antes-depois__dado antes-depois__info-anima">
              <dt>Objetivo</dt>
              <dd>{caso.objetivo}</dd>
            </div>
            <div className="antes-depois__dado antes-depois__info-anima">
              <dt>Tempo</dt>
              <dd>{caso.tempo}</dd>
            </div>
            <div className="antes-depois__dado antes-depois__info-anima">
              <dt>Resultado</dt>
              <dd>{caso.resultado}</dd>
            </div>
          </dl>

          <div className="antes-depois__navegacao">
            <span className="antes-depois__contador">
              {String(atual + 1).padStart(2, '0')} <span>/ {total}</span>
            </span>
            <button type="button" className="antes-depois__seta" onClick={() => trocar(-1)} aria-label="Resultado anterior">
              <LuArrowLeft />
            </button>
            <button type="button" className="antes-depois__seta" onClick={() => trocar(1)} aria-label="Próximo resultado">
              <LuArrowRight />
            </button>
          </div>
        </div>

        <p className="antes-depois__aviso">{antesDepois.aviso}</p>

      </div>
    </section>
  )
}

export default AntesDepois
