const orgCreate = document.getElementById("sumbitOrg")
const orgCreateTable = document.getElementById("orgTable")

let currentExchange = {}

orgCreate.addEventListener("click", () => {
    currentExchange = {}
    for (let i = 0; i < orgCreateTable.rows.length; i++) {
      let currentKey = orgCreateTable.rows[i + 1].cells[0].querySelectorAll("p").value
      currentExchange.appendChild(currentKey)
      currentExchange.currentKey = orgCreateTable.rows[i + 1].cells[1].querySelectorAll("input").value
    }
    console.log(currentExchange)
})