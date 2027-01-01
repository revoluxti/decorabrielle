import { Link } from 'react-router'
import { CATEGORIAS } from '../data/produtos'
import { FOTOS } from '../data/portfolio'
import { arquivo } from '../lib/arquivo'

export const Inicio = () => (
  <>
    <section className="hero" id="inicio">
      <div className="hero-content">
        <h1>Transformando sonhos em festas inesquecíveis</h1>
        <p>Realize a festa dos seus sonhos com criatividade, amor e carinho.</p>
        <div className="hero-botoes">
          <Link to="/orcamento" className="cta-button">Solicitar orçamento</Link>
          <Link to="/loja" className="cta-button contorno">Ver a loja</Link>
        </div>
      </div>
      <div className="aro">
        <img
          src={arquivo('assets/hero.webp')}
          alt="Arco dourado com tecido branco e balões rosé, montado pela Gabrielle"
          width="900"
          height="1065"
          fetchPriority="high"
        />
      </div>
    </section>

    <section className="section about">
      <h2>Quem somos nós</h2>
      <div className="about-content">
        <img src={arquivo('assets/gabrielle.webp')} alt="Gabrielle ao lado de um arco decorado com balões" width="800" height="1067" />
        <p>
          Olá, sou a Gabrielle, e a Decora Gabrielle nasceu da paixão em criar momentos mágicos e únicos. Com
          dedicação e carinho em cada detalhe, meu objetivo é transformar o seu sonho em uma festa inesquecível,
          feita sob medida para você e seus convidados. Minha alegria é ver seu sorriso estampado no rosto.
        </p>
      </div>
    </section>

    <section className="section services" id="servicos">
      <h2>O que a DecoraGabrielle oferece</h2>
      <div className="services-grid">
        <Link to="/orcamento" className="service-card">
          <h3>Decoração de festas personalizadas</h3>
          <p>
            De chás revelação e festas infantis vibrantes a celebrações adultas elegantes, criamos ambientes
            únicos com balões e cenários que encantam.
          </p>
        </Link>
        {CATEGORIAS.map((c) => (
          <Link key={c.id} to={`/loja/${c.id}`} className="service-card">
            <h3>{c.nome}</h3>
            <p>{c.descricao}</p>
          </Link>
        ))}
      </div>
    </section>

    <section className="section portfolio-section" id="portfolio">
      <h2>Veja alguns de nossos projetos</h2>
      <div className="portfolio-grid-fixed">
        {FOTOS.slice(0, 8).map((f) => (
          <Link to="/portfolio" className="portfolio-item-fixed" key={f.src}>
            <img src={f.src} alt={f.alt} loading="lazy" />
          </Link>
        ))}
      </div>
      <Link to="/portfolio" className="cta-button">Ver portfólio completo</Link>
    </section>

    <section className="section cta-final">
      <h2>Pronto para sonhar juntos?</h2>
      <div className="section-content">
        <p>Entre em contato hoje mesmo e vamos transformar sua festa em uma celebração memorável!</p>
        <Link to="/orcamento" className="cta-button">Solicitar orçamento</Link>
      </div>
    </section>
  </>
)
