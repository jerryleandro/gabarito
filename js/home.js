"use strict";
(async () => {
  const { el, plural } = Banco;
  const editais = await Banco.carregar();
  const grade = document.getElementById("grade");
  if (!editais.length) return Banco.erroCarregamento(grade);

  const totalQuestoes = editais.reduce((s, e) => s + e.questoes.length, 0);
  const totalTemas = editais.reduce((s, e) => s + e.temas.length, 0);
  const bancas = new Set(editais.map((e) => e.banca).filter(Boolean));
  document.getElementById("numeros").replaceChildren(...[
    [editais.length, editais.length === 1 ? "edital" : "editais"],
    [totalTemas, "temas"],
    [totalQuestoes, "questões comentadas"],
    [bancas.size, bancas.size === 1 ? "banca" : "bancas"],
  ].map(([n, r]) => el("div", {}, el("strong", {}, n.toLocaleString("pt-BR")), el("span", {}, r))));

  const cartao = (e) => el("article", { class: "card edital-cartao", style: `--edital:${e.cor || "#2d3a8c"}` },
    el("div", { class: "edital-faixa" },
      el("small", {}, [e.banca, e.uf, e.ano].filter(Boolean).join(" · ")),
      el("h3", {}, e.concurso)),
    el("div", { class: "edital-corpo" },
      el("strong", {}, e.edital),
      e.descricao ? el("p", {}, e.descricao) : null,
      el("div", { class: "chips" },
        el("span", {}, plural(e.temas.length, "tema", "temas")),
        el("span", {}, plural(e.questoes.length, "questão", "questões"))),
      el("div", { class: "edital-acoes" },
        el("a", { class: "botao", href: `edital.html?id=${encodeURIComponent(e.id)}` }, "Estudar"),
        el("a", { class: "botao primario", href: `simulado.html?edital=${encodeURIComponent(e.id)}` }, "Simular"))));

  const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const indice = editais.map((e) => ({ e, texto: normalizar([e.concurso, e.edital, e.banca, e.uf, e.ano, e.descricao, ...e.temas.map((t) => t.nome)].join(" ")) }));
  const busca = document.getElementById("busca");
  function filtrar() {
    const termos = normalizar(busca.value).split(/\s+/).filter(Boolean);
    const lista = indice.filter(({ texto }) => termos.every((t) => texto.includes(t))).map(({ e }) => cartao(e));
    grade.replaceChildren(...(lista.length ? lista : [el("p", { class: "vazio" }, "Nenhum edital encontrado para essa busca.")]));
  }
  busca.addEventListener("input", filtrar);
  filtrar();

  const bloco = document.getElementById("bloco-historico");
  function mostrarHistorico() {
    const h = Banco.historico().slice(0, 6);
    bloco.hidden = !h.length;
    document.getElementById("historico").replaceChildren(...h.map((r) => {
      const nomes = r.editais.map((id) => (Banco.porId(id) || { concurso: id }).concurso).join(", ");
      const liq = r.liquida !== undefined;
      const pct = Math.max(0, Math.round(((liq ? r.liquida : r.certas) / r.total) * 100));
      return el("li", { class: "card" },
        el("span", {}, el("strong", {}, nomes), r.rotulo ? ` · ${r.rotulo}` : "", el("br"),
          el("small", {}, new Date(r.data).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }))),
        el("span", { class: "nota" }, liq ? `nota líquida ${r.liquida}/${r.total} · ${pct}%` : `${r.certas}/${r.total} · ${pct}%`));
    }));
  }
  document.getElementById("limpar").addEventListener("click", () => { Banco.limparHistorico(); mostrarHistorico(); });
  mostrarHistorico();
})();
