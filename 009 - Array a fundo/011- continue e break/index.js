const myArrayObj = [
  {
    nome: "vitor",
    sobrenome: "Gabriel",
  },
  {
    nome: "luz",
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

  {
    nome: "jose 3",
    sobrenome: "Gabriel",
  },
];

for (let item of myArrayObj) {
  if (item.nome === "luz") {
    console.log("Oi mozão");
    continue;
  }
  if (item.nome === "jose 1") {
    console.log("lembrar de enviar um sms");
  }

  console.log(item);
}
