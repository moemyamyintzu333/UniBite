// UniBite - Shopping Cart Functions
// Handles cart operations for students

/**
 * Shopping Cart Module
 * Provides cart management for student users
 */

const Cart = {
    
    // Add item to cart
    addItem(menuItemId, quantity = 1) {
        console.log('Adding item to cart:', menuItemId, quantity);
        
        // Check if user is logged in
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to add items to cart' };
        }
        
        // Students only
        if (currentUser.role === 'admin') {
            return { success: false, error: 'Admins cannot place orders' };
        }
        
        // Get menu item
        const menuItem = Menu.getItemById(menuItemId);
        if (!menuItem) {
            return { success: false, error: 'Menu item not found' };
        }
        
        // Check if item is available
        if (!menuItem.available) {
            return { success: false, error: 'This item is currently unavailable' };
        }
        
        // Validate quantity
        const validQuantity = this.validateQuantity(quantity);
        if (!validQuantity.valid) {
            return { success: false, error: validQuantity.error };
        }
        
        // Get current cart
        const cartItems = Storage.getCartItems(currentUser.id);
        
        // Check if item already in cart
        const existingItemIndex = cartItems.findIndex(item => item.menuItemId === menuItemId);
        
        if (existingItemIndex !== -1) {
            // Update existing cart item
            const existingItem = cartItems[existingItemIndex];
            const newQuantity = existingItem.quantity + validQuantity.quantity;
            
            // Check max quantity limit
            if (newQuantity > 10) {
                return { success: false, error: 'Maximum quantity per item is 10' };
            }
            
            cartItems[existingItemIndex] = {
                ...existingItem,
                quantity: newQuantity,
                updatedAt: Storage.formatDate()
            };
        } else {
            // Add new cart item
            const cartItem = {
                id: Storage.generateId(),
                userId: currentUser.id,
                menuItemId: menuItemId,
                quantity: validQuantity.quantity,
                addedAt: Storage.formatDate(),
                updatedAt: Storage.formatDate()
            };
            
            cartItems.push(cartItem);
        }
        
        // Save cart
        const saved = Storage.saveCartItems(currentUser.id, cartItems);
        if (!saved) {
            return { success: false, error: 'Failed to add item to cart' };
        }
        
        console.log('Item added to cart:', menuItem.name);
        
        return {
            success: true,
            message: `${menuItem.name} added to cart`,
            cartTotal: this.getCartTotal()
        };
    },
    
    // Remove item from cart
    removeItem(cartItemId) {
        console.log('Removing item from cart:', cartItemId);
        
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to modify cart' };
        }
        
        const cartItems = Storage.getCartItems(currentUser.id);
        const itemIndex = cartItems.findIndex(item => item.id === cartItemId);
        
        if (itemIndex === -1) {
            return { success: false, error: 'Cart item not found' };
        }
        
        const removedItem = cartItems[itemIndex];
        cartItems.splice(itemIndex, 1);
        
        const saved = Storage.saveCartItems(currentUser.id, cartItems);
        if (!saved) {
            return { success: false, error: 'Failed to remove item from cart' };
        }
        
        // Get menu item name for message
        const menuItem = Menu.getItemById(removedItem.menuItemId);
        const itemName = menuItem ? menuItem.name : 'Item';
        
        return {
            success: true,
            message: `${itemName} removed from cart`,
            cartTotal: this.getCartTotal()
        };
    },
    
    // Update item quantity in cart
    updateQuantity(cartItemId, quantity) {
        console.log('Updating cart item quantity:', cartItemId, quantity);
        
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to modify cart' };
        }
        
        // Validate quantity
        const validQuantity = this.validateQuantity(quantity);
        if (!validQuantity.valid) {
            return { success: false, error: validQuantity.error };
        }
        
        const cartItems = Storage.getCartItems(currentUser.id);
        const itemIndex = cartItems.findIndex(item => item.id === cartItemId);
        
        if (itemIndex === -1) {
            return { success: false, error: 'Cart item not found' };
        }
        
        // Update quantity
        cartItems[itemIndex] = {
            ...cartItems[itemIndex],
            quantity: validQuantity.quantity,
            updatedAt: Storage.formatDate()
        };
        
        const saved = Storage.saveCartItems(currentUser.id, cartItems);
        if (!saved) {
            return { success: false, error: 'Failed to update quantity' };
        }
        
        return {
            success: true,
            message: 'Quantity updated',
            cartTotal: this.getCartTotal()
        };
    },
    
    // Get cart items with menu details
    getCartItems() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return [];
        }
        
        const cartItems = Storage.getCartItems(currentUser.id);
        
        // Add menu item details to cart items
        return cartItems
            .map(cartItem => {
                const menuItem = Menu.getItemById(cartItem.menuItemId);
                if (!menuItem) {
                    return null; // Item was deleted
                }
                
                return {
                    ...cartItem,
                    menuItem: menuItem,
                    subtotal: menuItem.price * cartItem.quantity
                };
            })
            .filter(item => item !== null); // Remove deleted items
    },
    
    // Get cart summary
    getCartSummary() {
        const cartItems = this.getCartItems();
        
        if (cartItems.length === 0) {
            return {
                items: [],
                totalItems: 0,
                totalQuantity: 0,
                subtotal: 0,
                total: 0
            };
        }
        
        const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
        
        return {
            items: cartItems,
            totalItems: cartItems.length,
            totalQuantity: totalQuantity,
            subtotal: subtotal,
            total: subtotal // No tax/fees in simple version
        };
    },
    
    // Get total cart value
    getCartTotal() {
        return this.getCartSummary().total;
    },
    
    // Clear cart
    clearCart() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to clear cart' };
        }
        
        const cleared = Storage.clearCart(currentUser.id);
        if (!cleared) {
            return { success: false, error: 'Failed to clear cart' };
        }
        
        return {
            success: true,
            message: 'Cart cleared'
        };
    },
    
    // Check if cart is empty
    isEmpty() {
        return this.getCartItems().length === 0;
    },
    
    // Get cart item count
    getItemCount() {
        return this.getCartSummary().totalQuantity;
    },
    
    // Validate cart before checkout
    validateCart() {
        const cartItems = this.getCartItems();
        
        if (cartItems.length === 0) {
            return { valid: false, error: 'Cart is empty' };
        }
        
        // Check for unavailable items
        const unavailableItems = cartItems.filter(item => !item.menuItem.available);
        if (unavailableItems.length > 0) {
            const itemNames = unavailableItems.map(item => item.menuItem.name).join(', ');
            return { 
                valid: false, 
                error: `These items are no longer available: ${itemNames}`,
                unavailableItems: unavailableItems
            };
        }
        
        // Check quantities
        const invalidQuantities = cartItems.filter(item => item.quantity < 1 || item.quantity > 10);
        if (invalidQuantities.length > 0) {
            return { valid: false, error: 'Invalid quantities in cart' };
        }
        
        return { valid: true };
    },
    
    // Create order from cart
    checkout() {
        console.log('Processing checkout');
        
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to place order' };
        }
        
        if (currentUser.role === 'admin') {
            return { success: false, error: 'Admins cannot place orders' };
        }
        
        // Validate cart
        const validation = this.validateCart();
        if (!validation.valid) {
            return { success: false, error: validation.error };
        }
        
        const cartSummary = this.getCartSummary();
        
        // Create order
        const order = {
            id: Storage.generateId(),
            userId: currentUser.id,
            userName: currentUser.username,
            items: cartSummary.items.map(item => ({
                menuItemId: item.menuItemId,
                menuItemName: item.menuItem.name,
                price: item.menuItem.price,
                quantity: item.quantity,
                subtotal: item.subtotal
            })),
            totalItems: cartSummary.totalItems,
            totalQuantity: cartSummary.totalQuantity,
            total: cartSummary.total,
            status: 'pending',
            createdAt: Storage.formatDate(),
            updatedAt: Storage.formatDate()
        };
        
        // Save order
        const saved = Storage.saveOrder(order);
        if (!saved) {
            return { success: false, error: 'Failed to create order' };
        }
        
        // Clear cart after successful order
        this.clearCart();
        
        console.log('Order placed:', order.id);
        
        return {
            success: true,
            order: order,
            message: `Order placed successfully! Order ID: ${order.id}`
        };
    },
    
    // Quantity validation helper
    validateQuantity(quantity) {
        const qty = parseInt(quantity);
        
        if (isNaN(qty)) {
            return { valid: false, error: 'Quantity must be a number' };
        }
        
        if (qty < 1) {
            return { valid: false, error: 'Quantity must be at least 1' };
        }
        
        if (qty > 10) {
            return { valid: false, error: 'Maximum quantity per item is 10' };
        }
        
        return { valid: true, quantity: qty };
    },
    
    // Remove unavailable items from cart
    removeUnavailableItems() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Not logged in' };
        }
        
        const cartItems = Storage.getCartItems(currentUser.id);
        const availableItems = cartItems.filter(cartItem => {
            const menuItem = Menu.getItemById(cartItem.menuItemId);
            return menuItem && menuItem.available;
        });
        
        if (availableItems.length !== cartItems.length) {
            const saved = Storage.saveCartItems(currentUser.id, availableItems);
            if (!saved) {
                return { success: false, error: 'Failed to clean cart' };
            }
            
            const removedCount = cartItems.length - availableItems.length;
            return {
                success: true,
                message: `Removed ${removedCount} unavailable item(s) from cart`,
                removedCount: removedCount
            };
        }
        
        return { success: true, message: 'No unavailable items found' };
    },
    
    // Get cart for specific user (admin function)
    getCartForUser(userId) {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        const cartItems = Storage.getCartItems(userId);
        return cartItems
            .map(cartItem => {
                const menuItem = Menu.getItemById(cartItem.menuItemId);
                if (!menuItem) return null;
                
                return {
                    ...cartItem,
                    menuItem: menuItem,
                    subtotal: menuItem.price * cartItem.quantity
                };
            })
            .filter(item => item !== null);
    },
    
    // Save cart for later (persist across sessions)
    saveForLater() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Not logged in' };
        }
        
        const cartItems = Storage.getCartItems(currentUser.id);
        if (cartItems.length === 0) {
            return { success: false, error: 'Cart is empty' };
        }
        
        // Cart is already persistent via localStorage
        return {
            success: true,
            message: 'Cart saved and will be available when you return'
        };
    }
};

// Make Cart available globally
window.Cart = Cart;