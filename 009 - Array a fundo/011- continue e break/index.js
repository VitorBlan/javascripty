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

  {
    nome: "jose 0",
    sobrenome: "Gabriel",
  },

  {
    nome: "jose 1",
    sobrenome: "Gabriel",
  },

  {
    nome: "jose 2",
    sobrenome: "Gabriel",
  },
];

for (let item of myArrayObj) {
  if (item.nome === "Nay") {
    console.log("O mozão ta tem esperando ");
    continue;
  }

  if (item.nome === "jose 1") {
    console.log("Encontrei o jose 1, vou parar a execução do loop");
    break;
  }
}
