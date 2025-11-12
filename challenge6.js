const prompt = require("prompt-sync")();
let nbr1 = parseInt(prompt("entrer la distance en km:"));
let nbr2 = parseInt(prompt("entrer la vitesse en km/h: "));
let temp = nbr1 / nbr2
console.log("le temp est :",temp,"heure")