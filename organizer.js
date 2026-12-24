const orgCreate = document.getElementById("sumbitOrg")
const orgCreateTable = document.getElementById("orgTable")

let currentExchange = {}

orgCreate.addEventListener("click", () => {
    currentExchange = {}
    for (let i = 0; i < orgCreateTable.rows.length; i++) {
      let currentKey = orgCreateTable.rows[i + 1].cells[0].querySelectorAll("p").value
      let currentValue = orgCreateTable.rows[i + 1].cells[1].querySelectorAll("input").value
      currentExchange[currentKey].currentValue
    }
    console.log(`${currentExchange}`)
})