import { useEffect, useState } from "react";
import { config, whatsappLink } from "./config.js";
import { servicos, passos, diferenciais, faq, areas, pagamentos, dicas } from "./data.js";
import { Icon, WhatsappIcon } from "./Icons.jsx";
import { LogoMark, LogoCompleta } from "./Logo.jsx";
import Orcamento from "./Orcamento.jsx";
import fotos from "./fotos.js";
import { linkPagina, paginaDoServico, paginas } from "./paginas.js";
import { abrirNaSecao } from "./rolagem.js";

export function Foto({ foto, className, ...props }) {
  return (
    <img
      className={className}
      src={foto.src}
      alt={foto.alt}
      style={foto.foco ? { objectPosition: foto.foco } : undefined}
      {...props}
    />
  );
}

export function WhatsButton({ children = "Pedir orçamento no WhatsApp", mensagem, variant = "primary", large }) {
  return (
    <a
      className={`btn btn-${variant}${large ? " btn-lg" : ""}`}
      href={whatsappLink(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsappIcon />
      {children}
    </a>
  );
}

// inicio: vazio na página inicial; "/" nas páginas de serviço, para o menu voltar a ela.
export function Header({ inicio = "" }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["#servicos", "Serviços"],
    ["#como-funciona", "Como funciona"],
    ["#dicas", "Dicas"],
    ["#faq", "Dúvidas"],
    ["#areas", "Áreas atendidas"],
  ];
  return (
    <header className="header">
      <div className="container header-row">
        <a href="/" className="logo">
          <LogoMark />
          <span className="logo-nome">
            {config.nome}
            <small>{config.complemento}</small>
          </span>
        </a>
        <nav className={`nav${open ? " open" : ""}`}>
          {links.map(([href, label]) => (
            <a key={href} href={inicio + href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <WhatsButton variant="primary">Orçamento</WhatsButton>
        </nav>
        <button
          className="menu-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="topo">
      <div className={`container hero-grid${fotos.topo ? " com-foto" : ""}`}>
        <div>
          <span className="pill">Atendemos toda a Grande São Paulo</span>
          <h1>
            Carretos, fretes e mudanças <span>em São Paulo,</span> <span className="grad">sem dor de cabeça</span>
          </h1>
          <p className="lead">
            Chame no WhatsApp, conte o que precisa transportar e receba seu orçamento em minutos.
            Equipe cuidadosa, preço justo e horário respeitado.
          </p>
          <div className="hero-cta">
            <WhatsButton large />
            <a className="btn btn-ghost btn-lg" href="#orcamento">Preencher orçamento</a>
            <span className="hero-note"><Icon name="clock" size={16} /> {config.horario}</span>
          </div>
          <ul className="checks">
            {["Orçamento sem compromisso", "Ajudantes disponíveis", "Fretes urgentes"].map((t) => (
              <li key={t}><Icon name="check" size={18} /> {t}</li>
            ))}
          </ul>
        </div>
        {fotos.topo && <Foto foto={fotos.topo} className="hero-foto" fetchpriority="high" />}
      </div>
    </section>
  );
}

function Servicos() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <h2>Nossos serviços</h2>
        <p className="sub">Do pequeno carreto à mudança completa, temos a solução para o seu transporte.</p>
        <div className="grid grid-3">
          {servicos.map((s) => {
            const pagina = paginaDoServico(s.titulo);
            return (
              <article className="card" key={s.titulo}>
                {fotos[s.icone] && <Foto foto={fotos[s.icone]} className="card-foto" loading="lazy" />}
                <div className="icon-box"><Icon name={s.icone} /></div>
                <h3>{pagina ? <a href={linkPagina(pagina)}>{s.titulo}</a> : s.titulo}</h3>
                <p>{s.texto}</p>
                {pagina && <a className="link link-mais" href={linkPagina(pagina)} aria-label={`Saiba mais sobre ${s.titulo}`}>Saiba mais</a>}
                <a
                  className="link"
                  href={whatsappLink(`Olá! Quero orçamento de: ${s.titulo}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedir orçamento →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  return (
    <section className="section dark" id="como-funciona">
      <div className="container">
        <h2>Como funciona</h2>
        <p className="sub">Três passos simples, tudo pelo WhatsApp.</p>
        <div className="grid grid-3">
          {passos.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-n">{s.n}</span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </div>
          ))}
        </div>
        <div className="center"><WhatsButton large /></div>
      </div>
    </section>
  );
}

function Diferenciais() {
  return (
    <section className="section">
      <div className="container">
        <h2>Por que escolher a {config.nome}?</h2>
        <div className="grid grid-4">
          {diferenciais.map((d) => (
            <div className="feature" key={d.titulo}>
              <span className="tick"><Icon name="check" size={18} /></span>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dicas() {
  const [ativa, setAtiva] = useState(dicas[0].id);
  return (
    <section className="section soft" id="dicas">
      <div className="container">
        <h2>Dicas para sua mudança ou frete</h2>
        <p className="sub">Pequenos cuidados que deixam tudo mais rápido, seguro e sem dor de cabeça.</p>
        <div className="tabs" role="tablist">
          {dicas.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={ativa === g.id}
              className={`tab${ativa === g.id ? " active" : ""}`}
              onClick={() => setAtiva(g.id)}
            >
              {g.nome}
            </button>
          ))}
        </div>
        {/* Os três grupos ficam sempre no HTML, para o Google ler; os fechados só ficam escondidos. */}
        {dicas.map((g) => (
          <div className="grid grid-2 tips" role="tabpanel" key={g.id} hidden={ativa !== g.id}>
            {g.itens.map((t, i) => (
              <article className="tip" key={t.titulo}>
                <span className="tip-n"><Icon name="bulb" size={20} /></span>
                <div>
                  <h3>{i + 1}. {t.titulo}</h3>
                  <p>{t.texto}</p>
                </div>
              </article>
            ))}
          </div>
        ))}
        <div className="center tips-cta">
          <WhatsButton mensagem="Olá! Tenho uma dúvida sobre minha mudança/frete.">Tirar dúvidas no WhatsApp</WhatsButton>
        </div>
      </div>
    </section>
  );
}

export function Faq({ itens = faq, soft }) {
  const [aberto, setAberto] = useState(0);
  return (
    <section className={`section${soft ? " soft" : ""}`} id="faq">
      <div className="container narrow">
        <h2>Perguntas frequentes</h2>
        <div className="faq">
          {itens.map((f, i) => (
            <div className={`faq-item${aberto === i ? " open" : ""}`} key={f.p}>
              <button
                className="faq-q"
                aria-expanded={aberto === i}
                onClick={() => setAberto(aberto === i ? -1 : i)}
              >
                {f.p}
                <Icon name="plus" size={20} />
              </button>
              <div className="faq-a"><p>{f.r}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pagamentos() {
  return (
    <section className="section" id="pagamento">
      <div className="container narrow center">
        <h2>Formas de pagamento</h2>
        <p className="sub">Para facilitar o seu atendimento, aceitamos as formas de pagamento abaixo.</p>
        <ul className="pay-grid">
          {pagamentos.map((p) => (
            <li className="pay" key={p.nome}>
              <span className="pay-icon"><Icon name={p.icone} size={26} /></span>
              {p.nome}
            </li>
          ))}
        </ul>
        <WhatsButton large>Orçamento rápido</WhatsButton>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section className="section soft" id="areas">
      <div className="container narrow center">
        <h2>Áreas atendidas</h2>
        <p className="sub">Atendemos a capital, a Grande SP e cidades próximas. Não achou a sua? Pergunte no WhatsApp.</p>
        <ul className="chips">
          {areas.map((a) => (
            <li key={a}><Icon name="pin" size={14} /> {a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CtaFinal() {
  return (
    <section className="cta-final">
      <div className="container center">
        <h2>Precisa de um carreto hoje?</h2>
        <p>Fale com a gente agora e receba seu orçamento em minutos.</p>
        <WhatsButton large variant="light" />
      </div>
    </section>
  );
}

export function Footer({ inicio = "" }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <LogoCompleta titulo={`${config.nome}, ${config.complemento}`} />
          <p>{config.slogan}.</p>
        </div>
        <div>
          <h4>Contato</h4>
          <p><WhatsappIcon size={16} /> <a href={`tel:+${config.whatsapp}`}>{config.telefoneExibicao}</a></p>
          {config.email && <p><Icon name="mail" size={16} /> <a href={`mailto:${config.email}`}>{config.email}</a></p>}
          <p><Icon name="clock" size={16} /> {config.horario}</p>
        </div>
        <div>
          <h4>Navegue</h4>
          <p><a href={`${inicio}#servicos`}>Serviços</a></p>
          {paginas.map((p) => <p key={p.endereco}><a href={linkPagina(p)}>{p.titulo}</a></p>)}
          <p><a href={`${inicio}#faq`}>Dúvidas</a></p>
          <p><a href={`${inicio}#areas`}>Áreas atendidas</a></p>
        </div>
      </div>
      <div className="container copy" suppressHydrationWarning>© {new Date().getFullYear()} {config.nome}. Todos os direitos reservados.</div>
    </footer>
  );
}

export function FloatingWhats() {
  return (
    <a
      className="float-whats"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
    >
      <WhatsappIcon size={36} />
    </a>
  );
}

export default function App() {
  useEffect(() => {
    abrirNaSecao();
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <ComoFunciona />
        <Orcamento />
        <Diferenciais />
        <Dicas />
        <Faq />
        <Pagamentos />
        <Areas />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhats />
    </>
  );
}
