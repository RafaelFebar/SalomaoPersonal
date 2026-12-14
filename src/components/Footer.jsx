import { LuArrowUp, LuInstagram } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import Logo from '@components/Logo'
import Button from '@components/Button'
import { navegacao } from '@data/navegacao'
import { contatos } from '@data/contatos'
import { rodape } from '@data/rodape'
import { linkWhatsApp } from '@utils/whatsapp'
import { rolarPara } from '@utils/rolarPara'
import './Footer.css'

const Footer = () => (
  <footer className="rodape">
    <div className="container">
      <div className="rodape__grade">
        <div className="rodape__marca">
          <Logo completa />
          <Button href={rodape.chamada.href} variant="escuro">{rodape.chamada.texto}</Button>
        </div>

        <nav className="rodape__coluna" aria-label="Seções">
          <h3 className="rodape__titulo">Navegação</h3>
          <ul>
            {navegacao.map(({ texto, href }) => (
              <li key={href}><a href={href}>{texto}</a></li>
            ))}
          </ul>
        </nav>

        <div className="rodape__coluna">
          <h3 className="rodape__titulo">Contato</h3>
          <ul>
            <li>
              <a href={linkWhatsApp(contatos.whatsapp.numero)} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" /> {contatos.whatsapp.exibicao}
              </a>
            </li>
            <li>
              <a href={contatos.instagram.url} target="_blank" rel="noopener noreferrer">
                <LuInstagram aria-hidden="true" /> {contatos.instagram.usuario}
              </a>
            </li>
          </ul>
        </div>

        <div className="rodape__coluna">
          <h3 className="rodape__titulo">Atendimento</h3>
          <ul>
            {rodape.atendimento.map((linha) => <li key={linha}>{linha}</li>)}
            <li>{contatos.cref}</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="container">
      <div className="rodape__base">
        <p className="rodape__copy">{rodape.copyright}</p>
        <a
          className="rodape__dev"
          href={linkWhatsApp(rodape.desenvolvedor.numero, rodape.desenvolvedor.mensagem)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp aria-hidden="true" /> {rodape.desenvolvedor.texto}
        </a>
        <button type="button" className="rodape__topo" onClick={() => rolarPara('#inicio')}>
          {rodape.voltarAoTopo} <LuArrowUp aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
)

export default Footer
