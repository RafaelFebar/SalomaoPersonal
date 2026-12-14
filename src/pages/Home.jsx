import Banner from './sections/Banner.jsx'
import Sobre from './sections/Sobre.jsx'
import ComoFunciona from './sections/ComoFunciona.jsx'
import AntesDepois from './sections/AntesDepois.jsx'
import Depoimentos from './sections/Depoimentos.jsx'
import Planos from './sections/Planos.jsx'
import Formulario from './sections/Formulario.jsx'

function Home() {
  return (
    <main>
      <Banner />
      <Sobre />
      <ComoFunciona />
      <AntesDepois />
      <Depoimentos />
      <Planos />
      <Formulario />
    </main>
  )
}

export default Home
