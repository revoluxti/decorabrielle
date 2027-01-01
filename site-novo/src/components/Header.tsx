import { useState } from 'react'
import { Link } from 'react-router'
import { arquivo } from '../lib/arquivo'
import { useCarrinho } from '../lib/carrinho'

export function Header() {
  const [aberto, setAberto] = useState(false)
  const { totalItens } = useCarrinho()
  const fechar = () => setAberto(false)

  return (
    <header className="header">
      <Link to="/" className="logo-link" onClick={fechar}>
        <img src={arquivo('assets/logo.png')} alt="" className="logo-img" />
        <span className="logo">DecoraGabrielle</span>
      </Link>

      <div className="header-acoes">
        <Link to="/carrinho" className="link-carrinho" onClick={fechar} aria-label={`Carrinho, ${totalItens} itens`}>
          <img src={arquivo('assets/carrinho.png')} alt="" className="icon-loja" />
          {totalItens > 0 && <span className="contador">{totalItens}</span>}
        </Link>
        <button
          type="button"
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? 'Fechar' : 'Menu'}
        </button>
      </div>

      <nav id="menu" className={aberto ? 'menu aberto' : 'menu'} aria-label="Principal">
        <ul className="nav-links" onClick={fechar}>
          <li><Link to="/">Início</Link></li>
          <li><Link to="/loja">Loja</Link></li>
          <li><Link to="/#portfolio">Portfólio</Link></li>
          <li><Link to="/#servicos">Serviços</Link></li>
          <li><a href="#contato">Contato</a></li>
          <li><Link to="/orcamento" className="cta-button">Solicitar Orçamento</Link></li>
        </ul>
      </nav>
    </header>
  )
}
