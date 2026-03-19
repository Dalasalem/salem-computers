// Product Data - Load from localStorage or use defaults
let products = JSON.parse(localStorage.getItem('salemProducts')) || [
    // Laptops
    {
        id: 1,
        name: "Dell Inspiron 15 3000",
        price: 58500,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
        description: "Reliable laptop for everyday computing with excellent battery life.",
        specs: ["Intel Core i3", "8GB RAM", "256GB SSD", "15.6\" HD Display", "Windows 11"],
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "HP Pavilion 14",
        price: 71500,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
        description: "Sleek and powerful laptop perfect for work and entertainment.",
        specs: ["AMD Ryzen 5", "8GB RAM", "512GB SSD", "14\" FHD Display", "Windows 11"],
        badge: null
    },
    {
        id: 3,
        name: "Lenovo ThinkPad E14",
        price: 84500,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
        description: "Business-class laptop with exceptional durability and performance.",
        specs: ["Intel Core i5", "16GB RAM", "512GB SSD", "14\" FHD Display", "Windows 11 Pro"],
        badge: "Business"
    },
    {
        id: 4,
        name: "Acer Aspire 5",
        price: 52000,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        description: "Affordable laptop with solid performance for students and professionals.",
        specs: ["AMD Ryzen 3", "8GB RAM", "256GB SSD", "15.6\" HD Display", "Windows 11"],
        badge: "Budget"
    },
    {
        id: 5,
        name: "Apple MacBook Air M1",
        price: 123500,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
        description: "Revolutionary performance with all-day battery life.",
        specs: ["Apple M1 Chip", "8GB RAM", "256GB SSD", "13.3\" Retina Display", "macOS"],
        badge: "Premium"
    },
    {
        id: 6,
        name: "Asus ROG Strix G15",
        price: 156000,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop",
        description: "Gaming laptop with high-performance graphics and cooling.",
        specs: ["AMD Ryzen 7", "16GB RAM", "1TB SSD", "15.6\" FHD 144Hz", "RTX 3060", "Windows 11"],
        badge: "Gaming"
    },

    // Desktops
    {
        id: 7,
        name: "Dell OptiPlex 3080",
        price: 78000,
        category: "desktop",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=300&fit=crop",
        description: "Compact and powerful business desktop for office environments.",
        specs: ["Intel Core i5", "8GB RAM", "256GB SSD", "21.5\" FHD Monitor", "Windows 11 Pro"],
        badge: "Office"
    },
    {
        id: 8,
        name: "HP EliteDesk 800",
        price: 91000,
        category: "desktop",
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop",
        description: "Professional desktop with advanced security features.",
        specs: ["Intel Core i7", "16GB RAM", "512GB SSD", "23\" FHD Monitor", "Windows 11 Pro"],
        badge: "Professional"
    },
    {
        id: 9,
        name: "Custom Gaming Desktop",
        price: 195000,
        category: "desktop",
        image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=400&h=300&fit=crop",
        description: "High-end gaming desktop with RGB lighting and premium components.",
        specs: ["Intel Core i9", "32GB RAM", "1TB NVMe SSD", "RTX 4070", "27\" 1440p 165Hz Monitor"],
        badge: "Gaming"
    },

    // Accessories
    {
        id: 10,
        name: "Wireless Mouse",
        price: 3250,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop",
        description: "Ergonomic wireless mouse with long battery life.",
        specs: ["2.4GHz Wireless", "1600 DPI", "AA Battery", "USB Receiver"],
        badge: null
    },
    {
        id: 11,
        name: "Mechanical Keyboard",
        price: 10400,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop",
        description: "RGB backlit mechanical keyboard for gaming and typing.",
        specs: ["Cherry MX Switches", "RGB Lighting", "USB-C", "Windows/Mac Compatible"],
        badge: "Gaming"
    },
    {
        id: 12,
        name: "32GB USB Flash Drive",
        price: 1950,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop",
        description: "High-speed USB 3.0 flash drive for data storage and transfer.",
        specs: ["32GB Capacity", "USB 3.0", "Metal Body", "Keychain Loop"],
        badge: "Essential"
    },
    {
        id: 13,
        name: "1TB External Hard Drive",
        price: 7800,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1608278047463-1aa8e3427cde?w=400&h=300&fit=crop",
        description: "Portable external hard drive for backup and storage.",
        specs: ["1TB Capacity", "USB 3.0", "Portable Design", "Backup Software"],
        badge: null
    },
    {
        id: 14,
        name: "HD Webcam",
        price: 5200,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1625842377292-4af3b78b3e75?w=400&h=300&fit=crop",
        description: "1080p HD webcam with built-in microphone for video calls.",
        specs: ["1080p HD", "Built-in Mic", "USB", "Privacy Cover"],
        badge: null
    },
    {
        id: 15,
        name: "Bluetooth Headphones",
        price: 9100,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        description: "Wireless over-ear headphones with noise cancellation.",
        specs: ["Bluetooth 5.0", "30hr Battery", "Noise Cancelling", "Foldable Design"],
        badge: "Audio"
    },

    // Phones
    {
        id: 16,
        name: "Samsung Galaxy S23",
        price: 103870,
        category: "phone",
        image: "https://images.unsplash.com/photo-1671032466800-83f6bf674d80?w=400&h=300&fit=crop",
        description: "Flagship smartphone with a stunning display and excellent camera.",
        specs: ["Snapdragon 8 Gen 2", "8GB RAM", "256GB Storage", "50MP Camera", "6.1\" AMOLED"],
        badge: "Best Seller"
    },
    {
        id: 17,
        name: "Apple iPhone 15",
        price: 129870,
        category: "phone",
        image: "https://images.unsplash.com/photo-1566228013186-7c20b252f2f3?w=400&h=300&fit=crop",
        description: "Premium iPhone with powerful performance and sleek design.",
        specs: ["A17 Bionic", "128GB Storage", "48MP Camera", "6.1\" Super Retina", "iOS"],
        badge: "Premium"
    },
    {
        id: 18,
        name: "Google Pixel 8",
        price: 90870,
        category: "phone",
        image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9d6?w=400&h=300&fit=crop",
        description: "Smartphone with an exceptional camera and clean Android experience.",
        specs: ["Google Tensor G3", "8GB RAM", "128GB Storage", "50MP Camera", "6.2\" OLED"],
        badge: "Camera"
    },

    // TVs
    {
        id: 19,
        name: "Samsung 55\" QLED 4K TV",
        price: 103870,
        category: "tv",
        image: "https://images.unsplash.com/photo-1511244511139-9503aa1b7087?w=400&h=300&fit=crop",
        description: "Ultra-clear QLED display with smart TV features.",
        specs: ["55\" QLED", "4K UHD", "Smart TV", "120Hz Refresh", "HDR10+"],
        badge: "Smart"
    },
    {
        id: 20,
        name: "LG 65\" OLED 4K TV",
        price: 168870,
        category: "tv",
        image: "https://images.unsplash.com/photo-1564869485512-3b56e45b1898?w=400&h=300&fit=crop",
        description: "Cinematic OLED display with vibrant colors and perfect blacks.",
        specs: ["65\" OLED", "4K UHD", "Smart TV", "Dolby Vision", "AI Processor"],
        badge: "Premium"
    },
    {
        id: 21,
        name: "Sony 50\" LED 4K TV",
        price: 90870,
        category: "tv",
        image: "https://images.unsplash.com/photo-1543233607-0906d47a156b?w=400&h=300&fit=crop",
        description: "Reliable LED TV with great picture quality and streaming apps.",
        specs: ["50\" 4K LED", "HDR", "Google TV", "Voice Remote", "120Hz"],
        badge: null
    },

    // Phone & TV Accessories
    {
        id: 22,
        name: "Wireless Phone Charger",
        price: 25,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1603988363045-3e5cca6c30b0?w=400&h=300&fit=crop",
        description: "Fast wireless charger compatible with all Qi devices.",
        specs: ["15W Fast Charge", "Qi Certified", "LED Indicator", "Non-slip Pad"],
        badge: null
    },
    {
        id: 23,
        name: "Protective Phone Case",
        price: 12,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1580657017141-9aa0c25ce055?w=400&h=300&fit=crop",
        description: "Durable phone case with shockproof protection.",
        specs: ["Shockproof", "Slim Fit", "Anti-Slip", "Easy Install"],
        badge: null
    },
    {
        id: 24,
        name: "Tempered Glass Screen Protector",
        price: 10,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1526379095098-3fb7835d4a95?w=400&h=300&fit=crop",
        description: "High-clarity tempered glass screen protector for phones.",
        specs: ["9H Hardness", "Oleophobic Coating", "Bubble Free", "Ultra Clear"],
        badge: null
    },
    {
        id: 25,
        name: "TV Wall Mount Bracket",
        price: 40,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1541899176400-5eacfd6f5519?w=400&h=300&fit=crop",
        description: "Adjustable wall mount for TVs up to 70\".",
        specs: ["Tilt & Swivel", "Heavy Duty", "Cable Management", "Easy Install"],
        badge: null
    },
    {
        id: 25,
        name: "Smart TV Remote",
        price: 30,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1580910051078-a7911a61219c?w=400&h=300&fit=crop",
        description: "Universal remote with voice control for smart TVs.",
        specs: ["Voice Control", "Bluetooth", "Universal Compatibility", "Backlight"],
        badge: "Smart"
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('salemCart')) || [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const searchInput = document.getElementById('search-input');
const categoryBtns = document.querySelectorAll('.category-btn');

// Initialize the store
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartDisplay();
    setupEventListeners();
});

// Load and display products
function loadProducts(productsToShow = products) {
    productsGrid.innerHTML = '';

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found matching your search.</div>';
        return;
    }

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => openProductModal(product);

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        </div>
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-price">KES ${product.price.toLocaleString()}</div>
            <div class="product-description">${product.description}</div>
            <button class="add-to-cart" onclick="addToCart(event, ${product.id})">
                <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
        </div>
    `;

    return card;
}

// Cart Functions
function addToCart(event, productId) {
    event.stopPropagation();

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartDisplay();
    }
}

function saveCart() {
    localStorage.setItem('salemCart', JSON.stringify(cart));
}

function updateCartDisplay() {
    cartItems.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        checkoutBtn.disabled = true;
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            itemCount += item.quantity;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">KES ${item.price.toLocaleString()}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });

        checkoutBtn.disabled = false;
    }

    cartCount.textContent = itemCount;
    cartTotal.textContent = `KES ${total.toLocaleString()}`;
}

// Toggle cart sidebar
function toggleCart() {
    cartSidebar.classList.toggle('active');
}

// Product Modal
function openProductModal(product) {
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalPrice = document.getElementById('modal-price');
    const modalDescription = document.getElementById('modal-description');
    const modalSpecs = document.getElementById('modal-specs');

    modalTitle.textContent = product.name;
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalPrice.textContent = `$${product.price}`;
    modalDescription.textContent = product.description;

    modalSpecs.innerHTML = `
        <h4>Specifications:</h4>
        <ul>
            ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
        </ul>
    `;

    // Store current product for add to cart
    modal.dataset.productId = product.id;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('product-modal').classList.remove('active');
}

function addToCartFromModal() {
    const modal = document.getElementById('product-modal');
    const productId = parseInt(modal.dataset.productId);
    addToCart({ stopPropagation: () => {} }, productId);
    closeModal();
}

// Search and Filter Functions
function searchProducts() {
    const query = searchInput.value.toLowerCase().trim();
    let filteredProducts = products;

    if (query) {
        filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.specs.some(spec => spec.toLowerCase().includes(query))
        );
    }

    loadProducts(filteredProducts);
}

function filterByCategory(category) {
    let filteredProducts = products;

    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }

    loadProducts(filteredProducts);
}

// Setup Event Listeners
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', () => {
        searchProducts();
    });

    // Category buttons
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByCategory(btn.dataset.category);
        });
    });

    // Close modal when clicking outside
    document.getElementById('product-modal').addEventListener('click', (e) => {
        if (e.target.id === 'product-modal') {
            closeModal();
        }
    });

    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !e.target.closest('.cart-icon')) {
            cartSidebar.classList.remove('active');
        }
    });

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Thank you for subscribing!', 'success');
            newsletterForm.reset();
        });
    }
}

// Checkout Process
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    // Create checkout modal
    const checkoutModal = document.createElement('div');
    checkoutModal.className = 'checkout-modal';
    checkoutModal.innerHTML = `
        <div class="checkout-content">
            <div class="checkout-header">
                <h2>Checkout</h2>
                <button class="close-checkout" onclick="closeCheckout()">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <div class="checkout-body">
                <div class="order-summary">
                    <h3>Order Summary</h3>
                    <div class="order-items" id="order-items"></div>
                    <div class="order-total">
                        <span>Total:</span>
                        <span>${cartTotal.textContent}</span>
                    </div>
                </div>

                <form class="checkout-form" id="checkout-form">
                    <h3>Customer Information</h3>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="firstName">First Name *</label>
                            <input type="text" id="firstName" required>
                        </div>
                        <div class="form-group">
                            <label for="lastName">Last Name *</label>
                            <input type="text" id="lastName" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="email">Email Address *</label>
                        <input type="email" id="email" required>
                    </div>

                    <div class="form-group">
                        <label for="phone">Phone Number *</label>
                        <input type="tel" id="phone" required>
                    </div>

                    <div class="form-group">
                        <label for="address">Delivery Address *</label>
                        <textarea id="address" required rows="3"></textarea>
                    </div>

                    <div class="form-group">
                        <label for="payment">Payment Method</label>
                        <select id="payment">
                            <option value="cod">Cash on Delivery</option>
                            <option value="mpesa">M-Pesa</option>
                            <option value="card">Credit/Debit Card</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="notes">Special Instructions</label>
                        <textarea id="notes" rows="2" placeholder="Any special delivery instructions..."></textarea>
                    </div>

                    <button type="submit" class="checkout-submit-btn">
                        <i class="fas fa-credit-card"></i> Place Order
                    </button>
                </form>
            </div>
        </div>
    `;

    document.body.appendChild(checkoutModal);

    // Populate order items
    const orderItems = checkoutModal.querySelector('#order-items');
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <span>KES ${(item.price * item.quantity).toLocaleString()}</span>
        `;
        orderItems.appendChild(orderItem);
    });

    // Handle form submission
    const form = checkoutModal.querySelector('#checkout-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        processOrder();
    });

    // Close cart sidebar
    toggleCart();
}

function closeCheckout() {
    const modal = document.querySelector('.checkout-modal');
    if (modal) modal.remove();
}

function processOrder() {
    const orderData = {
        id: 'SC-' + Date.now(),
        customer: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value
        },
        payment: document.getElementById('payment').value,
        notes: document.getElementById('notes').value,
        items: cart,
        total: parseFloat(cartTotal.textContent.replace('KES ', '').replace(/,/g, '')),
        date: new Date().toISOString(),
        status: 'pending'
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('salemOrders')) || [];
    orders.push(orderData);
    localStorage.setItem('salemOrders', JSON.stringify(orders));

    // Clear cart
    cart = [];
    saveCart();
    updateCartDisplay();

    // Send email notification with order details
    const subject = `New Salem Computers Order: ${orderData.id}`;
    const itemsText = orderData.items
        .map(item => `${item.name} × ${item.quantity} (KES ${(item.price * item.quantity).toLocaleString()})`)
        .join('\n');
    const body = `New order received from Salem Computers website:\n\n` +
        `Order ID: ${orderData.id}\n` +
        `Name: ${orderData.customer.firstName} ${orderData.customer.lastName}\n` +
        `Email: ${orderData.customer.email}\n` +
        `Phone: ${orderData.customer.phone}\n` +
        `Address: ${orderData.customer.address}\n` +
        `Payment: ${orderData.payment}\n` +
        `Notes: ${orderData.notes || 'N/A'}\n\n` +
        `Items:\n${itemsText}\n\n` +
        `Total: KES ${orderData.total.toLocaleString()}`;

    sendEmailNotification(subject, body);

    // Show success message and close checkout
    closeCheckout();
    showOrderConfirmation(orderData);
}

function showOrderConfirmation(order) {
    const confirmationModal = document.createElement('div');
    confirmationModal.className = 'confirmation-modal';
    confirmationModal.innerHTML = `
        <div class="confirmation-content">
            <div class="confirmation-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>Order Confirmed!</h2>
            <div class="order-details">
                <p><strong>Order ID:</strong> ${order.id}</p>
                <p><strong>Customer:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
                <p><strong>Total:</strong> KES ${order.total.toLocaleString()}</p>
                <p><strong>Payment:</strong> ${order.payment.replace(/^\w/, c => c.toUpperCase())}</p>
                <p>Thank you for shopping with Salem Computers! We'll contact you soon to confirm delivery details.</p>
            </div>
            <button class="confirmation-btn" onclick="closeConfirmation()">Continue Shopping</button>
        </div>
    `;

    document.body.appendChild(confirmationModal);
}

function closeConfirmation() {
    const modal = document.querySelector('.confirmation-modal');
    if (modal) modal.remove();
    location.reload(); // Refresh to show empty cart
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function sendEmailNotification(subject, body) {
    const mailto = `mailto:dalasalem1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto);
}

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 8px;
        padding: 15px 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border-left: 4px solid #667eea;
    }

    .notification.success { border-left-color: #48bb78; }
    .notification.error { border-left-color: #f56565; }
    .notification.show { transform: translateX(0); }
    .notification i { color: #667eea; }
    .notification.success i { color: #48bb78; }
    .notification.error i { color: #f56565; }
`;

const style = document.createElement('style');
style.textContent = notificationStyles;
document.head.appendChild(style);

// Add checkout modal styles
const checkoutStyles = `
    .checkout-modal, .confirmation-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
    }

    .checkout-content, .confirmation-content {
        background: white;
        border-radius: 15px;
        max-width: 900px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
    }

    .checkout-header, .confirmation-icon {
        text-align: center;
        padding: 20px;
    }

    .checkout-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #e9ecef;
    }

    .close-checkout {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: #666;
    }

    .checkout-body {
        padding: 30px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 40px;
    }

    .order-summary {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 10px;
    }

    .order-items {
        margin-bottom: 20px;
    }

    .order-item {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid #e9ecef;
    }

    .order-total {
        font-size: 1.2rem;
        font-weight: 600;
        color: #667eea;
        text-align: right;
        padding-top: 15px;
        border-top: 2px solid #667eea;
    }

    .checkout-form h3 {
        color: #333;
        margin-bottom: 20px;
    }

    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
    }

    .checkout-submit-btn {
        width: 100%;
        padding: 15px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 20px;
    }

    .confirmation-icon i {
        font-size: 4rem;
        color: #48bb78;
    }

    .confirmation-btn {
        background: #667eea;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 16px;
        cursor: pointer;
        margin-top: 20px;
    }

    @media (max-width: 768px) {
        .checkout-body {
            grid-template-columns: 1fr;
            gap: 20px;
        }

        .form-row {
            grid-template-columns: 1fr;
        }
    }
`;

const checkoutStyle = document.createElement('style');
checkoutStyle.textContent = checkoutStyles;
document.head.appendChild(checkoutStyle);