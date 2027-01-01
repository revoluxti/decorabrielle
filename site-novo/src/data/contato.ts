import { arquivo } from '../lib/arquivo'

export const WHATSAPP = '5511964889300'
export const EMAIL = 'contato.decoragabrielle@gmail.com'

/** Redes sem endereço (url vazia) não aparecem no rodapé. */
export const REDES = [
  { nome: 'WhatsApp', icone: arquivo('assets/whatsapp.png'), url: `https://wa.me/${WHATSAPP}` },
  { nome: 'E-mail', icone: arquivo('assets/gmail.png'), url: `mailto:${EMAIL}` },
  { nome: 'Facebook', icone: arquivo('assets/facebook.png'), url: '' },
  { nome: 'X (Twitter)', icone: arquivo('assets/x.png'), url: '' },
  { nome: 'Instagram', icone: arquivo('assets/instagram.png'), url: '' },
]
