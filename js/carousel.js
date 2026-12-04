
/* ===== carousel.js — карусель хитов на главной ===== */

(function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (!track || !prevBtn || !nextBtn) return;

    // Загружаем данные напитков из JSON
    async function loadProducts() {
        try {
            const response = await fetch('data/products.json');

            if (!response.ok) {
                throw new Error('Не удалось загрузить данные напитков');
            }

            const data = await response.json();

            // Оставляем только напитки для карусели
            const drinks = data.products.filter((product) => product.featured);

            // Создаём карточки напитков
            drinks.forEach((drink) => {
                const card = document.createElement('div');
                card.className = 'carousel__card';

                const image = document.createElement('div');
                image.className = 'carousel__image';
                
                const img = document.createElement('img');
                img.src = drink.image;
                img.alt = drink.name;
                img.loading = 'lazy';
                
                img.addEventListener('error', () => {
                    image.textContent = drink.emoji;
                }, { once: true });
                
                image.appendChild(img);

                const name = document.createElement('div');
                name.className = 'carousel__name';
                name.textContent = drink.name;

                const price = document.createElement('div');
                price.className = 'carousel__price';
                price.textContent = window.formatPrice(drink.price);

                card.append(image, name, price);
                track.appendChild(card);
            });

        } catch (error) {
            console.error('Ошибка загрузки напитков:', error);
            track.textContent = 'Не удалось загрузить напитки.';
        }
    }

    // Прокрутка на ширину одной карточки + расстояние между карточками
    function scrollStep() {
        const card = track.querySelector('.carousel__card');

        if (!card) return 0;

        const gap = parseInt(getComputedStyle(track).gap) || 0;
        return card.offsetWidth + gap;
    }

    // Управление кнопками
    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    });

    // Управление с клавиатуры
    track.setAttribute('tabindex', '0');

    track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
        }
    });

    // Автопрокрутка каждые 4 секунды
    let autoId = setInterval(() => {
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
        }
    }, 4000);

    // Останавливаем автопрокрутку при наведении мыши
    track.addEventListener('mouseenter', () => {
        clearInterval(autoId);
    });

    track.addEventListener('mouseleave', () => {
        if (!autoId) return;

        clearInterval(autoId);

        autoId = setInterval(() => {
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
            }
        }, 4000);
    });

    // Запускаем загрузку данных
    loadProducts();
})();
