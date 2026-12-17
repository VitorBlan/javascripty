const numero = [1, 2, 3, 4, 5];

console.log(...numero);

console.log(Math.max(numero)); /// Não funciona ///
console.log(Math.max(...numero)); /// acessa os numeros para falar qual é o maior
