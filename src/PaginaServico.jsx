import { config, whatsappLink } from "./config.js";
import { Faq, FloatingWhats, Footer, Foto, Header, WhatsButton } from "./App.jsx";
import { Icon } from "./Icons.jsx";
import Orcamento from "./Orcamento.jsx";
import fotos from "./fotos.js";
import { linkPagina, paginas } from "./paginas.js";

export default function PaginaServico({ pagina }) {
  const mensagem = pagina.mensagem ?? `Olá! Quero orçamento de: ${pagina.servico}.`;
  const foto = fotos[pagina.icone];
  const outras = paginas.filter((p) => p.endereco !== pagina.endereco);
  return (
    <>
      <Header inicio="/" />
      <main>
        <section className="hero hero-servico" id="topo">
          <div className={`container hero-grid${foto ? " com-foto" : ""}`}>
            <div>
              <nav className="caminho" aria-label="Você está em">
                <a href="/">Início</a> <span aria-hidden="true">/</span> <span aria-current="page">{pagina.titulo}</span>
              </nav>
              <h1>{pagina.titulo} <span className="grad">{pagina.destaque}</span></h1>
              <p className="lead">{pagina.resumo}</p>
              <div className="hero-cta">
                <WhatsButton large mensagem={mensagem} />
                <a className="btn btn-ghost btn-lg" href="#orcamento">Preencher orçamento</a>
                <span className="hero-note"><Icon name="clock" size={16} /> {config.horario}</span>
              </div>
            </div>
            {foto && <Foto foto={foto} className="hero-foto" />}
          </div>
        </section>

        <section className="section">
          <div className="container serv-grid">
            <div className="serv-texto">
              {pagina.blocos.map((b) => (
                <div key={b.titulo}>
                  <h2>{b.titulo}</h2>
                  {b.textos.map((t) => <p key={t}>{t}</p>)}
                </div>
              ))}
            </div>
            <aside className="serv-lista">
              <h2>O que contar para receber o valor</h2>
              <ul>
                {pagina.informar.map((t) => <li key={t}><Icon name="check" size={18} /> {t}</li>)}
              </ul>
              <a className="link" href={whatsappLink(mensagem)} target="_blank" rel="noopener noreferrer">
                Mandar pelo WhatsApp →
              </a>
            </aside>
          </div>
        </section>

        <Orcamento servico={pagina.servico} />

        <section className="section">
          <div className="container">
            <h2>{pagina.tituloDicas}</h2>
            <div className="grid grid-2">
              {pagina.dicas.map((d) => (
                <article className="tip" key={d.titulo}>
                  <span className="tip-n"><Icon name="bulb" size={20} /></span>
                  <div>
                    <h3>{d.titulo}</h3>
                    <p>{d.texto}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Faq itens={pagina.faq} soft />

        <section className="section">
          <div className="container narrow center">
            <h2>Precisa de outro serviço?</h2>
            <ul className="chips serv-outros">
              {outras.map((p) => <li key={p.endereco}><a href={linkPagina(p)}>{p.titulo}</a></li>)}
              <li><a href="/#servicos">Todos os serviços</a></li>
            </ul>
          </div>
        </section>
      </main>
      <Footer inicio="/" />
      <FloatingWhats />
    </>
  );
}
