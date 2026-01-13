document.addEventListener('DOMContentLoaded', () => {
  initLimitItems('.limit-items', 'limit-items__toggle', 'Show More');
  initLimitItems('.limit-items-faq', 'limit-items-faq__toggle', 'Show More Questions');
});

/**
 * Limita itens e exibe botão "Show More"
 */
function initLimitItems(containerSelector, buttonClass, buttonText) {
  document.querySelectorAll(containerSelector).forEach(container => {
    if (container.children.length <= 4) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = buttonClass;
    button.textContent = buttonText;

    container.after(button);

    button.addEventListener('click', () => {
      container.classList.add('is-open');
      button.remove();
    });
  });
}

/**
 * Função exibir texto no mobile
 */
document.addEventListener('DOMContentLoaded', () => {
  const MOBILE_MAX = 768;

  const initReadMore = () => {
    if (window.innerWidth > MOBILE_MAX) return;

    const blocks = document.querySelectorAll('.mobile-read-more');

    blocks.forEach(block => {
      if (block.dataset.readMoreInit) return;
      block.dataset.readMoreInit = 'true';

      block.classList.add('is-collapsed');

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'limit-items__toggle';
      button.textContent = 'Show More';

      const getExpandedHeight = () => {
        block.classList.remove('is-collapsed');
        block.classList.add('is-expanded');
        const height = block.scrollHeight;
        block.classList.remove('is-expanded');
        block.classList.add('is-collapsed');
        return height;
      };

      const collapsedHeight = block.clientHeight;
      const expandedHeight = getExpandedHeight();

      block.style.maxHeight = collapsedHeight + 'px';

      button.addEventListener('click', () => {
        const isOpening = block.classList.contains('is-collapsed');

        if (isOpening) {
          block.classList.remove('is-collapsed');
          block.classList.add('is-expanded');
          block.style.maxHeight = expandedHeight + 'px';
          button.textContent = 'Show Less';
        } else {
          block.style.maxHeight = collapsedHeight + 'px';
          button.textContent = 'Show More';

          block.addEventListener(
            'transitionend',
            () => {
              block.classList.remove('is-expanded');
              block.classList.add('is-collapsed');
            },
            { once: true }
          );
        }
      });

      block.after(button);
    });
  };

  const destroyReadMore = () => {
    document.querySelectorAll('.mobile-read-more').forEach(block => {
      const button = block.nextElementSibling;
      if (button?.classList.contains('limit-items__toggle')) {
        button.remove();
      }

      block.style.maxHeight = '';
      block.classList.remove('is-collapsed', 'is-expanded');
      delete block.dataset.readMoreInit;
    });
  };

  const handleResize = () => {
    if (window.innerWidth <= MOBILE_MAX) {
      initReadMore();
    } else {
      destroyReadMore();
    }
  };

  handleResize();
  window.addEventListener('resize', handleResize);
});