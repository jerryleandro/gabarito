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

## Rodar localmente

Abra `index.html` no navegador ou rode o servidor de teste:

```powershell
node tools/servidor.mjs
```

e acesse http://localhost:5180.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `simulados-concursos`) e envie este projeto:

   ```powershell
   git remote add origin https://github.com/<seu-usuario>/simulados-concursos.git
   git push -u origin main
   ```

2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`, **Save**.
3. Em um ou dois minutos o site fica em `https://<seu-usuario>.github.io/simulados-concursos/`.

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
