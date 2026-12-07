// Banco de questões · Agente de Combate às Endemias (ACE) · concursos municipais, multibancas
// Base: conteúdo cobrado nos editais de ACE (SUS, vigilância, endemias e zoonoses) e o material de estudo do aluno.
Banco.registrar({
  id: "ace-endemias",
  concurso: "Agente de Combate às Endemias (ACE)",
  edital: "Concursos municipais · conteúdo comum aos editais de ACE",
  banca: "Multibancas (IGEDUC, Idecan, FGV, Instituto Consulplan e outras)",
  ano: 2026,
  uf: "Municipal",
  cor: "#2f6b3a",
  titulo: "Agente de Combate às Endemias",
  descricao: "Questões de múltipla escolha sobre o conteúdo que cai nos concursos de Agente de Combate às Endemias: SUS, vigilância em saúde, arboviroses e Aedes, zoonoses, doenças endêmicas, saúde coletiva e Língua Portuguesa.",
  introducao: "Não existe um concurso único para ACE: cada prefeitura publica seu edital, com banca e conteúdo próprios. Os temas abaixo reúnem o que aparece na maioria deles (Lei nº 11.350/2006, SUS, vigilância, Aedes aegypti, zoonoses e endemias). Confira o conteúdo programático do edital do seu município. O cargo exige ensino médio completo e curso introdutório de formação inicial.",
  numeros: [
    { valor: "Ensino médio", rotulo: "Escolaridade exigida" },
    { valor: "2 salários mínimos", rotulo: "Piso nacional (EC nº 120/2022)" },
    { valor: "40 h", rotulo: "Carga horária semanal usual" },
    { valor: "Lei 11.350/2006", rotulo: "Lei da profissão (ACS e ACE)" },
  ],
  temas: [
    {
      id: "sus",
      nome: "SUS e legislação da saúde",
      resumo: [
        "A saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas (CF, art. 196). O SUS segue as diretrizes de descentralização com direção única em cada esfera de governo, atendimento integral com prioridade para as atividades preventivas e participação da comunidade (art. 198). A iniciativa privada participa de forma complementar, com preferência para entidades filantrópicas e sem fins lucrativos.",
        "Lei nº 8.080/1990: princípios de universalidade, integralidade, igualdade, participação da comunidade, descentralização, regionalização e hierarquização. Lei nº 8.142/1990: participação da comunidade pelas Conferências de Saúde (a cada 4 anos) e pelos Conselhos de Saúde (permanentes e deliberativos, com representação paritária dos usuários) e transferências do Fundo Nacional de Saúde.",
        "Decreto nº 7.508/2011: Regiões de Saúde, portas de entrada (atenção primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto), RENASES, RENAME, Comissões Intergestores (CIT, CIB e CIR) e o Contrato Organizativo da Ação Pública da Saúde (COAP).",
        "Lei nº 11.350/2006: o ACE exerce atividades de vigilância, prevenção e controle de doenças e promoção da saúde, sob supervisão do gestor municipal. Exige ensino médio completo e curso introdutório de formação inicial; o ingresso é por processo seletivo público. A reforma sanitária teve como marco a 8ª Conferência Nacional de Saúde (1986).",
      ],
      referencia: "CF, arts. 196 a 200 · Leis nº 8.080/1990, 8.142/1990 e 11.350/2006 · Decreto nº 7.508/2011",
    },
    {
      id: "vigilancia",
      nome: "Vigilância em saúde e epidemiologia",
      resumo: [
        "Vigilância epidemiológica é o conjunto de ações que proporcionam o conhecimento, a detecção ou a prevenção de qualquer mudança nos fatores determinantes e condicionantes da saúde, para recomendar e adotar medidas de prevenção e controle. Vigilância sanitária elimina, diminui ou previne riscos ligados ao meio ambiente, à produção e circulação de bens e à prestação de serviços. Vigilância ambiental cuida dos fatores do meio ambiente que interferem na saúde, como vetores, água e contaminantes.",
        "Conceitos: endemia é a ocorrência habitual de uma doença em uma região, dentro do esperado; epidemia é o aumento acima do esperado; pandemia é a epidemia de ampla distribuição geográfica; surto é a epidemia restrita a um local ou grupo. Incidência mede casos novos em um período; prevalência, todos os casos existentes.",
        "Sistemas de informação: SINAN (agravos de notificação), SIM (óbitos, pela Declaração de Óbito), SINASC (nascidos vivos, pela DNV), SIH (internações) e SIA (produção ambulatorial). A notificação compulsória é obrigatória para os profissionais de saúde e responsáveis por serviços, e algumas doenças são de notificação imediata, em até 24 horas.",
      ],
      referencia: "Lei nº 8.080/1990, art. 6º · Política Nacional de Vigilância em Saúde · Guia de Vigilância em Saúde (MS)",
    },
    {
      id: "arboviroses",
      nome: "Arboviroses e controle do Aedes aegypti",
      resumo: [
        "O Aedes aegypti transmite dengue, chikungunya, zika e, no ciclo urbano, a febre amarela. Tem desenvolvimento completo: ovo, larva (quatro estádios), pupa e adulto. Os ovos resistem à dessecação por muitos meses. Só a fêmea é hematófaga, com atividade principalmente diurna. A fase aquática dura cerca de 7 a 10 dias em condições favoráveis.",
        "Dengue: quatro sorotipos (DENV-1 a 4); classificação em dengue sem sinais de alarme, com sinais de alarme e grave. Sinais de alarme incluem dor abdominal intensa e contínua, vômitos persistentes, acúmulo de líquidos, hipotensão postural, sangramento de mucosas, letargia e aumento progressivo do hematócrito; a fase crítica costuma começar com a queda da febre. Não se usam salicilatos (AAS). Chikungunya se destaca pela artralgia intensa, que pode se tornar crônica; zika, pelo exantema pruriginoso e pela relação com microcefalia.",
        "Rotina do ACE: visita aos imóveis em ciclos bimestrais, eliminação mecânica de criadouros, tratamento focal com larvicida nos depósitos que não podem ser eliminados, vistoria quinzenal dos pontos estratégicos (borracharias, ferros-velhos, cemitérios) e educação em saúde. O LIRAa estima o Índice de Infestação Predial: abaixo de 1% é satisfatório, de 1% a 3,9% indica alerta e 4% ou mais indica risco de surto. A aplicação espacial em ultrabaixo volume (UBV, o fumacê) só atinge mosquitos adultos e é reservada ao bloqueio de transmissão.",
        "Febre amarela: no ciclo silvestre, é transmitida pelos mosquitos Haemagogus e Sabethes, com macacos como hospedeiros, que funcionam como sentinelas e não transmitem a doença ao homem. A prevenção é a vacina.",
      ],
      referencia: "Diretrizes Nacionais para Prevenção e Controle de Epidemias de Dengue · Guia de Vigilância em Saúde (MS)",
    },
    {
      id: "zoonoses",
      nome: "Zoonoses e controle de animais",
      resumo: [
        "Raiva: vírus do gênero Lyssavirus, letalidade de quase 100%, transmitida pela saliva de mamífero infectado (mordedura, arranhadura ou lambedura). Cães e gatos agressores são observados por 10 dias. O morcego hematófago Desmodus rotundus mantém o ciclo rural. Primeiro cuidado após a agressão: lavar o ferimento com água e sabão em abundância.",
        "Leishmaniose visceral (calazar): causada pela Leishmania infantum e transmitida pela picada do flebotomíneo Lutzomyia longipalpis (mosquito-palha); o cão é o principal reservatório urbano. O controle do vetor depende sobretudo do manejo ambiental, com a retirada de matéria orgânica. Leptospirose: transmitida pela urina de roedores, sobretudo em enchentes. Hantavirose: transmitida pela inalação de aerossóis de excretas de roedores silvestres. Esporotricose: micose transmitida principalmente pela arranhadura ou mordedura de gatos doentes.",
        "Roedores sinantrópicos comensais: ratazana (Rattus norvegicus), rato de telhado (Rattus rattus) e camundongo (Mus musculus). O manejo integrado envolve inspeção, identificação, antirratização (medidas preventivas e corretivas no ambiente), desratização e avaliação. A IN IBAMA nº 141/2006 trata do controle da fauna sinantrópica nociva. O escorpião-amarelo (Tityus serrulatus) é o de maior importância médica no Brasil.",
      ],
      referencia: "Manual de Controle de Roedores (MS) · Guia de Vigilância em Saúde · IN IBAMA nº 141/2006",
    },
    {
      id: "endemias",
      nome: "Doenças endêmicas e parasitárias",
      resumo: [
        "Doença de Chagas: causada pelo Trypanosoma cruzi e transmitida pelas fezes do triatomíneo (barbeiro), que defeca durante ou logo após a picada; há também transmissão oral (alimentos contaminados, como açaí e caldo de cana), transfusional e congênita. O sinal de Romaña é um edema bipalpebral unilateral da fase aguda; na fase crônica, aparecem cardiopatia e megavísceras.",
        "Esquistossomose: causada pelo Schistosoma mansoni. Os ovos eliminados nas fezes liberam o miracídio na água, que infecta caramujos do gênero Biomphalaria; deles saem as cercárias, que penetram ativamente a pele humana. A forma grave cursa com hepatoesplenomegalia e ascite (barriga d'água). O saneamento é a principal medida de controle.",
        "Malária: causada por protozoários do gênero Plasmodium (no Brasil, sobretudo P. vivax e P. falciparum) e transmitida pela picada da fêmea do mosquito Anopheles, principalmente ao entardecer e ao amanhecer. A maioria dos casos ocorre na Amazônia Legal. O diagnóstico é feito pela gota espessa ou por teste rápido, e o P. vivax pode causar recaídas.",
        "Outras doenças cobradas: filariose linfática (Wuchereria bancrofti, transmitida pelo Culex quinquefasciatus), febre maculosa (Rickettsia rickettsii, transmitida pelo carrapato-estrela, Amblyomma), hanseníase (Mycobacterium leprae, transmitida por vias aéreas superiores no convívio prolongado), tuberculose (Mycobacterium tuberculosis), geo-helmintíases (ascaridíase, ancilostomíase, tricuríase), teníase/cisticercose, tracoma (Chlamydia trachomatis), oncocercose (Onchocerca volvulus, transmitida pelo borrachudo) e peste (Yersinia pestis, transmitida pela pulga de roedores).",
      ],
      referencia: "Guia de Vigilância em Saúde (MS)",
    },
    {
      id: "saude-coletiva",
      nome: "Saúde coletiva, saneamento e vigilância sanitária",
      resumo: [
        "Promoção da saúde: a Carta de Ottawa (1986) a define como o processo de capacitação da comunidade para atuar na melhoria de sua qualidade de vida e saúde. A Atenção Primária tem como marco a Declaração de Alma-Ata (1978). Educação permanente em saúde é a aprendizagem no trabalho, a partir dos problemas reais do serviço.",
        "Vacinação: o Programa Nacional de Imunizações foi criado em 1973. As vacinas são conservadas entre +2 °C e +8 °C na rede de frio. Vacina gera imunidade ativa; soro, imunidade passiva e imediata. Vacinas de agentes vivos atenuados (como febre amarela e tríplice viral) têm restrições para gestantes e imunodeprimidos.",
        "Saneamento básico (Lei nº 11.445/2007, atualizada pela Lei nº 14.026/2020): abastecimento de água potável, esgotamento sanitário, limpeza urbana e manejo de resíduos sólidos, e drenagem e manejo das águas pluviais urbanas. Resíduos de serviços de saúde (RDC Anvisa nº 222/2018) se dividem nos grupos A (biológico), B (químico), C (radioativo), D (comum) e E (perfurocortante).",
        "Vigilância sanitária: a Lei nº 6.360/1976 exige registro prévio de medicamentos, cosméticos e saneantes, e a Lei nº 6.437/1977 define as infrações sanitárias e suas penalidades. Doenças crônicas não transmissíveis (cardiovasculares, câncer, respiratórias crônicas e diabetes) têm como fatores de risco modificáveis o tabagismo, o álcool, a inatividade física e a alimentação não saudável.",
      ],
      referencia: "Carta de Ottawa · PNI · Leis nº 11.445/2007, 6.360/1976 e 6.437/1977 · RDC Anvisa nº 222/2018",
    },
    {
      id: "portugues",
      nome: "Língua Portuguesa",
      resumo: [
        "Os editais de ACE cobram interpretação de texto, ortografia, acentuação, classes de palavras, concordância, regência, crase, pontuação e sinônimos e antônimos.",
        "Concordância: haver no sentido de existir é impessoal (houve casos); o verbo concorda com o sujeito mesmo posposto (chegaram os agentes). Crase: ocorre na fusão da preposição \"a\" com o artigo \"a\" e não ocorre antes de palavras masculinas, verbos e pronomes pessoais.",
        "Pontuação: não se separa o sujeito do verbo por vírgula; usa-se vírgula para isolar aposto, vocativo, adjuntos adverbiais deslocados e orações explicativas.",
      ],
      referencia: "Material de Língua Portuguesa",
    },
  ],
  arquivos: [
    "ace-endemias/sus.js",
    "ace-endemias/vigilancia.js",
    "ace-endemias/arboviroses.js",
    "ace-endemias/zoonoses.js",
    "ace-endemias/endemias.js",
    "ace-endemias/saude-coletiva.js",
    "ace-endemias/portugues.js",
  ],
  fontes: [
    { texto: "Lei nº 11.350/2006 (ACS e ACE)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11350.htm" },
    { texto: "Lei nº 8.080/1990 (Lei Orgânica da Saúde)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm" },
    { texto: "Ministério da Saúde · Guia de Vigilância em Saúde", url: "https://www.gov.br/saude" },
  ],
  atualizadoEm: "Questões inéditas no formato das bancas municipais, elaboradas a partir do conteúdo comum aos editais de ACE e do material de estudo. Confira sempre o edital do seu município.",
});
