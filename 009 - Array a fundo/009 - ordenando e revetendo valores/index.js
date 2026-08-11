// const stringArray = [10, 20, 30, 40, 50, 1000, 1, 55, 14];

// console.log(stringArray.sort((a, b) => a - b));
// console.log(stringArray.sort((a, b) => b - a));
// console.log(stringArray.sort((a, b) => a - b).reverse());

/*
* se retorna um valor negativo, o valor de "A" será ordenado antes de "b".
* se retorar 0, a ordenação de "a" e "b" não mudará.
* se retorna um valor positivo, o valor em "bserá ordenado antes de "a"

*/

const objArray = [
  {
    nome: "dener troautte",
  },
  {
    nome: "ney troautte",
  },
  {
    nome: "vitor troautte",
  },
  {
    nome: "isabel troautte",
  },
  {
    nome: "marcio troautte",
  },
];

console.log(objArray.sort((a, b) => a.nome.localeCompare(b.nome)));
