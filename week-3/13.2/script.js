let age = Number(prompt("hoe oud ben jij?"));

if (age < 18) {
    document.getElementById("result").innerHTML = "je bent hier niet welkom"
    document.getElementById("result").style.color = "red"
}
else if (age <= 65){
    document.getElementById("result").innerHTML = "welkom volwassen"
    document.getElementById("result").style.color = "green"
}
else{
    document.getElementById("result").innerHTML = "welkom unc"
    document.getElementById("result").style.color = "blue"
}