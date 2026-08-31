const numeros = [10, 15, 22, 33, 40, 51, 68, 7];
const numerosPar = [];
const numerosImpar = [];

for (const numero of numeros) {
  if (numero % 2 === 0) {
    numerosPar.push(numero);
  } else numerosImpar.push(numero);
}
console.log(`${numerosPar}`);
console.log(`${numerosImpar}`);
