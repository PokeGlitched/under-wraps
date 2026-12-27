const exchangeIDInput = document.getElementById("IDInput")
const sumbitID = document.getElementById("lookup")
const errorTextP = document.getElementById("errorTextP")

sumbitID.addEventListener("click", () => {   
  const saveExchange = JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`))
  if (saveExchange !== undefined) {
    //#region dropdown
    let exchangeDropdown = document.createElement("select")
    for (let i = 0; i < saveExchange["Participants"].length; i++) {
      let currentParticipant = saveExchange["Participants"][i]
      let currentParticipantName = currentParticipant["name"]
      let currentParticipantID = currentParticipant["id"]
      let option = document.createElement("option")
      option.textContent = currentParticipantName
      option.value = currentParticipantID
      exchangeDropdown.append(option)
    }
    document.body.append(exchangeDropdown)
    //#endregion 
    let paramsObject = {exchangeID: saveExchange["id"], participantID: exchangeDropdown.value}
    let participantParams = new URLSearchParams(paramsObject)
    const exchangePButton = document.createElement("button")
    
  } else {
    errorTextP.textContent = "This exchange does not exist. Please try again with a valid ID."
    setTimeout(() => errorTextP.textContent = "", 1000)
  }
})