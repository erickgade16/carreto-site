// Uma página para cada serviço principal. O texto daqui vai pronto no HTML, para o Google ler.
// endereco: o que vem depois da barra. servico: igual ao "titulo" do serviço em data.js.
// Use só o que é verdade no dia a dia: nada de preço, prazo ou promessa que não dá para cumprir.
export const paginas = [
  {
    endereco: "carreto-de-moveis",
    servico: "Carreto de móveis",
    icone: "sofa",
    tituloGoogle: "Carreto de Móveis em São Paulo e Região | Rony Mudanças",
    descricaoGoogle:
      "Carreto para sofá, cama, guarda-roupa e mesa na capital e na Grande São Paulo. Transporte com proteção e ajudantes, se precisar. Peça o orçamento no WhatsApp.",
    titulo: "Carreto de móveis",
    destaque: "em São Paulo e região",
    resumo:
      "Comprou um sofá usado, vendeu o guarda-roupa ou vai mandar uma cama para outra casa? A gente busca em um endereço e entrega no outro.",
    blocos: [
      {
        titulo: "Para quem não está de mudança",
        textos: [
          "Nem todo transporte é uma mudança completa. O carreto é para quando você precisa levar só alguns móveis: a compra que a loja não entrega, a mesa que ganhou da família, o sofá que vai para o conserto.",
          "Temos veículos de vários portes. Você conta o que vai levar e a gente escolhe o tamanho certo, sem você pagar por espaço que não usa.",
        ],
      },
      {
        titulo: "Proteção do começo ao fim",
        textos: [
          "Sofás, camas, guarda-roupas e mesas vão protegidos e são carregados com cuidado. Se o móvel é pesado ou tem escada no caminho, podemos incluir ajudantes para carregar e descarregar.",
        ],
      },
      {
        titulo: "Tem geladeira ou máquina de lavar junto?",
        textos: [
          "Também levamos eletrodomésticos, com equipe preparada para o peso. Coloque na mesma lista para o valor já sair completo.",
        ],
      },
    ],
    informar: [
      "Quais são os móveis e o tamanho aproximado",
      "Se já estão desmontados",
      "Endereço de onde sai e para onde vai",
      "Se tem escada ou elevador nos dois lugares",
      "Se você precisa de ajudantes",
    ],
    tituloDicas: "Antes de o carreto chegar",
    dicas: [
      { titulo: "Meça o móvel e o caminho", texto: "Anote largura, altura e profundidade e compare com portas, corredores e elevador da entrega. Sofá e guarda-roupa são os que mais travam." },
      { titulo: "Esvazie gavetas e portas", texto: "Móvel vazio pesa menos e não abre no meio do caminho. O que estava dentro vai em uma caixa separada." },
      { titulo: "Guarde os parafusos juntos", texto: "Se desmontar, coloque as peças pequenas em um saquinho com o nome do móvel e prenda nele." },
      { titulo: "Comprou de outra pessoa?", texto: "Combine com quem vendeu quem vai estar no local para entregar e confira o estado do móvel antes de carregar." },
    ],
    faq: [
      { p: "Quanto custa o carreto de um sofá?", r: "Depende da distância, do tamanho do sofá e se precisa de ajudantes. Mande os dois endereços pelo WhatsApp e passamos o valor antes de você fechar, sem compromisso." },
      { p: "O móvel precisa estar desmontado?", r: "Depende do tamanho e do caminho. Guarda-roupa e cama grande costumam passar melhor desmontados por portas, escadas e elevador. Conte na conversa como está o seu." },
      { p: "Vocês levam ajudante?", r: "Sim, podemos incluir ajudantes para carregar e descarregar. Informe no pedido quantos você precisa." },
    ],
  },
  {
    endereco: "mudanca-residencial",
    servico: "Mudanças residenciais",
    icone: "box",
    tituloGoogle: "Mudança Residencial na Grande São Paulo | Rony Mudanças",
    descricaoGoogle:
      "Mudança de kitnet, apartamento ou casa na Grande São Paulo, com opção de ajudantes, embalagem e organização no destino. Peça seu orçamento no WhatsApp.",
    titulo: "Mudança residencial",
    destaque: "na Grande São Paulo",
    resumo:
      "Da kitnet à casa grande. Você escolhe se quer só o transporte ou também ajudantes, embalagem e organização no novo endereço.",
    blocos: [
      {
        titulo: "Você escolhe o quanto quer de ajuda",
        textos: [
          "Tem gente que deixa tudo encaixotado e só precisa do caminhão. Tem gente que prefere não carregar nada. Os dois jeitos funcionam: ajudantes, embalagem e organização no destino são opcionais e entram no orçamento só se você pedir.",
        ],
      },
      {
        titulo: "Apartamento, casa ou kitnet",
        textos: [
          "O que muda de uma mudança para outra é o volume e o acesso. Um apartamento pequeno em prédio sem elevador pode dar mais trabalho que uma casa térrea. Por isso perguntamos sobre escada e elevador nos dois endereços antes de passar o valor.",
          "Temos veículos de vários portes, para a mudança caber sem sobrar espaço que você não usa.",
        ],
      },
      {
        titulo: "Para outro bairro ou outra cidade",
        textos: [
          "Atendemos todas as regiões da capital, a Grande São Paulo e cidades próximas, como Jundiaí, Santos e Campinas. Se a sua cidade não estiver na lista, pergunte no WhatsApp.",
        ],
      },
    ],
    informar: [
      "Quantos cômodos tem e quais são os móveis grandes",
      "Mais ou menos quantas caixas",
      "Escada, elevador ou térreo nos dois endereços",
      "A data que você quer e os horários do condomínio",
      "Se quer ajudantes, embalagem ou organização",
    ],
    tituloDicas: "O que fazer e quando",
    dicas: [
      { titulo: "Assim que souber a data", texto: "Reserve o transporte. Fim de mês e fins de semana são os períodos mais disputados. Pergunte também as regras de mudança dos dois condomínios." },
      { titulo: "Na semana antes", texto: "Comece a encaixotar pelo que usa menos e escreva o cômodo em cada caixa. Aproveite para doar ou vender o que não vai levar." },
      { titulo: "Na véspera", texto: "Esvazie e descongele a geladeira. Separe uma mala com roupa, remédios, carregador e o que vai usar na primeira noite." },
      { titulo: "No dia", texto: "Leve com você documentos, chaves, joias e dinheiro. Antes de sair, confira armários, varanda e área de serviço." },
    ],
    faq: [
      { p: "Quanto custa uma mudança residencial?", r: "Depende da distância, do volume, do acesso nos dois endereços e dos serviços que você escolher, como ajudantes e embalagem. Passamos o valor depois de entender o seu caso, sem compromisso." },
      { p: "Vocês embalam as minhas coisas?", r: "A embalagem é opcional. Se quiser, avise no pedido o que precisa ser embalado, para isso entrar no orçamento." },
      { p: "Com quanto tempo de antecedência devo marcar?", r: "O quanto antes, principalmente para fim de mês e fim de semana. Se a mudança apareceu em cima da hora, chame mesmo assim e consulte a disponibilidade." },
      { p: "Quais são as formas de pagamento?", r: "Dinheiro, Pix, cartão de crédito e cartão de débito. Combinamos os detalhes na hora de fechar o serviço." },
    ],
  },
  {
    endereco: "mudanca-comercial",
    servico: "Mudanças comerciais",
    icone: "store",
    tituloGoogle: "Mudança Comercial: Escritórios e Lojas em SP | Rony Mudanças",
    descricaoGoogle:
      "Mudança de escritório, loja e comércio na Grande São Paulo, planejada para a sua empresa parar o mínimo possível. Peça o orçamento pelo WhatsApp.",
    titulo: "Mudança comercial",
    destaque: "para parar o mínimo possível",
    resumo:
      "Transferimos escritórios, lojas e comércios na Grande São Paulo com agilidade, no horário combinado com você.",
    blocos: [
      {
        titulo: "Porta fechada custa caro",
        textos: [
          "Em uma mudança de empresa, a pergunta principal é quando dá para parar. Conte qual é o dia e o horário de menor movimento e a gente combina a mudança em cima disso. Nosso atendimento é todos os dias, das 7h às 21h.",
        ],
      },
      {
        titulo: "Escritórios",
        textos: [
          "Mesas, cadeiras, arquivos, armários e equipamentos. Quando cada caixa sai com o nome do setor, ela já chega na sala certa e a equipe volta a trabalhar mais cedo.",
        ],
      },
      {
        titulo: "Lojas e comércios",
        textos: [
          "Balcões, prateleiras, expositores e estoque. Avise o que é vidro, o que é frágil e o que é mais pesado, para irmos com a proteção e o número certo de ajudantes.",
        ],
      },
      {
        titulo: "Não é mudança, é entrega?",
        textos: [
          "Também atendemos empresas com entregas pontuais ou recorrentes. Explique a frequência e o trajeto e passamos o orçamento.",
        ],
      },
    ],
    informar: [
      "O tipo de negócio e o tamanho do espaço",
      "Móveis, equipamentos e volume de estoque",
      "Dia e horário em que a empresa pode parar",
      "Regras de carga e descarga dos dois prédios",
      "Se precisa de ajudantes e quantos",
    ],
    tituloDicas: "Para a empresa voltar a funcionar logo",
    dicas: [
      { titulo: "Escolha um responsável", texto: "Uma pessoa só para decidir e tirar dúvidas no dia evita ordem trocada e tempo parado." },
      { titulo: "Desenhe o espaço novo antes", texto: "Marque em uma planta simples onde fica cada mesa, balcão e prateleira. Assim tudo é colocado no lugar uma vez só." },
      { titulo: "Cuide dos computadores", texto: "Faça cópia dos arquivos importantes, fotografe as ligações dos cabos e identifique cada equipamento." },
      { titulo: "Deixe o essencial por último", texto: "O que a empresa usa para atender deve ser o último a sair e o primeiro a ser montado no novo endereço." },
    ],
    faq: [
      { p: "Dá para fazer a mudança no fim de semana?", r: "Atendemos todos os dias, das 7h às 21h. Fim de semana é mais disputado, então combine a data com antecedência." },
      { p: "Quanto custa a mudança de um escritório ou loja?", r: "Depende da distância, do volume, do acesso nos dois endereços e dos ajudantes. Mande essas informações e passamos o valor antes de fechar, sem compromisso." },
      { p: "Vocês fazem entregas para empresas?", r: "Sim, pontuais ou recorrentes. Conte o que precisa entregar, onde e de quanto em quanto tempo." },
      { p: "Quais são as formas de pagamento?", r: "Dinheiro, Pix, cartão de crédito e cartão de débito. Combinamos os detalhes na hora de fechar o serviço." },
    ],
  },
  {
    endereco: "frete-urgente",
    servico: "Fretes urgentes",
    icone: "bolt",
    tituloGoogle: "Frete Urgente em São Paulo: Consulte Hoje | Rony Mudanças",
    descricaoGoogle:
      "Precisa de um frete para hoje na Grande São Paulo? Chame no WhatsApp, avise que é urgente e consulte a disponibilidade do dia.",
    titulo: "Frete urgente",
    destaque: "em São Paulo",
    resumo:
      "Precisa para hoje? Mande os dois endereços e o que vai levar. A gente confere a disponibilidade do dia e responde se consegue atender.",
    mensagem: "Olá! Preciso de um frete URGENTE. Vocês têm disponibilidade hoje?",
    blocos: [
      {
        titulo: "Primeiro a gente confirma, depois você conta com o frete",
        textos: [
          "Frete urgente depende de ter veículo livre no dia. Por isso, a primeira resposta é direta: se dá para atender e por quanto. Assim, se não der, você não perde tempo esperando.",
        ],
      },
      {
        titulo: "Quando o urgente aparece",
        textos: [
          "O transporte que estava combinado falhou, o imóvel precisa ser entregue, a loja só segura a compra até hoje ou um cliente da sua empresa está esperando a mercadoria. Conte a situação e até que horas precisa chegar.",
        ],
      },
      {
        titulo: "De um móvel a uma carga maior",
        textos: [
          "Temos veículos de vários portes e podemos incluir ajudantes, conforme a disponibilidade. Atendemos das 7h às 21h, todos os dias, na capital e na Grande São Paulo.",
        ],
      },
    ],
    informar: [
      "Que é urgente e até que horas precisa",
      "Endereço de onde sai e para onde vai",
      "O que vai levar, com foto se der",
      "Se tem escada ou elevador",
      "Quem vai estar em cada endereço",
    ],
    tituloDicas: "Para não perder tempo",
    dicas: [
      { titulo: "Mande tudo em uma mensagem", texto: "Endereços, lista e horário juntos evitam perguntas de ida e volta. O formulário desta página já monta essa mensagem." },
      { titulo: "Deixe a carga perto da saída", texto: "Se puder, junte tudo no térreo ou perto da porta enquanto espera a confirmação." },
      { titulo: "Avise a portaria", texto: "Veja se o prédio libera a entrada e o elevador naquele horário, na saída e na chegada." },
      { titulo: "Fique com o telefone na mão", texto: "Uma dúvida sem resposta pode segurar o frete. Deixe também o contato de quem vai receber." },
    ],
    faq: [
      { p: "Vocês conseguem atender hoje?", r: "Depende da disponibilidade do dia. Chame no WhatsApp, avise que é urgente e a gente confirma se consegue." },
      { p: "Frete urgente é mais caro?", r: "O valor depende da distância, do volume e dos ajudantes. Você recebe o orçamento antes e só fecha se concordar." },
      { p: "Até que horas posso chamar?", r: "Nosso atendimento é todos os dias, das 7h às 21h. Quanto mais cedo você chamar, maior a chance de ter horário no mesmo dia." },
    ],
  },
];

export const linkPagina = (pagina) => `/${pagina.endereco}/`;
export const paginaDoServico = (servico) => paginas.find((p) => p.servico === servico);
