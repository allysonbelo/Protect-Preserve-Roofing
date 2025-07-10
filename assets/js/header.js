document.addEventListener('DOMContentLoaded', () => {
    const meuCabecalho = document.querySelector(".ppr-header");

    if (meuCabecalho) {
        const limiteScroll = 50;

        window.addEventListener('scroll', () => {
            if (window.scrollY > limiteScroll) {
                meuCabecalho.classList.add('scrolled');
            } else {
                meuCabecalho.classList.remove('scrolled');
            }
        });
    } else {
        console.error("Element With the class ppr-header not foud");
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Função para verificar se é um dispositivo móvel com base na largura da tela
    function isMobile() {
        return window.matchMedia("(max-width: 768px)").matches;
    }

    const submenuParents = document.querySelectorAll('.wp-block-navigation-item.has-child');

    submenuParents.forEach(parentItem => {
        const submenuToggleArea = parentItem.querySelector('.wp-block-navigation-item__content');
        const submenu = parentItem.querySelector('.wp-block-navigation__submenu-container');

        if (submenuToggleArea && submenu) {
            // Evita o comportamento padrão do link para submenus
            submenuToggleArea.addEventListener('click', (e) => {
                // Apenas em mobile, impede a navegação e alterna o submenu
                if (isMobile()) {
                    e.preventDefault(); // Impede que o link de nível superior navegue
                    parentItem.classList.toggle('submenu-open'); // Adiciona/remove a classe
                    submenu.style.display = parentItem.classList.contains('submenu-open') ? 'block' : 'none';
                }
                // Se não for mobile, o link se comportará normalmente (se tiver href)
            });

            // Ocultar submenus ao redimensionar de volta para desktop
            window.addEventListener('resize', () => {
                if (!isMobile()) {
                    parentItem.classList.remove('submenu-open');
                    submenu.style.display = ''; // Remove o estilo inline para que o CSS de desktop assuma
                }
            });

            // Garante que submenus estejam ocultos no carregamento se for mobile
            if (isMobile() && !parentItem.classList.contains('submenu-open')) {
                submenu.style.display = 'none';
            }
        }
    });
});

window.addEventListener('load', function () {
  const video = document.querySelector('.wp-block-cover__video-background');
  if (video) {
    video.pause(); // Garante que o vídeo não comece automaticamente

    // Espera 2 segundos (2000ms) para começar a reprodução
    setTimeout(() => {
      video.play().catch((err) => {
        console.warn('Erro ao tentar tocar o vídeo:', err);
      });
    }, 2000);
  }
});
