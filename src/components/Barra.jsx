const Barra = ({ lado = 'esquerda', className = '' }) => {
  return (
    <svg
      className={`barra barra--${lado} ${className}`}
      viewBox="0 0 44 18"
      aria-hidden="true"
    >
      <rect className="barra__eixo" x="11" y="8" width="33" height="2" />
      <rect className="barra__anilha" x="0" y="0" width="4" height="18" rx="1" />
      <rect className="barra__anilha" x="6" y="3.5" width="3" height="11" rx="1" />
    </svg>
  )
}

export default Barra
