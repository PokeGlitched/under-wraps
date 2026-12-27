const exchangeIDInput = document.getElementById("IDInput")
const sumbitID = document.getElementById("lookup")
const errorTextP = document.getElementById("errorTextP")

sumbitID.addEventListener("click", () => {
  if (JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`)) !== undefined) {
    let exchangePButton = document.createElement("button")
    const params = new URLSearchParams({id: exchangeIDInput.value});
    exchangePButton.href = `html/participant/exchangeviewer.html?${params.toString()}`;
    document.body.append(exchangePButton)
  } else {
    errorTextP.textContent = "This exchange does not exist. Please try again with a valid ID."
    setTimeout(() => errorTextP.textContent = "", 1000)
  }
})