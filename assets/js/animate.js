document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    '.animate-fade-in, .animate-fade-out, .animate-slide-in-left, .animate-slide-in-right, .animate-slide-in-top, .animate-slide-in-bottom, .animate-zoom-in, .animate-rotate-in, .animate-flip-in, .animate-bounce-in, .animate-scale-up, .animate-scale-down, .animate-blur-in, .animate-skew-in, .animate-grow-height, .animate-rotate-scale-in, .animate-swing-in'
  );

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // adiciona um pequeno delay antes da animação
        setTimeout(() => {
          if (entry.target.classList.contains('animate-fade-out')) {
            entry.target.classList.remove('hide');
          } else {
            entry.target.classList.add('show');
          }
        }, 200); // ⏳ delay de 200ms

        // anima só uma vez
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 }); // dispara quando 20% do elemento aparece

  elements.forEach(el => observer.observe(el));
});