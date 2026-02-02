// Shopping Cart Management System
// Uses localStorage to persist cart data

// Cart item structure:
// {
//   id: string,
//   title: string,
//   type: 'model' | 'course' | 'addon',
//   price: number,
//   image: string,
//   category: string,
//   quantity: number
// }

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('polyverse_cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('polyverse_cart', JSON.stringify(cart));
    updateCartBadge();
}

// Add item to cart
function addToCart(item) {
    const cart = getCart();

    // Check if item already exists
    const existingItemIndex = cart.findIndex(cartItem =>
        cartItem.id === item.id && cartItem.type === item.type
    );

    if (existingItemIndex > -1) {
        // Item exists, increase quantity
        cart[existingItemIndex].quantity += 1;
        showNotification(`Updated ${item.title} quantity in cart`, 'success');
    } else {
        // New item, add with quantity 1
        cart.push({
            ...item,
            quantity: 1
        });
        showNotification(`${item.title} added to cart!`, 'success');
    }

    saveCart(cart);
    return true;
}

// Remove item from cart
function removeFromCart(itemId, itemType) {
    let cart = getCart();
    cart = cart.filter(item => !(item.id === itemId && item.type === itemType));
    saveCart(cart);
    showNotification('Item removed from cart', 'info');
}

// Update item quantity
function updateQuantity(itemId, itemType, quantity) {
    const cart = getCart();
    const itemIndex = cart.findIndex(item =>
        item.id === itemId && item.type === itemType
    );

    if (itemIndex > -1) {
        if (quantity <= 0) {
            removeFromCart(itemId, itemType);
        } else {
            cart[itemIndex].quantity = quantity;
            saveCart(cart);
        }
    }
}

// Get total number of items in cart
function getCartCount() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total price
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Clear entire cart
function clearCart() {
    localStorage.removeItem('polyverse_cart');
    updateCartBadge();
    showNotification('Cart cleared', 'info');
}

// Update cart badge in navbar
function updateCartBadge() {
    const badge = document.getElementById('cart-count');
    if (badge) {
        const count = getCartCount();
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
}

// Show notification toast
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
        ${message}
    `;

    // Add to body
    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();

    // Add styles for notifications if not already present
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 80px;
                right: 20px;
                background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
                z-index: 10000;
                opacity: 0;
                transform: translateX(400px);
                transition: all 0.3s ease;
                min-width: 250px;
                border-left: 4px solid #00f2ff;
            }
            
            .notification.show {
                opacity: 1;
                transform: translateX(0);
            }
            
            .notification-success {
                border-left-color: #00ff88;
            }
            
            .notification-error {
                border-left-color: #ff0055;
            }
            
            .notification-info {
                border-left-color: #00f2ff;
            }
            
            @media (max-width: 768px) {
                .notification {
                    right: 10px;
                    left: 10px;
                    min-width: auto;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Export functions for use in other scripts
window.cartFunctions = {
    addToCart,
    removeFromCart,
    updateQuantity,
    getCart,
    getCartCount,
    getCartTotal,
    clearCart,
    updateCartBadge
};
