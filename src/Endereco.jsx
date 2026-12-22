import { useEffect, useRef, useState } from "react";
import { buscarCep, formatarCep, soDigitos } from "./cep.js";

const ACESSOS = ["Térreo / sem escada", "Elevador", "Escada"];

export const enderecoVazio = {
  cep: "",
  cepInvalido: false,
  endereco: "",
  numero: "",
  temComplemento: false,
  complemento: "",
  acesso: "",
};

export function textoEndereco(e) {
  const partes = [e.endereco.trim()];
  if (e.numero.trim()) partes.push(`número ${e.numero.trim()}`);
  if (e.temComplemento && e.complemento.trim()) partes.push(`complemento: ${e.complemento.trim()}`);
  if (soDigitos(e.cep).length === 8 && !e.cepInvalido) partes.push(`CEP ${e.cep}`);
  return partes.join(", ") + (e.acesso ? ` (${e.acesso})` : "");
}

const AVISOS = {
  buscando: "Buscando o endereço...",
  achou: "Endereço encontrado. Agora informe o número.",
  semRua: "Esse CEP vale para a cidade toda. Complete com a rua e o bairro.",
  naoExiste: "CEP não encontrado. Confira os números ou escreva o endereço.",
  falhou: "Não deu para buscar agora. Escreva o endereço abaixo.",
};

// lugar: "origem" ou "destino". mudar recebe uma função (atual) => novo.
export default function Endereco({ lugar, valor, mudar, dica }) {
  const [situacao, setSituacao] = useState("");
  const busca = useRef(null);
  const preenchido = useRef(""); // último endereço que veio do CEP
  const campo = (nome) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    mudar((a) => ({ ...a, [nome]: v }));
  };

  useEffect(() => () => busca.current?.abort(), []);

  async function mudarCep(e) {
    const cep = formatarCep(e.target.value);
    if (cep === valor.cep) return;
    busca.current?.abort();
    busca.current = null;

    // Trocou o CEP: tira o endereço do CEP anterior, mas nunca o que a pessoa escreveu.
    const antes = valor.endereco === preenchido.current ? "" : valor.endereco;
    preenchido.current = "";
    mudar((a) => ({ ...a, cep, cepInvalido: false, endereco: antes }));
    if (soDigitos(cep).length < 8) return setSituacao("");

    const controle = new AbortController();
    busca.current = controle;
    setSituacao("buscando");
    try {
      const achado = await buscarCep(cep, controle);
      if (busca.current !== controle) return;
      if (!achado) {
        mudar((a) => ({ ...a, cepInvalido: true }));
        return setSituacao("naoExiste");
      }
      preenchido.current = achado.endereco;
      // Se a pessoa escreveu o endereço durante a busca, fica o que ela escreveu.
      mudar((a) => (a.endereco === antes ? { ...a, endereco: achado.endereco } : a));
      setSituacao(achado.temRua ? "achou" : "semRua");
    } catch {
      if (busca.current === controle) setSituacao("falhou");
    }
  }

  const idAviso = `aviso-cep-${lugar}`;
  return (
    <>
      <div className="row">
        <label>
          CEP de {lugar}
          <input inputMode="numeric" value={valor.cep} onChange={mudarCep} placeholder="Se souber, ex.: 01001-000" aria-describedby={idAviso} />
        </label>
        <label>
          {lugar === "origem" ? "Acesso na origem" : "Acesso no destino"}
          <select value={valor.acesso} onChange={campo("acesso")}>
            <option value="">Selecione</option>
            {ACESSOS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <p className="cep-aviso" id={idAviso} role="status">{AVISOS[situacao]}</p>
      </div>
      <div className="row row-endereco">
        <label>
          Endereço de {lugar} *
          <input required value={valor.endereco} onChange={campo("endereco")} placeholder={dica} />
        </label>
        <label>
          Número{situacao === "achou" ? " *" : ""}
          <input required={situacao === "achou"} value={valor.numero} onChange={campo("numero")} placeholder="Ex.: 120" />
        </label>
      </div>
      <label className="check">
        <input type="checkbox" checked={valor.temComplemento} onChange={campo("temComplemento")} />
        Tem complemento {lugar === "origem" ? "na origem" : "no destino"}
      </label>
      {valor.temComplemento && (
        <label>
          Complemento de {lugar} *
          <input required value={valor.complemento} onChange={campo("complemento")} placeholder="Ex.: apto 32, bloco B" />
        </label>
      )}
    </>
  );
}
