// Product Database
const products = [
    {
        id: 1,
        name: 'Air Max Pro Runner',
        category: 'Running',
        price: 129.99,
        oldPrice: 159.99,
        image: 'images/shoe1.jpg',
        badge: 'New',
        colors: ['#000000', '#FFFFFF', '#FF6B35'],
        sizes: [7, 8, 9, 10, 11, 12],
        description: 'Premium running shoes with advanced cushioning technology for maximum comfort and performance.',
        features: [
            'Breathable mesh upper',
            'Responsive foam midsole',
            'Durable rubber outsole',
            'Lightweight design'
        ],
        rating: 4.8,
        reviews: 234
    },
    {
        id: 2,
        name: 'Urban Classic Sneaker',
        category: 'Casual',
        price: 89.99,
        oldPrice: null,
        image: 'images/shoe2.jpg',
        badge: null,
        colors: ['#000000', '#8B4513', '#808080'],
        sizes: [7, 8, 9, 10, 11, 12],
        description: 'Stylish casual sneakers perfect for everyday wear with premium leather construction.',
        features: [
            'Genuine leather upper',
            'Cushioned insole',
            'Classic low-top design',
            'Versatile style'
        ],
        rating: 4.6,
        reviews: 156
    },
    {
        id: 3,
        name: 'Sport Elite Trainer',
        category: 'Sports',
        price: 149.99,
        oldPrice: 179.99,
        image: 'images/shoe3.jpg',
        badge: 'Sale',
        colors: ['#0000FF', '#FF0000', '#00FF00'],
        sizes: [8, 9, 10, 11, 12],
        description: 'High-performance training shoes designed for athletes seeking maximum support.',
        features: [
            'Advanced stability system',
            'High-impact protection',
            'Reinforced toe cap',
            'Enhanced grip pattern'
        ],
        rating: 4.9,
        reviews: 312
    },
    {
        id: 4,
        name: 'Oxford Business Formal',
        category: 'Formal',
        price: 179.99,
        oldPrice: null,
        image: 'images/shoe4.jpg',
        badge: null,
        colors: ['#000000', '#8B4513'],
        sizes: [7, 8, 9, 10, 11],
        description: 'Elegant formal shoes crafted from premium leather for professional settings.',
        features: [
            'Premium Italian leather',
            'Handcrafted construction',
            'Leather sole',
            'Classic design'
        ],
        rating: 4.7,
        reviews: 89
    },
    {
        id: 5,
        name: 'Trail Blazer Hiker',
        category: 'Running',
        price: 139.99,
        oldPrice: 169.99,
        image: 'images/shoe5.jpg',
        badge: 'Popular',
        colors: ['#2A9D8F', '#8B4513', '#000000'],
        sizes: [8, 9, 10, 11, 12, 13],
        description: 'Rugged trail running shoes built for outdoor adventures and tough terrain.',
        features: [
            'Waterproof membrane',
            'Aggressive tread pattern',
            'Ankle support',
            'Rock protection plate'
        ],
        rating: 4.8,
        reviews: 198
    },
    {
        id: 6,
        name: 'Comfort Walk Daily',
        category: 'Casual',
        price: 79.99,
        oldPrice: null,
        image: 'images/shoe6.jpg',
        badge: null,
        colors: ['#808080', '#000000', '#FFFFFF'],
        sizes: [7, 8, 9, 10, 11, 12],
        description: 'Ultra-comfortable walking shoes for all-day wear with memory foam insoles.',
        features: [
            'Memory foam insole',
            'Slip-on design',
            'Lightweight EVA sole',
            'Breathable knit upper'
        ],
        rating: 4.5,
        reviews: 267
    },
    {
        id: 7,
        name: 'Speed Pro Racing',
        category: 'Sports',
        price: 199.99,
        oldPrice: null,
        image: 'images/shoe7.jpg',
        badge: 'Premium',
        colors: ['#FF0000', '#000000', '#FFD700'],
        sizes: [8, 9, 10, 11, 12],
        description: 'Professional racing shoes engineered for speed and performance.',
        features: [
            'Carbon fiber plate',
            'Ultra-lightweight',
            'Responsive cushioning',
            'Aerodynamic design'
        ],
        rating: 5.0,
        reviews: 145
    },
    {
        id: 8,
        name: 'Derby Gentleman',
        category: 'Formal',
        price: 159.99,
        oldPrice: 189.99,
        image: 'images/shoe8.jpg',
        badge: 'Sale',
        colors: ['#000000', '#8B4513'],
        sizes: [7, 8, 9, 10, 11, 12],
        description: 'Classic derby shoes with modern comfort features for the discerning gentleman.',
        features: [
            'Full-grain leather',
            'Cushioned footbed',
            'Goodyear welt construction',
            'Polished finish'
        ],
        rating: 4.6,
        reviews: 78
    }
];

// Category data
const categories = [
    {
        name: 'Running',
        count: 24,
        image: 'images/category-running.jpg'
    },
    {
        name: 'Casual',
        count: 32,
        image: 'images/category-casual.jpg'
    },
    {
        name: 'Sports',
        count: 18,
        image: 'images/category-sports.jpg'
    },
    {
        name: 'Formal',
        count: 15,
        image: 'images/category-formal.jpg'
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (!category || category === 'all') {
        return products;
    }
    return products.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
    );
}

// Get featured products
function getFeaturedProducts(limit = 4) {
    return products.slice(0, limit);
}

// Get related products
function getRelatedProducts(productId, limit = 4) {
    const product = getProductById(productId);
    if (!product) return [];

    return products
        .filter(p => p.id !== productId && p.category === product.category)
        .slice(0, limit);
}
