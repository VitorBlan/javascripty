"use strict";

const h1 = document.querySelector("h1");
const claseP = document.querySelector(".paragrafo strong");
const idep = document.querySelector("#paragrafo");

console.log(h1);
console.log(claseP);
console.log(idep);

let time = 0;
const title = document.querySelector("title");

setInterval(() => {
  title.innerText = time;
  time++;
}, 1000);
