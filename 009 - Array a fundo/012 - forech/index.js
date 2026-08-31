const myArrayObj = [
  {
    nome: "dener",
    sobrenome: "Troquatte",
  },
  {
    nome: "Nay",
    sobrenome: "Troquatte",
  },
  {
    nome: "josé",
    sobrenome: "Troquatte",
  },
];

myArrayObj.forEach((item, index) => {
  if (item.nome === "Nay") {
    return console.log("o mozão ta te espeando");
  }

  console.log(index, item.nome);
});
