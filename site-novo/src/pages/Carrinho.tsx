import { Link } from 'react-router'
import { useCarrinho } from '../lib/carrinho'
import { formatarPreco, linkWhatsApp } from '../lib/whatsapp'

export function Carrinho() {
  const { itens, totalPreco, definirQuantidade } = useCarrinho()

  if (itens.length === 0) {
    return (
      <section className="section pagina">
        <h1>Seu carrinho está vazio</h1>
        <Link to="/loja" className="cta-button">Ver a loja</Link>
      </section>
    )
  }

  const total = totalPreco === null ? 'a confirmar' : formatarPreco(totalPreco)
  const mensagem = [
    'Olá, Gabrielle! Gostaria de fazer este pedido:',
    '',
    ...itens.map(({ produto, quantidade }) => `- ${quantidade}x ${produto.nome} (${formatarPreco(produto.preco)})`),
    '',
    `Total dos produtos: ${total}`,
    'Pode confirmar a disponibilidade, a entrega e o pagamento?',
  ].join('\n')

  return (
    <section className="section pagina">
      <h1>Seu carrinho</h1>
      <div className="painel carrinho">
        <ul>
          {itens.map(({ produto, quantidade }) => (
            <li key={produto.id}>
              <div>
                <Link to={`/produto/${produto.id}`}><strong>{produto.nome}</strong></Link>
                <p>{formatarPreco(produto.preco)}</p>
              </div>
              <div className="quantidade">
                <button type="button" aria-label={`Diminuir ${produto.nome}`} onClick={() => definirQuantidade(produto.id, quantidade - 1)}>−</button>
                <span>{quantidade}</span>
                <button type="button" aria-label={`Aumentar ${produto.nome}`} onClick={() => definirQuantidade(produto.id, quantidade + 1)}>+</button>
                <button type="button" className="link-texto" aria-label={`Remover ${produto.nome}`} onClick={() => definirQuantidade(produto.id, 0)}>Remover</button>
              </div>
            </li>
          ))}
        </ul>
        <p className="total">Total dos produtos: <strong>{total}</strong></p>
        <p>A entrega e o pagamento são combinados com a Gabrielle pelo WhatsApp.</p>
        <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer" className="cta-button">Enviar pedido pelo WhatsApp</a>
      </div>
    </section>
  )
}
