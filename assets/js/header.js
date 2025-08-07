document.addEventListener("DOMContentLoaded", () => {
  const meuCabecalho = document.querySelector(".ppr-header");

  if (meuCabecalho) {
    const limiteScroll = 50;

    window.addEventListener("scroll", () => {
      if (window.scrollY > limiteScroll) {
        meuCabecalho.classList.add("scrolled");
      } else {
        meuCabecalho.classList.remove("scrolled");
      }
    });
  } else {
    console.error("Element With the class ppr-header not foud");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // Função para verificar se é um dispositivo móvel com base na largura da tela
  function isMobile() {
    return window.matchMedia("(max-width: 768px)").matches;
  }

  const submenuParents = document.querySelectorAll(
    ".wp-block-navigation-item.has-child"
  );

  submenuParents.forEach((parentItem) => {
    const submenuToggleArea = parentItem.querySelector(
      ".wp-block-navigation-item__content"
    );
    const submenu = parentItem.querySelector(
      ".wp-block-navigation__submenu-container"
    );

    if (submenuToggleArea && submenu) {
      // Evita o comportamento padrão do link para submenus
      submenuToggleArea.addEventListener("click", (e) => {
        // Apenas em mobile, impede a navegação e alterna o submenu
        if (isMobile()) {
          e.preventDefault(); // Impede que o link de nível superior navegue
          parentItem.classList.toggle("submenu-open"); // Adiciona/remove a classe
          submenu.style.display = parentItem.classList.contains("submenu-open")
            ? "block"
            : "none";
        }
        // Se não for mobile, o link se comportará normalmente (se tiver href)
      });

      // Ocultar submenus ao redimensionar de volta para desktop
      window.addEventListener("resize", () => {
        if (!isMobile()) {
          parentItem.classList.remove("submenu-open");
          submenu.style.display = ""; // Remove o estilo inline para que o CSS de desktop assuma
        }
      });

      // Garante que submenus estejam ocultos no carregamento se for mobile
      if (isMobile() && !parentItem.classList.contains("submenu-open")) {
        submenu.style.display = "none";
      }
    }
  });
});

window.addEventListener("load", function () {
  const video = document.querySelector(".wp-block-cover__video-background");
  if (video) {
    video.pause(); // Garante que o vídeo não comece automaticamente

    // Espera 2 segundos (2000ms) para começar a reprodução
    setTimeout(() => {
      video.play().catch((err) => {
        console.warn("Erro ao tentar tocar o vídeo:", err);
      });
    }, 2000);
  }
});

// cards de reviews
const container = document.querySelector(".ppr-container-cards");
if (container) {
  document.addEventListener("DOMContentLoaded", function () {
    const nextBtn = document.querySelector(".ppr-next-btn");
    const prevBtn = document.querySelector(".ppr-prev-btn");

    nextBtn.addEventListener("click", function () {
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
    });

    prevBtn.addEventListener("click", function () {
      const cards = container.querySelectorAll(".ppr-container-cards-card");
      if (cards.length > 0) {
        const lastCard = cards[cards.length - 1];
        lastCard.classList.add("fade-in");
        container.insertBefore(lastCard, cards[0]);

        setTimeout(() => {
          lastCard.classList.remove("fade-in");
        }, 500);
      }
    });
  });
}
// cards de reviews

document.addEventListener("DOMContentLoaded", function () {
  const priceInputs = document.querySelectorAll(
    ".ppr-minimum-price input, .ppr-maximum-price input"
  );

  function hidePrices() {
    priceInputs.forEach((input) => (input.style.display = "none"));
  }

  function showPrices() {
    priceInputs.forEach((input) => (input.style.display = "block"));
  }

  // Esconde no carregamento inicial
  hidePrices();

  // Evento de clique no botão personalizado
  document.addEventListener("click", function (event) {
    if (event.target.closest(".ppr-custom-btn-calc")) {
      const name = document.querySelector(".ppr-calc-name input");
      const email = document.querySelector(".ppr-calc-email input");
      const phone = document.querySelector(".ppr-calc-phone input");

      const isNameValid = name && name.value.trim().length > 1;
      const isEmailValid =
        email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const isPhoneValid = phone && phone.value.trim().length >= 8;

      if (isNameValid && isEmailValid && isPhoneValid) {
        showPrices();
        console.log("Campos validados e preços exibidos.");
      } else {
        console.log(
          "Preencha corretamente os campos antes de mostrar os preços."
        );
        alert(
          "Por favor, preencha corretamente todos os campos antes de continuar."
        );
      }
    }
  });

  // Quando o Forminator concluir o envio, mostra os preços novamente
  document.addEventListener("forminator:form:submit:success", function () {
    showPrices();
    console.log("Envio concluído — preços mostrados novamente.");
  });
});

// faq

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

// faq

// play videos

document.querySelectorAll('.custom-video-container').forEach(container => {
  const video = container.querySelector('figure video');
  const button = container.querySelector('.play-btn');

  if (video && button) {
    // botão play
    button.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        button.style.display = 'none';
      }
    });

    // toggle ao clicar no vídeo
    video.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        button.style.display = 'none';
      } else {
        video.pause();
        button.style.display = 'block';
      }
    });

    // ao terminar, mostra botão
    video.addEventListener('ended', () => {
      button.style.display = 'block';
    });
  }
});


// play videos
