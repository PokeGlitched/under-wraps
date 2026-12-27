const specificExchange = new URLSearchParams(window.location.search).get("exchangeID");
const specificPerson = new URLSearchParams(window.location.search).get("participantID");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificEx}`))
let allParticipantsList = saveExchange["Paarticipants"]
const errorTextP2 = document.getElementById("errorTextP2")

function participantFinder(givenID) {
    return allParticipantsList.find((participant) => participant.id === givenID)
}

if (saveExchange === undefined) {
    errorTextP2.textContent = "This exchange does not exist. Please go back and reinput the code."
    window.location.assign("/html/participant/participant.html")
} else {
    const viewer = participantFinder(specificPerson)
    const reciever = participantFinder(viewer["recipient"])
    const recieverName = reciever["name"]
}