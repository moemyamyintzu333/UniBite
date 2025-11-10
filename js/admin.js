// UniBite - Admin Dashboard Controller
// Handles admin dashboard functionality

const AdminController = {
    
    currentSection: 'menu',
    
    init() {
        // Check authentication and role
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        
        if (currentUser.role !== 'admin') {
            Messages.showError('Access denied. Admin privileges required.');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            return;
        }
        
        // Set up the interface
        this.setupEventListeners();
        this.updateUserInfo();
        this.loadSectionData('menu');
        
        console.log('Admin dashboard initialized');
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
        
        // Menu management
        this.setupMenuEventListeners();
        
        // Orders management
        this.setupOrdersEventListeners();
    },
    
    setupMenuEventListeners() {
        // Add menu item button
        const addBtn = document.getElementById('addMenuItemBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                this.showMenuItemForm();
            });
        }
        
        // Menu form
        const mealForm = document.getElementById('mealForm');
        if (mealForm) {
            mealForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSaveMenuItem();
            });
        }
        
        // Cancel button
        const cancelBtn = document.getElementById('cancelMealBtn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.hideMenuItemForm();
            });
        }
        
        // Menu items list (delegated events)
        const menuList = document.getElementById('menuItemsList');
        if (menuList) {
            menuList.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                
                if (e.target.classList.contains('edit-btn')) {
                    this.handleEditMenuItem(itemId);
                } else if (e.target.classList.contains('delete-btn')) {
                    this.handleDeleteMenuItem(itemId);
                } else if (e.target.classList.contains('toggle-btn')) {
                    this.handleToggleAvailability(itemId);
                }
            });
        }
    },
    
    setupOrdersEventListeners() {
        // Orders list (delegated events)
        const ordersList = document.getElementById('ordersList');
        if (ordersList) {
            ordersList.addEventListener('change', (e) => {
                if (e.target.classList.contains('order-status-select')) {
                    const orderId = e.target.getAttribute('data-order-id');
                    const newStatus = e.target.value;
                    this.handleUpdateOrderStatus(orderId, newStatus);
                }
            });
            
            ordersList.addEventListener('click', (e) => {
                console.log('Click detected on:', e.target);
                console.log('Target classes:', e.target.classList);
                
                if (e.target.classList.contains('clickable-status')) {
                    const orderId = e.target.getAttribute('data-order-id');
                    console.log('Clickable status clicked for order:', orderId);
                    this.handleCompleteOrder(orderId);
                } else {
                    console.log('Click was not on clickable-status element');
                }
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
        document.querySelectorAll('.admin-section').forEach(sec => {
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
            userElement.textContent = `${currentUser.username} (Admin)`;
        }
    },
    
    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            Auth.logout();
            window.location.href = 'index.html';
        }
    },
    
    // Menu management methods
    loadMenuItems() {
        const container = document.getElementById('menuItemsList');
        if (!container) return;
        
        const items = Menu.getAllItems();
        
        if (items.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No menu items found. Add some items to get started!</p></div>';
            return;
        }
        
        container.innerHTML = items.map(item => `
            <div class="menu-item-card">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p class="description">${item.description || 'No description'}</p>
                    <p class="price">₿${item.price}</p>
                    <span class="status ${item.available ? 'available' : 'unavailable'}">
                        ${item.available ? 'Available' : 'Unavailable'}
                    </span>
                </div>
                <div class="item-actions">
                    <button class="btn btn-sm btn-primary edit-btn" data-id="${item.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${item.id}">Delete</button>
                    <button class="btn btn-sm btn-secondary toggle-btn" data-id="${item.id}">
                        ${item.available ? 'Disable' : 'Enable'}
                    </button>
                </div>
            </div>
        `).join('');
    },
    
    showMenuItemForm() {
        const form = document.getElementById('menuItemForm');
        const title = document.getElementById('formTitle');
        
        if (form && title) {
            title.textContent = 'Add New Menu Item';
            document.getElementById('mealForm').reset();
            document.getElementById('mealId').value = '';
            form.classList.remove('hidden');
            Validation.clearFormErrors('mealForm');
        }
    },
    
    hideMenuItemForm() {
        const form = document.getElementById('menuItemForm');
        if (form) {
            form.classList.add('hidden');
            Validation.clearFormErrors('mealForm');
        }
    },
    
    handleSaveMenuItem() {
        const mealId = document.getElementById('mealId').value;
        const name = document.getElementById('mealName').value;
        const description = document.getElementById('mealDescription').value;
        const price = document.getElementById('mealPrice').value;
        
        // Validate form
        const validation = Validation.validateMenuItemForm(name, description, price);
        if (!validation.valid) {
            Validation.showFormErrors('mealForm', validation.errors);
            return;
        }
        
        const itemData = {
            name: name.trim(),
            description: description.trim(),
            price: parseFloat(price),
            available: true
        };
        
        // Show loading
        const saveBtn = document.getElementById('saveMealBtn');
        Loading.showForElement(saveBtn, 'Saving...');
        
        setTimeout(() => {
            let result;
            if (mealId) {
                result = Menu.updateItem(mealId, itemData);
            } else {
                result = Menu.createItem(itemData);
            }
            
            Loading.hideForElement(saveBtn);
            
            if (result.success) {
                Messages.showSuccess(mealId ? 'Menu item updated!' : 'Menu item added!');
                this.hideMenuItemForm();
                this.loadMenuItems();
            } else {
                Messages.showError(result.error);
            }
        }, 500);
    },
    
    handleEditMenuItem(itemId) {
        const item = Menu.getItemById(itemId);
        if (!item) return;
        
        // Fill form
        document.getElementById('mealId').value = item.id;
        document.getElementById('mealName').value = item.name;
        document.getElementById('mealDescription').value = item.description;
        document.getElementById('mealPrice').value = item.price;
        
        // Show form
        const form = document.getElementById('menuItemForm');
        const title = document.getElementById('formTitle');
        
        if (form && title) {
            title.textContent = 'Edit Menu Item';
            form.classList.remove('hidden');
            Validation.clearFormErrors('mealForm');
        }
    },
    
    handleDeleteMenuItem(itemId) {
        const item = Menu.getItemById(itemId);
        if (!item) return;
        
        Messages.showConfirmation(
            `Are you sure you want to delete "${item.name}"?`,
            () => {
                Loading.show('Deleting item...');
                
                setTimeout(() => {
                    const result = Menu.deleteItem(itemId);
                    
                    Loading.hide();
                    
                    if (result.success) {
                        Messages.showSuccess(result.message);
                        this.loadMenuItems();
                    } else {
                        Messages.showError(result.error);
                    }
                }, 300);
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
                this.loadMenuItems();
            } else {
                Messages.showError(result.error);
            }
        }, 300);
    },
    
    // Orders management methods
    loadOrders() {
        const container = document.getElementById('ordersList');
        if (!container) return;
        
        const orders = Orders.getAllOrders();
        
        if (orders.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No orders found.</p></div>';
            return;
        }
        
        container.innerHTML = orders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <h4>Order #${order.id}</h4>
                    <span class="order-date">${new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div class="order-details">
                    <p><strong>Customer:</strong> ${order.userName}</p>
                    <div class="order-status-section">
                        <strong>Status:</strong> 
                        ${order.status === 'pending' ? `
                            <span class="status-badge status-${order.status} clickable-status" 
                                  data-order-id="${order.id}" 
                                  style="cursor: pointer; transition: all 0.3s ease;"
                                  title="Click when order is ready for pickup">
                                ${order.status.toUpperCase()} (Click when ready)
                            </span>
                        ` : `
                            <span class="status-badge status-${order.status}">
                                ${order.status === 'completed' ? 'READY FOR PICKUP' : order.status.toUpperCase()}
                            </span>
                        `}
                    </div>
                    <p><strong>Total:</strong> ₿${order.total}</p>
                    <div class="order-items">
                        <strong>Items:</strong>
                        <ul>
                            ${order.items.map(item => `
                                <li>${item.menuItemName} x${item.quantity} - ₿${item.subtotal}</li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
                <div class="order-actions">
                    ${order.status === 'completed' ? `
                        <span class="order-completed" style="color: #10b981; font-weight: bold;">
                            ✅ Ready for Pickup
                        </span>
                    ` : order.status === 'pending' ? `
                        <span style="color: #f59e0b; font-style: italic;">
                            💡 Click status when order is ready
                        </span>
                    ` : `
                        <span class="order-status">Status: ${order.status.toUpperCase()}</span>
                    `}
                </div>
            </div>
        `).join('');
    },
    
    handleUpdateOrderStatus(orderId, newStatus) {
        Loading.show('Updating order status...');
        
        setTimeout(() => {
            const result = Orders.updateOrderStatus(orderId, newStatus);
            
            Loading.hide();
            
            if (result.success) {
                Messages.showSuccess(result.message);
                this.loadOrders();
            } else {
                Messages.showError(result.error);
                // Reset select to original value
                this.loadOrders();
            }
        }, 300);
    },
    
    handleCompleteOrder(orderId) {
        console.log('=== handleCompleteOrder called ===');
        console.log('Order ID:', orderId);
        console.log('Order ID type:', typeof orderId);
        console.log('Current user:', Auth.getCurrentUser());
        console.log('Is admin:', Auth.isAdmin());
        
        // Check if order exists before attempting to complete
        const existingOrder = Storage.getOrderById(orderId);
        console.log('Existing order found:', existingOrder);
        
        // Use basic confirm for now to test if core functionality works
        if (confirm('Mark this order as READY FOR PICKUP?')) {
            console.log('=== CONFIRM CLICKED ===');
            console.log('Admin confirmed order completion for:', orderId);
            
            // Add more detailed debugging
            console.log('About to call Orders.completeOrder...');
            const result = Orders.completeOrder(orderId);
            console.log('Orders.completeOrder returned:', result);
            
            if (result && result.success) {
                console.log('Order completion successful!');
                console.log('Updated order:', result.order);
                alert('Order marked as ready for pickup! 🎉');
                
                console.log('About to refresh orders...');
                this.loadOrders(); // Refresh admin orders view
                console.log('Orders refreshed');
            } else {
                console.log('Order completion failed:', result);
                const errorMsg = result ? result.error : 'No result returned';
                alert('Failed to complete order: ' + errorMsg);
            }
        } else {
            console.log('=== CONFIRM CANCELLED ===');
            console.log('Admin cancelled order completion');
        }
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    AdminController.init();
});

// Make available globally
window.AdminController = AdminController;