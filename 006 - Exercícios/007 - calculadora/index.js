let argumento = process.argv.slice(2);
let tabuadodo = Number(argumento[0]);

for (let i = 1; i <= 10; i++) {
  console.log(`${tabuadodo} x ${i} = ${tabuadodo * i}`);
}
