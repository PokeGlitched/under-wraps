const specificExchange = new URLSearchParams(window.location.search).get("exchangeID");
const specificPerson = new URLSearchParams(window.location.search).get("participantID");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificEx}`))
const errorTextP2 = document.getElementById("errorTextP2")

if (saveExchange === undefined) {
    errorTextP2.textContent = "This exchange does not exist. Please go back and reinput the code."
    window.location.assign("/html/participant/participant.html")
} else {
    saveExchange.text
}