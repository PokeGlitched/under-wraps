const specificExchange = new URLSearchParams(window.location.search).get("exchangeID");
const specificPerson = new URLSearchParams(window.location.search).get("participantID");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificEx}`))
let allParticipantsList = saveExchange["Paarticipants"]
const errorTextP2 = document.getElementById("errorTextP2")
const detailsTable = document.getElementById("participantTable")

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
    
    for (let i = 0; i < Object.keys(viewer).length; i++) {
            let newRow = participantTable.insertRow()
            for (let j = 0; j < 2; j++) {       
                let newCell = newRow.insertCell()
                newCell.style.padding = "12px"
                if (j === 0) {
                    newCell.textContent = Object.keys(viewer)[i]
                    newCell.classList.add("categoryHeader")
                    newCell.style.fontFamily = "var(--MoC)"
                } else if (j === 1) {
                    newCell.textContent = Object.values(viewer)[i]
                    newCell.classList.add("text")
                    newCell.style.textAlign = "center"
                }
            }
        }
    }