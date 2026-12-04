/* ===== menu.js — загрузка меню из JSON ===== */

(function initMenu() {
    const grids = document.querySelectorAll('.menu-grid[data-category]');

    if (!grids.length) return;

    // Форматирование цены
    function formatPrice(price) {
        return `${price.toLocaleString('ru-RU')} ₽`;
    }

    // Создание карточки
    function createCard(product) {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.dataset.img = product.id;
        card.dataset.name = product.name;
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Открыть: ${product.name}`);
    
        const image = document.createElement('div');
        image.className = 'menu-card__img';
    
        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        img.loading = 'lazy';
    
        img.addEventListener('error', () => {
            image.textContent = product.emoji;
        }, { once: true });
    
        image.appendChild(img);
    
        const title = document.createElement('h3');
        title.textContent = product.name;
    
        const price = document.createElement('p');
        price.textContent = formatPrice(product.price);
    
        card.append(image, title, price);
        return card;
    }

    // Загрузка данных
    async function loadMenu() {
        try {
            const response = await fetch('data/products.json');

            if (!response.ok) {
                throw new Error(`Ошибка загрузки: ${response.status}`);
            }

            const data = await response.json();

            grids.forEach((grid) => {
                const category = grid.dataset.category;

                const products = data.products.filter((product) => {
                    return product.category === category && product.showInMenu;
                });

                grid.replaceChildren();

                products.forEach((product) => {
                    grid.appendChild(createCard(product));
                });

                if (!products.length) {
                    grid.textContent = 'В этой категории пока нет товаров.';
                }
            });

        } catch (error) {
            console.error('Ошибка загрузки меню:', error);

            grids.forEach((grid) => {
                grid.textContent = 'Не удалось загрузить меню. Попробуйте обновить страницу.';
            });
        }
    }

    loadMenu();
})();
