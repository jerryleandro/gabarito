// Carregador do banco de questões e utilitários compartilhados.
// Usa <script> clássico (sem fetch nem módulos) para funcionar tanto no
// GitHub Pages quanto abrindo o arquivo direto do computador.
"use strict";

window.Banco = (() => {
  const editais = [];
  const base = document.currentScript.src.replace(/js\/banco\.js(\?.*)?$/, "");
  const LETRAS = "ABCDE";
  const CHAVE_HISTORICO = "simulados:historico";

  function validar(e) {
    const problemas = [];
    if (!e || typeof e.id !== "string") return ["edital sem id"];
    const temas = new Set((e.temas || []).map((t) => t.id));
    if (!temas.size) problemas.push("nenhum tema");
    e.questoes = (e.questoes || []).filter((q, i) => {
      const ok = temas.has(q.tema) && typeof q.pergunta === "string" &&
        Array.isArray(q.alternativas) && q.alternativas.length >= 2 && q.alternativas.length <= 5 &&
        Number.isInteger(q.correta) && q.correta >= 0 && q.correta < q.alternativas.length;
      if (!ok) problemas.push(`questão ${i + 1} inválida e ignorada`);
      return ok;
    });
    e.questoes.forEach((q, i) => { q.uid = `${e.id}#${i}`; });
    return problemas;
  }

  function registrar(e) {
    const problemas = validar(e);
    if (problemas.length) console.warn(`[Banco] ${e && e.id}:`, problemas.join("; "));
    if (e && e.id && !editais.some((x) => x.id === e.id)) editais.push(e);
  }

  function carregarScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Não foi possível carregar ${src}`));
      document.head.append(s);
    });
  }

  let promessa;
  function carregar() {
    promessa ??= (async () => {
      await carregarScript(`${base}data/catalogo.js`);
      const ids = window.CATALOGO || [];
      await Promise.all(ids.map((id) =>
        carregarScript(`${base}data/editais/${encodeURIComponent(id)}.js`).catch((err) => console.error(err))));
      editais.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
      return editais;
    })();
    return promessa;
  }

  const porId = (id) => editais.find((e) => e.id === id);
  const tema = (edital, id) => edital.temas.find((t) => t.id === id);

  function embaralhar(lista) {
    const a = [...lista];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Sorteia n questões distribuindo o mais igualmente possível entre os temas.
  function sortearEquilibrado(questoes, n) {
    const grupos = new Map();
    for (const q of embaralhar(questoes)) {
      if (!grupos.has(q.tema)) grupos.set(q.tema, []);
      grupos.get(q.tema).push(q);
    }
    const filas = embaralhar([...grupos.values()]);
    const escolhidas = [];
    while (escolhidas.length < n && filas.some((f) => f.length)) {
      for (const f of filas) if (f.length && escolhidas.length < n) escolhidas.push(f.shift());
    }
    return embaralhar(escolhidas);
  }

  // Cria elementos sem innerHTML: el("p", {class: "x"}, "texto", outroEl)
  function el(tag, attrs = {}, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === false || v == null) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "hidden" || k === "disabled") n[k] = Boolean(v);
      else n.setAttribute(k, v === true ? "" : String(v));
    }
    n.append(...filhos.flat().filter((f) => f != null && f !== false));
    return n;
  }

  const plural = (n, um, varios) => `${n.toLocaleString("pt-BR")} ${n === 1 ? um : varios}`;
  const param = (nome) => new URLSearchParams(location.search).get(nome);

  function historico() {
    try { return JSON.parse(localStorage.getItem(CHAVE_HISTORICO)) || []; } catch { return []; }
  }
  function salvarResultado(r) {
    try {
      const h = [r, ...historico()].slice(0, 20);
      localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(h));
    } catch { /* armazenamento indisponível: segue sem histórico */ }
  }
  function limparHistorico() {
    try { localStorage.removeItem(CHAVE_HISTORICO); } catch { /* idem */ }
  }

  function erroCarregamento(raiz) {
    raiz.replaceChildren(el("div", { class: "card aviso" },
      el("h2", {}, "Nenhum edital encontrado"),
      el("p", {}, "Verifique se data/catalogo.js lista os editais e se os arquivos existem em data/editais/.")));
  }

  return { registrar, carregar, porId, tema, embaralhar, sortearEquilibrado, el, plural, param,
    historico, salvarResultado, limparHistorico, erroCarregamento, LETRAS };
})();
