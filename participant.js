const exchangeIDInput = document.getElementById("IDInput")
const sumbitID = document.getElementById("lookup")
const hellothere = document.getElementById("hellothere")

sumbitID.addEventListener("click", () => {
  let currentExchangeID = exchangeIDInput.value
  let saveExchange = JSON.parse(localStorage.getItem(`exchange${currentExchangeID}`))
  if (saveExchange === null) {
    hellothere.textContent = "This exchange does not exist. Please try again with a valid ID."
    return
  }
  let saveExchangetext = ``
  for (let i = 0; i < Object.keys(saveExchange).length; i++) {
    if (Object.keys(saveExchange)[i] !== "Exchange Password")
    saveExchangetext += `${Object.keys(saveExchange)[i]}: ${Object.values(saveExchange)[i]}.` + "\n"
  }
  hellothere.textContent = saveExchangetext
})