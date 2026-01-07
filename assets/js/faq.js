// Rank Math
const faqItems = document.querySelectorAll(".rank-math-list-item");

// Loop through each item to set up the initial state
faqItems.forEach((item, index) => {
  // Add the 'open' class to the first item on page load
  if (index === 0) {
    item.classList.add("open");
  }

  // Get the question for the current item
  const question = item.querySelector(".rank-math-question");

  // Add a click listener to the question
  question.addEventListener("click", () => {
    // Toggle the 'open' class on the clicked item
    item.classList.toggle("open");
  });
});

// Yoast SEO
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".schema-faq-section");

  // Primeira aberta por padrão
  if (sections.length > 0) {
    sections[0].classList.add("active");
  }

  sections.forEach(section => {
    section.addEventListener("click", () => {
      const isActive = section.classList.contains("active");

      // Fecha todas as outras
      sections.forEach(s => s.classList.remove("active"));

      // Se a clicada não estava aberta, abre ela
      if (!isActive) {
        section.classList.add("active");
      }
    });
  });
});

// adiciona a classe limit-items-faq para limitar itens em FAQ do Rank Math
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".rank-math-list")
    .forEach(el => el.classList.add("limit-items-faq"));
});
