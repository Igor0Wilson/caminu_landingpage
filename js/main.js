let slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(i) {
  slides[current].classList.add("hidden");
  current = (i + slides.length) % slides.length;
  slides[current].classList.remove("hidden");
}

document.querySelector(".next").onclick = () => showSlide(current + 1);
document.querySelector(".prev").onclick = () => showSlide(current - 1);

setInterval(() => showSlide(current + 1), 5000);
