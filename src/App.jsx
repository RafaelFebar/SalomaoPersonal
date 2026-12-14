import Home from './pages/Home.jsx'
import Header from '@components/Header'
import Footer from '@components/Footer'
import useLenis from '@hooks/useLenis'

function App() {
  useLenis()

  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
  )
}

export default App
