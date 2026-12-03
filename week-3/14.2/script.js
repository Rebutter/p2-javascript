let drink = prompt("Wat wil je drinken?");

if (drink == "cola") {
    document.getElementById("drink").innerHTML = "Hier is je cola";
    document.getElementById("drink").style.color = "red"
}
else if (drink == "water") {
    document.getElementById("drink").innerHTML = "Hier is je water";
    document.getElementById("drink").style.color = "aqua"
}
else if (drink == "koffie") {
    document.getElementById("drink").innerHTML = "Hier is je koffie";
    document.getElementById("drink").style.color = "brown"
}
