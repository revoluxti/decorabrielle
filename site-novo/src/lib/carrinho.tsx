import { createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react'
import { PRODUTOS, type Produto } from '../data/produtos'

export interface ItemCarrinho {
  produto: Produto
  quantidade: number
}

interface Carrinho {
  itens: ItemCarrinho[]
  totalItens: number
  /** null quando algum item ainda não tem preço. */
  totalPreco: number | null
  adicionar: (id: string) => void
  definirQuantidade: (id: string, quantidade: number) => void
}

const CHAVE = 'decora-gabrielle:carrinho'
const MAXIMO = 999
const Contexto = createContext<Carrinho | null>(null)

function carregar(): Record<string, number> {
  try {
    const salvo: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '{}')
    if (typeof salvo !== 'object' || salvo === null) return {}
    return Object.fromEntries(
      Object.entries(salvo).filter(([, q]) => Number.isInteger(q) && q > 0 && q <= MAXIMO),
    )
  } catch {
    return {}
  }
}

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [quantidades, setQuantidades] = useState(carregar)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(quantidades))
    } catch {
      // Navegador sem armazenamento: o carrinho vale só para esta visita.
    }
  }, [quantidades])

  const valor = useMemo<Carrinho>(() => {
    const itens = PRODUTOS.filter((p) => p.disponivel && quantidades[p.id]).map((produto) => ({
      produto,
      quantidade: quantidades[produto.id],
    }))
    return {
      itens,
      totalItens: itens.reduce((s, i) => s + i.quantidade, 0),
      totalPreco: itens.reduce<number | null>(
        (s, i) => (s === null || i.produto.preco === null ? null : s + i.produto.preco * i.quantidade),
        0,
      ),
      adicionar: (id) =>
        setQuantidades((q) => ({ ...q, [id]: Math.min((q[id] ?? 0) + 1, MAXIMO) })),
      definirQuantidade: (id, quantidade) =>
        setQuantidades((q) => ({ ...q, [id]: Math.max(0, Math.min(quantidade, MAXIMO)) })),
    }
  }, [quantidades])

  return <Contexto value={valor}>{children}</Contexto>
}

export function useCarrinho() {
  const carrinho = use(Contexto)
  if (!carrinho) throw new Error('useCarrinho precisa estar dentro de CarrinhoProvider')
  return carrinho
}
