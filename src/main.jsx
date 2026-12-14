import React from 'react'
import ReactDOM from 'react-dom/client'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'
import './styles/global.css'
import App from './App.jsx'

// As animações de entrada dependem de a página começar no topo; sem isso, ao recarregar,
// o navegador restaura a rolagem e elas disparam fora da tela. Precisa ser via ScrollTrigger,
// que sobrescreve history.scrollRestoration a cada refresh.
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.clearScrollMemory('manual')
window.scrollTo(0, 0)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
