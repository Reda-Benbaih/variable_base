const prompt = require("prompt-sync")();
let distance = parseInt(prompt("entrer une distance en km :"));
const m = 1.608;
let mile = distance / m;
console.log("la distance en mile est : ",mile);
