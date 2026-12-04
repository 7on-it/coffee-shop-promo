
/* ===== lightbox.js — просмотр фото блюд ===== */

(function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const imgEl = document.getElementById('lightboxImg');
    const captionEl = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    if (!imgEl || !captionEl || !closeBtn || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    let previousFocus = null;

    // Получаем актуальный список карточек
    function getCards() {
        return Array.from(document.querySelectorAll('.menu-card'));
    }

    // Показываем выбранную карточку
    function render(index) {
        const cards = getCards();
        if (!cards.length) return;
    
        currentIndex = (index + cards.length) % cards.length;
    
        const card = cards[currentIndex];
        const image = card.querySelector('.menu-card__img img');
    
        if (image) {
            imgEl.src = image.src;
            imgEl.alt = card.dataset.name || 'Фотография напитка';
        } else {
            imgEl.removeAttribute('src');
            imgEl.alt = '';
        }
    
        captionEl.textContent = card.dataset.name || '';
    }

    // Открываем просмотр
    function open(card) {
        const cards = getCards();
        const index = cards.indexOf(card);

        if (index === -1) return;

        previousFocus = card;
        render(index);

        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        closeBtn.focus();
    }

    // Закрываем просмотр
    function close() {
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');

        if (previousFocus) {
            previousFocus.focus();
            previousFocus = null;
        }
    }

    // Следующая карточка
    function next() {
        render(currentIndex + 1);
    }

    // Предыдущая карточка
    function prev() {
        render(currentIndex - 1);
    }

    // Открытие карточки мышью
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.menu-card');

        if (card) open(card);
    });

    // Открытие карточки клавиатурой
    document.addEventListener('keydown', (e) => {
        const card = e.target.closest('.menu-card');

        if (card && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            open(card);
            return;
        }

        if (!lightbox.classList.contains('is-open')) return;

        if (e.key === 'Escape') {
            close();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            next();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
        }
    });

    // Кнопки управления
    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    // Клик по затемнённому фону закрывает просмотр
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
    });
})();
