import { useCallback, useEffect, useRef, useState } from 'react'
import Logo from '@components/Logo'
import SideBar from '@components/SideBar'
import { rodape } from '@data/rodape'
import './Header.css'

const Header = () => {
  const ultimoScrollRef = useRef(0)
  const [solido, setSolido] = useState(false)
  const [passouBanner, setPassouBanner] = useState(false)
  const [escondido, setEscondido] = useState(false)
  const [aberto, setAberto] = useState(false)

  const fechar = useCallback(() => setAberto(false), [])

  useEffect(() => {
    const aoRolar = () => {
      const y = window.scrollY
      setSolido(y > 80)
      setPassouBanner(y > window.innerHeight * 0.75)
      if (y > ultimoScrollRef.current + 4 && y > 320) setEscondido(true)
      else if (y < ultimoScrollRef.current - 4) setEscondido(false)
      ultimoScrollRef.current = y
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const classes = [
    'cabecalho',
    solido && 'is-solido',
    escondido && !aberto && 'is-escondido',
  ].filter(Boolean).join(' ')

  return (
    <>
      <header className={classes}>
        <div className="container cabecalho__interno">
          <a href="#inicio" className="cabecalho__logo" aria-label="Pedro Salomão — voltar ao início">
            <Logo tom={solido ? 'escuro' : 'claro'} />
          </a>

          <div className="cabecalho__acoes">
            <a
              href={rodape.chamada.href}
              className={`cabecalho__cta${passouBanner ? ' is-visivel' : ''}`}
              tabIndex={passouBanner ? undefined : -1}
              aria-hidden={!passouBanner}
            >
              <span className="cabecalho__cta-ponto" aria-hidden="true" />
              {rodape.chamada.texto}
            </a>
            <button
              type="button"
              className="cabecalho__menu"
              onClick={() => setAberto(true)}
              aria-expanded={aberto}
              aria-controls="menu-lateral"
            >
              <span className="cabecalho__menu-texto">Menu</span>
              <span className="cabecalho__menu-icone" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <SideBar aberto={aberto} onFechar={fechar} />
    </>
  )
}

export default Header
