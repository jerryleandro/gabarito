// Componente de resolução de questões: uma por vez, gabarito comentado,
// navegação, atalhos de teclado e tela de resultado por tema.
"use strict";

window.criarQuiz = function criarQuiz(raiz, itens, opcoes = {}) {
  const { el, preencher, LETRAS, plural } = Banco;
  const respostas = new Map();
  let atual = 0;
  let finalizado = false;

  const placar = el("p", { class: "quiz-placar", role: "status" });
  const barra = el("span");
  const progresso = el("div", { class: "progresso", "aria-hidden": "true" }, barra);
  const meta = el("div", { class: "quiz-meta" });
  const enunciado = el("legend", { tabindex: "-1" });
  const alternativas = el("div", { class: "alternativas" });
  const feedback = el("div", { class: "feedback", "aria-live": "polite", "aria-atomic": "true", tabindex: "-1" });
  const anterior = el("button", { type: "button", onclick: () => ir(atual - 1) }, "← Anterior");
  const proxima = el("button", { type: "button", onclick: () => ir(atual + 1) }, "Próxima →");
  const concluir = el("button", { type: "button", class: "primario", onclick: mostrarResultado }, "Ver resultado");
  const dica = el("small", { class: "dica" }, "Atalhos: A–", LETRAS[3], " responde · ← → navega");
  const textoBase = el("details", { class: "texto-base", open: true, hidden: true });
  let textoAtual = null;
  const cartao = el("div", { class: "card quiz-cartao" },
    meta, textoBase, el("fieldset", {}, enunciado, alternativas), feedback,
    el("div", { class: "acoes" }, anterior, proxima, concluir, dica));
  const resultado = el("div", { class: "resultado", hidden: true, tabindex: "-1" });
  const quiz = el("div", { class: "quiz" }, el("div", { class: "quiz-topo" }, placar, progresso), cartao, resultado);
  raiz.replaceChildren(quiz);

  if (!itens.length) {
    quiz.replaceChildren(el("div", { class: "card aviso" }, el("p", {}, "Nenhuma questão disponível para esta seleção.")));
    return { destruir() {} };
  }

  const acertos = () => itens.filter((it) => respostas.get(it.q.uid) === it.q.correta).length;

  function ir(i, foco = true) {
    atual = Math.max(0, Math.min(itens.length - 1, i));
    render();
    if (foco) enunciado.focus({ preventScroll: true });
  }

  // Ordem de exibição das alternativas (índices originais), sorteada uma vez
  // por questão neste simulado. O edital pode desligar com embaralharAlternativas: false.
  const ordens = new Map();
  function ordemDe({ q, edital }) {
    if (!ordens.has(q.uid)) {
      const base = q.alternativas.map((_, i) => i);
      ordens.set(q.uid, edital.embaralharAlternativas === false ? base : Banco.embaralhar(base));
    }
    return ordens.get(q.uid);
  }

  function responder(chave) {
    const { q } = itens[atual];
    if (respostas.has(q.uid)) return;
    respostas.set(q.uid, chave);
    render();
    feedback.focus({ preventScroll: true });
  }

  function render() {
    const { q, edital } = itens[atual];
    const marcada = respostas.get(q.uid);
    const tema = Banco.tema(edital, q.tema);
    placar.textContent = `Questão ${atual + 1} de ${itens.length} · ${respostas.size} respondidas · ${plural(acertos(), "acerto", "acertos")}`;
    barra.style.width = `${(respostas.size / itens.length) * 100}%`;
    preencher(meta, 
      opcoes.mostrarEdital ? el("span", { class: "etiqueta" }, edital.concurso) : null,
      el("span", { class: "etiqueta tema" }, tema ? tema.nome : q.tema));
    const texto = q.texto ? edital.textos[q.texto] : null;
    textoBase.hidden = !texto;
    if (texto && textoAtual !== texto) {
      preencher(textoBase, 
        el("summary", {}, `Texto-base · ${texto.titulo}`),
        (texto.paragrafos || []).map((p) => el("p", {}, p)),
        texto.fonte ? el("small", {}, texto.fonte) : null);
    }
    textoAtual = texto;
    enunciado.textContent = `${atual + 1}. ${q.pergunta}`;

    const ordem = ordemDe(itens[atual]);
    const letra = (chave) => LETRAS[ordem.indexOf(chave)];
    alternativas.replaceChildren(...ordem.map((chave, posicao) => {
      const b = el("button", { type: "button", class: "alternativa", onclick: () => responder(chave) },
        el("strong", {}, `${LETRAS[posicao]})`), el("span", {}, q.alternativas[chave]));
      if (marcada !== undefined) {
        b.disabled = true;
        if (chave === q.correta) { b.classList.add("certa"); b.append(el("span", { class: "marca", "aria-label": "correta" }, "✓")); }
        else if (chave === marcada) { b.classList.add("errada"); b.append(el("span", { class: "marca", "aria-label": "sua resposta" }, "✗")); }
      }
      return b;
    }));

    feedback.replaceChildren();
    feedback.className = "feedback";
    if (marcada !== undefined) {
      const acertou = marcada === q.correta;
      feedback.classList.add(acertou ? "ok" : "erro");
      feedback.append(
        el("strong", {}, `${acertou ? "Você acertou!" : `Você marcou ${letra(marcada)}.`} Resposta correta: ${letra(q.correta)}) ${q.alternativas[q.correta]}`),
        q.explicacao ? el("p", {}, q.explicacao) : null,
        q.fonte ? el("small", {}, `Fonte · ${q.fonte}`) : null);
    }

    anterior.disabled = atual === 0;
    proxima.disabled = atual === itens.length - 1;
    concluir.hidden = respostas.size === 0;
    dica.textContent = `Atalhos: A–${LETRAS[q.alternativas.length - 1]} responde · ← → navega`;
  }

  function mostrarResultado() {
    finalizado = true;
    const total = itens.length;
    const certas = acertos();
    const pct = Math.round((certas / total) * 100);
    const porTema = new Map();
    for (const { q, edital } of itens) {
      const chave = `${edital.id}|${q.tema}`;
      if (!porTema.has(chave)) porTema.set(chave, { nome: (Banco.tema(edital, q.tema) || {}).nome || q.tema, total: 0, certas: 0, respondidas: 0 });
      const t = porTema.get(chave);
      t.total++;
      if (respostas.has(q.uid)) t.respondidas++;
      if (respostas.get(q.uid) === q.correta) t.certas++;
    }
    const erradas = itens.filter((it) => respostas.has(it.q.uid) && respostas.get(it.q.uid) !== it.q.correta);
    const pendentes = itens.filter((it) => !respostas.has(it.q.uid));

    Banco.salvarResultado({
      data: new Date().toISOString(),
      editais: [...new Set(itens.map((it) => it.edital.id))],
      rotulo: opcoes.rotulo || "",
      total, certas, respondidas: respostas.size,
    });

    const mensagem = pct >= 80 ? "Excelente! Você está muito bem preparado." :
      pct >= 60 ? "Bom resultado. Revise os temas com menos acertos." :
      "Continue praticando: revise o resumão dos temas abaixo.";

    preencher(resultado, 
      el("div", { class: "card resultado-cartao" },
        el("div", { class: "anel", style: `--pct:${pct}` }, el("strong", {}, `${pct}%`), el("span", {}, "de acerto")),
        el("div", {},
          el("h3", {}, `${certas} de ${total} questões certas`),
          el("p", {}, mensagem),
          pendentes.length ? el("p", { class: "meta" }, `${plural(pendentes.length, "questão ficou", "questões ficaram")} sem resposta e contam como erro.`) : null)),
      el("h3", {}, "Desempenho por tema"),
      el("div", { class: "tabela-temas" }, [...porTema.values()].map((t) => {
        const p = Math.round((t.certas / t.total) * 100);
        return el("div", { class: "linha-tema" },
          el("span", {}, t.nome),
          el("div", { class: "barra-tema", "aria-hidden": "true" }, el("span", { style: `width:${p}%` })),
          el("strong", {}, `${t.certas}/${t.total}`));
      })),
      el("div", { class: "acoes" },
        el("button", { type: "button", onclick: revisar }, "Revisar questões"),
        erradas.length || pendentes.length ? el("button", { type: "button", onclick: () => refazer([...erradas, ...pendentes]) }, "Refazer erros e pendentes") : null,
        el("button", { type: "button", onclick: () => refazer(itens) }, "Refazer tudo"),
        opcoes.aoNovo ? el("button", { type: "button", class: "primario", onclick: opcoes.aoNovo }, "Novo simulado") : null));
    cartao.hidden = true;
    progresso.hidden = true;
    placar.textContent = `Resultado · ${certas} de ${total} certas`;
    resultado.hidden = false;
    resultado.focus({ preventScroll: true });
    resultado.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function revisar() {
    finalizado = false;
    resultado.hidden = true;
    cartao.hidden = false;
    progresso.hidden = false;
    ir(0);
  }

  function refazer(lista) {
    instancia.destruir();
    Object.assign(instancia, criarQuiz(raiz, Banco.embaralhar(lista), opcoes));
    raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function teclado(ev) {
    if (cartao.hidden || !raiz.isConnected || raiz.closest("[hidden]")) return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.target.closest && ev.target.closest("input, select, textarea")) return;
    const { q } = itens[atual];
    const i = LETRAS.slice(0, q.alternativas.length).indexOf(ev.key.toUpperCase());
    if (i >= 0) { ev.preventDefault(); responder(ordemDe(itens[atual])[i]); }
    else if (ev.key === "ArrowRight" && atual < itens.length - 1) { ev.preventDefault(); ir(atual + 1); }
    else if (ev.key === "ArrowLeft" && atual > 0) { ev.preventDefault(); ir(atual - 1); }
  }
  document.addEventListener("keydown", teclado);

  render();
  const instancia = { destruir() { document.removeEventListener("keydown", teclado); } };
  return instancia;
};
