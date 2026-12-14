import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LuArrowLeft, LuArrowRight, LuChevronDown, LuInstagram, LuSend } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import SectionLabel from '@components/SectionLabel'
import Button from '@components/Button'
import { formulario } from '@data/formulario'
import { planos } from '@data/planos'
import { contatos } from '@data/contatos'
import { estados } from '@data/estados'
import { destaque } from '@utils/destaque'
import { buscarCidades } from '@utils/cidades'
import { EVENTO_PLANO, rotuloPlano } from '@utils/planoEscolhido'
import { linkWhatsApp } from '@utils/whatsapp'
import './Formulario.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const { perguntas, resumo } = formulario
const total = perguntas.length
const RESUMO = total
const dois = (n) => String(n).padStart(2, '0')

const normalizar = (opcao) => (typeof opcao === 'string' ? { valor: opcao, texto: opcao } : opcao)

const opcoesDoPlano = (nomeModalidade) => {
  const modalidade = planos.modalidades.find(({ nome }) => nome === nomeModalidade)
  const lista = modalidade
    ? modalidade.planos.map((plano) => ({
      valor: rotuloPlano(modalidade.nome, plano),
      texto: plano.nome,
      detalhe: `${plano.frequencia} · R$ ${plano.valor}/mês`,
    }))
    : []
  return [...lista, { valor: formulario.conversar, texto: formulario.conversar }]
}

const validar = (pergunta, valor = '') => {
  const texto = String(valor).trim()
  if (!texto) return pergunta.opcional ? '' : pergunta.erro
  if (pergunta.tipo === 'texto' && texto.length < 2) return pergunta.erro
  if (pergunta.tipo === 'numero' && (Number(texto) < 10 || Number(texto) > 99)) return pergunta.erro
  return ''
}

const respostaFormatada = (pergunta, respostas) => {
  const valor = respostas[pergunta.id]?.trim()
  return valor ? `${valor}${pergunta.sufixo ?? ''}` : ''
}

const montarMensagem = (respostas) => [
  formulario.mensagemInicial,
  '',
  ...perguntas
    .filter((pergunta) => respostaFormatada(pergunta, respostas))
    .map((pergunta) => `*${pergunta.rotulo}:* ${respostaFormatada(pergunta, respostas)}`),
].join('\n')

const Campo = ({ pergunta, valor, onChange }) => {
  const comum = {
    id: `campo-${pergunta.id}`,
    className: 'formulario__campo',
    value: valor,
    placeholder: pergunta.placeholder,
    autoComplete: pergunta.autoComplete ?? 'off',
    'aria-labelledby': 'formulario-pergunta',
  }

  if (pergunta.tipo === 'texto-longo') {
    return <textarea {...comum} rows={3} onChange={(e) => onChange(e.target.value)} />
  }

  if (pergunta.tipo === 'numero') {
    return (
      <input
        {...comum}
        type="text"
        inputMode="numeric"
        onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 2))}
      />
    )
  }

  return <input {...comum} type="text" onChange={(e) => onChange(e.target.value)} />
}

// Estado e cidade: as cidades vêm do IBGE; se a consulta falhar, a cidade vira campo de texto.
const SeletorLocal = ({ pergunta, uf, cidade, onChange }) => {
  const [cidades, setCidades] = useState([])
  const [situacao, setSituacao] = useState('ocioso')

  useEffect(() => {
    if (!uf) {
      setCidades([])
      setSituacao('ocioso')
      return undefined
    }
    let ativo = true
    setSituacao('carregando')
    buscarCidades(uf)
      .then((lista) => {
        if (!ativo) return
        setCidades(lista)
        setSituacao('pronto')
      })
      .catch(() => ativo && setSituacao('erro'))
    return () => { ativo = false }
  }, [uf])

  const placeholderCidade = situacao === 'carregando' ? pergunta.carregando : pergunta.placeholderCidade

  return (
    <div className="formulario__local">
      <div className="formulario__select">
        <select
          id="campo-local"
          className="formulario__campo"
          value={uf}
          onChange={(e) => onChange(e.target.value, '')}
          aria-label="Estado"
        >
          <option value="" disabled>{pergunta.placeholderEstado}</option>
          {estados.map(({ sigla, nome }) => (
            <option key={sigla} value={sigla}>{nome}</option>
          ))}
        </select>
        <LuChevronDown aria-hidden="true" />
      </div>

      {situacao === 'erro' ? (
        <input
          className="formulario__campo"
          type="text"
          value={cidade}
          placeholder={pergunta.placeholderLivre}
          onChange={(e) => onChange(uf, e.target.value)}
          aria-label="Cidade"
        />
      ) : (
        <div className="formulario__select">
          <select
            className="formulario__campo"
            value={cidade}
            disabled={situacao !== 'pronto'}
            onChange={(e) => onChange(uf, e.target.value)}
            aria-label="Cidade"
          >
            <option value="" disabled>{placeholderCidade}</option>
            {cidades.map((nome) => (
              <option key={nome} value={nome}>{nome}</option>
            ))}
          </select>
          <LuChevronDown aria-hidden="true" />
        </div>
      )}
    </div>
  )
}

const Formulario = () => {
  const sectionRef = useRef(null)
  const palcoRef = useRef(null)
  const interagiuRef = useRef(false)
  const editandoRef = useRef(false)
  const [passo, setPasso] = useState(0)
  const passoAnteriorRef = useRef(passo)
  const [respostas, setRespostas] = useState({})
  const [erro, setErro] = useState('')

  const noResumo = passo === RESUMO
  const pergunta = perguntas[passo]
  const valor = pergunta ? respostas[pergunta.id] ?? '' : ''
  const opcoes = pergunta?.tipo === 'plano'
    ? opcoesDoPlano(respostas.modalidade)
    : pergunta?.opcoes?.map(normalizar)
  const irPara = (destino) => {
    interagiuRef.current = true
    setErro('')
    setPasso(destino)
  }

  const proximoPasso = () => {
    if (editandoRef.current) {
      editandoRef.current = false
      return RESUMO
    }
    return passo + 1
  }

  const responder = (id, novoValor) => {
    setErro('')
    setRespostas((atual) => {
      const proximo = { ...atual, [id]: novoValor }
      const planoDeOutraModalidade = id === 'modalidade'
        && atual.plano
        && atual.plano !== formulario.conversar
        && !atual.plano.startsWith(`${novoValor} ·`)
      if (planoDeOutraModalidade) delete proximo.plano
      return proximo
    })
  }

  const avancar = () => {
    const mensagemErro = validar(pergunta, valor)
    if (mensagemErro) {
      setErro(mensagemErro)
      return
    }
    irPara(proximoPasso())
  }

  const escolher = (opcao) => responder(pergunta.id, opcao)

  const responderLocal = (uf, cidade) => {
    setErro('')
    setRespostas((atual) => ({
      ...atual,
      localUf: uf,
      localCidade: cidade,
      local: uf && cidade.trim() ? `${cidade.trim()} / ${uf}` : '',
    }))
  }

  const voltar = () => {
    editandoRef.current = false
    irPara(passo - 1)
  }

  const editar = (indice, voltarAoResumo = true) => {
    editandoRef.current = voltarAoResumo
    irPara(indice)
  }

  const aoTeclar = (e) => {
    if (noResumo) return
    const elemento = e.target.tagName

    if (e.key === 'Enter') {
      if (e.target.dataset.valor) {
        e.preventDefault()
        responder(pergunta.id, e.target.dataset.valor)
        irPara(proximoPasso())
        return
      }
      if (elemento === 'BUTTON' || elemento === 'A' || (elemento === 'TEXTAREA' && e.shiftKey)) return
      e.preventDefault()
      avancar()
      return
    }

    const atalho = opcoes && elemento !== 'INPUT' && elemento !== 'TEXTAREA'
      && !e.ctrlKey && !e.metaKey && !e.altKey && /^[a-z]$/i.test(e.key)
    if (atalho) {
      const opcao = opcoes[e.key.toUpperCase().charCodeAt(0) - 65]
      if (opcao) {
        e.preventDefault()
        escolher(opcao.valor)
      }
    }
  }

  useEffect(() => {
    const aoEscolherPlano = ({ detail: rotulo }) => {
      const [modalidade] = rotulo.split(' · ')
      setRespostas((atual) => ({ ...atual, plano: rotulo, modalidade }))
    }
    window.addEventListener(EVENTO_PLANO, aoEscolherPlano)
    return () => window.removeEventListener(EVENTO_PLANO, aoEscolherPlano)
  }, [])

  useEffect(() => {
    if (!interagiuRef.current) return
    const alvo = palcoRef.current?.querySelector('.formulario__campo') ?? palcoRef.current
    alvo?.focus({ preventScroll: true })
  }, [passo])

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.formulario__cabecalho-anima', {
        y: 32,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
      })

      gsap.from('.formulario__palco', {
        y: 64,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.formulario__palco', start: 'top 85%', toggleActions: 'play none none none' },
      })
    })
  }, { scope: sectionRef })

  useGSAP(() => {
    if (passoAnteriorRef.current === passo) return
    passoAnteriorRef.current = passo

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.formulario__anima',
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power3.out' },
      )
    })
  }, { scope: sectionRef, dependencies: [passo] })

  return (
    <section ref={sectionRef} className="formulario section" id="formulario">
      <div className="container formulario__grade">

        <header className="formulario__cabecalho">
          <div className="formulario__cabecalho-anima">
            <SectionLabel index={6} text={formulario.label} tema="escuro" />
          </div>
          <h2 className="formulario__titulo formulario__cabecalho-anima">{destaque(formulario.titulo)}</h2>
          <p className="formulario__intro formulario__cabecalho-anima">{formulario.intro}</p>

          <div className="formulario__contato formulario__cabecalho-anima">
            <span className="formulario__contato-titulo">{formulario.contatoDireto}</span>
            <a href={linkWhatsApp(contatos.whatsapp.numero)} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" />
              {contatos.whatsapp.exibicao}
            </a>
            <a href={contatos.instagram.url} target="_blank" rel="noopener noreferrer">
              <LuInstagram aria-hidden="true" />
              {contatos.instagram.usuario}
            </a>
          </div>
        </header>

        <div ref={palcoRef} className="formulario__palco" tabIndex={-1} onKeyDown={aoTeclar}>
          <div className="formulario__progresso">
            <span className="formulario__contador">
              {noResumo ? 'Resumo' : <>Pergunta {dois(passo + 1)} <span>/ {dois(total)}</span></>}
            </span>
          </div>

          {noResumo ? (
            <div key="resumo" className="formulario__passo">
              <h3 id="formulario-pergunta" className="formulario__pergunta formulario__anima">{destaque(resumo.titulo)}</h3>
              <p className="formulario__resumo-texto formulario__anima">{resumo.texto}</p>

              <dl className="formulario__resumo formulario__anima">
                {perguntas.map((item, i) => (
                  <div key={item.id} className="formulario__resumo-item">
                    <dt>{item.rotulo}</dt>
                    <dd>{respostaFormatada(item, respostas) || '—'}</dd>
                    <button
                      type="button"
                      className="formulario__editar"
                      onClick={() => editar(i)}
                      aria-label={`Editar ${item.rotulo}`}
                    >
                      Editar
                    </button>
                  </div>
                ))}
              </dl>

              <div className="formulario__acoes formulario__acoes--resumo formulario__anima">
                <button type="button" className="formulario__voltar" onClick={voltar}>
                  <LuArrowLeft aria-hidden="true" /> Voltar
                </button>
                <Button
                  href={linkWhatsApp(contatos.whatsapp.numero, montarMensagem(respostas))}
                  target="_blank"
                  rel="noopener noreferrer"
                  icone={LuSend}
                >
                  {resumo.botao}
                </Button>
              </div>
            </div>
          ) : (
            <div key={passo} className="formulario__passo">
              <h3 id="formulario-pergunta" className="formulario__pergunta formulario__anima">
                {destaque(pergunta.titulo)}
              </h3>
              {pergunta.opcional && <span className="formulario__opcional formulario__anima">Opcional</span>}

              <div className="formulario__resposta formulario__anima">
                {opcoes ? (
                  <div className="formulario__opcoes" role="radiogroup" aria-labelledby="formulario-pergunta">
                    {opcoes.map((opcao, i) => (
                      <button
                        key={opcao.valor}
                        type="button"
                        role="radio"
                        data-valor={opcao.valor}
                        aria-checked={valor === opcao.valor}
                        className={`formulario__opcao${valor === opcao.valor ? ' is-escolhida' : ''}`}
                        onClick={() => escolher(opcao.valor)}
                      >
                        <span className="formulario__opcao-letra" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                        <span className="formulario__opcao-texto">
                          {opcao.texto}
                          {opcao.detalhe && <small>{opcao.detalhe}</small>}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : pergunta.tipo === 'local' ? (
                  <SeletorLocal
                    pergunta={pergunta}
                    uf={respostas.localUf ?? ''}
                    cidade={respostas.localCidade ?? ''}
                    onChange={responderLocal}
                  />
                ) : (
                  <Campo pergunta={pergunta} valor={valor} onChange={(novo) => responder(pergunta.id, novo)} />
                )}
                <p className="formulario__erro" role="alert">{erro}</p>
              </div>

              <div className="formulario__etapas">
                <ol className="formulario__etapas-lista" style={{ '--etapas': total }}>
                  {perguntas.map((item, i) => {
                    const estado = i < passo ? 'is-feita' : i === passo ? 'is-atual' : ''
                    return (
                      <li key={item.id} className={`formulario__etapa ${estado}`}>
                        <button
                          type="button"
                          disabled={i >= passo}
                          onClick={() => editar(i, false)}
                          aria-label={`Etapa ${i + 1} de ${total}: ${item.etapa}`}
                          aria-current={i === passo ? 'step' : undefined}
                          title={item.etapa}
                        >
                          <span className="formulario__etapa-barra" />
                        </button>
                      </li>
                    )
                  })}
                </ol>
                <div className="formulario__etapas-info">
                  <span>
                    {total - passo - 1 === 0
                      ? 'Última etapa'
                      : `Faltam ${total - passo - 1} etapa${total - passo - 1 > 1 ? 's' : ''}`}
                  </span>
                </div>
              </div>

              <div className="formulario__acoes formulario__anima">
                {passo > 0 && (
                  <button type="button" className="formulario__voltar" onClick={voltar}>
                    <LuArrowLeft aria-hidden="true" /> Voltar
                  </button>
                )}
                <div className="formulario__avancar">
                  <span className="formulario__dica">
                    {opcoes ? `Atalho: tecle ${opcoes.slice(0, 3).map((_, i) => String.fromCharCode(65 + i)).join(', ')}…` : 'Ou pressione Enter ↵'}
                  </span>
                  <Button onClick={avancar} icone={LuArrowRight}>
                    {editandoRef.current ? 'Salvar' : 'Continuar'}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}

export default Formulario
