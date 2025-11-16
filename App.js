/**
 * @file App.js
 * @description Ponto de entrada e Estrutura Principal da aplicação web DecoraGabrielle,
 * utilizando React 18 (via UMD para simplificação) e JSX.
 *
 * FLUXO DE EXECUÇÃO DO ALGORITMO (Componentes):
 * 1. Inicialização: O código obtém o elemento DOM com id='root'.
 * 2. Componentes Funcionais (Reutilizáveis): São definidos separadamente:
 * - Header: Componente de navegação principal.
 * - Hero: Seção de destaque inicial (Call to Action principal).
 * - About: Seção "Quem Somos Nós".
 * - Services: Grid de serviços oferecidos (Decoração, Achadinhos, FGTS).
 * - Portfolio: Exibição de projetos recentes (Grid de imagens).
 * - CallToAction: Chamada final para contato.
 * - Footer: Rodapé com informações de contato e direitos autorais.
 * 3. Componente Pai (App): O componente 'App' é definido para agrupar e ordenar
 * todos os componentes de seção dentro das tags semânticas `<header>`, `<main>` e `<footer>`.
 * 4. Renderização: O 'App' é renderizado no 'root' do DOM, dando início à aplicação.
 *
 * DEPENDÊNCIAS: react, react-dom, @babel/standalone (para transpilação de JSX).
 */
// ... O restante do código do App.js segue aqui.
// Obtém a referência para o elemento 'root' no HTML, onde a aplicação React será renderizada.
const root = ReactDOM.createRoot(document.getElementById('root'));
//============================================================================================================================================================
//Definição dos componentes react
//Cada componente é uma função que retorna um pedaço de HTML (JSX)
//============================================================================================================================================================

//Componente do cabeçalho da pagina.
//Componente do cabeçalho da pagina.
const Header = () => (
    <header className="header">
        {/*
          AJUSTE: A logo e o texto estão agora no mesmo link, para
          aplicar o "zoom" e "cursor pointer" do CSS na imagem da logo
        */}
        <a href="#inicio" className="logo-link">
            {/* Tag <img> para exibir a imagem da logo */}
            <img src="assets/logo.png" alt="Decora Gabrielle Logo" className="logo-img" />
            <div className="logo">DecoraGabrielle</div>
        </a>

        <nav>
            <ul className="nav-links">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#servicos"> Serviços</a></li>
                
                {/* NOVO: Link para a Loja Virtual com ID e Imagem (assumindo um ícone de carrinho na pasta assets) */}
                <li>
                    <a href="/loja-virtual" id="loja-virtual-link" title="Loja Virtual">
                        <img src="assets/carrinho.png" alt="Loja Virtual" className="icon-loja" />
                    </a>
                </li>

                {/*Botão de chamada para ação, com destaque.*/}
                <li><a href="/orçamento" className="cta-button">Solicitar Orçamento</a></li>
                <li><a href="#contato">Contato</a></li>
            </ul>
        </nav>
    </header>
);

//Componente da seção principal (hero)
const Hero = () => (
    <section className="hero" id="inicio" >
        <div className="hero-content">
            <h1> DecoraGabrielle: Transformando Sonhos em Festas inesquecíveis!</h1>
            <p>Realize a festa dos seus sonhos com criatividade, amor e carinho.</p>
            <a href="/orcamento" className="cta-button"> SOLICITAR ORÇAMENTO</a>
        </div>
    </section>
);

//Componente da seção "Sobre nós"
const About = () => (
    <section className=" section about">
        <h2> Quem somos nós</h2>
        <div className="about-content">
            {/*imagem da Gabrielle */}
            <img src="assets/gabrielle.jpg" alt="Gabrielle" />
            <p>olá sou a Gabrielle, e a Decora Gabrielle nasceu da paixão em criar momentos mágicos e únicos. Com dedicação e carinho em cada detalhe,
                meu objetivo é transformar o seu sonho em uma festa inesquecível, feita sob medida para você e seus convidados.
                Minha alegria é ver seu sorriso estampado no rosto [........ AQUI VOCÊ PODE ACRECENTAR UM TEXTO PARA CONVERSAR COM SEUS CLIENTES  OU PODEMOS APENAS AUMENTAR A FONTE PARA FICAR MAIS COERENTE]</p>
        </div>
    </section>
);

//Seção serviços
//Seção serviços
const Services = () => (
    <section className="section services" id="servicos">
        <h2> Oque a DecoraGabrielle oferece</h2>
        <div className="services-grid">
            {/* NOVO: Link para cada card de serviço */}
            <a href="/decoracao-personalizada" className="service-card-link">
                <div className="service-card">
                    <h3>Decoração de festas Personalizadas</h3>
                    <p>Desde chá revelação e festas infantis vibrantes a celebração adultas elegantes, ciamos ambientes únicosc
                        com balões e cenários que encantam.
                    </p>
                </div>
            </a>
            
            <a href="/achadinhos-shopee" className="service-card-link">
                <div className="service-card">
                    <h3>Achadinhos da Shopee</h3>
                    <p>Descubra itens incríveis e com o melhor custo benefício para complementar
                        a sua festa ou para seu uso no dia a dia, um catalogo selecionado com carinho,
                        confira.
                    </p>
                </div>
            </a>
            
            <a href="/antecipacao-fgts" className="service-card-link">
                <div className="service-card">
                    <h3>Antecipação do FGTS</h3>
                    <p>Precisa de um empurrãozinho para realização da sua tão sonhada festa? Conte com a
                        Decorabrielle para antecipaçãodo do FGTS de forma rápida e segura.</p>
                </div>
            </a>
        </div>
    </section>
);

//Componentes da seção de portfólio
const Portfolio = () => {
    //array de URLs de imagens para o Portifólio.
    const imagens = [
        "assets/IMG-20251008-WA0017.jpg",
        "assets/IMG-20251008-WA0018.jpg",
        "assets/IMG-20251008-WA0019.jpg",
        "assets/IMG-20251008-WA0020.jpg",
        "assets/IMG-20251008-WA0022.jpg",
        "assets/IMG-20251008-WA0024.jpg",
        "assets/Screenshot_20251014_221838_Instagram.jpg",
        "assets/Screenshot_20251014_221845_Instagram.jpg",
        "assets/Screenshot_20251014_221921_Instagram.jpg",
        "assets/Screenshot_20251014_221956_Instagram.jpg",
        "assets/Screenshot_20251014_222012_Instagram.jpg",
        "assets/Screenshot_20251014_221845_Instagram.jpg",
        "assets/Screenshot_20251014_221921_Instagram.jpg",
        "assets/Screenshot_20251014_221956_Instagram.jpg",
        "assets/Screenshot_20251014_222012_Instagram.jpg",
    ];

    return (
        // PADRONIZADO: usa classe e ID 'portfolio' (sem 'i')
        <section className="section portfolio-section" id="portfolio">
            <h2>Veja alguns de nossos projetos</h2>
            
            {/* CHAVE: Usa o nome da classe do CSS fixo de 5 colunas */}
            <div className="portfolio-grid-fixed">
                {/*Usa o metodo 'map' para iterar sobre o array de imagens 
                e renderizar cada componente 'div' para cada imagem, dinamicamente*/}
                {imagens.map((img, index) => (
                    // CHAVE: Usa o nome da classe do CSS fixo do item
                    <div className="portfolio-item-fixed" key={index}>
                        <img src={img} alt={`decoração de festa${index + 1}`} />
                    </div>
                ))}
            </div>
            
            {/* Botão para levar ao portfólio completo, que é um elemento separado, mas dentro da section */}
            <a href="/portfolio-completo" className="cta-button" style={{ marginTop: '2rem' }}> Ver Portifólio Completo</a>
            
        </section>
    ); // <-- FECHAMENTO CORRETO DO RETURN
}; // <-- FECHAMENTO CORRETO DA FUNÇÃO

//Componente de chamada final para ação.
const CallToAction = () => (
    <section className="section cta-final">
        <h2>Pronto para Sonhar Juntos?</h2>
        
        {/* Adicionado o contêiner para centralizar e limitar a largura */}
        <div className="section-content">
            <p>Entre em contato hoje mesmo e vamos transformar sua festa em uma celebração memorável !!</p>
            <a href="/orçamento" className="cta-button">FALE CONOSCO SOLICITAR ORÇAMENTO</a>
        </div>
    </section>
);

//Componentes de rodapé.
//Componentes de rodapé.
const Footer = () => (
    <footer className="footer" id="contato">
        <div className="footer-content">
            <div className="logo">DecoraGabrielle</div>
            <p>Contato e plataformas oficiais:</p>
            
            {/* NOVO: Espaço para os ícones de redes sociais e contato */}
            <div className="social-icons">
                <a href="https://wa.me/5511964889300" target="_blank" rel="noopener noreferrer" title="WhatsApp">
                    <img src="assets/whatsapp.png" alt="WhatsApp" />
                </a>
                <a href="mailto:contato.decoragabrielle@gmail.com" title="Email">
                    <img src="assets/gmail.png" alt="Email" />
                </a>
                <a href="URL_DO_FACEBOOK" target="_blank" rel="noopener noreferrer" title="Facebook">
                    <img src="assets/facebook.png" alt="Facebook" />
                </a>
                <a href="URL_DO_X" target="_blank" rel="noopener noreferrer" title="X (Twitter)">
                    <img src="assets/x.png" alt="X (Twitter)" />
                </a>
                <a href="URL_DO_INSTAGRAM" target="_blank" rel="noopener noreferrer" title="Instagram">
                    <img src="assets/instagram.png" alt="Instagram" />
                </a>
            </div>

            <p>2025 DecoraGabrielle. Todos os direitos reservados</p>
        </div>
    </footer>
);

//Componente Principal
//Este componente 'App' é o ponto de entrada da nossa aplicação, que reúne todos os outros componentes
//====================================================================================================

const App = () => (
    <div>
        <Header />
        <main>
            {/*Renderiza todos os componentes de seção dentro da tag 'main' para semântica HTML*/}
            <Hero />
            <About />
            <Services />
            <Portfolio /> 
            <CallToAction />
        </main>
        <Footer />
    </div>
);
//Renderiza o componente 'App' no 'root' do documento.
root.render(<App />);