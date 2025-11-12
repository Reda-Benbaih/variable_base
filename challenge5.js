const prompt = require("prompt-sync")();
let nbr1 = parseInt(prompt("entrer le premier nombre :"));
let nbr2 = parseInt(prompt("entrer le deuxieme nombre :"));
let nbr3 = parseInt(prompt("entrer le troisieme nombre :"));
let nbr4 = parseInt(prompt("entrer le quatrieme nombre :"));
let somme = nbr1 + nbr2 + nbr3 + nbr4;
let moyenne = (nbr1 + nbr2 + nbr3 + nbr4) / 4;
console.log("la somme est ",somme ,"et la moyenne est ", moyenne);