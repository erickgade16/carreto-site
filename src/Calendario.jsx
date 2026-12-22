import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons.jsx";

const SEMANA = [
  ["D", "domingo"], ["S", "segunda-feira"], ["T", "terça-feira"], ["Q", "quarta-feira"],
  ["Q", "quinta-feira"], ["S", "sexta-feira"], ["S", "sábado"],
];

// As datas circulam como texto "aaaa-mm-dd", que também pode ser comparado com < e >.
function paraIso(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function paraData(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
}

function somarDias(iso, n) {
  const d = paraData(iso);
  d.setDate(d.getDate() + n);
  return paraIso(d);
}

// Mantém o dia ao trocar de mês; 31 vira 30 (ou 28/29) quando o mês é mais curto.
function somarMeses(iso, n) {
  const d = paraData(iso);
  const ultimo = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return paraIso(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), ultimo)));
}

const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const porExtenso = (iso) =>
  paraData(iso).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

function textoCurto(iso) {
  const [a, m, d] = iso.split("-");
  const dia = SEMANA[paraData(iso).getDay()][1].replace("-feira", "");
  return `${maiuscula(dia)}, ${d}/${m}/${a}`;
}

function semanasDoMes(iso) {
  const d = paraData(iso);
  const [ano, mes] = [d.getFullYear(), d.getMonth()];
  const casas = Array(new Date(ano, mes, 1).getDay()).fill(null);
  const total = new Date(ano, mes + 1, 0).getDate();
  for (let n = 1; n <= total; n++) casas.push(paraIso(new Date(ano, mes, n)));
  while (casas.length % 7) casas.push(null);
  return Array.from({ length: casas.length / 7 }, (_, i) => casas.slice(i * 7, i * 7 + 7));
}

export default function Calendario({ rotulo, valor, mudar, disabled }) {
  const hoje = paraIso(new Date());
  const [aberto, setAberto] = useState(false);
  const [foco, setFoco] = useState(hoje);
  const caixa = useRef(null);
  const botao = useRef(null);
  const painel = useRef(null);
  const levarFoco = useRef(false);

  const limitar = (iso) => (iso < hoje ? hoje : iso);
  const primeiroMes = foco.slice(0, 7) <= hoje.slice(0, 7);

  function abrir() {
    levarFoco.current = true;
    setFoco(limitar(valor || hoje));
    setAberto(true);
  }

  function fechar() {
    setAberto(false);
    botao.current?.focus();
  }

  function escolher(iso) {
    mudar(iso);
    fechar();
  }

  useEffect(() => {
    if (!aberto || !levarFoco.current) return;
    levarFoco.current = false;
    painel.current?.querySelector('[data-foco="true"]')?.focus({ preventScroll: true });
  }, [aberto, foco]);

  useEffect(() => {
    if (!aberto) return;
    painel.current?.scrollIntoView({ block: "nearest" });
    const fora = (e) => {
      if (!caixa.current?.contains(e.target)) setAberto(false);
    };
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberto]);

  function teclaNosDias(e) {
    const diaSemana = paraData(foco).getDay();
    const destino = {
      ArrowLeft: () => somarDias(foco, -1),
      ArrowRight: () => somarDias(foco, 1),
      ArrowUp: () => somarDias(foco, -7),
      ArrowDown: () => somarDias(foco, 7),
      Home: () => somarDias(foco, -diaSemana),
      End: () => somarDias(foco, 6 - diaSemana),
      PageUp: () => somarMeses(foco, -1),
      PageDown: () => somarMeses(foco, 1),
    }[e.key];
    if (!destino) return;
    e.preventDefault();
    const novo = limitar(destino());
    if (novo === foco) return;
    levarFoco.current = true;
    setFoco(novo);
  }

  return (
    <div className="campo">
      <label htmlFor="data-botao" id="data-rotulo">{rotulo}</label>
      <div
        className="cal"
        ref={caixa}
        onKeyDown={(e) => {
          if (e.key === "Escape" && aberto) fechar();
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !caixa.current.contains(e.relatedTarget)) setAberto(false);
        }}
      >
        <button
          type="button"
          id="data-botao"
          ref={botao}
          className={`cal-botao${valor ? "" : " vazio"}`}
          aria-labelledby="data-rotulo data-valor"
          aria-haspopup="dialog"
          aria-expanded={aberto}
          disabled={disabled}
          onClick={() => (aberto ? setAberto(false) : abrir())}
        >
          <span id="data-valor">{valor ? textoCurto(valor) : "Escolha o dia"}</span>
          <Icon name="calendar" size={20} />
        </button>

        {aberto && (
          <div className="cal-painel" role="dialog" aria-label="Escolha o dia" ref={painel}>
            <div className="cal-topo">
              <button
                type="button"
                className="cal-seta"
                aria-label="Mês anterior"
                aria-disabled={primeiroMes}
                onClick={() => !primeiroMes && setFoco(limitar(somarMeses(foco, -1)))}
              >
                <Icon name="left" size={20} />
              </button>
              <strong aria-live="polite">
                {maiuscula(paraData(foco).toLocaleDateString("pt-BR", { month: "long", year: "numeric" }))}
              </strong>
              <button
                type="button"
                className="cal-seta"
                aria-label="Próximo mês"
                onClick={() => setFoco(somarMeses(foco, 1))}
              >
                <Icon name="right" size={20} />
              </button>
            </div>

            <table role="grid" onKeyDown={teclaNosDias}>
              <thead>
                <tr>{SEMANA.map(([letra, nome]) => <th key={nome} scope="col" abbr={nome}>{letra}</th>)}</tr>
              </thead>
              <tbody>
                {semanasDoMes(foco).map((semana, i) => (
                  <tr key={i}>
                    {semana.map((iso, j) => (
                      <td key={j} aria-selected={iso ? iso === valor : undefined}>
                        {iso && (
                          <button
                            type="button"
                            className={`cal-dia${iso === valor ? " escolhido" : ""}${iso === hoje ? " hoje" : ""}`}
                            aria-label={porExtenso(iso)}
                            aria-current={iso === hoje ? "date" : undefined}
                            data-foco={iso === foco}
                            tabIndex={iso === foco ? 0 : -1}
                            disabled={iso < hoje}
                            onClick={() => escolher(iso)}
                          >
                            {Number(iso.slice(8))}
                          </button>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cal-pe">
              <button type="button" onClick={() => escolher("")}>Limpar</button>
              <button type="button" onClick={() => escolher(hoje)}>Hoje</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
