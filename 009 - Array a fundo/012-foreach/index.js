const myArrayObj = [
  {
    nome: "Dener",
    sobrenome: "Gabriel",
  },
  {
    nome: "Nay",
    sobrenome: "Gabriel",
  },
  {
    nome: "jose",
    sobrenome: "Gabriel",
  },
];

myArrayObj.forEach((item, index) => {
  if (item.nome === "Nay") {
    return console.log("O mozão ta tem esperando ");
  }
  console.log(index, item.nome);
});
