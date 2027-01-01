import type { ReactNode } from 'react'
import type { CategoriaId, Produto } from '../data/produtos'
import { arquivo } from '../lib/arquivo'

const DESENHOS: Record<CategoriaId, ReactNode> = {
  'mesas-mdf': (
    <>
      <path d="M12 50v28a14 5 0 0 0 28 0V50M60 58v22a14 5 0 0 0 28 0V58M34 34v48a16 6 0 0 0 32 0V34" />
      <ellipse cx="50" cy="34" rx="16" ry="6" />
      <path d="M12 50a14 5 0 0 1 22-4M66 54a14 5 0 0 1 22 4" />
    </>
  ),
  'arcos-pvc': <path d="M22 88V48a28 28 0 0 1 56 0v40M32 88V48a18 18 0 0 1 36 0v40M14 88h26M60 88h26" />,
  baloes: (
    <>
      <ellipse cx="34" cy="36" rx="16" ry="20" />
      <ellipse cx="66" cy="30" rx="16" ry="20" />
      <path d="M34 56q6 16 14 34M66 50q-4 20-16 40M26 30q2-6 7-8M58 24q2-6 7-8" />
    </>
  ),
  enfeites: (
    <>
      <path d="M8 24q42 24 84 0M16 28l6 18 10-13M42 36l8 19 8-19M68 33l10 13 6-18" />
      <path d="M50 66l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" />
    </>
  ),
  personagens: (
    <>
      <circle cx="28" cy="30" r="10" />
      <circle cx="72" cy="30" r="10" />
      <circle cx="50" cy="48" r="26" />
      <path d="M40 44v2M60 44v2M42 58q8 7 16 0M30 88h40" />
    </>
  ),
}

export const ImagemProduto = ({ produto }: { produto: Produto }) => (
  <div className="produto-imagem">
    {produto.foto ? (
      <img src={arquivo(produto.foto)} alt={produto.nome} loading="lazy" />
    ) : (
      <svg viewBox="0 0 100 100" aria-hidden="true">{DESENHOS[produto.categoria]}</svg>
    )}
    {produto.sugestao && <span className="selo">Sugestão</span>}
  </div>
)
