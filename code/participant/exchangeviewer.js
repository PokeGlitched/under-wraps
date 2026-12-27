const specificExchange = new URLSearchParams(window.location.search).get("exchangeID");
const specificPerson = new URLSearchParams(window.location.search).get("participantID");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificExchange}`))
let allParticipantsList = saveExchange["Participants"]
const errorTextP2 = document.getElementById("errorTextP2")
const detailsTable = document.getElementById("participantTable")

function participantFinder(givenID) {
    return allParticipantsList.find((participant) => participant.id === givenID)
}

if (saveExchange === null) {
    errorTextP2.textContent = "This exchange does not exist. Please go back and reinput the code."
    window.location.assign("/html/participant/participant.html")
} else {
    const viewer = participantFinder(specificPerson)
    const reciever = participantFinder(viewer["recipient"])
    const recieverName = reciever["name"]
    
    for (let i = 0; i < Object.keys(viewer).length; i++) {
            let newRow = detailsTable.insertRow()
            for (let j = 0; j < 2; j++) {       
                let newCell = newRow.insertCell()
                newCell.style.padding = "12px"
                if (j === 0) {
                    newCell.textContent = Object.keys(viewer)[i]
                    newCell.classList.add("categoryHeader")
                    newCell.style.fontFamily = "var(--MoC)"
                } else if (j === 1) {
                    let currentText = Object.values(viewer)[i]
                    if (currentText == "" || currentText == null) {
                        newCell.textContent = "Not Set"
                    } else newCell.textContent = `${currentText}`
                    newCell.classList.add("text")
                    newCell.style.textAlign = "center"
                }
            }
        }
    }