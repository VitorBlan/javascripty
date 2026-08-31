// DESAFIO: for...in
//
// Você tem o objeto "produto" abaixo, representando um item de um estoque.
//
// 1) Use for...in para percorrer as propriedades do objeto e imprimir
//    no console cada chave e seu valor, no formato:
//    "nome: Teclado Mecânico"
//
// 2) Alguns valores são números (preco, quantidade). Some o "preco" e a
//    "quantidade" a uma variável de controle e, ao final do loop, imprima:
//    - "Soma dos valores numéricos: X"
//
// 3) Bônus: dentro do for...in, ignore a propriedade "id" (ela não deve
//    ser exibida nem somada). Dica: use "continue" ou um "if".
//
// Escreva sua solução abaixo:

const produto = {
  id: 1,
  nome: "Teclado Mecânico",
  preco: 250,
  quantidade: 10,
  categoria: "Periféricos",
};

let soma = 0;

for (let chave in produto) {
  if (chave === "id") continue;

  console.log(`${chave}: ${produto[chave]}`);

  if (chave === "preco" || chave === "quantidade") {
    soma += produto[chave];
  }
}

console.log(`Soma dos valores numéricos: ${soma}`);
