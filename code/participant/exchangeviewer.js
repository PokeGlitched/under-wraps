const specificEx = new URLSearchParams(window.location.search).get("id");
let saveExchange = JSON.parse(localStorage.getItem(`exchange${specificEx}`))