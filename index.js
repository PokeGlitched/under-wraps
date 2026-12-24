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
  let currentDate = currentTimeAndDate.getDate()
  if (currentDate < 10) currentDate = `0${currentDate}`
  let currentMonth = (currentTimeAndDate.getMonth()) + 1
  if (currentMonth < 10) currentMonth = `0${currentMonth}`
  let currentYear = currentTimeAndDate.getFullYear()
  let currentMinutes = currentTimeAndDate.getMinutes()
  if (currentMinutes < 10) currentMinutes = `0${currentMinutes}`
  let currentHour = currentTimeAndDate.getHours()
  if (currentHour < 10) currentHour = `0${currentHour}`
  dateGetter.min = `${currentYear}-${currentMonth + 1}-${currentDate}T${currentHour}:${currentMinutes}`
}

window.addEventListener("DOMContentLoaded", minSet)

