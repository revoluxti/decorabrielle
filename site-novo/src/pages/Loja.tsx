import { useState } from 'react'
import { Link, NavLink, useParams } from 'react-router'
import { BotaoAdicionar } from '../components/BotaoAdicionar'
import { ImagemProduto } from '../components/ImagemProduto'
import { CATEGORIAS, PRODUTOS, type Produto } from '../data/produtos'
import { formatarPreco } from '../lib/whatsapp'

/** Ignora acentos e maiúsculas: "balao" encontra "Balão". */
const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
/** "balões" e "balão" viram a mesma palavra. */
const singular = (s: string) => s.replace(/oes\b/g, 'ao').replace(/s\b/g, '')

function combina(produto: Produto, busca: string) {
  const categoria = CATEGORIAS.find((c) => c.id === produto.categoria)!.nome
  const texto = normalizar(`${produto.nome} ${produto.descricao} ${categoria}`)
  const indice = `${texto} ${singular(texto)}`
  return normalizar(busca).split(/\s+/).every((t) => indice.includes(t) || indice.includes(singular(t)))
}

export function Loja() {
  const { categoria } = useParams()
  const [busca, setBusca] = useState('')
  const atual = CATEGORIAS.find((c) => c.id === categoria)
  const lista = PRODUTOS.filter(
    (p) => (!categoria || p.categoria === categoria) && combina(p, busca),
  )

  return (
    <section className="section pagina">
      <h1>{atual?.nome ?? 'Loja'}</h1>
      <p className="subtitulo">{atual?.descricao ?? 'Tudo para montar a sua festa.'}</p>

      <nav className="filtros" aria-label="Categorias">
        <NavLink to="/loja" end>Todos</NavLink>
        {CATEGORIAS.map((c) => <NavLink key={c.id} to={`/loja/${c.id}`}>{c.nome}</NavLink>)}
      </nav>
      <input
        type="search"
        className="busca"
        placeholder="Buscar produto"
        aria-label="Buscar produto"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {lista.length === 0 ? (
        <p className="painel vazio">Nenhum produto encontrado. <Link to="/loja" className="link-texto" onClick={() => setBusca('')}>Ver todos</Link></p>
      ) : (
        <ul className="produtos-grid">
          {lista.map((p) => (
            <li key={p.id} className="produto-card">
              <Link to={`/produto/${p.id}`}>
                <ImagemProduto produto={p} />
                <h2>{p.nome}</h2>
              </Link>
              <p className="preco">{formatarPreco(p.preco)}</p>
              <BotaoAdicionar produto={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
