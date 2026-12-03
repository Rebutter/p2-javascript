let budget = 100;
let product = prompt("hoeveel kost het product?");

if (budget >= product) {
    document.getElementById("result").innerHTML = "U heeft geld!"
    document.getElementById("result").style.color = "green"
}
else{
    document.getElementById("result").innerHTML = "U heeft geen geld!"
    document.getElementById("result").style.color = "red"

}
