const prompt = require("prompt-sync")();
let celis = prompt("entrer la temperature : ");
celis = (celis * 1.8) + 32;
console.log("la temperature en fahrenheit est ",celis);