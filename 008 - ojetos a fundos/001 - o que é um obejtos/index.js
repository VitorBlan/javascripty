/*
Objeto: Tenis (propriedade) "cadarço","palmilha"
obejto: Celular (propriedade)
Obejto: Drone (Proprieade)


Propriedade / Atributos / funcionalidades
*/

let Tenis = {
  tipo: "Tenis de Corrida",
  cardaco: "G",
  estoque: false,
  tamanho: {
    palmilha: 39,
    tenis: 40,
    caixa: {
      altura: 35,
      Largura: 40,
    },
  },
  marcaArrayvalores: ["nike", "Adidas", "etc"],
  marcaArrayObj: [
    {
      nome: "nike",
    },
    {
      nome: "Adidas",
    },
    {
      nome: "etc",
    },
  ],
  getMarcaArrayValores: function (param) {
    return this.marcaArrayvalores[param];
  },
  getMarcaArrayObj: function (param) {
    return this.marcaArrayObj[param].nome;
  },
};

console.log(Tenis);
console.log(Tenis.tamanho);
