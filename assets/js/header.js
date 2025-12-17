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

// Espera 2 segundos (2000ms) para começar a reprodução do video de capa
window.addEventListener("load", function () {
  const video = document.querySelector(".wp-block-cover__video-background");
  if (video) {
    video.pause(); // Garante que o vídeo não comece automaticamente

    setTimeout(() => {
      video.play().catch((err) => {
        console.warn("Erro ao tentar tocar o vídeo:", err);
      });
    }, 2000);
  }
});
// Espera 2 segundos (2000ms) para começar a reprodução do video de capa

// remove os cards fixos ao chear no fundo da páina
document.addEventListener("scroll", () => {
  const elementos = document.querySelectorAll(
    ".ppr-home-banner-cards, .ppr-home-banner-cards.only-mobile"
  );
  if (!elementos.length) return;

  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  const noFinal = scrollTop + windowHeight >= documentHeight - 10;

  elementos.forEach((el) => {
    if (noFinal) {
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
    } else {
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
    }
  });
});
// remove os cards fixos ao chear no fundo da páina

// Adiciona conteúdo customizado ao modal do menu no header
document.addEventListener("DOMContentLoaded", function() {
    // 1. Seleciona o container de conteúdo dentro do modal
    const targetContainer = document.getElementById("modal-1-content");

    // Previne erros caso o menu não exista na página
    if (!targetContainer) return;

    // 2. O seu HTML para inserção
    // NOTA: Adicionei uma div wrapper 'custom-menu-footer' para facilitar o espaçamento
    // NOTA IMPORTANTE: Ajustei os caminhos das imagens (src) para começarem com "/"
    // Isso evita erros 404 quando o usuário estiver em subpáginas.
    const customContent = `
    <div class="custom-menu-footer" style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.1);">
        <div class="wp-block-group is-content-justification-right is-nowrap is-layout-flex wp-container-core-group-is-layout-6c1bb23e wp-block-group-is-layout-flex">
            <div class="wp-block-columns is-not-stacked-on-mobile is-layout-flex wp-container-core-columns-is-layout-658170e2 wp-block-columns-is-layout-flex">
                <div class="wp-block-column is-vertically-aligned-center is-layout-flow wp-block-column-is-layout-flow" style="flex-basis:30px">
                    <figure class="wp-block-image size-full is-resized" style="margin-top:0;margin-bottom:0">
                        <a href="https://wa.me/18337776634" target="_blank" rel=" noreferrer noopener">
                            <img decoding="async" src="/wp-content/themes/ppr-fse-theme/assets/img/whatsapp.png" alt="whatsapp icon" class="wp-image-8621" style="width:auto;height:30px">
                        </a>
                    </figure>
                </div>
                <div class="wp-block-column is-vertically-aligned-center is-layout-flow wp-block-column-is-layout-flow" style="flex-basis:30px">
                    <figure class="wp-block-image size-full is-resized">
                        <a href="sms:8337776634">
                            <img decoding="async" src="/wp-content/themes/ppr-fse-theme/assets/img/sms.png" alt="sms icon" class="wp-image-8620" style="width:auto;height:30px">
                        </a>
                    </figure>
                </div>
            </div>

            <div class="wp-block-columns is-not-stacked-on-mobile is-layout-flex wp-container-core-columns-is-layout-658170e2 wp-block-columns-is-layout-flex">
                <div class="wp-block-column is-vertically-aligned-center is-layout-flow wp-block-column-is-layout-flow" style="flex-basis:200px">
                    <div class="wp-block-group has-ppr-white-color has-text-color has-link-color wp-elements-3d689bdc1918f1bc1c9926f33945708a is-horizontal is-content-justification-space-between is-layout-flex wp-container-core-group-is-layout-553e579b wp-block-group-is-layout-flex">
                        <div class="wp-block-group ppr-header-phone-border is-layout-constrained wp-container-core-group-is-layout-486bf6fb wp-block-group-is-layout-constrained" style="border-radius:6px;padding-right:0px">
                            <figure class="wp-block-image size-full is-resized has-custom-border ppr-header-phone-border" style="margin-right:0px">
                                <a href="tel:8337776634">
                                    <img decoding="async" src="/wp-content/themes/ppr-fse-theme/assets/img/call-header.png" alt="''" class="wp-image-8551" style="border-radius:6px;width:auto;height:30px">
                                </a>
                            </figure>
                        </div>
                        <div class="wp-block-group ppr-header-phone-number has-border-color is-layout-constrained wp-container-core-group-is-layout-18b26d30 wp-block-group-is-layout-constrained" style="border-color:#FFFFFF;border-width:1px;border-radius:10px;padding-top:var(--wp--preset--spacing--20);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--20);padding-left:var(--wp--preset--spacing--50)">
                            <p class="wp-block-paragraph"><a href="tel:8337776634">(833) 777-6634</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    // 3. Injeta o HTML logo antes do fechamento da div de conteúdo (após o <ul>)
    targetContainer.insertAdjacentHTML('afterend', customContent);
});
// Adiciona conteúdo customizado ao modal do menu no header