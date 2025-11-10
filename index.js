// Just a simple click alert
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    // alert("Button clicked!");
  });
});
const carousel = document.querySelector('.offers-carousel');
const next = document.querySelector('.next-btn');
const prev = document.querySelector('.prev-btn');

next.addEventListener('click', () => {
  carousel.scrollBy({ left: 300, behavior: 'smooth' });
});

prev.addEventListener('click', () => {
  carousel.scrollBy({ left: -300, behavior: 'smooth' });
});
