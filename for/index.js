// Exercício: dado o array de números abaixo, crie um novo array
// contendo apenas os números pares, usando push para adicioná-los.
// Faça uma vez usando for tradicional e outra usando for...of.

const numeros = [10, 15, 22, 33, 40, 51, 68, 7];
const numerosPar = [];
const numerosImpar = [];
// 1) usando for tradicional

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    numerosPar.push(numeros[i]);
  } else numerosImpar.push(numeros[i]);
}
console.log(`${numerosPar}`);
console.log(`${numerosImpar}`);
