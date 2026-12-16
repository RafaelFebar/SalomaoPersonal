import { useEffect, useRef } from 'react'
import { LuArrowUpRight, LuInstagram, LuX } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import Logo from '@components/Logo'
import Button from '@components/Button'
import { navegacao } from '@data/navegacao'
import { contatos } from '@data/contatos'
import { rodape } from '@data/rodape'
import { linkWhatsApp } from '@utils/whatsapp'
import { lenisAtivo, rolarPara } from '@utils/rolarPara'
import './SideBar.css'

const SideBar = ({ aberto, onFechar }) => {
  const fecharRef = useRef(null)

  useEffect(() => {
    if (!aberto) return

    lenisAtivo.instancia?.stop()
    document.documentElement.style.overflow = 'hidden'
    fecharRef.current?.focus({ preventScroll: true })

    const aoTeclar = (e) => e.key === 'Escape' && onFechar()
    window.addEventListener('keydown', aoTeclar)

    return () => {
      window.removeEventListener('keydown', aoTeclar)
      document.documentElement.style.overflow = ''
      lenisAtivo.instancia?.start()
    }
  }, [aberto, onFechar])

  const navegar = (e, href) => {
    e.preventDefault()
    onFechar()
    setTimeout(() => rolarPara(href), 350)
  }

  return (
    <div className={`menu-lateral${aberto ? ' is-aberto' : ''}`} aria-hidden={!aberto}>
      <div className="menu-lateral__fundo" onClick={onFechar} />

      <aside id="menu-lateral" className="menu-lateral__painel" role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent>
        <div className="menu-lateral__topo">
          <Logo tom="claro" />
          <button ref={fecharRef} type="button" className="menu-lateral__fechar" onClick={onFechar}>
            Fechar <LuX aria-hidden="true" />
          </button>
        </div>

        <nav className="menu-lateral__nav" aria-label="Seções">
          <ol>
            {navegacao.map(({ texto, href }, i) => (
              <li key={href} style={{ '--i': i }}>
                <a href={href} onClick={(e) => navegar(e, href)}>
                  <span className="menu-lateral__numero">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu-lateral__texto">{texto}</span>
                  <LuArrowUpRight className="menu-lateral__seta" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="menu-lateral__rodape">
          <dl className="menu-lateral__info">
            <div>
              <dt>Atendimento</dt>
              <dd>{rodape.atendimento.join(' · ')}</dd>
            </div>
            <div>
              <dt>Registro</dt>
              <dd>{contatos.cref}</dd>
            </div>
          </dl>

          <div className="menu-lateral__redes">
            <a href={linkWhatsApp(contatos.whatsapp.numero)} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" />
              {contatos.whatsapp.exibicao}
            </a>
            <a href={contatos.instagram.url} target="_blank" rel="noopener noreferrer">
              <LuInstagram aria-hidden="true" />
              {contatos.instagram.usuario}
            </a>
          </div>

          <Button
            href={rodape.chamada.href}
            className="menu-lateral__cta"
            onClick={(e) => navegar(e, rodape.chamada.href)}
          >
            {rodape.chamada.texto}
          </Button>
        </div>
      </aside>

      <span className="menu-lateral__faixa menu-lateral__faixa--topo" aria-hidden="true" />
      <span className="menu-lateral__faixa menu-lateral__faixa--base" aria-hidden="true" />
    </div>
  )
}

export default SideBar
