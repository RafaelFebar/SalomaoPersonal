import './Logo.css'

// tom "claro" para fundos escuros (PS branco), "escuro" para fundos claros (cores originais).
const Logo = ({ tom = 'escuro', completa = false, className = '' }) => {
  if (completa) {
    return (
      <img
        src="/logo/logo.webp"
        alt="Pedro Salomão · Personal Trainer"
        className={`logo-completa ${className}`}
        width="720"
        height="308"
      />
    )
  }

  return (
    <span className={`logo logo--${tom} ${className}`}>
      <span className="logo__simbolo">
        <img src="/logo/simbolo.webp" alt="" className="logo__img logo__img--original" width="480" height="136" />
        <img src="/logo/simbolo-claro.webp" alt="" className="logo__img logo__img--claro" width="480" height="136" />
      </span>
      <span className="logo__nome">
        Pedro
        <br />
        Salomão
      </span>
    </span>
  )
}

export default Logo
