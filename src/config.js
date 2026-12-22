// ===== EDITE AQUI os dados do seu negócio =====
export const config = {
  nome: "Rony Mudanças",
  complemento: "Carretos e Frete",
  slogan: "Carretos, fretes e mudanças na Grande São Paulo",
  // Número com DDI + DDD, só dígitos. Ex.: 5511999998888
  whatsapp: "5511941587744",
  telefoneExibicao: "(11) 94158-7744",
  // Deixe vazio ("") para não mostrar e-mail no site.
  email: "roni@gmail.com",
  horario: "Todos os dias, das 7h às 21h",
  mensagemPadrao: "Olá! Gostaria de um orçamento de carreto/frete.",
};

export function whatsappLink(mensagem = config.mensagemPadrao) {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
