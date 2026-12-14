export const destaque = (texto) =>
  texto.split(/(\*[^*]+\*)/).map((parte, i) =>
    parte.startsWith('*')
      ? <span key={i} className="accent">{parte.slice(1, -1)}</span>
      : parte,
  )
