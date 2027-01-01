import { Link, useParams } from 'react-router'
import { BotaoAdicionar } from '../components/BotaoAdicionar'
import { ImagemProduto } from '../components/ImagemProduto'
import { CATEGORIAS, PRODUTOS } from '../data/produtos'
import { formatarPreco } from '../lib/whatsapp'

export function ProdutoPagina() {
  const { id } = useParams()
  const produto = PRODUTOS.find((p) => p.id === id)

  if (!produto) {
    return (
      <section className="section pagina">
        <h1>Produto não encontrado</h1>
        <Link to="/loja" className="cta-button">Ver a loja</Link>
      </section>
    )
  }

  const categoria = CATEGORIAS.find((c) => c.id === produto.categoria)!
  return (
    <section className="section pagina">
      <div className="painel produto-detalhe">
        <ImagemProduto produto={produto} />
        <div>
          <Link to={`/loja/${categoria.id}`} className="link-texto">{categoria.nome}</Link>
          <h1>{produto.nome}</h1>
          <p>{produto.descricao}</p>
          <p className="preco">{formatarPreco(produto.preco)}</p>
          <BotaoAdicionar produto={produto} />
        </div>
      </div>
    </section>
  )
}
