import { Link } from 'react-router'
import type { Produto } from '../data/produtos'
import { useCarrinho } from '../lib/carrinho'

export function BotaoAdicionar({ produto }: { produto: Produto }) {
  const { itens, adicionar } = useCarrinho()
  const quantidade = itens.find((i) => i.produto.id === produto.id)?.quantidade ?? 0

  if (!produto.disponivel) return <button type="button" className="cta-button" disabled>Esgotado</button>
  return (
    <div className="adicionar">
      <button type="button" className="cta-button" onClick={() => adicionar(produto.id)}>
        Adicionar<span className="so-leitor"> {produto.nome}</span>
      </button>
      <span role="status">
        {quantidade > 0 && <Link to="/carrinho" className="link-texto">{quantidade} no carrinho</Link>}
      </span>
    </div>
  )
}
