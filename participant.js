const exchangeIDInput = document.getElementById("IDInput")
const sumbitID = document.getElementById("lookup")
const hellothere = document.getElementById("hellothere")

sumbitID.addEventListener("click", () => {
  if (JSON.parse(localStorage.getItem(`exchange${exchangeIDInput.value}`)) !== undefined) {
    let exchangePButton = document.createElement("button")
    const params = new URLSearchParams({id: exchangeIDInput.value});
    exchangeKey.href = `exchangeviewer.html?${params.toString()}`;
  } else {
    ExchangeCheckout.textContent = "This exchange does not exist. Please try again with a valid ID."
    setTimeout(() => ExchangeCheckout.textContent = "Check Out Your Exchange!", 1000)
  }
})