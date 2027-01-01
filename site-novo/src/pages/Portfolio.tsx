import { FOTOS } from '../data/portfolio'

export const Portfolio = () => (
  <section className="section pagina">
    <h1>Portfólio</h1>
    <div className="galeria">
      {FOTOS.map((f) => <img key={f.src} src={f.src} alt={f.alt} />)}
    </div>
  </section>
)
