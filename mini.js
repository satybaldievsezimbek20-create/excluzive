let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

const cartModal = document.getElementById('cart-modal');
const cartItemsList = document.getElementById('cart-items-list');
const korzinaIcon = document.getElementById('open-cart');
const toastNotification = document.getElementById('toast-notification');

function formatPrice(price) {
    return `$ ${price.toLocaleString('en-US')}`; 
}


function showToast(message) {
    toastNotification.textContent = message;
    toastNotification.classList.add('show');
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 3000); 
}

function toggleCart() {
    cartModal.classList.toggle('open');
    if (cartModal.classList.contains('open')) {
        renderCart(); 
    }
}
function handleAddToCart(event) {
    const button = event.target;
    if (!button.classList.contains('add-to-cart')) return; 
    const item = {
        name: button.getAttribute('data-name'),
        price: parseInt(button.getAttribute('data-price')), 
        priceText: button.getAttribute('data-price-text'),
        img: button.getAttribute('data-img'),
        id: Date.now() 
    };

    cart.push(item);
    // Сохраняем в localStorage
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    
    showToast(`${item.name}` );
    
    // Если корзина открыта, обновляем ее
    if (cartModal.classList.contains('open')) {
        renderCart();
    }
}


function removeItem(itemId) {
    cart = cart.filter(item => item.id !== itemId); 
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    renderCart();
}


function clearCart() {
    localStorage.removeItem('shoppingCart');
    cart = [];
    renderCart();
    cartModal.classList.remove('open'); 
}

/**
 * Отрисовывает содержимое корзины в модальном окне
 */
function renderCart() {
    cartItemsList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="text-center text-gray-500 mt-4">Корзина пуста.</p>';
    } else {
        cart.forEach(item => {
            total += item.price; 

            const div = document.createElement('div');
            div.classList.add('cart-item-display');
            
            div.innerHTML = `
                <img src="${item.img}" onerror="this.onerror=null; this.src='https://placehold.co/60x60?text=?';" alt="${item.name}">
                <div class="info">
                    <p class="font-semibold">${item.name}</p>
                    <p class="text-sm text-red-600">${item.priceText}</p>
                </div>
                <button onclick="removeItem(${item.id})" class="remove-btn">✕</button>
            `;
            cartItemsList.appendChild(div);
        });
    }
    
    document.getElementById('cart-total').textContent = formatPrice(total);
}

// --- ОБРАБОТЧИКИ СОБЫТИЙ ---

// 1. Обработчик для всех кликов по кнопкам "Добавить в корзину"
document.addEventListener('click', handleAddToCart);

// 2. Открытие/закрытие корзины по клику на иконку
korzinaIcon.addEventListener('click', toggleCart);

// 3. Делаем функции доступными глобально для HTML (для кнопок в модальном окне)
window.removeItem = removeItem;
window.clearCart = clearCart;
window.toggleCart = toggleCart;