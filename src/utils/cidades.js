const IBGE = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados'
const cache = new Map()

export const buscarCidades = (uf) => {
  if (!cache.has(uf)) {
    const pedido = fetch(`${IBGE}/${uf}/municipios?orderBy=nome`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error(`IBGE respondeu ${resposta.status}`)
        return resposta.json()
      })
      .then((lista) => lista.map(({ nome }) => nome))
      .catch((erro) => {
        cache.delete(uf)
        throw erro
      })
    cache.set(uf, pedido)
  }
  return cache.get(uf)
}
