"use strict";
(async () => {
  const { el, plural } = Banco;
  const editais = await Banco.carregar();
  const $ = (id) => document.getElementById(id);
  if (!editais.length) return Banco.erroCarregamento($("editais"));

  const estado = {
    edital: Banco.porId(Banco.param("edital")) || editais[0],
    especificos: false,
    temas: new Set(),
  };
  const temasUrl = (Banco.param("temas") || "").split(",").filter(Boolean);
  if (temasUrl.length) { estado.especificos = true; temasUrl.forEach((t) => estado.temas.add(t)); }
  let quiz = null;
  let quantidadeEscolhida = false;

  function desenharEditais() {
    $("editais").replaceChildren(...editais.map((e) => el("label", { class: "opcao" },
      el("input", { type: "radio", name: "edital", value: e.id, checked: e === estado.edital, onchange: () => {
        estado.edital = e;
        estado.temas.clear();
        desenharTemas();
        atualizar();
      } }),
      el("span", {}, el("strong", {}, e.concurso),
        el("small", {}, [e.edital, e.banca].filter(Boolean).join(" · ")),
        el("small", {}, `${plural(e.temas.length, "tema", "temas")} · ${plural(e.questoes.length, "questão", "questões")}`)))));
  }

  function desenharTemas() {
    const e = estado.edital;
    // Mantém só temas que existem no edital atual.
    for (const t of [...estado.temas]) if (!Banco.tema(e, t)) estado.temas.delete(t);
    $("modo-todos").setAttribute("aria-pressed", String(!estado.especificos));
    $("modo-especificos").setAttribute("aria-pressed", String(estado.especificos));
    $("temas").hidden = !estado.especificos;
    $("temas").replaceChildren(...e.temas.map((t) => el("label", { class: "opcao" },
      el("input", { type: "checkbox", value: t.id, checked: estado.temas.has(t.id), onchange: (ev) => {
        if (ev.target.checked) estado.temas.add(t.id); else estado.temas.delete(t.id);
        atualizar();
      } }),
      el("span", {}, el("strong", {}, t.nome),
        el("small", {}, plural(e.questoes.filter((q) => q.tema === t.id).length, "questão", "questões"))))));
  }

  const selecionadas = () => estado.edital.questoes.filter((q) => !estado.especificos || estado.temas.has(q.tema));

  function atualizar() {
    const disponiveis = selecionadas().length;
    const sel = $("quantidade");
    const anterior = quantidadeEscolhida ? sel.value : "10";
    const opcoes = [5, 10, 15, 20, 30, 50].filter((n) => n < disponiveis);
    sel.replaceChildren(
      ...opcoes.map((n) => el("option", { value: n }, `${n} questões`)),
      el("option", { value: "todas" }, disponiveis ? `Todas (${disponiveis})` : "Nenhuma"));
    sel.value = [...sel.options].some((o) => o.value === anterior) ? anterior : (opcoes.includes(10) ? "10" : "todas");
    const temasUsados = estado.especificos ? estado.temas.size : estado.edital.temas.length;
    const semTema = estado.especificos && !estado.temas.size;
    $("aviso-temas").hidden = !semTema;
    $("iniciar").disabled = !disponiveis;
    const qtd = sel.value === "todas" ? disponiveis : Number(sel.value);
    $("resumo").replaceChildren(
      el("strong", {}, plural(qtd, "questão", "questões")), ` de ${plural(disponiveis, "disponível", "disponíveis")} · `,
      plural(temasUsados, "tema", "temas"), ` · ${estado.edital.concurso}`);
    const params = new URLSearchParams({ edital: estado.edital.id });
    if (estado.especificos && estado.temas.size) params.set("temas", [...estado.temas].join(","));
    history.replaceState(null, "", `?${params}`);
  }

  $("modo-todos").addEventListener("click", () => { estado.especificos = false; desenharTemas(); atualizar(); });
  $("modo-especificos").addEventListener("click", () => { estado.especificos = true; desenharTemas(); atualizar(); });
  $("quantidade").addEventListener("change", () => { quantidadeEscolhida = true; atualizar(); });

  $("iniciar").addEventListener("click", () => {
    const e = estado.edital;
    const lista = selecionadas();
    const qtd = $("quantidade").value === "todas" ? lista.length : Number($("quantidade").value);
    const ordem = e.temas.map((t) => t.id);
    const escolhidas = $("aleatorio").checked
      ? Banco.sortearEquilibrado(lista, qtd)
      : [...lista].sort((a, b) => ordem.indexOf(a.tema) - ordem.indexOf(b.tema)).slice(0, qtd);
    if (!escolhidas.length) return;
    const rotulo = estado.especificos
      ? [...estado.temas].map((t) => Banco.tema(e, t).nome).join(", ")
      : "Todos os temas";
    $("sub-quiz").textContent = `${e.concurso} · ${e.edital}`;
    $("titulo-quiz").textContent = `Simulado · ${plural(escolhidas.length, "questão", "questões")}`;
    document.documentElement.style.setProperty("--edital", e.cor || "#2d3a8c");
    $("montador").hidden = true;
    $("area-quiz").hidden = false;
    if (quiz) quiz.destruir();
    quiz = criarQuiz($("quiz"), escolhidas.map((q) => ({ q, edital: e })), { rotulo, aoNovo: voltar });
    window.scrollTo({ top: 0 });
    $("titulo-quiz").focus({ preventScroll: true });
  });

  function voltar() {
    if (quiz) { quiz.destruir(); quiz = null; }
    $("area-quiz").hidden = true;
    $("montador").hidden = false;
    window.scrollTo({ top: 0 });
  }
  $("alterar").addEventListener("click", voltar);

  desenharEditais();
  desenharTemas();
  atualizar();
})();
