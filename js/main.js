document.addEventListener('DOMContentLoaded', function() {

    // --- Lógica del Carrusel de Ojos (si hubiera uno específico aquí) ---
    // En este caso, no hay carrusel específico, así que dejamos esto vacío o lo eliminamos.

    // --- Lógica de la Cuadrícula de Productos (Eyes Page) ---

    const productItems = document.querySelectorAll('.product-item');
    const modal = document.getElementById('productModal');
    const closeButton = document.querySelector('.modal .close-button');
    const modalProductImage = document.getElementById('modalProductImage');
    const modalProductName = document.getElementById('modalProductName');
    const modalProductPrice = document.getElementById('modalProductPrice');
    const modalProductColorSelect = document.getElementById('modalProductColorSelect');
    const modalQuantityInput = document.getElementById('modalQuantity');
    const decrementBtn = document.getElementById('decrementQuantity');
    const incrementBtn = document.getElementById('incrementQuantity');
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');

    // Datos de los productos (simulación de una base de datos)
    const productsData = {
        prod1: { id: 'prod1', name: 'Sombra Sparkle', price: 15.00, colors: ['#e91e63', '#f50057', '#ff80ab'], imageUrl: 'https://via.placeholder.com/300x300/f8bbd0/c2185b?text=Sombra+Sparkle' },
        prod2: { id: 'prod2', name: 'Delineador Preciso', price: 12.50, colors: ['#000000', '#424242'], imageUrl: 'https://via.placeholder.com/300x300/fce4ec/880e4f?text=Delineador+Preciso' },
        prod3: { id: 'prod3', name: 'Mascara Volumen Máximo', price: 18.00, colors: ['#000000'], imageUrl: 'https://via.placeholder.com/300x300/ffebee/d81b60?text=Mascara+Volumen' },
        prod4: { id: 'prod4', name: 'Gel Definidor Cejas', price: 14.00, colors: ['#8d6e63', '#5d4037', '#3e2723'], imageUrl: 'https://via.placeholder.com/300x300/f8bbd0/c2185b?text=Gel+Cejas' },
        prod5: { id: 'prod5', name: 'Sombra Líquida Metálica', price: 16.50, colors: ['#b71c1c', '#fbc02d', '#00bcd4'], imageUrl: 'https://via.placeholder.com/300x300/fce4ec/880e4f?text=Sombra+Líquida+Metálica' },
        prod6: { id: 'prod6', name: 'Lápiz Kajal Intenso', price: 11.00, colors: ['#000000', '#757575', '#c62828'], imageUrl: 'https://via.placeholder.com/300x300/ffebee/d81b60?text=Lápiz+Kajal' },
        prod7: { id: 'prod7', name: 'Corrector Iluminador', price: 17.00, colors: ['#fce4ec', '#f8bbd0', '#e91e63'], imageUrl: 'https://via.placeholder.com/300x300/f8bbd0/c2185b?text=Corrector+Iluminador' },
        prod8: { id: 'prod8', name: 'Primer para Ojos', price: 13.50, colors: ['#fff9c4', '#e0e0e0'], imageUrl: 'https://via.placeholder.com/300x300/fce4ec/880e4f?text=Primer+Ojos' },
        prod9: { id: 'prod9', name: 'Delineador en Gel', price: 14.50, colors: ['#5d4037', '#000000'], imageUrl: 'https://via.placeholder.com/3
