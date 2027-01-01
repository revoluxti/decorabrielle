import { REDES } from '../data/contato'

const ANO = new Date().getFullYear()

export const Footer = () => (
  <footer className="footer" id="contato">
    <div className="logo">DecoraGabrielle</div>
    <p>Contato e plataformas oficiais:</p>
    <div className="social-icons">
      {REDES.filter((r) => r.url).map((r) => (
        <a key={r.nome} href={r.url} target="_blank" rel="noopener noreferrer" title={r.nome}>
          <img src={r.icone} alt={r.nome} />
        </a>
      ))}
    </div>
    <p>{ANO} DecoraGabrielle. Todos os direitos reservados</p>
  </footer>
)
