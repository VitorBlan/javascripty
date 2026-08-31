const { forwardRef } = require("react");

const myArray = [1, 2, 3, 4, 5, 6];
const myArrayObj = [
  {
    nome: "dener",
    sobrenome: "trocati",
  },
  {
    nome: "nay",
    sobrenome: "trocati",
  },
  {
    nome: "jose",
    sobrenome: "trocati",
  },
];

// for (let i = 0; i < myArrayObj.length; i++) {
//   console.log(myArrayObj[i].nome);
// }

// for (let item of myArrayObj) {
//   console.log(item.nome, item.sobrenome);
// }

const Object = { nome: "dener", sobrenome: "trocati" };

for (let item in Object) {
  console.log(Object[item]);
}
