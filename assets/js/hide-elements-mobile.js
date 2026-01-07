document.addEventListener('DOMContentLoaded', () => {
  initLimitItems('.limit-items', 'limit-items__toggle');
  initLimitItems('.limit-items-faq', 'limit-items-faq__toggle');
});

function initLimitItems(containerSelector, buttonClass) {
  document.querySelectorAll(containerSelector).forEach(container => {
    if (container.children.length <= 4) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = buttonClass;
    button.textContent = 'Show More';

    container.after(button);

    button.addEventListener('click', () => {
      container.classList.add('is-open');
      button.remove();
    });
  });
}
