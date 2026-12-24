const orgCreate = document.getElementById("sumbitOrg")
const orgCreateTable = document.getElementById("orgTable")

let currentExchange = {}

orgCreate.addEventListener("click", () => {
    currentExchange = {}
    for (let i = 1; i < orgCreateTable.rows.length; i++) {
      let currentKey = orgCreateTable.rows[i].cells[0].querySelector("p").textContent
      let currentValue = orgCreateTable.rows[i].cells[1].querySelector("input").value
      currentExchange[currentKey] = currentValue
    }
    console.log(currentExchange)
})