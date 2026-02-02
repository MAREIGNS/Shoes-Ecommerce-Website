// Cart Page Logic - Displays and manages cart items on cart.html

document.addEventListener('DOMContentLoaded', () => {
    loadCartPage();
});

function loadCartPage() {
    const cart = getCart();
    const cartContent = document.getElementById('cart-content');
    const emptyCart = document.getElementById('empty-cart');

    if (cart.length === 0) {
        // Show empty cart state
        cartContent.style.display = 'none';
        emptyCart.style.display = 'block';
    } else {
        // Show cart with items
        cartContent.style.display = 'flex';
        emptyCart.style.display = 'none';

        renderCartItems(cart);
        updateCartSummary(cart);
    }
}

function renderCartItems(cart) {
    const cartItemsList = document.getElementById('cart-items-list');
    const totalItemsSpan = document.getElementById('total-items');

    totalItemsSpan.textContent = cart.length;
    cartItemsList.innerHTML = '';

    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item mb-3 p-3 bg-dark rounded';
        itemElement.innerHTML = `
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image}" class="img-fluid rounded" alt="${item.title}">
                </div>
                <div class="col-md-4">
                    <h6 class="mb-1">${item.title}</h6>
                    <small class="text-muted">
                        <span class="badge bg-secondary me-2">${item.type}</span>
                        ${item.category}
                    </small>
                </div>
                <div class="col-md-2">
                    <div class="input-group input-group-sm">
                        <button class="btn btn-outline-secondary" onclick="decrementQuantity('${item.id}', '${item.type}')">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="form-control text-center bg-darker text-light" 
                            value="${item.quantity}" min="1" readonly>
                        <button class="btn btn-outline-secondary" onclick="incrementQuantity('${item.id}', '${item.type}')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-md-2 text-center">
                    <p class="mb-0 fw-bold text-gradient">
                        ${item.price === 0 ? 'Free' : '$' + (item.price * item.quantity).toFixed(2)}
                    </p>
                </div>
                <div class="col-md-2 text-end">
                    <button class="btn btn-sm btn-outline-danger" onclick="removeCartItem('${item.id}', '${item.type}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItemsList.appendChild(itemElement);
    });
}

function updateCartSummary(cart) {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax (optional)
    const total = subtotal + tax;

    document.getElementById('subtotal-amount').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('tax-amount').textContent = '$' + tax.toFixed(2);
    document.getElementById('total-amount').textContent = '$' + total.toFixed(2);
}

function incrementQuantity(itemId, itemType) {
    const cart = getCart();
    const item = cart.find(i => i.id === itemId && i.type === itemType);
    if (item) {
        updateQuantity(itemId, itemType, item.quantity + 1);
        loadCartPage();
    }
}

function decrementQuantity(itemId, itemType) {
    const cart = getCart();
    const item = cart.find(i => i.id === itemId && i.type === itemType);
    if (item && item.quantity > 1) {
        updateQuantity(itemId, itemType, item.quantity - 1);
        loadCartPage();
    }
}

function removeCartItem(itemId, itemType) {
    if (confirm('Remove this item from cart?')) {
        removeFromCart(itemId, itemType);
        loadCartPage();
    }
}

// Override clearCart to update UI
function clearCart() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        // Call the global clearCart function from cart.js
        // We need to access the window object or just reimplement the logic
        // Since cart.js defines it globally, we can just call the logic directly
        localStorage.removeItem('polyverse_cart');
        updateCartBadge();
        showNotification('Cart cleared', 'info');

        // Update UI
        loadCartPage();
    }
}

// Checkout button handler
document.getElementById('checkout-btn')?.addEventListener('click', () => {
    const cart = getCart();
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'info');
        return;
    }

    // Redirect to checkout page
    window.location.href = 'checkout.html';
});
