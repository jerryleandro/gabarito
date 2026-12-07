// Banco de questões · Polícia Rodoviária Federal · cargo de Policial Rodoviário Federal
// Base: conteúdo programático do último edital (Edital nº 1 – PRF, 2021, Cebraspe) e o material de estudo do aluno.
// Não há edital novo publicado; confira o edital quando sair.
Banco.registrar({
  id: "prf-policial",
  concurso: "PRF · Policial Rodoviário Federal",
  edital: "Base: último edital (Edital nº 1 – PRF/2021) · novo edital ainda não publicado",
  banca: "Cebraspe (banca do último concurso)",
  ano: 2027,
  uf: "Nacional",
  cor: "#1f3a68",
  titulo: "PRF · Policial Rodoviário Federal",
  descricao: "Itens Certo/Errado no estilo Cebraspe sobre o conteúdo do cargo de Policial Rodoviário Federal: legislação de trânsito, direito, legislação especial, direitos humanos, ética, português, raciocínio lógico e informática.",
  // Itens Certo/Errado: a ordem "Certo, Errado" fica fixa.
  embaralharAlternativas: false,
  introducao: "Não há edital novo publicado. Os temas seguem o conteúdo programático do último concurso (2021), organizado pelo Cebraspe, que cobra itens no modelo Certo/Errado: na prova, cada item errado anula um item certo, e deixar em branco não pontua nem desconta. Responda A para Certo e B para Errado. Física e Geopolítica, que também caem na prova, não têm questões aqui porque não vieram no material.",
  numeros: [
    { valor: "C/E", rotulo: "Itens Certo/Errado · Cebraspe" },
    { valor: "1 errado = −1 certo", rotulo: "Critério de correção" },
    { valor: "Nível superior", rotulo: "Qualquer área + CNH categoria B" },
    { valor: "2027", rotulo: "Previsão de novo concurso (não oficial)" },
  ],
  temas: [
    {
      id: "transito",
      nome: "Legislação de trânsito (CTB)",
      resumo: [
        "O Código de Trânsito Brasileiro (Lei nº 9.503/1997) é o bloco mais pesado da prova. Trânsito é a utilização das vias por pessoas, veículos e animais, isolados ou em grupos, conduzidos ou não, para circulação, parada, estacionamento e operação de carga ou descarga. O trânsito em condições seguras é direito de todos e dever dos órgãos do Sistema Nacional de Trânsito (SNT).",
        "O CONTRAN é o coordenador do SNT e órgão máximo normativo e consultivo. A PRF é órgão executivo rodoviário da União (art. 20): faz o patrulhamento ostensivo, fiscaliza, autua, aplica penalidades e medidas administrativas, atende sinistros e executa a fiscalização de peso e dimensões nas rodovias e estradas federais.",
        "Velocidades máximas, quando não há sinalização (art. 61): vias urbanas de trânsito rápido 80 km/h, arteriais 60, coletoras 40 e locais 30. Nas rodovias de pista dupla, 110 km/h para automóveis, camionetas e motocicletas e 90 para os demais; nas de pista simples, 100 e 90; nas estradas (não pavimentadas), 60 km/h.",
        "Infrações: leve (3 pontos, R$ 88,38), média (4, R$ 130,16), grave (5, R$ 195,23) e gravíssima (7, R$ 293,47). Desde a Lei nº 14.071/2020, a suspensão ocorre com 20 pontos em 12 meses se houver duas ou mais gravíssimas, 30 se houver uma e 40 se não houver nenhuma. Penalidades (art. 256): advertência por escrito, multa, suspensão do direito de dirigir, cassação da CNH ou da permissão e frequência obrigatória em curso de reciclagem.",
        "Crimes de trânsito: homicídio culposo na direção (art. 302, detenção de 2 a 4 anos; reclusão de 5 a 8 se o condutor estiver sob efeito de álcool ou outra substância psicoativa), embriaguez ao volante (art. 306, a partir de 6 dg de álcool por litro de sangue ou 0,3 mg por litro de ar alveolar), fuga do local (art. 305), direção sem habilitação gerando perigo de dano (art. 309) e racha (art. 308). Ao condutor que presta pronto e integral socorro à vítima não se impõe prisão em flagrante nem se exige fiança (art. 301).",
      ],
      referencia: "Lei nº 9.503/1997 (CTB), com as alterações da Lei nº 14.071/2020",
    },
    {
      id: "prf",
      nome: "Legislação relativa à PRF",
      resumo: [
        "A PRF é órgão permanente, organizado e mantido pela União e estruturado em carreira, que se destina, na forma da lei, ao patrulhamento ostensivo das rodovias federais (CF, art. 144, § 2º). Integra o rol do art. 144, ao lado da Polícia Federal, da Polícia Ferroviária Federal, das polícias civis, das polícias militares e corpos de bombeiros militares e das polícias penais. As guardas municipais (§ 8º) não estão nesse rol.",
        "A PRF não é polícia judiciária: a apuração de infrações penais cabe à Polícia Federal e às polícias civis. No campo do trânsito, o art. 20 do CTB detalha suas competências, e o Decreto nº 1.655/1995 trata das competências da PRF.",
        "Segurança pública é dever do Estado, direito e responsabilidade de todos, exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio.",
      ],
      referencia: "CF, art. 144 · CTB, art. 20 · Decreto nº 1.655/1995",
    },
    {
      id: "administrativo",
      nome: "Direito administrativo",
      resumo: [
        "Princípios expressos (CF, art. 37): legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE). Descentralização cria outra pessoa jurídica (administração indireta: autarquias, fundações, empresas públicas e sociedades de economia mista); desconcentração distribui competências entre órgãos da mesma pessoa.",
        "Ato administrativo: requisitos competência, finalidade, forma, motivo e objeto; atributos presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade. Anulação por ilegalidade (efeitos ex tunc); revogação por conveniência e oportunidade (ex nunc), só pela própria Administração.",
        "Poderes: hierárquico, disciplinar, regulamentar e de polícia. O poder de polícia condiciona e restringe o uso de bens, atividades e direitos individuais em benefício do interesse público e tem como atributos discricionariedade, autoexecutoriedade e coercibilidade. Abuso de poder abrange o excesso de poder e o desvio de finalidade.",
        "Responsabilidade civil do Estado: objetiva, na modalidade do risco administrativo (CF, art. 37, § 6º), com direito de regresso contra o agente que agiu com dolo ou culpa. Lei nº 8.112/1990: estabilidade após 3 anos de efetivo exercício; penalidades advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e de função comissionada.",
      ],
      referencia: "CF, art. 37 · Lei nº 8.112/1990 · Lei nº 14.133/2021",
    },
    {
      id: "constitucional",
      nome: "Direito constitucional",
      resumo: [
        "Direitos e garantias fundamentais (art. 5º): igualdade, legalidade, inviolabilidade do domicílio (salvo flagrante delito, desastre, prestação de socorro ou, durante o dia, por determinação judicial), sigilo das comunicações e remédios constitucionais (habeas corpus, habeas data, mandado de segurança, mandado de injunção, ação popular).",
        "Nacionalidade: brasileiros natos e naturalizados; cargos privativos de brasileiro nato incluem Presidente e Vice, Presidentes da Câmara e do Senado, Ministros do STF, carreira diplomática, oficial das Forças Armadas e Ministro de Estado da Defesa. Direitos políticos: voto obrigatório dos 18 aos 70 anos e facultativo para analfabetos, maiores de 70 e jovens de 16 e 17 anos.",
        "Poder Executivo: república presidencialista, em que o Presidente acumula as chefias de Estado e de governo. Defesa do Estado: estado de defesa, estado de sítio e segurança pública (art. 144). Ordem social: tem como base o primado do trabalho e como objetivo o bem-estar e a justiça sociais.",
      ],
      referencia: "CF/1988, arts. 5º a 17, 76 a 91, 136 a 144 e 193 a 232",
    },
    {
      id: "penal",
      nome: "Direito penal e processual penal",
      resumo: [
        "Princípio da legalidade: não há crime sem lei anterior que o defina nem pena sem prévia cominação legal. Tempo do crime: teoria da atividade (art. 4º). Lugar do crime: teoria da ubiquidade (art. 6º). A lei penal mais benéfica retroage.",
        "Fato típico: conduta, resultado, nexo causal e tipicidade. Crime tentado: punido com a pena do consumado diminuída de um a dois terços. Excludentes de ilicitude: estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito, e o agente responde pelo excesso doloso ou culposo.",
        "Inquérito policial: procedimento administrativo, inquisitivo, escrito, sigiloso e dispensável; a autoridade policial não pode mandar arquivá-lo. Prisão em flagrante: qualquer do povo pode e as autoridades policiais e seus agentes devem prender quem esteja em flagrante delito (CPP, art. 301). O preso é apresentado em até 24 horas na audiência de custódia.",
      ],
      referencia: "Código Penal · Código de Processo Penal",
    },
    {
      id: "especial",
      nome: "Legislação especial",
      resumo: [
        "Estatuto do Desarmamento (Lei nº 10.826/2003): porte ilegal de arma de uso permitido (art. 14) tem pena de reclusão de 2 a 4 anos; posse irregular (art. 12), detenção de 1 a 3 anos; posse ou porte de arma de uso restrito (art. 16), reclusão de 3 a 6 anos.",
        "Lei de Drogas (Lei nº 11.343/2006): o usuário (art. 28) não está sujeito a pena privativa de liberdade; tráfico (art. 33) tem reclusão de 5 a 15 anos, com redução de um sexto a dois terços para o réu primário, de bons antecedentes, que não se dedique a atividades criminosas nem integre organização criminosa (§ 4º).",
        "Tortura (Lei nº 9.455/1997): crime inafiançável e insuscetível de graça ou anistia; a condenação acarreta a perda do cargo e a interdição para seu exercício pelo dobro da pena. Abuso de autoridade: a Lei nº 4.898/1965, citada no edital antigo, foi revogada pela Lei nº 13.869/2019. Lei nº 5.553/1968: é proibido reter documento de identificação pessoal.",
        "Também caem o ECA (Lei nº 8.069/1990), os crimes ambientais (Lei nº 9.605/1998) e o enfrentamento ao tráfico de pessoas (art. 149-A do Código Penal, incluído pela Lei nº 13.344/2016).",
      ],
      referencia: "Leis nº 10.826/2003, 11.343/2006, 9.455/1997, 13.869/2019, 5.553/1968, 8.069/1990 e 9.605/1998",
    },
    {
      id: "direitos-humanos",
      nome: "Direitos humanos e cidadania",
      resumo: [
        "Direitos humanos são universais, indivisíveis, interdependentes, inalienáveis, imprescritíveis e históricos. A classificação em gerações (dimensões) liga a 1ª às liberdades civis e políticas, a 2ª aos direitos sociais, econômicos e culturais e a 3ª à fraternidade (meio ambiente, paz, desenvolvimento).",
        "Na Constituição: tratados de direitos humanos aprovados em cada Casa do Congresso, em dois turnos, por três quintos dos votos equivalem a emendas constitucionais (art. 5º, § 3º); os demais, segundo o STF, têm status supralegal. A prevalência dos direitos humanos rege o Brasil nas relações internacionais (art. 4º, II).",
        "O Programa Nacional de Direitos Humanos (PNDH-3) foi aprovado pelo Decreto nº 7.037/2009. A Declaração Universal dos Direitos Humanos foi proclamada pela ONU em 1948.",
      ],
      referencia: "CF/1988 · Declaração Universal de 1948 · Decreto nº 7.037/2009",
    },
    {
      id: "etica",
      nome: "Ética no serviço público",
      resumo: [
        "Ética é a reflexão sobre os valores e princípios que orientam a conduta; moral é o conjunto de normas e costumes de um grupo. No serviço público, a ética se liga aos princípios da administração e à cidadania.",
        "Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto nº 1.171/1994): a dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores. Toda pessoa tem direito à verdade, e o servidor não pode omiti-la ou falseá-la, ainda que contrária aos interesses da própria pessoa interessada ou da Administração.",
        "Cada órgão deve criar uma Comissão de Ética, e a pena aplicável por ela é a de censura, cuja fundamentação constará do parecer assinado por todos os seus integrantes.",
      ],
      referencia: "Decreto nº 1.171/1994",
    },
    {
      id: "portugues",
      nome: "Língua Portuguesa",
      resumo: [
        "O Cebraspe cobra interpretação, reescrita e gramática aplicada ao texto, em itens Certo/Errado: a reescrita só é correta se mantiver a correção gramatical e o sentido original.",
        "Pontos frequentes: concordância (haver no sentido de existir é impessoal), regência e crase, emprego da vírgula (não se separa sujeito do verbo), colocação pronominal, valor semântico de conectores e uso dos pronomes relativos.",
        "Correspondência oficial segue o Manual de Redação da Presidência da República: clareza, concisão, impessoalidade, formalidade e padronização; o padrão ofício abrange os expedientes oficiais.",
      ],
      referencia: "Material de Língua Portuguesa · Manual de Redação da Presidência da República",
    },
    {
      id: "rlm",
      nome: "Raciocínio lógico-matemático",
      resumo: [
        "Lógica proposicional: a conjunção (p ∧ q) só é verdadeira se ambas forem verdadeiras; a disjunção (p ∨ q) só é falsa se ambas forem falsas; a condicional (p → q) só é falsa quando p é verdadeira e q é falsa; a bicondicional é verdadeira quando p e q têm o mesmo valor.",
        "Equivalências: p → q equivale a ~q → ~p e a ~p ∨ q. Negações (De Morgan): ~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q; ~(p → q) ≡ p ∧ ~q. A negação de \"todo A é B\" é \"algum A não é B\".",
        "Também caem contagem (princípio multiplicativo, arranjos, combinações), probabilidade, porcentagem, razão e proporção, sequências (PA e PG), conjuntos e funções.",
      ],
      referencia: "Material de Raciocínio Lógico",
    },
    {
      id: "informatica",
      nome: "Informática",
      resumo: [
        "Internet é a rede mundial pública; intranet é uma rede privada, de uso interno de uma organização, que usa as mesmas tecnologias e protocolos da internet (TCP/IP, HTTP); extranet é a parte da intranet acessível a parceiros externos.",
        "Segurança: vírus precisa de um hospedeiro e da execução do arquivo; worm se propaga sozinho pela rede; cavalo de troia se disfarça de programa legítimo; ransomware sequestra dados e cobra resgate; spyware coleta informações. Firewall filtra o tráfego de rede; antivírus detecta e remove códigos maliciosos.",
        "Computação em nuvem: serviços sob demanda pela internet, nos modelos IaaS, PaaS e SaaS e nas implantações pública, privada, híbrida e comunitária.",
      ],
      referencia: "Material de Informática",
    },
  ],
  arquivos: [
    "prf-policial/transito.js",
    "prf-policial/prf.js",
    "prf-policial/administrativo.js",
    "prf-policial/constitucional.js",
    "prf-policial/penal.js",
    "prf-policial/especial.js",
    "prf-policial/direitos-humanos.js",
    "prf-policial/etica.js",
    "prf-policial/portugues.js",
    "prf-policial/rlm.js",
    "prf-policial/informatica.js",
  ],
  fontes: [
    { texto: "Polícia Rodoviária Federal", url: "https://www.gov.br/prf" },
    { texto: "Cebraspe · concursos", url: "https://www.cebraspe.org.br" },
    { texto: "Código de Trânsito Brasileiro (Lei nº 9.503/1997)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm" },
    { texto: "Constituição Federal", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" },
  ],
  atualizadoEm: "Itens inéditos no estilo Cebraspe, elaborados a partir do conteúdo programático do último edital e do material de estudo. Confira a legislação vigente e o novo edital quando for publicado.",
});
