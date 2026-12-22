// Busca de endereço pelo CEP no ViaCEP (gratuito, sem senha nem cadastro).
const TEMPO_LIMITE = 8000;

export const soDigitos = (texto) => texto.replace(/\D/g, "").slice(0, 8);

export function formatarCep(texto) {
  const d = soDigitos(texto);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

// Devolve { endereco, temRua }, ou null se o CEP não existe.
// Lança erro se a busca falhar ou demorar demais.
export async function buscarCep(cep, controle) {
  const limite = setTimeout(() => controle.abort(), TEMPO_LIMITE);
  try {
    const r = await fetch(`https://viacep.com.br/ws/${soDigitos(cep)}/json/`, { signal: controle.signal });
    if (!r.ok) throw new Error(`ViaCEP respondeu ${r.status}`);
    const d = await r.json();
    if (d.erro) return null;
    const cidade = [d.localidade, d.uf].filter(Boolean).join(" - ");
    return {
      endereco: [d.logradouro, d.bairro, cidade].filter(Boolean).join(", "),
      temRua: Boolean(d.logradouro),
    };
  } finally {
    clearTimeout(limite);
  }
}
