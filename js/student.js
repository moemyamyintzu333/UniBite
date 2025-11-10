// UniBite - Student Dashboard Controller
// Handles student dashboard functionality

const StudentController = {
    
    currentSection: 'menu',
    
    init() {
        // Check authentication and role
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        
        if (currentUser.role !== 'student') {
            window.location.href = 'admin.html';
            return;
        }
        
        // Ensure test data is loaded (development mode)
        this.ensureTestData();
        
        // Set up the interface
        this.setupEventListeners();
        this.updateUserInfo();
        this.updateCartBadge();
        this.loadSectionData('menu');
        
        console.log('Student dashboard initialized');
    },
    
    ensureTestData() {
        // Check if we have menu items
        const menuItems = Menu.getAllItems();
        if (menuItems.length === 0) {
            console.log('No menu items found, loading test data...');
            if (window.TestData) {
                TestData.loadAllTestData();
            }
        }
    },
    
    setupEventListeners() {
        // Navigation
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const section = btn.getAttribute('data-section');
                this.switchSection(section);
            });
        });
        
        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
        
        this.setupMenuEventListeners();
    },
    
    setupMenuEventListeners() {
        // Menu event listeners
        const menuList = document.getElementById('menuItemsList');
        if (menuList) {
            menuList.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-cart-btn')) {
                    const itemId = e.target.getAttribute('data-id');
                    this.handleAddToCart(itemId);
                }
            });
        }
        
        // Refresh menu button
        const refreshMenuBtn = document.getElementById('refreshMenuBtn');
        if (refreshMenuBtn) {
            refreshMenuBtn.addEventListener('click', () => {
                this.handleRefreshMenu();
            });
        }
    },
    setupCartEventListeners() {
        // Check authentication and role
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        
        if (currentUser.role !== 'student') {
            Messages.showError('Access denied. Student account required.');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            return;
        }
        
        // Set up the interface
        this.setupEventListeners();
        this.updateUserInfo();
        this.updateCartBadge();
        this.loadSectionData('menu');
        
        console.log('Student dashboard initialized');
    },
    
    setupEventListeners() {
        // Navigation
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const section = btn.getAttribute('data-section');
                this.switchSection(section);
            });
        });
        
        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
        
        // Menu interactions
        this.setupMenuEventListeners();
        
        // Cart interactions
        this.setupCartEventListeners();
    },
    
    setupMenuEventListeners() {
        // Menu items list (delegated events)
        const menuList = document.getElementById('menuItemsList');
        if (menuList) {
            menuList.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-cart-btn')) {
                    const itemId = e.target.getAttribute('data-id');
                    this.handleAddToCart(itemId);
                }
            });
        }
    },
    
    setupCartEventListeners() {
        // Cart items (delegated events)
        const cartItems = document.getElementById('cartItems');
        if (cartItems) {
            cartItems.addEventListener('click', (e) => {
                if (e.target.classList.contains('remove-btn')) {
                    const cartItemId = e.target.getAttribute('data-id');
                    this.handleRemoveFromCart(cartItemId);
                }
            });
            
            cartItems.addEventListener('change', (e) => {
                if (e.target.classList.contains('quantity-input')) {
                    const cartItemId = e.target.getAttribute('data-id');
                    const quantity = e.target.value;
                    this.handleUpdateQuantity(cartItemId, quantity);
                }
            });
        }
        
        // Cart actions
        const clearCartBtn = document.getElementById('clearCartBtn');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => {
                this.handleClearCart();
            });
        }
        
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.handleCheckout();
            });
        }
    },
    
    switchSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');
        
        // Update sections
        document.querySelectorAll('.student-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');
        
        // Load section data
        this.currentSection = section;
        this.loadSectionData(section);
    },
    
    loadSectionData(section) {
        switch (section) {
            case 'menu':
                this.loadMenuItems();
                break;
            case 'orders':
                this.loadOrders();
                break;
        }
    },
    
    updateUserInfo() {
        const currentUser = Auth.getCurrentUser();
        const userElement = document.getElementById('currentUser');
        if (userElement && currentUser) {
            userElement.textContent = `${currentUser.username} (Student)`;
        }
    },
    
    updateCartBadge() {
        // Hide cart badge since we removed cart functionality
        const cartBadge = document.getElementById('cartBadge');
        
        if (cartBadge) {
            cartBadge.style.display = 'none';
        }
    },
    
    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            Auth.logout();
            window.location.href = 'index.html';
        }
    },
    
    // Menu methods
    loadMenuItems() {
        const container = document.getElementById('menuItemsList');
        if (!container) return;
        
        const items = Menu.getAvailableItems();
        
        if (items.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No menu items available at the moment.</p></div>';
            return;
        }
        
        // Group items by category
        const foodItems = items.filter(item => item.category === 'food');
        const drinkItems = items.filter(item => item.category === 'drink');
        const otherItems = items.filter(item => !item.category || (item.category !== 'food' && item.category !== 'drink'));
        
        let html = '';
        
        // Food Section
        if (foodItems.length > 0) {
            html += `
                <div class="menu-category">
                    <h3 class="category-title">🍽️ Food</h3>
                    <div class="menu-grid">
                        ${foodItems.map(item => this.renderMenuItem(item)).join('')}
                    </div>
                </div>
            `;
        }
        
        // Drinks Section
        if (drinkItems.length > 0) {
            html += `
                <div class="menu-category">
                    <h3 class="category-title">🥤 Drinks</h3>
                    <div class="menu-grid">
                        ${drinkItems.map(item => this.renderMenuItem(item)).join('')}
                    </div>
                </div>
            `;
        }
        
        // Other Items
        if (otherItems.length > 0) {
            html += `
                <div class="menu-category">
                    <h3 class="category-title">🍴 Other Items</h3>
                    <div class="menu-grid">
                        ${otherItems.map(item => this.renderMenuItem(item)).join('')}
                    </div>
                </div>
            `;
        }
        
        container.innerHTML = html;
    },
    
    renderMenuItem(item) {
        return `
            <div class="menu-item">
                <div class="menu-item-header">
                    <div class="menu-item-info">
                        <h3>${item.name}</h3>
                        <div class="menu-item-description">${item.description || 'Delicious menu item'}</div>
                    </div>
                    <div class="menu-item-price">₿${item.price}</div>
                </div>
                <div class="menu-item-body">
                    <div class="menu-item-actions">
                        <button class="add-to-cart-btn" data-id="${item.id}">
                            🛒 Order Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    handleRefreshMenu() {
        this.showSimpleMessage('Refreshing menu...', 'info');
        
        setTimeout(() => {
            this.loadMenuItems();
            this.hideSimpleMessage();
            this.showSimpleMessage('Menu refreshed!', 'success');
            
            // Hide success message after 2 seconds
            setTimeout(() => {
                this.hideSimpleMessage();
            }, 2000);
        }, 500);
    },
    
    handleAddToCart(itemId) {
        // Default quantity is 1 since we removed quantity controls
        const quantity = 1;
        
        this.showSimpleMessage('Placing order...', 'info');
        
        setTimeout(() => {
            // Get the menu item details
            const menuItem = Menu.getItemById(itemId);
            if (!menuItem) {
                this.hideSimpleMessage();
                this.showSimpleMessage('Menu item not found', 'error');
                return;
            }
            
            // Create order data
            const orderData = {
                items: [{
                    menuItemId: itemId,
                    quantity: quantity,
                    menuItem: menuItem
                }]
            };
            
            // Place order directly
            const result = Orders.createOrder(orderData);
            
            this.hideSimpleMessage();
            
            if (result.success) {
                this.showSimpleMessage(`Order placed successfully! Total: ₿${quantity * menuItem.price}`, 'success');
                
                // Show success message for longer
                setTimeout(() => {
                    this.hideSimpleMessage();
                }, 3000);
            } else {
                this.showSimpleMessage(result.error, 'error');
            }
        }, 300);
    },
    
    // Simple message system for this page  
    showSimpleMessage(message, type = 'info') {
        this.hideSimpleMessage();
        
        const messageDiv = document.createElement('div');
        messageDiv.id = 'simple-message';
        messageDiv.className = `simple-message simple-message-${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
    },
    
    hideSimpleMessage() {
        const existing = document.getElementById('simple-message');
        if (existing) {
            existing.remove();
        }
    },
    
    // Cart methods
    loadCart() {
        const container = document.getElementById('cartItems');
        const totalElement = document.getElementById('cartTotal');
        
        if (!container) return;
        
        const cartSummary = Cart.getCartSummary();
        
        if (cartSummary.items.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>Your cart is empty.</p></div>';
            if (totalElement) totalElement.textContent = '₿0';
            return;
        }
        
        container.innerHTML = cartSummary.items.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <div class="cart-item-title">${item.menuItem.name}</div>
                    <div class="cart-item-price">₿${item.menuItem.price} each</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="StudentController.handleUpdateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="StudentController.handleUpdateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                    <div class="cart-item-subtotal">₿${item.subtotal}</div>
                    <button class="btn btn-secondary remove-btn" onclick="StudentController.handleRemoveFromCart('${item.id}')">
                        Remove
                    </button>
                </div>
            </div>
        `).join('');
        
        if (totalElement) {
            totalElement.innerHTML = `
                <div class="cart-total">
                    <h3>Total Amount</h3>
                    <div class="total-amount">₿${cartSummary.total}</div>
                </div>
            `;
        }
        
        if (totalElement) {
            totalElement.textContent = `$${cartSummary.total.toFixed(2)}`;
        }
        
        this.updateCartBadge();
    },
    
    handleRemoveFromCart(cartItemId) {
        Messages.showConfirmation(
            'Remove this item from your cart?',
            () => {
                const result = Cart.removeItem(cartItemId);
                
                if (result.success) {
                    Messages.showSuccess(result.message);
                    this.loadCart();
                } else {
                    Messages.showError(result.error);
                }
            }
        );
    },
    
    handleUpdateQuantity(cartItemId, quantity) {
        // Validate quantity
        const validation = Validation.validateQuantity(quantity);
        if (!validation.valid) {
            Messages.showError(validation.errors.join(', '));
            this.loadCart(); // Reset to original quantity
            return;
        }
        
        const result = Cart.updateQuantity(cartItemId, validation.quantity);
        
        if (result.success) {
            this.loadCart();
        } else {
            Messages.showError(result.error);
            this.loadCart(); // Reset to original quantity
        }
    },
    
    handleClearCart() {
        if (Cart.isEmpty()) {
            Messages.showWarning('Your cart is already empty!');
            return;
        }
        
        Messages.showConfirmation(
            'Clear your entire cart?',
            () => {
                const result = Cart.clearCart();
                
                if (result.success) {
                    Messages.showSuccess(result.message);
                    this.loadCart();
                } else {
                    Messages.showError(result.error);
                }
            }
        );
    },
    
    handleCheckout() {
        if (Cart.isEmpty()) {
            Messages.showWarning('Your cart is empty!');
            return;
        }
        
        Messages.showConfirmation(
            'Place this order?',
            () => {
                Loading.show('Placing your order...');
                
                setTimeout(() => {
                    const result = Cart.checkout();
                    
                    Loading.hide();
                    
                    if (result.success) {
                        Messages.showSuccess(result.message);
                        this.loadCart();
                        
                        // Switch to orders section to show the new order
                        setTimeout(() => {
                            this.switchSection('orders');
                        }, 1500);
                    } else {
                        Messages.showError(result.error);
                    }
                }, 800);
            }
        );
    },
    
    // Orders methods
    loadOrders() {
        const container = document.getElementById('ordersList');
        if (!container) return;
        
        const orders = Orders.getUserOrders();
        
        if (orders.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>You have no orders yet.</p></div>';
            return;
        }
        
        container.innerHTML = orders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <h4>Order #${order.id}</h4>
                    <span class="order-date">${new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div class="order-details">
                    <div class="order-status-section">
                        <strong>Status:</strong> 
                        <span class="status-badge status-${order.status}">
                            ${order.status === 'completed' ? 'READY FOR PICKUP' : order.status.toUpperCase()}
                        </span>
                    </div>
                    <p><strong>Total:</strong> ₿${order.total.toFixed(2)}</p>
                    <div class="order-items">
                        <strong>Items:</strong>
                        <ul>
                            ${order.items.map(item => `
                                <li>${item.menuItemName} x${item.quantity} - ₿${item.subtotal.toFixed(2)}</li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `).join('');
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    StudentController.init();
    
    // Listen for order updates from admin
    window.addEventListener('orderUpdated', (event) => {
        const updatedOrder = event.detail.order;
        const currentUser = Auth.getCurrentUser();
        
        // Only refresh if the updated order belongs to current user
        if (currentUser && updatedOrder.userId === currentUser.id) {
            console.log('Order updated, refreshing student view:', updatedOrder.id);
            StudentController.loadOrders();
        }
    });
    
    // Auto-refresh orders every 30 seconds as backup
    setInterval(() => {
        // Only refresh if we're on the "View Orders" tab
        const ordersTab = document.querySelector('.tab.active[data-tab="orders"]');
        if (ordersTab) {
            console.log('Auto-refreshing orders...');
            StudentController.loadOrders();
        }
    }, 30000); // Refresh every 30 seconds
});

// Make available globally
window.StudentController = StudentController;