window.specificEx = ""

document.querySelectorAll('.jigglyTitle').forEach((el) => {
  const letters = [...el.textContent];
  el.textContent = '';

  letters.forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.setProperty('--i', i);
    el.appendChild(span);
  });
});

const orgCreate = document.getElementById("sumbitOrg")
const orgCreateTable = document.getElementById("orgTable")
const IDVars = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM1234567890"

let currentExchange = {}

const budget = document.getElementById("budgie")

budget.addEventListener("change", () => {
  let currentPrice = Number(budget.value)
  budget.value = `${currentPrice.toFixed(2)}`
})

function makeExchangeID(length) {
  let id = ""
  while (id.length < length) {
    let byte = crypto.getRandomValues(new Uint8Array(1))[0]
    if (byte < 248) {
      id += IDVars[byte % 62]
    }
  }
  return id
}

const allInputs = document.querySelectorAll("input")
const IDSender = document.getElementById("IDSender")

orgCreate.addEventListener("click", () => {
    currentExchange = {}
    for (let i = 1; i < orgCreateTable.rows.length; i++) {
      let currentKey = orgCreateTable.rows[i].cells[0].querySelector("p").textContent
      let currentValue = orgCreateTable.rows[i].cells[1].querySelector("input").value.trim()
      if (currentValue === '') currentValue = "Not Set"
      currentExchange[currentKey] = currentValue
    }
    if (currentExchange["Exchange Name"] == 'Not Set' || currentExchange["Organizer Name"] == 'Not Set' || currentExchange["Exchange Date"] == 'Not Set' || currentExchange["Exchange Password"] == 'Not Set') {
      orgCreate.textContent = "The first four fields are REQUIRED."
      setTimeout(() => orgCreate.textContent = "Create Gift Exchange?", 1000)
      return
    }
    if (Number(currentExchange["Budget"]) < 0) {
      orgCreate.textContent = "You cannot have a negative budget."
      setTimeout(() => orgCreate.textContent = "Create Gift Exchange?", 1000)
      return
    } else if (Number(currentExchange["Budget"]) === 0) {
      currentExchange["Budget"] = "Not Set"
    }
    
    currentExchange["Exchange ID"] = makeExchangeID(6)
    currentExchange["Participants"] = []
    currentExchange["Total Participant Count"] = 0
    IDSender.value = `Your Organizer Exchange Code is: ${currentExchange["Exchange ID"]}`

    localStorage.setItem(`exchange${currentExchange["Exchange ID"]}`, JSON.stringify(currentExchange))

    console.log(currentExchange)
    for (let i = 0; i < allInputs.length; i++) {
      allInputs[i].value = ""
    }
})

const dateGetter = document.getElementById("dateGetter")

function minSet() {
  let currentTimeAndDate = new Date()
  let currentDate = currentTimeAndDate.getDate()
  if (currentDate < 10) currentDate = `0${currentDate}`
  let currentMonth = (currentTimeAndDate.getMonth()) + 1
  if (currentMonth < 10) currentMonth = `0${currentMonth}`
  let currentYear = currentTimeAndDate.getFullYear()
  let currentMinutes = currentTimeAndDate.getMinutes()
  if (currentMinutes < 10) currentMinutes = `0${currentMinutes}`
  let currentHour = currentTimeAndDate.getHours()
  if (currentHour < 10) currentHour = `0${currentHour}`
  dateGetter.min = `${currentYear}-${currentMonth}-${currentDate}T${currentHour}:${currentMinutes}`
}

window.addEventListener("DOMContentLoaded", minSet)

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

const ExchangeCheckout = document.getElementById("ExchangeCheckout")
const IDPassword = document.getElementById("IDPassword")

ExchangeCheckout.addEventListener("click", () => {
  let currentExchangeID = exchangeIDInput.value
  let currentExchangePassword = IDPassword.value
  if (currentExchangeID.trim() == "" || currentExchangePassword.trim() == "") {
    ExchangeCheckout.textContent = "One of the fields was left blank. Please enter both the ID and a password to access your exchange."
    setTimeout(() => ExchangeCheckout.textContent = "Check Out Your Exchange!", 1000)
    return
  }
  let saveExchange = JSON.parse(localStorage.getItem(`exchange${currentExchangeID}`))
  if (saveExchange === null) {
    ExchangeCheckout.textContent = "This exchange does not exist. Please try again with a valid ID."
    setTimeout(() => ExchangeCheckout.textContent = "Check Out Your Exchange!", 1000)
    return
  }
  let saveExchangeData = []
  for (let i = 0; i < Object.keys(saveExchange).length; i++) {
    saveExchangeData[Object.keys(saveExchange)[i]] = Object.values(saveExchange)[i]
  }
  if (IDPassword.value === saveExchangeData["Exchange Password"]) {
    let oldExchange = document.getElementById("toYourExchange")
    if (oldExchange) {
    oldExchange.remove()
    }
    console.log("Right Password")
    specificEx = `${saveExchangeData["Exchange ID"]}`
    const exchangeKey = document.createElement("a")
    exchangeKey.id = "toYourExchange"
    exchangeKey.textContent = `"${saveExchangeData["Exchange Name"]}" Organizer Page`
    let paramsObject = {id: JSON.parse(localStorage.getItem(`exchange${specificExchange.value}`))["Exchange ID"]}
    let params = new URLSearchParams(paramsObject)
    exchangeKey.href = `/html/org/exchange.html?${params.toString()}`
    document.body.appendChild(exchangeKey)
  } else {
    console.log("Incorrect Password")
    ExchangeCheckout.textContent = "Your password is incorrect."
    setTimeout(() => ExchangeCheckout.textContent = "Check Out Your Exchange!", 1000)
    return
  }
})