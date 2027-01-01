import { WHATSAPP } from '../data/contato'

export const linkWhatsApp = (texto: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatarPreco = (preco: number | null) =>
  preco === null ? 'Preço sob consulta' : moeda.format(preco)
