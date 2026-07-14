let nomes = ["Dener", "troquatte"];

console.log(nomes); // Imprime o array
console.log(nomes.length); // Imprime o número de elementos no array

/*
    Arrays são coleções ordenadas de valores.
    Eles são um tipo de objeto em JavaScript, não um tipo primitivo.
    A propriedade 'length' retorna o número de elementos no array.
*/

["dener", "troquatte"].forEach((res, index) => {
  console.log(res, index);
});
