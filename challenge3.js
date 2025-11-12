const prompt = require("prompt-sync")();
let a = prompt("entrer un nombre a ");
let b = prompt("entrer un nombre b ");
let c = prompt("entrer un nombre c ");
let d;
d = a;
a = b;
b = c;
c = d;
console.log("a devient ",a)
console.log("b devient ",b)
console.log("c devient ",c)