const exchangeIDInput = document.getElementById("IDInput")
const sumbitID = document.getElementById("lookup")
const errorTextP = document.getElementById("errorTextP")

sumbitID.addEventListener("click", () => {   
  let saveExchange = JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`))
  if (saveExchange !== undefined || saveExchange) {
    //#region dropdown
    let exchangeDropdown = document.createElement("select")
    let participants = JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`))["Participants"]
    for (let i = 0; i < participants.length; i++) {
      let currentParticipant = participants[i]
      let currentParticipantName = currentParticipant["Name"]
      let currentParticipantID = currentParticipant["ID"]
      let option = document.createElement("option")
      option.textContent = currentParticipantName
      option.value = currentParticipantID
      exchangeDropdown.append(option)
    }
    document.body.append(exchangeDropdown)
    //#endregion 
    let insertBreak1 = document.createElement("br")
    document.body.append(insertBreak1)
    let paramsObject = {exchangeID: JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`))["Exchange ID"], participantID: exchangeDropdown.value}
    let participantParams = new URLSearchParams(paramsObject)
    const exchangePButton = document.createElement("a")
    exchangePButton.href = `/html/participant/exchangeviewer.html?${participantParams.toString()}`
    exchangePButton.style.whiteSpace = "pre-line"
    exchangePButton.textContent = "Pick your name out of this list. \n If your name isn't here, talk to your organizer."
    document.body.append(exchangePButton)
  } else {
    errorTextP.textContent = "This exchange does not exist. Please try again with a valid ID."
    setTimeout(() => errorTextP.textContent = "", 1000)
  }
})