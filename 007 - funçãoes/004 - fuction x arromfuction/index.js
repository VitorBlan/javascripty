function subtracao(a, b) {
  return a - b;
}

const subtracao2 = (a, b) => {
  return a - b;
};

function somar2(a) {
  return a + 2;
}

const somar2veersão2 = (a) => {
  return a + 2;
};

function diadomes1() {
  return new Date().getDate();
}

const diadomes2 = () => {
  return new Date().getDate();
};

console.log(diadomes());

function superfunção(a, b) {
  let subtracao = a - b;
  subtracao -= 2;
  let diadomes = new Date().getDate();
  return diadomes;
}
