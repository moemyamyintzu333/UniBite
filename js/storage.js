// UniBite - LocalStorage Utility Functions

/**
 * LocalStorage utility functions for UniBite application
 * Handles data persistence for users, menu items, cart, and orders
 */

const Storage = {
    // Keys for localStorage
    KEYS: {
        USERS: 'unibite_users',
        MENU_ITEMS: 'unibite_menu_items',
        CURRENT_USER: 'unibite_current_user',
        CART: 'unibite_cart',
        ORDERS: 'unibite_orders'
    },

    // Generic storage functions
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    },

    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return null;
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    },

    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    },

    // User management functions
    saveUser(user) {
        const users = this.getUsers();
        users.push(user);
        return this.save(this.KEYS.USERS, users);
    },

    getUsers() {
        return this.load(this.KEYS.USERS) || [];
    },

    getUserByUsername(username) {
        const users = this.getUsers();
        return users.find(user => user.username === username);
    },

    updateUser(updatedUser) {
        const users = this.getUsers();
        const index = users.findIndex(user => user.id === updatedUser.id);
        if (index !== -1) {
            users[index] = updatedUser;
            return this.save(this.KEYS.USERS, users);
        }
        return false;
    },

    validateCredentials(username, password) {
        const user = this.getUserByUsername(username);
        return user && user.password === password ? user : null;
    },

    // Current user session management
    setCurrentUser(user) {
        return this.save(this.KEYS.CURRENT_USER, user);
    },

    getCurrentUser() {
        return this.load(this.KEYS.CURRENT_USER);
    },

    clearCurrentUser() {
        return this.remove(this.KEYS.CURRENT_USER);
    },

    // Menu item functions
    saveMenuItem(item) {
        const items = this.getMenuItems();
        items.push(item);
        return this.save(this.KEYS.MENU_ITEMS, items);
    },

    getMenuItems() {
        return this.load(this.KEYS.MENU_ITEMS) || [];
    },

    getMenuItemById(id) {
        const items = this.getMenuItems();
        return items.find(item => item.id === id);
    },

    updateMenuItem(updatedItem) {
        const items = this.getMenuItems();
        const index = items.findIndex(item => item.id === updatedItem.id);
        if (index !== -1) {
            items[index] = updatedItem;
            return this.save(this.KEYS.MENU_ITEMS, items);
        }
        return false;
    },

    deleteMenuItem(id) {
        const items = this.getMenuItems();
        const filteredItems = items.filter(item => item.id !== id);
        return this.save(this.KEYS.MENU_ITEMS, filteredItems);
    },

    // Cart functions
    saveCart(cart) {
        return this.save(this.KEYS.CART, cart);
    },

    getCart() {
        return this.load(this.KEYS.CART) || [];
    },

    clearCart() {
        return this.save(this.KEYS.CART, []);
    },

    // Order functions
    saveOrder(order) {
        const orders = this.getOrders();
        orders.push(order);
        return this.save(this.KEYS.ORDERS, orders);
    },

    getOrders() {
        return this.load(this.KEYS.ORDERS) || [];
    },

    getOrdersByUserId(userId) {
        const orders = this.getOrders();
        return orders.filter(order => order.userId === userId);
    },

    getOrderById(orderId) {
        const orders = this.getOrders();
        return orders.find(order => order.id === orderId);
    },

    updateOrder(updatedOrder) {
        const orders = this.getOrders();
        const index = orders.findIndex(order => order.id === updatedOrder.id);
        if (index !== -1) {
            orders[index] = updatedOrder;
            const success = this.save(this.KEYS.ORDERS, orders);
            
            // Dispatch custom event when order is updated
            if (success && typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('orderUpdated', {
                    detail: { order: updatedOrder }
                }));
            }
            
            return success;
        }
        return false;
    },

    // Utility functions
    generateId() {
        return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    },

    formatDate(date = new Date()) {
        return date.toISOString();
    },

    // Data initialization and cleanup
    initializeData() {
        // Initialize with empty arrays if no data exists
        if (!this.load(this.KEYS.USERS)) {
            this.save(this.KEYS.USERS, []);
        }
        if (!this.load(this.KEYS.MENU_ITEMS)) {
            this.save(this.KEYS.MENU_ITEMS, []);
        }
        if (!this.load(this.KEYS.ORDERS)) {
            this.save(this.KEYS.ORDERS, []);
        }
        if (!this.load(this.KEYS.CART)) {
            this.save(this.KEYS.CART, []);
        }
    },

    // Get storage usage info
    getStorageInfo() {
        const info = {};
        Object.values(this.KEYS).forEach(key => {
            const data = this.load(key);
            info[key] = {
                exists: data !== null,
                length: data ? (Array.isArray(data) ? data.length : 1) : 0,
                size: localStorage.getItem(key)?.length || 0
            };
        });
        return info;
    },

    // Export/Import functionality for debugging
    exportAllData() {
        const data = {};
        Object.values(this.KEYS).forEach(key => {
            data[key] = this.load(key);
        });
        return data;
    },

    importAllData(data) {
        try {
            Object.entries(data).forEach(([key, value]) => {
                if (Object.values(this.KEYS).includes(key)) {
                    this.save(key, value);
                }
            });
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }
};

// Initialize storage on load
Storage.initializeData();

// Make Storage available globally
window.Storage = Storage;