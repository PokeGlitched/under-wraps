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



