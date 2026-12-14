export const lenisAtivo = { instancia: null }

export const rolarPara = (seletor) => {
  if (lenisAtivo.instancia) {
    lenisAtivo.instancia.scrollTo(seletor, { duration: 1.6 })
    return
  }
  document.querySelector(seletor)?.scrollIntoView({ behavior: 'smooth' })
}
