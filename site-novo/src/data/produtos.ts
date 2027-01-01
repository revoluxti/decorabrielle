export const CATEGORIAS = [
  { id: 'mesas-mdf', nome: 'Mesas em MDF', descricao: 'Mesas, cubos e cilindros para montar o cenário.' },
  { id: 'arcos-pvc', nome: 'Arcos de PVC', descricao: 'Suportes e estruturas para balões e painéis.' },
  { id: 'baloes', nome: 'Balões', descricao: 'Do látex ao metalizado, em várias cores e tamanhos.' },
  { id: 'enfeites', nome: 'Enfeites', descricao: 'Detalhes que completam a mesa e o painel.' },
  { id: 'personagens', nome: 'Personagens', descricao: 'Displays e totens para o tema da festa.' },
] as const

export type CategoriaId = (typeof CATEGORIAS)[number]['id']

export interface Produto {
  id: string
  nome: string
  categoria: CategoriaId
  descricao: string
  /** Em reais. null mostra "Preço sob consulta". */
  preco: number | null
  /** Foto dentro de public/, como 'assets/produtos/arco.webp'. Sem foto, aparece o desenho da categoria. */
  foto?: string
  disponivel: boolean
  /** true enquanto a Gabrielle não confirmar que vende o item. */
  sugestao: boolean
}

const sugestao = (id: string, categoria: CategoriaId, nome: string, descricao: string): Produto => ({
  id, categoria, nome, descricao, preco: null, disponivel: true, sugestao: true,
})

/** SUGESTÕES de catálogo: confirmar itens, marcas, preços e fotos com a Gabrielle antes de publicar. */
export const PRODUTOS: Produto[] = [
  sugestao('trio-cilindros', 'mesas-mdf', 'Trio de cilindros em MDF', 'Três alturas para bolo, doces e enfeites.'),
  sugestao('mesa-provencal', 'mesas-mdf', 'Mesa provençal', 'Mesa principal com acabamento recortado.'),
  sugestao('cubos-mdf', 'mesas-mdf', 'Conjunto de cubos em MDF', 'Cubos empilháveis para compor o cenário.'),
  sugestao('mesa-desmontavel', 'mesas-mdf', 'Mesa de bolo desmontável', 'Encaixa sem ferramentas e ocupa pouco espaço.'),
  sugestao('bandejas-mdf', 'mesas-mdf', 'Bandejas e suportes para doces', 'Apoios em alturas diferentes para a mesa.'),
  sugestao('arco-redondo', 'arcos-pvc', 'Arco redondo desmontável', 'Estrutura redonda para painel de tecido e balões.'),
  sugestao('arco-romano', 'arcos-pvc', 'Arco romano', 'Estrutura com topo curvo para compor o fundo.'),
  sugestao('trio-arcos', 'arcos-pvc', 'Trio de painéis em alturas diferentes', 'Três estruturas para um cenário em camadas.'),
  sugestao('suporte-baloes', 'arcos-pvc', 'Suporte de mesa para balões', 'Hastes de PVC para arranjos na mesa.'),
  sugestao('capa-painel', 'arcos-pvc', 'Capa de tecido para painel redondo', 'Capa sublimada no tema da festa.'),
  sugestao('kit-arco-organico', 'baloes', 'Kit arco orgânico', 'Balões de tamanhos variados para arco desconstruído.'),
  sugestao('baloes-lisos', 'baloes', 'Balões lisos de látex', 'Pacotes nos tamanhos 5, 9, 11 e 16 polegadas.'),
  sugestao('baloes-cromados', 'baloes', 'Balões cromados', 'Balões de látex com brilho metálico.'),
  sugestao('baloes-candy', 'baloes', 'Balões candy e perolados', 'Tons suaves para chás, batizados e 1 aninho.'),
  sugestao('balao-numero', 'baloes', 'Balão metalizado de número', 'Número grande para marcar a idade.'),
  sugestao('balao-bubble', 'baloes', 'Balão bubble transparente', 'Balão transparente para personalizar.'),
  sugestao('cortina-metalizada', 'enfeites', 'Cortina metalizada', 'Fundo de fitas brilhantes para fotos.'),
  sugestao('topo-bolo', 'enfeites', 'Topo de bolo personalizado', 'Com nome e idade.'),
  sugestao('cordao-led', 'enfeites', 'Luzes de LED', 'Iluminação para painel, arco e mesa.'),
  sugestao('folhagens', 'enfeites', 'Folhagens e flores permanentes', 'Acabamento para arcos de balões e mesas.'),
  sugestao('descartaveis', 'enfeites', 'Kit de descartáveis lisos', 'Pratos, copos e guardanapos na cor da festa.'),
  sugestao('totem-safari', 'personagens', 'Totens tema safári', 'Displays de chão com animais.'),
  sugestao('totem-fundo-mar', 'personagens', 'Totens tema fundo do mar', 'Displays com sereias, peixes e conchas.'),
  sugestao('totem-fazendinha', 'personagens', 'Totens tema fazendinha', 'Displays com bichinhos da fazenda.'),
  sugestao('totem-astronauta', 'personagens', 'Totens tema astronauta', 'Displays com foguetes e planetas.'),
]
