// --- Lógica Específica para la Página del Carrito (cart.html) ---

document.addEventListener('DOMContentLoaded', function() {

    // --- Reutilizamos las funciones y variables globales del script.js ---
    // Asegúrate de que `cartItems`, `updateCartIconBadge`, `saveCartToLocalStorage`, `loadCartFromLocalStorage`, `renderCartItems`, `updateCartSummary`, `addCartItemEventListeners`, `getProductDetails` estén accesibles.
    // Si no están definidas globalmente en script.js, necesitarás copiarlas o pasarlas.
    // Asumiendo que ya están accesibles desde script.js.

    // --- Inicialización de la Página del Carrito ---
    const cartItemsList = document.getElementById('cart-items-list');
    const cartSubtotalSpan = document.getElementById('cart-subtotal');
    const cartShippingSpan = document.getElementById('cart-shipping');
    const cartTotalSpan = document.getElementById('cart-total');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const checkoutButton = document.getElementById('checkout-button');
    const productModal = document.getElementById('productModal'); // Reutilizamos la modal
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn'); // Botón de la modal
    const modalProductColorSelect = document.getElementById('modalProductColorSelect'); // Selector de color
    const modalQuantityInput = document.getElementById('modalQuantity'); // Input de cantidad
    const modalProductName = document.getElementById('modalProductName'); // Nombre en modal
    const modalProductPrice = document.getElementById('modalProductPrice'); // Precio en modal
    const modalProductImage = document.getElementById('modalProductImage'); // Imagen en modal

    // Cargar items del carrito desde localStorage al iniciar la página
    loadCartFromLocalStorage(); // Ya está llamada en script.js, pero redundamos por si acaso

    // Renderizar los items del carrito si estamos en la página del carrito
    if (cartItemsList) {
        renderCartItems(); // Esta función debe estar definida y accesible
        updateCartSummary(); // Y esta también
    }

    // --- Lógica de los Botones de la Cuadrícula (para abrir la modal) ---
    const productItems = document.querySelectorAll('.product-item');

    // Event Listeners para los productos de la cuadrícula
    productItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Evitar que el clic en el botón 'Agregar al Carrito' dentro del hover abra la modal
            if (e.target.classList.contains('add-to-cart-btn')) {
                e.stopPropagation(); // Detiene la propagación del evento
                // Aquí podríamos llamar a la función para añadir al carrito directamente si no queremos abrir modal
                // const productId = this.dataset.id;
                // const productData = getProductDetails(productId); // Asume que getProductDetails está disponible
                // if (productData) {
                //     window.updateCart({ id: productId, name: productData.name, price: productData.price, quantity: 1, selectedColor: null });
                // }
                return; 
            }
            // Evitar que el clic en los botones de cantidad o eliminar dentro del hover abra la modal
            if (e.target.classList.contains('increment-qty-cart') || e.target.classList.contains('decrement-qty-cart') || e.target.classList.contains('remove-item-btn')) {
                e.stopPropagation();
                return;
            }

            openProductModal(this.dataset.id);
        });
    });

    // Función para abrir la modal con los detalles del producto
    function openProductModal(productId) {
        const productData = getProductDetails(productId); // Asume que getProductDetails está disponible globalmente
        
        if (!productData) return;

        modalProductName.textContent = productData.name;
        modalProductPrice.textContent = `$${productData.price.toFixed(2)}`;
        modalProductImage.src = productData.imageUrl;
        modalProductImage.alt = productData.name;
        
        // Limpiar y poblar el selector de color
        modalProductColorSelect.innerHTML = '';
        productData.colors.forEach(colorHex => {
            const colorName = getColorName(colorHex) || colorHex; // Función auxiliar para nombres de color
            const option = document.createElement('option');
            option.value = colorHex;
            option.textContent = colorName;
            option.style.backgroundColor = colorHex; // Estilo visual del color
            modalProductColorSelect.appendChild(option);
        });

        // Resetear cantidad y selector de color
        modalQuantityInput.value = 1;
        modalProductColorSelect.value = productData.colors[0]; // Seleccionar el primer color por defecto

        // Hacer la modal visible
        if (productModal) productModal.style.display = 'block';
    }

    // Función para cerrar la modal
    function closeProductModal() {
        if (productModal) productModal.style.display = 'none';
    }

    // Event Listeners para cerrar la modal
    if (closeButton) {
        closeButton.addEventListener('click', closeProductModal);
    }
    window.addEventListener('click', function(event) {
        if (event.target === productModal) {
            closeProductModal();
        }
    });

    // Event Listeners para los botones de cantidad en la modal
    if (decrementBtn && incrementBtn && modalQuantityInput) {
        decrementBtn.addEventListener('click', () => {
            let qty = parseInt(modalQuantityInput.value);
            if (qty > 1) {
                modalQuantityInput.value = qty - 1;
            }
        });
        incrementBtn.addEventListener('click', () => {
            let qty = parseInt(modalQuantityInput.value);
            modalQuantityInput.value = qty + 1;
        });
    }

    // Event Listener para el botón "Agregar al Carrito" en la modal
    if (modalAddToCartBtn) {
        modalAddToCartBtn.addEventListener('click', function() {
            const productId = productModal.querySelector('#modalProductName').dataset.productId || 'unknown'; // Necesitamos el ID del producto
            const productName = modalProductName.textContent;
            const productPrice = parseFloat(modalProductPrice.textContent.replace('$', ''));
            const quantity = parseInt(modalQuantityInput.value);
            const selectedColor = modalProductColorSelect.value;

            // Buscar el producto original para obtener su ID real si no está en la modal
            let actualProductId = productId;
            productItems.forEach(item => {
                if (item.querySelector('.product-name').textContent === productName) {
                    actualProductId = item.dataset.id;
                }
            });
            
            const itemToAdd = {
                id: actualProductId, // Usar el ID real del producto
                name: productName,
                price: productPrice,
                quantity: quantity,
                selectedColor: selectedColor
            };
            
            window.updateCart(itemToAdd); // Llamar a la función global updateCart
            closeProductModal(); // Cerrar la modal después de agregar
        });
    }
    
    // Función auxiliar para obtener el nombre del color (opcional)
    function getColorName(hexColor) {
        const colorMap = {
            '#e91e63': 'Rosa Intenso', '#f50057': 'Rosa Fucsia', '#ff80ab': 'Rosa Claro',
            '#000000': 'Negro', '#424242': 'Gris Oscuro',
            '#8d6e63': 'Marrón Claro', '#5d4037': 'Marrón Oscuro', '#3e2723': 'Marrón Café',
            '#b71c1c': 'Rojo Vino', '#fbc02d': 'Dorado', '#00bcd4': 'Turquesa',
            '#757575': 'Gris', '#c62828': 'Rojo',
            '#fce4ec': 'Rosa Pálido', '#f8bbd0': 'Rosa Pastel',
            '#fff9c4': 'Crema', '#e0e0e0': 'Gris Claro',
            '#4fc3f7': 'Azul Cielo'
        };
        return colorMap[hexColor.toLowerCase()] || hexColor; // Devuelve el nombre o el hex si no está mapeado
    }

}); // Fin del DOMContentLoaded de cart.js
