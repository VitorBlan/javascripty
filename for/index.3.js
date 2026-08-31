// Exercício: dado o array de produtos abaixo, crie um novo array
// chamado "produtosCaros" contendo apenas os objetos cujo preço (price)
// seja maior que 100, usando push para adicioná-los.
// Use um for...of para percorrer o array de produtos.

const produtos = [
  { nome: "Mouse", price: 50 },
  { nome: "Teclado", price: 120 },
  { nome: "Monitor", price: 800 },
  { nome: "Cabo USB", price: 15 },
  { nome: "Cadeira Gamer", price: 950 },
];

const produtosCaros = [];

for (const produto in produtos) {
  if (produto.price > 100) {
    produtosCaros.push(produto);
  }
}

console.log(produtosCaros);
