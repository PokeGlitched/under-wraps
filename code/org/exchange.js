const organizerTable = document.getElementById("orgTable")
const errorText = document.getElementById("errorText")
const specificEx = new URLSearchParams(window.location.search).get("id");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificEx}`))
let allParticipants

if (saveExchange === null || saveExchange === undefined) {
    errorText.textContent = "This exchange does not exist. Please try again."
    setTimeout(() => errorText.textContent = "", 10000)
} else {
    allParticipants = saveExchange["Participants"]
    if (saveExchange["Total Participant Count"]) totalParticipantCount = saveExchange["Total Participant Count"];
    else totalParticipantCount = 0;
    for (let i = 0; i < Object.keys(saveExchange).length; i++) {
        if (Object.keys(saveExchange)[i] !== "Participants" && Object.keys(saveExchange)[i] !== "Total Participant Count") {
            let newRow = organizerTable.insertRow()
            for (let j = 0; j < 2; j++) {       
                let newCell = newRow.insertCell()
                newCell.style.padding = "12px"
                if (j === 0) {
                    newCell.textContent = Object.keys(saveExchange)[i]
                    newCell.classList.add("categoryHeader")
                    newCell.style.fontFamily = "var(--MoC)"
                } else if (j === 1) {
                    if (Object.keys(saveExchange)[i] === "Exchange Date"){
                        let date = new Date (saveExchange["Date"])
                        newCell.textContent = `${date.toLocaleString("en-US", {
                            dateStyle: short,
                            timeStyle: short
                        })}`
                    }
                    else newCell.textContent = Object.values(saveExchange)[i]
                    newCell.classList.add("text")
                    newCell.style.textAlign = "center"
                }
            }
        } else if (Object.keys(saveExchange)[i] === "Participants") {
            let newRow = organizerTable.insertRow()
            for (let j = 0; j < 2; j++) {       
                let newCell = newRow.insertCell()
                newCell.style.padding = "12px"
                if (j === 0) {
                    newCell.textContent = Object.keys(saveExchange)[i]
                    newCell.classList.add("categoryHeader")
                    newCell.style.fontFamily = "var(--MoC)"
                } else if (j === 1) {
                    newCell.style.whiteSpace = "pre-line"
                    for (let k = 0; k < allParticipants.length; k++) {
                        newCell.textContent += `Participant ${k + 1}: ${allParticipants[k]["Name"]} \n`
                    }
                    newCell.classList.add("text")
                    newCell.style.textAlign = "center"
                }
            }
        } else if (Object.keys(saveExchange)[i] === "Total Participant Count") {
            let newRow = organizerTable.insertRow()
            for (let j = 0; j < 2; j++) {       
                let newCell = newRow.insertCell()
                newCell.style.padding = "12px"
                if (j === 0) {
                    newCell.textContent = Object.keys(saveExchange)[i]
                    newCell.classList.add("categoryHeader")
                    newCell.style.fontFamily = "var(--MoC)"
                } else if (j === 1) {
                    newCell.textContent += `${allParticipants.length} Participants`
                    newCell.classList.add("text")
                    newCell.style.textAlign = "center"
                }
            }
        }
    }
}

const addParticipant = document.getElementById("addParticipant")
const participantName = document.getElementById("participantName")

function scramble() {
    let shuffledParticipants = []
    if (allParticipants.length < 3) {
        errorText.textContent = "There are not enough people in this exchange. Please add more before you can continue."
        setTimeout(() => errorText.textContent = "", 10000)
        return
    }
    for (let i = 0; i < allParticipants.length; i++) {
        let currentID = allParticipants[i]["ID"]
        shuffledParticipants.push(currentID)
    }
    for (let i = shuffledParticipants.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledParticipants[i], shuffledParticipants[j]] = [shuffledParticipants[j], shuffledParticipants[i]];
    }
    let goodShuffle = true
    for (let i = 0; i < allParticipants.length; i++) {
        if (allParticipants[i]["ID"] === shuffledParticipants[i]) {
            goodShuffle = false
        }
    } 
    if (!goodShuffle) {
        shuffledParticipants = scramble()
    }
    return shuffledParticipants;
}

addParticipant.addEventListener("click", () => {
    totalParticipantCount = totalParticipantCount + 1
    saveExchange["Total Participant Count"] = totalParticipantCount
    let newName = participantName.value
    let newParticipant = {}
    newParticipant["Name"] = newName
    newParticipant["ID"] = `P${totalParticipantCount}`
    newParticipant["Email"] = null
    newParticipant["Recipient"] = null
    newParticipant["Has Joined"] = false
    allParticipants.push(newParticipant)
    if (allParticipants.length > 3) {
        let shuffledIDs = scramble()
        for (let i = 0; i < allParticipants.length; i++) {
            allParticipants[i]["Recipient"] = shuffledIDs[i]
        }
    }
    participantName.value = ""
    localStorage.setItem(`exchange${specificEx}`, JSON.stringify(saveExchange))
    window.location.reload()
})

const participantDropdown = document.getElementById("participantDropdown")
for (let i = 0; i < allParticipants.length; i++) {
    let newOption = document.createElement("option")
    newOption.textContent = `Participant ${i + 1}: ${allParticipants[i]["Name"]} \n`
    newOption.dataset.id = allParticipants[i]["ID"]
    participantDropdown.append(newOption)
}

const actionDropdown = document.getElementById("participantChoosing")
const actionButton = document.getElementById("action")

actionButton.addEventListener("click", () => {
    let currentAction = actionDropdown.value
    let currentParticipantID = participantDropdown.selectedOptions[0].dataset.id
    let currentParticipantIndex = allParticipants.findIndex((participant) => participant.ID === currentParticipantID)
    let currentParticipant = allParticipants.find((participant) => participant.ID === currentParticipantID)
    
    let pT = document.getElementById("participantTable")
    if (pT) pT.remove()

    if (currentAction ===  "Remove Participant") {
        if (currentParticipantIndex !== -1) {
            allParticipants.splice(currentParticipantIndex, 1)
        }
        if (allParticipants.length > 3) {
        let shuffledIDs = scramble()
        for (let i = 0; i < allParticipants.length; i++) {
            allParticipants[i]["Recipient"] = shuffledIDs[i]
        }
        }
        localStorage.setItem(`exchange${specificEx}`, JSON.stringify(saveExchange))
            participantDropdown.innerHTML = ""
            for (let i = 0; i < allParticipants.length; i++) {
                let newOption = document.createElement("option")
                newOption.textContent = `Participant ${i + 1}: ${allParticipants[i]["Name"]} \n`
                newOption.dataset.id = allParticipants[i]["ID"]
            participantDropdown.append(newOption)
        }
        window.location.reload()
    } else if (currentAction === "Rename Participant") {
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
            currentParticipant.name = newName
            localStorage.setItem(`exchange${specificEx}`, JSON.stringify(saveExchange))
            window.location.reload()
            renameDiv.remove()
        })
    } else if (currentAction === "Set Participant Email") {
        let emailDiv = document.createElement("div")
        let emailer = document.createElement("input")
        emailer.type = "email"
        emailer.placeholder = "New Email?"
        let emailBTN = document.createElement("button")
        emailBTN.textContent = "Change Email"
        emailDiv.append(emailer)
        emailDiv.append(emailBTN)
        document.body.appendChild(emailDiv)
        emailBTN.addEventListener("click", () => {
            let newEmail = emailer.value.trim()
            currentParticipant.email = newEmail
            localStorage.setItem(`exchange${specificEx}`, JSON.stringify(saveExchange))
            window.location.reload()
            emailDiv.remove()
        })
    } else if (currentAction === "See Participant Details") {
        let participantTable = document.createElement("table")
        participantTable.id = "participantTable"
        participantTable.classList.add("viewingParticipant")
        for (let i = 0; i < 2; i++) {
            let newRow = participantTable.insertRow()
            for (let j = 0; j < Object.keys(currentParticipant).length; j++) {       
                let newCell = newRow.insertCell()
                newCell.style.padding = "12px"
                if (i === 0) {
                    newCell.textContent = Object.keys(currentParticipant)[j]
                    newCell.classList.add("categoryHeader")
                    newCell.style.fontFamily = "var(--MoC)"
                } else if (i === 1) {
                    if (Object.values(currentParticipant)[j] !== null) newCell.textContent = Object.values(currentParticipant)[j]
                    else newCell.textContent = "NotSet"
                    newCell.classList.add("text")
                    newCell.style.textAlign = "center"
                }
            }
        }
        document.body.append(participantTable)
    } else if (currentAction === "Reset Participant Exchange") {
        allParticipants = []
        saveExchange["Participants"] = allParticipants
        localStorage.setItem(`exchange${specificEx}`, JSON.stringify(saveExchange))
        window.location.reload()
    }
})