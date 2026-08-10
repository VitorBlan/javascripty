function calculadora(a, b) {
  this.soma = () => {
    return `${a + b}`;
  };
}

const resultado = new calculadora(1, 2);
console.log(resultado.soma());
