const exchangeIDInput = document.getElementById("IDInput")
const sumbitID = document.getElementById("lookup")
const hellothere = document.getElementById("hellothere")

sumbitID.addEventListener("click", () => {
  if (JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`)) !== undefined) {
    let exchangePButton = document.createElement("button")
    const params = new URLSearchParams({id: exchangeIDInput.value});
    exchangePButton.href = `html/participant/exchangeviewer.html?${params.toString()}`;
    document.body.append(exchangePButton)
  } else {
    hellothere.textContent = "This exchange does not exist. Please try again with a valid ID."
    setTimeout(() => hellothere.textContent = "", 1000)
  }
})