// Página de material: lista as disciplinas do CFAQ com os PDFs e o tema do edital relacionado.
"use strict";

(async function () {
  const { el, preencher, plural } = Banco;
  const lista = document.getElementById("disciplinas");
  const filtro = document.getElementById("filtro");
  const m = window.MATERIAIS;
  if (!m) {
    preencher(lista, el("div", { class: "card aviso" }, el("p", {}, "Não foi possível carregar a lista de materiais.")));
    return;
  }
  await Banco.carregar().catch(() => null);
  const edital = Banco.porId(m.edital);
  const tamanho = (kb) => (kb >= 1024 ? `${(kb / 1024).toFixed(1).replace(".", ",")} MB` : `${kb} KB`);

  function cartao(d) {
    const tema = edital && d.tema ? Banco.tema(edital, d.tema) : null;
    return el("article", { class: "card disciplina", id: `disciplina-${d.numero}` },
      el("div", { class: "modulo-topo" },
        el("h2", {}, el("span", { class: "numero-romano" }, d.numero), d.nome),
        tema ? el("a", { class: "botao", href: `edital.html?id=${encodeURIComponent(edital.id)}#tema-${tema.id}` },
          `Questões · ${tema.nome}`) : el("span", { class: "meta" }, "Fora do conteúdo do edital")),
      el("ul", { class: "arquivos" }, d.arquivos.map((a) => el("li", {},
        el("a", { href: a.arquivo, target: "_blank", rel: "noopener" }, a.titulo),
        el("span", { class: "meta" }, ` · PDF ${tamanho(a.kb)}`)))));
  }

  function render() {
    const termo = filtro.value.trim().toLowerCase();
    const visiveis = m.disciplinas.filter((d) => !termo
      || d.nome.toLowerCase().includes(termo)
      || d.arquivos.some((a) => a.titulo.toLowerCase().includes(termo)));
    preencher(lista, visiveis.length ? visiveis.map(cartao) : el("p", { class: "vazio" }, "Nenhuma disciplina encontrada."));
  }

  const totalArquivos = m.disciplinas.reduce((s, d) => s + d.arquivos.length, 0);
  document.getElementById("subtitulo").textContent =
    `${m.curso}: ${plural(m.disciplinas.length, "disciplina", "disciplinas")} e ${plural(totalArquivos, "arquivo", "arquivos")} em PDF. As disciplinas ligadas ao edital da Transpetro levam direto às questões do tema.`;
  filtro.addEventListener("input", render);
  render();
})();
