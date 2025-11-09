document.querySelector("h1").addEventListener("click", () => {
    alert("Bodrum Breeze'e Hoş Geldin 🌊");
  });
  // Bölümler görünür olunca fade-in efekti uygula
const fadeEls = document.querySelectorAll('.scroll-fade');

function checkVisibility() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);
