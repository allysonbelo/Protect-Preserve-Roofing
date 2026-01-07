const container = document.querySelector(".ppr-container-cards");
const isLandingPage = container && container.classList.contains("landing-page");
const mediaQuery = window.matchMedia("(min-width: 1200px)");

let autoPlayInterval = null;
let isHovering = false;

if (container) {
  document.addEventListener("DOMContentLoaded", function () {
    const nextBtn = document.querySelector(".ppr-next-btn");
    const prevBtn = document.querySelector(".ppr-prev-btn");

    const getAllCards = () =>
      container.querySelectorAll(".ppr-container-cards-card");

    /* ===============================
       NEXT
    =============================== */

    function moveThreeCardsNext() {
      const cards = getAllCards();
      const cardsToMove = Array.from(cards).slice(0, 3);

      if (cardsToMove.length === 3) {
        cardsToMove.forEach(card =>
          card.classList.add("card-exit-left")
        );

        setTimeout(() => {
          cardsToMove.forEach(card => {
            container.appendChild(card);
            card.classList.remove("card-exit-left");
            card.classList.add("card-enter-right");
          });

          setTimeout(() => {
            cardsToMove.forEach(card =>
              card.classList.remove("card-enter-right")
            );
          }, 500);
        }, 400);
      } else {
        moveOneCardNext();
      }
    }

    function moveOneCardNext() {
      const firstCard = container.querySelector(
        ".ppr-container-cards-card"
      );

      if (!firstCard) return;

      firstCard.classList.add("card-exit-left");

      setTimeout(() => {
        container.appendChild(firstCard);
        firstCard.classList.remove("card-exit-left");
        firstCard.classList.add("card-enter-right");

        setTimeout(() => {
          firstCard.classList.remove("card-enter-right");
        }, 500);
      }, 400);
    }

    /* ===============================
       PREV
    =============================== */

    function moveThreeCardsPrev() {
      const cards = getAllCards();
      if (cards.length < 3) return moveOneCardPrev();

      const cardsToMove = Array.from(cards).slice(-3);
      const firstCard = cards[0];

      cardsToMove.forEach(card =>
        card.classList.add("card-enter-left")
      );

      cardsToMove.reverse().forEach(card => {
        container.insertBefore(card, firstCard);
      });

      setTimeout(() => {
        cardsToMove.forEach(card =>
          card.classList.remove("card-enter-left")
        );
      }, 500);
    }

    function moveOneCardPrev() {
      const cards = getAllCards();
      if (!cards.length) return;

      const lastCard = cards[cards.length - 1];
      lastCard.classList.add("card-enter-left");
      container.insertBefore(lastCard, cards[0]);

      setTimeout(() => {
        lastCard.classList.remove("card-enter-left");
      }, 500);
    }

    /* ===============================
       AUTOPLAY
    =============================== */

    function startAutoPlay() {
      if (autoPlayInterval || isHovering) return;

      autoPlayInterval = setInterval(() => {
        if (isHovering) return;

        if (isLandingPage && mediaQuery.matches) {
          moveThreeCardsNext();
        } else {
          moveOneCardNext();
        }
      }, 4000);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }

    /* ===============================
       VISIBILIDADE
    =============================== */

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !isHovering) {
            startAutoPlay();
          } else {
            stopAutoPlay();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(container);

    /* ===============================
       HOVER
    =============================== */

    container.addEventListener("mouseenter", () => {
      isHovering = true;
      stopAutoPlay();
    });

    container.addEventListener("mouseleave", () => {
      isHovering = false;
      startAutoPlay();
    });

    /* ===============================
       BOTÕES
    =============================== */

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        stopAutoPlay();

        if (isLandingPage && mediaQuery.matches) {
          moveThreeCardsNext();
        } else {
          moveOneCardNext();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        stopAutoPlay();

        if (isLandingPage && mediaQuery.matches) {
          moveThreeCardsPrev();
        } else {
          moveOneCardPrev();
        }
      });
    }
  });
}
