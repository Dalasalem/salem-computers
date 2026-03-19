// Admin Panel JavaScript - Full Functionality
class AdminPanel {
    constructor() {
        this.currentSection = 'dashboard';
        this.adminPassword = 'admin123'; // Default password
        this.productView = localStorage.getItem('productView') || 'grid';
        this.init();
    }

    init() {
        this.bindEvents();
        this.checkLoginStatus();
        this.updateProductViewButtons();
        this.loadData();
    }

    bindEvents() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Menu items
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', () => this.showSection(item.dataset.section));
        });

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }

        // Product form
        const productForm = document.getElementById('product-form');
        if (productForm) {
            productForm.addEventListener('submit', (e) => this.handleProductSubmit(e));
        }

        // Settings
        this.bindSettingsEvents();
    }

    bindSettingsEvents() {
        // Password change
        const newPasswordInput = document.getElementById('new-password');
        if (newPasswordInput) {
            newPasswordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.changePassword();
                }
            });
        }
    }

    updateProductViewButtons() {
        const gridBtn = document.getElementById('product-view-grid');
        const tableBtn = document.getElementById('product-view-table');
        if (!gridBtn || !tableBtn) return;

        if (this.productView === 'table') {
            gridBtn.classList.remove('active');
            tableBtn.classList.add('active');
        } else {
            tableBtn.classList.remove('active');
            gridBtn.classList.add('active');
        }

        const gridContainer = document.getElementById('products-grid');
        const tableContainer = document.getElementById('products-table-container');
        if (gridContainer) gridContainer.style.display = this.productView === 'grid' ? '' : 'none';
        if (tableContainer) tableContainer.style.display = this.productView === 'table' ? '' : 'none';
    }

    setProductView(view) {
        this.productView = view === 'table' ? 'table' : 'grid';
        localStorage.setItem('productView', this.productView);
        this.updateProductViewButtons();
        this.loadProducts();
    }

    checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
        const loginScreen = document.getElementById('login-screen');
        const adminDashboard = document.getElementById('admin-dashboard');

        if (isLoggedIn) {
            if (loginScreen) loginScreen.style.display = 'none';
            if (adminDashboard) adminDashboard.style.display = 'flex';
            this.showSection('dashboard');
        } else {
            if (loginScreen) loginScreen.style.display = 'flex';
            if (adminDashboard) adminDashboard.style.display = 'none';
        }
    }

    handleLogin(e) {
        e.preventDefault();
        const password = document.getElementById('admin-password').value;

        if (password === this.adminPassword) {
            localStorage.setItem('adminLoggedIn', 'true');
            this.showNotification('Login successful!', 'success');
            this.checkLoginStatus();
            this.loadData();
        } else {
            this.showNotification('Invalid password!', 'error');
        }
    }

    logout() {
        localStorage.removeItem('adminLoggedIn');
        this.showNotification('Logged out successfully', 'info');
        this.checkLoginStatus();
    }

    showSection(sectionName) {
        // Update active menu item
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const targetSection = document.getElementById(`${sectionName}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        this.currentSection = sectionName;

        // Load section-specific data
        switch (sectionName) {
            case 'dashboard':
                this.loadDashboardData();
                break;
            case 'orders':
                this.loadOrders();
                break;
            case 'bookings':
                this.loadBookings();
                break;
            case 'products':
                this.loadProducts();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
        }
    }

    loadData() {
        // Load all data types
        this.loadOrders();
        this.loadBookings();
        this.loadProducts();
        this.loadDashboardData();
    }

    loadDashboardData() {
        const orders = this.getOrders();
        const bookings = this.getBookings();
        const products = this.getProducts();

        // Update stats
        document.getElementById('total-orders').textContent = orders.length;
        document.getElementById('total-bookings').textContent = bookings.length;
        document.getElementById('total-products').textContent = products.length;

        // Calculate total sales
        const totalSales = orders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0);
        document.getElementById('total-sales').textContent = `KSh ${totalSales.toLocaleString()}`;

        // Update recent activity
        this.updateRecentActivity();
    }

    updateRecentActivity() {
        const activityList = document.getElementById('activity-list');
        if (!activityList) return;

        const orders = this.getOrders();
        const bookings = this.getBookings();

        let activities = [];

        // Recent orders
        orders.slice(-3).forEach(order => {
            activities.push({
                type: 'order',
                message: `New order from ${order.customerName || 'Customer'}`,
                time: order.date || new Date().toLocaleDateString(),
                icon: 'fas fa-shopping-cart'
            });
        });

        // Recent bookings
        bookings.slice(-3).forEach(booking => {
            activities.push({
                type: 'booking',
                message: `Service booking: ${booking.service || 'Service'}`,
                time: booking.date || new Date().toLocaleDateString(),
                icon: 'fas fa-calendar-check'
            });
        });

        // Sort by time (most recent first)
        activities.sort((a, b) => new Date(b.time) - new Date(a.time));
        activities = activities.slice(0, 5);

        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.message}</p>
                    <small>${activity.time}</small>
                </div>
            </div>
        `).join('');
    }

    // Orders Management
    getOrders() {
        return JSON.parse(localStorage.getItem('salemOrders') || '[]');
    }

    loadOrders() {
        const orders = this.getOrders();
        const tbody = document.getElementById('orders-table-body');
        if (!tbody) return;

        if (orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="no-data">No orders found</td></tr>';
            return;
        }

        tbody.innerHTML = orders.map(order => `
            <tr>
                <td>#${order.id || 'N/A'}</td>
                <td>${order.customerName || 'N/A'}</td>
                <td>${order.items ? order.items.length : 0} items</td>
                <td>KSh ${parseFloat(order.total || 0).toLocaleString()}</td>
                <td><span class="status-badge status-${order.status || 'pending'}">${order.status || 'pending'}</span></td>
                <td>${order.date || 'N/A'}</td>
                <td>
                    <button class="action-btn" onclick="adminPanel.viewOrderDetails('${order.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="action-btn secondary" onclick="adminPanel.updateOrderStatus('${order.id}', 'completed')">
                        <i class="fas fa-check"></i> Complete
                    </button>
                </td>
            </tr>
        `).join('');
    }

    viewOrderDetails(orderId) {
        const orders = this.getOrders();
        const order = orders.find(o => o.id === orderId);
        if (!order) return;

        const modal = document.getElementById('order-modal');
        const modalBody = document.getElementById('order-modal-body');

        modalBody.innerHTML = `
            <div class="order-details">
                <div class="form-row">
                    <div class="form-group">
                        <label>Order ID</label>
                        <input type="text" value="#${order.id}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="text" value="${order.date}" readonly>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Customer Name</label>
                        <input type="text" value="${order.customerName}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="text" value="${order.customerPhone || 'N/A'}" readonly>
                    </div>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" value="${order.customerEmail || 'N/A'}" readonly>
                </div>
                <div class="form-group">
                    <label>Items</label>
                    <div class="order-items">
                        ${order.items ? order.items.map(item => `
                            <div class="order-item">
                                <span>${item.name} (x${item.quantity})</span>
                                <span>KSh ${parseFloat(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                        `).join('') : 'No items'}
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Status</label>
                        <select onchange="adminPanel.updateOrderStatus('${order.id}', this.value)">
                            <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                            <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                            <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Total Amount</label>
                        <input type="text" value="KSh ${parseFloat(order.total || 0).toLocaleString()}" readonly>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }

    updateOrderStatus(orderId, newStatus) {
        const orders = this.getOrders();
        const orderIndex = orders.findIndex(o => o.id === orderId);

        if (orderIndex !== -1) {
            orders[orderIndex].status = newStatus;
            localStorage.setItem('salemOrders', JSON.stringify(orders));
            this.loadOrders();
            this.loadDashboardData();
            this.showNotification(`Order status updated to ${newStatus}`, 'success');
        }
    }

    // Bookings Management
    getBookings() {
        return JSON.parse(localStorage.getItem('salemBookings') || '[]');
    }

    loadBookings() {
        const bookings = this.getBookings();
        const tbody = document.getElementById('bookings-table-body');
        if (!tbody) return;

        if (bookings.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="no-data">No bookings found</td></tr>';
            return;
        }

        tbody.innerHTML = bookings.map(booking => `
            <tr>
                <td>#${booking.id || 'N/A'}</td>
                <td>${booking.customerName || 'N/A'}</td>
                <td>${booking.service || 'N/A'}</td>
                <td><span class="urgency-badge urgency-${booking.urgency || 'normal'}">${booking.urgency || 'normal'}</span></td>
                <td><span class="status-badge status-${booking.status || 'pending'}">${booking.status || 'pending'}</span></td>
                <td>${booking.date || 'N/A'}</td>
                <td>
                    <button class="action-btn" onclick="adminPanel.viewBookingDetails('${booking.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="action-btn secondary" onclick="adminPanel.updateBookingStatus('${booking.id}', 'confirmed')">
                        <i class="fas fa-check"></i> Confirm
                    </button>
                </td>
            </tr>
        `).join('');
    }

    viewBookingDetails(bookingId) {
        const bookings = this.getBookings();
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) return;

        const modal = document.getElementById('booking-modal');
        const modalBody = document.getElementById('booking-modal-body');

        modalBody.innerHTML = `
            <div class="booking-details">
                <div class="form-row">
                    <div class="form-group">
                        <label>Booking ID</label>
                        <input type="text" value="#${booking.id}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="text" value="${booking.date}" readonly>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Customer Name</label>
                        <input type="text" value="${booking.customerName}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="text" value="${booking.customerPhone || 'N/A'}" readonly>
                    </div>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" value="${booking.customerEmail || 'N/A'}" readonly>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Service Type</label>
                        <input type="text" value="${booking.service}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Urgency</label>
                        <input type="text" value="${booking.urgency}" readonly>
                    </div>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea readonly>${booking.description || 'No description provided'}</textarea>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Status</label>
                        <select onchange="adminPanel.updateBookingStatus('${booking.id}', this.value)">
                            <option value="pending" ${booking.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="confirmed" ${booking.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="in-progress" ${booking.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                            <option value="completed" ${booking.status === 'completed' ? 'selected' : ''}>Completed</option>
                            <option value="cancelled" ${booking.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Preferred Date</label>
                        <input type="text" value="${booking.preferredDate || 'N/A'}" readonly>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }

    updateBookingStatus(bookingId, newStatus) {
        const bookings = this.getBookings();
        const bookingIndex = bookings.findIndex(b => b.id === bookingId);

        if (bookingIndex !== -1) {
            bookings[bookingIndex].status = newStatus;
            localStorage.setItem('salemBookings', JSON.stringify(bookings));
            this.loadBookings();
            this.loadDashboardData();
            this.showNotification(`Booking status updated to ${newStatus}`, 'success');
        }
    }

    // Products Management
    getProducts() {
        return JSON.parse(localStorage.getItem('salemProducts') || '[]');
    }

    loadProducts() {
        const products = this.getProducts();
        this.renderProductsGrid(products);
        this.renderProductsTable(products);
        this.updateProductViewButtons();
    }

    renderProductsGrid(products) {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        if (products.length === 0) {
            grid.innerHTML = '<div class="no-data">No products found. Click "Add New Product" to get started.</div>';
            return;
        }

        grid.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">KSh ${parseFloat(product.price || 0).toLocaleString()}</div>
                    <div class="product-description">${product.description || 'No description available'}</div>
                    <div class="product-actions">
                        <button class="action-btn secondary" onclick="adminPanel.editProduct('${product.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn danger" onclick="adminPanel.deleteProduct('${product.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderProductsTable(products) {
        const tbody = document.getElementById('products-table-body');
        if (!tbody) return;

        if (products.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="no-data">No products found. Click "Add New Product" to get started.</td></tr>';
            return;
        }

        tbody.innerHTML = products.map(product => `
            <tr>
                <td class="product-table-name">
                    <div class="product-table-thumbnail">
                        <img src="${product.image || 'https://via.placeholder.com/64x64?text=No+Image'}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/64x64?text=No+Image'">
                    </div>
                    <div>
                        <div class="product-table-title">${product.name}</div>
                        <div class="product-table-subtext">${product.category || 'Uncategorized'}</div>
                    </div>
                </td>
                <td>KSh ${parseFloat(product.price || 0).toLocaleString()}</td>
                <td>${product.category || '—'}</td>
                <td>${product.badge || '—'}</td>
                <td>
                    <button class="action-btn secondary" onclick="adminPanel.editProduct('${product.id}')">
                        <i class="fas fa-edit"></i>
                        Edit
                    </button>
                    <button class="action-btn danger" onclick="adminPanel.deleteProduct('${product.id}')">
                        <i class="fas fa-trash"></i>
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');
    }

    showAddProductModal() {
        document.getElementById('product-modal-title').textContent = 'Add New Product';
        document.getElementById('product-id').value = '';
        document.getElementById('product-form').reset();
        document.getElementById('product-modal').classList.add('active');
    }

    editProduct(productId) {
        const products = this.getProducts();
        const product = products.find(p => p.id === productId);
        if (!product) return;

        document.getElementById('product-modal-title').textContent = 'Edit Product';
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name || '';
        document.getElementById('product-price').value = product.price || '';
        document.getElementById('product-category').value = product.category || '';
        document.getElementById('product-badge').value = product.badge || '';
        document.getElementById('product-image').value = product.image || '';
        document.getElementById('product-description').value = product.description || '';
        document.getElementById('product-specs').value = product.specs || '';

        document.getElementById('product-modal').classList.add('active');
    }

    handleProductSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const productData = {
            id: formData.get('product-id') || Date.now().toString(),
            name: formData.get('product-name'),
            price: parseFloat(formData.get('product-price')),
            category: formData.get('product-category'),
            badge: formData.get('product-badge'),
            image: formData.get('product-image'),
            description: formData.get('product-description'),
            specs: formData.get('product-specs'),
            dateAdded: new Date().toISOString()
        };

        const products = this.getProducts();
        const existingIndex = products.findIndex(p => p.id === productData.id);

        if (existingIndex !== -1) {
            products[existingIndex] = productData;
            this.showNotification('Product updated successfully!', 'success');
        } else {
            products.push(productData);
            this.showNotification('Product added successfully!', 'success');
        }

        localStorage.setItem('salemProducts', JSON.stringify(products));
        this.loadProducts();
        this.loadDashboardData();
        this.closeModal('product-modal');
    }

    deleteProduct(productId) {
        if (!confirm('Are you sure you want to delete this product?')) return;

        const products = this.getProducts();
        const filteredProducts = products.filter(p => p.id !== productId);

        localStorage.setItem('salemProducts', JSON.stringify(filteredProducts));
        this.loadProducts();
        this.loadDashboardData();
        this.showNotification('Product deleted successfully!', 'success');
    }

    // Analytics
    loadAnalytics() {
        const orders = this.getOrders();
        const bookings = this.getBookings();

        // Calculate metrics
        const completedOrders = orders.filter(o => o.status === 'completed').length;
        const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0);
        const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;

        // Update analytics cards
        document.getElementById('sales-trend').textContent = `+${Math.round((completedOrders / Math.max(orders.length, 1)) * 100)}%`;
        document.getElementById('customer-growth').textContent = `+${Math.round((confirmedBookings / Math.max(bookings.length, 1)) * 100)}%`;
        document.getElementById('avg-rating').textContent = '4.8';
        document.getElementById('response-time').textContent = '2.3h';
    }

    // Settings
    changePassword() {
        const newPassword = document.getElementById('new-password').value;
        if (!newPassword) {
            this.showNotification('Please enter a new password', 'error');
            return;
        }

        this.adminPassword = newPassword;
        document.getElementById('new-password').value = '';
        this.showNotification('Password changed successfully!', 'success');
    }

    clearAllData() {
        if (!confirm('Are you sure you want to clear ALL data? This action cannot be undone!')) return;

        localStorage.removeItem('salemOrders');
        localStorage.removeItem('salemBookings');
        localStorage.removeItem('salemProducts');

        this.loadData();
        this.showNotification('All data cleared successfully!', 'warning');
    }

    // Filters
    filterOrders() {
        const statusFilter = document.getElementById('order-status-filter').value;
        const searchTerm = document.getElementById('order-search').value.toLowerCase();

        const orders = this.getOrders();
        let filteredOrders = orders;

        if (statusFilter !== 'all') {
            filteredOrders = filteredOrders.filter(order => order.status === statusFilter);
        }

        if (searchTerm) {
            filteredOrders = filteredOrders.filter(order =>
                (order.customerName || '').toLowerCase().includes(searchTerm) ||
                (order.id || '').toLowerCase().includes(searchTerm)
            );
        }

        this.displayFilteredOrders(filteredOrders);
    }

    displayFilteredOrders(orders) {
        const tbody = document.getElementById('orders-table-body');
        if (orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="no-data">No orders match your filters</td></tr>';
            return;
        }

        tbody.innerHTML = orders.map(order => `
            <tr>
                <td>#${order.id || 'N/A'}</td>
                <td>${order.customerName || 'N/A'}</td>
                <td>${order.items ? order.items.length : 0} items</td>
                <td>KSh ${parseFloat(order.total || 0).toLocaleString()}</td>
                <td><span class="status-badge status-${order.status || 'pending'}">${order.status || 'pending'}</span></td>
                <td>${order.date || 'N/A'}</td>
                <td>
                    <button class="action-btn" onclick="adminPanel.viewOrderDetails('${order.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="action-btn secondary" onclick="adminPanel.updateOrderStatus('${order.id}', 'completed')">
                        <i class="fas fa-check"></i> Complete
                    </button>
                </td>
            </tr>
        `).join('');
    }

    filterBookings() {
        const statusFilter = document.getElementById('booking-status-filter').value;
        const serviceFilter = document.getElementById('service-filter').value;

        const bookings = this.getBookings();
        let filteredBookings = bookings;

        if (statusFilter !== 'all') {
            filteredBookings = filteredBookings.filter(booking => booking.status === statusFilter);
        }

        if (serviceFilter !== 'all') {
            filteredBookings = filteredBookings.filter(booking => booking.service.toLowerCase().includes(serviceFilter));
        }

        this.displayFilteredBookings(filteredBookings);
    }

    displayFilteredBookings(bookings) {
        const tbody = document.getElementById('bookings-table-body');
        if (bookings.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="no-data">No bookings match your filters</td></tr>';
            return;
        }

        tbody.innerHTML = bookings.map(booking => `
            <tr>
                <td>#${booking.id || 'N/A'}</td>
                <td>${booking.customerName || 'N/A'}</td>
                <td>${booking.service || 'N/A'}</td>
                <td><span class="urgency-badge urgency-${booking.urgency || 'normal'}">${booking.urgency || 'normal'}</span></td>
                <td><span class="status-badge status-${booking.status || 'pending'}">${booking.status || 'pending'}</span></td>
                <td>${booking.date || 'N/A'}</td>
                <td>
                    <button class="action-btn" onclick="adminPanel.viewBookingDetails('${booking.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="action-btn secondary" onclick="adminPanel.updateBookingStatus('${booking.id}', 'confirmed')">
                        <i class="fas fa-check"></i> Confirm
                    </button>
                </td>
            </tr>
        `).join('');
    }

    // Export Data
    exportData() {
        const data = {
            orders: this.getOrders(),
            bookings: this.getBookings(),
            products: this.getProducts(),
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `salem-computers-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Data exported successfully!', 'success');
    }

    // Modal Management
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Notifications
    showNotification(message, type = 'info', duration = 5000) {
        const container = document.getElementById('notification-container');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;

        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        notification.innerHTML = `
            <div class="notification-icon">
                <i class="${iconMap[type] || iconMap.info}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        container.appendChild(notification);

        // Auto remove after duration
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    }
}

// Global functions for onclick handlers
function showSection(section) {
    if (window.adminPanel) {
        window.adminPanel.showSection(section);
    }
}

function closeModal(modalId) {
    if (window.adminPanel) {
        window.adminPanel.closeModal(modalId);
    }
}

// Initialize admin panel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.adminPanel = new AdminPanel();
});

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});