let indiceAtual = 0;
const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slides img').length;

function mudarSlide(direcao) {
  indiceAtual = (indiceAtual + direcao + totalSlides) % totalSlides;
  slides.style.transform = `translateX(-${indiceAtual * 100}%)`;
}