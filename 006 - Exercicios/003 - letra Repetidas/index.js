const palavras = "abacate".toLowerCase();
const letras = {}; // Declara e inicializa o objeto 'letras' para armazenar as contagens

for (let i = 0; i < palavras.length; i++) {
  const letraAtual = palavras[i]; // Armazena a letra atual para facilitar a leitura
  if (letras[letraAtual]) {
    letras[letraAtual]++; // Se a letra já existe, incrementa a contagem
  } else {
    letras[letraAtual] = 1; // Se a letra é nova, inicializa a contagem em 1
  }
}

console.log(letras); // Exibe o resultado final após o loop
