// UniBite - Main Application Controller
// Coordinates all application functionality and UI updates

/**
 * Main Application Controller
 * Handles UI updates, navigation, and coordinates all modules
 */

const App = {
    
    // Initialize application
    init() {
        console.log('Initializing UniBite application...');
        
        // Hide loading screen
        document.getElementById('loading').style.display = 'none';
        
        // Check if user is logged in
        const currentUser = Auth.getCurrentUser();
        
        if (currentUser) {
            console.log('User logged in:', currentUser.username);
            this.showUserInterface(currentUser.role);
        } else {
            console.log('No user logged in, showing login form');
            this.showAuthSection();
        }
        
        // Set up event listeners
        this.setupEventListeners();
        
        console.log('Application initialized successfully');
    },
    
    // Set up all event listeners
    setupEventListeners() {
        // Auth form listeners
        this.setupAuthListeners();
        
        // Admin interface listeners
        this.setupAdminListeners();
        
        // Student interface listeners
        this.setupStudentListeners();
        
        // Logout listeners
        const logoutBtns = document.querySelectorAll('#logout-btn, #logoutBtn');
        logoutBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleLogout();
            });
        });
    },
    
    // Authentication event listeners
    setupAuthListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
        
        // Signup form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup();
            });
        }
        
        // Show signup link
        const showSignupLink = document.getElementById('showSignup');
        if (showSignupLink) {
            showSignupLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSignupForm();
            });
        }
        
        // Show login link
        const showLoginLink = document.getElementById('showLogin');
        if (showLoginLink) {
            showLoginLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showLoginForm();
            });
        }
    },
    
    // Admin interface event listeners
    setupAdminListeners() {
        // Add meal button
        const addMealBtn = document.getElementById('add-meal-btn');
        if (addMealBtn) {
            addMealBtn.addEventListener('click', () => {
                this.showAddMealForm();
            });
        }
        
        // Meal form
        const mealForm = document.getElementById('meal-form');
        if (mealForm) {
            mealForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSaveMeal();
            });
        }
        
        // Cancel meal form
        const cancelMealBtn = document.getElementById('cancel-meal-btn');
        if (cancelMealBtn) {
            cancelMealBtn.addEventListener('click', () => {
                this.hideMealForm();
            });
        }
        
        // Menu items container for edit/delete actions
        const adminMenuItems = document.getElementById('admin-menu-items');
        if (adminMenuItems) {
            adminMenuItems.addEventListener('click', (e) => {
                if (e.target.classList.contains('edit-meal-btn')) {
                    const itemId = e.target.getAttribute('data-id');
                    this.handleEditMeal(itemId);
                } else if (e.target.classList.contains('delete-meal-btn')) {
                    const itemId = e.target.getAttribute('data-id');
                    this.handleDeleteMeal(itemId);
                } else if (e.target.classList.contains('toggle-availability-btn')) {
                    const itemId = e.target.getAttribute('data-id');
                    this.handleToggleAvailability(itemId);
                }
            });
        }
        
        // Orders list for status updates
        const ordersList = document.getElementById('orders-list');
        if (ordersList) {
            ordersList.addEventListener('change', (e) => {
                if (e.target.classList.contains('order-status-select')) {
                    const orderId = e.target.getAttribute('data-order-id');
                    const newStatus = e.target.value;
                    this.handleUpdateOrderStatus(orderId, newStatus);
                }
            });
        }
    },
    
    // Student interface event listeners
    setupStudentListeners() {
        // Student menu items for add to cart
        const studentMenuItems = document.getElementById('student-menu-items');
        if (studentMenuItems) {
            studentMenuItems.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-cart-btn')) {
                    const itemId = e.target.getAttribute('data-id');
                    this.handleAddToCart(itemId);
                }
            });
        }
        
        // Cart items for quantity updates and removal
        const cartItems = document.getElementById('cart-items');
        if (cartItems) {
            cartItems.addEventListener('click', (e) => {
                if (e.target.classList.contains('remove-cart-item-btn')) {
                    const cartItemId = e.target.getAttribute('data-id');
                    this.handleRemoveFromCart(cartItemId);
                }
            });
            
            cartItems.addEventListener('change', (e) => {
                if (e.target.classList.contains('cart-quantity-input')) {
                    const cartItemId = e.target.getAttribute('data-id');
                    const quantity = e.target.value;
                    this.handleUpdateCartQuantity(cartItemId, quantity);
                }
            });
        }
        
        // Place order button
        const placeOrderBtn = document.getElementById('place-order-btn');
        if (placeOrderBtn) {
            placeOrderBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handlePlaceOrder();
            });
        }
        
        // Clear cart button
        const clearCartBtn = document.getElementById('clear-cart-btn');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleClearCart();
            });
        }
    },
    
    // Show appropriate interface based on user role
    showUserInterface(role) {
        const authSection = document.getElementById('authSection');
        const mainApp = document.getElementById('main-app');
        const adminView = document.getElementById('admin-view');
        const studentSection = document.getElementById('studentSection');
        
        authSection.style.display = 'none';
        mainApp.style.display = 'block';
        
        if (role === 'admin') {
            adminView.style.display = 'block';
            studentSection.style.display = 'none';
            this.loadAdminData();
        } else {
            adminView.style.display = 'none';
            studentSection.style.display = 'block';
            this.loadStudentData();
        }
        
        // Update user info
        this.updateUserInfo();
    },
    
    // Show auth section
    showAuthSection() {
        const authSection = document.getElementById('authSection');
        const mainApp = document.getElementById('main-app');
        const studentSection = document.getElementById('studentSection');
        
        authSection.style.display = 'block';
        mainApp.style.display = 'none';
        studentSection.style.display = 'none';
        
        this.showLoginForm();
    },
    
    // Show login form
    showLoginForm() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        
        if (loginForm && signupForm) {
            loginForm.style.display = 'block';
            signupForm.style.display = 'none';
        }
    },
    
    // Show signup form
    showSignupForm() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        
        if (loginForm && signupForm) {
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
        }
    },
    
    // Show add meal form
    showAddMealForm() {
        const formContainer = document.getElementById('meal-form-container');
        const formTitle = document.getElementById('meal-form-title');
        const form = document.getElementById('meal-form');
        
        if (formContainer && formTitle && form) {
            formTitle.textContent = 'Add New Meal';
            form.reset();
            document.getElementById('meal-id').value = '';
            formContainer.style.display = 'block';
        }
    },
    
    // Hide meal form
    hideMealForm() {
        const formContainer = document.getElementById('meal-form-container');
        if (formContainer) {
            formContainer.style.display = 'none';
        }
    },
    
    // Update user info display
    updateUserInfo() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) return;
        
        const userInfoElement = document.getElementById('current-user');
        if (userInfoElement) {
            userInfoElement.textContent = `${currentUser.username} (${currentUser.role})`;
        }
    },
    
    // Load admin data
    loadAdminData() {
        this.loadAdminMenuItems();
        this.loadAdminOrders();
    },
    
    // Load student data
    loadStudentData() {
        this.loadStudentMenu();
        this.loadStudentCart();
        this.loadStudentOrders();
    },
    
    // Authentication handlers
    handleLogin() {
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        // Validate form
        const validation = Validation.validateLoginForm(username, password);
        if (!validation.valid) {
            Validation.showFormErrors('loginForm', validation.errors);
            return;
        }
        
        // Show loading
        Loading.show('Logging in...');
        
        // Simulate async operation
        setTimeout(() => {
            const result = Auth.login(username, password);
            
            Loading.hide();
            
            if (result.success) {
                Messages.showSuccess('Login successful!');
                this.showUserInterface(result.user.role);
                Validation.clearFormErrors('loginForm');
            } else {
                Messages.showError(result.error);
            }
        }, 500);
    },
    
    handleSignup() {
        const username = document.getElementById('signupUsername').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        const role = document.getElementById('signupRole').value;
        
        // Validate form
        const validation = Validation.validateSignupForm(username, password, confirmPassword, role);
        if (!validation.valid) {
            Validation.showFormErrors('signupForm', validation.errors);
            return;
        }
        
        // Show loading
        Loading.show('Creating account...');
        
        // Simulate async operation
        setTimeout(() => {
            const result = Auth.signup(username, password, confirmPassword, role);
            
            Loading.hide();
            
            if (result.success) {
                Messages.showSuccess('Account created successfully! Please log in.');
                this.showLoginForm();
                // Clear signup form
                document.getElementById('signupForm').reset();
                Validation.clearFormErrors('signupForm');
            } else {
                Messages.showError(result.error);
            }
        }, 500);
    },
    
    handleLogout() {
        Messages.showConfirmation('Are you sure you want to logout?', () => {
            Auth.logout();
            Messages.showSuccess('Logged out successfully!');
            this.showAuthSection();
        });
    },
    
    // Admin handlers
    handleSaveMeal() {
        const mealId = document.getElementById('meal-id').value;
        const name = document.getElementById('meal-name').value;
        const description = document.getElementById('meal-description').value;
        const price = document.getElementById('meal-price').value;
        
        // Validate form
        const validation = Validation.validateMenuItemForm(name, description, price);
        if (!validation.valid) {
            Validation.showFormErrors('meal-form', validation.errors);
            return;
        }
        
        const mealData = {
            name: name,
            description: description,
            price: price,
            available: true
        };
        
        // Show loading on save button
        const saveBtn = document.getElementById('save-meal-btn');
        Loading.showForElement(saveBtn, 'Saving...');
        
        // Simulate async operation
        setTimeout(() => {
            let result;
            if (mealId) {
                // Update existing meal
                result = Menu.updateItem(mealId, mealData);
            } else {
                // Create new meal
                result = Menu.createItem(mealData);
            }
            
            Loading.hideForElement(saveBtn);
            
            if (result.success) {
                Messages.showSuccess(mealId ? 'Meal updated successfully!' : 'Meal added successfully!');
                this.hideMealForm();
                this.loadAdminMenuItems();
                Validation.clearFormErrors('meal-form');
            } else {
                Messages.showError(result.error);
            }
        }, 500);
    },
    
    handleEditMeal(itemId) {
        const item = Menu.getItemById(itemId);
        if (!item) return;
        
        // Fill form with item data
        document.getElementById('meal-id').value = item.id;
        document.getElementById('meal-name').value = item.name;
        document.getElementById('meal-description').value = item.description;
        document.getElementById('meal-price').value = item.price;
        
        // Show form with edit title
        const formContainer = document.getElementById('meal-form-container');
        const formTitle = document.getElementById('meal-form-title');
        
        if (formContainer && formTitle) {
            formTitle.textContent = 'Edit Meal';
            formContainer.style.display = 'block';
            Validation.clearFormErrors('meal-form');
        }
    },
    
    handleDeleteMeal(itemId) {
        const item = Menu.getItemById(itemId);
        if (!item) return;
        
        Messages.showConfirmation(
            `Are you sure you want to delete "${item.name}"? This action cannot be undone.`,
            () => {
                Loading.show('Deleting meal...');
                
                setTimeout(() => {
                    const result = Menu.deleteItem(itemId);
                    
                    Loading.hide();
                    
                    if (result.success) {
                        Messages.showSuccess(result.message);
                        this.loadAdminMenuItems();
                    } else {
                        Messages.showError(result.error);
                    }
                }, 500);
            }
        );
    },
    
    handleToggleAvailability(itemId) {
        Loading.show('Updating availability...');
        
        setTimeout(() => {
            const result = Menu.toggleAvailability(itemId);
            
            Loading.hide();
            
            if (result.success) {
                Messages.showSuccess(result.message);
                this.loadAdminMenuItems();
            } else {
                Messages.showError(result.error);
            }
        }, 300);
    },
    
    handleUpdateOrderStatus(orderId, newStatus) {
        Loading.show('Updating order status...');
        
        setTimeout(() => {
            const result = Orders.updateOrderStatus(orderId, newStatus);
            
            Loading.hide();
            
            if (result.success) {
                Messages.showSuccess(result.message);
                this.loadAdminOrders();
            } else {
                Messages.showError(result.error);
            }
        }, 300);
    },
    
    // Student handlers
    handleAddToCart(itemId) {
        const quantity = 1; // Default quantity
        
        Loading.show('Adding to cart...');
        
        setTimeout(() => {
            const result = Cart.addItem(itemId, quantity);
            
            Loading.hide();
            
            if (result.success) {
                Messages.showSuccess(result.message);
                this.loadStudentCart();
                this.updateCartDisplay();
            } else {
                Messages.showError(result.error);
            }
        }, 300);
    },
    
    handleRemoveFromCart(cartItemId) {
        Messages.showConfirmation(
            'Are you sure you want to remove this item from your cart?',
            () => {
                const result = Cart.removeItem(cartItemId);
                
                if (result.success) {
                    Messages.showSuccess(result.message);
                    this.loadStudentCart();
                    this.updateCartDisplay();
                } else {
                    Messages.showError(result.error);
                }
            }
        );
    },
    
    handleUpdateCartQuantity(cartItemId, quantity) {
        // Validate quantity
        const validation = Validation.validateQuantity(quantity);
        if (!validation.valid) {
            Messages.showError(validation.errors.join(', '));
            // Reset to original quantity
            this.loadStudentCart();
            return;
        }
        
        const result = Cart.updateQuantity(cartItemId, validation.quantity);
        
        if (result.success) {
            this.loadStudentCart();
            this.updateCartDisplay();
        } else {
            Messages.showError(result.error);
            // Reset to original quantity
            this.loadStudentCart();
        }
    },
    
    handlePlaceOrder() {
        if (Cart.isEmpty()) {
            Messages.showWarning('Your cart is empty!');
            return;
        }
        
        Messages.showConfirmation(
            'Are you sure you want to place this order?',
            () => {
                Loading.show('Placing order...');
                
                setTimeout(() => {
                    const result = Cart.checkout();
                    
                    Loading.hide();
                    
                    if (result.success) {
                        Messages.showSuccess(result.message);
                        this.loadStudentCart();
                        this.loadStudentOrders();
                        this.updateCartDisplay();
                    } else {
                        Messages.showError(result.error);
                    }
                }, 800);
            }
        );
    },
    
    handleClearCart() {
        if (Cart.isEmpty()) {
            Messages.showWarning('Your cart is already empty!');
            return;
        }
        
        Messages.showConfirmation(
            'Are you sure you want to clear your entire cart?',
            () => {
                const result = Cart.clearCart();
                
                if (result.success) {
                    Messages.showSuccess(result.message);
                    this.loadStudentCart();
                    this.updateCartDisplay();
                } else {
                    Messages.showError(result.error);
                }
            }
        );
    },
    
    // Data loading functions
    loadAdminMenuItems() {
        const container = document.getElementById('admin-menu-items');
        if (!container) return;
        
        const items = Menu.getAllItems();
        
        if (items.length === 0) {
            container.innerHTML = '<p>No menu items found. Add some items to get started!</p>';
            return;
        }
        
        container.innerHTML = items.map(item => `
            <div class="meal-item">
                <div class="meal-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <span class="meal-price">$${item.price.toFixed(2)}</span>
                    <span class="meal-status ${item.available ? 'available' : 'unavailable'}">
                        ${item.available ? 'Available' : 'Unavailable'}
                    </span>
                </div>
                <div class="meal-actions">
                    <button class="edit-meal-btn" data-id="${item.id}">Edit</button>
                    <button class="delete-meal-btn" data-id="${item.id}">Delete</button>
                    <button class="toggle-availability-btn" data-id="${item.id}">
                        ${item.available ? 'Make Unavailable' : 'Make Available'}
                    </button>
                </div>
            </div>
        `).join('');
    },
    
    loadStudentMenu() {
        const container = document.getElementById('student-menu-items');
        if (!container) return;
        
        const items = Menu.getAvailableItems();
        
        if (items.length === 0) {
            container.innerHTML = '<p>No menu items available at the moment.</p>';
            return;
        }
        
        container.innerHTML = items.map(item => `
            <div class="meal-item">
                <div class="meal-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <span class="meal-price">$${item.price.toFixed(2)}</span>
                </div>
                <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
            </div>
        `).join('');
    },
    
    loadStudentCart() {
        const container = document.getElementById('cart-items');
        const totalElement = document.getElementById('cart-total');
        
        if (!container) return;
        
        const cartSummary = Cart.getCartSummary();
        
        if (cartSummary.items.length === 0) {
            container.innerHTML = '<p>Your cart is empty.</p>';
            if (totalElement) totalElement.textContent = '$0.00';
            return;
        }
        
        container.innerHTML = cartSummary.items.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.menuItem.name}</h4>
                    <span class="cart-item-price">$${item.menuItem.price.toFixed(2)} each</span>
                </div>
                <div class="cart-item-controls">
                    <input type="number" class="cart-quantity-input" 
                           data-id="${item.id}" value="${item.quantity}" 
                           min="1" max="10">
                    <span class="cart-item-subtotal">$${item.subtotal.toFixed(2)}</span>
                    <button class="remove-cart-item-btn" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `).join('');
        
        if (totalElement) {
            totalElement.textContent = `$${cartSummary.total.toFixed(2)}`;
        }
    },
    
    loadAdminOrders() {
        const container = document.getElementById('orders-list');
        if (!container) return;
        
        const orders = Orders.getAllOrders();
        
        if (orders.length === 0) {
            container.innerHTML = '<p>No orders found.</p>';
            return;
        }
        
        container.innerHTML = orders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <h4>Order #${order.id}</h4>
                    <span class="order-date">${order.createdAt}</span>
                </div>
                <div class="order-details">
                    <p><strong>Customer:</strong> ${order.userName}</p>
                    <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                    <p><strong>Items:</strong></p>
                    <ul>
                        ${order.items.map(item => `
                            <li>${item.menuItemName} x${item.quantity} - $${item.subtotal.toFixed(2)}</li>
                        `).join('')}
                    </ul>
                </div>
                <div class="order-status-control">
                    <label>Status:</label>
                    <select class="order-status-select" data-order-id="${order.id}">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="preparing" ${order.status === 'preparing' ? 'selected' : ''}>Preparing</option>
                        <option value="ready" ${order.status === 'ready' ? 'selected' : ''}>Ready</option>
                        <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
            </div>
        `).join('');
    },
    
    loadStudentOrders() {
        const container = document.getElementById('student-orders');
        if (!container) return;
        
        const orders = Orders.getUserOrders();
        
        if (orders.length === 0) {
            container.innerHTML = '<p>You have no orders yet.</p>';
            return;
        }
        
        container.innerHTML = orders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <h4>Order #${order.id}</h4>
                    <span class="order-date">${order.createdAt}</span>
                </div>
                <div class="order-details">
                    <p><strong>Status:</strong> <span class="order-status ${order.status}">${order.status}</span></p>
                    <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                    <p><strong>Items:</strong></p>
                    <ul>
                        ${order.items.map(item => `
                            <li>${item.menuItemName} x${item.quantity} - $${item.subtotal.toFixed(2)}</li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `).join('');
    },
    
    // Update cart display
    updateCartDisplay() {
        const cartCount = Cart.getItemCount();
        const cartBadge = document.getElementById('cart-badge');
        
        if (cartBadge) {
            cartBadge.textContent = cartCount;
            cartBadge.style.display = cartCount > 0 ? 'inline' : 'none';
        }
    }
};

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Make App available globally
window.App = App;