// MODELO DE EDITAL — copie este arquivo, renomeie para <id>.js e registre o id
// em data/catalogo.js. Este arquivo de modelo não é carregado pelo site.
Banco.registrar({
  // Identificador único: só letras minúsculas, números e hífens. Igual ao nome do arquivo.
  id: "orgao-uf-ano",
  concurso: "Nome do órgão ou concurso",
  edital: "Edital nº 000/2027",
  banca: "Nome da banca",
  ano: 2027,
  uf: "UF",
  // Cor de destaque do edital (cabeçalho e cartão na home).
  cor: "#2d3a8c",
  titulo: "Título da página do edital",
  descricao: "Uma ou duas frases que aparecem no cartão da home e no topo da página.",
  // As alternativas aparecem embaralhadas a cada simulado. Use false para manter a ordem escrita.
  embaralharAlternativas: true,
  // Texto opcional exibido acima do resumão.
  introducao: "",
  // Opcional: números de destaque exibidos no topo da página.
  numeros: [
    { valor: "120", rotulo: "Vagas" },
  ],
  // Cada tema vira uma aba na página do edital e um filtro no simulado.
  temas: [
    {
      id: "tema-1",
      nome: "Nome do tema",
      resumo: [
        "Primeiro parágrafo do resumo.",
        "Segundo parágrafo do resumo.",
      ],
      referencia: "Onde estudar este tema (opcional)",
    },
  ],
  questoes: [
    {
      tema: "tema-1", // id de um dos temas acima
      pergunta: "Enunciado da questão?",
      alternativas: ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D"],
      correta: 0, // índice da correta: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E
      explicacao: "Por que essa é a resposta certa.",
      fonte: "Lei nº 0.000/0000, art. 1º (opcional)",
    },
  ],
  fontes: [
    { texto: "Edital completo", url: "https://exemplo.gov.br/edital.pdf" },
  ],
  atualizadoEm: "",
});
