document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.limit-items').forEach(container => {
    if (container.children.length <= 4) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'limit-items__toggle';
    button.textContent = 'Show More';

    container.after(button);

    button.addEventListener('click', () => {
      container.classList.add('is-open');
      button.remove();
    });
  });
});