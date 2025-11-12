const prompt = require("prompt-sync")();
let euro = parseInt(prompt("entrer un budget en euro :"));
const conv = 10.61;
let mad = euro * conv;
console.log("le budget en DH est : ",mad);