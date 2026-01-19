let atual = 0;
const slides = document.querySelectorAll(".carousel-slide");

setInterval(() => {
  slides[atual].classList.remove("active");
  atual = (atual + 1) % slides.length;
  slides[atual].classList.add("active");
}, 4000);
