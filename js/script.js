document.addEventListener('DOMContentLoaded', function() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevButton = document.querySelector('.carousel-control.prev');
    const nextButton = document.querySelector('.carousel-control.next');
    
    let currentIndex = 0;
    const slideInterval = 3500; // Autoplay cada 3.5 segundos (puedes ajustar a 3000 o 4000)
    let autoPlayTimer;

    function goToSlide(index) {
        // Ajusta el índice para que sea cíclico
        if (index < 0) {
            index = slides.length - 1; // Va al último slide si se intenta ir antes del primero
        } else if (index >= slides.length) {
            index = 0; // Va al primer slide si se intenta ir después del último
        }
        
        currentIndex = index;
        // Calcula el desplazamiento en porcentaje. Cada slide es el 100% del ancho.
        const offset = currentIndex * -100; 
        carouselWrapper.style.transform = `translateX(${offset}%)`;
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function startAutoPlay() {
        // Limpia cualquier timer existente para evitar duplicados
        clearInterval(autoPlayTimer);
        // Inicia un nuevo timer
        autoPlayTimer = setInterval(nextSlide, slideInterval);
    }

    // --- Event Listeners para los botones ---
    
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            nextSlide();
            startAutoPlay(); // Reinicia el timer al hacer clic en el botón
        });
    }

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            prevSlide();
            startAutoPlay(); // Reinicia el timer al hacer clic en el botón
        });
    }

    // --- Inicialización del carrusel ---
    
    // Verifica que existan slides antes de intentar hacer algo
    if (slides.length > 0) {
        // Asegura que el primer slide se muestre correctamente al cargar la página
        goToSlide(0); 
        // Inicia el carrusel automático
        startAutoPlay();
    }
});

// --- Lógica General del Sitio (del index.html) ---
document.addEventListener('DOMContentLoaded', function() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevButton = document.querySelector('.carousel-control.prev');
    const nextButton = document.querySelector('.carousel-control.next');
    
    let currentIndex = 0;
    const slideInterval = 3500; 
    let autoPlayTimer;

    function goToSlide(index) {
        if (index < 0) {
            index = slides.length - 1; 
        } else if (index >= slides.length) {
            index = 0; 
        }
        currentIndex = index;
        const offset = currentIndex * -100; 
        carouselWrapper.style.transform = `translateX(${offset}%)`;
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function startAutoPlay() {
        clearInterval(autoPlayTimer);
        autoPlayTimer = setInterval(nextSlide, slideInterval);
    }

    if (nextButton) {
        nextButton.addEventListener('click', () => {
            nextSlide();
            startAutoPlay(); 
        });
    }

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            prevSlide();
            startAutoPlay(); 
        });
    }

    if (slides.length > 0) {
        goToSlide(0); 
        startAutoPlay();
    }

    // --- Lógica del Carrito (Aplicable a todas las páginas) ---
    let cartItems = []; // Array para almacenar los items del carrito
    const cartIcon = document.querySelector('.cart-icon');
    const addToCartPopup = document.getElementById('addToCartPopup');

    // Función para actualizar el ícono del carrito con un badge
    function updateCartIconBadge() {
        if (cartItems.length > 0 && cartIcon) {
            cartIcon.classList.add('added-item');
        } else if (cartIcon) {
            cartIcon.classList.remove('added-item');
        }
    }

    // Función para mostrar la ventana emergente de "Agregado con éxito"
    function showAddToCartPopup() {
        if (addToCartPopup) {
            addToCartPopup.classList.add('show');
            // Ocultar el popup después de unos segundos
            setTimeout(() => {
                addToCartPopup.classList.remove('show');
            }, 3000); // Mostrar por 3 segundos
        }
    }

    // Exponer funciones necesarias para otras páginas (como eyes.js)
    window.updateCart = function(item) {
        const existingItemIndex = cartItems.findIndex(cartItem => cartItem.id === item.id);
        if (existingItemIndex > -1) {
            cartItems[existingItemIndex].quantity += item.quantity;
        } else {
            cartItems.push(item);
        }
        console.log("Carrito actualizado:", cartItems); // Para depuración
        updateCartIconBadge();
        showAddToCartPopup();
    };

    // Inicializar el estado del ícono del carrito al cargar la página
    updateCartIconBadge();

}); // Fin del DOMContentLoaded
 

// --- Lógica General del Sitio (continuación) ---

// Variables globales para el carrito (ya definidas en el script anterior)
// let cartItems = []; 
// const cartIcon = document.querySelector('.cart-icon');
// const addToCartPopup = document.getElementById('addToCartPopup');

// Función para obtener el carrito desde localStorage (si existe)
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('njBeautyCart');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
    }
    updateCartIconBadge(); // Actualiza el ícono al cargar
    // Si estamos en la página del carrito, renderiza los items
    if (document.getElementById('cart-items-list')) {
        renderCartItems();
        updateCartSummary();
    }
}

// Función para guardar el carrito en localStorage
function saveCartToLocalStorage() {
    localStorage.setItem('njBeautyCart', JSON.stringify(cartItems));
}

// Llama a loadCartFromLocalStorage cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // ... (código del carrusel y otras funciones generales) ...

    // --- Lógica del Carrito (Aplicable a todas las páginas) ---
    let cartItems = []; // Asegúrate que cartItems esté definida globalmente o aquí
    const cartIcon = document.querySelector('.cart-icon');
    const addToCartPopup = document.getElementById('addToCartPopup');

    // Inicializar el carrito al cargar la página
    loadCartFromLocalStorage();

    // Función para actualizar el ícono del carrito con un badge
    function updateCartIconBadge() {
        if (cartItems.length > 0 && cartIcon) {
            cartIcon.classList.add('added-item');
        } else if (cartIcon) {
            cartIcon.classList.remove('added-item');
        }
    }

    // Función para mostrar la ventana emergente de "Agregado con éxito"
    function showAddToCartPopup() {
        if (addToCartPopup) {
            addToCartPopup.classList.add('show');
            setTimeout(() => {
                addToCartPopup.classList.remove('show');
            }, 3000); 
        }
    }
    
    // Función para añadir/actualizar un item en el carrito
    window.updateCart = function(item) {
        const existingItemIndex = cartItems.findIndex(cartItem => cartItem.id === item.id && cartItem.selectedColor === item.selectedColor);
        
        if (existingItemIndex > -1) {
            // Si el item y color ya existen, actualiza la cantidad
            cartItems[existingItemIndex].quantity += item.quantity;
        } else {
            // Si es un item nuevo o un color diferente, añádelo
            cartItems.push(item);
        }
        saveCartToLocalStorage(); // Guarda el carrito en localStorage
        updateCartIconBadge();
        showAddToCartPopup();
        // Si estamos en la página del carrito, actualiza la vista
        if (document.getElementById('cart-items-list')) {
            renderCartItems();
            updateCartSummary();
        }
    };

    // --- Funciones específicas para la página del carrito (cart.html) ---
    const cartItemsList = document.getElementById('cart-items-list');
    const cartSubtotalSpan = document.getElementById('cart-subtotal');
    const cartShippingSpan = document.getElementById('cart-shipping');
    const cartTotalSpan = document.getElementById('cart-total');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const checkoutButton = document.getElementById('checkout-button');

    // Renderizar los items del carrito en la página
    function renderCartItems() {
        if (!cartItemsList) return; // Si no estamos en la página del carrito

        cartItemsList.innerHTML = ''; // Limpiar lista actual

        if (cartItems.length === 0) {
            if (emptyCartMessage) emptyCartMessage.style.display = 'block';
            if (checkoutButton) checkoutButton.style.display = 'none'; // Ocultar botón de pago si está vacío
            return;
        } else {
            if (emptyCartMessage) emptyCartMessage.style.display = 'none';
             if (checkoutButton) checkoutButton.style.display = 'block'; // Mostrar botón de pago si hay items
        }

        cartItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.setAttribute('data-id', item.id);
            itemElement.setAttribute('data-color', item.selectedColor);

            // Obtener los datos del producto para mostrar imagen, nombre, etc.
            // Esto requiere tener acceso a los datos de los productos o buscar la info.
            // Por ahora, usamos la URL de la imagen y los datos del `item`.
            const productDetails = getProductDetails(item.id); // Función auxiliar para obtener detalles
            const imageUrl = productDetails ? productDetails.imageUrl : 'https://via.placeholder.com/80x80?text=No+Img';

            itemElement.innerHTML = `
                <img src="${imageUrl}" alt="${item.name}">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <span class="cart-item-color">Color: ${item.selectedColor || 'N/A'}</span>
                    <div class="cart-quantity-selector">
                        <button class="decrement-qty-cart" data-id="${item.id}" data-color="${item.selectedColor || 'N/A'}">-</button>
                        <input type="number" value="${item.quantity}" min="1" readonly>
                        <button class="increment-qty-cart" data-id="${item.id}" data-color="${item.selectedColor || 'N/A'}">+</button>
                    </div>
                </div>
                <span class="cart-item-total-price">$${(item.price * item.quantity).toFixed(2)}</span>
                <button class="remove-item-btn" data-id="${item.id}" data-color="${item.selectedColor || 'N/A'}" aria-label="Eliminar item">&times;</button>
            `;
            cartItemsList.appendChild(itemElement);
        });

        // Añadir event listeners para los botones de cantidad y eliminar
        addCartItemEventListeners();
    }

    // Actualizar el subtotal y total del carrito
    function updateCartSummary() {
        let subtotal = 0;
        cartItems.forEach(item => {
            subtotal += item.price * item.quantity;
        });

        const shippingCost = 5.00; // Costo de envío fijo por ahora
        const total = subtotal + shippingCost;

        if (cartSubtotalSpan) cartSubtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
        if (cartShippingSpan) cartShippingSpan.textContent = `$${shippingCost.toFixed(2)}`;
        if (cartTotalSpan) cartTotalSpan.textContent = `$${total.toFixed(2)}`;
    }

    // Manejar cambios de cantidad y eliminación de items
    function addCartItemEventListeners() {
        document.querySelectorAll('.increment-qty-cart, .decrement-qty-cart').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                const itemColor = this.getAttribute('data-color');
                const quantityInput = this.parentNode.querySelector('input[type="number"]');
                let currentQuantity = parseInt(quantityInput.value);

                if (this.classList.contains('increment-qty-cart')) {
                    currentQuantity++;
                } else if (this.classList.contains('decrement-qty-cart') && currentQuantity > 1) {
                    currentQuantity--;
                }
                
                // Actualizar la cantidad en el array cartItems
                const itemIndex = cartItems.findIndex(item => item.id === itemId && item.selectedColor === itemColor);
                if (itemIndex > -1) {
                    cartItems[itemIndex].quantity = currentQuantity;
                    // Actualizar el input y el total del item en la UI
                    quantityInput.value = currentQuantity;
                    this.parentNode.parentNode.querySelector('.cart-item-total-price').textContent = `$${(cartItems[itemIndex].price * currentQuantity).toFixed(2)}`;
                }

                saveCartToLocalStorage();
                updateCartSummary();
            });
        });

        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = this.getAttribute('data-id');
                const itemColor = this.getAttribute('data-color');
                
                // Filtrar el item para eliminarlo del array
                cartItems = cartItems.filter(item => !(item.id === itemId && item.selectedColor === itemColor));
                
                saveCartToLocalStorage();
                renderCartItems(); // Re-renderizar la lista
                updateCartSummary();
                updateCartIconBadge(); // Actualizar el badge si el carrito queda vacío
            });
        });
    }
    
    // Event listener para el botón de checkout
    if (checkoutButton) {
        checkoutButton.addEventListener('click', () => {
            alert("¡Gracias por tu compra! (Esta es una simulación de pago)");
            // Aquí iría la lógica real de pago o redirección
            cartItems = []; // Vaciar el carrito después del pago simulado
            saveCartToLocalStorage();
            renderCartItems();
            updateCartSummary();
            updateCartIconBadge();
        });
    }

    // Llamar a renderCartItems si estamos en la página del carrito
    if (document.getElementById('cart-items-list')) {
        renderCartItems();
        updateCartSummary();
    }

}); // Fin del DOMContentLoaded

// --- Función auxiliar para obtener detalles del producto (necesaria para renderizar en cart.html) ---
// Esta función debería idealmente acceder a una fuente de datos real o usar los datos que ya están en `productsData` si estuviera disponible globalmente.
// Como `productsData` está en eyes.js, necesitaremos hacerla global o pasarla. Por simplicidad, simularemos aquí.
function getProductDetails(productId) {
    // Simulación de datos de productos (debería ser la misma fuente que en eyes.js)
    const allProducts = {
        prod1: { name: 'Sombra Sparkle', price: 15.00, imageUrl: 'https://via.placeholder.com/80x80/f8bbd0/c2185b?text=Sombra+Sparkle' },
        prod2: { name: 'Delineador Preciso', price: 12.50, imageUrl: 'https://via.placeholder.com/80x80/fce4ec/880e4f?text=Delineador+Preciso' },
        prod3: { name: 'Mascara Volumen Máximo', price: 18.00, imageUrl: 'https://via.placeholder.com/80x80/ffebee/d81b60?text=Mascara+Volumen' },
        prod4: { name: 'Gel Definidor Cejas', price: 14.00, imageUrl: 'https://via.placeholder.com/80x80/f8bbd0/c2185b?text=Gel+Cejas' },
        prod5: { name: 'Sombra Líquida Metálica', price: 16.50, imageUrl: 'https://via.placeholder.com/80x80/fce4ec/880e4f?text=Sombra+Líquida+Metálica' },
        prod6: { name: 'Lápiz Kajal Intenso', price: 11.00, imageUrl: 'https://via.placeholder.com/80x80/ffebee/d81b60?text=Lápiz+Kajal' },
        prod7: { name: 'Corrector Iluminador', price: 17.00, imageUrl: 'https://via.placeholder.com/80x80/f8bbd0/c2185b?text=Corrector+Iluminador' },
        prod8: { name: 'Primer para Ojos', price: 13.50, imageUrl: 'https://via.placeholder.com/80x80/fce4ec/880e4f?text=Primer+Ojos' },
        prod9: { name: 'Delineador en Gel', price: 14.50, imageUrl: 'https://via.placeholder.com/80x80/ffebee/d81b60?text=Delineador+Gel' },
        prod10: { name: 'Iluminador Lagrimal', price: 13.00, imageUrl: 'https://via.placeholder.com/80x80/f8bbd0/c2185b?text=Iluminador+Lagrimal' },
        prod11: { name: 'Pestañas Postizas Naturales', price: 10.00, imageUrl: 'https://via.placeholder.com/80x80/fce4ec/880e4f?text=Pestañas+Postizas' },
        prod12: { name: 'Desmaquillante Bifásico Ojos', price: 19.00, imageUrl: 'https://via.placeholder.com/80x80/ffebee/d81b60?text=Desmaquillante+Ojos' }
    };
    return allProducts[productId] || null;
}
