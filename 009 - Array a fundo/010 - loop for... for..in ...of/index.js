const myArray = [1, 2, 3, 4, 5, 6];
const myArrayObj = [
  {
    nome: "vitor",
    sobrenome: "Gabriel",
  },
  {
    nome: "Mari",
    sobrenome: "Gabriel",
  },
  {
    nome: "jose",
    sobrenome: "Gabriel",
  },
];

// for ([inicializaçao];[condicão];[expressão])

// for (let i = 0; i < myArrayObj.length; i++) {
//   (console.log(myArrayObj[i].nome), myArrayObj[i].sobrenome);
// }

// for of for

// for (let item of myArrayObj) {
//   console.log(item.nome, item.sobrenome);
// }

const obj = {
  nome: "vitor",
  sobrenome: "gabriel",
};

for (let item in obj) {
  console.log(item);
}
