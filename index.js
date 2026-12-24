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

const githubBTN = document.getElementById("githubLink")

githubBTN.addEventListener("click", () => {
    window.open("https://github.com/PokeGlitched/under-wraps", "_blank")
})

const orgCreate = document.getElementById("sumbitOrg")
const orgCreateTable = document.getElementById("orgTable")

orgCreate.addEventListener("click", () => {
    const currentExchange = {}
    for (let i = 0; i < orgCreateTable.rows.length; i++) {
      let currentKey = orgCreateTable.rows[i + 1].cells[0].querySelectorAll("th").value
      currentExchange.appendChild(currentKey)
      currentExchange.currentKey = orgCreateTable.rows[i + 1].cells[1].querySelectorAll("input").value
    }
})
