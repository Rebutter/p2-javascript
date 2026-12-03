function dark() {
let text = document.getElementById("title");

text.textContent = "morning"
text.style.color = "black"
document.body.style.backgroundColor = "white"
document.getElementById("emoji").innerHTML = "☀️"
}
function light() {
let text = document.getElementById("title");

text.textContent = "welkom"
text.style.color = "white"
document.getElementById("emoji").innerHTML = "🌙"
document.body.style.backgroundColor = "black"
}