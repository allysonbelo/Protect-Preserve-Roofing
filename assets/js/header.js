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