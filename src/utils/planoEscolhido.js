export const EVENTO_PLANO = 'plano:escolhido'

export const rotuloPlano = (modalidade, plano) => `${modalidade} · ${plano.nome}`

export const escolherPlano = (rotulo) => {
  window.dispatchEvent(new CustomEvent(EVENTO_PLANO, { detail: rotulo }))
}
