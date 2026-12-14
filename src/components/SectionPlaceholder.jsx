import './SectionPlaceholder.css'

const SectionPlaceholder = ({ etapa, nome }) => {
  return (
    <section className="section-placeholder">
      <p className="section-placeholder__etapa">Etapa {etapa}</p>
      <p className="section-placeholder__nome">{nome}</p>
    </section>
  )
}

export default SectionPlaceholder
