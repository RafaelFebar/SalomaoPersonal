import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LuCheck } from 'react-icons/lu'
import SectionLabel from '@components/SectionLabel'
import Button from '@components/Button'
import { planos } from '@data/planos'
import { destaque } from '@utils/destaque'
import { escolherPlano, rotuloPlano } from '@utils/planoEscolhido'
import { rolarPara } from '@utils/rolarPara'
import './Planos.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const { modalidades } = planos

const contar = (seletor) => {
  gsap.utils.toArray(`${seletor} .planos__numero`).forEach((el) => {
    const valor = Number(el.dataset.valor)
    const contador = { n: 0 }
    gsap.to(contador, {
      n: valor,
      duration: 1.4,
      ease: 'power3.out',
      onUpdate: () => { el.textContent = Math.round(contador.n) },
    })
  })
}

const revelar = (cards, y, duration, stagger) => gsap.fromTo(cards,
  { y, opacity: 0 },
  { y: 0, opacity: 1, duration, stagger, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' },
)

const Preco = ({ valor }) => (
  <p className="planos__preco">
    <span className="planos__preco-moeda">R$</span>
    <span className="planos__numero" data-valor={valor}>{valor}</span>
    <span className="planos__preco-sufixo">/mês</span>
  </p>
)

const varianteBotao = (plano, escuro, escolhido) => {
  if (escolhido) return 'sucesso'
  if (plano.destaque) return 'primario'
  return escuro ? 'claro' : 'escuro'
}

const Card = ({ plano, modalidade, indice, escolhido, onEscolher }) => {
  const escuro = indice % 2 === 1

  const aoMover = (e) => {
    const { left, top } = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - top}px`)
  }

  const classes = [
    'planos__card',
    escuro && 'planos__card--escuro',
    plano.destaque && 'planos__card--destaque',
    escolhido && 'planos__card--escolhido',
  ].filter(Boolean).join(' ')

  return (
    <li
      className={classes}
      style={{ '--i': indice }}
      onMouseMove={escuro ? aoMover : undefined}
    >
      <h3 className="planos__nome">{plano.nome}</h3>
      <div className="planos__card-meta">
        <p className="planos__frequencia">{plano.frequencia}</p>
        {plano.destaque && <span className="planos__selo">Mais escolhido</span>}
      </div>

      <Preco valor={plano.valor} />

      <ul className="planos__beneficios">
        {plano.beneficios.map((beneficio) => (
          <li key={beneficio}>
            <LuCheck aria-hidden="true" />
            {beneficio}
          </li>
        ))}
      </ul>

      <Button
        variant={varianteBotao(plano, escuro, escolhido)}
        className="planos__botao"
        icone={escolhido ? LuCheck : undefined}
        aria-label={escolhido ? `${planos.selecionado}: ${plano.nome}` : `${planos.botao} ${plano.nome}`}
        onClick={() => onEscolher(plano, modalidade)}
      >
        {escolhido ? planos.selecionado : planos.botao}
      </Button>
    </li>
  )
}

const Planos = () => {
  const sectionRef = useRef(null)
  const entrouRef = useRef(false)
  const esperaRef = useRef(null)
  const [indice, setIndice] = useState(0)
  const indiceAnteriorRef = useRef(indice)
  const [escolhidoId, setEscolhidoId] = useState(null)

  const modalidade = modalidades[indice]

  const aoEscolher = (plano, nomeModalidade) => {
    setEscolhidoId(plano.id)
    escolherPlano(rotuloPlano(nomeModalidade, plano))
    clearTimeout(esperaRef.current)
    esperaRef.current = setTimeout(() => rolarPara('#formulario'), 750)
  }

  useEffect(() => () => clearTimeout(esperaRef.current), [])

  const cardsAtuais = () => sectionRef.current?.querySelectorAll('.planos__card') ?? []

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.planos__cabecalho-anima', {
        y: 32,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.planos__cabecalho', start: 'top 82%', toggleActions: 'play none none none' },
      })

      // Os cards ficam escondidos só até a lista entrar na tela; a animação busca os
      // cards atuais na hora (a troca de modalidade cria outros) e sempre termina visível.
      entrouRef.current = false
      gsap.set(cardsAtuais(), { y: 64, opacity: 0 })

      ScrollTrigger.create({
        trigger: '.planos__lista',
        start: 'top 80%',
        onEnter: () => {
          if (entrouRef.current) return
          entrouRef.current = true
          revelar(cardsAtuais(), 64, 1.1, 0.1)
          contar('.planos__lista')
        },
      })
    })
  }, { scope: sectionRef })

  useGSAP(() => {
    if (indiceAnteriorRef.current === indice) return
    indiceAnteriorRef.current = indice

    entrouRef.current = true
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      revelar(cardsAtuais(), 28, 0.8, 0.07)
      contar('.planos__lista')
    })
  }, { scope: sectionRef, dependencies: [indice] })

  return (
    <section ref={sectionRef} className="planos section" id="planos">
      <div className="container">

        <header className="planos__cabecalho">
          <div>
            <div className="planos__cabecalho-anima">
              <SectionLabel index={5} text={planos.label} />
            </div>
            <h2 className="planos__titulo planos__cabecalho-anima">{destaque(planos.titulo)}</h2>
          </div>

          <div className="planos__lado planos__cabecalho-anima">
            <p className="planos__intro">{planos.intro}</p>
            <div className="planos__seletor" role="group" aria-label="Modalidade" data-indice={indice}>
              <span className="planos__seletor-indicador" aria-hidden="true" />
              {modalidades.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`planos__seletor-opcao${i === indice ? ' is-ativa' : ''}`}
                  aria-pressed={i === indice}
                  onClick={() => setIndice(i)}
                >
                  {item.nome}
                </button>
              ))}
            </div>
          </div>
        </header>

        <ul className="planos__lista" style={{ '--colunas': modalidade.planos.length }}>
          {modalidade.planos.map((plano, i) => (
            <Card
              key={plano.id}
              plano={plano}
              modalidade={modalidade.nome}
              indice={i}
              escolhido={plano.id === escolhidoId}
              onEscolher={aoEscolher}
            />
          ))}
        </ul>

        <p className="planos__nota">{planos.nota}</p>

      </div>
    </section>
  )
}

export default Planos
