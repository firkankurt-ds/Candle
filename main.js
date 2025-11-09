// Tüm nav linklerini seç
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // HTML'in varsayılan zıplamasını engelle

    const targetId = link.getAttribute('href'); // örn: "#products"
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
