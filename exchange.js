const organizerTable = document.getElementById("orgTable")
// window.currentExchangeID
let saveExchange = JSON.parse(localStorage.getItem(`exchange${window.specificEx}`))
if (saveExchange === null) {
ExchangeCheckout.textContent = "This exchange does not exist. Please try again with a valid ID."
setTimeout(() => ExchangeCheckout.textContent = "Check Out Your Exchange!", 1000)
return
}
let saveExchangeData = []
for (let i = 0; i < Object.keys(saveExchange).length; i++) {
    saveExchangeData[Object.keys(saveExchange)[i]] = Object.values(saveExchange)[i]
}

for (let i = 0; i < saveExchangeData.length; i++) {
    let newRow = organizerTable.addRow()
    for (let j = 0; j < saveExchangeData.length; i++) {
        let newCell = newRow.addCell()
        if (j === 0) {
            newCell.textContent = Object.keys(saveExchange)[i]
            newCell.classList.add("categoryHeader")
        } else if (j === 1) {
            newCell.textContent = Object.values(saveExchange)[i]
        }
    }
}