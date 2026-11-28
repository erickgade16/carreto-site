// ===== EDITE AQUI os dados do seu negócio =====
export const config = {
  nome: "RoniCarretos",
  slogan: "Carretos, fretes e mudanças na Grande São Paulo",
  // Número com DDI + DDD, só dígitos. Ex.: 5511999998888
  whatsapp: "5511989439246",
  telefoneExibicao: "(11) 90000-0000",
  email: "contato@seudominio.com.br",
  horario: "Todos os dias, das 7h às 21h",
  mensagemPadrao: "Olá! Gostaria de um orçamento de carreto/frete.",
};

export function whatsappLink(mensagem = config.mensagemPadrao) {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
