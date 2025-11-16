// Carrito inicial vacío
let cart = [];

// Agrega un producto al carrito
function addToCart(productName, productPrice) {
    // Usa `event` para obtener la cantidad desde el input anterior al botón
    const quantity = parseInt(event.target.previousElementSibling.value) || 1;
    cart.push({ name: productName, price: productPrice, quantity: quantity });
    updateCart();
}

// Actualiza la visualización del carrito
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const total = document.getElementById('total');
    cartItems.innerHTML = '';

    let totalAmount = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;

        const li = document.createElement('li');
        li.innerText = `${item.name} - $${item.price} x ${item.quantity} = $${itemTotal}`;
        cartItems.appendChild(li);
    });

    total.innerText = `Total: $${totalAmount}`;
}

// Vacía el carrito
function clearCart() {
    cart = [];
    updateCart();
}