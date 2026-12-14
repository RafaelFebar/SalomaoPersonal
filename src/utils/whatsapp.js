export const linkWhatsApp = (numero, mensagem = '') =>
  `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`
