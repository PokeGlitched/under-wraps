const organizerTable = document.getElementById("orgTable")
const errorText = document.getElementById("errorText")
const specificEx = new URLSearchParams(window.location.search).get("id");

let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificEx}`))
let saveExchangeData = []

if (saveExchange === null || saveExchange === undefined) {
    errorText.textContent = "This exchange does not exist. Please try again."
    setTimeout(() => errorText.textContent = "", 10000)
} else {
    for (let i = 0; i < Object.keys(saveExchange).length; i++) {
        saveExchangeData[Object.keys(saveExchange)[i]] = Object.values(saveExchange)[i]
    }
        for (let i = 0; i < saveExchangeData.length; i++) {
            let newRow = organizerTable.addRow()
            for (let j = 0; j < 2; j++) {       
                let newCell = newRow.addCell()
                if (j === 0) {
                    newCell.textContent = Object.keys(saveExchange)[i]
                    newCell.classList.add("categoryHeader")
                } else if (j === 1) {
                    newCell.textContent = Object.values(saveExchange)[i]
                }
            }
        }
}