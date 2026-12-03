let budget = 100;
let product = 60;

/* als je genoeg geld hebt dan wordt je text groen*/
if (budget >= product) {
    document.getElementById("result").innerHTML = "U heeft geld!"
    document.getElementById("result").style.color = "green"
} 
/* als je broke bent geeft het het aan met roode text*/
else{
    document.getElementById("result").innerHTML = "U heeft geen geld!"
    document.getElementById("result").style.color = "red"
}


