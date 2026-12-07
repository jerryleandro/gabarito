# Gabarito · simulados para concursos

Site estático de estudo e simulados de questões, organizado por **edital** e por **tema**.
Funciona no GitHub Pages sem build e também abrindo o `index.html` direto no computador.

## Páginas

| Página | O que faz |
| --- | --- |
| `index.html` | Home: todos os editais em cartões, busca, números do banco e histórico dos últimos simulados (salvo no navegador). |
| `edital.html?id=<id>` | Página do edital: aba **Resumão**, uma aba por **tema** (resumo + questões do tema) e aba **Todas as questões**. |
| `simulado.html` | Montador: escolhe o edital, todos os temas ou temas específicos, a quantidade e a ordem. Mostra resultado por tema e permite refazer os erros. |

Links diretos também funcionam, por exemplo `simulado.html?edital=tangara-rn-2026&temas=origem-emancipacao,geografia-fisica`.

## Como adicionar um edital

1. Copie `data/editais/_modelo.js` para `data/editais/<id>.js` (ex.: `prefeitura-natal-2027.js`).
2. Preencha os dados: `temas` (cada tema vira uma aba e um filtro) e `questoes` (cada questão aponta para o `id` de um tema; `correta` é o índice da alternativa: 0 = A, 1 = B…).
3. Acrescente o `<id>` em `data/catalogo.js`.

Pronto: o edital aparece na home, ganha sua página e entra no montador de simulados.
Questões com erro de formato são ignoradas e avisadas no console do navegador (F12).

### Bancos grandes: um arquivo por tema

Para editais com muitas questões (como o da Transpetro, com 100+ por tema), liste os arquivos extras em `arquivos` e escreva cada um no formato compacto:

```js
// data/editais/meu-edital.js
Banco.registrar({ id: "meu-edital", temas: [...], arquivos: ["meu-edital/tema-a.js"] });

// data/editais/meu-edital/tema-a.js
Banco.adicionarQuestoes("meu-edital", "tema-a", [
  // [pergunta, [alternativas A–E], índice da correta, explicação, fonte opcional]
  ["Enunciado…", ["A", "B", "C", "D", "E"], 2, "Por que a C está certa.", "Edital, item 5"],
]);
```

Itens Certo/Errado (estilo Cebraspe, como no edital da PRF) usam duas alternativas, `["Certo", "Errado"]`, e o edital declara `embaralharAlternativas: false` para manter essa ordem. Com `modelo: "certo-errado"` no edital, o simulado segue o padrão Cebraspe: botões Certo, Errado e Em branco (atalhos C, E e B), comando antes de cada item (campo `comando` do tema ou da questão; o padrão é "Julgue o item a seguir.") e nota líquida, em que cada item errado anula um certo. Como os arquivos são scripts clássicos, constantes auxiliares ficam dentro de um bloco `{ ... }` para não colidir entre arquivos.

Textos-base (interpretação de texto) entram com `Banco.adicionarTextos(id, { "t1": { titulo, paragrafos: [...], fonte } })`, e as questões que dependem dele recebem um quarto argumento: `Banco.adicionarQuestoes(id, tema, lista, { texto: "t1" })`.
As alternativas são embaralhadas a cada simulado (desligue com `embaralharAlternativas: false` no edital).

## Rodar localmente

Abra `index.html` no navegador ou rode o servidor de teste:

```powershell
node tools/servidor.mjs
```

e acesse http://localhost:5180.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (este: `jerryleandro/gabarito`) e envie este projeto:

   ```powershell
   git remote add origin https://github.com/jerryleandro/gabarito.git
   git push -u origin main
   ```

2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`, **Save**.
3. Em um ou dois minutos o site fica em `https://jerryleandro.github.io/gabarito/`.

Cada `git push` depois disso atualiza o site.

## Estrutura

```
index.html, edital.html, simulado.html
css/style.css
js/banco.js      carregador dos editais e utilitários
js/quiz.js       componente de questões (gabarito, atalhos A–E e ← →, resultado)
js/home.js, js/edital.js, js/simulado.js
data/catalogo.js lista de editais publicados
data/editais/    um arquivo por edital (+ _modelo.js)
tools/servidor.mjs servidor local de teste
```
