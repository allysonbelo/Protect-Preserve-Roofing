const container = document.querySelector(".ppr-container-cards");
const isLandingPage = container && container.classList.contains("landing-page");
const mediaQuery = window.matchMedia("(min-width: 1200px)"); // Note: Usando 1200px para ser > 1199px

if (container) {
  document.addEventListener("DOMContentLoaded", function () {
    const nextBtn = document.querySelector(".ppr-next-btn");
    const prevBtn = document.querySelector(".ppr-prev-btn");

    // Função auxiliar para obter os cards
    const getAllCards = () => container.querySelectorAll(".ppr-container-cards-card");

    // Função para mover 3 cards para a próxima (Next) com animação nos 3
    function moveThreeCardsNext() {
      const cards = getAllCards();
      const cardsToMove = Array.from(cards).slice(0, 3); // Seleciona os primeiros 3 cards

      if (cardsToMove.length === 3) {
        // Aplica a animação de saída em TODOS os 3 cards
        cardsToMove.forEach(card => card.classList.add("fade-out"));

        setTimeout(() => {
          // Move os 3 cards para o final do contêiner
          cardsToMove.forEach(card => {
            container.appendChild(card);
            card.classList.remove("fade-out"); // Remove a classe de saída
            card.classList.add("fade-in");    // Adiciona a classe de entrada
          });

          // Remove a classe de entrada após a animação
          setTimeout(() => {
            cardsToMove.forEach(card => card.classList.remove("fade-in"));
          }, 500); // Tempo para a animação de entrada
        }, 400); // Tempo para a animação de saída
      } else if (cards.length > 0) {
        // Caso tenha menos de 3 cards, mas tenha cards, aplica a lógica de 1 card
        moveOneCardNext();
      }
    }

    // Função para mover 1 card para a próxima (Next)
    function moveOneCardNext() {
      const firstCard = container.querySelector(".ppr-container-cards-card");
      if (firstCard) {
        firstCard.classList.add("fade-out");
        setTimeout(() => {
          container.appendChild(firstCard);
          firstCard.classList.remove("fade-out");
          firstCard.classList.add("fade-in");
          setTimeout(() => {
            firstCard.classList.remove("fade-in");
          }, 500);
        }, 400); // tempo para a animação de saída
      }
    }

    // Função para mover 3 cards para a anterior (Prev) com animação nos 3
    function moveThreeCardsPrev() {
      const cards = getAllCards();
      if (cards.length >= 3) {
        // Seleciona os últimos 3 cards
        const cardsToMove = Array.from(cards).slice(-3);
        const firstCardInView = cards[0];

        // Adiciona a classe fade-in ANTES de inserir, para que a animação comece visível
        cardsToMove.forEach(card => card.classList.add("fade-in"));

        // Move os 3 cards para o início na ordem correta
        cardsToMove.reverse().forEach(card => {
          container.insertBefore(card, firstCardInView);
        });

        // Remove a animação após o tempo
        setTimeout(() => {
          cardsToMove.forEach(card => {
            card.classList.remove("fade-in");
          });
        }, 500);
      } else if (cards.length > 0) {
        // Caso tenha menos de 3 cards, mas tenha cards, aplica a lógica de 1 card
        moveOneCardPrev();
      }
    }

    // Função para mover 1 card para a anterior (Prev)
    function moveOneCardPrev() {
      const cards = getAllCards();
      if (cards.length > 0) {
        const lastCard = cards[cards.length - 1];
        lastCard.classList.add("fade-in");
        container.insertBefore(lastCard, cards[0]);

        setTimeout(() => {
          lastCard.classList.remove("fade-in");
        }, 500);
      }
    }

    nextBtn.addEventListener("click", function () {
      if (isLandingPage && mediaQuery.matches) {
        moveThreeCardsNext();
      } else {
        moveOneCardNext();
      }
    });

    prevBtn.addEventListener("click", function () {
      if (isLandingPage && mediaQuery.matches) {
        moveThreeCardsPrev();
      } else {
        moveOneCardPrev();
      }
    });
  });
}