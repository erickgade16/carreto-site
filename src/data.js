export const servicos = [
  {
    icone: "sofa",
    titulo: "Carreto de móveis",
    texto: "Sofás, camas, guarda-roupas e mesas transportados com proteção e cuidado.",
  },
  {
    icone: "truck",
    titulo: "Fretes com caminhão",
    texto: "Veículos de vários portes para a carga certa, sem pagar por espaço que não usa.",
  },
  {
    icone: "box",
    titulo: "Mudanças residenciais",
    texto: "Da kitnet à casa grande, com opção de ajudantes, embalagem e organização no destino.",
  },
  {
    icone: "store",
    titulo: "Mudanças comerciais",
    texto: "Escritórios e lojas transferidos com agilidade para você parar o mínimo possível.",
  },
  {
    icone: "fridge",
    titulo: "Eletrodomésticos",
    texto: "Geladeira, fogão, máquina de lavar e mais, com equipe preparada para o peso.",
  },
  {
    icone: "bolt",
    titulo: "Fretes urgentes",
    texto: "Precisa para hoje? Chame no WhatsApp e consulte a disponibilidade do dia.",
  },
];

export const passos = [
  { n: "1", titulo: "Chame no WhatsApp", texto: "Conte o que vai transportar, origem e destino. Leva menos de um minuto." },
  { n: "2", titulo: "Receba o orçamento", texto: "Respondemos com valor e prazo claros, sem compromisso." },
  { n: "3", titulo: "Pronto, é só combinar", texto: "Confirmou? A equipe chega no horário combinado e cuida de tudo." },
];

export const diferenciais = [
  { titulo: "Resposta rápida", texto: "Atendimento direto no WhatsApp, sem cadastro nem enrolação." },
  { titulo: "Equipe cuidadosa", texto: "Proteção para móveis e atenção a cada item da sua carga." },
  { titulo: "Preço justo", texto: "Orçamento transparente, você sabe quanto vai pagar antes de fechar." },
  { titulo: "Pontualidade", texto: "Combinou o horário, a equipe chega. Simples assim." },
];

export const faq = [
  { p: "Como peço um orçamento?", r: "Você pode clicar em qualquer botão de WhatsApp do site e contar o que precisa transportar, com os endereços de origem e destino. Se preferir, preencha o orçamento aqui no site e o WhatsApp abre com a mensagem pronta. Respondemos com o valor." },
  { p: "Quanto custa um carreto?", r: "Depende da distância, do volume e se precisa de ajudantes. Por isso passamos o valor depois de entender o seu caso, sem compromisso." },
  { p: "Vocês levam ajudante?", r: "Sim. Podemos incluir ajudantes para carregar e descarregar. Informe na conversa quantos você precisa." },
  { p: "Fazem frete urgente?", r: "Fazemos, conforme a disponibilidade do dia. Chame no WhatsApp e avise que é urgente." },
  { p: "Atendem empresas?", r: "Sim, atendemos comércios e empresas, com mudanças comerciais e entregas pontuais ou recorrentes." },
  { p: "Quais formas de pagamento?", r: "Dinheiro, Pix, cartão de crédito e cartão de débito. Combinamos os detalhes na hora de fechar o serviço." },
];

export const areas = [
  "São Paulo (capital)", "Zona Sul", "Zona Norte", "Zona Leste", "Zona Oeste", "Centro",
  "Osasco", "Guarulhos", "Santo André", "São Bernardo do Campo", "São Caetano do Sul",
  "Diadema", "Barueri", "Carapicuíba", "Taboão da Serra", "Mauá", "Mogi das Cruzes",
  "Cotia", "Santana de Parnaíba", "Jundiaí", "Santos", "Campinas",
];

// Edite/remova conforme o que você aceita. icone: cash | pix | card | barcode
export const pagamentos = [
  { icone: "cash", nome: "Dinheiro" },
  { icone: "pix", nome: "Pix" },
  { icone: "card", nome: "Cartão de crédito" },
  { icone: "card", nome: "Cartão de débito" },
];

export const dicas = [
  {
    id: "mudanca",
    nome: "Planejar a mudança",
    itens: [
      { titulo: "Reserve com antecedência", texto: "Fim de mês e fins de semana são os períodos mais disputados. Combinar a data com folga garante o horário que você quer." },
      { titulo: "Faça uma triagem antes", texto: "Doe, venda ou descarte o que você não usa mais. Menos coisa para levar é menos tempo e menos custo." },
      { titulo: "Avise o condomínio", texto: "Veja os horários permitidos para mudança e se é preciso reservar o elevador, nos dois endereços." },
      { titulo: "Leve o que é de valor com você", texto: "Documentos, chaves, joias, dinheiro e eletrônicos pequenos vão melhor com você do que no caminhão." },
    ],
  },
  {
    id: "embalagem",
    nome: "Embalar com segurança",
    itens: [
      { titulo: "Peso certo em cada caixa", texto: "Livros e itens pesados em caixas pequenas, itens leves em caixas maiores. Assim ninguém força a coluna e a caixa não rasga." },
      { titulo: "Etiquete por cômodo", texto: "Escreva o cômodo de destino em cada caixa. No novo endereço, tudo vai direto para o lugar certo." },
      { titulo: "Proteja o que é frágil", texto: "Enrole louças e vidros em papel ou plástico bolha e preencha os espaços vazios para não balançar." },
      { titulo: "Roupas sem exagero", texto: "Use sacos ou caixas próprias e não encha demais. Roupas penduradas podem ir em sacos grandes." },
    ],
  },
  {
    id: "moveis",
    nome: "Móveis e eletrodomésticos",
    itens: [
      { titulo: "Meça antes de tudo", texto: "Confira portas, corredores, escadas e elevador, principalmente para sofá e guarda-roupa. Evita surpresa no dia." },
      { titulo: "Desmonte o que der", texto: "Guarde parafusos e peças pequenas em um saquinho etiquetado e preso ao próprio móvel." },
      { titulo: "Geladeira e freezer", texto: "Esvazie e descongele com um dia de antecedência e deixe secar. Veja no manual a posição correta para transportar e quanto esperar antes de ligar." },
      { titulo: "Máquina de lavar", texto: "Esvazie a água das mangueiras e trave o tambor conforme o manual do fabricante, para não danificar o equipamento." },
    ],
  },
];
