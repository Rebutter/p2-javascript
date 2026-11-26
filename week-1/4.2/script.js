let geboortejaar = Number(prompt("wanneer ben jij geboren?"));
let huidigjaar = new Date().getFullYear();
let leeftijd = huidigjaar - geboortejaar;
console.log("je bent", leeftijd, "jaar oud.");