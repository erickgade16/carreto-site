import { useState } from "react";
import { whatsappLink } from "./config.js";
import { servicos } from "./data.js";
import { Icon, WhatsappIcon } from "./Icons.jsx";
import Endereco, { enderecoVazio, textoEndereco } from "./Endereco.jsx";

const AJUDANTES = ["Não preciso", "1 ajudante", "2 ajudantes", "3 ou mais", "Não sei"];
const TIPOS = [...servicos.map((s) => s.titulo), "Outro"];

const inicial = {
  nome: "",
  servico: "",
  itens: "",
  origem: enderecoVazio,
  destino: enderecoVazio,
  data: "",
  urgente: false,
  ajudantes: "",
  obs: "",
};

function hojeLocal() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function formatarData(iso) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export function montarMensagem(f) {
  const linhas = ["Olá! Gostaria de um orçamento.", ""];
  const add = (rotulo, valor) => {
    if (valor && String(valor).trim()) linhas.push(`*${rotulo}:* ${String(valor).trim()}`);
  };
  add("Nome", f.nome);
  add("Serviço", f.servico);
  add("O que vai levar", f.itens);
  add("Origem", textoEndereco(f.origem));
  add("Destino", textoEndereco(f.destino));
  if (f.urgente) add("Quando", "URGENTE, para hoje");
  else if (f.data) add("Data desejada", formatarData(f.data));
  add("Ajudantes", f.ajudantes);
  add("Observações", f.obs);
  return linhas.join("\n");
}

export default function Orcamento() {
  const [f, setF] = useState(inicial);
  const [enviado, setEnviado] = useState(false);

  const set = (campo) => (e) => {
    const valor = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setF((atual) => ({ ...atual, [campo]: valor }));
    setEnviado(false);
  };

  const setEndereco = (lugar) => (atualizar) => {
    setF((atual) => ({ ...atual, [lugar]: atualizar(atual[lugar]) }));
    setEnviado(false);
  };

  const link = whatsappLink(montarMensagem(f));

  function enviar(e) {
    e.preventDefault();
    window.open(link, "_blank", "noopener,noreferrer");
    setEnviado(true);
  }

  return (
    <section className="section soft" id="orcamento">
      <div className="container orc-grid">
        <div className="orc-info">
          <span className="pill pill-dark">Orçamento rápido</span>
          <h2>Preencha e a gente já recebe tudo pronto</h2>
          <p className="sub-left">
            Responda algumas perguntas e o WhatsApp abre com a mensagem pronta. Assim a gente
            entende o seu serviço e responde com o valor mais rápido.
          </p>
          <ul className="orc-list">
            <li><Icon name="check" size={18} /> Leva menos de 1 minuto</li>
            <li><Icon name="check" size={18} /> Sem compromisso</li>
            <li><Icon name="check" size={18} /> Nada fica salvo neste site</li>
          </ul>
        </div>

        <form className="orc-form" onSubmit={enviar}>
          <div className="row">
            <label>
              Seu nome *
              <input required value={f.nome} onChange={set("nome")} placeholder="Como podemos te chamar?" autoComplete="name" />
            </label>
            <label>
              Tipo de serviço *
              <select required value={f.servico} onChange={set("servico")}>
                <option value="">Selecione</option>
                {TIPOS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>

          <label>
            O que vai levar? *
            <textarea required rows={3} value={f.itens} onChange={set("itens")} placeholder="Ex.: 1 sofá de 3 lugares, 1 geladeira, 5 caixas" />
          </label>

          <Endereco lugar="origem" valor={f.origem} mudar={setEndereco("origem")} dica="Rua, bairro e cidade de onde sai" />
          <Endereco lugar="destino" valor={f.destino} mudar={setEndereco("destino")} dica="Rua, bairro e cidade para onde vai" />

          <div className="row">
            <label>
              Data desejada
              <input type="date" min={hojeLocal()} value={f.data} onChange={set("data")} disabled={f.urgente} />
            </label>
            <label>
              Precisa de ajudantes?
              <select value={f.ajudantes} onChange={set("ajudantes")}>
                <option value="">Selecione</option>
                {AJUDANTES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
          </div>

          <label className="check">
            <input type="checkbox" checked={f.urgente} onChange={set("urgente")} />
            É urgente, preciso para hoje
          </label>

          <label>
            Observações
            <textarea rows={2} value={f.obs} onChange={set("obs")} placeholder="Algo importante? Itens frágeis, horário, andar..." />
          </label>

          <button type="submit" className="btn btn-primary btn-lg orc-submit">
            <WhatsappIcon /> Enviar pelo WhatsApp
          </button>

          {enviado && (
            <p className="orc-ok">
              Se o WhatsApp não abriu,{" "}
              <a href={link} target="_blank" rel="noopener noreferrer">clique aqui</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
