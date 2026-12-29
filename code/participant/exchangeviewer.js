const specificExchange = new URLSearchParams(window.location.search).get("exchangeID");
const specificPerson = new URLSearchParams(window.location.search).get("participantID");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificExchange}`))
let allParticipantsList = saveExchange["Participants"]
const detailsTable = document.getElementById("participantTable")
const participantSelector = document.getElementById("participantSelector")
const participantSelectBTN = document.getElementById("participantSelectBTN")
const secretText = document.getElementById("secretText")

function participantFinder(givenID) {
    return allParticipantsList.find((participant) => participant.ID === givenID)
}

if (saveExchange !== null) {
    const viewer = participantFinder(specificPerson)
    const reciever = participantFinder(viewer["Recipient"])
    const recieverName = reciever["Name"]
    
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
    
    participantSelectBTN.addEventListener("click", () => {
        let currentAction = participantSelector.value
        if (currentAction === "renameSelf") {
            let renameDiv = document.createElement("div")
            let renamer = document.createElement("input")
            renamer.placeholder = "New Name?"
            let renameBTN = document.createElement("button")
            renameBTN.textContent = "Rename?"
            renameDiv.append(renamer)
            renameDiv.append(renameBTN)
            document.body.appendChild(renameDiv)
            renameBTN.addEventListener("click", () => {
                let newName = renamer.value.trim()
                viewer["Name"] = newName
                localStorage.setItem(`exchange${specificExchange}`, JSON.stringify(saveExchange))
                window.location.reload()
                renameDiv.remove()
            })
        } else if (currentAction === "findRecipient") {
            secretText.textContent = `Your responsibility is ... ${recieverName.toUpperCase()}!!! Hope you're happy with this. PSA: All exchanges are randomly generated, so don't blame anybody!`
            setTimeout(() => secretText.textContent = "", 10000)
        }
    })
}