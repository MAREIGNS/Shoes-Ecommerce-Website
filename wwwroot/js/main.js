// Common utility functions and page initializations

// Format price to currency
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// Get URL parameter
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Color hex to name mapping
const colorNames = {
    '#000000': 'Black',
    '#FFFFFF': 'White',
    '#FF6B35': 'Orange',
    '#8B4513': 'Brown',
    '#808080': 'Gray',
    '#0000FF': 'Blue',
    '#FF0000': 'Red',
    '#00FF00': 'Green',
    '#2A9D8F': 'Teal',
    '#FFD700': 'Gold'
};

function getColorName(hex) {
    return colorNames[hex] || hex;
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add scroll event listener for navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Shopping Cart for Shoes (separate instance from existing cart.js)
class ShoeCart {
    constructor() {
        this.storageKey = 'shoe_cart';
        this.items = this.loadCart();
    }

    loadCart() {
        const savedCart = localStorage.getItem(this.storageKey);
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.items));
        this.updateCartBadge();
        this.dispatchCartUpdate();
    }

    addItem(product, size, color) {
        const existingItem = this.items.find(item =>
            item.id === product.id &&
            item.size === size &&
            item.color === color
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: size,
                color: color,
                quantity: 1
            });
        }

        this.saveCart();
        this.showNotification('✓ Item added to cart!', 'success');
        return true;
    }

    removeItem(index) {
        this.items.splice(index, 1);
        this.saveCart();
        this.dispatchCartUpdate();
    }

    updateQuantity(index, quantity) {
        if (quantity <= 0) {
            this.removeItem(index);
        } else {
            this.items[index].quantity = parseInt(quantity);
            this.saveCart();
            this.dispatchCartUpdate();
        }
    }

    getItems() {
        return this.items;
    }

    getCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getShipping() {
        return this.getSubtotal() > 100 ? 0 : 9.99;
    }

    getTax() {
        return this.getSubtotal() * 0.08;
    }

    getTotal() {
        return this.getSubtotal() + this.getShipping() + this.getTax();
    }

    clearCart() {
        this.items = [];
        this.saveCart();
    }

    updateCartBadge() {
        const badges = document.querySelectorAll('.cart-badge');
        const count = this.getCount();
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    dispatchCartUpdate() {
        window.dispatchEvent(new Event('cartUpdated'));
    }

    showNotification(message, type = 'info') {
        const existingNotif = document.querySelector('.shoe-notification');
        if (existingNotif) {
            existingNotif.remove();
        }

        const notification = document.createElement('div');
        notification.className = `shoe-notification shoe-notification-${type}`;
        notification.textContent = message;

        const bgColors = {
            success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            error: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
            info: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)'
        };

        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: bgColors[type] || bgColors.info,
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '0.75rem',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
            zIndex: '10000',
            fontWeight: '600',
            fontSize: '0.875rem',
            animation: 'slideInRight 0.3s ease-out',
            minWidth: '200px',
            textAlign: 'center'
        });

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Create global shoe cart instance
const shoeCart = new ShoeCart();

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    shoeCart.updateCartBadge();
});
