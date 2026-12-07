// PRF · Tema: Raciocínio lógico-matemático · itens Certo/Errado no estilo Cebraspe
{
const C = ["Certo", "Errado"];
Banco.adicionarQuestoes("prf-policial", "rlm", [
  ["A proposição condicional P → Q só é falsa quando P é verdadeira e Q é falsa.", C, 0, "Em todos os demais casos a condicional é verdadeira.", "Lógica proposicional"],
  ["A conjunção P ∧ Q é verdadeira sempre que pelo menos uma das proposições P ou Q for verdadeira.", C, 1, "Isso descreve a disjunção. A conjunção só é verdadeira quando P e Q são ambas verdadeiras.", "Lógica proposicional"],
  ["A proposição \"Se chove, então a pista fica molhada\" é equivalente a \"Se a pista não fica molhada, então não chove\".", C, 0, "P → Q equivale à contrapositiva ~Q → ~P.", "Equivalências lógicas"],
  ["A proposição \"Se chove, então a pista fica molhada\" é equivalente a \"Se a pista fica molhada, então chove\".", C, 1, "Essa é a recíproca (Q → P), que não é equivalente à condicional original.", "Equivalências lógicas"],
  ["A proposição \"Se o condutor bebeu, então ele não pode dirigir\" é equivalente a \"O condutor não bebeu ou ele não pode dirigir\".", C, 0, "P → Q equivale a ~P ∨ Q.", "Equivalências lógicas"],
  ["A negação da proposição \"Se o motorista bebe, então ele não dirige\" é \"O motorista bebe e dirige\".", C, 0, "~(P → Q) ≡ P ∧ ~Q.", "Negação da condicional"],
  ["A negação da proposição \"O policial está fardado e a viatura está estacionada\" é \"O policial não está fardado e a viatura não está estacionada\".", C, 1, "Pela lei de De Morgan, ~(P ∧ Q) ≡ ~P ∨ ~Q: \"O policial não está fardado ou a viatura não está estacionada\".", "Leis de De Morgan"],
  ["A negação de \"Todo condutor é habilitado\" é \"Nenhum condutor é habilitado\".", C, 1, "A negação correta é \"Algum condutor não é habilitado\".", "Quantificadores"],
  ["A negação de \"Algum veículo está irregular\" é \"Nenhum veículo está irregular\".", C, 0, "Negar \"algum A é B\" é afirmar \"nenhum A é B\".", "Quantificadores"],
  ["A proposição P ∨ ~P é uma tautologia.", C, 0, "É verdadeira para qualquer valor de P.", "Tautologia"],
  ["A tabela-verdade de uma proposição composta por 4 proposições simples distintas tem 16 linhas.", C, 0, "2⁴ = 16.", "Tabela-verdade"],
  ["Se a proposição P → Q é verdadeira e Q é verdadeira, então, necessariamente, P é verdadeira.", C, 1, "Com P falsa e Q verdadeira, a condicional também é verdadeira. Concluir P a partir de Q é a falácia da afirmação do consequente.", "Argumentação lógica"],
  ["A bicondicional P ↔ Q é verdadeira quando P e Q têm o mesmo valor lógico.", C, 0, "Ambas verdadeiras ou ambas falsas.", "Lógica proposicional"],
  ["Com as letras da sigla PRF é possível formar 6 anagramas.", C, 0, "3! = 6.", "Análise combinatória"],
  ["Uma equipe de 3 policiais pode ser escolhida de 10 maneiras diferentes a partir de um grupo de 5 policiais.", C, 0, "C(5,3) = 10. A ordem não importa.", "Combinação"],
  ["Se em uma reunião com 10 pessoas cada uma cumprimenta todas as outras uma única vez, haverá 90 cumprimentos.", C, 1, "C(10,2) = 45. Contar 90 seria considerar a ordem.", "Combinação"],
  ["Ao lançar dois dados comuns, a probabilidade de a soma das faces ser 7 é de 1/6.", C, 0, "São 6 resultados favoráveis entre 36 possíveis.", "Probabilidade"],
  ["Se o preço de um produto aumenta 10% e, depois, diminui 10%, o preço final volta a ser igual ao inicial.", C, 1, "100 × 1,1 × 0,9 = 99: o preço final é 1% menor.", "Porcentagem"],
  ["20% de 30% de um valor correspondem a 6% desse valor.", C, 0, "0,2 × 0,3 = 0,06.", "Porcentagem"],
  ["O 10º termo da progressão aritmética 3, 7, 11, ... é 39.", C, 0, "a₁₀ = 3 + 9 × 4 = 39.", "Progressão aritmética"],
  ["O 5º termo da progressão geométrica 2, 6, 18, ... é 486.", C, 1, "a₅ = 2 × 3⁴ = 162. O valor 486 seria o 6º termo.", "Progressão geométrica"],
  ["Uma viatura que se desloca a velocidade constante de 90 km/h percorre 225 km em 2 horas e 30 minutos.", C, 0, "90 × 2,5 = 225 km.", "Razão e proporção"],
  ["Em uma pesquisa, 40 pessoas usam o aplicativo A, 30 usam o B e 10 usam os dois. Então, 70 pessoas usam pelo menos um dos aplicativos.", C, 1, "n(A ∪ B) = 40 + 30 − 10 = 60.", "Conjuntos"],
  ["A média aritmética dos números 6, 7, 8, 9 e 10 é igual à mediana desse conjunto.", C, 0, "Média = 40/5 = 8, e a mediana também é 8.", "Estatística"],
  ["Para a função f(x) = 2x + 3, tem-se f(5) = 13.", C, 0, "2 × 5 + 3 = 13.", "Funções"],
  ["Se P é falsa e Q é verdadeira, então a proposição P ∧ Q é verdadeira.", C, 1, "A conjunção com uma componente falsa é falsa.", "Lógica proposicional"],
]);
}
