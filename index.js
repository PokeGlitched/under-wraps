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

const dateGetter = document.getElementById("dateGetter")

function minSet() {
  let currentTimeAndDate = new Date()
  let timeZoneOff = currentTimeAndDate.getTimezoneOffset()
  let currentDate = currentTimeAndDate.getDate()
  let currentMonth = currentTimeAndDate.getMonth()
  let currentYear = currentTimeAndDate.getFullYear()
  let currentMinutes = currentTimeAndDate.getMinutes()
  let currentTime = currentTimeAndDate.getHours()
  dateGetter.min = `${currentYear}-${currentMonth}-${currentDate}T${currentHour}:${currentMinutes}`
}

dateGetter.addEventListener("change", minSet)

