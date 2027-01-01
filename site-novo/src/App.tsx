import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Carrinho } from './pages/Carrinho'
import { Inicio } from './pages/Inicio'
import { Loja } from './pages/Loja'
import { Orcamento } from './pages/Orcamento'
import { Portfolio } from './pages/Portfolio'
import { ProdutoPagina } from './pages/Produto'

/** Leva à seção da âncora (#servicos) ou ao topo ao trocar de página. */
function Rolagem() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const alvo = hash ? document.getElementById(hash.slice(1)) : null
    if (alvo) alvo.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const NaoEncontrada = () => (
  <section className="section pagina">
    <h1>Página não encontrada</h1>
    <Link to="/" className="cta-button">Voltar ao início</Link>
  </section>
)

export const App = () => (
  <>
    <Rolagem />
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/loja" element={<Loja />} />
        <Route path="/loja/:categoria" element={<Loja />} />
        <Route path="/produto/:id" element={<ProdutoPagina />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/orcamento" element={<Orcamento />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </main>
    <Footer />
  </>
)
