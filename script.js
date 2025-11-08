// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 6499,
        description: "High-quality wireless headphones with noise cancellation",
        rating: 4.5,
        icon: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 16499,
        description: "Feature-rich smartwatch with health tracking",
        rating: 4.7,
        icon: "⌚"
    },
    {
        id: 3,
        name: "Laptop Stand",
        category: "electronics",
        price: 3299,
        description: "Ergonomic aluminum laptop stand",
        rating: 4.3,
        icon: "💻"
    },
    {
        id: 4,
        name: "Casual T-Shirt",
        category: "clothing",
        price: 1999,
        description: "Comfortable cotton t-shirt in various colors",
        rating: 4.2,
        icon: "👕"
    },
    {
        id: 5,
        name: "Running Shoes",
        category: "clothing",
        price: 7499,
        description: "Lightweight and breathable running shoes",
        rating: 4.6,
        icon: "👟"
    },
    {
        id: 6,
        name: "Denim Jacket",
        category: "clothing",
        price: 5799,
        description: "Classic denim jacket with modern fit",
        rating: 4.4,
        icon: "🧥"
    },
    {
        id: 7,
        name: "Programming Book",
        category: "books",
        price: 3699,
        description: "Comprehensive guide to modern programming",
        rating: 4.8,
        icon: "📚"
    },
    {
        id: 8,
        name: "Mystery Novel",
        category: "books",
        price: 1249,
        description: "Bestselling mystery thriller",
        rating: 4.5,
        icon: "📖"
    },
    {
        id: 9,
        name: "Cook Book",
        category: "books",
        price: 2499,
        description: "Delicious recipes for home cooking",
        rating: 4.6,
        icon: "📕"
    },
    {
        id: 10,
        name: "Indoor Plant",
        category: "home",
        price: 1649,
        description: "Beautiful low-maintenance houseplant",
        rating: 4.4,
        icon: "🪴"
    },
    {
        id: 11,
        name: "Table Lamp",
        category: "home",
        price: 4149,
        description: "Modern LED table lamp with dimmer",
        rating: 4.3,
        icon: "💡"
    },
    {
        id: 12,
        name: "Throw Pillow Set",
        category: "home",
        price: 2899,
        description: "Set of 2 decorative throw pillows",
        rating: 4.5,
        icon: "🛋️"
    },
    {
        id: 13,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 4999,
        description: "Portable wireless speaker with powerful sound",
        rating: 4.6,
        icon: "🔊"
    },
    {
        id: 14,
        name: "Wireless Mouse",
        category: "electronics",
        price: 1499,
        description: "Ergonomic wireless mouse with precision tracking",
        rating: 4.4,
        icon: "🖱️"
    },
    {
        id: 15,
        name: "USB-C Hub",
        category: "electronics",
        price: 2799,
        description: "Multi-port USB-C hub with HDMI and card reader",
        rating: 4.3,
        icon: "🔌"
    },
    {
        id: 16,
        name: "Power Bank",
        category: "electronics",
        price: 2199,
        description: "20000mAh fast charging power bank",
        rating: 4.5,
        icon: "🔋"
    },
    {
        id: 17,
        name: "Gaming Keyboard",
        category: "electronics",
        price: 8999,
        description: "RGB mechanical gaming keyboard",
        rating: 4.7,
        icon: "⌨️"
    },
    {
        id: 18,
        name: "Webcam",
        category: "electronics",
        price: 5499,
        description: "1080p HD webcam with built-in microphone",
        rating: 4.4,
        icon: "📹"
    },
    {
        id: 19,
        name: "Formal Shirt",
        category: "clothing",
        price: 1899,
        description: "Professional cotton formal shirt",
        rating: 4.3,
        icon: "👔"
    },
    {
        id: 20,
        name: "Jeans",
        category: "clothing",
        price: 2999,
        description: "Comfortable slim-fit denim jeans",
        rating: 4.5,
        icon: "👖"
    },
    {
        id: 21,
        name: "Hoodie",
        category: "clothing",
        price: 2499,
        description: "Warm and cozy pullover hoodie",
        rating: 4.6,
        icon: "🧥"
    },
    {
        id: 22,
        name: "Sports Cap",
        category: "clothing",
        price: 799,
        description: "Adjustable baseball cap with UV protection",
        rating: 4.2,
        icon: "🧢"
    },
    {
        id: 23,
        name: "Winter Jacket",
        category: "clothing",
        price: 6999,
        description: "Insulated winter jacket for cold weather",
        rating: 4.7,
        icon: "🧥"
    },
    {
        id: 24,
        name: "Backpack",
        category: "clothing",
        price: 3499,
        description: "Spacious laptop backpack with multiple pockets",
        rating: 4.5,
        icon: "🎒"
    },
    {
        id: 25,
        name: "Self-Help Book",
        category: "books",
        price: 499,
        description: "Inspiring guide to personal development",
        rating: 4.6,
        icon: "📘"
    },
    {
        id: 26,
        name: "Science Fiction Novel",
        category: "books",
        price: 899,
        description: "Thrilling sci-fi adventure novel",
        rating: 4.7,
        icon: "📙"
    },
    {
        id: 27,
        name: "Children's Book",
        category: "books",
        price: 399,
        description: "Colorful illustrated children's storybook",
        rating: 4.8,
        icon: "📕"
    },
    {
        id: 28,
        name: "Business Book",
        category: "books",
        price: 1299,
        description: "Essential business strategies and insights",
        rating: 4.5,
        icon: "📗"
    },
    {
        id: 29,
        name: "Travel Guide",
        category: "books",
        price: 999,
        description: "Comprehensive guide to popular destinations",
        rating: 4.4,
        icon: "🗺️"
    },
    {
        id: 30,
        name: "Poetry Collection",
        category: "books",
        price: 699,
        description: "Beautiful collection of classic poetry",
        rating: 4.6,
        icon: "📖"
    },
    {
        id: 31,
        name: "Wall Clock",
        category: "home",
        price: 1999,
        description: "Modern silent wall clock with elegant design",
        rating: 4.3,
        icon: "🕐"
    },
    {
        id: 32,
        name: "Photo Frame Set",
        category: "home",
        price: 1499,
        description: "Set of 5 wooden photo frames",
        rating: 4.4,
        icon: "🖼️"
    },
    {
        id: 33,
        name: "Candle Set",
        category: "home",
        price: 1299,
        description: "Aromatic scented candles set of 3",
        rating: 4.5,
        icon: "🕯️"
    },
    {
        id: 34,
        name: "Vase",
        category: "home",
        price: 2199,
        description: "Decorative ceramic flower vase",
        rating: 4.2,
        icon: "🏺"
    },
    {
        id: 35,
        name: "Throw Blanket",
        category: "home",
        price: 2999,
        description: "Soft fleece throw blanket for couch",
        rating: 4.6,
        icon: "🛋️"
    },
    {
        id: 36,
        name: "Kitchen Organizer",
        category: "home",
        price: 1799,
        description: "Multi-tier kitchen storage organizer",
        rating: 4.4,
        icon: "🏠"
    },
    {
        id: 37,
        name: "Gold Plated Earrings",
        category: "accessories",
        price: 1299,
        description: "Elegant gold plated drop earrings",
        rating: 4.7,
        icon: "💎"
    },
    {
        id: 38,
        name: "Silver Hoop Earrings",
        category: "accessories",
        price: 899,
        description: "Stylish silver hoop earrings",
        rating: 4.5,
        icon: "💍"
    },
    {
        id: 39,
        name: "Pearl Stud Earrings",
        category: "accessories",
        price: 1599,
        description: "Classic pearl stud earrings",
        rating: 4.6,
        icon: "✨"
    },
    {
        id: 40,
        name: "Statement Necklace",
        category: "accessories",
        price: 2499,
        description: "Beautiful statement necklace with crystals",
        rating: 4.8,
        icon: "📿"
    },
    {
        id: 41,
        name: "Pendant Necklace",
        category: "accessories",
        price: 1899,
        description: "Elegant pendant necklace with chain",
        rating: 4.6,
        icon: "💎"
    },
    {
        id: 42,
        name: "Choker Necklace",
        category: "accessories",
        price: 999,
        description: "Trendy velvet choker necklace",
        rating: 4.4,
        icon: "✨"
    },
    {
        id: 43,
        name: "Evening Clutch",
        category: "accessories",
        price: 1799,
        description: "Stylish evening clutch with chain strap",
        rating: 4.5,
        icon: "👛"
    },
    {
        id: 44,
        name: "Designer Clutch",
        category: "accessories",
        price: 2999,
        description: "Premium designer clutch with embellishments",
        rating: 4.7,
        icon: "👜"
    },
    {
        id: 45,
        name: "Satin Clutch",
        category: "accessories",
        price: 1299,
        description: "Elegant satin clutch for parties",
        rating: 4.4,
        icon: "👛"
    },
    {
        id: 46,
        name: "Crystal Hair Clip",
        category: "accessories",
        price: 499,
        description: "Sparkling crystal hair clip",
        rating: 4.5,
        icon: "✨"
    },
    {
        id: 47,
        name: "Pearl Hair Clip Set",
        category: "accessories",
        price: 699,
        description: "Set of 3 pearl hair clips",
        rating: 4.6,
        icon: "💎"
    },
    {
        id: 48,
        name: "Butterfly Hair Clip",
        category: "accessories",
        price: 399,
        description: "Decorative butterfly hair clip",
        rating: 4.3,
        icon: "🦋"
    },
    {
        id: 49,
        name: "Satin Hair Band",
        category: "accessories",
        price: 299,
        description: "Soft satin hair band in multiple colors",
        rating: 4.4,
        icon: "🎀"
    },
    {
        id: 50,
        name: "Embellished Hair Band",
        category: "accessories",
        price: 599,
        description: "Designer hair band with embellishments",
        rating: 4.6,
        icon: "✨"
    },
    {
        id: 51,
        name: "Velvet Hair Band",
        category: "accessories",
        price: 449,
        description: "Elegant velvet hair band",
        rating: 4.5,
        icon: "🎀"
    }
];

// Cart State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
});

// Load Products
function loadProducts(filter = 'all', searchTerm = '') {
    productGrid.innerHTML = '';
    
    let filteredProducts = products;
    
    // Filter by category
    if (filter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === filter);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">No products found</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.icon}</div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
                ${generateStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <div class="product-footer">
                <span class="product-price">₹${product.price.toFixed(0)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add
                </button>
            </div>
        </div>
    `;
    return card;
}

// Generate Star Rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    saveCartToStorage();
    
    // Show feedback
    showNotification('Product added to cart!');
}

// Update Cart Display
function updateCart() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '₹0';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = createCartItem(item);
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `₹${total.toFixed(0)}`;
}

// Create Cart Item
function createCartItem(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <div class="cart-item-image">${item.icon}</div>
        <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">₹${item.price.toFixed(0)}</div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${item.id})">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
        </button>
    `;
    return div;
}

// Increase Quantity
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCart();
        saveCartToStorage();
    }
}

// Decrease Quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCart();
        saveCartToStorage();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToStorage();
    showNotification('Product removed from cart');
}

// Toggle Cart
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart toggle
    cartBtn.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            loadProducts(filter, searchInput.value);
        });
    });
    
    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            filterBtns.forEach(b => b.classList.remove('active'));
            const targetBtn = Array.from(filterBtns).find(b => b.getAttribute('data-filter') === category);
            if (targetBtn) {
                targetBtn.classList.add('active');
            }
            loadProducts(category);
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Search
    searchInput.addEventListener('input', (e) => {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        loadProducts(activeFilter, e.target.value);
    });
    
    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        showNotification('Checkout feature coming soon!');
        // Here you would implement the checkout process
    });
    
    // Newsletter form
    document.querySelector('.newsletter-form button').addEventListener('click', (e) => {
        e.preventDefault();
        const emailInput = document.querySelector('.newsletter-form input');
        if (emailInput.value) {
            showNotification('Thank you for subscribing!');
            emailInput.value = '';
        }
    });
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4ecdc4;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s, fadeOut 0.3s 2.7s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active state to nav on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
