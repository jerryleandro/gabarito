"use strict";
(async () => {
  const { el, plural } = Banco;
  await Banco.carregar();
  const conteudo = document.getElementById("conteudo");
  const e = Banco.porId(Banco.param("id"));
  if (!e) {
    conteudo.replaceChildren(el("div", { class: "card aviso secao" },
      el("h2", {}, "Edital não encontrado"),
      el("p", {}, "Volte para a página inicial e escolha um dos editais disponíveis."),
      el("a", { class: "botao", href: "index.html" }, "Ir para o início")));
    return;
  }

  document.title = `${e.concurso} · Gabarito`;
  document.documentElement.style.setProperty("--edital", e.cor || "#2d3a8c");
  const linkSimulado = `simulado.html?edital=${encodeURIComponent(e.id)}`;
  document.getElementById("link-simulado").href = linkSimulado;
  const contagem = (temaId) => e.questoes.filter((q) => q.tema === temaId).length;

  document.getElementById("cabecalho").replaceChildren(
    el("section", { class: "heroi heroi-edital" }, el("div", { class: "wrap" },
      el("div", { class: "sobrelinha" }, [e.concurso, e.edital].filter(Boolean).join(" · ")),
      el("h1", {}, e.titulo || e.concurso),
      e.descricao ? el("p", {}, e.descricao) : null,
      el("div", { class: "heroi-acoes" },
        el("a", { class: "botao primario", href: linkSimulado }, "Montar simulado deste edital"),
        el("span", { class: "meta", style: "color:inherit;opacity:.85;align-self:center" },
          `${plural(e.temas.length, "tema", "temas")} · ${plural(e.questoes.length, "questão", "questões")}${e.banca ? ` · Banca ${e.banca}` : ""}`)),
      e.numeros && e.numeros.length ? el("div", { class: "numeros", "aria-label": "Números de destaque" },
        e.numeros.map((n) => el("div", {}, el("strong", {}, n.valor), el("span", {}, n.rotulo)))) : null)));

  // Abas: Resumão, uma por tema e todas as questões.
  const abas = [
    { id: "resumao", nome: "Resumão" },
    ...e.temas.map((t) => ({ id: `tema-${t.id}`, nome: t.nome, tema: t })),
    { id: "questoes", nome: `Todas as questões (${e.questoes.length})` },
  ];
  const barra = el("div", { class: "abas", role: "tablist", "aria-label": "Áreas de estudo" });
  const paineis = el("div");
  const quizes = new Map();

  function cartaoTema(t, comBotao) {
    return el("article", { class: "card modulo", id: `mod-${t.id}` },
      el("div", { class: "modulo-topo" },
        el("h3", {}, t.nome),
        comBotao ? el("button", { type: "button", onclick: () => abrir(`tema-${t.id}`, true) }, `Praticar · ${plural(contagem(t.id), "questão", "questões")}`) : null),
      (t.resumo || []).map((p) => el("p", {}, p)),
      t.referencia ? el("small", {}, `Referência · ${t.referencia}`) : null,
      materialDoTema(t));
  }

  // Apostilas do CFAQ ligadas a este tema (data/materiais.js), quando o edital tiver material.
  function materialDoTema(t) {
    const m = window.MATERIAIS;
    if (!m || m.edital !== e.id) return null;
    const arquivos = m.disciplinas.filter((d) => d.tema === t.id).flatMap((d) => d.arquivos);
    if (!arquivos.length) return null;
    return el("div", { class: "material-tema" },
      el("strong", {}, "Material de estudo"),
      el("ul", {}, arquivos.map((a) => el("li", {}, el("a", { href: a.arquivo, target: "_blank", rel: "noopener" }, a.titulo)))));
  }

  function conteudoAba(aba) {
    if (aba.id === "resumao") {
      return [
        el("h2", {}, "Resumão por temas"),
        e.introducao ? el("p", {}, e.introducao) : null,
        el("ul", { class: "indice" }, e.temas.map((t) => el("li", {}, el("a", { href: `#mod-${t.id}`, onclick: (ev) => {
          ev.preventDefault();
          document.getElementById(`mod-${t.id}`).scrollIntoView({ behavior: "smooth" });
        } }, t.nome)))),
        e.temas.map((t) => cartaoTema(t, true)),
      ];
    }
    const alvo = el("div");
    const lista = aba.tema ? e.questoes.filter((q) => q.tema === aba.tema.id) : e.questoes;
    quizes.set(aba.id, () => criarQuiz(alvo, lista.map((q) => ({ q, edital: e })), {
      rotulo: aba.tema ? aba.tema.nome : "Todas as questões",
    }));
    return [
      aba.tema ? cartaoTema(aba.tema, false) : el("div", {},
        el("h2", {}, "Todas as questões"),
        el("p", {}, "Resolva o banco completo deste edital na ordem dos temas. Para sortear e escolher temas, use o ",
          el("a", { href: linkSimulado }, "montador de simulado"), ".")),
      aba.tema ? el("h3", { class: "secao" }, `Questões de ${aba.tema.nome}`) : null,
      alvo,
    ];
  }

  const iniciados = new Set();
  abas.forEach((aba) => {
    aba.botao = el("button", { type: "button", role: "tab", id: `aba-${aba.id}`, "aria-controls": `painel-${aba.id}`,
      "aria-selected": "false", tabindex: "-1", onclick: () => abrir(aba.id, false) }, aba.nome);
    aba.painel = el("section", { class: "painel", role: "tabpanel", id: `painel-${aba.id}`, "aria-labelledby": `aba-${aba.id}`, hidden: true },
      conteudoAba(aba));
    barra.append(aba.botao);
    paineis.append(aba.painel);
  });

  barra.addEventListener("keydown", (ev) => {
    const i = abas.findIndex((a) => a.botao === document.activeElement);
    if (i < 0 || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(ev.key)) return;
    ev.preventDefault();
    const n = ev.key === "Home" ? 0 : ev.key === "End" ? abas.length - 1 : (i + (ev.key === "ArrowRight" ? 1 : -1) + abas.length) % abas.length;
    abrir(abas[n].id, false);
    abas[n].botao.focus();
  });

  function abrir(id, rolar) {
    const aba = abas.find((a) => a.id === id) || abas[0];
    for (const a of abas) {
      const ativa = a === aba;
      a.botao.setAttribute("aria-selected", String(ativa));
      a.botao.tabIndex = ativa ? 0 : -1;
      a.painel.hidden = !ativa;
    }
    if (quizes.has(aba.id) && !iniciados.has(aba.id)) { iniciados.add(aba.id); quizes.get(aba.id)(); }
    if (location.hash.slice(1) !== aba.id) history.replaceState(null, "", `#${aba.id}`);
    aba.botao.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (rolar) barra.scrollIntoView({ behavior: "smooth" });
  }

  Banco.preencher(conteudo, barra, paineis,
    e.fontes && e.fontes.length ? el("section", { class: "secao fontes" },
      el("h3", {}, "Fontes"),
      el("ul", {}, e.fontes.map((f) => el("li", {}, f.url ? el("a", { href: f.url, target: "_blank", rel: "noopener" }, f.texto) : f.texto))),
      e.atualizadoEm ? el("small", {}, e.atualizadoEm) : null) : null);
  abrir(location.hash.slice(1), false);
  window.addEventListener("hashchange", () => abrir(location.hash.slice(1), false));
})();
